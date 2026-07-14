import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { ProductCard } from "@/components/storefront/product-card";
import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/types";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = await getTranslations(locale);
  const [featured, categories] = await Promise.all([
    data.products.getFeatured(6),
    data.products.getCategories(),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <section className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="flex flex-col items-start gap-6">
          <span className="rounded-full border px-3 py-1 text-xs uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
            {t("home.eyebrow")}
          </span>
          <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
            {t("home.title")}
          </h1>
          <p className="max-w-xl text-balance text-lg text-[color:var(--color-muted-foreground)]">
            {t("home.subtitle")}
          </p>
          <a
            href={`/${locale}/categories/apparel`}
            className="rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 py-3 text-sm font-medium text-[color:var(--color-primary-foreground)] transition-transform duration-[var(--duration)] ease-[var(--ease-out-soft)] hover:scale-[1.02]"
          >
            {t("home.shopNow")}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featured.slice(0, 4).map((p) => (
            <div
              key={p.id}
              className="aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--color-muted)] bg-cover bg-center"
              style={{ backgroundImage: `url(${p.images[0]})` }}
              role="img"
              aria-label={p.name[locale]}
            />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              {t("home.featuredTitle")}
            </h2>
            <p className="mt-1 text-sm text-[color:var(--color-muted-foreground)]">
              {t("home.featuredSubtitle")}
            </p>
          </div>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} locale={locale} priority />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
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

      <section className="mt-20 rounded-[var(--radius-lg)] border p-8 sm:p-12">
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
