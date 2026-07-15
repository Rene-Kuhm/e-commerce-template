import Link from "next/link";
import { Carousel } from "./carousel";
import { ProductCard } from "./product-card";
import type { Locale, Product } from "@/types";

/**
 * A horizontal product carousel section: title + "ver todo" link +
 * scrollable row of ProductCards. Used to compose the dense home page.
 */
export function ProductSection({
  title,
  subtitle,
  href,
  locale,
  products,
  seeAllLabel,
}: {
  title: string;
  subtitle?: string;
  href: string;
  locale: Locale;
  products: Product[];
  seeAllLabel: string;
}) {
  if (products.length === 0) return null;
  return (
    <section aria-label={title} className="mt-10">
      <header className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          {subtitle ? (
            <p className="mt-1 text-sm text-[color:var(--color-muted-foreground)]">
              {subtitle}
            </p>
          ) : null}
        </div>
        <Link
          href={href}
          className="text-sm font-medium text-[color:var(--color-primary)] hover:underline"
        >
          {seeAllLabel}
        </Link>
      </header>
      <Carousel ariaLabel={title}>
        {products.map((p) => (
          <div
            key={p.id}
            className="w-[calc(50%-0.375rem)] flex-shrink-0 snap-start sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]"
          >
            <ProductCard product={p} locale={locale} />
          </div>
        ))}
      </Carousel>
    </section>
  );
}
