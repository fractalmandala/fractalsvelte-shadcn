# @fractaldesign/fractalsvelte-shadcn

A zero-Tailwind Svelte 5 UI component library (**62 component families**) and design system forked from [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (and [shadcn/ui](https://ui.shadcn.com)), rebuilt on **pure standard CSS**, bundled **Fractalstyler** CSS layers, unified `variant`, `size`, `shape`, and `iconOnly` props ported from `@fractaldesign/fractalsvelte-ui`, and a built-in **Agent Skill + 8-tool stdio MCP server**.

- **npm**: https://www.npmjs.com/package/@fractaldesign/fractalsvelte-shadcn
- **GitHub**: https://github.com/fractalmandala/fractalsvelte-shadcn

## Install

```bash
pnpm add @fractaldesign/fractalsvelte-shadcn
# or
npm install @fractaldesign/fractalsvelte-shadcn
```

Import the pure CSS stylesheet once in your root layout or app entry (e.g. `src/routes/+layout.svelte` or `src/main.ts`). You do **not** need to install `tailwindcss` or `@fractaldesign/fractalstyler` separately — the precompiled utility CSS, 7 core Fractalstyler layers, and token bridge are all bundled inside `@fractaldesign/fractalsvelte-shadcn/styles`:

```ts
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

## Usage

Import any component from `@fractaldesign/fractalsvelte-shadcn/<component>` (or from the root barrel `@fractaldesign/fractalsvelte-shadcn`) and customize `variant`, `size`, `shape`, `iconOnly`, or `class`:

```svelte
<script lang="ts">
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
</script>

<Card.Root shape="curved">
	<Card.Header>
		<Card.Title>Zero-Tailwind Svelte 5 UI</Card.Title>
		<Card.Description>Pure CSS + Fractalstyler prop axes.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Badge variant="success" shape="round">Ready</Badge>
	</Card.Content>
	<Card.Footer>
		<Button variant="themed" size="lg" shape="modern">Continue</Button>
	</Card.Footer>
</Card.Root>
```

## AI Agents (MCP Server & Skill)

The package ships a zero-dependency **8-tool stdio MCP server** (`fractalsvelte-shadcn-mcp`) and an **Agent Skill** (`skills/fractalsvelte-shadcn/SKILL.md`) so AI agents can inspect all 62 components, search Fractalstyler classes, generate layout recipes, scaffold new Svelte 5 components, and lint generated snippets:

- **UI form fields** (apps asking for Command / Args): Transport `stdio`, Name `fractalsvelte-shadcn`, Command `npx`, Args `-y`, `-p`, `@fractaldesign/fractalsvelte-shadcn`, `fractalsvelte-shadcn-mcp`
- **Claude Code CLI**: `claude mcp add fractalsvelte-shadcn -- npx -y -p @fractaldesign/fractalsvelte-shadcn fractalsvelte-shadcn-mcp`
- **JSON (`mcpServers` — Antigravity, Claude Desktop, Cursor, Windsurf)**:

```json
{
  "mcpServers": {
    "fractalsvelte-shadcn": {
      "command": "npx",
      "args": ["-y", "-p", "@fractaldesign/fractalsvelte-shadcn", "fractalsvelte-shadcn-mcp"]
    }
  }
}
```

See [docs/content/mcp.md](docs/content/mcp.md) for VS Code (`.vscode/mcp.json`), Zed (`context_servers`), and local clone configs.

## What Makes `fractalsvelte-shadcn` Different

1. **Zero Tailwind dependency**: No `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-variants`, `tailwind-merge`, `@apply`, `@theme`, or `@custom-variant`. All utility and preset styles ship as pure standard CSS.
2. **Retained look, UI, and behaviors**: Preserves Bits UI headless accessibility, light/dark mode (`.dark`), and shadcn theme tokens.
3. **Unified `variant`, `size`, and `shape` props**: Core UI primitives support shared visual axes from `@fractaldesign/fractalsvelte-shadcn/tokens` (`FractalVariant`, `ControlShape`, `ContainerShape`, `ExtendedSize`, `iconOnly`) while remaining 100% backward-compatible with shadcn-svelte prop names (`default`, `destructive`, `xs`/`sm`/`lg`/`icon-*`).
4. **Fractalstyler integration**: Core Fractalstyler CSS layers (`gaps-pads-margins`, `shapes-sizes`, `containers`, `border-elevation-focus`, `motion-animation`, `component-props`, `types`) plus a shadcn token bridge are included in `@fractaldesign/fractalsvelte-shadcn/styles`.

## Local Development

```bash
pnpm install
pnpm -F docs dev:svelte     # Start the docs site at http://localhost:5173
pnpm -F docs build:svelte   # Production build
pnpm check:contracts        # Verify zero Tailwind & cascade contracts
pnpm size                   # Check CSS/runtime byte budgets
```

**Publish command:**
```bash
pnpm -F @fractaldesign/fractalsvelte-shadcn publish --access public
```

## Documentation & Guides

- **User Docs (`docs/content/`)**:
  - [docs/content/props.md](docs/content/props.md) — Unified `variant`, `size`, `shape`, and `iconOnly` props
  - [docs/content/fractalstyler.md](docs/content/fractalstyler.md) — Pure CSS architecture, cascade order, Fractalstyler grammar, and token bridge
  - [docs/content/composing-layouts.md](docs/content/composing-layouts.md) — Composing pages, settings views, modals, and dashboards
  - [docs/content/custom-components.md](docs/content/custom-components.md) — Authoring new Svelte 5 components with unified props
  - [docs/content/mcp.md](docs/content/mcp.md) & [docs/content/skills.md](docs/content/skills.md) — 8-tool stdio MCP server (`fractalsvelte-shadcn-mcp`) and Agent Skill
- **Repository & Architecture Guides**:
  - [DESIGN.md](DESIGN.md) — Styling architecture, cascade layer order, token bridge, and shared prop axes
  - [AGENTS.md](AGENTS.md) — Rules and conventions for AI agents working in this repository
  - [DECISIONS.md](DECISIONS.md) — Settled architectural decisions
  - [PITFALLS.md](PITFALLS.md) — CSS, Svelte 5, and build gotchas
  - [docs/README.md](docs/README.md) — Docs workspace notes
  - [CONTRIBUTING.md](CONTRIBUTING.md) — Contribution guidelines

## License & Attribution

Published under the [MIT License](LICENSE.md).

`fractalsvelte-shadcn` builds upon the open-source work of [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (Hunter Johnston, CokaKoala, and contributors) and [shadcn/ui](https://ui.shadcn.com) (shadcn), adapted with [Fractalstyler](https://github.com/fractalmandala/fractalstyler) and `@fractaldesign/fractalsvelte-ui` by Amritanshu Pandey / Fractalmandala.
