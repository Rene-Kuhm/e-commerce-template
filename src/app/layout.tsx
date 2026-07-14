import type { Metadata } from "next";
import "./globals.css";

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
  applicationName: "E-commerce Template",
  authors: [{ name: "Template Authors" }],
  keywords: ["ecommerce", "template", "next.js", "starter", "b2c"],
  openGraph: {
    type: "website",
    siteName: "E-commerce Template",
    locale: "es_AR",
    alternateLocale: ["en_US"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
