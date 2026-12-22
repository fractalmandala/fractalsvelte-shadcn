<!-- @component Accessible tri-state checkbox supporting unified `size` and `shape` props. -->
<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from "bits-ui";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import {
		type ControlShape,
		type ExtendedSize,
		resolveFractalSize,
	} from "$lib/tokens.js";
	import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		checked = $bindable(false),
		indeterminate = $bindable(false),
		size = undefined,
		shape = undefined,
		class: className,
		...restProps
	}: WithoutChildrenOrChild<CheckboxPrimitive.RootProps> & {
		size?: "default" | "sm" | "lg" | ExtendedSize;
		shape?: ControlShape;
	} = $props();

	const fsSize = $derived(resolveFractalSize(size));
</script>

<CheckboxPrimitive.Root
	bind:ref
	data-slot="checkbox"
	data-fs-size={fsSize}
	data-shape={shape}
	class={cn(
		"cn-checkbox peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	bind:checked
	bind:indeterminate
	{...restProps}
>
	{#snippet children({ checked, indeterminate })}
		<div
			data-slot="checkbox-indicator"
			class="cn-checkbox-indicator grid place-content-center text-current transition-none"
		>
			{#if indeterminate}
				<IconPlaceholder
					lucide="MinusIcon"
					tabler="IconMinus"
					hugeicons="MinusSignIcon"
					phosphor="MinusIcon"
					remixicon="RiSubtractLine"
				/>
			{:else if checked}
				<IconPlaceholder
					lucide="CheckIcon"
					tabler="IconCheck"
					hugeicons="Tick02Icon"
					phosphor="CheckIcon"
					remixicon="RiCheckLine"
				/>
			{/if}
		</div>
	{/snippet}
</CheckboxPrimitive.Root>
