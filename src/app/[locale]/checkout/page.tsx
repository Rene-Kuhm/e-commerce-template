import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { getActiveCurrency } from "@/lib/currency/server";
import { CheckoutView } from "@/components/storefront/checkout-view";
import type { Locale } from "@/types";

export default async function CheckoutPage({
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
        {t("checkout.title")}
      </h1>
      <CheckoutView
        locale={locale}
        currency={currency}
        labels={{
          step1: t("checkout.step1"),
          step2: t("checkout.step2"),
          step3: t("checkout.step3"),
          step4: t("checkout.step4"),
          next: t("checkout.next"),
          back: t("checkout.back"),
          placeOrder: t("checkout.placeOrder"),
          shippingAddress: t("checkout.shippingAddress"),
          billingAddress: t("checkout.billingAddress"),
          sameAsShipping: t("checkout.sameAsShipping"),
          paymentMethod: t("checkout.paymentMethod"),
          card: t("checkout.card"),
          mercadopago: t("checkout.mercadopago"),
          orderSummary: t("checkout.orderSummary"),
          fullName: t("forms.name"),
          street: t("forms.street"),
          city: t("forms.city"),
          state: t("forms.state"),
          postalCode: t("forms.postalCode"),
          country: t("forms.country"),
          phone: t("forms.phone"),
          email: t("forms.email"),
          name: t("forms.name"),
          subtotal: t("cart.subtotal"),
          shipping: t("cart.shipping"),
          tax: t("cart.tax"),
          total: t("cart.total"),
        }}
      />
    </main>
  );
}
