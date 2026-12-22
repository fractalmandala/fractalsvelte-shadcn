<!-- @component Pressable two-state toggle button supporting unified `variant`, `size`, and `shape` props. -->
<script lang="ts" module>
	import { type VariantProps, tv } from "$lib/variants.js";
	import {
		type ControlShape,
		type ExtendedSize,
		type FractalVariant,
		normalizeShadcnVariant,
		resolveFractalSize,
		resolveFractalVariant,
	} from "$lib/tokens.js";

	export const toggleVariants = tv({
		base: "cn-toggle group/toggle inline-flex items-center justify-center whitespace-nowrap outline-none hover:bg-muted focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default: "cn-toggle-variant-default",
				outline: "cn-toggle-variant-outline",
			},
			size: {
				default: "cn-toggle-size-default",
				sm: "cn-toggle-size-sm",
				lg: "cn-toggle-size-lg",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	});

	export type ToggleVariant = VariantProps<typeof toggleVariants>["variant"] | FractalVariant;
	export type ToggleSize = VariantProps<typeof toggleVariants>["size"] | ExtendedSize;
	export type ToggleVariants = {
		variant?: ToggleVariant;
		size?: ToggleSize;
		shape?: ControlShape;
	};
</script>

<script lang="ts">
	import { Toggle as TogglePrimitive } from "bits-ui";
	import { cn } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		pressed = $bindable(false),
		class: className,
		size = "default",
		variant = "default",
		shape = undefined,
		...restProps
	}: TogglePrimitive.RootProps & {
		variant?: ToggleVariant;
		size?: ToggleSize;
		shape?: ControlShape;
	} = $props();

	const fsVariant = $derived(resolveFractalVariant(variant));
	const fsSize = $derived(resolveFractalSize(size));
	const nativeVariant = $derived(
		normalizeShadcnVariant<NonNullable<VariantProps<typeof toggleVariants>["variant"]>>(
			variant,
			"default"
		)
	);
	const nativeSize = $derived(
		(fsSize ? "default" : size) as NonNullable<VariantProps<typeof toggleVariants>["size"]>
	);
</script>

<TogglePrimitive.Root
	bind:ref
	bind:pressed
	data-slot="toggle"
	data-shape={shape}
	data-fs-variant={fsVariant}
	data-fs-size={fsSize}
	class={cn(toggleVariants({ variant: nativeVariant, size: nativeSize }), className)}
	{...restProps}
/>
