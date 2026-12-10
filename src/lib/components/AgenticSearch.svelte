<script lang="ts">
	import { goto } from '$app/navigation';
	import { loadSearchIndex, searchHarmonyDocs } from '$lib/agentic/webmcp';
	import type { SearchResult } from '$lib/agentic/search';

	interface Props {
		compact?: boolean;
		onNavigate?: () => void;
	}

	let { compact = false, onNavigate }: Props = $props();

	let query = $state('');
	let results = $state<SearchResult[]>([]);
	let open = $state(false);
	let loading = $state(false);
	let activeIndex = $state(-1);
	let inputEl: HTMLInputElement | undefined = $state();
	let wrapperEl: HTMLElement | undefined = $state();

	async function handleInput() {
		const trimmed = query.trim();
		if (!trimmed) {
			results = [];
			activeIndex = -1;
			open = false;
			return;
		}
		loading = true;
		open = true;
		results = await searchHarmonyDocs(trimmed, 7);
		loading = false;
		activeIndex = results.length > 0 ? 0 : -1;
	}

	async function handleFocus() {
		await loadSearchIndex();
		if (query.trim().length > 0) {
			open = true;
		}
	}

	function closeResults() {
		open = false;
		activeIndex = -1;
	}

	async function navigateToResult(url: string) {
		closeResults();
		query = '';
		results = [];
		onNavigate?.();
		await goto(url);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			closeResults();
			inputEl?.blur();
			return;
		}
		if (!open || results.length === 0) return;

		if (event.key === 'ArrowDown') {
			event.preventDefault();
			activeIndex = (activeIndex + 1) % results.length;
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			activeIndex = (activeIndex - 1 + results.length) % results.length;
		} else if (event.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
			event.preventDefault();
			void navigateToResult(results[activeIndex].url);
		}
	}

	function handleGlobalKeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			inputEl?.focus();
		}
	}

	function handleDocumentClick(event: MouseEvent) {
		if (wrapperEl && !wrapperEl.contains(event.target as Node)) {
			closeResults();
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} onclick={handleDocumentClick} />

<search
	bind:this={wrapperEl}
	class="harmony-search"
	class:compact
	aria-label="Search Harmony documentation"
>
	<form
		class="search-form"
		onsubmit={(e) => {
			e.preventDefault();
			if (results[0]) void navigateToResult(results[0].url);
		}}
	>
		<label class="sr-only" for={compact ? 'harmony-search-compact' : 'harmony-search-input'}>
			Search Harmony documentation
		</label>
		<input
			bind:this={inputEl}
			id={compact ? 'harmony-search-compact' : 'harmony-search-input'}
			type="search"
			class="search-input"
			placeholder="Search docs… (⌘K)"
			autocomplete="off"
			spellcheck="false"
			role="combobox"
			aria-autocomplete="list"
			aria-expanded={open}
			aria-controls={compact ? 'search-results-compact' : 'search-results-main'}
			bind:value={query}
			oninput={handleInput}
			onfocus={handleFocus}
			onkeydown={handleKeydown}
		/>
	</form>

	{#if open}
		<div
			id={compact ? 'search-results-compact' : 'search-results-main'}
			class="search-popover"
			role="listbox"
			aria-label="Documentation search results"
		>
			{#if loading}
				<div class="search-status mono">Searching index…</div>
			{:else if results.length === 0}
				<div class="search-status">No matching pages for "{query}".</div>
			{:else}
				{#each results as item, i}
					<a
						href={item.url}
						role="option"
						aria-selected={i === activeIndex}
						class="search-result"
						class:active={i === activeIndex}
						onclick={(e) => {
							e.preventDefault();
							void navigateToResult(item.url);
						}}
					>
						<div class="result-top">
							<span class="result-title">{item.title}</span>
							<span class="result-cat mono">{item.category}</span>
						</div>
						<p class="result-summary">{item.summary}</p>
						<span class="result-url mono">{item.url}</span>
					</a>
				{/each}
			{/if}
		</div>
	{/if}
</search>

<style>
	.harmony-search {
		position: relative;
		width: 190px;
		flex-shrink: 0;
	}

	.harmony-search.compact {
		width: 100%;
	}

	.search-form {
		margin: 0;
	}

	.search-input {
		width: 100%;
		min-height: 40px;
		padding: 7px 10px;
		font-size: 0.84rem;
		color: var(--ink-primary);
		background-color: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		border-radius: 0;
		transition: border-color 120ms ease, background-color 120ms ease;
	}

	.harmony-search.compact .search-input {
		min-height: 44px;
	}

	.search-input::placeholder {
		color: var(--ink-subtle);
	}

	.search-input:focus {
		border-color: var(--ink-primary);
		background-color: #ffffff;
	}

	.search-popover {
		position: absolute;
		top: calc(100% + 6px);
		right: 0;
		width: min(440px, 92vw);
		max-height: 70vh;
		overflow-y: auto;
		background-color: var(--bg-surface);
		border: 1px solid var(--ink-primary);
		box-shadow: 0 12px 28px rgba(17, 19, 21, 0.14);
		z-index: 60;
	}

	.harmony-search.compact .search-popover {
		left: 0;
		right: 0;
		width: 100%;
	}

	.search-status {
		padding: 14px 16px;
		font-size: 0.85rem;
		color: var(--ink-muted);
	}

	.search-result {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 12px 14px;
		border-bottom: 1px solid var(--hairline);
		transition: background-color 100ms ease;
	}

	.search-result:last-child {
		border-bottom: 0;
	}

	.search-result:hover,
	.search-result.active {
		background-color: var(--bg-well);
	}

	.result-top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 10px;
	}

	.result-title {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 0.92rem;
		color: var(--ink-primary);
	}

	.result-cat {
		font-size: 0.7rem;
		text-transform: uppercase;
		color: var(--accent-mesh);
		flex-shrink: 0;
	}

	.result-summary {
		font-size: 0.82rem;
		color: var(--ink-muted);
		display: -webkit-box;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.result-url {
		font-size: 0.74rem;
		color: var(--ink-subtle);
	}
</style>

