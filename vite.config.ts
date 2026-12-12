import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';

function sitemapSummaryPlugin(): Plugin {
	return {
		name: 'sitemap-build-summary',
		apply: 'build',
		async closeBundle() {
			const fsSpecifier = 'node:fs';
			const pathSpecifier = 'node:path';
			const fs = (await import(/* @vite-ignore */ fsSpecifier)) as {
				existsSync: (p: string) => boolean;
				readFileSync: (p: string, enc: string) => string;
			};
			const path = (await import(/* @vite-ignore */ pathSpecifier)) as {
				resolve: (...segments: string[]) => string;
			};
			const sitemapPath = path.resolve('build', 'sitemap.xml');
			if (!fs.existsSync(sitemapPath)) return;
			const xml = fs.readFileSync(sitemapPath, 'utf8');
			const locs: string[] = [];
			const locRe = /<loc>(.*?)<\/loc>/g;
			let match: RegExpExecArray | null;
			while ((match = locRe.exec(xml)) !== null) {
				locs.push(match[1]);
			}
			const lastmod = xml.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? 'unknown';
			console.log(
				`\n[sitemap.xml] Wrote ${locs.length} routes to build/sitemap.xml (lastmod ${lastmod}):`
			);
			for (const loc of locs) {
				console.log(`  - ${loc}`);
			}
		}
	};
}

const nodeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
	?.env;
const harmonyReleaseVersion =
	nodeEnv?.HARMONY_RELEASE_VERSION?.trim() ||
	nodeEnv?.VITE_HARMONY_RELEASE_VERSION?.trim() ||
	'v0.1.0';

export default defineConfig({
	define: {
		'process.env.HARMONY_RELEASE_VERSION': JSON.stringify(harmonyReleaseVersion),
		'import.meta.env.VITE_HARMONY_RELEASE_VERSION': JSON.stringify(harmonyReleaseVersion)
	},
	plugins: [sveltekit(), sitemapSummaryPlugin()]
});


