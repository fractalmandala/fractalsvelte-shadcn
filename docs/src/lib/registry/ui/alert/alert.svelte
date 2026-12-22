<!-- @component Callout banner (`role="alert"`) supporting unified `variant` and `shape` props. -->
<script lang="ts" module>
	import { type VariantProps, tv } from "$lib/variants.js";
	import {
		type ContainerShape,
		type FractalVariant,
		normalizeShadcnVariant,
		resolveFractalVariant,
	} from "$lib/tokens.js";

	export const alertVariants = tv({
		base: "cn-alert group/alert relative w-full",
		variants: {
			variant: {
				default: "cn-alert-variant-default",
				destructive: "cn-alert-variant-destructive",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	});

	export type AlertVariant = VariantProps<typeof alertVariants>["variant"] | FractalVariant;
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils.js";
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
