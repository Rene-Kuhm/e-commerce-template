"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/storefront/cart-provider";
import type { Product, ProductVariant } from "@/types";

interface ProductPurchasePanelProps {
  product: Product;
  /** Localized labels (passed from server to avoid client-side i18n). */
  labels: {
    variants: string;
    quantity: string;
    addToCart: string;
    buyNow: string;
    outOfStock: string;
  };
}

export function ProductPurchasePanel({
  product,
  labels,
}: ProductPurchasePanelProps) {
  const [variantId, setVariantId] = React.useState<string | null>(
    product.variants.find((v) => v.stock > 0)?.id ?? null
  );
  const [quantity, setQuantity] = React.useState(1);
  const { addLine } = useCart();

  const selectedVariant: ProductVariant | undefined = product.variants.find(
    (v) => v.id === variantId
  );
  const canAdd = !!selectedVariant && selectedVariant.stock > 0;

  const handleAdd = () => {
    if (!selectedVariant) return;
    addLine({
      productId: product.id,
      variantId: selectedVariant.id,
      quantity,
      productSnapshot: {
        name: product.name,
        slug: product.slug,
        image: product.images[0] ?? "",
        priceArs: product.price.amount,
        variantLabel: selectedVariant.label,
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-semibold">{labels.variants}</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup">
          {product.variants.map((v) => {
            const isSelected = variantId === v.id;
            const isDisabled = v.stock === 0;
            return (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isDisabled}
                onClick={() => setVariantId(v.id)}
                className={[
                  "flex items-center gap-2 rounded-[var(--radius)] border px-3 py-2 text-sm transition-colors",
                  isSelected
                    ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)]/5"
                    : "hover:bg-[color:var(--color-muted)]",
                  isDisabled ? "cursor-not-allowed opacity-40 line-through" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {v.swatch ? (
                  <span
                    aria-hidden
                    className="h-3 w-3 rounded-full border"
                    style={{ backgroundColor: v.swatch }}
                  />
                ) : null}
                {v.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">{labels.quantity}</span>
        <div className="flex items-center rounded-[var(--radius)] border">
          <button
            type="button"
            aria-label="-"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="h-9 w-9 hover:bg-[color:var(--color-muted)]"
          >
            −
          </button>
          <span className="w-10 text-center text-sm" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="+"
            onClick={() =>
              setQuantity((q) =>
                selectedVariant ? Math.min(selectedVariant.stock, q + 1) : q
              )
            }
            className="h-9 w-9 hover:bg-[color:var(--color-muted)]"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          onClick={handleAdd}
          disabled={!canAdd}
          className="flex-1"
          size="lg"
        >
          {canAdd ? labels.addToCart : labels.outOfStock}
        </Button>
        <Button
          variant="secondary"
          disabled={!canAdd}
          onClick={handleAdd}
          size="lg"
        >
          {labels.buyNow}
        </Button>
      </div>
    </div>
  );
}
