import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { ProductSection } from "@/components/storefront/product-section";
import { BenefitsRow } from "@/components/storefront/benefits-row";
import { PromoHero } from "@/components/storefront/promo-hero";
import { ProductCard } from "@/components/storefront/product-card";
import { Badge } from "@/components/ui/badge";
import { convert, formatMoney } from "@/lib/currency";
import { getActiveCurrency } from "@/lib/currency/server";
import { bestPlan, shortPlanLabel } from "@/lib/installments";
import type { Locale, Product } from "@/types";
import { Suspense } from "react";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);

  // Server data — kept sequential to keep the first paint fast
  const [
    featured,
    categories,
    allProductsPage1,
    allProductsPage2,
    dealOfTheDay,
    currency,
  ] = await Promise.all([
    data.products.getFeatured(8),
    data.products.getCategories(),
    data.products.list({ page: 1, pageSize: 12, sort: "newest" }),
    data.products.list({ page: 2, pageSize: 12, sort: "newest" }),
    data.products.list({ sort: "price-asc", pageSize: 24 }),
    getActiveCurrency(),
  ]);

  // "Inspired by your recent views" — recently viewed would come from a
  // cookie in production; for the demo we use a stable subset.
  const recent = allProductsPage1.items.slice(0, 8);

  // "Related to your visits" — biggest category
  const bigCategory = categories[0];
  const moreFromCategory = bigCategory
    ? (
        await data.products.list({
          category: bigCategory.slug,
          pageSize: 8,
          sort: "relevance",
        })
      ).items
    : [];

  // "Trends" — products with the "tendencia" tag, or fallback to featured
  const allProducts = await data.products.list({ pageSize: 100 });
  const trends = allProducts.items.filter((p) =>
    p.tags.includes("tendencia")
  );
  const trendsList = trends.length > 0 ? trends.slice(0, 8) : featured;

  // "Deals of the day" — products with discountPercent
  const deals = allProducts.items
    .filter((p) => (p.discountPercent ?? 0) > 0)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0))
    .slice(0, 6);

  // Hero pick = the highest-discount deal
  const heroPick = dealOfTheDay.items.find(
    (p) => (p.discountPercent ?? 0) > 0
  );

  return (
    <main className="mx-auto max-w-6xl px-6 py-8 sm:py-10">
      {/* Promo hero */}
      <PromoHero
        eyebrow={t("home.promoEyebrow")}
        title={t("home.promoTitle")}
        body={t("home.promoBody")}
        cta={t("home.promoCta")}
        href={`/${locale}/categories/apparel`}
        visual={
          heroPick ? (
            <DealCardVisual
              product={heroPick}
              locale={locale}
              currency={currency}
              labels={{
                price: "Precio hoy",
                original: "Antes",
                off: "OFF",
                cta: t("home.promoCta"),
              }}
            />
          ) : null
        }
      />

      <BenefitsRow />

      <ProductSection
        title={t("home.dealsTitle")}
        subtitle={t("home.dealsSubtitle")}
        href={`/${locale}/categories/apparel?sort=price-asc`}
        locale={locale}
        products={deals}
        seeAllLabel={t("home.seeAll")}
      />

      <ProductSection
        title={t("home.recentTitle")}
        subtitle={t("home.recentSubtitle")}
        href={`/${locale}/categories/apparel`}
        locale={locale}
        products={recent}
        seeAllLabel={t("home.seeAll")}
      />

      {bigCategory && moreFromCategory.length > 0 && (
        <ProductSection
          title={`${t("home.moreFromCategoryTitle")} (${bigCategory.name[locale]})`}
          subtitle={t("home.moreFromCategorySubtitle")}
          href={`/${locale}/categories/${bigCategory.slug}`}
          locale={locale}
          products={moreFromCategory}
          seeAllLabel={t("home.seeAll")}
        />
      )}

      <ProductSection
        title={t("home.trendsTitle")}
        subtitle={t("home.trendsSubtitle")}
        href={`/${locale}/categories/accessories`}
        locale={locale}
        products={trendsList}
        seeAllLabel={t("home.seeAll")}
      />

      {/* Featured grid: 3 columns, 6 products (MercadoLibre-like) */}
      <section aria-label={t("home.featuredTitle")} className="mt-10">
        <header className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              {t("home.featuredTitle")}
            </h2>
            <p className="mt-1 text-sm text-[color:var(--color-muted-foreground)]">
              {t("home.featuredSubtitle")}
            </p>
          </div>
        </header>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((p) => (
            <li key={p.id}>
              <ProductCard product={p} locale={locale} priority />
            </li>
          ))}
        </ul>
      </section>

      {/* Categories grid */}
      <section className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`/${locale}/categories/${c.slug}`}
            className="group relative flex aspect-[5/4] items-end overflow-hidden rounded-[var(--radius-lg)] border p-5"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-105"
              style={{ backgroundImage: `url(${c.image})` }}
              role="img"
              aria-label={c.name[locale]}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="relative">
              <Badge variant="muted" className="bg-white/90 text-black">
                {t("common.viewAll")}
              </Badge>
              <p className="mt-2 text-xl font-semibold text-white">
                {c.name[locale]}
              </p>
            </div>
          </a>
        ))}
      </section>

      {/* Sustainability callout */}
      <section className="mt-12 rounded-[var(--radius-lg)] border p-8 sm:p-12">
        <span className="text-xs uppercase tracking-widest text-[color:var(--color-muted-foreground)]">
          {t("home.sustainabilityTitle")}
        </span>
        <p className="mt-3 max-w-2xl text-balance text-2xl font-medium">
          {t("home.sustainabilityBody")}
        </p>
      </section>
    </main>
  );
}

function DealCardVisual({
  product,
  locale,
  currency,
  labels,
}: {
  product: Product;
  locale: Locale;
  currency: "ARS" | "USD";
  labels: { price: string; original: string; off: string; cta: string };
}) {
  const price = convert(product.price, currency);
  const original = product.originalPrice
    ? convert(product.originalPrice, currency)
    : null;
  return (
    <div className="absolute inset-0 flex flex-col p-5 text-[color:var(--color-foreground)]">
      <div
        className="flex-1 rounded-[var(--radius)] bg-cover bg-center"
        style={{ backgroundImage: `url(${product.images[0]})` }}
        role="img"
        aria-label={product.name[locale]}
      />
      <div className="mt-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
            {labels.price}
          </p>
          <p className="text-2xl font-bold">{formatMoney(price, locale)}</p>
          {original ? (
            <p className="text-xs text-[color:var(--color-muted-foreground)]">
              <span className="line-through">{formatMoney(original, locale)}</span>{" "}
              {labels.original}
            </p>
          ) : null}
        </div>
        {product.discountPercent !== undefined && product.discountPercent > 0 && (
          <span className="rounded-md bg-[color:var(--color-primary)] px-2 py-1 text-lg font-bold text-[color:var(--color-primary-foreground)]">
            -{product.discountPercent}%
          </span>
        )}
      </div>
    </div>
  );
}
