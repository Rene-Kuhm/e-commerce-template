import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { StaticPage } from "@/components/storefront/static-page";
import type { Locale } from "@/types";

export default async function PrivacyPage({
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
      title={t("staticPrivacy.title")}
      subtitle={t("staticPrivacy.subtitle")}
    >
      <p>{t("staticPrivacy.body")}</p>
    </StaticPage>
  );
}
