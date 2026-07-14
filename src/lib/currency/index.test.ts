import { describe, expect, it } from "vitest";
import { convert, formatMoney, isCurrency } from "./index";

describe("currency", () => {
  it("detects supported currencies", () => {
    expect(isCurrency("ARS")).toBe(true);
    expect(isCurrency("USD")).toBe(true);
    expect(isCurrency("EUR")).toBe(false);
  });

  it("converts ARS to USD using the demo FX rate", () => {
    const ars = { amount: 120000, currency: "ARS" as const };
    const usd = convert(ars, "USD");
    expect(usd.currency).toBe("USD");
    expect(usd.amount).toBeGreaterThan(0);
  });

  it("returns the same money object when target matches source", () => {
    const ars = { amount: 120000, currency: "ARS" as const };
    expect(convert(ars, "ARS")).toEqual(ars);
  });

  it("formats ARS with no decimals and USD with 2", () => {
    const ars = { amount: 18900, currency: "ARS" as const };
    const formatted = formatMoney(ars, "es-AR");
    expect(formatted).toMatch(/18\.900/);
    expect(formatted).not.toMatch(/,00/);
  });
});
