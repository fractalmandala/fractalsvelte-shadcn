# Create or Extend a Component in fractalsvelte-shadcn

When a UI needs a component not in the 62 shipped families (or needs a custom wrapper), follow this exact blueprint—or call `scaffold_component` in the MCP server to generate the files automatically.

## 1. Component Contract Checklist

1. **Top-level docblock**: Start every `.svelte` component with `<!-- @component Concise description of what it does and its props. -->`.
2. **Svelte 5 runes only**: Use `$props()`, `$bindable(null)`, `$derived()`. Never use legacy `export let`.
3. **Zero-Tailwind helpers**:
   - In a consumer app: import `tv`/`VariantProps` from `@fractaldesign/fractalsvelte-shadcn/variants`, `cn`/`WithElementRef` from `@fractaldesign/fractalsvelte-shadcn/utils`, and `ControlShape`/`ContainerShape`/`FractalVariant`/`ExtendedSize`/`resolveFractalVariant`/`resolveFractalSize`/`normalizeShadcnVariant` from `@fractaldesign/fractalsvelte-shadcn/tokens`.
   - Inside the `fractalsvelte-shadcn` monorepo (`docs/src/lib/registry/ui/`): import from `$lib/variants.js`, `$lib/utils.js`, `$lib/tokens.js`.
4. **Unified prop attributes**:
   - `data-slot="<component-name>"` on the root element.
   - `data-shape={shape}` (`ControlShape` for single-line controls; `ContainerShape` for multi-line containers).
   - `data-fs-variant={fsVariant}` when `variant` is passed.
   - `data-fs-size={fsSize}` when `size` is passed.
   - `data-icon-only={iconOnly || undefined}` for icon-only button controls.
5. **Forward `...restProps` and `ref = $bindable(null)`** so consumers and Bits UI primitives can bind and attach ARIA attributes.
6. **Style with Fractalstyler classes + CSS variables** — never raw hex literals, inline `style="..."`, or Tailwind `@apply`.

## 2. Example Control Component

```svelte
<!-- @component Status pill action control supporting unified variant, size, and shape props. -->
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
		base: "row ycenter gap-sm border transition-all outline-none select-none",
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
		normalizeShadcnVariant<NonNullable<VariantProps<typeof pillVariants>["variant"]>>(
			variant,
			"default"
		)
	);
	const nativeSize = $derived(
		(fsSize ? "default" : size) as NonNullable<VariantProps<typeof pillVariants>["size"]>
	);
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

## 3. Registering Inside the Monorepo

If adding a permanent component to `@fractaldesign/fractalsvelte-shadcn`:
1. Place files in `docs/src/lib/registry/ui/<name>/` with an `index.ts` barrel.
2. Run `pnpm -F @fractaldesign/fractalsvelte-shadcn build` to sync, flatten, update `packages/ui/mcp/catalog.json`, and run `svelte-package` + `publint`.
3. Run `pnpm check:contracts && pnpm size`.
