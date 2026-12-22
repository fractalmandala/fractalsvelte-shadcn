<!-- @component Pressable two-state toggle button supporting unified `variant`, `size`, and `shape` props. -->
<script lang="ts" module>
	import { type VariantProps, tv } from "../../variants.js";
	import {
		type ControlShape,
		type ExtendedSize,
		type FractalVariant,
		normalizeShadcnVariant,
		resolveFractalSize,
		resolveFractalVariant,
	} from "../../tokens.js";

	export const toggleVariants = tv({
		base: "hover:text-foreground aria-pressed:bg-muted focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive data-[state=on]:bg-muted gap-1 rounded-lg text-sm font-medium transition-all [&_svg:not([class*='size-'])]:size-4 group/toggle inline-flex items-center justify-center whitespace-nowrap outline-none hover:bg-muted focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default: "bg-transparent",
				outline: "border-input hover:bg-muted border bg-transparent",
			},
			size: {
				default: "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
				sm: "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
				lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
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
	import { cn } from "../../utils.js";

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
