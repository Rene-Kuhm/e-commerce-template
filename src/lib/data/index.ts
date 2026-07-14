/**
 * Data adapter entry point. The whole storefront talks to this module.
 *
 * To swap the in-memory adapter for a real backend (Medusa, Vendure, custom
 * HTTP), implement `DataAdapter` and re-export here. Pages do not change.
 */

import { inMemoryAdapter } from "./in-memory";
import type { DataAdapter } from "./types";

export const data: DataAdapter = inMemoryAdapter;

export * from "./types";
export { seedCategories, seedProducts, seedUsers } from "./seed";
