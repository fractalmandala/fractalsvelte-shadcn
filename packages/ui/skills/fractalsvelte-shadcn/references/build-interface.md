# Build Interfaces with @fractaldesign/fractalsvelte-shadcn + Fractalstyler

Compose layouts and pages from the 62 shipped components and Fractalstyler's structural CSS layers.

## 1. Don't Hand-Roll What We Ship

| Need | Use | Import |
|---|---|---|
| Button / Icon button | `Button` (`iconOnly`, `variant`, `size`, `shape`) | `@fractaldesign/fractalsvelte-shadcn/button` |
| Status pill / Tag | `Badge` (`variant`, `size`, `shape`) | `@fractaldesign/fractalsvelte-shadcn/badge` |
| Surface panel | `Card.*` (`size`, `shape`: `ContainerShape`) | `@fractaldesign/fractalsvelte-shadcn/card` |
| Modal / Confirmation | `Dialog.*` / `AlertDialog.*` | `@fractaldesign/fractalsvelte-shadcn/dialog` |
| Form field + label + error | `Field.*`, `Input`, `Textarea`, `Select.*`, `Switch`, `Checkbox` | `@fractaldesign/fractalsvelte-shadcn/field` |
| Callout banner | `Alert.*` (`variant`: `info \| success \| warning \| danger \| destructive`) | `@fractaldesign/fractalsvelte-shadcn/alert` |
| Tabs / Navigation | `Tabs.*`, `Breadcrumb.*`, `Pagination.*`, `Sidebar.*` | `@fractaldesign/fractalsvelte-shadcn/tabs` |
| Menus / Popovers | `DropdownMenu.*`, `ContextMenu.*`, `Popover.*`, `Tooltip.*`, `Command.*` | `@fractaldesign/fractalsvelte-shadcn/dropdown-menu` |

Call `list_components` or `get_component` in the MCP server to inspect any of the 62 components.

## 2. Fractalstyler Layout & Spacing Grammar

Use `search_fractalstyler` to verify class names. Key classes loaded by `@fractaldesign/fractalsvelte-shadcn/styles`:

- **Containers**: `.box` (vertical flex column), `.row` (horizontal flex), `.grid` (CSS grid), `.min0` (prevent flex child overflow), `.wfull` / `.hfull`
- **Alignment** (only on `.box` / `.row` / `.grid`): `.xleft`, `.xcenter`, `.xright`, `.xbetween`, `.ytop`, `.ycenter`, `.center`
- **Gap ladder** (outer → inner):
  1. Page / major sections: `.gap-xl`
  2. Section groups / cards: `.gap-lg`
  3. Card body / form groups: `.gap-bs`
  4. Tight label + description pairs: `.gap-md` or `.gap-sm`
- **Padding & width**: `.pad-sm` … `.pad-xl`, `.px-*`, `.py-*`, `.clamp-md` / `.clamp-lg` / `.clamp-xl`, `.measure-sm` … `.measure-xl`
- **Surfaces & motion**: `.elevated`, `.paneled`, `.glass`, `.rim`, `.shad-sm` / `.shad-md` / `.shad-lg`, `.spring`, `.lift`, `.press`

## 3. Canonical Composition Recipes

Call `get_layout_recipes` in the MCP server for ready-to-paste Svelte 5 snippets (`app-shell`, `settings`, `dashboard`, `modal-form`, `card-grid`, `chat`).

```svelte
<script lang="ts">
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
</script>

<section class="box gap-xl clamp-xl pad-lg">
	<header class="row xbetween ycenter gap-md">
		<div class="box gap-sm min0">
			<h1>Project Settings</h1>
			<p class="text-muted-foreground">Manage workspace defaults.</p>
		</div>
		<Badge variant="success" shape="round">Active</Badge>
	</header>

	<Card.Root shape="curved">
		<Card.Header>
			<Card.Title>General</Card.Title>
			<Card.Description>Update your workspace configuration.</Card.Description>
		</Card.Header>
		<Card.Content class="box gap-bs">
			<!-- Form fields go here -->
		</Card.Content>
		<Card.Footer class="row xright gap-sm">
			<Button variant="ghost" shape="modern">Cancel</Button>
			<Button variant="themed" shape="modern">Save changes</Button>
		</Card.Footer>
	</Card.Root>
</section>
```
