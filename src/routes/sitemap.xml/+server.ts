import type { RequestHandler } from './$types';
import { DOC_PAGES } from '$lib/data/docsContent';
import { SITE_CONFIG, TOP_LEVEL_ROUTES } from '$lib/data/siteConfig';

export const prerender = true;

interface SitemapUrl {
	loc: string;
	lastmod: string;
	changefreq: 'daily' | 'weekly' | 'monthly';
	priority: string;
}

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const GET: RequestHandler = () => {
	const lastmod = new Date().toISOString().split('T')[0];

	const urls: SitemapUrl[] = [
		{
			loc: `${SITE_CONFIG.origin}/`,
			lastmod,
			changefreq: 'weekly',
			priority: '1.0'
		},
		{
			loc: `${SITE_CONFIG.origin}/hardware`,
			lastmod,
			changefreq: 'weekly',
			priority: '0.9'
		},
		...TOP_LEVEL_ROUTES.map((route) => ({
			loc: `${SITE_CONFIG.origin}${route.href}`,
			lastmod,
			changefreq: 'weekly' as const,
			priority: '0.9'
		})),
		...DOC_PAGES.map((doc) => ({
			loc: `${SITE_CONFIG.origin}/docs/${doc.slug}`,
			lastmod,
			changefreq: 'weekly' as const,
			priority: '0.8'
		}))
	];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map(
			(item) =>
				`  <url>\n    <loc>${escapeXml(item.loc)}</loc>\n    <lastmod>${item.lastmod}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>`
		),
		'</urlset>',
		''
	].join('\n');

	console.info(`[sitemap.xml] Prerendered ${urls.length} URLs (lastmod: ${lastmod})`);

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
