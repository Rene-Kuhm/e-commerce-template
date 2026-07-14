"use server";

import { data } from "@/lib/data";
import { payments } from "@/lib/payments";
import type { CartLine, OrderAddress } from "@/types";
import type { PaymentMethod } from "@/lib/payments/types";
import type { Cart } from "@/types";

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

export async function placeOrder(
  input: PlaceOrderInput
): Promise<PlaceOrderResult> {
  if (input.cart.lines.length === 0) {
    return { ok: false, error: "Cart is empty" };
  }

  // Use the in-memory adapter to compute totals via createOrder. The
  // adapter re-reads current catalog prices so the client cannot tamper
  // with the cart snapshot to change the order total.
  const cart: Cart = {
    id: input.cart.id,
    lines: input.cart.lines,
    currency: input.cart.currency,
    updatedAt: new Date().toISOString(),
  };
  const order = await data.orders.create({
    cart,
    shippingAddress: input.shippingAddress,
    billingAddress: input.billingAddress,
  });

  const charge = await payments.charge({
    amount: order.totals.total.amount,
    currency: order.totals.total.currency,
    method: input.paymentMethod,
    orderId: order.id,
    buyer: { email: input.buyerEmail, name: input.buyerName },
  });
  if (!charge.ok) {
    return { ok: false, error: charge.error ?? "Payment failed" };
  }

  return { ok: true, orderId: order.id };
}
