<script lang="ts">
	import CodeCopyBlock from '$lib/components/CodeCopyBlock.svelte';
	import SpecTable from '$lib/components/SpecTable.svelte';
	import EndpointSpec from '$lib/components/EndpointSpec.svelte';
	import InteractiveCliWizard from '$lib/components/InteractiveCliWizard.svelte';
	import PagePreviewImage from '$lib/components/PagePreviewImage.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import { slugifyHeading } from '$lib/agentic/search';
	import { SITE_CONFIG } from '$lib/data/siteConfig';
	import { absoluteUrl, buildPageSchemaGraph } from '$lib/seo/schema';

	let { data } = $props();

	const DOC_SEO: Record<string, { title: string; description: string }> = {
		quickstart: {
			title: 'CLI Quickstart & Binary Setup — Harmony Docs',
			description:
				'Launch ./harmony or harmony.exe with zero flags to scan hardware, save config.toml, pair workers via swarm://, or run explicit CLI subcommands.'
		},
		docker: {
			title: 'Docker & Compose Deployment — Harmony Docs',
			description:
				'Run multi-container Harmony swarm simulations with docker-compose.sim.yml or deploy standalone CPU and CUDA GPU worker containers with Docker.'
		},
		kubernetes: {
			title: 'Kubernetes Cluster Deployment — Harmony Docs',
			description:
				'Deploy Harmony Gateway Deployments, Worker StatefulSets, headless DNS discovery seeds, cluster secrets, and local WSL2 hostPath weight mounts.'
		},
		'hardware-sizing': {
			title: 'Hardware Sizing & Memory Math — Harmony Docs',
			description:
				'Understand how harmony scan reserves OS RAM and display VRAM, computes Light/Balanced/Maximum budgets, and sizes 1 to 3+ pipeline replicas.'
		},
		'quic-security': {
			title: 'QUIC Transport, mTLS & RAG — Harmony Docs',
			description:
				'Configure CA-less mutual TLS 1.3 PeerId pinning, --cluster-secret admission controls, LAN/DNS discovery, and private Federated RAG silos.'
		},
		'mcp-integration': {
			title: 'MCP v2 Server Integration — Harmony Docs',
			description:
				'Connect Claude Desktop, Cursor, Windsurf, Cline, and VS Code Copilot to local Harmony Federated RAG and deep research via @harmony/mcp-server.'
		},
		'api-reference': {
			title: 'OpenAI & Swarm HTTP API — Harmony Docs',
			description:
				'Use drop-in OpenAI chat completions, LoRA routing, Federated RAG ingestion, Starlark deep research, A2A tasks, and Prometheus metrics on :8787.'
		}
	};

	let seoMeta = $derived(
		DOC_SEO[data.doc.slug] ?? {
			title: `${data.doc.shortTitle} — Harmony Docs`,
			description: data.doc.summary
		}
	);

	let articleJsonLd = $derived(
		buildPageSchemaGraph({
			canonicalPath: `/docs/${data.doc.slug}`,
			title: seoMeta.title,
			description: seoMeta.description,
			imageAlt: `${data.doc.title} — Harmony Sovereign Technical Guide`,
			breadcrumbs: [
				{ name: 'Harmony Sovereign', path: '/' },
				{ name: 'Documentation', path: '/docs' },
				{ name: data.doc.shortTitle, path: `/docs/${data.doc.slug}` }
			],
			extraNodes: [
				{
					'@type': 'TechArticle',
					'@id': `${absoluteUrl(`/docs/${data.doc.slug}`)}#article`,
					headline: data.doc.title,
					description: seoMeta.description,
					url: absoluteUrl(`/docs/${data.doc.slug}`),
					mainEntityOfPage: { '@id': `${absoluteUrl(`/docs/${data.doc.slug}`)}#webpage` },
					author: { '@id': `${SITE_CONFIG.origin}/#organization` },
					publisher: { '@id': `${SITE_CONFIG.origin}/#organization` },
					isPartOf: { '@id': `${SITE_CONFIG.origin}/docs#webpage` },
					about: [
						'Decentralized LLM inference',
						'P2P QUIC tensor and layer-sliced parallelism',
						'Federated RAG',
						data.doc.shortTitle
					],
					keywords: [
						'Harmony',
						data.doc.shortTitle,
						'decentralized LLM inference',
						'P2P QUIC',
						'Federated RAG'
					].join(', ')
				}
			]
		})
	);
</script>

<SeoHead
	title={seoMeta.title}
	description={seoMeta.description}
	canonicalPath="/docs/{data.doc.slug}"
	ogType="article"
	keywords={[
		'Harmony',
		data.doc.shortTitle,
		'decentralized LLM inference',
		'P2P QUIC parallelism',
		'Federated RAG'
	]}
	jsonLd={articleJsonLd}
/>

<article class="doc-article">
	<header class="doc-header">
		<h1>{data.doc.title}</h1>
		<p class="doc-summary">{data.doc.summary}</p>
	</header>

	<div class="doc-preview">
		<PagePreviewImage
			alt="{data.doc.title} — Harmony Sovereign Documentation"
			caption="Harmony Docs · {data.doc.shortTitle}"
		/>
	</div>

	{#if data.doc.slug === 'quickstart'}
		<div class="wizard-embed-wrap">
			<InteractiveCliWizard embedded={true} />
		</div>
	{/if}

	<div class="doc-sections">
		{#each data.doc.sections as sec}
			<section class="doc-section" id={slugifyHeading(sec.heading)}>
				<h2>{sec.heading}</h2>

				{#each sec.paragraphs as p}
					<p class="doc-p">{p}</p>
				{/each}

				{#if sec.code}
					<div class="doc-block">
						<CodeCopyBlock label={sec.code.label} code={sec.code.snippet} />
					</div>
				{/if}

				{#if sec.table}
					<div class="doc-block">
						<SpecTable
							columns={sec.table.columns}
							rows={sec.table.rows}
							monoFirstCol={sec.table.monoFirstCol ?? true}
						/>
					</div>
				{/if}

				{#if sec.endpoints}
					<div class="doc-block">
						<EndpointSpec endpoints={sec.endpoints} />
					</div>
				{/if}
			</section>
		{/each}
	</div>

	<nav class="doc-pager" aria-label="Documentation pagination">
		<div>
			{#if data.prev}
				<a href="/docs/{data.prev.slug}" class="pager-link">
					<span class="pager-dir mono">← Previous</span>
					<span class="pager-title">{data.prev.shortTitle}</span>
				</a>
			{/if}
		</div>
		<div class="pager-right">
			{#if data.next}
				<a href="/docs/{data.next.slug}" class="pager-link">
					<span class="pager-dir mono">Next →</span>
					<span class="pager-title">{data.next.shortTitle}</span>
				</a>
			{/if}
		</div>
	</nav>
</article>

<style>
	.doc-article, .doc-section, .doc-block { min-width: 0; max-width: 100%; }
	.doc-header { padding-bottom: 22px; border-bottom: 1px solid var(--hairline); margin-bottom: 28px; }
	.doc-preview { margin-bottom: 28px; }
	.wizard-embed-wrap { margin-bottom: 30px; min-width: 0; max-width: 100%; }
	.doc-header h1 { font-size: clamp(1.75rem, 3vw, 2.35rem); margin-bottom: 10px; }
	.doc-summary { font-size: 1.04rem; color: var(--ink-muted); max-width: 64ch; }
	.doc-sections { display: flex; flex-direction: column; gap: 34px; }
	.doc-section h2 { font-size: 1.28rem; margin-bottom: 12px; }
	.doc-p { color: var(--ink-muted); max-width: 72ch; margin-bottom: 12px; }
	.doc-block { margin-top: 14px; }
	.doc-pager { margin-top: 44px; padding-top: 22px; border-top: 1px solid var(--hairline); display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
	.pager-right { text-align: right; }
	.pager-link { min-height: 44px; display: inline-flex; flex-direction: column; gap: 3px; padding: 10px 14px; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); transition: border-color 120ms ease, background-color 120ms ease; }
	.pager-link:hover { border-color: var(--ink-primary); background-color: var(--bg-well); }
	.pager-dir { font-size: 0.76rem; color: var(--ink-subtle); }
	.pager-title { font-family: var(--font-display); font-weight: 600; font-size: 0.96rem; }
	@media (max-width: 540px) {
		.doc-pager { flex-direction: column; }
		.pager-right { text-align: left; }
		.pager-link { width: 100%; }
	}
</style>
