"use client";

import * as React from "react";

/**
 * Tiny client component: a <select> that auto-submits its parent <form>
 * on change. Use inside server-rendered forms.
 */
export function AutoSubmitSelect({
  name,
  defaultValue,
  options,
  ariaLabel,
}: {
  name: string;
  defaultValue: string;
  options: { value: string; label: string }[];
  ariaLabel?: string;
}) {
  return (
    <select
      name={name}
      defaultValue={defaultValue}
      aria-label={ariaLabel}
      onChange={(e) => e.currentTarget.form?.requestSubmit()}
      className="h-9 rounded-[var(--radius)] border bg-transparent px-2 text-sm"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
