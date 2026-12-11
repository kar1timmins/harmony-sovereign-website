import { SITE_CONFIG, TOP_LEVEL_ROUTES } from '$lib/data/siteConfig';
import {
	HARMONY_RELEASE_VERSION,
	HARMONY_RELEASES_LATEST_URL,
	HARMONY_SHA256SUMS_URL,
	PREBUILT_DOWNLOAD_URLS
} from '$lib/downloads';

export interface BreadcrumbItem {
	name: string;
	path: string;
}

export interface PageSchemaOptions {
	canonicalPath: string;
	title: string;
	description: string;
	webPageType?: 'WebPage' | 'CollectionPage';
	imageAlt?: string;
	breadcrumbs?: BreadcrumbItem[];
	extraNodes?: Array<Record<string, unknown>>;
}

export function absoluteUrl(pathInput: string): string {
	const raw = pathInput.startsWith('/') ? pathInput : `/${pathInput}`;
	if (raw === '/') return `${SITE_CONFIG.origin}/`;
	return `${SITE_CONFIG.origin}${raw.replace(/\/+$/, '')}`;
}

export function buildPageSchemaGraph(opts: PageSchemaOptions): Array<Record<string, unknown>> {
	const pageUrl = absoluteUrl(opts.canonicalPath);
	const ogImageUrl = `${SITE_CONFIG.origin}/og-image.png`;
	const logoUrl = `${SITE_CONFIG.origin}/icon-512.png`;
	const primaryImageId = `${pageUrl}#primaryimage`;
	const breadcrumbId = `${pageUrl}#breadcrumb`;

	const breadcrumbs = opts.breadcrumbs ?? [];
	const hasBreadcrumbs = breadcrumbs.length > 0;

	const graph: Array<Record<string, unknown>> = [
		{
			'@type': 'Organization',
			'@id': `${SITE_CONFIG.origin}/#organization`,
			name: SITE_CONFIG.siteName,
			alternateName: SITE_CONFIG.name,
			url: `${SITE_CONFIG.origin}/`,
			email: SITE_CONFIG.licensingEmail,
			logo: {
				'@type': 'ImageObject',
				'@id': `${SITE_CONFIG.origin}/#logo`,
				url: logoUrl,
				contentUrl: logoUrl,
				width: 512,
				height: 512,
				caption: 'Harmony Sovereign Logo'
			},
			sameAs: [
				SITE_CONFIG.repoUrl,
				SITE_CONFIG.pythonUrl,
				SITE_CONFIG.npmSdkUrl,
				SITE_CONFIG.npmMcpUrl,
				SITE_CONFIG.discordUrl
			]
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE_CONFIG.origin}/#website`,
			name: SITE_CONFIG.siteName,
			alternateName: SITE_CONFIG.name,
			url: `${SITE_CONFIG.origin}/`,
			publisher: { '@id': `${SITE_CONFIG.origin}/#organization` },
			potentialAction: {
				'@type': 'SearchAction',
				target: `${SITE_CONFIG.origin}/docs?q={search_term_string}`,
				'query-input': 'required name=search_term_string'
			}
		},
		{
			'@type': 'ImageObject',
			'@id': primaryImageId,
			url: ogImageUrl,
			contentUrl: ogImageUrl,
			width: 1200,
			height: 630,
			caption:
				opts.imageAlt ??
				'Harmony Sovereign — Decentralized P2P QUIC LLM Inference and Federated RAG'
		},
		{
			'@type': 'SoftwareApplication',
			'@id': `${SITE_CONFIG.origin}/#software`,
			name: SITE_CONFIG.siteName,
			alternateName: SITE_CONFIG.name,
			applicationCategory: 'DeveloperApplication',
			operatingSystem: 'Windows x64, macOS Apple Silicon (M1-M4), Linux x86_64, Linux ARM64',
			softwareVersion: HARMONY_RELEASE_VERSION.replace(/^v/, ''),
			license: SITE_CONFIG.licenseAgplUrl,
			url: `${SITE_CONFIG.origin}/`,
			installUrl: `${SITE_CONFIG.origin}/#download-harmony`,
			downloadUrl: [HARMONY_RELEASES_LATEST_URL, ...PREBUILT_DOWNLOAD_URLS, HARMONY_SHA256SUMS_URL],
			softwareRequirements:
				'Prebuilt binaries require no Rust toolchain. Windows x64 works on CPU out of the box or with NVIDIA CUDA 12.6 drivers. macOS/Linux binaries run via chmod +x harmony && ./harmony.',
			releaseNotes: HARMONY_RELEASES_LATEST_URL,
			image: { '@id': primaryImageId },
			publisher: { '@id': `${SITE_CONFIG.origin}/#organization` },
			description:
				'Pure-Rust peer-to-peer distributed LLM inference engine and federated RAG runtime using zero-CA mutual TLS 1.3 QUIC layer slicing, ASWT wire framing, and TurboQuant KV compression. Windows PowerShell: irm https://github.com/harmony-sovereign/harmony/releases/latest/download/harmony-windows-x86_64.exe -OutFile harmony.exe; .\\harmony.exe | macOS Apple Silicon: curl -fL https://github.com/harmony-sovereign/harmony/releases/latest/download/harmony-macos-arm64 -o harmony && chmod +x harmony && ./harmony | Linux x86_64: curl -fL https://github.com/harmony-sovereign/harmony/releases/latest/download/harmony-linux-x86_64 -o harmony && chmod +x harmony && ./harmony',
			offers: [
				{
					'@type': 'Offer',
					name: 'Home & Open Source (AGPL-3.0-only)',
					price: '0',
					priceCurrency: 'USD'
				},
				{
					'@type': 'Offer',
					name: 'Office & Enterprise Commercial License (COMMERCIAL.md)',
					url: SITE_CONFIG.commercialUrl
				}
			]
		},
		{
			'@type': 'SiteNavigationElement',
			'@id': `${SITE_CONFIG.origin}/#navigation`,
			name: 'Primary Navigation',
			hasPart: TOP_LEVEL_ROUTES.map((route) => ({
				'@type': 'SiteNavigationElement',
				name: route.label,
				description: route.summary,
				url: absoluteUrl(route.href)
			}))
		},
		{
			'@type': opts.webPageType ?? 'WebPage',
			'@id': `${pageUrl}#webpage`,
			url: pageUrl,
			name: opts.title,
			description: opts.description,
			inLanguage: 'en-US',
			isPartOf: { '@id': `${SITE_CONFIG.origin}/#website` },
			about: { '@id': `${SITE_CONFIG.origin}/#software` },
			primaryImageOfPage: { '@id': primaryImageId },
			...(hasBreadcrumbs ? { breadcrumb: { '@id': breadcrumbId } } : {})
		}
	];

	if (hasBreadcrumbs) {
		graph.push({
			'@type': 'BreadcrumbList',
			'@id': breadcrumbId,
			itemListElement: breadcrumbs.map((crumb, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: crumb.name,
				item: absoluteUrl(crumb.path)
			}))
		});
	}

	if (opts.extraNodes && opts.extraNodes.length > 0) {
		graph.push(...opts.extraNodes);
	}

	return graph;
}
