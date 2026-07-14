import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale, locales } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { Header } from "@/components/storefront/header";
import { Footer } from "@/components/storefront/footer";
import { CartProvider } from "@/components/storefront/cart-provider";
import { AiAssistantLoader } from "@/components/storefront/ai-assistant-loader";
import type { Locale } from "@/types";

export const dynamicParams = false;

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = await getTranslations(raw);
  return {
    title: {
      default: t("common.siteName"),
      template: `%s · ${t("common.siteName")}`,
    },
    alternates: {
      languages: {
        "es-AR": "/es-AR",
        "en-US": "/en-US",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  return (
    <div lang={locale} dir="ltr" className="flex min-h-screen flex-col">
      <CartProvider>
        <Header locale={locale} />
        <div className="flex-1">{children}</div>
        <Footer locale={locale} />
        <AiAssistantLoader locale={locale} />
      </CartProvider>
    </div>
  );
}
