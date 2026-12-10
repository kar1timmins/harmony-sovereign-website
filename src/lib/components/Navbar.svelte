<script lang="ts">
	import { page } from '$app/state';
	import { NAV_LINKS, SITE_CONFIG } from '$lib/data/siteConfig';
	import AgenticSearch from './AgenticSearch.svelte';

	let menuOpen = $state(false);

	function closeMenu() {
		menuOpen = false;
	}
</script>

<header class="site-header">
	<div class="container nav-inner">
		<a href="/" class="brand" aria-label="{SITE_CONFIG.name} Home">
			<svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
				<rect width="32" height="32" rx="4" fill="#111315" />
				<rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#0F766E" stroke-width="2" />
				<rect x="18" y="5" width="9" height="9" rx="1.5" stroke="#F7F6F2" stroke-width="2" />
				<rect x="11.5" y="18" width="9" height="9" rx="1.5" stroke="#D94E1F" stroke-width="2" />
				<path d="M14 9.5H18M9.5 14V18L11.5 20M22.5 14V18L20.5 20" stroke="#D8D4CC" stroke-width="1.5" />
			</svg>
			<span class="brand-name">{SITE_CONFIG.name}</span>
		</a>

		<nav class="desktop-nav" aria-label="Primary">
			{#each NAV_LINKS as item}
				<a
					href={item.href}
					target={item.external ? '_blank' : undefined}
					rel={item.external ? 'noopener noreferrer' : undefined}
					aria-current={page.url.pathname === item.href ? 'page' : undefined}
					class="nav-link"
					class:active={page.url.pathname === item.href}
				>
					{item.label}{#if item.external}<span class="ext-arrow" aria-hidden="true">↗</span>{/if}
				</a>
			{/each}
		</nav>

		<div class="nav-actions">
			<div class="desktop-search">
				<AgenticSearch />
			</div>
			<a href="/#pool-simulator" class="btn-primary nav-cta">Size Your Hardware</a>
			<button
				type="button"
				class="menu-toggle"
				aria-expanded={menuOpen}
				aria-controls="mobile-nav-drawer"
				aria-label="Toggle navigation menu"
				onclick={() => (menuOpen = !menuOpen)}
			>
				{menuOpen ? 'Close' : 'Menu'}
			</button>
		</div>
	</div>

	{#if menuOpen}
		<nav id="mobile-nav-drawer" class="mobile-nav" aria-label="Mobile Navigation">
			<div class="container mobile-nav-list">
				<div class="mobile-search-wrap">
					<AgenticSearch compact={true} onNavigate={closeMenu} />
				</div>
				{#each NAV_LINKS as item}
					<a
						href={item.href}
						target={item.external ? '_blank' : undefined}
						rel={item.external ? 'noopener noreferrer' : undefined}
						class="mobile-link"
						onclick={closeMenu}
					>
						<span>{item.label}</span>
						{#if item.external}<span class="ext-arrow" aria-hidden="true">↗</span>{/if}
					</a>
				{/each}
				<a href="/#pool-simulator" class="btn-primary mobile-cta" onclick={closeMenu}>
					Size Your Hardware
				</a>
			</div>
		</nav>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 40;
		background-color: rgba(247, 246, 242, 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--hairline);
	}

	.nav-inner {
		height: var(--nav-height);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.05rem;
		letter-spacing: -0.02em;
		flex-shrink: 0;
	}

	.desktop-nav {
		display: flex;
		align-items: center;
		gap: 20px;
	}

	.nav-link {
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--ink-muted);
		white-space: nowrap;
		transition: color 120ms ease;
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--ink-primary);
	}

	.nav-link.active {
		text-decoration: underline;
		text-underline-offset: 6px;
		text-decoration-color: var(--accent-signal);
		text-decoration-thickness: 2px;
	}

	.ext-arrow {
		margin-left: 3px;
		font-size: 0.78rem;
		color: var(--ink-subtle);
	}

	.nav-actions {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-shrink: 0;
	}

	.nav-cta {
		min-height: 40px;
		padding: 8px 14px;
		font-size: 0.875rem;
	}

	.menu-toggle {
		display: none;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 44px;
		min-width: 44px;
		padding: 8px 14px;
		background: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--ink-primary);
		cursor: pointer;
	}

	.mobile-nav {
		border-top: 1px solid var(--hairline);
		background-color: var(--bg-paper);
		padding-block: 16px;
	}

	.mobile-nav-list {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.mobile-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 44px;
		padding: 10px 0;
		border-bottom: 1px solid var(--hairline);
		font-weight: 500;
		color: var(--ink-primary);
	}

	.mobile-cta {
		margin-top: 10px;
		width: 100%;
	}

	.mobile-search-wrap {
		margin-bottom: 8px;
	}

	@media (max-width: 960px) {
		.desktop-nav {
			display: none;
		}

		.menu-toggle {
			display: inline-flex;
		}
	}

	@media (max-width: 560px) {
		.desktop-search,
		.nav-cta {
			display: none;
		}
	}
</style>
