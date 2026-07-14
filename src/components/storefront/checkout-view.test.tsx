import type { ComponentProps } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { PlaceOrderInput, PlaceOrderResult } from "@/app/actions/orders";
import { CheckoutView } from "./checkout-view";

const mocks = vi.hoisted(() => ({
  clear: vi.fn(),
  placeOrder: vi.fn<(input: PlaceOrderInput) => Promise<PlaceOrderResult>>(),
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.push }),
}));

vi.mock("@/app/actions/orders", () => ({ placeOrder: mocks.placeOrder }));

vi.mock("./cart-provider", () => ({
  useCart: () => ({
    cart: {
      id: "cart-checkout",
      currency: "ARS",
      updatedAt: "2026-07-14T00:00:00.000Z",
      lines: [
        {
          productId: "prod-1",
          variantId: "m",
          quantity: 1,
          productSnapshot: {
            name: { "es-AR": "Product", "en-US": "Product" },
            slug: "product",
            image: "/product.jpg",
            priceArs: 50_000,
            variantLabel: "M",
          },
        },
      ],
    },
    clear: mocks.clear,
    isReady: true,
  }),
}));

const labels = new Proxy(
  {} as ComponentProps<typeof CheckoutView>["labels"],
  { get: (_target, key) => String(key) }
);

function expectFieldMetadata(
  label: string,
  name: string,
  autoComplete: string
) {
  const field = screen.getByLabelText(label);
  expect(field).toHaveAttribute("name", name);
  expect(field).toHaveAttribute("autocomplete", autoComplete);
}

afterEach(() => vi.clearAllMocks());

describe("CheckoutView", () => {
  it("shows free shipping at the ARS 50,000 threshold", () => {
    render(<CheckoutView locale="es-AR" currency="ARS" labels={labels} />);

    const summary = screen.getByLabelText("checkout-summary");
    expect(within(summary).getByText("—")).toBeInTheDocument();
  });

  it("submits a complete alternate billing address", async () => {
    const user = userEvent.setup();
    mocks.placeOrder.mockResolvedValueOnce({ ok: true, orderId: "order-1" });
    render(<CheckoutView locale="es-AR" currency="ARS" labels={labels} />);

    expectFieldMetadata("name", "shipping-full-name", "shipping name");
    expectFieldMetadata("email", "shipping-email", "shipping email");
    expectFieldMetadata("street", "shipping-street", "shipping address-line1");
    expectFieldMetadata("city", "shipping-city", "shipping address-level2");
    expectFieldMetadata("state", "shipping-state", "shipping address-level1");
    expectFieldMetadata("postalCode", "shipping-postal-code", "shipping postal-code");
    expectFieldMetadata("country", "shipping-country", "shipping country-name");
    expectFieldMetadata("phone", "shipping-phone", "shipping tel");

    await user.type(screen.getByLabelText("name"), "Shipping Buyer");
    await user.type(screen.getByLabelText("email"), "buyer@example.com");
    await user.type(screen.getByLabelText("street"), "Shipping Street");
    await user.type(screen.getByLabelText("city"), "CABA");
    await user.type(screen.getByLabelText("state"), "CABA");
    await user.type(screen.getByLabelText("postalCode"), "C1000");
    await user.click(screen.getByRole("button", { name: "next" }));

    await user.click(screen.getByLabelText("sameAsShipping"));
    expectFieldMetadata("fullName", "billing-full-name", "billing name");
    expectFieldMetadata("street", "billing-street", "billing address-line1");
    expectFieldMetadata("city", "billing-city", "billing address-level2");
    expectFieldMetadata("state", "billing-state", "billing address-level1");
    expectFieldMetadata("postalCode", "billing-postal-code", "billing postal-code");
    expectFieldMetadata("country", "billing-country", "billing country-name");

    await user.type(screen.getByLabelText("fullName"), "Billing Buyer");
    await user.type(screen.getByLabelText("street"), "Billing Street");
    await user.type(screen.getByLabelText("city"), "Montevideo");
    await user.type(screen.getByLabelText("state"), "Montevideo");
    await user.type(screen.getByLabelText("postalCode"), "11000");
    await user.clear(screen.getByLabelText("country"));
    await user.type(screen.getByLabelText("country"), "Uruguay");
    await user.click(screen.getByRole("button", { name: "next" }));
    await user.click(screen.getByRole("button", { name: "placeOrder" }));

    await waitFor(() => expect(mocks.placeOrder).toHaveBeenCalledOnce());
    expect(mocks.placeOrder).toHaveBeenCalledWith(
      expect.objectContaining({
        billingAddress: expect.objectContaining({
          fullName: "Billing Buyer",
          street: "Billing Street",
          city: "Montevideo",
          state: "Montevideo",
          postalCode: "11000",
          country: "Uruguay",
        }),
      })
    );
    expect(mocks.clear).toHaveBeenCalledOnce();
    expect(mocks.push).toHaveBeenCalledWith(
      "/es-AR/checkout/confirmation?orderId=order-1"
    );
  });
});
