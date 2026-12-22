<!-- @component Keyboard shortcut keycap (`<kbd>`) supporting unified `size` and `shape` props. -->
<script lang="ts">
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "$lib/tokens.js";
	import { cn, type WithElementRef } from "$lib/utils.js";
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
		"cn-kbd pointer-events-none inline-flex items-center justify-center select-none",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</kbd>
