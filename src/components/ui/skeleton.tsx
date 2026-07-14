import * as React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional accessible label for screen readers. */
  label?: string;
}

export function Skeleton({ className, label, ...rest }: SkeletonProps) {
  return (
    <div
      role={label ? "status" : undefined}
      aria-label={label}
      aria-live={label ? "polite" : undefined}
      className={[
        "animate-pulse rounded-[var(--radius)] bg-[color:var(--color-muted)]",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
}
