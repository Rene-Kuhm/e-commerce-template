import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { ProductCard } from "@/components/storefront/product-card";
import type { Locale } from "@/types";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { q } = await searchParams;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = await getTranslations(locale);

  const query = (q ?? "").trim();
  const result = query
    ? await data.products.list({ query, pageSize: 24 })
    : { items: [], total: 0, page: 1, pageSize: 24 };

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("search.title")}
        </h1>
        <form
          action={`/${locale}/search`}
          method="get"
          role="search"
          className="mt-4 flex gap-2"
        >
          <label htmlFor="search-input" className="sr-only">
            {t("search.placeholder")}
          </label>
          <input
            id="search-input"
            name="q"
            type="search"
            defaultValue={query}
            placeholder={t("search.placeholder")}
            className="h-11 w-full rounded-[var(--radius)] border bg-transparent px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]"
            autoFocus
          />
          <button
            type="submit"
            className="h-11 rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 text-sm font-medium text-[color:var(--color-primary-foreground)] hover:opacity-90"
          >
            {t("common.search")}
          </button>
        </form>
      </header>

      {query.length === 0 ? (
        <p className="mt-12 text-center text-[color:var(--color-muted-foreground)]">
          {t("search.placeholder")}
        </p>
      ) : result.items.length === 0 ? (
        <p className="mt-12 text-center text-[color:var(--color-muted-foreground)]">
          {t("search.noResults", { query })}
        </p>
      ) : (
        <section className="mt-10">
          <p className="mb-4 text-sm text-[color:var(--color-muted-foreground)]">
            {t("plp.resultsCount", { count: result.total })}
          </p>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {result.items.map((p) => (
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
