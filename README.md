# E-commerce Template (2026)

Modern, trend-aligned e-commerce storefront template. Fork-and-customize.
Bilingual (es-AR / en-US). LatAm-aware.

> **Status:** template scaffold. See [`READINESS.md`](./READINESS.md) for the
> live build status. See [`AGENTS.md`](./AGENTS.md) for the project contract
> and [`PROMPT.md`](./PROMPT.md) for the engineering brief that drives this build.

## Stack

- Next.js 15 (App Router) + React 19
- TypeScript strict
- Tailwind CSS v4 + shadcn/ui (customized)
- TanStack Query
- Drizzle ORM + PostgreSQL
- Auth.js v5
- Meilisearch (with in-memory fallback)
- Stripe + Mercado Pago behind a `PaymentProvider` interface
- Vercel AI SDK
- Resend + React Email
- Sentry (behind a flag)
- Vitest + Playwright

## Prerequisites

- Node 22+ (see `.nvmrc`)
- pnpm 11+
- PostgreSQL 16+ (or a hosted instance)
- Stripe test account
- (Optional) Mercado Pago sandbox account
- (Optional) Sanity project for editorial content

## Quick start

```bash
pnpm install
cp .env.example .env.local
# fill in the values
pnpm db:push
pnpm db:seed
pnpm dev
```

The storefront runs on <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm typecheck` | TypeScript check, no emit |
| `pnpm lint` | ESLint |
| `pnpm test` | Vitest unit suite |
| `pnpm test:e2e` | Playwright E2E |
| `pnpm test:all` | Run all checks (typecheck, lint, unit, e2e, build) |
| `pnpm db:push` | Apply Drizzle migrations |
| `pnpm db:seed` | Load the demo catalog |

## Project layout

See [`AGENTS.md`](./AGENTS.md) for the canonical layout and conventions.

## Customizing

- **Swap Stripe for Mercado Pago:** see `docs/payments.md`
- **Swap the in-memory data adapter for Medusa:** see `docs/data-adapter.md`
- **Add a new locale:** see `docs/i18n.md`
- **Add a new product category:** no schema migration needed; just add to the
  seed and the category taxonomy.

## Verifying before you ship

```bash
pnpm test:all
```

This is the same gate the project uses to decide whether a branch can merge
into `main`. Green is shippable. Red is not.

## License

MIT (this is a template — pick the license that fits your business).
