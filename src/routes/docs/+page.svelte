<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import PagePreviewImage from '$lib/components/PagePreviewImage.svelte';
	import { DOC_PAGES } from '$lib/data/docsContent';
	import { SITE_CONFIG } from '$lib/data/siteConfig';
	import { absoluteUrl, buildPageSchemaGraph } from '$lib/seo/schema';

	const pageTitle = 'Developer Documentation — Harmony Sovereign';
	const pageDesc =
		'Browse Harmony developer docs covering CLI quickstart, Docker, Kubernetes, hardware memory sizing, QUIC mTLS security, MCP v2, and HTTP APIs.';

	const docsIndexJsonLd = buildPageSchemaGraph({
		canonicalPath: '/docs',
		title: pageTitle,
		description: pageDesc,
		webPageType: 'CollectionPage',
		imageAlt: 'Harmony Sovereign Developer Documentation — CLI, QUIC, Sizing, MCP v2, and APIs',
		breadcrumbs: [
			{ name: 'Harmony Sovereign', path: '/' },
			{ name: 'Documentation', path: '/docs' }
		],
		extraNodes: [
			{
				'@type': 'TechArticle',
				'@id': `${absoluteUrl('/docs')}#article`,
				headline: 'Developer Documentation',
				description: pageDesc,
				url: absoluteUrl('/docs'),
				mainEntityOfPage: { '@id': `${absoluteUrl('/docs')}#webpage` },
				author: { '@id': `${SITE_CONFIG.origin}/#organization` },
				publisher: { '@id': `${SITE_CONFIG.origin}/#organization` },
				about: [
					'Decentralized LLM inference',
					'P2P QUIC layer-sliced parallelism',
					'Federated RAG',
					'Model Context Protocol'
				]
			}
		]
	});
</script>

<SeoHead
	title={pageTitle}
	description={pageDesc}
	canonicalPath="/docs"
	ogType="article"
	keywords={[
		'Harmony developer docs',
		'decentralized LLM inference docs',
		'QUIC mTLS',
		'Federated RAG API',
		'MCP v2 server',
		'hardware sizing'
	]}
	jsonLd={docsIndexJsonLd}
/>

<article class="docs-index">
	<header class="docs-header">
		<h1>Developer Documentation</h1>
		<p class="docs-lead">
			Ground-truth CLI reference, hardware sizing math, mutual-TLS QUIC security, MCP server
			configuration, and HTTP endpoints for Harmony.
		</p>
	</header>

	<div class="docs-preview">
		<PagePreviewImage
			alt="Harmony Sovereign Developer Documentation Preview"
			caption="Developer Reference Guides — CLI, Docker, Kubernetes, Sizing, QUIC mTLS, MCP v2 &amp; API"
		/>
	</div>

	<div class="guide-list">
		{#each DOC_PAGES as doc}
			<a href="/docs/{doc.slug}" class="guide-row">
				<div>
					<h2>{doc.title}</h2>
					<p>{doc.summary}</p>
				</div>
				<span class="guide-arrow mono">Read →</span>
			</a>
		{/each}
	</div>
</article>

<style>
	.docs-header {
		padding-bottom: 24px;
		border-bottom: 1px solid var(--hairline);
		margin-bottom: 24px;
	}

	.docs-preview {
		margin-bottom: 24px;
	}

	.docs-header h1 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
		margin-bottom: 10px;
	}

	.docs-lead {
		color: var(--ink-muted);
		font-size: 1.04rem;
		max-width: 62ch;
	}

	.guide-list {
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.guide-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		padding: 20px;
		border-bottom: 1px solid var(--hairline);
		transition: background-color 120ms ease;
	}

	.guide-row:last-child {
		border-bottom: 0;
	}

	.guide-row:hover {
		background-color: var(--bg-well);
	}

	.guide-row h2 {
		font-size: 1.15rem;
		margin-bottom: 4px;
	}

	.guide-row p {
		font-size: 0.92rem;
		color: var(--ink-muted);
	}

	.guide-arrow {
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--accent-mesh);
		white-space: nowrap;
	}
	@media (max-width: 600px) {
		.guide-row {
			flex-direction: column;
			align-items: flex-start;
			gap: 10px;
			padding: 16px;
		}
	}
</style>
