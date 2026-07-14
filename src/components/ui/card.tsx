import * as React from "react";

/**
 * Generic card primitive. Use a11y-friendly roles where appropriate
 * (e.g. role="article" on cards that represent a single entity).
 */
export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function Card({ className, ...rest }, ref) {
  return (
    <div
      ref={ref}
      className={[
        "rounded-[var(--radius-lg)] border bg-[color:var(--color-background)]",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
});

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function CardHeader({ className, ...rest }, ref) {
  return (
    <div
      ref={ref}
      className={["flex flex-col gap-1.5 p-6", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
});

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(function CardTitle({ className, ...rest }, ref) {
  return (
    <h3
      ref={ref}
      className={["text-lg font-semibold tracking-tight", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
});

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(function CardDescription({ className, ...rest }, ref) {
  return (
    <p
      ref={ref}
      className={["text-sm text-[color:var(--color-muted-foreground)]", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
});

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function CardContent({ className, ...rest }, ref) {
  return (
    <div
      ref={ref}
      className={["px-6 pb-6", className ?? ""].filter(Boolean).join(" ")}
      {...rest}
    />
  );
});

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function CardFooter({ className, ...rest }, ref) {
  return (
    <div
      ref={ref}
      className={["flex items-center gap-2 px-6 pb-6", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
});
