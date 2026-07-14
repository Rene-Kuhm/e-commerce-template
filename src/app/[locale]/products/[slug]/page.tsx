import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { convert, formatMoney } from "@/lib/currency";
import { getActiveCurrency } from "@/lib/currency/server";
import { ProductPurchasePanel } from "@/components/storefront/product-purchase-panel";
import { ProductCard } from "@/components/storefront/product-card";
import type { Locale } from "@/types";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = await getTranslations(locale);
  const product = await data.products.getBySlug(slug);
  if (!product) notFound();

  const [currency, related] = await Promise.all([
    getActiveCurrency(),
    data.products.getRelated(product.id, 4),
  ]);
  const displayPrice = convert(product.price, currency);
  const priceLabel = formatMoney(displayPrice, locale);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav className="text-sm text-[color:var(--color-muted-foreground)]">
        <a href={`/${locale}`} className="hover:underline">
          {t("nav.home")}
        </a>{" "}
        /{" "}
        <a
          href={`/${locale}/categories/${product.category}`}
          className="hover:underline"
        >
          {t(`nav.${product.category === "home" ? "homeCategory" : product.category}`)}
        </a>{" "}
        / <span>{product.name[locale]}</span>
      </nav>

      <article className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <div
            className="aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--color-muted)] bg-cover bg-center"
            style={{
              backgroundImage: `url(${product.images[0]})`,
              viewTransitionName: `product-${product.slug}`,
            }}
            role="img"
            aria-label={product.name[locale]}
          />
          <ul className="grid grid-cols-3 gap-2">
            {product.images.slice(0, 3).map((src, i) => (
              <li
                key={i}
                className="aspect-square overflow-hidden rounded-[var(--radius)] border bg-[color:var(--color-muted)] bg-cover bg-center"
                style={{ backgroundImage: `url(${src})` }}
                role="img"
                aria-label={`${product.name[locale]} ${i + 1}`}
              />
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              {product.name[locale]}
            </h1>
            <p className="mt-2 text-2xl font-semibold">{priceLabel}</p>
            <p className="mt-2 text-[color:var(--color-muted-foreground)]">
              {product.shortDescription[locale]}
            </p>
          </div>

          <ProductPurchasePanel
            product={product}
            labels={{
              variants: t("pdp.variants"),
              quantity: t("pdp.quantity"),
              addToCart: t("pdp.addToCart"),
              buyNow: t("pdp.buyNow"),
              outOfStock: t("pdp.outOfStock"),
            }}
          />

          <div className="prose prose-sm max-w-none text-[color:var(--color-foreground)]">
            <p className="whitespace-pre-line text-[color:var(--color-muted-foreground)]">
              {product.longDescription[locale]}
            </p>
          </div>

          <section
            aria-label={t("pdp.sustainability")}
            className="rounded-[var(--radius-lg)] border p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                {t("pdp.sustainability")}
              </h2>
              <Badge variant="success">
                {t("pdp.scoreLabel")}: {product.sustainability.score}/5
              </Badge>
            </div>
            <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[color:var(--color-muted-foreground)]">
                  {t("pdp.co2eLabel")}
                </dt>
                <dd className="font-medium">
                  {product.sustainability.co2eKg} kg
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--color-muted-foreground)]">
                  {t("pdp.materialsLabel")}
                </dt>
                <dd className="font-medium">
                  {product.sustainability.materials.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--color-muted-foreground)]">
                  {t("pdp.originLabel")}
                </dt>
                <dd className="font-medium">{product.sustainability.origin}</dd>
              </div>
            </dl>
          </section>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">
            {t("pdp.relatedTitle")}
          </h2>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
