# fractalsvelte-shadcn

A zero-Tailwind Svelte 5 UI library and docs workspace forked from [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (itself a community Svelte port of [shadcn/ui](https://ui.shadcn.com)), rebuilt on **pure standard CSS**, **Fractalstyler** CSS layers, and unified `variant`, `size`, and `shape` props ported from `@fractaldesign/fractalsvelte-ui`.

## What Makes `fractalsvelte-shadcn` Different

1. **Zero Tailwind dependency**: No `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-variants`, `tailwind-merge`, `@apply`, `@theme`, or `@custom-variant` anywhere in the workspace. All utility and preset styles are precompiled into pure standard CSS (`docs/src/styles/utilities.css` and `docs/src/lib/registry/styles/style-*.css`).
2. **Retained look, UI, and behaviors**: Preserves all 8 shadcn visual presets (`nova`, `vega`, `luma`, `rhea`, `lyra`, `maia`, `mira`, `sera`), Bits UI headless accessibility, light/dark mode, and theme switching.
3. **Unified `variant`, `size`, and `shape` props**: Core UI primitives support shared visual axes from [docs/src/lib/tokens.ts](docs/src/lib/tokens.ts) (`FractalVariant`, `ControlShape`, `ContainerShape`, `ExtendedSize`, `iconOnly`) while remaining 100% backward-compatible with shadcn-svelte prop names (`default`, `destructive`, `xs`/`sm`/`lg`/`icon-*`).
4. **Fractalstyler integration**: Core Fractalstyler CSS layers (`gaps-pads-margins`, `shapes-sizes`, `containers`, `border-elevation-focus`, `motion-animation`, `component-props`, `types`) plus a shadcn token bridge live in [docs/src/styles/fractalstyler/](docs/src/styles/fractalstyler/index.css) with cascade-safe layering.

## Quick Start

```bash
pnpm install
pnpm -F docs dev:svelte     # Start the docs site at http://localhost:5173
pnpm -F docs build:svelte   # Production build
```

## Documentation & Guides

- [DESIGN.md](DESIGN.md) — Styling architecture, cascade layer order, token bridge, and shared prop axes
- [AGENTS.md](AGENTS.md) — Rules and conventions for AI agents working in this repository
- [docs/README.md](docs/README.md) — Docs workspace notes
- [CONTRIBUTING.md](CONTRIBUTING.md) — Contribution guidelines

## License & Attribution

Published under the [MIT License](LICENSE.md).

`fractalsvelte-shadcn` builds upon the open-source work of [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (Hunter Johnston, CokaKoala, and contributors) and [shadcn/ui](https://ui.shadcn.com) (shadcn), adapted with [Fractalstyler](https://github.com/fractalmandala/fractalstyler) and `@fractaldesign/fractalsvelte-ui` by Amritanshu Pandey / Fractalmandala.
