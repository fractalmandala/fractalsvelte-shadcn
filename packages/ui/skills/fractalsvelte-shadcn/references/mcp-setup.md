# MCP Server Setup — @fractaldesign/fractalsvelte-shadcn

The package ships a zero-dependency stdio MCP server (`fractalsvelte-shadcn-mcp` / `packages/ui/mcp/server.mjs`).

## Client Configuration

### 1. UI Form Fields (Clients that ask for Command, Args, etc.)

| Field | Value (from npm) | Value (local clone) |
|---|---|---|
| **Transport / Type** | `stdio` *(local process — no remote URL)* | `stdio` |
| **Name** | `fractalsvelte-shadcn` | `fractalsvelte-shadcn` |
| **Command** | `npx` | `node` |
| **Args** | `-y`, `-p`, `@fractaldesign/fractalsvelte-shadcn`, `fractalsvelte-shadcn-mcp` | `/Users/amrit/fractaldesign/packages/fractalsvelte-shadcn/packages/ui/mcp/server.mjs` |

### 2. CLI One-Liner (Claude Code)

```bash
claude mcp add fractalsvelte-shadcn -- npx -y -p @fractaldesign/fractalsvelte-shadcn fractalsvelte-shadcn-mcp
```

### 3. JSON (`mcpServers` — Antigravity, Claude Desktop, Claude Code `.mcp.json`, Cursor, Windsurf)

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

### 4. JSON (`servers` — VS Code `.vscode/mcp.json`)

```json
{
  "servers": {
    "fractalsvelte-shadcn": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "-p", "@fractaldesign/fractalsvelte-shadcn", "fractalsvelte-shadcn-mcp"]
    }
  }
}
```

### 5. JSON (`context_servers` — Zed `settings.json`)

```json
{
  "context_servers": {
    "fractalsvelte-shadcn": {
      "command": {
        "path": "npx",
        "args": ["-y", "-p", "@fractaldesign/fractalsvelte-shadcn", "fractalsvelte-shadcn-mcp"]
      }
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
