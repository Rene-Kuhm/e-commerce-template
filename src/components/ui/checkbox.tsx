import * as React from "react";

export type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ className, ...rest }, ref) {
    return (
      <input
        ref={ref}
        type="checkbox"
        className={[
          "h-4 w-4 rounded-[var(--radius-sm)] border accent-[color:var(--color-primary)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]",
          className ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
        {...rest}
      />
    );
  }
);
