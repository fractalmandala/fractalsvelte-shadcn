<!-- @component Auto-sizing `<textarea>` container supporting the unified `shape` prop. -->
<script lang="ts">
	import type { ContainerShape } from "$lib/tokens.js";
	import { cn, type WithElementRef, type WithoutChildren } from "$lib/utils.js";
	import type { HTMLTextareaAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		value = $bindable(),
		shape = undefined,
		class: className,
		"data-slot": dataSlot = "textarea",
		...restProps
	}: WithoutChildren<WithElementRef<HTMLTextareaAttributes>> & {
		shape?: ContainerShape;
	} = $props();
</script>

<textarea
	bind:this={ref}
	data-slot={dataSlot}
	data-shape={shape}
	class={cn(
		"cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	bind:value
	{...restProps}></textarea>
