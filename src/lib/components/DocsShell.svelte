<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { DOC_PAGES } from '$lib/data/docsContent';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	let { children }: { children: Snippet } = $props();
	let docsMenuOpen = $state(false);

	function closeDocsMenu() {
		docsMenuOpen = false;
	}
</script>

<Navbar />

<div class="container docs-shell">
	<aside class="docs-sidebar" aria-label="Documentation Navigation">
		<button
			type="button"
			class="docs-accordion-toggle"
			aria-expanded={docsMenuOpen}
			aria-controls="docs-nav-body"
			onclick={() => (docsMenuOpen = !docsMenuOpen)}
		>
			<span>Documentation Menu</span>
			<span class="mono">{docsMenuOpen ? 'Hide −' : 'Browse +'}</span>
		</button>

		<div id="docs-nav-body" class="docs-nav-body" class:open={docsMenuOpen}>
			<div class="sidebar-group">
				<a
					href="/docs"
					class="sidebar-title"
					class:active={page.url.pathname === '/docs'}
					onclick={closeDocsMenu}
				>
					Developer Docs
				</a>
				<ul class="sidebar-list">
					{#each DOC_PAGES as doc}
						{@const href = `/docs/${doc.slug}`}
						<li>
							<a
								{href}
								class="sidebar-link"
								class:active={page.url.pathname === href}
								onclick={closeDocsMenu}
							>
								{doc.shortTitle}
							</a>
						</li>
						{#if doc.slug === 'hardware-sizing'}
							<li>
								<a
									href="/hardware"
									class="sidebar-link"
									class:active={page.url.pathname === '/hardware'}
									onclick={closeDocsMenu}
								>
									Hardware Planner
								</a>
							</li>
						{/if}
					{/each}
				</ul>
			</div>

			<div class="sidebar-group external-group">
				<span class="sidebar-subtitle">Ecosystem</span>
				<ul class="sidebar-list">
					<li>
						<a href={SITE_CONFIG.pythonUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
							PyPI: {SITE_CONFIG.pythonPackage} ↗
						</a>
					</li>
					<li>
						<a href={SITE_CONFIG.npmSdkUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
							SDK: {SITE_CONFIG.npmSdkPackage} ↗
						</a>
					</li>
					<li>
						<a href={SITE_CONFIG.npmMcpUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
							MCP: {SITE_CONFIG.npmMcpPackage} ↗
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
					<li>
						<a href={SITE_CONFIG.licenseAgplUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
							LICENSE-AGPL ↗
						</a>
					</li>
					<li>
						<a href={SITE_CONFIG.commercialUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
							COMMERCIAL.md ↗
						</a>
					</li>
					<li>
						<a href={SITE_CONFIG.claUrl} target="_blank" rel="noopener noreferrer" class="sidebar-link">
							CLA.md ↗
						</a>
					</li>
				</ul>
			</div>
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
		min-width: 0;
	}

	.docs-accordion-toggle {
		display: none;
		width: 100%;
		min-height: 44px;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 10px 14px;
		border: 0;
		background-color: var(--bg-well);
		font-family: var(--font-display);
		font-size: 0.95rem;
		font-weight: 600;
		color: var(--ink-primary);
		cursor: pointer;
	}

	.docs-nav-body {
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
		display: flex;
		align-items: center;
		min-height: 40px;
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
		max-width: 100%;
	}

	@media (max-width: 900px) {
		.docs-shell {
			grid-template-columns: 1fr;
			gap: 24px;
			padding-block: 24px 56px;
		}

		.docs-sidebar {
			position: static;
			padding: 0;
		}

		.docs-accordion-toggle {
			display: flex;
		}

		.docs-nav-body {
			display: none;
			padding: 14px 16px 16px;
			border-top: 1px solid var(--hairline);
		}

		.docs-nav-body.open {
			display: flex;
		}

		.sidebar-link {
			min-height: 44px;
		}
	}
</style>
