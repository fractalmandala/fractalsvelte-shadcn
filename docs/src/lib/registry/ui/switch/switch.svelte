<!-- @component Accessible toggle switch supporting unified `size` and `shape` props. -->
<script lang="ts">
	import { Switch as SwitchPrimitive } from "bits-ui";
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "$lib/tokens.js";
	import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		checked = $bindable(false),
		size = "default",
		shape = undefined,
		...restProps
	}: WithoutChildrenOrChild<SwitchPrimitive.RootProps> & {
		size?: "sm" | "default" | ExtendedSize;
		shape?: ControlShape;
	} = $props();

	const fsSize = $derived(resolveFractalSize(size));
</script>

<SwitchPrimitive.Root
	bind:ref
	bind:checked
	data-slot="switch"
	data-size={fsSize ? "default" : size}
	data-fs-size={fsSize}
	data-shape={shape}
	class={cn(
		"cn-switch peer group/switch relative inline-flex items-center transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
		className
	)}
	{...restProps}
>
	<SwitchPrimitive.Thumb
		data-slot="switch-thumb"
		class={cn(
			"cn-switch-thumb pointer-events-none block ring-0 transition-transform",
			// parity-ignore: keep rtl utilities until the CLI rewrites them
			"rtl:data-[state=checked]:translate-x-[calc(-100%)]"
		)}
	/>
</SwitchPrimitive.Root>
