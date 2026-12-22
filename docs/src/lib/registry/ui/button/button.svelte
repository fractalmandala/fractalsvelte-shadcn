<!-- @component Action button or link supporting unified `variant`, `size`, `shape`, and `iconOnly` props. -->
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
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";

	export const buttonVariants = tv({
		base: "cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default: "cn-button-variant-default",
				outline: "cn-button-variant-outline",
				secondary: "cn-button-variant-secondary",
				ghost: "cn-button-variant-ghost",
				destructive: "cn-button-variant-destructive",
				link: "cn-button-variant-link",
			},
			size: {
				default: "cn-button-size-default",
				xs: "cn-button-size-xs",
				sm: "cn-button-size-sm",
				lg: "cn-button-size-lg",
				icon: "cn-button-size-icon",
				"icon-xs": "cn-button-size-icon-xs",
				"icon-sm": "cn-button-size-icon-sm",
				"icon-lg": "cn-button-size-icon-lg",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>["variant"] | FractalVariant;
	export type ButtonSize = VariantProps<typeof buttonVariants>["size"] | ExtendedSize;

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
			shape?: ControlShape;
			iconOnly?: boolean;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = "default",
		size = "default",
		shape = undefined,
		iconOnly = false,
		ref = $bindable(null),
		href = undefined,
		type = "button",
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();

	const fsVariant = $derived(resolveFractalVariant(variant));
	const fsSize = $derived(resolveFractalSize(size));
	const nativeVariant = $derived(
		normalizeShadcnVariant<NonNullable<VariantProps<typeof buttonVariants>["variant"]>>(
			variant,
			"default"
		)
	);
	const nativeSize = $derived(
		(fsSize ? "default" : size) as NonNullable<VariantProps<typeof buttonVariants>["size"]>
	);
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		data-shape={shape}
		data-fs-variant={fsVariant}
		data-fs-size={fsSize}
		data-icon-only={iconOnly || undefined}
		class={cn(buttonVariants({ variant: nativeVariant, size: nativeSize }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? "link" : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		data-shape={shape}
		data-fs-variant={fsVariant}
		data-fs-size={fsSize}
		data-icon-only={iconOnly || undefined}
		class={cn(buttonVariants({ variant: nativeVariant, size: nativeSize }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
