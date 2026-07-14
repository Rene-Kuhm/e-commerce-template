"use server";

import { data, OrderValidationError } from "@/lib/data";
import { payments } from "@/lib/payments";
import type { Cart, CartLine, Order, OrderAddress } from "@/types";
import type { PaymentMethod } from "@/lib/payments/types";

export interface PlaceOrderInput {
  cart: {
    id: string;
    lines: CartLine[];
    currency: "ARS" | "USD";
  };
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;
  paymentMethod: PaymentMethod;
  buyerEmail: string;
  buyerName: string;
}

export interface PlaceOrderResult {
  ok: boolean;
  orderId?: string;
  error?: string;
}

const MAX_CART_LINES = 50;
const MAX_ID_LENGTH = 128;
const MAX_QUANTITY = 100;
const MAX_TEXT_LENGTH = 200;
const TEMPORARY_FAILURE = "Checkout is temporarily unavailable. Please try again.";

function unavailable(context: string, error: unknown): PlaceOrderResult {
  console.error(context, error);
  return { ok: false, error: TEMPORARY_FAILURE };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function boundedString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null;
}

function parseAddress(value: unknown): OrderAddress | null {
  if (!isRecord(value)) return null;
  const fullName = boundedString(value.fullName, 120);
  const street = boundedString(value.street, MAX_TEXT_LENGTH);
  const city = boundedString(value.city, 120);
  const state = boundedString(value.state, 120);
  const postalCode = boundedString(value.postalCode, 32);
  const country = boundedString(value.country, 80);
  if (!fullName || !street || !city || !state || !postalCode || !country) {
    return null;
  }

  const address: OrderAddress = {
    fullName,
    street,
    city,
    state,
    postalCode,
    country,
  };
  if (value.phone !== undefined) {
    const phone = typeof value.phone === "string" ? value.phone.trim() : null;
    if (phone === null || phone.length > 40) return null;
    if (phone) address.phone = phone;
  }
  return address;
}

function parsePlaceOrderInput(value: Record<string, unknown>): PlaceOrderInput | null {
  if (!isRecord(value.cart)) return null;
  const id = boundedString(value.cart.id, MAX_ID_LENGTH);
  const rawLines = value.cart.lines;
  const currency = value.cart.currency;
  if (
    !id ||
    !Array.isArray(rawLines) ||
    rawLines.length === 0 ||
    rawLines.length > MAX_CART_LINES ||
    (currency !== "ARS" && currency !== "USD")
  ) {
    return null;
  }

  const lines: CartLine[] = [];
  for (const rawLine of rawLines) {
    if (!isRecord(rawLine)) return null;
    const productId = boundedString(rawLine.productId, MAX_ID_LENGTH);
    const variantId = boundedString(rawLine.variantId, MAX_ID_LENGTH);
    const quantity = rawLine.quantity;
    if (
      !productId ||
      !variantId ||
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      quantity > MAX_QUANTITY
    ) {
      return null;
    }
    lines.push({ productId, variantId, quantity });
  }

  const shippingAddress = parseAddress(value.shippingAddress);
  const billingAddress = parseAddress(value.billingAddress);
  const buyerName = boundedString(value.buyerName, 120);
  const buyerEmail = boundedString(value.buyerEmail, 254);
  const paymentMethod = value.paymentMethod;
  if (
    !shippingAddress ||
    !billingAddress ||
    !buyerName ||
    !buyerEmail ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail) ||
    (paymentMethod !== "card" && paymentMethod !== "mercadopago")
  ) {
    return null;
  }

  return {
    cart: { id, lines, currency },
    shippingAddress,
    billingAddress,
    paymentMethod,
    buyerEmail,
    buyerName,
  };
}

async function catalogAccepts(lines: CartLine[]): Promise<boolean> {
  const seen = new Set<string>();
  for (const line of lines) {
    const key = JSON.stringify([line.productId, line.variantId]);
    if (seen.has(key)) return false;
    seen.add(key);
    const product = await data.products.getById(line.productId);
    const variant = product?.variants.find((item) => item.id === line.variantId);
    if (!variant || line.quantity > variant.stock) return false;
  }
  return true;
}

export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const rawInput: unknown = input;
  if (!isRecord(rawInput)) {
    return { ok: false, error: "Invalid checkout details" };
  }
  if (
    isRecord(rawInput.cart) &&
    Array.isArray(rawInput.cart.lines) &&
    rawInput.cart.lines.length === 0
  ) {
    return { ok: false, error: "Cart is empty" };
  }
  const checkout = parsePlaceOrderInput(rawInput);
  if (!checkout) return { ok: false, error: "Invalid checkout details" };
  try {
    if (!(await catalogAccepts(checkout.cart.lines))) {
      return { ok: false, error: "Invalid cart" };
    }
  } catch (error) {
    return unavailable("Catalog validation failed", error);
  }

  // The adapter rebuilds line snapshots and totals from catalog data.
  const cart: Cart = {
    id: checkout.cart.id,
    lines: checkout.cart.lines,
    currency: "ARS",
    updatedAt: new Date().toISOString(),
  };
  let order: Order;
  try {
    order = await data.orders.create({
      cart,
      shippingAddress: checkout.shippingAddress,
      billingAddress: checkout.billingAddress,
    });
  } catch (error) {
    if (error instanceof OrderValidationError) {
      return { ok: false, error: "Invalid cart" };
    }
    return unavailable("Order creation failed", error);
  }

  try {
    const charge = await payments.charge({
      amount: order.totals.total.amount,
      currency: order.totals.total.currency,
      method: checkout.paymentMethod,
      orderId: order.id,
      buyer: { email: checkout.buyerEmail, name: checkout.buyerName },
    });
    if (!charge.ok) return { ok: false, error: "Payment failed" };
  } catch (error) {
    return unavailable("Payment processing failed", error);
  }

  return { ok: true, orderId: order.id };
}
