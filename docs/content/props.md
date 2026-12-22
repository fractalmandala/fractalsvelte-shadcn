---
title: Unified Props
description: Using shared variant, size, shape, and iconOnly props across @fractaldesign/fractalsvelte-shadcn components.
---

<script>
	import Callout from "$lib/components/callout.svelte";
</script>

`@fractaldesign/fractalsvelte-shadcn` ports the unified `variant`, `size`, and `shape` prop language from `@fractaldesign/fractalsvelte-ui` onto shadcn's accessible Bits UI primitives — while keeping 100% backward compatibility with every existing `shadcn-svelte` prop value.

## Shared Prop Axes

| Axis | Values | DOM Attribute |
|---|---|---|
| `variant` | Native: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`<br />Extended: `primary`, `themed`, `soft`, `info`, `success`, `warning`, `danger`, `neutral` | `data-fs-variant` (for extended values) |
| `size` | Native: `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`<br />Extended: `md`, `bs`, `xl`, `2xl`, `3xl`, `h-xs` … `h-3xl` | `data-fs-size` (for extended values) |
| `shape` | `ControlShape`: `rect \| mincurved \| modern \| curved \| round`<br />`ContainerShape`: `rect \| mincurved \| modern \| curved` | `data-shape` |
| `iconOnly` | `boolean` (on `Button`) | `data-icon-only="true"` |

<Callout class="mt-4">

When `shape`, `size`, or `variant` uses a native shadcn value (or `shape` is omitted), components emit no extra `data-*` overrides and preserve their exact default preset appearance.

</Callout>

## Usage Examples

```svelte
<script lang="ts">
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
	import { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
</script>

<Card.Root shape="curved">
	<Card.Header>
		<Card.Title>Deployment Status</Card.Title>
		<Card.Description>All regions are healthy.</Card.Description>
	</Card.Header>
	<Card.Content class="box gap-bs">
		<div class="row ycenter gap-sm">
			<Badge variant="success" shape="round">Operational</Badge>
			<Badge variant="info" shape="modern">v0.0.1</Badge>
		</div>
		<Input size="h-lg" shape="modern" placeholder="Filter regions..." />
	</Card.Content>
	<Card.Footer class="row xright gap-sm">
		<Button variant="soft" shape="modern">Logs</Button>
		<Button variant="themed" size="lg" shape="modern">Deploy</Button>
	</Card.Footer>
</Card.Root>
```

## ControlShape vs. ContainerShape

Single-line interactive controls (`Button`, `Badge`, `Toggle`, `Input`, `Select.Trigger`, `NativeSelect`, `Avatar`, `Switch`, `Checkbox`, `Kbd`, `Tabs.List`) accept `ControlShape`, which includes `round` (`9999px` pill corners).

Multi-line containers (`Card`, `Textarea`, `Dialog.Content`, `Popover.Content`, `Alert`) accept `ContainerShape`, which excludes `round` so multi-line content never clips at circular corners.

## Component Support Matrix

- **Variant + Size + Shape**: `Button` (+ `iconOnly`), `Badge`, `Toggle`
- **Variant + Shape**: `Alert`, `Tabs.List`
- **Size + Shape**: `Input`, `Select.Trigger`, `NativeSelect`, `Avatar`, `Switch`, `Checkbox`, `Kbd`
- **Shape (Container)**: `Card` (+ `size`), `Textarea`, `Dialog.Content`, `Popover.Content`

## Importing Types & Helpers

All shared prop types and resolvers are exported from `@fractaldesign/fractalsvelte-shadcn/tokens`:

```ts
import type {
	FractalVariant,
	ControlShape,
	ContainerShape,
	FractalSize,
	ExtendedSize,
	Tone,
} from "@fractaldesign/fractalsvelte-shadcn/tokens";
```
