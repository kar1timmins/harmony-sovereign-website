<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import HeroSovereign from '$lib/components/HeroSovereign.svelte';
	import HowItWorksTransition from '$lib/components/HowItWorksTransition.svelte';
	import InteractiveCliWizard from '$lib/components/InteractiveCliWizard.svelte';
	import HardwarePoolSimulator from '$lib/components/HardwarePoolSimulator.svelte';
	import EcosystemLinks from '$lib/components/EcosystemLinks.svelte';
	import EditionsCompare from '$lib/components/EditionsCompare.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const sectionLinks = [
		{ id: 'how-it-works', label: 'How It Works' },
		{ id: 'cli-wizard', label: 'CLI Wizard' },
		{ id: 'pool-simulator', label: 'Hardware Pooler' },
		{ id: 'ecosystem', label: 'SDKs & MCP' },
		{ id: 'editions', label: 'Open Source / Pro' }
	];
</script>

<Navbar />

<main>
	<HeroSovereign />

	<nav class="section-rail" aria-label="Page sections">
		<div class="container rail-inner">
			{#each sectionLinks as sec}
				<a href="#{sec.id}" class="rail-link">{sec.label}</a>
			{/each}
		</div>
	</nav>

	<HowItWorksTransition />
	<InteractiveCliWizard />
	<HardwarePoolSimulator />
	<EcosystemLinks />
	<EditionsCompare />
</main>

<Footer />

<style>
	.section-rail {
		background-color: var(--bg-well);
		border-bottom: 1px solid var(--hairline);
	}

	.rail-inner {
		display: flex;
		align-items: center;
		gap: 24px;
		overflow-x: auto;
		padding-block: 11px;
	}

	.rail-link {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--ink-muted);
		white-space: nowrap;
		transition: color 120ms ease;
	}

	.rail-link:hover {
		color: var(--ink-primary);
	}
</style>
