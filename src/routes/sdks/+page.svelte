<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import EcosystemLinks from '$lib/components/EcosystemLinks.svelte';
	import CodeCopyBlock from '$lib/components/CodeCopyBlock.svelte';
	import EndpointSpec from '$lib/components/EndpointSpec.svelte';
	import { buildPageSchemaGraph, absoluteUrl } from '$lib/seo/schema';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	const pageTitle = 'SDKs, MCP v2 & HTTP API — Harmony Sovereign';
	const pageDesc =
		'Connect TypeScript (@harmony-sovereign/sdk), Python (harmony-sovereign), and MCP v2 (@harmony-sovereign/mcp-server) to your private AI cluster.';

	const tsClientSnippet = `import { HarmonySovereignClient } from '@harmony-sovereign/sdk';

const client = new HarmonySovereignClient({
  baseUrl: 'http://127.0.0.1:8787'
});

const status = await client.cluster.status();
const hits = await client.rag.query({ query: 'QUIC mTLS PeerId pinning', topK: 5 });
const research = await client.research.deep({ query: 'Summarize LAN architecture', maxIterations: 3 });`;

	const pyClientSnippet = `from harmony_sovereign import HarmonySovereignClient

with HarmonySovereignClient(base_url="http://127.0.0.1:8787") as client:
    status = client.cluster.status()
    hits = client.rag.query("QUIC mTLS PeerId pinning", top_k=5)
    research = client.research.deep("Summarize LAN architecture", max_iterations=3)`;

	const jsonLd = buildPageSchemaGraph({
		canonicalPath: '/sdks',
		title: pageTitle,
		description: pageDesc,
		imageAlt: 'Harmony Sovereign TypeScript SDK, Python SDK, MCP v2 Server, and OpenAI HTTP API',
		breadcrumbs: [
			{ name: 'Harmony Sovereign', path: '/' },
			{ name: 'SDKs & MCP', path: '/sdks' }
		],
		extraNodes: [
			{
				'@type': 'TechArticle',
				'@id': `${absoluteUrl('/sdks')}#article`,
				headline: 'SDKs, MCP v2 Server & OpenAI-Compatible HTTP API',
				description: pageDesc,
				url: absoluteUrl('/sdks'),
				mainEntityOfPage: { '@id': `${absoluteUrl('/sdks')}#webpage` },
				author: { '@id': `${SITE_CONFIG.origin}/#organization` },
				publisher: { '@id': `${SITE_CONFIG.origin}/#organization` }
			}
		]
	});
</script>

<SeoHead
	title={pageTitle}
	description={pageDesc}
	canonicalPath="/sdks"
	ogType="article"
	keywords={[
		'@harmony-sovereign/sdk',
		'harmony-sovereign PyPI',
		'@harmony-sovereign/mcp-server',
		'OpenAI compatible local API',
		'Agent2Agent A2A'
	]}
	{jsonLd}
/>

<Navbar />

<main class="container page-shell">
	<header class="page-header">
		<span class="eyebrow mono">/sdks</span>
		<h1>SDKs, MCP v2 Server &amp; HTTP API</h1>
		<p class="page-lead">
			Wire Claude Desktop, Cursor, Windsurf, Cline, VS Code Copilot, TypeScript services, and
			Python pipelines directly into your local Harmony gateway at <code>127.0.0.1:8787</code>.
		</p>
	</header>

	<section class="page-section">
		<h2>1. Install packages &amp; connect MCP v2</h2>
		<div class="install-grid">
			<CodeCopyBlock label="Python SDK (PyPI)" code="pip install harmony-sovereign" />
			<CodeCopyBlock label="TypeScript SDK (npm)" code="npm install @harmony-sovereign/sdk" />
			<CodeCopyBlock label="MCP v2 Server (npm)" code="npx -y @harmony-sovereign/mcp-server" />
		</div>
		<div class="sdk-code-grid">
			<CodeCopyBlock label="TypeScript Client (HarmonySovereignClient)" code={tsClientSnippet} />
			<CodeCopyBlock label="Python Client (base_url for :8787)" code={pyClientSnippet} />
		</div>
	</section>

	<EcosystemLinks />

	<section class="page-section">
		<h2>2. Core OpenAI, RAG &amp; A2A gateway endpoints</h2>
		<EndpointSpec
			endpoints={[
				{
					method: 'GET',
					path: '/v1/swarm/status',
					summary: 'Live mesh peer table, assigned layer slices, and healthy pipeline replica count.'
				},
				{
					method: 'POST',
					path: '/v1/chat/completions',
					summary: 'OpenAI chat completions with SSE streaming, tool calling, and <base-model>:<adapter> LoRA routing.'
				},
				{
					method: 'POST',
					path: '/v1/research/deep',
					summary: 'Starlark recursive sub-query planner across federated local RAG silos.'
				},
				{
					method: 'POST',
					path: '/v1/rag/query',
					summary: 'Hybrid Tantivy BM25 + TurboQuant 3.5-bit federated retrieval.'
				},
				{
					method: 'GET',
					path: '/.well-known/agent.json',
					summary: 'Agent2Agent (A2A) discovery capability card alongside POST /v1/a2a/tasks.'
				}
			]}
		/>
	</section>

	<nav class="related-links" aria-label="SDK documentation">
		<a href="/docs/mcp-integration" class="btn-secondary">Read MCP v2 Editor Setup Guide →</a>
		<a href="/docs/api-reference" class="btn-primary">Explore Complete HTTP API Reference →</a>
	</nav>
</main>

<Footer />

<style>
	.page-shell { padding-block: 44px 72px; }
	.page-header { padding-bottom: 24px; border-bottom: 1px solid var(--hairline); margin-bottom: 28px; }
	.eyebrow { display: inline-block; font-size: 0.78rem; font-weight: 600; color: var(--accent-mesh); margin-bottom: 8px; }
	.page-header h1 { font-size: clamp(1.85rem, 3.2vw, 2.5rem); margin-bottom: 12px; }
	.page-lead { font-size: 1.05rem; color: var(--ink-muted); max-width: 68ch; }
	.page-section { margin-top: 36px; margin-bottom: 36px; }
	.page-section h2 { font-size: 1.32rem; margin-bottom: 14px; }
	.install-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
	.sdk-code-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 16px; }
	.related-links { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 24px; border-top: 1px solid var(--hairline); }
</style>
