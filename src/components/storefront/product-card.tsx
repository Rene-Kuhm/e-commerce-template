import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { convert, formatMoney } from "@/lib/currency";
import { convert as convertCurrency, formatMoney as formatMoneyIn } from "@/lib/currency";
import { getActiveCurrency } from "@/lib/currency/server";
import { bestPlan, shortPlanLabel } from "@/lib/installments";
import type { Locale, Product } from "@/types";

export async function ProductCard({
  product,
  locale,
  priority = false,
}: {
  product: Product;
  locale: Locale;
  priority?: boolean;
}) {
  const currency = await getActiveCurrency();
  const displayPrice = convertCurrency(product.price, currency);
  const priceLabel = formatMoneyIn(displayPrice, locale);

  const displayOriginal = product.originalPrice
    ? formatMoneyIn(convertCurrency(product.originalPrice, currency), locale)
    : null;

  const installmentLabel = shortPlanLabel(product.price, currency);
  const rating = product.rating;
  const ratingCount = product.ratingCount;

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group flex flex-col gap-2 rounded-[var(--radius-lg)] border p-2.5 transition-all duration-[var(--duration)] hover:-translate-y-0.5 hover:shadow-md"
      aria-label={product.name[locale]}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-[color:var(--color-muted)]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-105"
          style={{
            backgroundImage: `url(${product.images[0]})`,
            viewTransitionName: `product-${product.slug}`,
          }}
          role="img"
          aria-label={product.name[locale]}
        />
        {/* Top-left: discount badge */}
        {product.discountPercent !== undefined && product.discountPercent > 0 && (
          <span
            className="absolute left-1.5 top-1.5 inline-flex items-center rounded-md bg-[color:var(--color-accent)] px-1.5 py-0.5 text-[10px] font-bold text-[color:var(--color-accent-foreground)]"
            aria-label={`${product.discountPercent}% off`}
          >
            -{product.discountPercent}%
          </span>
        )}
        {/* Top-right: free shipping badge (FULL-style) */}
        {product.freeShipping && (
          <span
            className="absolute right-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-md bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold text-white"
            aria-label="Envio gratis"
          >
            ENVIO GRATIS
          </span>
        )}
        {/* Bottom-right: out of stock */}
        {!product.inStock && (
          <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
            Sin stock
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1 px-1">
        {/* Rating */}
        {rating !== undefined && (
          <div className="flex items-center gap-1 text-xs">
            <span className="text-amber-500" aria-hidden>★</span>
            <span className="font-medium">{rating.toFixed(1)}</span>
            {ratingCount !== undefined && (
              <span className="text-[color:var(--color-muted-foreground)]">
                ({ratingCount})
              </span>
            )}
          </div>
        )}

        <h3 className="line-clamp-2 text-sm font-medium leading-tight">
          {product.name[locale]}
        </h3>

        <div className="mt-1 flex flex-col">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold">{priceLabel}</span>
            {displayOriginal && (
              <span className="text-xs text-[color:var(--color-muted-foreground)] line-through">
                {displayOriginal}
              </span>
            )}
          </div>
          {installmentLabel && product.price.amount >= 1000 && (
            <span className="text-xs font-medium text-[color:var(--color-primary)]">
              en {installmentLabel} sin interés
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
