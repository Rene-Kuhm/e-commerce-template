/**
 * Currency formatting and conversion.
 *
 * Source of truth for the active currency is the `currency` cookie. Server
 * components read it from `next/headers`. The default is ARS, set on the
 * first request by the locale middleware.
 *
 * FX rates below are demo-only — hard-coded snapshot for the template.
 * Replace with a live rate provider in production.
 */

import type { Currency as CurrencyType, Money } from "@/types";

export const COOKIE_NAME = "currency";

const FX_FROM_ARS: Record<CurrencyType, number> = {
  ARS: 1,
  USD: 1 / 1200, // demo snapshot
};

export const SUPPORTED_CURRENCIES: readonly CurrencyType[] = ["ARS", "USD"];
export const DEFAULT_CURRENCY: CurrencyType = "ARS";
export type Currency = CurrencyType;

export function isCurrency(value: string): value is Currency {
  return (SUPPORTED_CURRENCIES as readonly string[]).includes(value);
}

export function convert(money: Money, target: Currency): Money {
  if (money.currency === target) return money;
  const arsAmount = money.currency === "ARS"
    ? money.amount
    : money.amount / FX_FROM_ARS[money.currency];
  return {
    amount: Math.round(arsAmount * FX_FROM_ARS[target]),
    currency: target,
  };
}

const formatters: Map<string, Intl.NumberFormat> = new Map();

function getFormatter(currency: CurrencyType, locale: string): Intl.NumberFormat {
  const key = `${locale}__${currency}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "ARS" ? 0 : 2,
    });
    formatters.set(key, formatter);
  }
  return formatter;
}

export function formatMoney(money: Money, locale: string): string {
  return getFormatter(money.currency, locale).format(money.amount);
}

export function formatConverted(
  money: Money,
  target: Currency,
  locale: string
): string {
  return formatMoney(convert(money, target), locale);
}

export function formatPriceInActive(
  priceArs: number,
  currency: Currency,
  locale: string
): string {
  const money: Money = { amount: priceArs, currency: "ARS" };
  return formatConverted(money, currency, locale);
}
