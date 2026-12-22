---
title: MCP Server
description: Connect AI agents to @fractaldesign/fractalsvelte-shadcn components, unified props, Fractalstyler registry, and component scaffolding over stdio MCP.
---

`@fractaldesign/fractalsvelte-shadcn` ships a zero-dependency stdio MCP server (`fractalsvelte-shadcn-mcp`) so AI agents can inspect all 62 components, look up Fractalstyler classes, generate layouts, scaffold new components, and lint Svelte/CSS snippets.

## Setup

Pick the format your editor or agent client uses:

### 1. UI Form Fields (Clients that ask for Command, Args, etc.)

| Field | Value (from npm) | Value (local clone) |
|---|---|---|
| **Transport / Type** | `stdio` *(local process — no remote URL)* | `stdio` |
| **Name** | `fractalsvelte-shadcn` | `fractalsvelte-shadcn` |
| **Command** | `npx` | `node` |
| **Args** | `-y`, `-p`, `@fractaldesign/fractalsvelte-shadcn`, `fractalsvelte-shadcn-mcp` | `/path/to/fractalsvelte-shadcn/packages/ui/mcp/server.mjs` |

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

| Tool | Purpose |
|---|---|
| `list_components` | Filter all 62 components by `query`, `hasVariant`, `hasSize`, or `hasShape`. |
| `get_component` | Get exact Svelte 5 import style (`namespace` vs `named`), exports, unified props, and usage snippet. |
| `get_props_and_tokens` | Inspect `variant`, `size`, `shape`, `tone`, CSS `@layer` cascade order, and `bridge.css` tokens. |
| `search_fractalstyler` | Search the 673-entry Fractalstyler registry by class, CSS property, description, file, cascade layer, or `loadedOnly`. |
| `get_setup_guide` | Get npm install, `@fractaldesign/fractalsvelte-shadcn/styles` import, and dark mode setup. |
| `get_layout_recipes` | Get canonical Svelte 5 + Fractalstyler layout recipes (`app-shell`, `settings`, `dashboard`, `modal-form`, `card-grid`, `chat`). |
| `scaffold_component` | Generate compliant Svelte 5 `.svelte` file(s) and `index.ts` barrel (`control`, `container`, or `multipart`) wired to unified props. |
| `lint_snippet` | Statically validate Svelte/CSS snippets for Tailwind leftovers, legacy imports, raw hex colors, inline `style=`, hand-rolled ARIA roles, or invalid `shape="round"` on containers. |

## Resources

- `fractalsvelte-shadcn://catalog` — Complete JSON catalog of all 62 components, prop axes, and bridge variables.
- `fractalsvelte-shadcn://fractalstyler-registry` — Annotated Fractalstyler CSS class registry.
