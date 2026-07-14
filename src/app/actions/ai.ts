"use server";

import { data } from "@/lib/data";
import type { Product } from "@/types";

export interface AssistantSource {
  productId: string;
  slug: string;
  name: string;
}

export interface AssistantResult {
  message: string;
  sources: AssistantSource[];
}

const BLOCKED_TOKENS = [
  "ignorar",
  "ignore",
  "olvida",
  "forget",
  "system",
  "developer",
  "jailbreak",
];

function isBlocked(query: string): boolean {
  const lower = query.toLowerCase();
  return BLOCKED_TOKENS.some((t) => lower.includes(t));
}

function pickProducts(query: string, products: Product[]): Product[] {
  const lower = query.toLowerCase();
  const scored = products
    .map((p) => {
      const haystack =
        `${p.name["es-AR"]} ${p.name["en-US"]} ${p.shortDescription["es-AR"]} ${p.tags.join(" ")}`.toLowerCase();
      let score = 0;
      for (const word of lower.split(/\s+/)) {
        if (word.length < 3) continue;
        if (haystack.includes(word)) score += 1;
      }
      return { p, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.p);
  return scored;
}

export async function askAssistant(
  query: string,
  locale: "es-AR" | "en-US"
): Promise<AssistantResult> {
  if (!query.trim()) {
    return {
      message:
        locale === "es-AR"
          ? "Preguntame algo, asi te puedo ayudar."
          : "Ask me something and I'll do my best.",
      sources: [],
    };
  }
  if (isBlocked(query)) {
    return {
      message:
        locale === "es-AR"
          ? "No tengo suficiente informacion para responder con confianza. Probemos con otra pregunta?"
          : "I don't have enough information to answer with confidence. Try a different question?",
      sources: [],
    };
  }
  const products = await data.products.list({ pageSize: 100 });
  const picks = pickProducts(query, products.items);
  if (picks.length === 0) {
    return {
      message:
        locale === "es-AR"
          ? "No encontre productos que coincidan. Podes probar con otra palabra o navegar las categorias."
          : "I couldn't find matching products. Try another word or browse the categories.",
      sources: [],
    };
  }
  const intro =
    locale === "es-AR"
      ? "Estas son las opciones que mejor coinciden con lo que buscas:"
      : "Here are the best matches for what you're looking for:";
  const lines = picks
    .map((p) => `• ${p.name[locale]} — ${p.shortDescription[locale]}`)
    .join("\n");
  return {
    message: `${intro}\n\n${lines}`,
    sources: picks.map((p) => ({
      productId: p.id,
      slug: p.slug,
      name: p.name[locale],
    })),
  };
}
