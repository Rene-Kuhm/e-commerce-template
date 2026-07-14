"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Locale } from "@/types";

interface LocaleSwitcherProps {
  currentLocale: Locale;
}

/**
 * Switches between supported locales by rewriting the first URL segment
 * and keeping the rest of the path intact.
 */
export function LocaleSwitcher({ currentLocale }: LocaleSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const [isPending, startTransition] = useTransition();

  const target: Locale = currentLocale === "es-AR" ? "en-US" : "es-AR";
  const label = currentLocale === "es-AR" ? "EN" : "ES";
  const newPath = `/${target}${pathname.replace(/^\/(es-AR|en-US)/, "")}`;

  return (
    <button
      type="button"
      aria-label={`Switch language to ${target}`}
      disabled={isPending}
      onClick={() =>
        startTransition(() => {
          router.push(newPath);
          router.refresh();
        })
      }
      className="rounded-[var(--radius)] border px-2.5 py-1 text-xs font-medium transition-colors hover:bg-[color:var(--color-muted)] disabled:opacity-50"
    >
      {label}
    </button>
  );
}
