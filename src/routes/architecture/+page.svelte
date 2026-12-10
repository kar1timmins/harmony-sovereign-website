<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import PagePreviewImage from '$lib/components/PagePreviewImage.svelte';
	import HowItWorksTransition from '$lib/components/HowItWorksTransition.svelte';
	import AgenticWorkloadsSection from '$lib/components/AgenticWorkloadsSection.svelte';
	import SpecTable from '$lib/components/SpecTable.svelte';
	import { buildPageSchemaGraph, absoluteUrl } from '$lib/seo/schema';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	const pageTitle = 'P2P QUIC & Federated RAG Architecture — Harmony';
	const pageDesc =
		'Discover zero-CA mutual TLS 1.3 QUIC transport, CandleSliceBackend layer slicing, 40-byte ASWT frames, TurboQuant KV compression, and RAGRoute.';

	const jsonLd = buildPageSchemaGraph({
		canonicalPath: '/architecture',
		title: pageTitle,
		description: pageDesc,
		imageAlt: 'Harmony Sovereign P2P QUIC Layer Slicing and Federated RAG Architecture',
		breadcrumbs: [
			{ name: 'Harmony Sovereign', path: '/' },
			{ name: 'Architecture', path: '/architecture' }
		],
		extraNodes: [
			{
				'@type': 'TechArticle',
				'@id': `${absoluteUrl('/architecture')}#article`,
				headline: 'P2P QUIC & Federated RAG Architecture',
				description: pageDesc,
				url: absoluteUrl('/architecture'),
				mainEntityOfPage: { '@id': `${absoluteUrl('/architecture')}#webpage` },
				author: { '@id': `${SITE_CONFIG.origin}/#organization` },
				publisher: { '@id': `${SITE_CONFIG.origin}/#organization` }
			}
		]
	});
</script>

<SeoHead
	title={pageTitle}
	description={pageDesc}
	canonicalPath="/architecture"
	ogType="article"
	keywords={[
		'P2P QUIC mTLS',
		'CandleSliceBackend',
		'ASWT framing',
		'TurboQuant KV compression',
		'Federated RAGRoute',
		'agentic workloads',
		'MCP v2',
		'A2A',
		'Starlark deep research',
		'tool calling'
	]}
	{jsonLd}
/>

<Navbar />

<main class="container page-shell">
	<header class="page-header">
		<span class="eyebrow mono">/architecture</span>
		<h1>P2P QUIC &amp; Federated RAG Architecture</h1>
		<p class="page-lead">
			Harmony eliminates central coordinators and cloud egress by combining zero-CA mutual TLS 1.3
			QUIC transport, pure-Rust half-open layer slicing, and privacy-preserving RAGRoute silos.
		</p>
	</header>

	<div class="preview-block">
		<PagePreviewImage
			alt="Harmony Sovereign P2P QUIC Mutual TLS 1.3 and Federated Local RAG Architecture"
			caption="Encrypted QUIC Mesh (UDP :7777) · ASWT 40B Zero-Copy Wire Framing · RAGRoute LSH + Bloom"
		/>
	</div>

	<HowItWorksTransition />

	<AgenticWorkloadsSection embedded={true} />

	<section class="page-section">
		<h2>Protocol &amp; compression specifications</h2>
		<SpecTable
			columns={['Subsystem', 'Technical Specification']}
			rows={[
				['Transport & Identity', 'Zero-CA mutual TLS 1.3 over QUIC (UDP :7777); PeerId = 64-char SHA-256 of leaf DER cert'],
				['Layer Parallelism', 'Pure-Rust CandleSliceBackend hosting contiguous [start..end) transformer layer spans with --rebalance-on-join'],
				['Wire Framing', '40-byte zero-copy ASWT activation frames with --wire-dtype f16 (50% savings) or int8 (~75% savings)'],
				['KV Compression', '--kv-quant auto applies TurboQuant (~5× KV compression on CPU workers) while keeping GPU attention in FP16'],
				['Federated RAG', 'Local Tantivy BM25 + TurboQuant 3.5-bit vectors; peers advertise 64-bit LSH centroids & 2048-bit Bloom summaries']
			]}
		/>
	</section>

	<nav class="related-links" aria-label="Architecture deep dives">
		<a href="/docs/quic-security" class="btn-secondary">Read QUIC &amp; mTLS Security Guide →</a>
		<a href="/configuration" class="btn-primary">Configure Hardware Budgets &amp; Sizing →</a>
	</nav>
</main>

<Footer />

<style>
	.page-shell { padding-block: 44px 72px; }
	.page-header { padding-bottom: 24px; border-bottom: 1px solid var(--hairline); margin-bottom: 28px; }
	.eyebrow { display: inline-block; font-size: 0.78rem; font-weight: 600; color: var(--accent-mesh); margin-bottom: 8px; }
	.page-header h1 { font-size: clamp(1.85rem, 3.2vw, 2.5rem); margin-bottom: 12px; }
	.page-lead { font-size: 1.05rem; color: var(--ink-muted); max-width: 68ch; }
	.preview-block { margin-bottom: 12px; }
	.page-section { margin-top: 40px; margin-bottom: 36px; }
	.page-section h2 { font-size: 1.32rem; margin-bottom: 14px; }
	.related-links { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 24px; border-top: 1px solid var(--hairline); }
</style>
