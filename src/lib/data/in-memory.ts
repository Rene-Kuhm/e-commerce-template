/**
 * In-memory data adapter.
 *
 * The default adapter used by the demo. Reads from the seed at boot and keeps
 * writes in a process-local map (lost on restart). Swap with a real backend
 * (Medusa, Vendure, a custom HTTP API) by implementing `DataAdapter` and
 * re-exporting from `./index.ts`.
 */

import type {
  Cart,
  CartLine,
  ListProductsOptions,
  Order,
  OrderAddress,
  PaginatedResult,
  Product,
  ProductCategory,
  User,
} from "@/types";
import { seedCategories, seedProducts, seedUsers } from "./seed";
import type {
  CartAdapter,
  DataAdapter,
  OrderAdapter,
  ProductAdapter,
  UserAdapter,
} from "./types";

const categories = new Map(seedCategories.map((c) => [c.slug, c]));
const products = new Map(seedProducts.map((p) => [p.slug, p]));
const productsById = new Map(seedProducts.map((p) => [p.id, p]));
const carts = new Map<string, Cart>();
const orders = new Map<string, Order>();
const users = new Map<string, User>(seedUsers.map((u) => [u.id, u]));
const usersByEmail = new Map<string, string>(
  seedUsers.map((u) => [u.email, u.id])
);

function paginate<T>(
  items: T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const start = (page - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    total: items.length,
    page,
    pageSize,
  };
}

function matchesQuery(p: Product, q: string): boolean {
  const needle = q.toLowerCase();
  return (
    p.name["es-AR"].toLowerCase().includes(needle) ||
    p.name["en-US"].toLowerCase().includes(needle) ||
    p.tags.some((t) => t.toLowerCase().includes(needle)) ||
    p.shortDescription["es-AR"].toLowerCase().includes(needle) ||
    p.shortDescription["en-US"].toLowerCase().includes(needle)
  );
}

function sortProducts(
  list: Product[],
  sort: NonNullable<ListProductsOptions["sort"]>
): Product[] {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      copy.sort((a, b) => a.price.amount - b.price.amount);
      break;
    case "price-desc":
      copy.sort((a, b) => b.price.amount - a.price.amount);
      break;
    case "newest":
      copy.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "relevance":
    default:
      break;
  }
  return copy;
}

const productAdapter: ProductAdapter = {
  async list(options = {}) {
    const {
      category,
      query,
      minPrice,
      maxPrice,
      sort = "relevance",
      page = 1,
      pageSize = 12,
      inStockOnly,
    } = options;
    let list = Array.from(productsById.values());
    if (category) list = list.filter((p) => p.category === category);
    if (typeof minPrice === "number") {
      list = list.filter((p) => p.price.amount >= minPrice);
    }
    if (typeof maxPrice === "number") {
      list = list.filter((p) => p.price.amount <= maxPrice);
    }
    if (inStockOnly) list = list.filter((p) => p.inStock);
    if (query && query.trim().length > 0) {
      list = list.filter((p) => matchesQuery(p, query.trim()));
    }
    list = sortProducts(list, sort);
    return paginate(list, page, pageSize);
  },

  async getBySlug(slug) {
    return products.get(slug) ?? null;
  },

  async getById(id) {
    return productsById.get(id) ?? null;
  },

  async getFeatured(limit) {
    return Array.from(productsById.values())
      .filter((p) => p.featured)
      .slice(0, limit);
  },

  async getRelated(productId, limit) {
    const me = productsById.get(productId);
    if (!me) return [];
    return Array.from(productsById.values())
      .filter((p) => p.id !== me.id && p.category === me.category)
      .slice(0, limit);
  },

  async getCategories() {
    return Array.from(categories.values());
  },

  async getCategory(slug) {
    return categories.get(slug as ProductCategory) ?? null;
  },
};

function recomputeTotals(cart: Cart) {
  cart.updatedAt = new Date().toISOString();
  carts.set(cart.id, cart);
  return cart;
}

const cartAdapter: CartAdapter = {
  async get(cartId) {
    return carts.get(cartId) ?? null;
  },
  async create(currency) {
    const cart: Cart = {
      id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      lines: [],
      currency,
      updatedAt: new Date().toISOString(),
    };
    carts.set(cart.id, cart);
    return cart;
  },
  async addLine(cartId, line) {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Cart ${cartId} not found`);
    const existing = cart.lines.find((l) => l.variantId === line.variantId);
    if (existing) {
      existing.quantity += line.quantity;
    } else {
      cart.lines.push({ ...line });
    }
    return recomputeTotals(cart);
  },
  async updateLine(cartId, variantId, quantity) {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Cart ${cartId} not found`);
    if (quantity <= 0) {
      cart.lines = cart.lines.filter((l) => l.variantId !== variantId);
    } else {
      const line = cart.lines.find((l) => l.variantId === variantId);
      if (line) line.quantity = quantity;
    }
    return recomputeTotals(cart);
  },
  async removeLine(cartId, variantId) {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Cart ${cartId} not found`);
    cart.lines = cart.lines.filter((l) => l.variantId !== variantId);
    return recomputeTotals(cart);
  },
  async clear(cartId) {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Cart ${cartId} not found`);
    cart.lines = [];
    return recomputeTotals(cart);
  },
};

const orderAdapter: OrderAdapter = {
  async list(userId) {
    return Array.from(orders.values()).filter((o) => o.userId === userId);
  },
  async get(orderId) {
    return orders.get(orderId) ?? null;
  },
  async create({ userId, cart, shippingAddress, billingAddress }) {
    const subtotal = cart.lines.reduce((acc, l) => {
      const product = Array.from(productsById.values()).find((p) =>
        p.variants.some((v) => v.id === l.variantId)
      );
      const price = product?.price.amount ?? 0;
      return acc + price * l.quantity;
    }, 0);
    const shipping = subtotal > 50000 ? 0 : 3500;
    const tax = Math.round(subtotal * 0.21);
    const total = subtotal + shipping + tax;
    const order: Order = {
      id: `order-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      status: "pending",
      lines: cart.lines,
      totals: {
        subtotal: { amount: subtotal, currency: cart.currency },
        shipping: { amount: shipping, currency: cart.currency },
        tax: { amount: tax, currency: cart.currency },
        total: { amount: total, currency: cart.currency },
      },
      shippingAddress,
      billingAddress,
      createdAt: new Date().toISOString(),
    };
    if (userId) order.userId = userId;
    orders.set(order.id, order);
    return order;
  },
};

const userAdapter: UserAdapter = {
  async getById(id) {
    return users.get(id) ?? null;
  },
  async getByEmail(email) {
    const id = usersByEmail.get(email);
    return id ? users.get(id) ?? null : null;
  },
  async upsert({ email, name }) {
    const existingId = usersByEmail.get(email);
    if (existingId) {
      const u = users.get(existingId)!;
      u.name = name;
      return u;
    }
    const u: User = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      email,
      name,
      addresses: [],
    };
    users.set(u.id, u);
    usersByEmail.set(email, u.id);
    return u;
  },
};

export const inMemoryAdapter: DataAdapter = {
  products: productAdapter,
  carts: cartAdapter,
  orders: orderAdapter,
  users: userAdapter,
};

export type { Cart, CartLine, OrderAddress, Product };
