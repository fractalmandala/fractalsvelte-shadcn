<!-- @component Floating popover surface supporting `ContainerShape` (`shape`) and alignment props. -->
<script lang="ts">
	import { Popover as PopoverPrimitive } from "bits-ui";
	import type { ContainerShape } from "$lib/tokens.js";
	import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";
	import PopoverPortal from "./popover-portal.svelte";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		class: className,
		sideOffset = 4,
		align = "center",
		shape = undefined,
		portalProps,
		...restProps
	}: PopoverPrimitive.ContentProps & {
		shape?: ContainerShape;
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof PopoverPortal>>;
	} = $props();
</script>

<PopoverPortal {...portalProps}>
	<PopoverPrimitive.Content
		bind:ref
		data-slot="popover-content"
		data-shape={shape}
		{sideOffset}
		{align}
		class={cn(
			"cn-popover-content cn-popover-content-logical z-50 w-72 origin-(--bits-popover-content-transform-origin) outline-hidden",
			className
		)}
		{...restProps}
	/>
</PopoverPortal>
