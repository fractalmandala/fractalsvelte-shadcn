---
title: Fractalstyler
description: Pure standard CSS architecture, cascade layers, layout grammar, and token bridge in @fractaldesign/fractalsvelte-shadcn.
---

`@fractaldesign/fractalsvelte-shadcn` ships **zero Tailwind** (`tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-variants`, and `tailwind-merge` are completely removed). All styling is delivered as pure standard CSS via `@fractaldesign/fractalsvelte-shadcn/styles`, combining precompiled utility rules with **Fractalstyler** structural CSS layers.

## Setup

You do **not** need to install `@fractaldesign/fractalstyler` separately — the 7 core Fractalstyler layers and token bridge are bundled directly inside `@fractaldesign/fractalsvelte-shadcn/styles`. Import the pure CSS bundle once in your root layout or app entry:

```ts
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

## Cascade Layer Order

The stylesheet locks a deterministic CSS `@layer` order:

```css
@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;
```

- **`fractalstyler`** sits *before* `theme` and `utilities`, so Fractalstyler's structural classes never override shadcn's default `--radius-*` scale or colliding utility names.
- **Unlayered overrides** in `bridge.css` (`[data-shape]`, `[data-fs-variant]`, `[data-fs-size]`, `[data-icon-only]`) sit above all layers, so passing `variant`, `size`, or `shape` props on a component always wins without `!important`.

## Layout & Spacing Grammar

Instead of writing custom CSS or `<style>` blocks, compose layouts directly in markup using Fractalstyler classes:

- **Containers**: `.box` (vertical flex column), `.row` (horizontal flex), `.grid` (CSS grid), `.min0` (prevents flex child overflow when truncating), `.wfull`, `.hfull`
- **Alignment** (on `.box`, `.row`, or `.grid`): `.xleft`, `.xcenter`, `.xright`, `.xbetween`, `.ytop`, `.ycenter`, `.center`
- **Gap ladder** (outer → inner):
  - Page sections: `.gap-xl`
  - Section groups / card grids: `.gap-lg`
  - Card body / form fields: `.gap-bs`
  - Tight heading + description pairs: `.gap-md` or `.gap-sm`
- **Padding & width**: `.pad-xs` … `.pad-2xl`, `.px-*`, `.py-*`, `.clamp-md` / `.clamp-lg` / `.clamp-xl`, `.measure-sm` … `.measure-xl`
- **Surfaces & motion**: `.elevated`, `.paneled`, `.glass`, `.rim`, `.shad-sm` / `.shad-md` / `.shad-lg`, `.spring`, `.lift`, `.press`

## Token Bridge (`bridge.css`)

Fractalstyler semantic variables are automatically bridged to shadcn's `:root` and `.dark` tokens, so toggling `.dark` on `<html>` updates both systems together:

| Fractalstyler Variable | Mapped Token |
|---|---|
| `--bg` | `var(--background)` |
| `--bg-surface` | `var(--card)` |
| `--bg-panel` | `var(--popover)` |
| `--bg-muted` | `var(--muted)` |
| `--text-primary` | `var(--foreground)` |
| `--text-secondary`, `--text-muted` | `var(--muted-foreground)` |
| `--bg-button`, `--theme-color` | `var(--primary)` |
| `--bg-button-secondary` | `var(--secondary)` |
| `--border-subtle` | `var(--border)` |
| `--border-strong` | `var(--input)` |
| `--state-hover` | `var(--accent)` |
| `--state-selected` | `var(--muted)` |
