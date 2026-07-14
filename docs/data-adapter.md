# Data Adapter

> Filled in during the `feat/data-adapter` branch. Stub.

## Contract

All persistence goes through `lib/data/`. Pages and components never import a
data source directly. The adapter exposes a stable interface; swapping the
backend (in-memory → Medusa → custom) is a one-file change.

## Default adapter

`lib/data/in-memory.ts` is the default. It reads from a seeded store
(`seed.ts`) and persists writes to a JSON file in dev for convenience. It is
**not** for production.

## Swap points

| To | Replace |
|---|---|
| Medusa | `lib/data/medusa.ts` and re-export from `lib/data/index.ts` |
| Vendure | `lib/data/vendure.ts` and re-export from `lib/data/index.ts` |
| Custom HTTP | `lib/data/http.ts` and re-export from `lib/data/index.ts` |

Pages do not change. Tests do not change.
