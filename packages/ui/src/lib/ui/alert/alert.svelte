<!-- @component Callout banner (`role="alert"`) supporting unified `variant` and `shape` props. -->
<script lang="ts" module>
	import { type VariantProps, tv } from "../../variants.js";
	import {
		type ContainerShape,
		type FractalVariant,
		normalizeShadcnVariant,
		resolveFractalVariant,
	} from "../../tokens.js";

	export const alertVariants = tv({
		base: "grid gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4 group/alert relative w-full",
		variants: {
			variant: {
				default: "bg-card text-card-foreground",
				destructive: "text-destructive bg-card *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	});

	export type AlertVariant = VariantProps<typeof alertVariants>["variant"] | FractalVariant;
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "../../utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		variant = "default",
		shape = undefined,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: AlertVariant;
		shape?: ContainerShape;
	} = $props();

	const fsVariant = $derived(resolveFractalVariant(variant));
	const nativeVariant = $derived(
		normalizeShadcnVariant<NonNullable<VariantProps<typeof alertVariants>["variant"]>>(
			variant,
			"default"
		)
	);
</script>

<div
	bind:this={ref}
	data-slot="alert"
	data-shape={shape}
	data-fs-variant={fsVariant}
	role="alert"
	class={cn(alertVariants({ variant: nativeVariant }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
