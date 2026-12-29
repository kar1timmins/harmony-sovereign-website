<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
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

	<div class="planner-callout" role="note">
		<span class="callout-badge mono">PLANNER</span>
		<p class="callout-text">
			Sizing a multi-node cluster? Use the
			<a href="/hardware">Full Capacity &amp; Replica Planner (/hardware)</a> to calculate shard
			layouts and generate launch flags.
		</p>
	</div>

	<section class="page-section">
		<h2>Memory presets, config files &amp; cluster admission flags</h2>
		<SpecTable
			columns={['Setting / Flag', 'Behavior']}
			rows={[
				['--preset light', '25% free RAM, 50% usable VRAM (background-safe during active desktop work)'],
				['--preset balanced', '50% free RAM, 85% usable VRAM (default CLI scanner preset after 2048 MB OS & 350 MB display reserves)'],
				['--preset dedicated', '80% free RAM, 100% usable VRAM (dedicated homelab nodes & mini-PCs; wizard Maximum uses 75% / 90%)'],
				['--contribute-ram-gb / --contribute-vram-gb', 'Explicitly cap pledged system RAM or discrete GPU VRAM (GB) for a node'],
				['--wire-quant fp16 | aswt-int8 | auto', 'Activation wire quantization policy (aswt-int8 cuts WAN/cross-host activation bandwidth by ~50–75%)'],
				['--offload-mode / --spillover-policy', 'Phase-aware CPU/GPU offload (--offload-mode auto) and hot-path placement (--spillover-policy gpu-preferred)'],
				['--moe-split-mode / --moe-cpu-repack / --moe-expert-replicas', 'MoE partitioning (auto), CPU cache-line repacking (auto), and hot-expert replica slots (default 2)'],
				['--cluster-secret / --allowed-peers-file', 'Restricts QUIC mesh admission to authorized PeerId SHA-256 digests'],
				['~/.harmony/config.toml & node-profile.json', 'Stores saved CLI wizard role, model source, layer span, and restricted node credentials']
			]}
		/>
		<div class="code-wrap">
			<CodeCopyBlock
				label="Docker Compose & Kubernetes Deployment"
				code={'# Multi-container local cluster stack (MockBackend out of the box)\ncp .env.example .env && docker compose up -d --build\n\n# Kubernetes StatefulSet + Headless UDP Seed + HTTPS Gateway\nkubectl create secret generic harmony-cluster --from-literal=cluster-secret="$(openssl rand -hex 32)" --from-literal=api-key="$(openssl rand -hex 32)"\nkubectl create secret tls harmony-gateway-tls --cert=/path/to/tls.crt --key=/path/to/tls.key\nkubectl apply -k deploy/k8s/'}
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
	.planner-callout { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px 16px; border: 1px solid var(--accent-mesh); background-color: var(--accent-mesh-soft); margin-bottom: 28px; }
	.callout-badge { padding: 2px 8px; background-color: var(--accent-mesh); color: #ffffff; font-size: 0.72rem; font-weight: 700; }
	.callout-text { font-size: 0.94rem; color: var(--ink-primary); }
	.callout-text a { font-weight: 600; color: var(--accent-mesh); text-decoration: underline; text-underline-offset: 3px; }
	.page-section { margin-top: 28px; margin-bottom: 36px; }
	.page-section h2 { font-size: 1.32rem; margin-bottom: 14px; }
	.code-wrap { margin-top: 16px; }
	.related-links { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 24px; border-top: 1px solid var(--hairline); }
</style>
