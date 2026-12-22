<script lang="ts">
	import ArrowDownIcon from "@lucide/svelte/icons/arrow-down";
	import CheckIcon from "@lucide/svelte/icons/check";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import ChevronLeftIcon from "@lucide/svelte/icons/chevron-left";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import ChevronUpIcon from "@lucide/svelte/icons/chevron-up";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import CircleIcon from "@lucide/svelte/icons/circle";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import InfoIcon from "@lucide/svelte/icons/info";
	import Loader2Icon from "@lucide/svelte/icons/loader-2";
	import MinusIcon from "@lucide/svelte/icons/minus";
	import MoreHorizontalIcon from "@lucide/svelte/icons/more-horizontal";
	import OctagonXIcon from "@lucide/svelte/icons/octagon-x";
	import PanelLeftIcon from "@lucide/svelte/icons/panel-left";
	import SearchIcon from "@lucide/svelte/icons/search";
	import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";
	import XIcon from "@lucide/svelte/icons/x";
	import type { Component } from "svelte";

	const ICONS: Record<string, Component<Record<string, unknown>>> = {
		ArrowDownIcon,
		CheckIcon,
		ChevronDownIcon,
		ChevronLeftIcon,
		ChevronRightIcon,
		ChevronUpIcon,
		CircleCheckIcon,
		CircleIcon,
		CopyIcon,
		InfoIcon,
		Loader2Icon,
		MinusIcon,
		MoreHorizontalIcon,
		OctagonXIcon,
		PanelLeftIcon,
		SearchIcon,
		TriangleAlertIcon,
		XIcon,
	};

	let {
		lucide,
		tabler: _tabler,
		hugeicons: _hugeicons,
		phosphor: _phosphor,
		remixicon: _remixicon,
		...restProps
	}: {
		lucide?: string;
		tabler?: string;
		hugeicons?: string;
		phosphor?: string;
		remixicon?: string;
		[key: string]: unknown;
	} = $props();

	const IconComponent = $derived(lucide ? ICONS[lucide] : undefined);
</script>

{#if IconComponent}
	<IconComponent {...restProps} />
{/if}
