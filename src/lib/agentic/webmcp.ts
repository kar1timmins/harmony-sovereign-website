import {
	scoreSearchEntries,
	type SearchIndexDocument,
	type SearchIndexEntry,
	type SearchResult
} from './search';
import {
	getHarmonyInstallCommands,
	type InstallCommandItem,
	type InstallOs,
	type InstallTarget
} from './installCommands';
import { SITE_CONFIG } from '$lib/data/siteConfig';

export type { InstallCommandItem, InstallOs, InstallTarget };
export { getHarmonyInstallCommands };

interface WebMcpToolDefinition {
	name: string;
	description: string;
	inputSchema: Record<string, unknown>;
	annotations?: Record<string, unknown>;
	execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
	registerTool?: (tool: WebMcpToolDefinition) => unknown;
	provideContext?: (context: { tools: WebMcpToolDefinition[] }) => unknown;
}

export interface HarmonySearchGlobal {
	search: (query: string, limit?: number) => Promise<SearchResult[]>;
	getInstallCommands: (target?: InstallTarget, os?: InstallOs) => InstallCommandItem[];
	getIndex: () => Promise<SearchIndexEntry[]>;
	webmcpSupported: boolean;
	modelContextHost: 'navigator.modelContext' | 'document.modelContext' | null;
	registeredTools: string[];
}

declare global {
	interface Window {
		__HARMONY_SEARCH__?: HarmonySearchGlobal;
	}
}

let cachedEntriesPromise: Promise<SearchIndexEntry[]> | null = null;
let initialized = false;

export async function loadSearchIndex(): Promise<SearchIndexEntry[]> {
	if (typeof window === 'undefined') return [];
	if (!cachedEntriesPromise) {
		cachedEntriesPromise = fetch('/search-index.json', {
			headers: { Accept: 'application/json' }
		})
			.then(async (res) => {
				if (!res.ok) {
					throw new Error(`Failed to fetch /search-index.json: ${res.status}`);
				}
				const doc = (await res.json()) as SearchIndexDocument;
				return Array.isArray(doc.entries) ? doc.entries : [];
			})
			.catch(() => {
				cachedEntriesPromise = null;
				return [];
			});
	}
	return cachedEntriesPromise;
}

export async function searchHarmonyDocs(query: string, limit = 8): Promise<SearchResult[]> {
	const entries = await loadSearchIndex();
	return scoreSearchEntries(entries, query, limit);
}

function detectModelContext(): {
	host: 'navigator.modelContext' | 'document.modelContext' | null;
	context: ModelContextLike | null;
} {
	if (typeof navigator !== 'undefined') {
		const navCtx = (navigator as unknown as { modelContext?: ModelContextLike }).modelContext;
		if (
			navCtx &&
			(typeof navCtx.registerTool === 'function' || typeof navCtx.provideContext === 'function')
		) {
			return { host: 'navigator.modelContext', context: navCtx };
		}
	}
	if (typeof document !== 'undefined') {
		const docCtx = (document as unknown as { modelContext?: ModelContextLike }).modelContext;
		if (
			docCtx &&
			(typeof docCtx.registerTool === 'function' || typeof docCtx.provideContext === 'function')
		) {
			return { host: 'document.modelContext', context: docCtx };
		}
	}
	return { host: null, context: null };
}

export function initAgenticSearch(): HarmonySearchGlobal | null {
	if (typeof window === 'undefined') return null;
	if (initialized && window.__HARMONY_SEARCH__) {
		return window.__HARMONY_SEARCH__;
	}
	initialized = true;

	const { host, context } = detectModelContext();
	const registeredTools: string[] = [];

	const tools: WebMcpToolDefinition[] = [
		{
			name: 'search_harmony_docs',
			description:
				'Search Harmony Sovereign documentation for decentralized LLM inference, P2P QUIC mTLS, Federated RAG, agentic workloads (MCP v2, A2A, OpenAI function/tool calling, Starlark deep research), hardware sizing, and HTTP APIs.',
			inputSchema: {
				type: 'object',
				properties: {
					query: {
						type: 'string',
						description: 'Search query (e.g., "QUIC mTLS", "hardware sizing", "docker compose")'
					},
					limit: {
						type: 'integer',
						minimum: 1,
						maximum: 20,
						default: 5,
						description: 'Maximum number of ranked documentation results to return'
					}
				},
				required: ['query']
			},
			annotations: { readOnlyHint: true },
			execute: async (args) => {
				const query = typeof args?.query === 'string' ? args.query : '';
				const rawLimit = typeof args?.limit === 'number' ? args.limit : 5;
				const limit = Math.min(20, Math.max(1, Math.floor(rawLimit)));
				const results = await searchHarmonyDocs(query, limit);
				const payload = {
					query,
					total: results.length,
					results: results.map((r) => ({
						title: r.title,
						url: `${SITE_CONFIG.origin}${r.url}`,
						category: r.category,
						summary: r.summary,
						keywords: r.keywords,
						score: r.score
					}))
				};
				return {
					content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
					...payload
				};
			}
		},
		{
			name: 'get_harmony_install_commands',
			description:
				'Return exact install and launch commands for Harmony CLI binaries, PyPI (harmony-sovereign), npm SDK (@harmony-sovereign/sdk), MCP server (@harmony-sovereign/mcp-server), Rust Cargo, and Docker.',
			inputSchema: {
				type: 'object',
				properties: {
					target: {
						type: 'string',
						enum: ['all', 'cli', 'python', 'sdk', 'mcp', 'rust', 'docker'],
						default: 'all'
					},
					os: {
						type: 'string',
						enum: ['all', 'linux', 'macos', 'windows'],
						default: 'all'
					}
				}
			},
			annotations: { readOnlyHint: true },
			execute: (args) => {
				const target = (typeof args?.target === 'string' ? args.target : 'all') as InstallTarget;
				const os = (typeof args?.os === 'string' ? args.os : 'all') as InstallOs;
				const commands = getHarmonyInstallCommands(target, os);
				const payload = { target, os, commands };
				return {
					content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
					...payload
				};
			}
		}
	];

	if (context) {
		try {
			if (typeof context.registerTool === 'function') {
				for (const tool of tools) {
					context.registerTool(tool);
					registeredTools.push(tool.name);
				}
			} else if (typeof context.provideContext === 'function') {
				context.provideContext({ tools });
				for (const tool of tools) {
					registeredTools.push(tool.name);
				}
			}
		} catch {
			// Ignore duplicate/unsupported WebMCP registration errors across browser builds
		}
	}

	const api: HarmonySearchGlobal = {
		search: searchHarmonyDocs,
		getInstallCommands: getHarmonyInstallCommands,
		getIndex: loadSearchIndex,
		webmcpSupported: Boolean(context),
		modelContextHost: host,
		registeredTools
	};

	window.__HARMONY_SEARCH__ = api;
	return api;
}

