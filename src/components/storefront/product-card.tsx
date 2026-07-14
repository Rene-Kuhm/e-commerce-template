import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { convert, formatMoney } from "@/lib/currency";
import { getActiveCurrency } from "@/lib/currency/server";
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
  const displayPrice = convert(product.price, currency);
  const priceLabel = formatMoney(displayPrice, locale);

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group flex flex-col gap-3 rounded-[var(--radius-lg)] border p-3 transition-colors duration-[var(--duration)] hover:bg-[color:var(--color-muted)]"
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
        {!product.inStock && (
          <Badge
            variant="muted"
            className="absolute left-2 top-2"
            aria-label={product.name[locale]}
          >
            Sin stock
          </Badge>
        )}
        {priority && (
          <Badge variant="muted" className="absolute right-2 top-2">
            {product.sustainability.score}/5
          </Badge>
        )}
      </div>
      <div className="flex flex-col gap-1 px-1">
        <h3 className="line-clamp-1 font-medium">{product.name[locale]}</h3>
        <p className="line-clamp-2 text-sm text-[color:var(--color-muted-foreground)]">
          {product.shortDescription[locale]}
        </p>
        <p className="mt-1 text-sm font-semibold">{priceLabel}</p>
      </div>
    </Link>
  );
}
