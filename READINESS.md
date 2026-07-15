# Readiness

> Live build status. Updated as branches merge. See `PROMPT.md` for the
> acceptance criteria this table tracks.

| Item | Status | Evidence |
|---|---|---|
| Repo scaffold (chore/scaffold) | implemented | `pnpm test:all` green: typecheck, lint, 4/4 unit tests, build (Next.js 15.5) |
| Next.js upgrade 15.5 → 16.2.10 | implemented | Branch `chore/upgrade-next-16`. New `proxy.ts` convention (Next 16 renamed from middleware), native ESLint flat config, Turbopack default. Gate green. |
| Data adapter (in-memory) | implemented | 13 unit tests on `inMemoryAdapter` (list, filter, sort, paginate, getBySlug, featured, related, categories, carts CRUD, orders w/ totals) |
| i18n (es-AR + en-US) | implemented | `getTranslations` with key resolution, `{param}` interpolation, fallback to key; `CatalogStructure` type so en-US only matches shape, not literal values. 4 unit tests. |
| Currency (ARS + USD) | implemented | `formatMoney` + `convert` with demo FX; cookie-backed active currency, server-side readable via `next/headers`; split into pure `lib/currency` and server-only `lib/currency/server`. 4 unit tests. |
| Locale routing | implemented | `src/proxy.ts` (Next 16 `proxy` convention) with locale detection, redirect, static-segment allowlist |
| Design system (tokens + primitives) | implemented | Card, Badge, Input, Skeleton, Checkbox, Button primitives. CSS-first tokens in globals.css (light + dark, color-scheme aware). |
| Header + Footer | implemented | Server components, locale + currency switcher, search form, cart count, category nav, year-aware footer |
| Home page | implemented | Hero with featured grid, featured products row, category tiles, sustainability callout. Featured pulled from data adapter. |
| Category page (PLP) | implemented | Filters (price range, in-stock only), sort (relevance/price asc/price desc/newest), pagination, no-results state |
| Product detail page (PDP) | implemented | Image gallery + thumbnails, full product info, purchase panel, long description, sustainability block, related products, view-transition-name for smooth hero morph from grid |
| Search | implemented | `/search?q=...` PLP-style results with empty/no-results states |
| Cart | implemented | `CartProvider` (localStorage), `CartView` (line items + totals + free-shipping progress), `/cart` page, snapshot in `CartLine` to avoid server round-trip |
| Checkout | implemented | Multi-step single-page (address → shipping → payment) with progress, sticky summary. Server action `placeOrder` re-validates totals server-side. |
| Payment provider | mocked | `PaymentProvider` interface + stub implementation. Swap point in `lib/payments/index.ts` for Stripe / Mercado Pago. 3 unit tests. |
| Order confirmation | implemented | Shows order id, "continue shopping" + "view my orders" CTAs |
| Account (sign in, orders, addresses) | implemented | Stub auth via cookie + demo user fallback. `/account`, `/account/orders`, `/account/addresses` |
| Static pages (about, contact, faq, shipping-returns, privacy, terms) | implemented | Shared `StaticPage` component, i18n strings in both locales |
| AI shopping assistant | mocked | `askAssistant` server action: deterministic retrieval over the product index, refuses to invent products, filters prompt-injection tokens. `AiAssistant` floating chat widget. Swap point: replace the server action body with Vercel AI SDK + real retrieval. |
| View Transitions | implemented | `@view-transition { navigation: auto }` in globals.css; `view-transition-name: product-{slug}` on product card hero and PDP hero |
| Sustainability block | implemented | Per-product CO2e, materials, origin, score 1-5; visible on PDP and category tiles. Mock data — audit before production. |
| Currency toggle (re-render) | implemented | Server action `setCurrency` writes the cookie and revalidates the layout so all server-rendered prices re-paint |
| 404 / 500 pages | implemented | Root `not-found.tsx` with localized 404 + back home |
| SEO (metadata + sitemap/robots) | implemented | Per-locale metadata with `alternates.languages`; OG tags; `metadataBase`. `sitemap.xml` / `robots.txt` are planned. |
| Lighthouse mobile ≥ 90 | unverified | Not run in this scaffold; gates documented in `AGENTS.md` |
| WCAG 2.2 AA | unverified | A11y best practices applied (semantic landmarks, aria, focus, reduced-motion, color-scheme). axe-core run is planned. |
| E2E tests (Playwright) | implemented | `pnpm test:e2e` installs Playwright-matched Chromium plus supported host dependencies, builds and starts the production Next.js server on an exclusive port, then passes 4/4 flows: browse, search, product-local cart lines, and demo checkout confirmation. |
| Real auth (Auth.js) | planned | `lib/auth/server.ts` is a stub; replace with next-auth |
| Real payments (Stripe + MP) | planned | `lib/payments/stub.ts` is a stub; replace with `@stripe/stripe-js` + `mercadopago` |
| Real search (Meilisearch / Algolia) | planned | Currently a simple in-memory `includes` match in `data.products.list` |
| Real CMS (Sanity) | planned | Editorial content is in seed; no Sanity client wired |
| Email (Resend) | planned | Order confirmation email is a server action's return; no actual email sent |
| Sentry | planned | Not wired; flag-gated hook ready in `AGENTS.md` |
| Admin panel | planned | Lightweight admin is `planned`, not in this scaffold |
| Live shopping shell | planned | UI shell was scoped out of this scaffold |
| BOPIS / pickup-in-store | planned | Not in this scaffold |
| 3D / AR product preview | planned | Not in this scaffold |
| Edge-rendered PDPs | planned | PDPs are dynamic per request; edge migration is a follow-up |
| A11y (axe-core scan) | planned | Manual a11y best practices applied; automated scan pending |

Status legend: `implemented | mocked | planned | blocked | unverified`

---

## Test coverage

- `pnpm test` (Vitest): **63/63 unit tests** covering adapter, checkout action, checkout view, i18n, currency, cart provider, UI primitives, and payment stub behavior.
- `pnpm test:e2e` (Playwright Chromium): **4/4 E2E tests** covering product browsing, relevant search results, shared-variant cart identity, and demo checkout confirmation.

## Build status

- `pnpm install --frozen-lockfile` ✅
- `pnpm test:all` ✅ — typecheck, lint, 63/63 unit tests, 4/4 E2E tests, production build
- `pnpm typecheck` ✅
- `pnpm lint` ✅
- `pnpm test` (Vitest) ✅ — 63/63 tests
- `pnpm test:e2e` (Playwright Chromium) ✅ — 4/4 tests against `next build` + `next start`
- `pnpm build` (Next.js 16.2.10 + Turbopack) ✅ — 30 routes generated
