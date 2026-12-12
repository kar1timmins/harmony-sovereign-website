import type { RequestHandler } from '@sveltejs/kit';
import {
	HARMONY_RELEASE_TAG_URL,
	HARMONY_RELEASE_VERSION,
	HARMONY_REPO_BASE,
	HARMONY_SHA256SUMS_URL,
	getPlatformDownload
} from '$lib/downloads';
import { buildLlmsFullTxt } from '$lib/agentic/llmsTxt';

export const prerender = true;

export const GET: RequestHandler = () => {
	const body = buildLlmsFullTxt({
		releaseVersion: HARMONY_RELEASE_VERSION,
		repoBase: HARMONY_REPO_BASE,
		releaseTagUrl: HARMONY_RELEASE_TAG_URL,
		sha256sumsUrl: HARMONY_SHA256SUMS_URL,
		getPlatformDownload
	});

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
