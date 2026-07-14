import type { CartLineKey } from "@/types";

export function isSameCartLine(
  left: CartLineKey,
  right: CartLineKey
): boolean {
  return left.productId === right.productId && left.variantId === right.variantId;
}

export function cartLineRenderKey(key: CartLineKey): string {
  return JSON.stringify([key.productId, key.variantId]);
}
