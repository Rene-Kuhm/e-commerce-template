import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { ProductCard } from "@/components/storefront/product-card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { AutoSubmitSelect } from "@/components/storefront/auto-submit-select";
import type { Locale, ProductCategory } from "@/types";

interface SearchParams {
  q?: string;
  sort?: "relevance" | "price-asc" | "price-desc" | "newest";
  inStock?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: string;
}

const VALID_SORTS = new Set([
  "relevance",
  "price-asc",
  "price-desc",
  "newest",
] as const);

function parseSort(value: string | undefined) {
  if (value && (VALID_SORTS as Set<string>).has(value)) {
    return value as NonNullable<SearchParams["sort"]>;
  }
  return "relevance" as const;
}

function parseNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function parsePage(value: string | undefined): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}

function buildHref(
  base: string,
  current: SearchParams,
  patch: Partial<SearchParams>
): string {
  const merged = { ...current, ...patch };
  // Remove undefined/empty params
  const cleaned: Record<string, string> = {};
  for (const [k, v] of Object.entries(merged)) {
    if (v !== undefined && v !== "") cleaned[k] = v;
  }
  cleaned.page = "1"; // any filter change resets pagination
  const qs = new URLSearchParams(cleaned).toString();
  return qs ? `${base}?${qs}` : base;
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale: rawLocale, slug } = await params;
  const sp = await searchParams;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = await getTranslations(locale);
  const category = await data.products.getCategory(slug);
  if (!category) notFound();

  const sort = parseSort(sp.sort);
  const minPrice = parseNumber(sp.minPrice);
  const maxPrice = parseNumber(sp.maxPrice);
  const inStockOnly = sp.inStock === "1" || sp.inStock === "true";
  const page = parsePage(sp.page);

  const result = await data.products.list({
    category: slug as ProductCategory,
    query: sp.q,
    sort,
    minPrice,
    maxPrice,
    inStockOnly,
    page,
    pageSize: 12,
  });

  const base = `/${locale}/categories/${slug}`;
  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav className="text-sm text-[color:var(--color-muted-foreground)]">
        <a href={`/${locale}`} className="hover:underline">
          {t("nav.home")}
        </a>{" "}
        / <span>{category.name[locale]}</span>
      </nav>
      <header className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            {category.name[locale]}
          </h1>
          <p className="mt-1 text-[color:var(--color-muted-foreground)]">
            {category.description[locale]}
          </p>
        </div>
        <Badge variant="muted">
          {t("plp.resultsCount", { count: result.total })}
        </Badge>
      </header>

      <div className="mt-8 grid gap-8 md:grid-cols-[16rem_1fr]">
        <aside aria-label={t("plp.filters")}>
          <form
            action={base}
            method="get"
            className="sticky top-24 flex flex-col gap-5 rounded-[var(--radius-lg)] border p-5"
          >
            {/* Preserve current state when re-submitting filters */}
            {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
            <input type="hidden" name="sort" value={sort} />

            <h2 className="text-sm font-semibold">{t("plp.filters")}</h2>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
                {t("plp.priceRange")}
              </legend>
              <div className="flex items-center gap-2">
                <input
                  name="minPrice"
                  inputMode="numeric"
                  placeholder="0"
                  defaultValue={minPrice ?? ""}
                  className="h-9 w-full rounded-[var(--radius)] border bg-transparent px-2 text-sm"
                />
                <span className="text-[color:var(--color-muted-foreground)]">
                  —
                </span>
                <input
                  name="maxPrice"
                  inputMode="numeric"
                  placeholder="∞"
                  defaultValue={maxPrice ?? ""}
                  className="h-9 w-full rounded-[var(--radius)] border bg-transparent px-2 text-sm"
                />
              </div>
            </fieldset>

            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                name="inStock"
                value="1"
                defaultChecked={inStockOnly}
              />
              {t("plp.inStockOnly")}
            </label>

            <button
              type="submit"
              className="rounded-[var(--radius)] bg-[color:var(--color-primary)] px-3 py-2 text-sm font-medium text-[color:var(--color-primary-foreground)] hover:opacity-90"
            >
              {t("common.search")}
            </button>
            <a
              href={base}
              className="text-center text-xs text-[color:var(--color-muted-foreground)] underline-offset-2 hover:underline"
            >
              {t("plp.clear")}
            </a>
          </form>
        </aside>

        <section>
          <div className="mb-4 flex items-center justify-end gap-2 text-sm">
            <form action={base} method="get" className="flex items-center gap-2">
              {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
              {minPrice !== undefined ? (
                <input type="hidden" name="minPrice" value={String(minPrice)} />
              ) : null}
              {maxPrice !== undefined ? (
                <input type="hidden" name="maxPrice" value={String(maxPrice)} />
              ) : null}
              {inStockOnly ? <input type="hidden" name="inStock" value="1" /> : null}
              <label className="flex items-center gap-2">
                <span className="text-[color:var(--color-muted-foreground)]">
                  {t("plp.sort")}
                </span>
                <AutoSubmitSelect
                  name="sort"
                  defaultValue={sort}
                  ariaLabel={t("plp.sort")}
                  options={[
                    { value: "relevance", label: t("plp.sortRelevance") },
                    { value: "price-asc", label: t("plp.sortPriceAsc") },
                    { value: "price-desc", label: t("plp.sortPriceDesc") },
                    { value: "newest", label: t("plp.sortNewest") },
                  ]}
                />
              </label>
            </form>
          </div>

          {result.items.length === 0 ? (
            <p className="rounded-[var(--radius-lg)] border p-12 text-center text-[color:var(--color-muted-foreground)]">
              {t("plp.noResults")}
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {result.items.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} locale={locale} />
                </li>
              ))}
            </ul>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="pagination"
              className="mt-8 flex items-center justify-center gap-2 text-sm"
            >
              {page > 1 && (
                <a
                  href={buildHref(base, sp, { page: String(page - 1) })}
                  className="rounded-[var(--radius)] border px-3 py-1.5 hover:bg-[color:var(--color-muted)]"
                >
                  ←
                </a>
              )}
              <span className="px-2 text-[color:var(--color-muted-foreground)]">
                {page} / {totalPages}
              </span>
              {page < totalPages && (
                <a
                  href={buildHref(base, sp, { page: String(page + 1) })}
                  className="rounded-[var(--radius)] border px-3 py-1.5 hover:bg-[color:var(--color-muted)]"
                >
                  →
                </a>
              )}
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
