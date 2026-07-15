import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { isLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import { getActiveCurrency } from "@/lib/currency/server";
import { LocaleSwitcher } from "./locale-switcher";
import { CurrencySwitcher } from "./currency-switcher";
import { CartButton } from "./cart-button";
import type { Locale } from "@/types";

export async function Header({
  locale,
}: {
  locale: string;
}) {
  if (!isLocale(locale)) notFound();
  const loc = locale as Locale;
  const t = await getTranslations(loc);
  const categories = await data.products.getCategories();
  const currency = await getActiveCurrency();

  return (
    <header className="sticky top-0 z-30 border-b bg-[color:var(--color-background)]/80 backdrop-blur">
      {/* Promo bar — thin announcement strip above the main nav */}
      <div
        role="region"
        aria-label="Anuncio"
        className="bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-1.5 text-center text-xs font-medium sm:text-sm">
          {t("header.promoBar")}
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-3">
        <Link
          href={`/${loc}`}
          className="text-base font-semibold tracking-tight"
          aria-label={t("common.siteName")}
        >
          {t("common.siteName")}
        </Link>

        <nav
          aria-label="primary"
          className="hidden items-center gap-1 text-sm md:flex"
        >
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${loc}/categories/${c.slug}`}
              className="rounded-[var(--radius)] px-3 py-1.5 text-[color:var(--color-muted-foreground)] transition-colors hover:bg-[color:var(--color-muted)] hover:text-[color:var(--color-foreground)]"
            >
              {c.name[loc]}
            </Link>
          ))}
        </nav>

        <form
          action={`/${loc}/search`}
          method="get"
          role="search"
          className="ml-auto hidden flex-1 max-w-sm md:block"
        >
          <label htmlFor="header-search" className="sr-only">
            {t("search.placeholder")}
          </label>
          <input
            id="header-search"
            name="q"
            type="search"
            placeholder={t("search.placeholder")}
            className="h-9 w-full rounded-[var(--radius)] border bg-transparent px-3 text-sm placeholder:text-[color:var(--color-muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]"
          />
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Suspense>
            <CurrencySwitcher current={currency} />
          </Suspense>
          <LocaleSwitcher currentLocale={loc} />
          <Suspense>
            <CartButton locale={loc} label={t("common.cart")} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
