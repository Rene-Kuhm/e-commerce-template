import * as React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, invalid, type = "text", ...rest }, ref) {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={invalid || undefined}
        className={[
          "h-10 w-full rounded-[var(--radius)] border bg-transparent px-3 text-sm",
          "placeholder:text-[color:var(--color-muted-foreground)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)] focus-visible:ring-offset-1",
          "disabled:pointer-events-none disabled:opacity-50",
          invalid
            ? "border-[color:var(--color-destructive)]"
            : "border-[color:var(--color-border)]",
          className ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
        {...rest}
      />
    );
  }
);
