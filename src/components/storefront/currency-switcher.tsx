"use client";

import { useTransition } from "react";
import { setCurrency } from "@/app/actions/currency";
import { SUPPORTED_CURRENCIES, type Currency } from "@/lib/currency";

interface CurrencySwitcherProps {
  current: Currency;
}

export function CurrencySwitcher({ current }: CurrencySwitcherProps) {
  const [isPending, startTransition] = useTransition();
  return (
    <form
      action={(formData) =>
        startTransition(async () => {
          await setCurrency(formData);
        })
      }
      className="flex items-center gap-1"
    >
      <label htmlFor="currency-select" className="sr-only">
        Currency
      </label>
      <select
        id="currency-select"
        name="currency"
        defaultValue={current}
        disabled={isPending}
        onChange={(e) => {
          const form = e.currentTarget.form;
          if (form) form.requestSubmit();
        }}
        className="h-7 rounded-[var(--radius)] border bg-transparent px-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)] disabled:opacity-50"
      >
        {SUPPORTED_CURRENCIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <noscript>
        <button
          type="submit"
          className="rounded-[var(--radius)] border px-2 py-1 text-xs"
        >
          OK
        </button>
      </noscript>
    </form>
  );
}
