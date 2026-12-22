---
name: fractalsvelte-shadcn
description: Builds Svelte 5 layouts, designs, and custom components with @fractaldesign/fractalsvelte-shadcn (pure CSS, zero Tailwind) and Fractalstyler. Covers composing shipped components, styling with Fractalstyler's registry and cascade rules, extending unified variant/size/shape/iconOnly props, and authoring new components. Use whenever @fractaldesign/fractalsvelte-shadcn is installed or the user asks to build UI, pages, layouts, or new components with fractalsvelte-shadcn or fractalstyler.
---

# Build with @fractaldesign/fractalsvelte-shadcn

Zero-Tailwind Svelte 5 UI library built on **Bits UI**, **pure standard CSS**, **Fractalstyler** layers, and unified `variant`, `size`, `shape`, and `iconOnly` props.

- **npm**: https://www.npmjs.com/package/@fractaldesign/fractalsvelte-shadcn
- **GitHub**: https://github.com/fractalmandala/fractalsvelte-shadcn

## Setup First

```bash
pnpm add @fractaldesign/fractalsvelte-shadcn
```

Import the pure CSS stylesheet once in your root layout (`src/routes/+layout.svelte`) or app entry:

```ts
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

## Pick Your Path

1. **Build a layout, page, or design from shipped components + Fractalstyler** (settings page, dashboard, modal form, chat thread, card grid): read [references/build-interface.md](./references/build-interface.md) or call `get_layout_recipes` / `get_component`.
2. **Create a new custom component or extend an existing one** (e.g. a stepper, timeline, filter bar, or custom card): read [references/create-component.md](./references/create-component.md) or call `scaffold_component`.

Most tasks only need Path 1. When part of a UI needs a primitive we don't ship yet, follow Path 2 for that part.

## Always-Enforced Rules

- **Zero Tailwind**: Never install `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-variants`, or `tailwind-merge`, and never write `@apply`, `@theme`, or `@custom-variant`.
- **Import from subpaths**:
  - **Single-component barrels** (`Button`, `Badge`, `Input`, `Textarea`, `Checkbox`, `Switch`, `Kbd`, `Label`, `Separator`, `Skeleton`, `Spinner`, `Progress`, `Slider`, `Toggle`): named import (`import { Button } from "@fractaldesign/fractalsvelte-shadcn/button"`).
  - **Multi-part components** (`Card`, `Dialog`, `Alert`, `Select`, `Tabs`, `DropdownMenu`, `Popover`, `Accordion`, `Field`, etc.): namespace import (`import * as Card from "@fractaldesign/fractalsvelte-shadcn/card"`).
- **Don't hand-roll shipped ARIA roles**: Before writing `role="dialog"`, `"menu"`, `"tablist"`, `"switch"`, `"listbox"`, `"radiogroup"`, or `"alert"`, call `list_components` and use the shipped component.
- **Shape safety**: Use `ControlShape` (`rect | mincurved | modern | curved | round`) on single-line controls, and `ContainerShape` (`rect | mincurved | modern | curved`, never `round`) on multi-line containers (`Card`, `Textarea`, `Dialog.Content`, `Popover.Content`, `Alert`).
- **Fractalstyler discipline**:
  - Lookup classes with `search_fractalstyler` before writing CSS.
  - Follow the gap ladder: `gap-xl` (page sections) → `gap-lg` (section cards) → `gap-bs` (card internals) → `gap-md`/`gap-sm` (tight title/description pairs). Avoid `gap-xs` on containers.
  - Give flex children that truncate `.min0` inside `.row` / `.box`.
  - Use semantic CSS variables (`var(--background)`, `var(--foreground)`, `var(--bg-surface)`, `var(--text-muted)`), never raw hex literals or inline `style="..."` for state.
  - Respect the master cascade order: `@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;` — unlayered `[data-shape]`, `[data-fs-variant]`, `[data-fs-size]`, and `[data-icon-only]` always win cleanly.

## Verification Contract

Before finishing any UI or component task:
1. Run the MCP `lint_snippet` tool on every new/edited `.svelte` file (and `pnpm check:contracts` + `pnpm size` inside the monorepo).
2. Run `svelte-check` / `vite build` with exit code 0.
3. Verify in both **light** and **dark** mode (`.dark` on `<html>`) and at narrow & wide viewports for overflow or missing `.min0`.
