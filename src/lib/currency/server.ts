/**
 * Server-only currency helpers. Importing this from a Client Component will
 * break the build — use `lib/currency` (the index) for the pure helpers.
 */

import "server-only";
import { cookies } from "next/headers";
import { COOKIE_NAME, DEFAULT_CURRENCY, isCurrency, type Currency } from "./index";

export async function getActiveCurrency(): Promise<Currency> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  return value && isCurrency(value) ? value : DEFAULT_CURRENCY;
}
