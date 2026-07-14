/**
 * Payment provider contract.
 *
 * All payment processing goes through this interface. The demo ships with
 * a stub implementation in `./stub.ts`. To wire a real provider, implement
 * `PaymentProvider` and swap the export in `./index.ts`. The checkout
 * flow does not need to change.
 */

export type PaymentMethod = "card" | "mercadopago";

export interface ChargeInput {
  amount: number;
  currency: "ARS" | "USD";
  method: PaymentMethod;
  /** Idempotency key — same key returns the same result, never double-charges. */
  orderId: string;
  /** Optional buyer info for fraud signals. */
  buyer?: { email?: string; name?: string };
}

export interface ChargeResult {
  ok: boolean;
  transactionId?: string;
  error?: string;
}

export interface PaymentProvider {
  charge(input: ChargeInput): Promise<ChargeResult>;
}
