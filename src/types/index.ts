/**
 * Domain types shared across the storefront.
 * Adapter implementations in `lib/data/*` must conform to these.
 */

export type Locale = "es-AR" | "en-US";

export type Currency = "ARS" | "USD";

export type ProductCategory =
  | "apparel"
  | "accessories"
  | "home"
  | "beauty";

export interface Money {
  /** Amount in major units of the currency (pesos, dollars). */
  amount: number;
  currency: Currency;
}

export interface ProductVariant {
  id: string;
  /** Free-form size/color/finish labels. Localized at the variant level. */
  label: string;
  /** Optional hex color swatch for the variant. */
  swatch?: string;
  stock: number;
  /** Optional price override; falls back to product price when undefined. */
  priceOverride?: Money;
}

export interface SustainabilityInfo {
  /** CO2e in kg per unit, integer. */
  co2eKg: number;
  materials: string[];
  origin: string;
  /** Self-assessed score 1-5. Mock data — replace with a real audit. */
  score: 1 | 2 | 3 | 4 | 5;
}

export interface Product {
  id: string;
  slug: string;
  category: ProductCategory;
  /** Localized name. Keys are locale codes. */
  name: Record<Locale, string>;
  /** Localized short description, used in cards. */
  shortDescription: Record<Locale, string>;
  /** Localized long description, used on the PDP. */
  longDescription: Record<Locale, string>;
  price: Money;
  /** Optional list price (before discount). When set, the UI shows the
   *  crossed-out price alongside `price` to signal a deal. */
  originalPrice?: Money;
  /** Discount percent (0-100). Convenience for the UI; computable from
   *  `price` and `originalPrice` but cached here to avoid recomputing. */
  discountPercent?: number;
  /** Image URLs. First entry is the hero image. */
  images: string[];
  variants: ProductVariant[];
  sustainability: SustainabilityInfo;
  tags: string[];
  /** Whether the product is featured on the home page. */
  featured: boolean;
  /** Whether the product is currently in stock for any variant. */
  inStock: boolean;
  /** Average rating 0-5 with decimal precision. Optional. */
  rating?: number;
  /** Number of ratings, used in the UI for "(123)". Optional. */
  ratingCount?: number;
  /** Free shipping label. When true, the card shows the FULL-style badge. */
  freeShipping: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: ProductCategory;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
}

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
  /**
   * Snapshot of the product at the time of add-to-cart. The cart page can
   * render product details without an extra server round-trip. The actual
   * price is re-validated server-side at checkout.
   */
  productSnapshot?: {
    name: Record<Locale, string>;
    slug: string;
    image: string;
    priceArs: number;
    variantLabel: string;
  };
}

export interface Cart {
  id: string;
  lines: CartLine[];
  /** ISO currency the buyer chose for this cart. */
  currency: Currency;
  updatedAt: string;
}

export type OrderStatus =
  | "pending"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  lines: CartLine[];
  totals: {
    subtotal: Money;
    shipping: Money;
    tax: Money;
    total: Money;
  };
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;
  /** Optional: signed-in user who placed the order. */
  userId?: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  addresses: OrderAddress[];
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ListProductsOptions {
  category?: ProductCategory;
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "relevance" | "price-asc" | "price-desc" | "newest";
  page?: number;
  pageSize?: number;
  inStockOnly?: boolean;
}
