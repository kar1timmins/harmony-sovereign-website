<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import PagePreviewImage from '$lib/components/PagePreviewImage.svelte';
	import HardwarePoolSimulator from '$lib/components/HardwarePoolSimulator.svelte';
	import SpecTable from '$lib/components/SpecTable.svelte';
	import CodeCopyBlock from '$lib/components/CodeCopyBlock.svelte';
	import { buildPageSchemaGraph, absoluteUrl } from '$lib/seo/schema';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	const pageTitle = 'Configuration, Sizing & Deploy — Harmony Sovereign';
	const pageDesc =
		'Configure ~/.harmony/config.toml presets, 2 GB OS RAM and 350 MB VRAM reserves, Docker Compose overrides, Kubernetes StatefulSets, and peers.';

	const jsonLd = buildPageSchemaGraph({
		canonicalPath: '/configuration',
		title: pageTitle,
		description: pageDesc,
		imageAlt: 'Harmony Sovereign Hardware Sizing Presets, config.toml, Docker and Kubernetes Configuration',
		breadcrumbs: [
			{ name: 'Harmony Sovereign', path: '/' },
			{ name: 'Configuration', path: '/configuration' }
		],
		extraNodes: [
			{
				'@type': 'TechArticle',
				'@id': `${absoluteUrl('/configuration')}#article`,
				headline: 'Configuration, Hardware Sizing & Deployment',
				description: pageDesc,
				url: absoluteUrl('/configuration'),
				mainEntityOfPage: { '@id': `${absoluteUrl('/configuration')}#webpage` },
				author: { '@id': `${SITE_CONFIG.origin}/#organization` },
				publisher: { '@id': `${SITE_CONFIG.origin}/#organization` }
			}
		]
	});
</script>

<SeoHead
	title={pageTitle}
	description={pageDesc}
	canonicalPath="/configuration"
	ogType="article"
	keywords={[
		'harmony config.toml',
		'hardware sizing math',
		'Docker Compose AI cluster',
		'Kubernetes LLM StatefulSet',
		'cluster admission secret'
	]}
	{jsonLd}
/>

<Navbar />

<main class="container page-shell">
	<header class="page-header">
		<span class="eyebrow mono">/configuration</span>
		<h1>Configuration, Hardware Sizing &amp; Deployment</h1>
		<p class="page-lead">
			Reserve OS and display memory safely, calculate multi-node layer budgets across laptops and
			GPUs, and deploy with <code>~/.harmony/config.toml</code>, Docker Compose, or Kubernetes.
		</p>
	</header>

	<div class="preview-block">
		<PagePreviewImage
			alt="Harmony Sovereign Configuration — Hardware Memory Presets, Docker Compose, and Kubernetes"
			caption="Light / Balanced / Maximum Presets · 2048 MB OS RAM Reserve · 350 MB Display VRAM Reserve"
		/>
	</div>

	<HardwarePoolSimulator />

	<section class="page-section">
		<h2>Memory presets &amp; cluster admission flags</h2>
		<SpecTable
			columns={['Setting / Flag', 'Behavior']}
			rows={[
				['--preset light', '25% free RAM, 50% usable VRAM (background-safe during active desktop work)'],
				['--preset balanced', '50% free RAM, 80% usable VRAM (default after 2048 MB OS & 350 MB display reserves)'],
				['--preset maximum', '75% free RAM, 90% usable VRAM (dedicated homelab nodes & mini-PCs)'],
				['--wire-dtype f16 | int8', 'f16 saves 50% activation wire bandwidth (default); int8 saves ~75% over WAN'],
				['--cluster-secret / --allowed-peers-file', 'Restricts QUIC mesh admission to authorized PeerId SHA-256 digests']
			]}
		/>
		<div class="code-wrap">
			<CodeCopyBlock
				label="Docker Simulation & Kubernetes Deployment"
				code={'# Multi-container local simulation\ncp .env.example .env && docker compose -f docker-compose.sim.yml up -d --build\n\n# Kubernetes StatefulSet + Headless UDP Seed\nkubectl create secret generic harmony-cluster --from-literal=cluster-secret="$(openssl rand -hex 32)"\nkubectl apply -k deploy/k8s/'}
			/>
		</div>
	</section>

	<nav class="related-links" aria-label="Deployment guides">
		<a href="/docs/hardware-sizing" class="btn-secondary">Read Hardware Sizing Math →</a>
		<a href="/docs/kubernetes" class="btn-primary">Read Kubernetes Cluster Guide →</a>
	</nav>
</main>

<Footer />

<style>
	.page-shell { padding-block: 44px 72px; }
	.page-header { padding-bottom: 24px; border-bottom: 1px solid var(--hairline); margin-bottom: 28px; }
	.eyebrow { display: inline-block; font-size: 0.78rem; font-weight: 600; color: var(--accent-mesh); margin-bottom: 8px; }
	.page-header h1 { font-size: clamp(1.85rem, 3.2vw, 2.5rem); margin-bottom: 12px; }
	.page-lead { font-size: 1.05rem; color: var(--ink-muted); max-width: 68ch; }
	.preview-block { margin-bottom: 16px; }
	.page-section { margin-top: 40px; margin-bottom: 36px; }
	.page-section h2 { font-size: 1.32rem; margin-bottom: 14px; }
	.code-wrap { margin-top: 16px; }
	.related-links { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 24px; border-top: 1px solid var(--hairline); }
</style>
