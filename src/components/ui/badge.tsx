import * as React from "react";

type BadgeVariant = "default" | "outline" | "muted" | "success" | "warning";

const variantClass: Record<BadgeVariant, string> = {
  default: "bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]",
  outline: "border bg-transparent",
  muted: "bg-[color:var(--color-muted)] text-[color:var(--color-foreground)]",
  success: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-100",
  warning: "bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "default",
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantClass[variant],
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
}
