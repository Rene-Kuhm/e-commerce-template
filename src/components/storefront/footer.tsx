import Link from "next/link";
import { getTranslations } from "@/lib/i18n/get-translations";
import { isLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import type { Locale } from "@/types";

export async function Footer({ locale }: { locale: string }) {
  if (!isLocale(locale)) notFound();
  const loc = locale as Locale;
  const t = await getTranslations(loc);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="col-span-2 sm:col-span-2 md:col-span-2">
          <p className="text-base font-semibold tracking-tight">
            {t("common.siteName")}
          </p>
          <p className="mt-2 max-w-sm text-sm text-[color:var(--color-muted-foreground)]">
            {t("home.subtitle")}
          </p>
        </div>
        <nav aria-label="footer-shop" className="flex flex-col gap-2 text-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
            {t("nav.products")}
          </p>
          <Link href={`/${loc}/categories/apparel`}>{t("nav.apparel")}</Link>
          <Link href={`/${loc}/categories/accessories`}>
            {t("nav.accessories")}
          </Link>
          <Link href={`/${loc}/categories/home`}>{t("nav.homeCategory")}</Link>
          <Link href={`/${loc}/categories/beauty`}>{t("nav.beauty")}</Link>
        </nav>
        <nav aria-label="footer-info" className="flex flex-col gap-2 text-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
            {t("common.siteName")}
          </p>
          <Link href={`/${loc}/about`}>{t("nav.about")}</Link>
          <Link href={`/${loc}/contact`}>{t("nav.contact")}</Link>
          <Link href={`/${loc}/faq`}>{t("nav.faq")}</Link>
          <Link href={`/${loc}/shipping-returns`}>
            {t("nav.shippingReturns")}
          </Link>
          <Link href={`/${loc}/privacy`}>{t("nav.privacy")}</Link>
          <Link href={`/${loc}/terms`}>{t("nav.terms")}</Link>
        </nav>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-xs text-[color:var(--color-muted-foreground)]">
          <p>
            © {year} {t("common.siteName")}. {t("footer.rights")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
