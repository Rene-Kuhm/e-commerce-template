/**
 * Promo hero: a single large callout (full-bleed within the page width)
 * that promotes a category or deal. Uses the brand color, not a third
 * party brand color.
 */

import Link from "next/link";
import type { ReactNode } from "react";

export function PromoHero({
  eyebrow,
  title,
  body,
  cta,
  href,
  visual,
}: {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  visual: ReactNode;
}) {
  return (
    <section
      aria-label="Promo"
      className="relative overflow-hidden rounded-[var(--radius-xl)] border"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, var(--color-primary) 0%, color-mix(in oklch, var(--color-primary) 60%, var(--color-accent)) 100%)",
        }}
      />
      <div className="grid gap-6 p-6 sm:p-10 md:grid-cols-2 md:items-center">
        <div className="flex flex-col gap-4 text-white">
          <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
            {eyebrow}
          </span>
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="max-w-md text-pretty text-white/85">{body}</p>
          <div>
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-[var(--radius)] bg-white px-5 py-2.5 text-sm font-semibold text-[color:var(--color-primary)] transition-transform duration-[var(--duration)] hover:scale-[1.02]"
            >
              {cta} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-white/10">
          {visual}
        </div>
      </div>
    </section>
  );
}
