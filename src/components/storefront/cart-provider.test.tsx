import { describe, expect, it, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "./cart-provider";
import type { ReactNode } from "react";

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

describe("CartProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("creates an empty cart on first read", async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    // Wait for hydration
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    expect(result.current.cart).not.toBeNull();
    expect(result.current.count).toBe(0);
  });

  it("adds a line and increments the count", async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    act(() => {
      result.current.addLine({
        productId: "p1",
        variantId: "v1",
        quantity: 2,
      });
    });
    expect(result.current.count).toBe(2);
  });

  it("merges quantities when the same variant is added twice", async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    act(() => {
      result.current.addLine({ productId: "p1", variantId: "v1", quantity: 1 });
    });
    act(() => {
      result.current.addLine({ productId: "p1", variantId: "v1", quantity: 3 });
    });
    expect(result.current.count).toBe(4);
    expect(result.current.cart?.lines).toHaveLength(1);
  });

  it("keeps product-local variants independent after hydration", async () => {
    window.localStorage.setItem(
      "cart-v1",
      JSON.stringify({
        id: "persisted-cart",
        currency: "ARS",
        updatedAt: "2026-07-14T00:00:00.000Z",
        lines: [{ productId: "prod-6", variantId: "negro", quantity: 1 }],
      })
    );
    const { result } = renderHook(() => useCart(), { wrapper });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });

    act(() => {
      result.current.addLine({
        productId: "prod-7",
        variantId: "negro",
        quantity: 1,
      });
    });
    expect(result.current.cart?.lines).toHaveLength(2);

    act(() => {
      result.current.updateLine(
        { productId: "prod-6", variantId: "negro" },
        3
      );
    });
    expect(result.current.cart?.lines).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ productId: "prod-6", quantity: 3 }),
        expect.objectContaining({ productId: "prod-7", quantity: 1 }),
      ])
    );

    act(() => {
      result.current.removeLine({ productId: "prod-7", variantId: "negro" });
    });
    expect(result.current.cart?.lines).toEqual([
      expect.objectContaining({ productId: "prod-6", quantity: 3 }),
    ]);
  });

  it("updates a line quantity and removes it when zero", async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    act(() => {
      result.current.addLine({ productId: "p1", variantId: "v1", quantity: 1 });
    });
    act(() => {
      result.current.updateLine({ productId: "p1", variantId: "v1" }, 5);
    });
    expect(result.current.cart?.lines[0]?.quantity).toBe(5);
    act(() => {
      result.current.updateLine({ productId: "p1", variantId: "v1" }, 0);
    });
    expect(result.current.cart?.lines).toHaveLength(0);
  });

  it("clears all lines", async () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    act(() => {
      result.current.addLine({ productId: "p1", variantId: "v1", quantity: 1 });
      result.current.addLine({ productId: "p1", variantId: "v2", quantity: 1 });
    });
    act(() => {
      result.current.clear();
    });
    expect(result.current.count).toBe(0);
  });
});
