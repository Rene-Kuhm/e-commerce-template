import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { StaticPage } from "@/components/storefront/static-page";
import type { Locale } from "@/types";

export default async function ShippingReturnsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  return (
    <StaticPage
      title={t("staticShipping.title")}
      subtitle={t("staticShipping.subtitle")}
    >
      <h2>{t("staticShipping.shipping")}</h2>
      <p>{t("staticShipping.shippingBody")}</p>
      <h2>{t("staticShipping.returns")}</h2>
      <p>{t("staticShipping.returnsBody")}</p>
    </StaticPage>
  );
}
