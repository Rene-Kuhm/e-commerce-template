/**
 * Data adapter contract.
 *
 * All persistence in the storefront goes through one of these interfaces.
 * Pages and Server Components must import from `lib/data` only — never from
 * a concrete adapter or external SDK.
 *
 * Swap point: implement these methods against your real backend (Medusa,
 * Vendure, a custom API) and re-export from `lib/data/index.ts`. Pages do
 * not change.
 */

import type {
  Cart,
  CartLine,
  CartLineKey,
  Category,
  ListProductsOptions,
  Order,
  PaginatedResult,
  Product,
  User,
} from "@/types";

export class OrderValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OrderValidationError";
  }
}

export interface ProductAdapter {
  list(options?: ListProductsOptions): Promise<PaginatedResult<Product>>;
  getBySlug(slug: string): Promise<Product | null>;
  getById(id: string): Promise<Product | null>;
  getFeatured(limit: number): Promise<Product[]>;
  getRelated(productId: string, limit: number): Promise<Product[]>;
  getCategories(): Promise<Category[]>;
  getCategory(slug: string): Promise<Category | null>;
}

export interface CartAdapter {
  get(cartId: string): Promise<Cart | null>;
  create(currency: Cart["currency"]): Promise<Cart>;
  addLine(cartId: string, line: CartLine): Promise<Cart>;
  updateLine(
    cartId: string,
    key: CartLineKey,
    quantity: number
  ): Promise<Cart>;
  removeLine(cartId: string, key: CartLineKey): Promise<Cart>;
  clear(cartId: string): Promise<Cart>;
}

export interface OrderAdapter {
  list(userId: string): Promise<Order[]>;
  get(orderId: string): Promise<Order | null>;
  create(input: {
    userId?: string;
    cart: Cart;
    shippingAddress: Order["shippingAddress"];
    billingAddress: Order["billingAddress"];
  }): Promise<Order>;
}

export interface UserAdapter {
  getById(id: string): Promise<User | null>;
  getByEmail(email: string): Promise<User | null>;
  upsert(input: { email: string; name: string }): Promise<User>;
}

export interface DataAdapter {
  products: ProductAdapter;
  carts: CartAdapter;
  orders: OrderAdapter;
  users: UserAdapter;
}
