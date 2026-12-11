import type { RequestHandler } from './$types';
import { DOC_PAGES } from '$lib/data/docsContent';
import { MODEL_CATALOG } from '$lib/data/modelCatalog';
import { SITE_CONFIG, TOP_LEVEL_ROUTES } from '$lib/data/siteConfig';
import { slugifyHeading, type SearchIndexDocument, type SearchIndexEntry } from '$lib/agentic/search';

export const prerender = true;

export const GET: RequestHandler = () => {
	const entries: SearchIndexEntry[] = [
		{
			id: 'home',
			title: 'Harmony — Decentralized LLM Inference & Federated Local RAG',
			url: '/',
			category: 'overview',
			summary:
				'Pool laptops, mini-PCs, Apple Silicon Macs, and desktop GPUs over zero-CA mutual TLS 1.3 QUIC to run open-weight LLMs and private Federated RAG at $0/mo cloud spend.',
			keywords: [
				'harmony',
				'decentralized llm inference',
				'p2p quic',
				'layer slicing',
				'tensor parallelism',
				'pipeline parallelism',
				'federated rag',
				'local ai cluster',
				'openai compatible',
				'agpl-3.0'
			],
			content:
				'Zero-CA mutual TLS 1.3 over QUIC UDP 7777, CandleSliceBackend pure-Rust layer slicing, 40-byte ASWT wire framing (f16/int8), TurboQuant KV compression, RAGRoute 64-bit LSH and 2048-bit Bloom filters, OpenAI gateway on 127.0.0.1:8787, MCP v2 server.'
		},
		{
			id: 'hardware-planner',
			title: 'Full Capacity & Replica Planner (/hardware)',
			url: '/hardware',
			category: 'overview',
			summary:
				'Full-featured cluster sizing planner supporting Preset Clusters, Quick Fleets, Mixed Nodes (+ Add Node), per-node layer shard breakdowns, storage budgets, and launch commands.',
			keywords: [
				'hardware planner',
				'capacity calculator',
				'ram',
				'vram',
				'storage',
				'shards',
				'replicas',
				'qwen2.5',
				'llama 3.3 70b',
				'balanced',
				'light',
				'dedicated'
			],
			content:
				'Compute pipeline_mem_gb = weight_gb * 1.20 across laptops, mini-PCs, Macs, and desktop GPUs while reserving 2048 MB OS RAM and 350 MB display VRAM.'
		},
		{
			id: 'home-agentic-workloads',
			title: 'Agentic Workloads: Local Reasoning + External Action (MCP v2, A2A & Tool Calling)',
			url: '/#agentic-workloads',
			category: 'overview',
			summary:
				'Orchestrate outbound OpenAI JSON function/tool calling (SearXNG, Brave, Tavily, SQL), inbound MCP v2 & Starlark deep research (/v1/research/deep), and air-gapped A2A peer workflows with HARMONY_RECEIPTS_PATH.',
			keywords: [
				'agentic',
				'agentic workloads',
				'mcp',
				'mcp v2',
				'a2a',
				'tool calling',
				'function calling',
				'starlark',
				'web search',
				'searxng',
				'brave',
				'tavily',
				'harmony_gateway_url',
				'harmony_receipts_path',
				'air-gapped'
			],
			content:
				'User Prompt -> Harmony Local Inference & Federated RAG <-> MCP v2 / OpenAI Tool Calls -> External Web Search / Third-Party APIs / A2A Peers. The core harmony daemon (node-daemon) and harmony-node make zero unsolicited outbound network calls by default. Connect Claude Desktop, Cursor, Cline, and Windsurf via npx -y @harmony-sovereign/mcp-server with HARMONY_GATEWAY_URL=http://127.0.0.1:8787.'
		},
		{
			id: 'architecture-agentic-workloads',
			title: 'Architecture: Agentic Boundary, Outbound Tool Calling, MCP v2 & A2A',
			url: '/architecture#agentic-workloads',
			category: 'section',
			summary:
				'How Harmony combines air-gapped local inference and Federated RAG with explicit SDK/MCP gateway action, Starlark recursive workflows, and cryptographic execution receipts.',
			keywords: [
				'agentic',
				'mcp',
				'a2a',
				'tool calling',
				'function calling',
				'starlark',
				'web search',
				'harmony-node',
				'receipts'
			],
			content:
				'Outbound Function Calling via /v1/chat/completions, Inbound MCP v2 stdio and Streamable HTTP /mcp, Starlark /v1/research/deep, A2A /.well-known/agent.json and /v1/a2a/tasks, HARMONY_RECEIPTS_PATH.'
		},
		{
			id: 'home-editions',
			title: 'Licensing: Home & Open Source (AGPL-3.0) vs. Office & Enterprise',
			url: '/#editions',
			category: 'overview',
			summary:
				'Free forever for personal home labs, research, and open-source projects under AGPL-3.0-only, or commercial exemption under COMMERCIAL.md for office and proprietary production.',
			keywords: [
				'agpl-3.0',
				'commercial.md',
				'cla.md',
				'licensing',
				'enterprise',
				'sso',
				'oidc',
				'saml',
				'hsm',
				'sbom'
			],
			content:
				'Dual-licensed runtime, wire protocol, TypeScript/Python SDKs, and MCP server. Enterprise edition adds OIDC/SAML RBAC, PKCS#11 HSM keys, FinOps export, and 24x7 SLAs.'
		},
		{
			id: 'docs-index',
			title: 'Harmony Developer Documentation',
			url: '/docs',
			category: 'docs',
			summary:
				'Complete reference for CLI quickstart, Docker & Compose, Kubernetes, hardware sizing math, QUIC mTLS security, MCP v2 integration, and OpenAI-compatible HTTP endpoints.',
			keywords: [
				'developer docs',
				'documentation',
				'cli',
				'docker',
				'kubernetes',
				'quic',
				'mtls',
				'mcp',
				'api reference'
			],
			content: DOC_PAGES.map((d) => `${d.title}: ${d.summary}`).join(' ')
		},
		...TOP_LEVEL_ROUTES.filter((r) => r.href !== '/docs').map((r) => ({
			id: `route-${r.href.slice(1)}`,
			title: `${r.label}: ${r.title}`,
			url: r.href,
			category: 'overview' as const,
			summary: r.summary,
			keywords: [r.label.toLowerCase(), r.href.slice(1), 'harmony sovereign', 'quic', 'rag'],
			content: `${r.title} ${r.summary} ${r.anchorText}`
		})),
		{
			id: 'pkg-pypi-harmony-sovereign',
			title: 'Python SDK: harmony-sovereign (PyPI)',
			url: '/#ecosystem',
			category: 'package',
			summary:
				'Install the Python SDK (`pip install harmony-sovereign`) for sync/async HarmonySovereignClient access to rag, research, cluster status, and Ed25519 receipts.',
			keywords: ['pypi', 'python', 'harmony-sovereign', 'pip install', 'sdk'],
			content: `pip install harmony-sovereign (${SITE_CONFIG.pythonUrl})`
		},
		{
			id: 'pkg-npm-sdk',
			title: 'TypeScript SDK: @harmony-sovereign/sdk (npm)',
			url: '/#ecosystem',
			category: 'package',
			summary:
				'Install the typed TypeScript/JavaScript SDK (`npm install @harmony-sovereign/sdk`) for HarmonySovereignClient rag, research, cluster status, and receipt verification.',
			keywords: ['npm', 'typescript', 'javascript', '@harmony-sovereign/sdk', 'sdk'],
			content: `npm install @harmony-sovereign/sdk (${SITE_CONFIG.npmSdkUrl})`
		},
		{
			id: 'pkg-npm-mcp',
			title: 'MCP v2 Server: @harmony-sovereign/mcp-server (npm)',
			url: '/docs/mcp-integration',
			category: 'package',
			summary:
				'Run `npx -y @harmony-sovereign/mcp-server` to connect Claude Desktop, Cursor, Windsurf, Cline, and VS Code Copilot to Harmony Federated RAG and deep research.',
			keywords: [
				'mcp',
				'mcp-server',
				'@harmony-sovereign/mcp-server',
				'claude desktop',
				'cursor',
				'windsurf',
				'cline',
				'copilot'
			],
			content: `npx -y @harmony-sovereign/mcp-server (${SITE_CONFIG.npmMcpUrl})`
		}
	];

	for (const doc of DOC_PAGES) {
		const sectionText = doc.sections
			.map((sec) => {
				const tableText = sec.table
					? sec.table.rows.map((r) => r.join(' ')).join(' ')
					: '';
				const endpointText = sec.endpoints
					? sec.endpoints.map((e) => `${e.method} ${e.path} ${e.summary}`).join(' ')
					: '';
				return `${sec.heading} ${sec.paragraphs.join(' ')} ${sec.code?.snippet ?? ''} ${tableText} ${endpointText}`;
			})
			.join(' ');

		entries.push({
			id: `doc-${doc.slug}`,
			title: doc.title,
			url: `/docs/${doc.slug}`,
			category: 'docs',
			summary: doc.summary,
			keywords: [
				doc.slug,
				doc.shortTitle.toLowerCase(),
				...doc.sections.map((s) => s.heading.toLowerCase()),
				'harmony'
			],
			content: sectionText
		});

		for (const sec of doc.sections) {
			const anchor = slugifyHeading(sec.heading);
			const tableText = sec.table
				? sec.table.rows.map((r) => r.join(' ')).join(' ')
				: '';
			const endpointText = sec.endpoints
				? sec.endpoints.map((e) => `${e.method} ${e.path} ${e.summary}`).join(' ')
				: '';

			entries.push({
				id: `doc-${doc.slug}-${anchor}`,
				title: `${doc.shortTitle}: ${sec.heading}`,
				url: `/docs/${doc.slug}#${anchor}`,
				category: sec.endpoints ? 'api' : 'section',
				summary: sec.paragraphs[0] ?? doc.summary,
				keywords: [
					doc.slug,
					doc.shortTitle.toLowerCase(),
					sec.heading.toLowerCase(),
					...(sec.endpoints ? sec.endpoints.map((e) => e.path.toLowerCase()) : [])
				],
				content: `${sec.paragraphs.join(' ')} ${sec.code?.snippet ?? ''} ${tableText} ${endpointText}`.trim()
			});
		}
	}

	for (const model of MODEL_CATALOG) {
		entries.push({
			id: `model-${model.id}`,
			title: `Model Blueprint: ${model.displayName} (${model.repoId})`,
			url: '/docs/hardware-sizing#2-pipeline-memory-replica-tiers',
			category: 'model',
			summary: `${model.summary} Working footprint: ${model.weightGb} GB, ${model.totalLayers} layers, min ${model.minRamPerNodeGb} GB per node.`,
			keywords: [
				model.id,
				model.displayName.toLowerCase(),
				model.repoId.toLowerCase(),
				model.architecture,
				model.spdxLicense.toLowerCase(),
				...model.workloads
			],
			content: `${model.repoId} ${model.spdxLicense} ${model.totalLayers} layers ${model.weightGb} GB weight ${model.fp16WeightGb} GB fp16 ${model.summary}`
		});
	}

	const payload: SearchIndexDocument = {
		version: '1.0.0',
		site: SITE_CONFIG.origin,
		generatedAt: new Date().toISOString(),
		entries
	};

	return new Response(JSON.stringify(payload, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
