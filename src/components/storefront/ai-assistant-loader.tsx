import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { notFound } from "next/navigation";
import { AiAssistant } from "./ai-assistant";
import type { Locale } from "@/types";

/**
 * Server wrapper for the AI assistant. Loads the i18n labels and renders
 * the client component with them.
 */
export async function AiAssistantLoader({ locale }: { locale: string }) {
  if (!isLocale(locale)) notFound();
  const loc = locale as Locale;
  const t = await getTranslations(loc);
  return (
    <AiAssistant
      locale={loc}
      labels={{
        title: t("ai.title"),
        placeholder: t("ai.placeholder"),
        send: t("ai.send"),
        intro: t("ai.intro"),
        sourcesLabel: t("ai.sourcesLabel"),
        blockedResponse: t("ai.blockedResponse"),
      }}
    />
  );
}
