# Architectural Decisions — fractalsvelte-shadcn

Settled decisions for `fractalsvelte-shadcn`. Agents and contributors should not re-litigate **Settled** items without explicit approval.

## Settled

- **Zero Tailwind anywhere in the workspace.** All Tailwind packages (`tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-variants`, `tailwind-merge`) and directives (`@apply`, `@theme`, `@custom-variant`, `@source`, `@reference`, `@utility`, `@variant`) are permanently removed and enforced by `pnpm check:contracts`.
- **Priority order: 1. Retain look/UI/behaviors → 2. Port `variant`/`size`/`shape` props → 3. Port Fractalstyler.** Never trade away visual parity, dark mode, or Bits UI accessibility to force a migration.
- **Bits UI stays as the headless engine.** Do not replace Bits UI with a custom headless core; focus styling and prop convergence on the Svelte layer and pure CSS.
- **Master CSS `@layer` order:** `@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;` in `docs/src/app.css`. Fractalstyler structural layers live in `layer(fractalstyler)` *before* `theme` and `utilities` so existing shadcn tokens (`--radius-*`, `--spacing`) and utility classes (`.grid`, `.border`, `.ring`, `.outline`, `.text-sm`) are never overridden.
- **Explicit prop axes are unlayered opt-ins.** `shape`, extended `size`, and extended `variant` props emit `data-shape`, `data-fs-size`, `data-fs-variant`, and `data-icon-only` styled unlayered in `docs/src/styles/fractalstyler/bridge.css`. Omitting them leaves existing shadcn component rendering 100% untouched.
- **Semantic shape sub-unions (`docs/src/lib/tokens.ts`).** Controls accept `ControlShape` (`rect | mincurved | modern | curved | round`); multi-line containers (`Card`, `Textarea`, `Dialog.Content`, `Popover.Content`, `Alert`) accept `ContainerShape` (excluding `round`).
- **Pure JSON style maps.** `docs/vite.config.ts`, `docs/scripts/build-registry.ts`, and `docs/src/lib/registry/registry-utils.ts` read `docs/src/lib/registry/styles/style-*.json` instead of parsing `@apply` CSS at build time.
- **Zero-dependency local JS helpers.** `tv()` / `VariantProps` live in `docs/src/lib/variants.ts` and conflict-aware `cn()` lives in `docs/src/lib/utils.ts`.
- **Hidden-slot safety rule.** `[data-slot][hidden]:not([hidden="until-found"]) { display: none; }` prevents display utilities from unhiding hidden slots.
- **Mechanical enforcement.** Every settled convention is backed by `pnpm check:contracts` and `pnpm size` (`size-budget.json`).

## Known and Open

- `docs/src/styles/utilities.css` (~1.74 MB) currently bundles all utility classes scanned across `docs/src`, `docs/content`, `docs/static/registry`, and `svelte-streamdown`. Future work can incrementally migrate `docs/` routes onto Fractalstyler classes and prune unused utilities while tracking progress via `pnpm size`.
- Secondary UI primitives (e.g., `sheet`, `drawer`, `dropdown-menu`, `progress`, `slider`) can adopt `shape`/`size`/`variant` from `docs/src/lib/tokens.ts` in follow-up passes.
- `static/registry/*.json` snapshots can be regenerated with `pnpm -F docs build:registry` whenever registry UI props change.

## Revisit

Nothing yet.
