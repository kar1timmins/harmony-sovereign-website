export interface SearchIndexEntry {
	id: string;
	title: string;
	url: string;
	category: 'overview' | 'docs' | 'section' | 'model' | 'api' | 'package';
	summary: string;
	keywords: string[];
	content: string;
}

export interface SearchIndexDocument {
	version: string;
	site: string;
	generatedAt: string;
	entries: SearchIndexEntry[];
}

export interface SearchResult extends SearchIndexEntry {
	score: number;
	matchedTerms: string[];
}

export const SEARCH_STOPWORDS = new Set<string>([
	'a',
	'about',
	'above',
	'after',
	'again',
	'all',
	'am',
	'an',
	'and',
	'any',
	'are',
	'as',
	'at',
	'be',
	'because',
	'been',
	'before',
	'being',
	'below',
	'between',
	'both',
	'but',
	'by',
	'can',
	'could',
	'did',
	'do',
	'does',
	'doing',
	'down',
	'during',
	'each',
	'few',
	'for',
	'from',
	'further',
	'had',
	'has',
	'have',
	'having',
	'he',
	'her',
	'here',
	'hers',
	'herself',
	'him',
	'himself',
	'his',
	'how',
	'i',
	'if',
	'in',
	'into',
	'is',
	'it',
	'its',
	'itself',
	'just',
	'me',
	'more',
	'most',
	'my',
	'myself',
	'no',
	'nor',
	'not',
	'now',
	'of',
	'off',
	'on',
	'once',
	'only',
	'or',
	'other',
	'our',
	'ours',
	'ourselves',
	'out',
	'over',
	'own',
	'same',
	'she',
	'should',
	'so',
	'some',
	'such',
	'than',
	'that',
	'the',
	'their',
	'theirs',
	'them',
	'themselves',
	'then',
	'there',
	'these',
	'they',
	'this',
	'those',
	'through',
	'to',
	'too',
	'under',
	'until',
	'up',
	'use',
	'using',
	'very',
	'was',
	'we',
	'were',
	'what',
	'when',
	'where',
	'which',
	'while',
	'who',
	'whom',
	'why',
	'will',
	'with',
	'would',
	'you',
	'your',
	'yours',
	'yourself',
	'yourselves'
]);

export function slugifyHeading(heading: string): string {
	return heading
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function tokenizeQuery(rawQuery: string): string[] {
	const cleaned = rawQuery
		.toLowerCase()
		.replace(/[^a-z0-9._:/-]+/g, ' ')
		.trim();
	if (!cleaned) return [];

	const allTokens = cleaned
		.split(/\s+/)
		.flatMap((token) => {
			const parts = token.split(/[/:._-]+/).filter((p) => p.length >= 2);
			return parts.length > 1 ? [token, ...parts] : [token];
		})
		.filter((t) => t.length > 0);

	const unique = Array.from(new Set(allTokens));
	const filtered = unique.filter((t) => !SEARCH_STOPWORDS.has(t));
	return filtered.length > 0 ? filtered : unique;
}

export function scoreSearchEntries(
	entries: SearchIndexEntry[],
	rawQuery: string,
	limit = 8
): SearchResult[] {
	const normalizedQuery = rawQuery.trim().toLowerCase();
	if (!normalizedQuery) return [];

	const tokens = tokenizeQuery(normalizedQuery);
	if (tokens.length === 0) return [];

	const scored: SearchResult[] = [];

	for (const entry of entries) {
		const titleLower = entry.title.toLowerCase();
		const summaryLower = entry.summary.toLowerCase();
		const keywordsLower = entry.keywords.map((k) => k.toLowerCase());
		const keywordsJoined = keywordsLower.join(' ');
		const contentLower = entry.content.toLowerCase();
		const urlLower = entry.url.toLowerCase();

		let score = 0;
		const matchedTerms = new Set<string>();

		if (titleLower.includes(normalizedQuery)) {
			score += 24;
		}
		if (keywordsLower.some((k) => k === normalizedQuery)) {
			score += 20;
		} else if (keywordsJoined.includes(normalizedQuery)) {
			score += 12;
		}
		if (summaryLower.includes(normalizedQuery)) {
			score += 10;
		}

		for (const token of tokens) {
			let tokenMatched = false;

			if (titleLower.includes(token)) {
				score += titleLower === token ? 14 : 10;
				tokenMatched = true;
			}

			if (keywordsLower.some((k) => k === token)) {
				score += 9;
				tokenMatched = true;
			} else if (keywordsJoined.includes(token)) {
				score += 6;
				tokenMatched = true;
			}

			if (summaryLower.includes(token)) {
				score += 4;
				tokenMatched = true;
			}

			if (urlLower.includes(token)) {
				score += 3;
				tokenMatched = true;
			}

			if (contentLower.includes(token)) {
				score += 2;
				tokenMatched = true;
			}

			if (tokenMatched) {
				matchedTerms.add(token);
			}
		}

		if (score > 0) {
			if (matchedTerms.size === tokens.length && tokens.length > 1) {
				score += 8;
			}
			if (entry.category === 'docs') {
				score += 2;
			}
			scored.push({
				...entry,
				score,
				matchedTerms: Array.from(matchedTerms)
			});
		}
	}

	scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
	return scored.slice(0, Math.max(1, limit));
}
