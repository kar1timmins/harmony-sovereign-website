import { error } from '@sveltejs/kit';
import { DOC_PAGES, getDocPage } from '$lib/data/docsContent';

export const prerender = true;

type DocNavLink = {
	href: string;
	shortTitle: string;
};

export function entries() {
	return DOC_PAGES.map((doc) => ({ slug: doc.slug }));
}

export function load({ params }: { params: { slug: string } }) {
	const doc = getDocPage(params.slug);
	if (!doc) {
		throw error(404, `Documentation page not found: ${params.slug}`);
	}

	const index = DOC_PAGES.findIndex((d) => d.slug === params.slug);
	let prev: DocNavLink | null =
		index > 0
			? {
					href: `/docs/${DOC_PAGES[index - 1].slug}`,
					shortTitle: DOC_PAGES[index - 1].shortTitle
				}
			: null;
	let next: DocNavLink | null =
		index < DOC_PAGES.length - 1
			? {
					href: `/docs/${DOC_PAGES[index + 1].slug}`,
					shortTitle: DOC_PAGES[index + 1].shortTitle
				}
			: null;

	if (params.slug === 'hardware-sizing') {
		next = { href: '/hardware', shortTitle: 'Hardware Planner' };
	}

	if (params.slug === 'quic-security') {
		prev = { href: '/hardware', shortTitle: 'Hardware Planner' };
	}

	return {
		doc,
		prev,
		next
	};
}
