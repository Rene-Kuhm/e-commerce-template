"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { COOKIE_NAME, isCurrency } from "@/lib/currency";

export async function setCurrency(formData: FormData): Promise<void> {
  const value = formData.get("currency");
  if (typeof value !== "string" || !isCurrency(value)) return;
  const store = await cookies();
  store.set(COOKIE_NAME, value, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath("/", "layout");
}
