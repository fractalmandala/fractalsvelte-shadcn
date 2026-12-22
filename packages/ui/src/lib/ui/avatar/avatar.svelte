<!-- @component User avatar root supporting unified `size` and `shape` props. -->
<script lang="ts">
	import { Avatar as AvatarPrimitive } from "bits-ui";
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "../../tokens.js";
	import { cn } from "../../utils.js";

	let {
		ref = $bindable(null),
		loadingStatus = $bindable("loading"),
		size = "default",
		shape = undefined,
		class: className,
		...restProps
	}: AvatarPrimitive.RootProps & {
		size?: "default" | "sm" | "lg" | ExtendedSize;
		shape?: ControlShape;
	} = $props();

	const fsSize = $derived(resolveFractalSize(size));
</script>

<AvatarPrimitive.Root
	bind:ref
	bind:loadingStatus
	data-slot="avatar"
	data-size={fsSize ? "default" : size}
	data-fs-size={fsSize}
	data-shape={shape}
	class={cn(
		"size-8 rounded-full after:rounded-full data-[size=lg]:size-10 data-[size=sm]:size-6 group/avatar relative flex shrink-0 select-none after:absolute after:inset-0 after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten",
		className
	)}
	{...restProps}
/>
