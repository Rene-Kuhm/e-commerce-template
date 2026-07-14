# Architecture

> Filled in during the `chore/scaffold` branch. Stub.

## High level

- Next.js 15 App Router, all routes server-rendered by default
- RSC fetches on the server, TanStack Query on the client
- Data adapter pattern: `lib/data/` is the only place that knows where data
  lives (in-memory seed for the demo, swap to a real backend later)
- Payment provider interface: `lib/payments/` is the only place that knows
  which gateway is active (Stripe default, Mercado Pago as LatAm alternative)
- i18n: every user-facing string comes from the message catalog; no
  hard-coded literals in components

## Data flow

```
Browser
  ├─ Server Component ──► data adapter ──► in-memory store (demo)
  │                                   └─► Medusa API (production swap)
  └─ Client Component ─► /api/* ──────► data adapter ──► …
```

## Decisions

See the ADRs in `docs/adr/` once they exist.
