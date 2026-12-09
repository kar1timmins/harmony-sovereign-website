<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { DOC_PAGES } from '$lib/data/docsContent';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	let { children }: { children: Snippet } = $props();
</script>

<Navbar />

<div class="container docs-shell">
	<aside class="docs-sidebar" aria-label="Documentation Navigation">
		<div class="sidebar-group">
			<a href="/docs" class="sidebar-title" class:active={page.url.pathname === '/docs'}>
				Developer Docs
			</a>
			<ul class="sidebar-list">
				{#each DOC_PAGES as doc}
					{@const href = `/docs/${doc.slug}`}
					<li>
						<a {href} class="sidebar-link" class:active={page.url.pathname === href}>
							{doc.shortTitle}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<div class="sidebar-group external-group">
			<span class="sidebar-subtitle">Ecosystem</span>
			<ul class="sidebar-list">
				<li>
					<a href={SITE_CONFIG.npmOrgUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
						npm: @ai-swarm/cli ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.npmMcpUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
						MCP Server ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.repoUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
						GitHub ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.discordUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
						Discord ↗
					</a>
				</li>
			</ul>
		</div>
	</aside>

	<main class="docs-main">
		{@render children()}
	</main>
</div>

<Footer />

<style>
	.docs-shell {
		display: grid;
		grid-template-columns: 240px minmax(0, 1fr);
		gap: 44px;
		padding-block: 40px 72px;
		align-items: start;
	}

	.docs-sidebar {
		position: sticky;
		top: calc(var(--nav-height) + 24px);
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
		padding: 16px;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.sidebar-title {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.98rem;
		padding-bottom: 10px;
		margin-bottom: 8px;
		border-bottom: 1px solid var(--hairline);
	}

	.sidebar-subtitle {
		display: block;
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 0.84rem;
		color: var(--ink-subtle);
		margin-bottom: 8px;
	}

	.sidebar-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.sidebar-link {
		display: block;
		padding: 6px 10px;
		font-size: 0.9rem;
		color: var(--ink-muted);
		border-left: 2px solid transparent;
		transition: background-color 120ms ease, color 120ms ease;
	}

	.sidebar-link:hover {
		background-color: var(--bg-well);
		color: var(--ink-primary);
	}

	.sidebar-link.active {
		background-color: var(--accent-mesh-soft);
		color: var(--accent-mesh);
		border-left-color: var(--accent-mesh);
		font-weight: 600;
	}

	.external-group {
		padding-top: 14px;
		border-top: 1px solid var(--hairline);
	}

	.docs-main {
		min-width: 0;
	}

	@media (max-width: 860px) {
		.docs-shell {
			grid-template-columns: 1fr;
			gap: 28px;
			padding-block: 28px 56px;
		}

		.docs-sidebar {
			position: static;
		}
	}
</style>
