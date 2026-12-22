# MCP Server Setup — @fractaldesign/fractalsvelte-shadcn

The package ships a zero-dependency stdio MCP server (`fractalsvelte-shadcn-mcp` / `packages/ui/mcp/server.mjs`).

## Client Configuration

### From npm (after `pnpm add @fractaldesign/fractalsvelte-shadcn` or via `npx`)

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

### From local monorepo

```json
{
  "mcpServers": {
    "fractalsvelte-shadcn": {
      "command": "node",
      "args": ["/Users/amrit/fractaldesign/packages/fractalsvelte-shadcn/packages/ui/mcp/server.mjs"]
    }
  }
}
```

## Available Tools (8)

1. `list_components` — Filter all 62 components by `query`, `hasVariant`, `hasSize`, `hasShape`.
2. `get_component` — Get exact import style, exports, unified prop flags, and Svelte 5 snippet.
3. `get_props_and_tokens` — Inspect `variant`, `size`, `shape`, `tone`, `cascade`, and `bridge` variables.
4. `search_fractalstyler` — Search Fractalstyler's registry (`query`, `file`, `cascade`, `loadedOnly`, `limit`).
5. `get_setup_guide` — Get npm install, `@fractaldesign/fractalsvelte-shadcn/styles` import, and dark mode setup.
6. `get_layout_recipes` — Get canonical Fractalstyler + `@fractaldesign/fractalsvelte-shadcn` layout recipes (`app-shell`, `settings`, `dashboard`, `modal-form`, `card-grid`, `chat`).
7. `scaffold_component` — Generate a compliant Svelte 5 component + `index.ts` barrel (`control`, `container`, or `multipart`) wired to unified `variant`/`size`/`shape` props.
8. `lint_snippet` — Statically check Svelte/CSS code for Tailwind leftovers, legacy imports, raw hex colors, inline `style=`, hand-rolled ARIA roles, invalid `shape="round"` on containers, or missing `<!-- @component -->` docblocks.
