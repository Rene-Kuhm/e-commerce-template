import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "E-commerce Template",
    template: "%s · E-commerce Template",
  },
  description:
    "Modern, trend-aligned e-commerce storefront template. Bilingual (es-AR / en-US). LatAm-aware.",
  openGraph: {
    type: "website",
    siteName: "E-commerce Template",
    locale: "es_AR",
    alternateLocale: ["en_US"],
  },
  robots: { index: true, follow: true },
};

/**
 * Root layout. The actual UI lives under `[locale]/layout.tsx`. This file
 * exists so Next.js can ship the global stylesheet and the fallback
 * not-found state for non-localized routes.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
