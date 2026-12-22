---
title: Button
description: Displays a button or a component that looks like a button.
component: true
links:
  source: https://github.com/fractalmandala/fractalsvelte-shadcn/tree/main/docs/src/lib/registry/ui/button
  api: https://bits-ui.com/docs/components/button#api-reference
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import ComponentSource from "$lib/components/component-source.svelte";
	import PMAddComp from "$lib/components/pm-add-comp.svelte";
	import PMInstall from "$lib/components/pm-install.svelte";
	import Steps from "$lib/components/steps.svelte";
	import InstallTabs from "$lib/components/install-tabs.svelte";
	import Step from "$lib/components/step.svelte";

	let { viewerData, links } = $props();
</script>

<ComponentPreview name="button-demo">

<div></div>

</ComponentPreview>

## Installation

<InstallTabs>
{#snippet cli()}
<PMAddComp name="button" />
{/snippet}
{#snippet manual()}
<Steps>

<Step>

Copy and paste the following code into your project.

</Step>
{#if viewerData}
	<ComponentSource item={viewerData} data-llm-ignore/>
{/if}

</Steps>
{/snippet}
</InstallTabs>

## Usage

```svelte
<script lang="ts">
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Button variant="outline">Button</Button>
```

## Cursor

`fractalsvelte-shadcn` uses `cursor: default` on buttons by default.

If you want `cursor: pointer` behavior, add the following rule to your CSS file:

```css showLineNumbers title="app.css"
@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}
```

## Unified Fractalstyler Props (`variant`, `size`, `shape`, `iconOnly`)

`Button` supports the shared `fractalsvelte-shadcn` prop axes from `$lib/tokens.js` alongside all existing shadcn variants and sizes:

- **`variant`**: `default` | `primary` | `secondary` | `themed` | `soft` | `outline` | `ghost` | `destructive` | `link` | `info` | `success` | `warning` | `danger` | `neutral`
- **`size`**: `default` | `xs` | `sm` | `lg` | `icon` | `icon-xs` | `icon-sm` | `icon-lg` | `md` | `bs` | `xl` | `2xl` | `3xl` | `h-xs`..`h-3xl`
- **`shape`**: `rect` | `mincurved` | `modern` | `curved` | `round`
- **`iconOnly`**: `boolean` — applies square `1 / 1` aspect ratio and zero inline padding.

## Size

Use the `size` prop to change the size of the button.

<ComponentPreview name="button-size">

<div></div>

</ComponentPreview>

## Default

<ComponentPreview name="button-default">

<div></div>

</ComponentPreview>

## Outline

<ComponentPreview name="button-outline">

<div></div>

</ComponentPreview>

## Secondary

<ComponentPreview name="button-secondary">

<div></div>

</ComponentPreview>

## Ghost

<ComponentPreview name="button-ghost">

<div></div>

</ComponentPreview>

## Destructive

<ComponentPreview name="button-destructive">

<div></div>

</ComponentPreview>

## Link

<ComponentPreview name="button-link">

<div></div>

</ComponentPreview>

## Icon

<ComponentPreview name="button-icon">

<div></div>

</ComponentPreview>

## With Icon

Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the icon for the correct spacing.

<ComponentPreview name="button-with-icon">

<div></div>

</ComponentPreview>

## Rounded

Use the `rounded-full` class to make the button rounded.

<ComponentPreview name="button-rounded">

<div></div>

</ComponentPreview>

## Spinner

Render a `<Spinner />` component inside the button to show a loading state. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the spinner for the correct spacing.

<ComponentPreview name="button-loading">

<div></div>

</ComponentPreview>

## Button Group

To create a button group, use the `ButtonGroup` component. See the [Button Group](/docs/components/button-group) documentation for more details.

<ComponentPreview name="button-group-demo">

<div></div>

</ComponentPreview>

## As Link

Pass an `href` prop to `<Button />` to render it as an `<a>` element that looks like a button. You can also use the `buttonVariants` helper to make any other element look like a button.

<ComponentPreview name="button-as-link">

<div></div>

</ComponentPreview>
