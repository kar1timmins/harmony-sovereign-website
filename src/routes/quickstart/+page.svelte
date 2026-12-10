<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import PagePreviewImage from '$lib/components/PagePreviewImage.svelte';
	import InteractiveCliWizard from '$lib/components/InteractiveCliWizard.svelte';
	import CodeCopyBlock from '$lib/components/CodeCopyBlock.svelte';
	import SpecTable from '$lib/components/SpecTable.svelte';
	import { buildPageSchemaGraph, absoluteUrl } from '$lib/seo/schema';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	const pageTitle = 'Quickstart & CLI Wizard — Harmony Sovereign';
	const pageDesc =
		'Run ./harmony with zero flags to scan RAM/VRAM, save config.toml, pair a second LAN machine via swarm://, or build with Metal and CUDA.';

	const jsonLd = buildPageSchemaGraph({
		canonicalPath: '/quickstart',
		title: pageTitle,
		description: pageDesc,
		imageAlt: 'Harmony Sovereign Quickstart and Zero-Flag CLI Setup Wizard',
		breadcrumbs: [
			{ name: 'Harmony Sovereign', path: '/' },
			{ name: 'Quickstart', path: '/quickstart' }
		],
		extraNodes: [
			{
				'@type': 'TechArticle',
				'@id': `${absoluteUrl('/quickstart')}#article`,
				headline: 'Quickstart & Interactive CLI Wizard',
				description: pageDesc,
				url: absoluteUrl('/quickstart'),
				mainEntityOfPage: { '@id': `${absoluteUrl('/quickstart')}#webpage` },
				author: { '@id': `${SITE_CONFIG.origin}/#organization` },
				publisher: { '@id': `${SITE_CONFIG.origin}/#organization` }
			}
		]
	});
</script>

<SeoHead
	title={pageTitle}
	description={pageDesc}
	canonicalPath="/quickstart"
	ogType="article"
	keywords={[
		'Harmony quickstart',
		'CLI wizard',
		'swarm:// pairing',
		'Metal CUDA Rust build',
		'decentralized LLM setup'
	]}
	{jsonLd}
/>

<Navbar />

<main class="container page-shell">
	<header class="page-header">
		<span class="eyebrow mono">/quickstart</span>
		<h1>Quickstart &amp; Interactive CLI Wizard</h1>
		<p class="page-lead">
			Launch the pure-Rust binary with zero flags on macOS, Linux, or Windows PowerShell to scan
			your hardware, pair LAN peers over <code>swarm://</code>, and expose an OpenAI gateway on
			<code>127.0.0.1:8787</code>.
		</p>
	</header>

	<div class="preview-block">
		<PagePreviewImage
			alt="Harmony Sovereign Quickstart — Decentralized LLM Inference and Federated Local RAG"
			caption="Quickstart CLI Wizard &amp; Multi-Machine Pairing Overview"
		/>
	</div>

	<section class="page-section">
		<h2>1. Interactive 3-step zero-flag wizard</h2>
		<p class="section-copy">
			Running <code>./harmony</code> (or <code>.\harmony.exe</code> in Windows PowerShell) detects
			CPU cores, free RAM, and GPU VRAM, saves <code>~/.harmony/config.toml</code>, and prints a
			copyable <code>swarm://</code> join URI for additional machines.
		</p>
		<InteractiveCliWizard embedded={true} />
	</section>

	<section class="page-section">
		<h2>2. Explicit CLI subcommands &amp; source builds</h2>
		<SpecTable
			columns={['Command', 'Purpose']}
			rows={[
				['./harmony (or .\\harmony.exe)', 'Launch 3-step wizard or press [Enter] to reload config.toml'],
				['./harmony scan --workload coding --preset balanced', 'Inspect local RAM/VRAM and rank fitting models'],
				['./harmony --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto serve --open', 'Start OpenAI gateway (:8787) and open /dashboard'],
				['./harmony --bootstrap-peers 192.168.1.10:7777 --layers auto contribute', 'Join an existing LAN swarm as an inference worker'],
				['./harmony bench', 'Measure throughput, TTFT, and wire bandwidth savings']
			]}
		/>
		<div class="code-wrap">
			<CodeCopyBlock
				label="Pure-Rust & GPU Kernel Builds"
				code={'cargo build --release                                  # Pure-Rust CPU + QUIC + RAG\ncargo build --release --features node-daemon/metal      # Apple Silicon Metal\ncargo build --release --features node-daemon/cuda       # NVIDIA CUDA'}
			/>
		</div>
	</section>

	<nav class="related-links" aria-label="Next steps">
		<a href="/architecture" class="btn-secondary">Explore P2P QUIC &amp; Federated RAG Architecture →</a>
		<a href="/docs/quickstart" class="btn-primary">Read Full Quickstart Reference →</a>
	</nav>
</main>

<Footer />

<style>
	.page-shell { padding-block: 44px 72px; }
	.page-header { padding-bottom: 24px; border-bottom: 1px solid var(--hairline); margin-bottom: 28px; }
	.eyebrow { display: inline-block; font-size: 0.78rem; font-weight: 600; color: var(--accent-mesh); margin-bottom: 8px; }
	.page-header h1 { font-size: clamp(1.85rem, 3.2vw, 2.5rem); margin-bottom: 12px; }
	.page-lead { font-size: 1.05rem; color: var(--ink-muted); max-width: 68ch; }
	.preview-block { margin-bottom: 36px; }
	.page-section { margin-bottom: 40px; }
	.page-section h2 { font-size: 1.32rem; margin-bottom: 12px; }
	.section-copy { color: var(--ink-muted); max-width: 72ch; margin-bottom: 16px; }
	.code-wrap { margin-top: 16px; }
	.related-links { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 24px; border-top: 1px solid var(--hairline); }
</style>
