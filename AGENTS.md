# AGENTS.md — fractalsvelte-shadcn

This repository is **`fractalsvelte-shadcn`**: a zero-Tailwind Svelte 5 component library and docs site forked from `shadcn-svelte`, styled with pure standard CSS and Fractalstyler layers, with unified `variant`, `size`, and `shape` props ported from `@fractaldesign/fractalsvelte-ui`.

## Priority Order for Every Change

1. **Retain current look, UI, and behaviors** — never regress visual parity, dark mode, theme switching, or Bits UI accessibility/interactions.
2. **Maintain unified `variant`, `size`, and `shape` props** — keep new visual props aligned with `docs/src/lib/tokens.ts` and backward-compatible with existing shadcn prop values.
3. **Prefer Fractalstyler primitives and tokens** — use Fractalstyler's CSS layers and bridged tokens for new layout, spacing, shape, elevation, and semantic variants rather than adding Tailwind or ad-hoc CSS.

## Hard Rules

- **Zero Tailwind**: Never add `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-variants`, `tailwind-merge`, or Tailwind CSS directives (`@import "tailwindcss"`, `@apply`, `@theme`, `@custom-variant`, `@source`, `@reference`, `@utility`, `@variant`).
- **Local helpers only**:
  - Variants: import `{ tv, type VariantProps }` from `$lib/variants.js` (pure TypeScript, zero external dependencies).
  - Class merging: import `{ cn }` from `$lib/utils.js` (pure TypeScript conflict-aware class merger).
  - Shared visual axes: import types and helpers from `$lib/tokens.js`.
- **Cascade order**: `docs/src/app.css` locks the master layer order:
  ```css
  @layer properties, fractalstyler, theme, tokens, base, components, types, utilities;
  ```
  Never place Fractalstyler's structural layers *after* `theme` or `utilities`, or colliding tokens/classes (`--radius-*`, `.grid`, `.border`, `.ring`, `.outline`, `.text-sm`) will alter existing shadcn components.
- **Explicit prop overrides**: `shape`, extended `size`, and extended `variant` props emit `data-shape`, `data-fs-size`, `data-fs-variant`, and `data-icon-only` attributes styled unlayered in `docs/src/styles/fractalstyler/bridge.css`. When omitted, components emit none of these attributes and keep their exact default shadcn styling.
- **Style preset JSON maps**: Registry flattening (`docs/vite.config.ts`, `docs/scripts/build-registry.ts`, `docs/src/lib/registry/registry-utils.ts`) reads `docs/src/lib/registry/styles/style-*.json`. Keep `style-*.css` pure standard CSS with zero `@apply`.

## Key Files

| Purpose | Path |
|---|---|
| Pure CSS entrypoint & layer order | `docs/src/app.css` |
| Precompiled utility & preset stylesheet | `docs/src/styles/utilities.css` |
| Fractalstyler layers & token bridge | `docs/src/styles/fractalstyler/index.css`, `docs/src/styles/fractalstyler/bridge.css` |
| Shared `variant` / `size` / `shape` axes | `docs/src/lib/tokens.ts` |
| Zero-Tailwind `tv()` & `cn()` | `docs/src/lib/variants.ts`, `docs/src/lib/utils.ts` |
| Core UI primitives | `docs/src/lib/registry/ui/` |

## Read First

1. [DECISIONS.md](DECISIONS.md) — Settled architectural decisions (never re-litigate) and known open items.
2. [PITFALLS.md](PITFALLS.md) — Real CSS, Svelte 5, and build gotchas to avoid.
3. [DESIGN.md](DESIGN.md) — Cascade layer order, token bridge, and shared `variant` / `size` / `shape` axes.

## Verification & Pre-Finish Review

- Run mechanical checks: `pnpm check:contracts && pnpm size`
- Build docs: `pnpm -F docs build:svelte`
- Run dev server: `pnpm -F docs dev:svelte`
- Rebuild CLI packages: `pnpm build:cli`
- Verify visually in both light and dark modes with zero console or network errors.
- **Unslop pass before finishing**: Review your diff for dead code, stray `any`, duplicated helpers, redundant comments (keep comments rare, ≤ 3 lines, explaining *why* not *what*), and missing `<!-- @component -->` docblocks on public Svelte components.
