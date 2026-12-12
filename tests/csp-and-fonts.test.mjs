import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import config from '../svelte.config.js';

const ROOT = resolve(import.meta.dirname, '..');

test('app.html self-hosts fonts and sets referrer policy with zero Google Fonts leaks', () => {
	const appHtml = readFileSync(join(ROOT, 'src/app.html'), 'utf8');
	assert.ok(!appHtml.includes('fonts.googleapis.com'), 'app.html must not load fonts.googleapis.com');
	assert.ok(!appHtml.includes('fonts.gstatic.com'), 'app.html must not load fonts.gstatic.com');
	assert.ok(
		appHtml.includes('<meta name="referrer" content="strict-origin-when-cross-origin" />'),
		'app.html must declare strict-origin-when-cross-origin referrer policy'
	);

	const appCss = readFileSync(join(ROOT, 'src/app.css'), 'utf8');
	for (const pkg of [
		'@fontsource/ibm-plex-mono/400.css',
		'@fontsource/ibm-plex-mono/500.css',
		'@fontsource/ibm-plex-mono/600.css',
		'@fontsource/instrument-sans/400.css',
		'@fontsource/instrument-sans/500.css',
		'@fontsource/instrument-sans/600.css',
		'@fontsource/instrument-sans/700.css',
		'@fontsource/space-grotesk/500.css',
		'@fontsource/space-grotesk/600.css',
		'@fontsource/space-grotesk/700.css'
	]) {
		assert.ok(appCss.includes(`@import '${pkg}';`), `src/app.css must import self-hosted font ${pkg}`);
	}
});

test('svelte.config.js enables strict hash CSP and static/_headers sets clickjacking & referrer headers', () => {
	assert.equal(config.kit?.csp?.mode, 'hash');
	assert.deepEqual(config.kit?.csp?.directives, {
		'default-src': ['self'],
		'script-src': ['self'],
		'style-src': ['self', 'unsafe-inline'],
		'img-src': ['self', 'data:'],
		'font-src': ['self'],
		'connect-src': ['self'],
		'object-src': ['none'],
		'base-uri': ['self'],
		'form-action': ['self']
	});

	const headersPath = join(ROOT, 'static/_headers');
	assert.ok(existsSync(headersPath), 'static/_headers must exist for Cloudflare/Netlify hosts');
	const headers = readFileSync(headersPath, 'utf8');
	assert.ok(headers.includes("frame-ancestors 'none'"));
	assert.ok(headers.includes('X-Frame-Options: DENY'));
	assert.ok(headers.includes('X-Content-Type-Options: nosniff'));
	assert.ok(headers.includes('Referrer-Policy: strict-origin-when-cross-origin'));
});

test('built static site embeds CSP meta tags, bundles local woff2 fonts, and contains no external font links', () => {
	const buildDir = join(ROOT, 'build');
	assert.ok(existsSync(buildDir), 'build/ directory must exist (run pnpm build first)');

	const indexHtml = readFileSync(join(buildDir, 'index.html'), 'utf8');
	assert.ok(
		indexHtml.includes('<meta http-equiv="content-security-policy"'),
		'built index.html must contain SvelteKit hash CSP meta tag'
	);
	assert.ok(!indexHtml.includes('fonts.googleapis.com'));
	assert.ok(!indexHtml.includes('fonts.gstatic.com'));
	assert.ok(existsSync(join(buildDir, '_headers')), 'build/_headers must be copied from static/');

	const assetsDir = join(buildDir, '_app/immutable/assets');
	const woff2Files = existsSync(assetsDir)
		? readdirSync(assetsDir).filter((f) => f.endsWith('.woff2'))
		: [];
	assert.ok(woff2Files.length > 0, 'bundled self-hosted .woff2 fonts must exist in build/_app/immutable/assets');
});
