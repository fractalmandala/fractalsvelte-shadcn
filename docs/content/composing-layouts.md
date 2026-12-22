---
title: Composing Layouts
description: Build pages, shells, settings views, modals, and dashboards with @fractaldesign/fractalsvelte-shadcn and Fractalstyler.
---

Compose full interfaces by combining `@fractaldesign/fractalsvelte-shadcn` components with Fractalstyler layout classes (`.box`, `.row`, `.grid`, `.gap-*`, `.pad-*`, `.clamp-*`).

## Settings Page (`Tabs` + `Card` + `Field`)

```svelte
<script lang="ts">
	import * as Tabs from "@fractaldesign/fractalsvelte-shadcn/tabs";
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
	import * as Field from "@fractaldesign/fractalsvelte-shadcn/field";
	import { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
	import { Switch } from "@fractaldesign/fractalsvelte-shadcn/switch";
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<section class="box gap-xl clamp-lg pad-lg">
	<header class="box gap-sm">
		<h1>Workspace Settings</h1>
		<p class="text-muted-foreground">Manage your team, billing, and notifications.</p>
	</header>

	<Tabs.Root value="general" class="box gap-lg">
		<Tabs.List shape="modern">
			<Tabs.Trigger value="general">General</Tabs.Trigger>
			<Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
		</Tabs.List>

		<Tabs.Content value="general">
			<Card.Root shape="curved">
				<Card.Header>
					<Card.Title>Profile</Card.Title>
					<Card.Description>Update your public workspace name.</Card.Description>
				</Card.Header>
				<Card.Content class="box gap-bs">
					<Field.Field>
						<Field.Label>Workspace Name</Field.Label>
						<Input shape="modern" placeholder="Fractalmandala" />
					</Field.Field>
				</Card.Content>
				<Card.Footer class="row xright gap-sm">
					<Button variant="ghost" shape="modern">Cancel</Button>
					<Button variant="themed" shape="modern">Save changes</Button>
				</Card.Footer>
			</Card.Root>
		</Tabs.Content>

		<Tabs.Content value="notifications">
			<Card.Root shape="curved">
				<Card.Content class="row xbetween ycenter pad-bs">
					<div class="box gap-sm min0">
						<strong>Release Alerts</strong>
						<span class="text-muted-foreground">Notify on package updates.</span>
					</div>
					<Switch shape="round" />
				</Card.Content>
			</Card.Root>
		</Tabs.Content>
	</Tabs.Root>
</section>
```

## Modal Form (`Dialog` + `Field` + `Textarea`)

```svelte
<script lang="ts">
	import * as Dialog from "@fractaldesign/fractalsvelte-shadcn/dialog";
	import * as Field from "@fractaldesign/fractalsvelte-shadcn/field";
	import { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
	import { Textarea } from "@fractaldesign/fractalsvelte-shadcn/textarea";
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button variant="themed" shape="modern" {...props}>New Issue</Button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content shape="curved" class="box gap-bs">
		<Dialog.Header>
			<Dialog.Title>Create Issue</Dialog.Title>
			<Dialog.Description>Describe what needs to be built.</Dialog.Description>
		</Dialog.Header>
		<Field.Field>
			<Field.Label>Title</Field.Label>
			<Input shape="modern" placeholder="Add keyboard shortcuts" />
		</Field.Field>
		<Field.Field>
			<Field.Label>Details</Field.Label>
			<Textarea shape="modern" placeholder="Steps or acceptance criteria..." />
		</Field.Field>
		<Dialog.Footer class="row xright gap-sm">
			<Button variant="themed" shape="modern">Submit</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
```

## Rules of Thumb

- **Don't hand-roll shipped ARIA roles**: Always use `Dialog`, `AlertDialog`, `DropdownMenu`, `Tabs`, `Select`, `Switch`, or `Alert` instead of raw `div`s with `role="..."`.
- **Give truncating text `.min0`**: Inside `.row` or `.box`, add `.min0` so long titles truncate instead of overflowing narrow viewports.
- **Keep `ContainerShape` on containers**: Pass `rect`, `mincurved`, `modern`, or `curved` (never `round`) to `Card.Root`, `Dialog.Content`, `Popover.Content`, `Textarea`, and `Alert.Root`.
