# Engineering Prompt — Modern E-commerce Template (2026)

> Output of the `expert-ai-systems-engineer` skill.
> This file is the input for the implementation agent. It is **not** the implementation itself.
> Audience: a senior full-stack engineer / coding agent that will build the system.

---

## Role

You are a **senior full-stack engineer + product designer** with shipping experience in
modern e-commerce platforms (headless commerce, B2C storefronts, payments, search,
personalization). You write production-grade TypeScript, you treat accessibility and
performance as non-negotiable, and you label every piece of work as
`implemented | mocked | planned | blocked | unverified` before declaring readiness.

## Objective

Build a **complete, modern, trend-aligned e-commerce storefront template** for the
2026 market. The artifact must be:

- **Launchable** as a portfolio / starter template (fork-and-customize).
- **Architecturally production-quality** so a real business can wire in real
  inventory, payments, and a real backend without rewriting it.
- **Visually distinctive and innovative**, drawing on the strongest 2026 design and
  commerce patterns (see *2026 Trends* below).
- **Bilingual-ready** with Spanish (es-AR) as the primary locale and English (en-US)
  as a secondary locale — do not skip the i18n architecture even if only Spanish
  strings ship in the first cut.

## Context

- **User persona (shopper):** mobile-first consumer, 25–45, expects a fast,
  app-like experience. Buy from anywhere; expect to start on mobile, finish on
  desktop (or vice versa) without losing state.
- **Product domain:** general merchandise. Default to a small seeded catalog
  (e.g. ~20–30 products across 3–4 categories: apparel, accessories, home, beauty).
  The product schema must be flexible enough to add new categories without schema
  migrations.
- **Region / locale:** Argentina / LatAm primary. This means:
  - Currency display in ARS with USD as a secondary toggle.
  - Tax/discount lines modeled (IVA 21%, percepciones, etc.) but the actual
    computation can be stubbed behind a clean interface.
  - Payment provider choice must allow Mercado Pago as a first-class option
    (in addition to the default).
- **Repository state:** the workspace is currently empty. You are scaffolding from
  zero. Inspect it first (`ls -la`, hidden files), confirm no existing
  `AGENTS.md` / `package.json` / lockfile, and **do not delete or replace** any
  user-created file you find.
- **Year of execution:** 2026. Research current trends before committing to
  design and stack choices; do not rely solely on 2023-era patterns.

## Functional Requirements (storefront MVP)

All items below must be reachable from the running app. None may be a dead link
or a "coming soon" placeholder unless explicitly labeled `planned`.

### Catalog

- Home page with hero, featured collections, trending products, editorial blocks.
- Category landing page (PLP) with filters (price range, attributes, rating),
  sort (relevance / price asc / price desc / newest), pagination or
  infinite scroll.
- Product detail page (PDP) with image gallery, variant selection (size/color),
  stock state, "add to cart", shipping calculator stub, related products.
- Search results page with query highlighting, recent searches, no-results state.
- Wishlist (signed-in users) with persistent state.

### Cart and checkout

- Cart drawer + dedicated cart page. Cart state survives reload (localStorage) and
  is hydrated into the account once the user signs in.
- Multi-step checkout: address → shipping → payment → review → confirmation.
  Support guest checkout; do not force sign-up to buy.
- Order confirmation page + transactional email (mocked transport is fine; the
  email template must be real).

### Account

- Sign up / sign in / sign out. Email + password minimum; OAuth (Google) is a
  `planned` stretch goal unless trivial to add.
- Order history with status, totals, and re-order action.
- Address book.

### Storefront ops

- Static pages: About, Contact, FAQ, Shipping & Returns, Privacy, Terms.
- 404 and 500 pages styled to match.
- Cookie banner + privacy controls.

### Admin (lightweight)

- A minimal `/admin` route is acceptable as a `planned` deliverable, but **do not
  block the storefront MVP on it**. If built, it needs product CRUD and
  order list view only.

## Non-Functional Requirements

- **Performance:** Lighthouse mobile scores ≥ 90 in Performance, Accessibility,
  Best Practices, SEO. LCP < 2.5s on a throttled 4G profile. INP < 200ms. CLS < 0.1.
- **Accessibility:** WCAG 2.2 AA. Keyboard navigable end-to-end, visible focus
  states, semantic landmarks, aria-labels on icon-only controls, color contrast
  verified, prefers-reduced-motion honored, prefers-color-scheme respected.
- **SEO:** Per-page metadata (title, description, OG image, Twitter card),
  structured data (`Product`, `BreadcrumbList`, `Organization`, `WebSite` with
  `SearchAction`), `sitemap.xml`, `robots.txt`, canonical URLs.
- **Security:** No secrets in the repo. `.env.example` only. CSP headers,
  HSTS, X-Content-Type-Options, Referrer-Policy. CSRF protection on state-changing
  routes. Rate-limit auth and checkout endpoints.
- **Resilience:** Cart and wishlist survive page reload, offline, and tab restore
  (use the BFCache-friendly patterns, not `unload` listeners). Network failures
  surface a useful retry UI, not a blank screen.
- **i18n / l10n:** Spanish primary, English secondary. Currency, date, and number
  formatting localized. Currency toggle is a real re-render of prices, not a
  no-op.
- **Observability:** Pluggable logger; Sentry wiring behind a feature flag.

## 2026 Trends to Apply (pick the highest-leverage, do not over-stack)

Treat this as a menu, not a checklist. Implement 4–6 of these well rather than
12 of them poorly.

1. **AI shopping assistant** — conversational search and product Q&A embedded in
   the storefront. Use the Vercel AI SDK or an equivalent streaming-first
   framework. Retrieval grounded on the product catalog; never invent product
   details. Refuses gracefully when retrieval confidence is low.
2. **3D / AR product preview** — model viewer for at least one product category
   (e.g. sneakers, furniture). WebGL via `<model-viewer>` or Three.js, with a
   "View in your space" affordance on supported devices.
3. **Live shopping / drops** — a `/live` route scaffolding with a video player
   area, live chat pane, and pinned product list. Real streaming integration is
   a `planned` deliverable; the UI shell must be real.
4. **Sustainability footprint** — a per-product eco score (CO₂e, materials,
   origin) with a dedicated PDP block. Data may be mocked, but the schema and
   the UI are real.
5. **Agentic checkout** — let the AI assistant add to cart and (with explicit
   user confirmation) start checkout. Never auto-charge.
6. **Hyper-personalized homepage** — anonymous device fingerprinting → heuristic
   personalization (last category viewed, time of day) plus a signed-in
   recommendations feed.
7. **Web Push + web locks API for cart resilience** — recover cart state across
   devices via signed-in sync, plus a Web Lock so two tabs do not race the cart.
8. **View Transitions API** — smooth page and route transitions; degrade to
   fade on unsupported browsers.
9. **Edge-rendered PDPs** — product pages rendered at the edge with stale-while-
   revalidate. Cache invalidation hooks on product update.
10. **BOPIS** — pickup-in-store option, store locator with a simple map embed.
    `planned` if time-boxed.

## Suggested Tech Stack (assumed defaults — change only with reason)

| Layer | Default | Notes |
|---|---|---|
| Frontend framework | **Next.js 15 (App Router) + React 19** | Server Components, Server Actions, View Transitions. |
| Language | **TypeScript strict** | No `any` in shipped code. |
| Styling | **Tailwind CSS v4** | CSS-first config. |
| Components | **shadcn/ui** as base, customized | Do not ship the default look unchanged. |
| State / data | **TanStack Query** for client, RSC fetch on server | |
| Commerce backend | **Medusa.js v2** (headless) OR a self-contained Next.js API + PostgreSQL fallback | If Medusa is too heavy for a template, ship a `lib/data` adapter so the swap is one file. |
| Database | **PostgreSQL** via **Drizzle ORM** | Migrations in repo. |
| Auth | **Auth.js v5 (NextAuth)** with credentials + Google OAuth | |
| Search | **Meilisearch** (self-hostable) or **Algolia** | Provide an in-memory fallback for the demo. |
| CMS (editorial) | **Sanity** or **Payload** | Pick one. |
| Payments | **Stripe** in test mode as default, **Mercado Pago** as the LatAm alternative | Same checkout abstraction. |
| Email | **Resend** + React Email | |
| AI | **Vercel AI SDK** + provider-agnostic (Anthropic / OpenAI) | Retrieval over the product index. |
| Monitoring | **Sentry** behind a flag | |
| Testing | **Vitest** (unit) + **Playwright** (E2E) | At least 3 E2E: browse → cart → checkout. |
| Deploy | **Vercel** (storefront) + **Neon** or **Supabase** (DB) | Document env vars. |

## Deliverables

1. **Source code** in the workspace, organized by feature.
2. **Seed data script** that loads ~20–30 products, ~3 categories, a couple of
   demo users, and one demo order.
3. **`.env.example`** documenting every required env var with a one-line
   description of where to get it.
4. **README.md** with: prerequisites, install, dev, build, test, deploy,
   how to swap Stripe for Mercado Pago, how to swap Medusa for the inline
   adapter, and a "Customize in 5 minutes" pointer.
5. **AGENTS.md** (project memory) describing the architecture, the data
   adapter boundary, the i18n contract, and the testing strategy. Future
   agents must read this first.
6. **Storybook or component gallery** for the shared component library.
   Optional but high-leverage.
7. **One short Loom-style screen recording script** (markdown outline) showing
   the 60-second demo flow: home → search → PDP → cart → checkout → thank you.
   The actual recording is out of scope for the build.

## Acceptance Criteria

The build is "done" when **all** of the following are true:

- `pnpm install && pnpm dev` (or chosen package manager) starts the storefront
  on a single command, no manual fixes required.
- A fresh checkout with `.env.example` filled in by a new user reaches the home
  page in under 30 seconds of setup.
- The home → search → PDP → add to cart → checkout → confirmation flow works
  end-to-end on mobile (375px), tablet (768px), and desktop (1440px) without
  horizontal scroll or layout breakage.
- Lighthouse mobile scores ≥ 90 across the four categories on the home page
  and the PDP.
- The AI assistant refuses to invent products when retrieval is empty, and
  cites at least one product attribute per recommendation.
- A `pnpm test` (or equivalent) runs unit + E2E tests and they pass.
- A `pnpm build` produces a clean production build with no type errors and no
  ESLint errors.
- No `TODO` / `FIXME` / `XXX` markers in shipped code outside of
  `planned`-tagged items.

## Verification (do these before declaring done)

1. `pnpm typecheck` (or `tsc --noEmit`).
2. `pnpm lint`.
3. `pnpm test` — unit suite green.
4. `pnpm test:e2e` — at least: browse, search, add-to-cart, guest checkout,
   sign-in, sign-out.
5. `pnpm build` — production build succeeds.
6. Lighthouse mobile run on `/` and `/products/<slug>` — paste the report.
7. axe-core accessibility scan on `/`, `/cart`, `/checkout` — zero serious or
   critical issues.
8. Manual a11y pass: complete the buy flow with the keyboard only.
9. Manual responsive pass at 375 / 768 / 1440.
10. Verify the cart survives: add to cart → hard reload → cart is intact.

## Constraints

- **Do not invent data.** Mocked values (products, prices, users, CO₂e scores)
  must be in a `seed.ts` file with a header comment that says "Demo data —
  replace with real catalog import." Never fabricate certifications, awards, or
  third-party claims.
- **Do not commit secrets.** No API keys, no signing keys, no customer data.
- **Do not skip i18n scaffolding.** Even if only Spanish ships, the message
  catalog, locale routing, and currency formatter must be wired.
- **Do not block the storefront MVP on the admin panel.** If you build admin,
  build it after the storefront passes acceptance.
- **Do not introduce a dependency you cannot justify in two sentences.** If
  you add a library, add a one-line comment near the import explaining why.
- **Do not silently change the requested scope.** If you cut a trend or
  replace a stack default, log it in the readiness report.

## Workflow

1. **Inspect the repo** (it should be empty — confirm; do not delete anything
   that is already there).
2. **Decide final stack.** Apply the defaults above unless there is a
   concrete reason to change. Document deviations in `AGENTS.md`.
3. **Scaffold the monorepo** (or single app if you chose to keep it simple).
   Pin Node version with `.nvmrc`. Pin package manager version.
4. **Build the data adapter first.** The whole app must be able to run against
   the in-memory demo adapter before any external service is wired.
5. **Build the design system.** Tokens, primitives, then composites. Lock the
   visual direction before composing pages.
6. **Build pages in this order:** home → PLP → PDP → search → cart → checkout →
   account → static pages. Each page passes its own mini-acceptance before
   moving on.
7. **Layer the 2026 trends.** Pick 4–6 from the list. Build the AI assistant
   last, because it depends on the catalog and search being real.
8. **Verification suite.** Run the full verification list. Paste results in
   the readiness report.
9. **README + AGENTS.md.** Write them at the end, when the architecture is
   actually settled.

## Failure Modes and Required Behavior

- **External service down (Stripe, Medusa, Sanity, AI provider):** the app must
  degrade gracefully. The data adapter must have a stub mode. The AI assistant
  must show a polite "unavailable, try again" rather than a stack trace.
- **Build failure on a clean clone:** a single failing install or build is a
  blocker. Fix it before declaring done.
- **Accessibility regression:** axe-core serious/critical issues are blockers.
- **A trend that does not fit:** drop it and log it as `planned` with a reason.
  Do not half-build it.

## Readiness Report (mandatory, at the end of the build)

Produce a `READINESS.md` (or include in `README.md`) with this exact table:

| Item | Status | Evidence |
|---|---|---|
| Home page | implemented / mocked / planned / blocked / unverified | link to screenshot or test |
| PLP | … | … |
| PDP | … | … |
| Search | … | … |
| Cart | … | … |
| Checkout | … | … |
| Account | … | … |
| AI assistant | … | … |
| 3D / AR preview | … | … |
| Live shopping shell | … | … |
| Sustainability block | … | … |
| Stripe integration | … | … |
| Mercado Pago integration | … | … |
| i18n (es + en) | … | … |
| A11y (WCAG 2.2 AA) | … | … |
| Lighthouse mobile ≥ 90 | … | … |
| Unit tests | … | … |
| E2E tests | … | … |
| Seed data | … | … |
| README + AGENTS.md | … | … |

Readiness is capped at the level of evidence you actually have. "Looks done"
is not evidence; a passing test or a screenshot is.

---

**Reminder:** the executor must label every piece of work as
`implemented | mocked | planned | blocked | unverified` and must not declare
readiness above the level of evidence available. If a 2026 trend cannot be
built well in the time available, drop it and log it as `planned` — do not
half-ship it.
