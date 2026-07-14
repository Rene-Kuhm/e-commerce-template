import { describe, expect, it } from "vitest";
import { getTranslations } from "./get-translations";

describe("getTranslations", () => {
  it("returns Spanish strings for es-AR", async () => {
    const t = await getTranslations("es-AR");
    expect(t("common.cart")).toBe("Carrito");
  });

  it("returns English strings for en-US", async () => {
    const t = await getTranslations("en-US");
    expect(t("common.cart")).toBe("Cart");
  });

  it("interpolates placeholders", async () => {
    const tEs = await getTranslations("es-AR");
    expect(tEs("plp.resultsCount", { count: 12 })).toBe("12 resultados");
    const tEn = await getTranslations("en-US");
    expect(tEn("plp.resultsCount", { count: 3 })).toBe("3 results");
  });

  it("returns the key when missing, without throwing", async () => {
    const t = await getTranslations("es-AR");
    // @ts-expect-error - testing runtime fallback
    expect(t("this.key.does.not.exist")).toBe("this.key.does.not.exist");
  });
});
