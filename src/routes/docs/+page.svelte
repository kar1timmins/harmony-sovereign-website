<script lang="ts">
	import { DOC_PAGES } from '$lib/data/docsContent';
</script>

<svelte:head>
	<title>Developer Docs — AI Swarm</title>
</svelte:head>

<article class="docs-index">
	<header class="docs-header">
		<h1>Developer Documentation</h1>
		<p class="docs-lead">
			Ground-truth CLI reference, hardware sizing math, mutual-TLS QUIC security, MCP server
			configuration, and HTTP endpoints for AI Swarm.
		</p>
	</header>

	<div class="guide-list">
		{#each DOC_PAGES as doc}
			<a href="/docs/{doc.slug}" class="guide-row">
				<div>
					<h2>{doc.title}</h2>
					<p>{doc.summary}</p>
				</div>
				<span class="guide-arrow mono">Read →</span>
			</a>
		{/each}
	</div>
</article>

<style>
	.docs-header {
		padding-bottom: 24px;
		border-bottom: 1px solid var(--hairline);
		margin-bottom: 24px;
	}

	.docs-header h1 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
		margin-bottom: 10px;
	}

	.docs-lead {
		color: var(--ink-muted);
		font-size: 1.04rem;
		max-width: 62ch;
	}

	.guide-list {
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.guide-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		padding: 20px;
		border-bottom: 1px solid var(--hairline);
		transition: background-color 120ms ease;
	}

	.guide-row:last-child {
		border-bottom: 0;
	}

	.guide-row:hover {
		background-color: var(--bg-well);
	}

	.guide-row h2 {
		font-size: 1.15rem;
		margin-bottom: 4px;
	}

	.guide-row p {
		font-size: 0.92rem;
		color: var(--ink-muted);
	}

	.guide-arrow {
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--accent-mesh);
		white-space: nowrap;
	}
	@media (max-width: 600px) {
		.guide-row {
			flex-direction: column;
			align-items: flex-start;
			gap: 10px;
			padding: 16px;
		}
	}
</style>
