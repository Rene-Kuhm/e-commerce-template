"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";
import type { Locale } from "@/types";

interface CartButtonProps {
  locale: Locale;
  label: string;
}

export function CartButton({ locale, label }: CartButtonProps) {
  const { count, isReady } = useCart();
  return (
    <Link
      href={`/${locale}/cart`}
      className="relative inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-[color:var(--color-muted)]"
      aria-label={label}
    >
      {label}
      {isReady && count > 0 && (
        <span
          aria-hidden
          className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[color:var(--color-primary)] px-1.5 text-[10px] font-semibold text-[color:var(--color-primary-foreground)]"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
