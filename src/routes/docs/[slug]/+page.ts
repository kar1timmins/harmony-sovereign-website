import { error } from '@sveltejs/kit';
import { DOC_PAGES, getDocPage } from '$lib/data/docsContent';

export const prerender = true;

export function entries() {
	return DOC_PAGES.map((doc) => ({ slug: doc.slug }));
}

export function load({ params }: { params: { slug: string } }) {
	const doc = getDocPage(params.slug);
	if (!doc) {
		throw error(404, `Documentation page not found: ${params.slug}`);
	}

	const index = DOC_PAGES.findIndex((d) => d.slug === params.slug);
	const prev = index > 0 ? DOC_PAGES[index - 1] : null;
	const next = index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null;

	return {
		doc,
		prev,
		next
	};
}
