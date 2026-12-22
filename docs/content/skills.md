---
title: Skills
description: Give your AI assistant deep knowledge of @fractaldesign/fractalsvelte-shadcn components, unified props, Fractalstyler, and MCP tools.
---

<script>
	import Steps from "$lib/components/steps.svelte";
</script>

The **`fractalsvelte-shadcn` Agent Skill** (`skills/fractalsvelte-shadcn/SKILL.md`, also shipped inside the `@fractaldesign/fractalsvelte-shadcn` npm package) teaches AI assistants how to compose interfaces, style with Fractalstyler, extend unified `variant`/`size`/`shape` props, and scaffold new components — with zero Tailwind.

## What's Included

The skill uses a 2-path workflow modeled after Vercel's `ui-sdk` skill:

1. **Path 1 — Build Interfaces (`references/build-interface.md`)**: Component decision matrix ("don't hand-roll shipped ARIA roles"), Fractalstyler container/gap/alignment grammar, and canonical Svelte 5 composition recipes.
2. **Path 2 — Create or Extend Components (`references/create-component.md`)**: Complete blueprint for Svelte 5 runes, `@fractaldesign/fractalsvelte-shadcn/{tokens,variants,utils}`, `data-slot`/`data-shape`/`data-fs-variant`/`data-fs-size`, and `<!-- @component -->` docblocks.
3. **Props & Token Reference (`references/props-and-tokens.md`)**: Full tables for `FractalVariant`, `ControlShape`, `ContainerShape`, `ExtendedSize`, `Tone`, and the `bridge.css` token map.
4. **MCP Setup (`references/mcp-setup.md`)**: Configuration for the 8-tool stdio MCP server (`fractalsvelte-shadcn-mcp`).

## Pairing with the MCP Server

For live lookup and validation, pair the skill with the [MCP Server](/docs/mcp) so your agent can call `get_component`, `search_fractalstyler`, `get_layout_recipes`, `scaffold_component`, and `lint_snippet` directly.
