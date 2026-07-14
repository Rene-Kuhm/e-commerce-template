# Design System

> Filled in during the `feat/design-system` branch. Stub.

## Tokens

Defined as CSS custom properties in `src/styles/tokens.css` (Tailwind v4
CSS-first config). Categories:

- Color (light + dark, color-scheme aware)
- Type scale (variable font)
- Spacing
- Radius
- Shadow
- Motion (durations, easings)

## Primitives

In `src/components/ui/`. Built on Radix UI primitives, styled with Tailwind,
exposed as composable React components. Every primitive ships with a Storybook
story and a Vitest smoke test.

## Anti-patterns

- No raw hex values outside the token file.
- No hard-coded spacing values outside the token file.
- No inline styles.
- No copy-pasted component variants — extend the primitive instead.
