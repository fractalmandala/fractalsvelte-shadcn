---
title: Custom Components
description: How to build new Svelte 5 components or extend existing ones using @fractaldesign/fractalsvelte-shadcn conventions.
---

When your app needs a component not in the 62 shipped families (for example a stepper, filter bar, or status pill), build it with the exact same Svelte 5 runes, pure-CSS `tv()` / `cn()` helpers, and `@fractaldesign/fractalsvelte-shadcn/tokens` prop resolvers.

## Building a Custom Control

```svelte
<!-- @component StatusPill action control supporting unified variant, size, and shape props. -->
<script lang="ts" module>
	import { tv, type VariantProps } from "@fractaldesign/fractalsvelte-shadcn/variants";
	import {
		type ControlShape,
		type ExtendedSize,
		type FractalVariant,
		normalizeShadcnVariant,
		resolveFractalSize,
		resolveFractalVariant,
	} from "@fractaldesign/fractalsvelte-shadcn/tokens";
	import { cn, type WithElementRef } from "@fractaldesign/fractalsvelte-shadcn/utils";
	import type { HTMLButtonAttributes } from "svelte/elements";

	export const pillVariants = tv({
		base: "row ycenter gap-sm border outline-none select-none",
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground",
				outline: "bg-transparent border",
			},
			size: {
				default: "h-lg px-md text-sm",
				sm: "h-bs px-sm text-xs",
			},
		},
		defaultVariants: { variant: "default", size: "default" },
	});

	export type PillVariant = VariantProps<typeof pillVariants>["variant"] | FractalVariant;
	export type PillSize = VariantProps<typeof pillVariants>["size"] | ExtendedSize;
	export type PillProps = WithElementRef<HTMLButtonAttributes> & {
		variant?: PillVariant;
		size?: PillSize;
		shape?: ControlShape;
	};
</script>

<script lang="ts">
	let {
		ref = $bindable(null),
		variant = "default",
		size = "default",
		shape = "round",
		class: className,
		children,
		...restProps
	}: PillProps = $props();

	const fsVariant = $derived(resolveFractalVariant(variant));
	const fsSize = $derived(resolveFractalSize(size));
	const nativeVariant = $derived(
		normalizeShadcnVariant<"default" | "outline">(variant, "default")
	);
	const nativeSize = $derived((fsSize ? "default" : size) as "default" | "sm");
</script>

<button
	bind:this={ref}
	data-slot="status-pill"
	data-shape={shape}
	data-fs-variant={fsVariant}
	data-fs-size={fsSize}
	class={cn(pillVariants({ variant: nativeVariant, size: nativeSize }), className)}
	{...restProps}
>
	{@render children?.()}
</button>
```

## Generating Components via MCP

If you have the `@fractaldesign/fractalsvelte-shadcn` MCP server configured, call `scaffold_component` (`kind`: `"control"` | `"container"` | `"multipart"`) to generate a compliant `.svelte` file and `index.ts` barrel automatically, then run `lint_snippet` to verify it.

## Component Checklist

1. Start every `.svelte` file with `<!-- @component ... -->`.
2. Use Svelte 5 runes (`$props()`, `$bindable(null)`, `$derived()`).
3. Emit `data-slot`, `data-shape`, `data-fs-variant`, and `data-fs-size`.
4. Use `ControlShape` on single-line controls and `ContainerShape` on multi-line containers.
5. Style with Fractalstyler classes and CSS variables — never raw hex literals, inline `style=`, or Tailwind directives.
