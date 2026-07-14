import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { StaticPage } from "@/components/storefront/static-page";
import type { Locale } from "@/types";

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  return (
    <StaticPage title={t("staticFaq.title")} subtitle={t("staticFaq.subtitle")}>
      <h2>{t("staticFaq.q1")}</h2>
      <p>{t("staticFaq.a1")}</p>
      <h2>{t("staticFaq.q2")}</h2>
      <p>{t("staticFaq.a2")}</p>
      <h2>{t("staticFaq.q3")}</h2>
      <p>{t("staticFaq.a3")}</p>
      <h2>{t("staticFaq.q4")}</h2>
      <p>{t("staticFaq.a4")}</p>
    </StaticPage>
  );
}
