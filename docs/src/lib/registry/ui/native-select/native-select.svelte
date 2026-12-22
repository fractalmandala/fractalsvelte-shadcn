<!-- @component Styled native `<select>` wrapper supporting unified `size` and `shape` props. -->
<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "$lib/tokens.js";
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLSelectAttributes } from "svelte/elements";

	type NativeSelectProps = Omit<WithElementRef<HTMLSelectAttributes, HTMLSelectElement>, "size"> & {
		size?: "sm" | "default" | ExtendedSize;
		shape?: ControlShape;
	};

	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		size = "default",
		shape = undefined,
		children,
		...restProps
	}: NativeSelectProps = $props();

	const fsSize = $derived(resolveFractalSize(size));
</script>

<div
	class={cn(
		"cn-native-select-wrapper group/native-select relative w-fit has-[select:disabled]:opacity-50",
		className
	)}
	data-slot="native-select-wrapper"
	data-size={fsSize ? "default" : size}
>
	<select
		bind:value
		bind:this={ref}
		data-slot="native-select"
		data-size={fsSize ? "default" : size}
		data-fs-size={fsSize}
		data-shape={shape}
		class="cn-native-select outline-none disabled:pointer-events-none disabled:cursor-not-allowed"
		{...restProps}
	>
		{@render children?.()}
	</select>
	<IconPlaceholder
		lucide="ChevronDownIcon"
		tabler="IconSelector"
		hugeicons="UnfoldMoreIcon"
		phosphor="CaretDownIcon"
		remixicon="RiArrowDownSLine"
		class="cn-native-select-icon pointer-events-none absolute select-none"
		aria-hidden
		data-slot="native-select-icon"
	/>
</div>
