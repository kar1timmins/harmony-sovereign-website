<script lang="ts">
	import { onMount } from 'svelte';
	import DocsShell from '$lib/components/DocsShell.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import HardwarePoolSimulator from '$lib/components/HardwarePoolSimulator.svelte';
	import { parsePlannerQuery, type PlannerQueryState } from '$lib/hardware-planner';
	import { buildPageSchemaGraph, absoluteUrl } from '$lib/seo/schema';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	let initialState = $state<PlannerQueryState | null>(null);

	onMount(() => {
		if (typeof window !== 'undefined' && window.location.search) {
			initialState = parsePlannerQuery(new URLSearchParams(window.location.search));
		}
	});

	const pageTitle = 'Full Capacity & Replica Planner — Harmony Sovereign';
	const pageDesc =
		'Size homogeneous fleets, mixed GPU/CPU clusters, per-node layer shards, storage budgets, and replica layouts with exact harmony scan math.';

	const jsonLd = buildPageSchemaGraph({
		canonicalPath: '/hardware',
		title: pageTitle,
		description: pageDesc,
		imageAlt: 'Harmony Sovereign Full Capacity, Shard & Replica Hardware Planner',
		breadcrumbs: [
			{ name: 'Harmony Sovereign', path: '/' },
			{ name: 'Documentation', path: '/docs' },
			{ name: 'Hardware Planner', path: '/hardware' }
		],
		extraNodes: [
			{
				'@type': 'WebApplication',
				'@id': `${absoluteUrl('/hardware')}#planner`,
				name: 'Harmony Capacity & Replica Planner',
				applicationCategory: 'DeveloperApplication',
				operatingSystem: 'Any',
				url: absoluteUrl('/hardware'),
				description: pageDesc,
				publisher: { '@id': `${SITE_CONFIG.origin}/#organization` }
			}
		]
	});
</script>

<SeoHead
	title={pageTitle}
	description={pageDesc}
	canonicalPath="/hardware"
	ogType="article"
	keywords={[
		'harmony capacity planner',
		'LLM VRAM RAM calculator',
		'pipeline shard planner',
		'multi-node replica sizing',
		'harmony scan'
	]}
	{jsonLd}
/>

<DocsShell>
	<article class="planner-article">
		<header class="page-header">
			<div class="header-meta">
				<span class="eyebrow mono">/hardware</span>
				<a href="/docs/hardware-sizing" class="back-link mono">Sizing Math Reference ↗</a>
			</div>
			<h1>Full Capacity &amp; Replica Planner</h1>
			<p class="page-lead">
				Model preset devices, identical edge fleets, or mixed GPU + laptop clusters. Calculations
				mirror <code>harmony scan</code> (2 GB OS RAM + 350 MB GPU display reserves, 1.20× pipeline
				overhead, and Tantivy/TurboQuant RAG storage budgets).
			</p>
		</header>

		<HardwarePoolSimulator {initialState} embedded={true} />

		<nav class="doc-pager" aria-label="Documentation pagination">
			<div>
				<a href="/docs/hardware-sizing" class="pager-link">
					<span class="pager-dir mono">← Previous</span>
					<span class="pager-title">Hardware Sizing</span>
				</a>
			</div>
			<div class="pager-right">
				<a href="/docs/quic-security" class="pager-link">
					<span class="pager-dir mono">Next →</span>
					<span class="pager-title">QUIC &amp; Security</span>
				</a>
			</div>
		</nav>
	</article>
</DocsShell>

<style>
	.planner-article { min-width: 0; max-width: 100%; }
	.page-header { padding-bottom: 22px; border-bottom: 1px solid var(--hairline); margin-bottom: 26px; }
	.header-meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
	.eyebrow { font-size: 0.78rem; font-weight: 600; color: var(--accent-mesh); }
	.back-link { font-size: 0.78rem; color: var(--ink-muted); text-decoration: underline; text-underline-offset: 3px; }
	.back-link:hover { color: var(--ink-primary); }
	.page-header h1 { font-size: clamp(1.75rem, 3vw, 2.35rem); margin-bottom: 10px; }
	.page-lead { font-size: 1.03rem; color: var(--ink-muted); max-width: 72ch; }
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

