# Readiness

> Live build status. Updated as branches merge. See `PROMPT.md` for the
> acceptance criteria this table tracks.

| Item | Status | Evidence |
|---|---|---|
| Repo scaffold (chore/scaffold) | implemented | `pnpm test:all` green: typecheck, lint, 4/4 unit tests, build (Next.js 15.5) |
| Data adapter (in-memory) | implemented | 13 unit tests on `inMemoryAdapter` (list, filter, sort, paginate, getBySlug, featured, related, categories, carts CRUD, orders w/ totals) |
| i18n (es-AR + en-US) | implemented | `getTranslations` with key resolution, `{param}` interpolation, fallback to key; 4 unit tests |
| Currency (ARS + USD) | implemented | `formatMoney` + `convert` with demo FX; cookie-backed active currency; 4 unit tests |
| Locale routing | implemented | `src/proxy.ts` (Next 16 `proxy` convention) with locale detection, redirect, static-segment allowlist |
| Design system (tokens + primitives) | planned | — |
| Home page | mocked | renders featured products from data adapter; basic hero + grid |
| Category page (PLP) | planned | — |
| Product detail page (PDP) | planned | — |
| Search | planned | — |
| Wishlist | planned | — |
| Cart (persistent + drawer) | planned | — |
| Checkout (multi-step) | planned | — |
| Account (sign in, orders, addresses) | planned | — |
| Static pages (about, contact, FAQ, etc.) | planned | — |
| i18n (es-AR + en-US) | planned | — |
| A11y (WCAG 2.2 AA) | planned | — |
| SEO (metadata + structured data + sitemap) | planned | — |
| Stripe integration (test mode) | planned | — |
| Mercado Pago integration | planned | — |
| AI shopping assistant | planned | — |
| 3D / AR product preview | planned | — |
| Live shopping shell | planned | — |
| Sustainability block | planned | — |
| Agentic checkout | planned | — |
| View Transitions API | planned | — |
| Edge-rendered PDPs | planned | — |
| BOPIS / pickup-in-store | planned | — |
| Unit tests (Vitest) | planned | — |
| E2E tests (Playwright) | planned | — |
| Seed data | planned | — |
| README + AGENTS.md | implemented | this file, AGENTS.md, README.md |

Status legend: `implemented | mocked | planned | blocked | unverified`
