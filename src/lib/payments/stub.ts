/**
 * Stub payment provider for the demo. Always succeeds. Do NOT use in
 * production — wire Stripe and Mercado Pago instead. See docs/payments.md.
 */

import type { ChargeInput, ChargeResult, PaymentProvider } from "./types";

export const stubPaymentProvider: PaymentProvider = {
  async charge(input: ChargeInput): Promise<ChargeResult> {
    // Simulated network latency for a more realistic UX.
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (input.amount <= 0) {
      return { ok: false, error: "Amount must be positive" };
    }
    return {
      ok: true,
      transactionId: `stub-${input.orderId}-${Date.now()}`,
    };
  },
};
