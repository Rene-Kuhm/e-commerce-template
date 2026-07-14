/**
 * Payment entry point. The whole storefront talks to this module.
 * Swap `stubPaymentProvider` for a real provider (Stripe, Mercado Pago)
 * by implementing `PaymentProvider` in `./types.ts` and re-exporting here.
 */

import { stubPaymentProvider } from "./stub";
import type { PaymentProvider } from "./types";

export const payments: PaymentProvider = stubPaymentProvider;

export * from "./types";
