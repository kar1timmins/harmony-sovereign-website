<script lang="ts">
	import { page } from '$app/state';
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	type JsonLdInput = Record<string, unknown> | Array<Record<string, unknown>>;

	interface Props {
		title: string;
		description: string;
		canonicalPath?: string;
		ogType?: 'website' | 'article';
		ogImage?: string;
		ogImageAlt?: string;
		keywords?: string[];
		jsonLd?: JsonLdInput;
	}

	let {
		title,
		description,
		canonicalPath,
		ogType = 'website',
		ogImage = `${SITE_CONFIG.origin}/og-image.png`,
		ogImageAlt = 'Harmony Sovereign — Decentralized P2P QUIC LLM Inference and Federated RAG',
		keywords = [],
		jsonLd
	}: Props = $props();

	function buildCanonicalUrl(pathInput: string): string {
		const raw = pathInput.startsWith('/') ? pathInput : `/${pathInput}`;
		if (raw === '/') return `${SITE_CONFIG.origin}/`;
		const trimmed = raw.replace(/\/+$/, '');
		return `${SITE_CONFIG.origin}${trimmed}`;
	}

	let canonicalUrl = $derived(buildCanonicalUrl(canonicalPath ?? page.url.pathname));

	let jsonLdTag = $derived.by(() => {
		if (!jsonLd) return '';
		const payload = Array.isArray(jsonLd)
			? { '@context': 'https://schema.org', '@graph': jsonLd }
			: { '@context': 'https://schema.org', ...jsonLd };
		const serialized = JSON.stringify(payload).replace(/</g, '\\u003c');
		return `<script type="application/ld+json">${serialized}</` + `script>`;
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if keywords.length > 0}
		<meta name="keywords" content={keywords.join(', ')} />
	{/if}
	<meta
		name="robots"
		content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
	/>
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:site_name" content={SITE_CONFIG.siteName} />
	<meta property="og:type" content={ogType} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:secure_url" content={ogImage} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={ogImageAlt} />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={ogImageAlt} />

	{#if jsonLdTag}
		{@html jsonLdTag}
	{/if}
</svelte:head>
