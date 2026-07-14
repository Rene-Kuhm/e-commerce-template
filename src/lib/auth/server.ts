/**
 * Stub auth: read the current user from a cookie. The demo auto-logs-in
 * the seeded demo user so /account is not a dead end. Replace with Auth.js
 * (next-auth) when going to production. The lib/auth/index.ts surface is
 * the only thing the rest of the app sees.
 */

import "server-only";
import { cookies } from "next/headers";
import { data } from "@/lib/data";
import type { User } from "@/types";

const COOKIE_NAME = "userId";
const DEMO_USER_EMAIL = "demo@example.com";

export async function getCurrentUser(): Promise<User | null> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  if (value) {
    const user = await data.users.getById(value);
    if (user) return user;
  }
  // Demo fallback so the account pages have something to show.
  const demo = await data.users.getByEmail(DEMO_USER_EMAIL);
  return demo;
}
