# DESIGN.md — fractalsvelte-shadcn

`fractalsvelte-shadcn` combines the accessible Bits UI + shadcn-svelte component architecture with pure standard CSS and the **Fractalstyler** / **`fractalsvelte-ui`** visual prop language — with **zero Tailwind dependency**.

## Design Principles

1. **Visual & behavioral fidelity first**: All 8 shadcn presets (`nova`, `vega`, `luma`, `rhea`, `lyra`, `maia`, `mira`, `sera`), Geist typography, light/dark modes (`.dark`), and `.theme-*` palettes work identically to upstream without a Tailwind compiler.
2. **Closed-world CSS, no build-time utility compiler**: Styling is delivered through standard CSS `@layer` stylesheets (`utilities.css` + `fractalstyler/` + `style-*.css` + `typeset.css`).
3. **One prop vocabulary across components**: Controls and containers share unified `variant`, `size`, and `shape` axes defined in `docs/src/lib/tokens.ts`.
4. **Tokens over hard-coded values**: Fractalstyler's semantic CSS custom properties (`--bg`, `--bg-surface`, `--bg-button*`, `--theme-color`, `--border-strong`, `--text-*`, `--state-*`) are bridged directly to shadcn's `:root` and `.dark` tokens in `docs/src/styles/fractalstyler/bridge.css`.

## Cascade Architecture

```css
@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;
```

- **`fractalstyler`** (before `theme` and `utilities`): Hosts Fractalstyler's structural layers (`gaps-pads-margins.css`, `shapes-sizes.css`, `containers.css`, `border-elevation-focus.css`, `motion-animation.css`). Existing shadcn tokens and utilities always win on name collisions.
- **`theme` / `base` / `utilities`**: Precompiled pure CSS definitions for shadcn's theme tokens, preflight reset, keyframes, and utility classes.
- **`components` / `types`**: Fractalstyler component parts (`component-props.css`) and `[data-variant]` / `[data-size]` / `[data-tone]` axes (`types.css`).
- **Unlayered (`bridge.css`)**: Explicit opt-in prop selectors (`[data-shape]`, `[data-fs-variant]`, `[data-fs-size]`, `[data-icon-only]`) so passing `shape`, extended `size`, or extended `variant` on a component always overrides its default utility classes.

## Shared Prop Axes (`docs/src/lib/tokens.ts`)

| Axis | Values | Notes |
|---|---|---|
| `variant` | Native shadcn (`default`, `secondary`, `outline`, `ghost`, `destructive`, `link`) + Fractalstyler (`primary`, `themed`, `soft`, `info`, `success`, `warning`, `danger`, `neutral`) | `primary` aliases `default`; `danger` aliases `destructive` while also activating semantic status styling via `data-fs-variant`. |
| `size` | Native shadcn (`default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`) + Fractalstyler (`md`, `bs`, `xl`, `2xl`, `3xl`, `h-xs`…`h-3xl`) | Native sizes keep exact shadcn geometry; extended sizes emit `data-fs-size="h-*"`. `Button` also supports `iconOnly?: boolean`. |
| `shape` | `ControlShape`: `rect \| mincurved \| modern \| curved \| round`<br>`ContainerShape`: `rect \| mincurved \| modern \| curved` | Multi-line containers (`Card`, `Textarea`, `Dialog.Content`, `Popover.Content`, `Alert`) exclude `round` to prevent clipped content. Omitting `shape` preserves the preset's default radius. |
| `tone` | `neutral \| info \| success \| warning \| danger` | Bridged to OKLCH status tokens in `bridge.css` with automatic `.dark` adjustments. |

## Core Components with Ported Props

- **Variant + Size + Shape**: `Button` (+ `iconOnly`), `Badge`, `Toggle`
- **Variant + Shape**: `Alert`, `Tabs.List`
- **Size + Shape**: `Input`, `Select.Trigger`, `NativeSelect`, `Avatar`, `Switch`, `Checkbox`, `Kbd`
- **Shape (Container)**: `Card` (+ `size`), `Textarea`, `Dialog.Content`, `Popover.Content`
