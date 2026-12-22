# Pitfalls — fractalsvelte-shadcn

Hard-won lessons and gotchas. Read before changing CSS layers, Svelte 5 primitives, or build tooling, and add an entry whenever something bites.

## CSS & Cascade

- **Fractalstyler `:root` radius tokens collide with shadcn's `--radius-*`.** `shapes-sizes.css` declares `--radius-sm: 3px; --radius-md: 6px; --radius-lg: 16px;`, whereas shadcn computes them from `--radius`. Always keep `fractalstyler` *before* `theme` in `@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;` and use `--fs-radius-*` in `bridge.css` for `[data-shape]`.
- **Unlayered Fractalstyler utilities collide with shadcn classes.** `.grid`, `.border`, `.ring`, `.outline`, `.text-sm`, and `.text-primary` exist in both systems. Always import Fractalstyler structural stylesheets into `layer(fractalstyler)`, never unlayered.
- **Lightning CSS & `light-dark()`.** Vite/Lightning CSS builds can rewrite `light-dark()` into invalid colors unless `--lightningcss-light: initial; --lightningcss-dark: ;` is set on `:root` (already handled in `docs/src/styles/fractalstyler/bridge.css`).
- **Hidden slots vs. display utilities.** Always keep `[data-slot][hidden]:not([hidden="until-found"]) { display: none; }` so `flex`/`grid` classes never show a hidden part.

## Svelte 5 & Components

- **Svelte delegated `onclick` on child snippet elements runs *after* component listeners.** Attach cancelable click handlers on the component itself rather than inside a custom child snippet.
- **Avoid `Required<...>` on growing prop interfaces.** Adding a new optional prop becomes a breaking type change for callers.
- **Keep `data-size` native for shadcn presets.** Components that style on `[data-size="sm"]` / `[data-size="default"]` (e.g., `Card`, `Avatar`, `Select.Trigger`, `Switch`) must pass native values to `data-size` and extended Fractalstyler sizes to `data-fs-size`.

## Build, Registry & Tooling

- **`flattenedRegistry()` reads `style-*.json`, not `style-*.css`.** Because `style-*.css` files are now compiled pure CSS with zero `@apply`, `parseStyleCss()` would return `{}`. Keep `style-*.json` in sync if you edit any style preset.
- **Check exit codes, not `grep` output.** Piping a failing command into `grep` can hide non-zero exits; always check the command exit code directly.
- **Isolate dev/test ports.** Pass an explicit `--port` when starting a second Vite server so Playwright or browser checks never hit a stale server.
