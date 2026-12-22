<!-- @component Compact status badge or pill link supporting unified `variant`, `size`, and `shape` props. -->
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

	export const badgeVariants = tv({
		base: "h-5 gap-1 rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium transition-all has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:size-3! group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none",
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
				secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
				destructive: "bg-destructive/10 [a]:hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive dark:bg-destructive/20",
				outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
				ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
				link: "text-primary underline-offset-4 hover:underline",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	});

	export type BadgeVariant = VariantProps<typeof badgeVariants>["variant"] | FractalVariant;
	export type BadgeSize = "default" | "xs" | "sm" | "lg" | ExtendedSize;
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "../../utils.js";
	import type { HTMLAnchorAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		href,
		class: className,
		variant = "default",
		size = undefined,
		shape = undefined,
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes> & {
		variant?: BadgeVariant;
		size?: BadgeSize;
		shape?: ControlShape;
	} = $props();

	const fsVariant = $derived(resolveFractalVariant(variant));
	const fsSize = $derived(resolveFractalSize(size));
	const nativeVariant = $derived(
		normalizeShadcnVariant<NonNullable<VariantProps<typeof badgeVariants>["variant"]>>(
			variant,
			"default"
		)
	);
</script>

<svelte:element
	this={href ? "a" : "span"}
	bind:this={ref}
	data-slot="badge"
	data-shape={shape}
	data-fs-variant={fsVariant}
	data-fs-size={fsSize}
	{href}
	class={cn(badgeVariants({ variant: nativeVariant }), className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
