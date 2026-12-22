<script lang="ts">
	import PMInstall from "./pm-install.svelte";

	let { name: _name }: { name: string } = $props();
</script>

<PMInstall command="@fractaldesign/fractalsvelte-shadcn" />
