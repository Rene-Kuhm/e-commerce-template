import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import { data, OrderValidationError } from "@/lib/data";
import { payments } from "@/lib/payments";
import {
  placeOrder,
  type PlaceOrderInput,
  type PlaceOrderResult,
} from "./orders";

const address = {
  fullName: "Test Buyer",
  street: "Calle 1",
  city: "CABA",
  state: "CABA",
  postalCode: "C1000",
  country: "Argentina",
  phone: "",
};

function validInput(): PlaceOrderInput {
  return {
    cart: {
      id: "cart-checkout",
      currency: "ARS",
      lines: [{ productId: "prod-7", variantId: "negro", quantity: 1 }],
    },
    shippingAddress: { ...address },
    billingAddress: { ...address },
    paymentMethod: "card",
    buyerEmail: "buyer@example.com",
    buyerName: "Test Buyer",
  };
}

type MutateInput = (input: PlaceOrderInput) => void;

function changeLine(
  patch: Partial<PlaceOrderInput["cart"]["lines"][number]>
): MutateInput {
  return (input) => Object.assign(input.cart.lines[0]!, patch);
}

afterEach(() => vi.restoreAllMocks());

describe("placeOrder", () => {
  it("keeps a typed caller contract while rejecting malformed runtime input", async () => {
    expectTypeOf(placeOrder).parameter(0).toEqualTypeOf<PlaceOrderInput>();
    const call = Reflect.apply(placeOrder, undefined, [null]) as Promise<PlaceOrderResult>;

    await expect(call).resolves.toEqual({
      ok: false,
      error: "Invalid checkout details",
    });
  });

  it.each([
    ["an empty cart", (input: PlaceOrderInput) => (input.cart.lines = [])],
    ["an oversized product ID", changeLine({ productId: "p".repeat(129) })],
    ["a zero quantity", changeLine({ quantity: 0 })],
    ["a fractional quantity", changeLine({ quantity: 1.5 })],
    ["an unsupported payment", (input: PlaceOrderInput) => Reflect.set(input, "paymentMethod", "cash")],
    ["an invalid email", (input: PlaceOrderInput) => (input.buyerEmail = "invalid")],
    ["a blank buyer name", (input: PlaceOrderInput) => (input.buyerName = " ")],
    [
      "an incomplete shipping address",
      (input: PlaceOrderInput) => Reflect.deleteProperty(input.shippingAddress, "street"),
    ],
  ])("rejects %s before side effects", async (_case, mutate) => {
    const input = validInput();
    mutate(input);
    const createOrder = vi.spyOn(data.orders, "create");
    const charge = vi.spyOn(payments, "charge");

    const result = await placeOrder(input);

    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/^(Cart is empty|Invalid checkout details)$/);
    expect(createOrder).not.toHaveBeenCalled();
    expect(charge).not.toHaveBeenCalled();
  });

  it.each([
    ["an unknown product", changeLine({ productId: "missing-product" })],
    ["an unknown variant", changeLine({ variantId: "missing-variant" })],
    [
      "a duplicate line",
      (input: PlaceOrderInput) => input.cart.lines.push({ ...input.cart.lines[0]! }),
    ],
    ["quantity above stock", changeLine({ quantity: 16 })],
  ])("rejects %s without persisting or charging", async (_case, mutate) => {
    const input = validInput();
    mutate(input);
    const createOrder = vi.spyOn(data.orders, "create");
    const charge = vi.spyOn(payments, "charge");

    await expect(placeOrder(input)).resolves.toEqual({
      ok: false,
      error: "Invalid cart",
    });
    expect(createOrder).not.toHaveBeenCalled();
    expect(charge).not.toHaveBeenCalled();
  });

  it("does not expose unexpected order persistence failures", async () => {
    const failure = new Error("database connection details");
    vi.spyOn(data.orders, "create").mockRejectedValue(failure);
    const charge = vi.spyOn(payments, "charge");
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);

    await expect(placeOrder(validInput())).resolves.toEqual({
      ok: false,
      error: "Checkout is temporarily unavailable. Please try again.",
    });
    expect(log).toHaveBeenCalledWith("Order creation failed", failure);
    expect(charge).not.toHaveBeenCalled();
  });

  it("maps typed order validation failures to an invalid cart", async () => {
    vi.spyOn(data.orders, "create").mockRejectedValue(
      new OrderValidationError("Catalog changed")
    );
    const charge = vi.spyOn(payments, "charge");

    await expect(placeOrder(validInput())).resolves.toEqual({
      ok: false,
      error: "Invalid cart",
    });
    expect(charge).not.toHaveBeenCalled();
  });

  it("charges canonical ARS totals despite tampered USD cart data", async () => {
    const input = validInput();
    input.cart.currency = "USD";
    Reflect.set(input.cart.lines[0]!, "productSnapshot", {
      priceArs: 1,
      slug: "tampered",
    });
    const charge = vi
      .spyOn(payments, "charge")
      .mockResolvedValue({ ok: true, transactionId: "tx-canonical" });

    const result = await placeOrder(input);

    expect(result.ok).toBe(true);
    expect(charge).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 21_045, currency: "ARS" })
    );
    const order = await data.orders.get(result.orderId!);
    expect(order?.totals.subtotal).toEqual({ amount: 14_500, currency: "ARS" });
    expect(order?.lines[0]?.productSnapshot?.slug).toBe("cartera-tote-lona");
  });
});
