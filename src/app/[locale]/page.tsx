import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import { notFound } from "next/navigation";
import type { Locale } from "@/types";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  const featured = await data.products.getFeatured(6);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <section className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full border px-3 py-1 text-xs uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
          {t("home.eyebrow")}
        </span>
        <h1 className="max-w-3xl text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
          {t("home.title")}
        </h1>
        <p className="max-w-2xl text-balance text-lg text-[color:var(--color-muted-foreground)]">
          {t("home.subtitle")}
        </p>
      </section>

      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              {t("home.featuredTitle")}
            </h2>
            <p className="mt-1 text-sm text-[color:var(--color-muted-foreground)]">
              {t("home.featuredSubtitle")}
            </p>
          </div>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <li
              key={product.id}
              className="group flex flex-col gap-3 rounded-[var(--radius-lg)] border p-3 transition-colors duration-[var(--duration)] hover:bg-[color:var(--color-muted)]"
            >
              <div
                className="aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-[color:var(--color-muted)]"
                style={{
                  backgroundImage: `url(${product.images[0]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                aria-label={product.name[locale]}
                role="img"
              />
              <div className="flex flex-col gap-1 px-1">
                <h3 className="font-medium">{product.name[locale]}</h3>
                <p className="line-clamp-2 text-sm text-[color:var(--color-muted-foreground)]">
                  {product.shortDescription[locale]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 rounded-[var(--radius-lg)] border p-8 sm:p-12">
        <span className="text-xs uppercase tracking-widest text-[color:var(--color-muted-foreground)]">
          {t("home.sustainabilityTitle")}
        </span>
        <p className="mt-3 max-w-2xl text-balance text-2xl font-medium">
          {t("home.sustainabilityBody")}
        </p>
      </section>
    </main>
  );
}
