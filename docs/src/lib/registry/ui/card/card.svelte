<!-- @component Surface card container supporting `size` and `ContainerShape` (`shape`) props. -->
<script lang="ts">
	import type { ContainerShape } from "$lib/tokens.js";
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		size = "default",
		shape = undefined,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		size?: "default" | "sm";
		shape?: ContainerShape;
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="card"
	data-size={size}
	data-shape={shape}
	class={cn("cn-card group/card flex flex-col", className)}
	{...restProps}
>
	{@render children?.()}
</div>
