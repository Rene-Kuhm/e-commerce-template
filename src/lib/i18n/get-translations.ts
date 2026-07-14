/**
 * Server-side translator. Resolves a dotted key against the locale catalog
 * and substitutes {placeholder} tokens. Returns the key itself when missing
 * so the UI is still readable during development.
 */

import type { Locale } from "@/types";
import esAR, { type CatalogStructure } from "./messages/es-AR";
import enUS from "./messages/en-US";

const catalogs: Record<Locale, CatalogStructure> = {
  "es-AR": esAR,
  "en-US": enUS,
};

type Paths<T> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends string
        ? K
        : T[K] extends object
          ? `${K}.${Paths<T[K]>}`
          : never;
    }[keyof T & string]
  : never;

export type MessageKey = Paths<CatalogStructure>;

function resolveKey(
  messages: CatalogStructure,
  key: string
): string | undefined {
  const segments = key.split(".");
  let cursor: unknown = messages;
  for (const segment of segments) {
    if (cursor && typeof cursor === "object" && segment in cursor) {
      cursor = (cursor as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }
  return typeof cursor === "string" ? cursor : undefined;
}

function interpolate(template: string, params?: Record<string, string | number>) {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name) =>
    name in params ? String(params[name]) : `{${name}}`
  );
}

export type Translator = (key: MessageKey, params?: Record<string, string | number>) => string;

export async function getTranslations(locale: Locale): Promise<Translator> {
  const messages = catalogs[locale] ?? catalogs["es-AR"];
  return (key, params) => {
    const value = resolveKey(messages, key);
    if (value === undefined) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[i18n] missing key "${key}" for locale "${locale}"`);
      }
      return key;
    }
    return interpolate(value, params);
  };
}
