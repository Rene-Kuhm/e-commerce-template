import { describe, expect, it } from "vitest";
import { stubPaymentProvider } from "./stub";

describe("stubPaymentProvider", () => {
  it("approves a positive amount", async () => {
    const result = await stubPaymentProvider.charge({
      amount: 15000,
      currency: "ARS",
      method: "card",
      orderId: "test-order-1",
    });
    expect(result.ok).toBe(true);
    expect(result.transactionId).toBeTruthy();
  });

  it("rejects zero or negative amounts", async () => {
    const result = await stubPaymentProvider.charge({
      amount: 0,
      currency: "ARS",
      method: "card",
      orderId: "test-order-2",
    });
    expect(result.ok).toBe(false);
  });

  it("returns a transaction id that includes the order id", async () => {
    const result = await stubPaymentProvider.charge({
      amount: 1000,
      currency: "ARS",
      method: "mercadopago",
      orderId: "my-order",
    });
    expect(result.transactionId).toContain("my-order");
  });
});
