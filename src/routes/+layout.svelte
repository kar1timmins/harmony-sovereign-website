<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import { initAgenticSearch } from '$lib/agentic/webmcp';

	let { children }: { children: Snippet } = $props();

	onMount(() => {
		initAgenticSearch();
	});
</script>

{@render children()}
