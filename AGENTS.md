# AGENTS.md — Project Memory

> Read this file first when you start working in this repo. It is the project's
> single source of truth for architecture, conventions, and verification gates.
> Future coding agents (Mavis, Cursor, Codex, Claude Code, etc.) must read this
> before editing anything.

## What this project is

A modern, trend-aligned e-commerce storefront template (B2C retail, general
merchandise). Built as a fork-and-customize starter with a production-quality
architecture. Spanish (es-AR) primary, English (en-US) secondary. LatAm-aware
(ARS + USD, Mercado Pago as a first-class payment option).

The full requirements brief is in [`PROMPT.md`](./PROMPT.md).

## Architecture

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- **Styling:** Tailwind CSS v4 (CSS-first config) + shadcn/ui primitives (customized)
- **State / data:** TanStack Query on the client, RSC fetches on the server
- **Data adapter:** all persistence goes through `lib/data/`. The default is an
  in-memory adapter seeded from `seed.ts`. Swap to Medusa, Vendure, or a custom
  API by replacing the adapter — pages do not import data sources directly.
- **Auth:** Auth.js v5 (NextAuth) with credentials + Google OAuth
- **Search:** Meilisearch (default) with an in-memory fallback for the demo
- **CMS:** Sanity (editorial content) — adapter pattern; pages do not import
  from the Sanity client directly
- **Payments:** Stripe (default) + Mercado Pago (LatAm) behind a
  `PaymentProvider` interface
- **AI:** Vercel AI SDK, provider-agnostic, retrieval over the product index
- **Email:** Resend + React Email
- **Monitoring:** Sentry behind a feature flag
- **Testing:** Vitest (unit) + Playwright (E2E)
- **Deploy target:** Vercel (storefront) + Neon/Supabase (DB)

## Repo layout

```
.
├── AGENTS.md              # this file
├── PROMPT.md              # the engineering brief
├── README.md              # user-facing docs
├── READINESS.md           # build status, generated at the end
├── docs/                  # design, architecture, ADRs
│   ├── architecture.md
│   ├── design-system.md
│   ├── i18n.md
│   ├── data-adapter.md
│   └── payments.md
├── src/
│   ├── app/               # Next.js App Router
│   ├── components/        # shared UI
│   ├── lib/
│   │   ├── data/          # data adapter (in-memory default)
│   │   ├── i18n/          # message catalog, locale routing
│   │   ├── payments/      # PaymentProvider interface + Stripe + MP
│   │   ├── auth/          # Auth.js config
│   │   ├── ai/            # AI assistant + retrieval
│   │   └── observability/
│   ├── styles/
│   └── test/
│       ├── unit/
│       └── e2e/
├── public/
├── seed.ts                # demo data — see header comment
├── .env.example
├── package.json
├── tsconfig.json
├── tailwind.config.ts (or @theme block in CSS for v4)
├── playwright.config.ts
├── vitest.config.ts
└── .nvmrc
```

## Conventions

- **Imports:** use the `@/` alias for `src/`. Never use deep relative imports
  that climb more than two levels.
- **Components:** every shared component in `src/components/` ships with a
  Storybook story and a Vitest unit test (smoke render at minimum).
- **Server vs client:** default to Server Components. Mark `"use client"` only
  when the component needs interactivity, browser APIs, or React state.
- **No `any`** in shipped code. `unknown` plus a type guard is fine.
- **No invented data.** Mocked values live in `seed.ts` with a header comment
  saying "Demo data — replace with real catalog import."
- **No secrets in the repo.** Env vars only, documented in `.env.example`.

## Verification gates (must pass before merging to main)

A branch is **green** when every one of these succeeds on a clean clone:

1. `pnpm install` — completes with no errors
2. `pnpm typecheck` — `tsc --noEmit` exits 0
3. `pnpm lint` — ESLint exits 0
4. `pnpm test` — Vitest unit suite green
5. `pnpm test:e2e` — Playwright E2E green (browse, search, cart, checkout)
6. `pnpm build` — Next.js production build succeeds

A branch that fails any of these is **red**. Fix the failures, do not bypass
the gate. If a gate is genuinely not applicable to the current branch, mark it
`n/a` in the PR description with a reason.

## Branch strategy

- `main` is always green. Force-pushes to `main` are forbidden.
- Branch naming: `chore/*`, `feat/*`, `fix/*`, `docs/*`, `refactor/*`
- One feature per branch. Keep branches small enough to review in <30 minutes.
- No long-lived feature branches. If a feature takes more than a day, split it.
- Merge to `main` only after all gates pass locally. In a real team, this is
  a PR; for solo template work, it is a local merge after verification.

## Commit conventions

Conventional Commits:

- `feat(cart): add persistent cart with localStorage hydration`
- `fix(checkout): handle Mercado Pago redirect failure`
- `chore(deps): pin Next.js to 15.1.0`
- `docs(readme): add Stripe → Mercado Pago swap instructions`

One logical change per commit. Don't mix refactors with features.

## Status labels

Every deliverable is labeled, not just described:

- `implemented` — working, verified, with evidence
- `mocked` — UI exists, data is fake, swap point documented
- `planned` — designed, not built; appears on the roadmap
- `blocked` — depends on something we cannot resolve yet
- `unverified` — built but not yet proven against acceptance criteria

The READINESS.md table is the canonical list. Update it before merging.

## Performance, accessibility, security bars

- Lighthouse mobile: ≥ 90 in Performance, Accessibility, Best Practices, SEO
- WCAG 2.2 AA — keyboard, focus, contrast, motion, color scheme
- LCP < 2.5s, INP < 200ms, CLS < 0.1 on a throttled 4G profile
- CSP, HSTS, X-Content-Type-Options, Referrer-Policy headers on all routes
- CSRF protection on state-changing routes
- Rate limit on auth and checkout endpoints

## What "done" means

A branch is mergeable when:

- All verification gates pass on a clean clone
- New code ships with tests (unit at minimum, E2E for user flows)
- The READINESS.md status row for this scope is updated with evidence
- No new `TODO` / `FIXME` / `XXX` markers introduced

The whole project is "done" when the acceptance criteria in `PROMPT.md` are
all green and the readiness table is filled in.
