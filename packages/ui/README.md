# @fractaldesign/fractalsvelte-shadcn

Zero-Tailwind Svelte 5 component library (**62 component families**) built on **Bits UI**, **pure standard CSS**, bundled **Fractalstyler** layers, unified `variant`, `size`, `shape`, and `iconOnly` props, plus a built-in **Agent Skill + 8-tool stdio MCP server**.

- **npm**: https://www.npmjs.com/package/@fractaldesign/fractalsvelte-shadcn
- **GitHub**: https://github.com/fractalmandala/fractalsvelte-shadcn

## Install

```bash
pnpm add @fractaldesign/fractalsvelte-shadcn
# or
npm install @fractaldesign/fractalsvelte-shadcn
```

Import the pure CSS stylesheet once in your app entry (e.g. `src/routes/+layout.svelte` or `src/main.ts`). You do **not** need to install `tailwindcss` or `@fractaldesign/fractalstyler` separately — the precompiled utility CSS, 7 core Fractalstyler layers, and token bridge are all bundled inside `@fractaldesign/fractalsvelte-shadcn/styles`:

```ts
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

## Usage

Import any component from its subpath (`@fractaldesign/fractalsvelte-shadcn/<component>`) or from the root barrel, and customize `variant`, `size`, `shape`, `iconOnly`, or `class`:

```svelte
<script lang="ts">
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
</script>

<Card.Root shape="curved">
	<Card.Header>
		<Card.Title>Zero-Tailwind UI</Card.Title>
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

See [docs/content/mcp.md](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/mcp.md) for VS Code (`.vscode/mcp.json`) and Zed (`context_servers`) formats.

## Subpath Exports

- `@fractaldesign/fractalsvelte-shadcn/styles` — Pure CSS entrypoint (`utilities.css` + `fractalstyler` layers)
- `@fractaldesign/fractalsvelte-shadcn/tokens` — Shared `FractalVariant`, `ControlShape`, `ContainerShape`, `ExtendedSize`, and `Tone` types/helpers
- `@fractaldesign/fractalsvelte-shadcn/<component>` — Any of the 62 UI components (`button`, `badge`, `card`, `dialog`, `input`, `select`, etc.)

## License

MIT — see [LICENSE.md](LICENSE.md).
