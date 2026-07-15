/**
 * Installments (cuotas) — the killer feature of LatAm e-commerce.
 *
 * Argentinian shoppers expect to see "6 cuotas de $ X" or "12x sin interés"
 * on every product card and PDP. We compute the per-installment amount
 * from a Money value and format it with the right currency.
 *
 * The default plan is 3 cuotas sin interés, with 6 cuotas promoted on
 * products above a threshold and 12 cuotas as a stretch for big-ticket
 * items. Tune the rules per market.
 */

import { formatMoney, type Currency } from "@/lib/currency";
import type { Money } from "@/types";

export interface InstallmentPlan {
  /** Number of installments (e.g. 3, 6, 12). */
  count: number;
  /** Per-installment amount in major units of the price currency. */
  perInstallment: number;
  /** Whether the plan advertises interest-free ("sin interés"). */
  interestFree: boolean;
}

/** Common installment counts shown across the storefront. */
export const DEFAULT_INSTALLMENT_COUNTS = [3, 6, 12] as const;

/**
 * Pick the best headline plan for a product. The store usually shows the
 * largest plan that still keeps the per-installment above a meaningful
 * threshold (so the price doesn't look like fractions of a cent).
 */
export function bestPlan(price: Money): InstallmentPlan {
  const count = price.amount >= 200000 ? 12 : price.amount >= 60000 ? 6 : 3;
  return planFor(price, count, true);
}

export function planFor(
  price: Money,
  count: number,
  interestFree: boolean
): InstallmentPlan {
  const perInstallment = Math.round(price.amount / count);
  return { count, perInstallment, interestFree };
}

/** Full label: "6 cuotas sin interés de $ 5.100" */
export function planLabel(price: Money, count: number, interestFree: boolean): string {
  const { perInstallment } = planFor(price, count, interestFree);
  const formatted = formatMoney(
    { amount: perInstallment, currency: price.currency },
    "es-AR"
  );
  return interestFree
    ? `${count} cuotas sin interés de ${formatted}`
    : `${count} cuotas de ${formatted}`;
}

/** Compact short-form for product cards: "6x $ 5.100" */
export function shortPlanLabel(price: Money, currency: Currency): string {
  const { count, perInstallment } = bestPlan(price);
  return `${count}x ${formatMoney({ amount: perInstallment, currency }, "es-AR")}`;
}
