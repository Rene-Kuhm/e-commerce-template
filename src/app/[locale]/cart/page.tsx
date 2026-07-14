import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { getActiveCurrency } from "@/lib/currency/server";
import { CartView } from "@/components/storefront/cart-view";
import type { Locale } from "@/types";

export default async function CartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  const currency = await getActiveCurrency();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">
        {t("cart.title")}
      </h1>
      <CartView
        locale={locale}
        currency={currency}
        labels={{
          title: t("cart.title"),
          empty: t("cart.empty"),
          emptyCta: t("cart.emptyCta"),
          subtotal: t("cart.subtotal"),
          shipping: t("cart.shipping"),
          tax: t("cart.tax"),
          total: t("cart.total"),
          checkout: t("cart.checkout"),
          remove: t("cart.remove"),
          quantity: t("cart.quantity"),
          freeShippingNote: t("cart.freeShippingNote"),
          freeShippingProgress: t("cart.freeShippingProgress"),
        }}
      />
    </main>
  );
}
