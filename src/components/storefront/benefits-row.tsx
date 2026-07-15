/**
 * Benefits row: 4 horizontal cells (envio gratis / cuotas / pago seguro /
 * compra mobile). Sits between the hero and the first product section.
 * Pure server component, no client JS.
 */

import type { ReactNode } from "react";

const ITEMS: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Envio gratis",
    body: "En compras +$50.000",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M5 18H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h10v12" />
        <path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "12 cuotas sin interes",
    body: "Con tarjetas bancarias",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    title: "Pago protegido",
    body: "Datos cifrados SSL",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Compra desde el celular",
    body: "En 1 minuto",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12" y2="18" />
      </svg>
    ),
  },
];

export function BenefitsRow() {
  return (
    <section
      aria-label="Beneficios"
      className="my-8 grid grid-cols-2 gap-3 rounded-[var(--radius-lg)] border bg-[color:var(--color-muted)]/30 p-4 sm:grid-cols-4"
    >
      {ITEMS.map(({ icon, title, body }) => (
        <div key={title} className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary)]/10 text-[color:var(--color-primary)]"
          >
            {icon}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight">{title}</p>
            <p className="text-xs text-[color:var(--color-muted-foreground)] leading-tight">
              {body}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
