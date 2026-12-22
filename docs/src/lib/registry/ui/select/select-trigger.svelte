<!-- @component Select dropdown trigger supporting unified `size` and `shape` props. -->
<script lang="ts">
	import { Select as SelectPrimitive } from "bits-ui";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "$lib/tokens.js";
	import { cn, type WithoutChild } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		size = "default",
		shape = undefined,
		...restProps
	}: WithoutChild<SelectPrimitive.TriggerProps> & {
		size?: "sm" | "default" | ExtendedSize;
		shape?: ControlShape;
	} = $props();

	const fsSize = $derived(resolveFractalSize(size));
</script>

<SelectPrimitive.Trigger
	bind:ref
	data-slot="select-trigger"
	data-size={fsSize ? "default" : size}
	data-fs-size={fsSize}
	data-shape={shape}
	class={cn(
		"cn-select-trigger flex w-fit items-center justify-between whitespace-nowrap outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<IconPlaceholder
		lucide="ChevronDownIcon"
		tabler="IconSelector"
		hugeicons="UnfoldMoreIcon"
		phosphor="CaretDownIcon"
		remixicon="RiArrowDownSLine"
		class="cn-select-trigger-icon pointer-events-none"
	/>
</SelectPrimitive.Trigger>
