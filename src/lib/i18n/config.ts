import type { Locale } from "@/types";

export const locales: readonly Locale[] = ["es-AR", "en-US"] as const;
export const defaultLocale: Locale = "es-AR";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getLocaleFromHeader(
  acceptLanguage: string | null | undefined
): Locale {
  if (!acceptLanguage) return defaultLocale;
  const parts = acceptLanguage
    .split(",")
    .map((p) => p.split(";")[0]?.trim() ?? "")
    .filter(Boolean);
  for (const part of parts) {
    if (isLocale(part)) return part;
    const lower = part.toLowerCase();
    if (lower.startsWith("es")) return "es-AR";
    if (lower.startsWith("en")) return "en-US";
  }
  return defaultLocale;
}
