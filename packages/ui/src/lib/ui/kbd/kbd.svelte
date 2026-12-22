<!-- @component Keyboard shortcut keycap (`<kbd>`) supporting unified `size` and `shape` props. -->
<script lang="ts">
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "../../tokens.js";
	import { cn, type WithElementRef } from "../../utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		size = undefined,
		shape = undefined,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		size?: "default" | "sm" | "lg" | ExtendedSize;
		shape?: ControlShape;
	} = $props();

	const fsSize = $derived(resolveFractalSize(size));
</script>

<kbd
	bind:this={ref}
	data-slot="kbd"
	data-fs-size={fsSize}
	data-shape={shape}
	class={cn(
		"bg-muted text-muted-foreground in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 h-5 w-fit min-w-5 gap-1 rounded-sm px-1 font-sans text-xs font-medium [&_svg:not([class*='size-'])]:size-3 pointer-events-none inline-flex items-center justify-center select-none",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</kbd>
