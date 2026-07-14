import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { StaticPage } from "@/components/storefront/static-page";
import type { Locale } from "@/types";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  return (
    <StaticPage title={t("staticAbout.title")} subtitle={t("staticAbout.subtitle")}>
      <p>{t("staticAbout.body")}</p>
      <h2>{t("staticAbout.mission")}</h2>
      <p>{t("staticAbout.missionBody")}</p>
    </StaticPage>
  );
}
