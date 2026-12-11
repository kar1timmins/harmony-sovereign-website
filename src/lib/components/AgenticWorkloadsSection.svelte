<script lang="ts">
	/// <reference types="svelte" />
	import CodeCopyBlock from './CodeCopyBlock.svelte';

	interface Props {
		embedded?: boolean;
	}

	let { embedded = false }: Props = $props();

	const mcpConfigSnippet = `{
  "mcpServers": {
    "harmony": {
      "command": "npx",
      "args": ["-y", "@harmony-sovereign/mcp-server"],
      "env": {
        "HARMONY_GATEWAY_URL": "http://127.0.0.1:8787"
      }
    }
  }
}`;

	const pillars = [
		{
			num: '01',
			badge: 'OUTBOUND TOOLS',
			title: 'Outbound Function Calling & Third-Party Tools',
			body: 'Using the OpenAI-compatible /v1/chat/completions endpoint with @harmony-sovereign/sdk or harmony-sovereign (Python), local models generate structured JSON tool calls to connect to web search providers (SearXNG, Brave, Tavily), SQL databases, or external MCP servers while keeping private document context local.'
		},
		{
			num: '02',
			badge: 'INBOUND MCP V2',
			title: 'Inbound MCP v2 & Starlark Deep Research',
			body: 'External IDEs and agents (Claude Desktop, Cursor, Cline, Windsurf) connect via npx -y @harmony-sovereign/mcp-server (stdio or Streamable HTTP /mcp) to query Federated RAG (/v1/rag/query) and execute sandboxed recursive Starlark research workflows (/v1/research/deep).'
		},
		{
			num: '03',
			badge: 'A2A & SOVEREIGNTY',
			title: 'Agent-to-Agent (A2A) & Air-Gapped Boundaries',
			body: 'The core harmony runtime (node-daemon and harmony-node) makes zero unsolicited outbound network calls by default—preserving air-gapped sovereignty—while external tool access happens explicitly at the SDK/MCP gateway layer with Ed25519 WorkReceipts (--audit-log-path / HARMONY_RECEIPTS_PATH).'
		}
	];
</script>

<section
	id="agentic-workloads"
	class:section-block={!embedded}
	class:embedded-block={embedded}
	aria-labelledby="agentic-workloads-heading"
>
	<div class:container={!embedded}>
		<div class="section-header">
			<span class="eyebrow mono">AGENTIC WORKLOADS · MCP V2 · A2A · TOOL CALLING</span>
			<h2 id="agentic-workloads-heading">Agentic Workloads: Local Reasoning + External Action</h2>
			<p class="section-lead">
				Keep private weights, embeddings, and corporate documents inside an air-gapped
				<code>harmony</code> mesh while orchestrating explicit JSON tool calls, Starlark
				deep research, and A2A peer tasks at the SDK/MCP boundary.
			</p>
		</div>

		<div
			class="flow-diagram-shell"
			role="img"
			aria-label="Agentic execution flow: User Prompt to Harmony Local Inference and Federated RAG, bi-directionally linked with MCP v2 and OpenAI Tool Calls, routing explicitly to External Web Search, Third-Party APIs, and A2A Peers"
		>
			<div class="flow-chrome mono">
				<span>AGENTIC EXECUTION BOUNDARY</span>
				<span>AIR-GAPPED CORE ↔ EXPLICIT GATEWAY ACTION</span>
			</div>
			<svg viewBox="0 0 1080 208" width="100%" class="flow-svg" aria-hidden="true">
				<defs>
					<marker id="arrow-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
						<path d="M 1 1 L 9 5 L 1 9 z" fill="#111315" />
					</marker>
					<marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
						<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F766E" />
					</marker>
				</defs>
				<rect x="18" y="42" width="176" height="120" rx="2" fill="#EFECE6" stroke="#111315" stroke-width="1.6" />
				<text x="106" y="74" text-anchor="middle" class="svg-tag">INPUT</text>
				<text x="106" y="102" text-anchor="middle" class="svg-title">User Prompt</text>
				<text x="106" y="126" text-anchor="middle" class="svg-mono">IDE / CLI / App</text>
				<text x="106" y="144" text-anchor="middle" class="svg-mono">SDK or Chat UI</text>
				<line x1="194" y1="102" x2="236" y2="102" stroke="#111315" stroke-width="2" marker-end="url(#arrow-end)" />
				<rect x="240" y="28" width="276" height="148" rx="2" fill="#E0F0EE" stroke="#0F766E" stroke-width="2" />
				<text x="378" y="54" text-anchor="middle" class="svg-tag-teal">AIR-GAPPED HARMONY MESH</text>
				<text x="378" y="84" text-anchor="middle" class="svg-title-teal">Harmony Local Inference</text>
				<text x="378" y="106" text-anchor="middle" class="svg-title-teal">&amp; Federated RAG</text>
				<text x="378" y="132" text-anchor="middle" class="svg-mono-teal">QUIC mTLS · /v1/rag/query</text>
				<text x="378" y="150" text-anchor="middle" class="svg-mono-teal">Starlark /v1/research/deep</text>
				<text x="378" y="166" text-anchor="middle" class="svg-mono-teal">0 unsolicited outbound calls</text>
				<line x1="520" y1="102" x2="564" y2="102" stroke="#0F766E" stroke-width="2" marker-start="url(#arrow-teal)" marker-end="url(#arrow-teal)" />
				<rect x="568" y="28" width="238" height="148" rx="2" fill="#FBFAF7" stroke="#111315" stroke-width="1.8" />
				<text x="687" y="54" text-anchor="middle" class="svg-tag">EXPLICIT GATEWAY LAYER</text>
				<text x="687" y="84" text-anchor="middle" class="svg-title">MCP v2 / OpenAI</text>
				<text x="687" y="106" text-anchor="middle" class="svg-title">Tool Calls</text>
				<text x="687" y="132" text-anchor="middle" class="svg-mono">stdio &amp; /mcp · :8787</text>
				<text x="687" y="150" text-anchor="middle" class="svg-mono">JSON function schemas</text>
				<text x="687" y="166" text-anchor="middle" class="svg-mono">HARMONY_RECEIPTS_PATH</text>
				<line x1="806" y1="102" x2="848" y2="102" stroke="#111315" stroke-width="2" marker-end="url(#arrow-end)" />
				<rect x="852" y="28" width="210" height="148" rx="2" fill="#F6E4DD" stroke="#D94E1F" stroke-width="1.8" />
				<text x="957" y="54" text-anchor="middle" class="svg-tag-signal">CONTROLLED ACTION</text>
				<text x="957" y="84" text-anchor="middle" class="svg-title-signal">External Web Search</text>
				<text x="957" y="106" text-anchor="middle" class="svg-title-signal">/ Third-Party APIs</text>
				<text x="957" y="128" text-anchor="middle" class="svg-title-signal">/ A2A Peers</text>
				<text x="957" y="150" text-anchor="middle" class="svg-mono-signal">SearXNG · Brave · Tavily</text>
				<text x="957" y="166" text-anchor="middle" class="svg-mono-signal">SQL · /v1/a2a/tasks</text>
			</svg>
		</div>

		<div class="pillars-grid">
			{#each pillars as item}
				<article class="pillar-card">
					<div class="pillar-meta mono">
						<span>{item.num}</span>
						<span>{item.badge}</span>
					</div>
					<h3>{item.title}</h3>
					<p>{item.body}</p>
				</article>
			{/each}
		</div>

		<div class="mcp-config-grid">
			<div class="mcp-config-copy">
				<h3>Connect Claude Desktop, Cursor, Cline, or Windsurf in one config block</h3>
				<p>
					Point <code>HARMONY_GATEWAY_URL</code> at your local gateway (default
					<code>http://127.0.0.1:8787</code>) and optionally set <code>HARMONY_API_KEY</code> in
					<code>claude_desktop_config.json</code> or <code>.cursor/mcp.json</code>. Pass
					<code>--audit-log-path</code> on the gateway to emit Ed25519 <code>WorkReceipt</code>
					records verified offline via <code>HARMONY_RECEIPTS_PATH</code>.
				</p>
				<div class="mcp-links">
					<a href="/docs/mcp-integration" class="btn-secondary">Read MCP v2 Guide →</a>
					<a href="/sdks" class="btn-primary">Explore SDKs &amp; A2A Endpoints →</a>
				</div>
			</div>

			<div class="mcp-snippet-wrap">
				<CodeCopyBlock
					label="claude_desktop_config.json / .cursor/mcp.json"
					code={mcpConfigSnippet}
				/>
			</div>
		</div>
	</div>
</section>

<style>
	.section-block {
		padding-block: 68px;
		border-bottom: 1px solid var(--hairline);
	}

	.embedded-block {
		margin-block: 36px;
	}

	.section-header {
		max-width: 70ch;
		margin-bottom: 26px;
	}

	.eyebrow {
		display: inline-block;
		font-size: 0.76rem;
		font-weight: 600;
		color: var(--accent-mesh);
		margin-bottom: 8px;
	}

	.section-header h2 {
		font-size: clamp(1.6rem, 2.7vw, 2.2rem);
		margin-bottom: 10px;
	}

	.section-lead {
		color: var(--ink-muted);
		font-size: 1.02rem;
	}

	.flow-diagram-shell {
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
		margin-bottom: 26px;
		overflow-x: auto;
	}

	.flow-chrome {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px;
		padding: 8px 14px;
		border-bottom: 1px solid var(--hairline);
		background-color: var(--bg-well);
		font-size: 0.74rem;
		color: var(--ink-muted);
	}

	.flow-svg {
		display: block;
		min-width: 760px;
		height: auto;
		background-color: var(--bg-paper);
	}

	.svg-tag { font-family: var(--font-mono); font-size: 10px; font-weight: 600; fill: #6b7178; }
	.svg-tag-teal { font-family: var(--font-mono); font-size: 10px; font-weight: 600; fill: #0f766e; }
	.svg-tag-signal { font-family: var(--font-mono); font-size: 10px; font-weight: 600; fill: #b93f16; }
	.svg-title { font-family: var(--font-display); font-size: 17px; font-weight: 700; fill: #111315; }
	.svg-title-teal { font-family: var(--font-display); font-size: 17px; font-weight: 700; fill: #0f766e; }
	.svg-title-signal { font-family: var(--font-display); font-size: 16px; font-weight: 700; fill: #b93f16; }
	.svg-mono { font-family: var(--font-mono); font-size: 11px; fill: #4a4f55; }
	.svg-mono-teal { font-family: var(--font-mono); font-size: 11px; fill: #0f766e; }
	.svg-mono-signal { font-family: var(--font-mono); font-size: 11px; fill: #9a3412; }

	.pillars-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
		margin-bottom: 26px;
	}

	.pillar-card {
		padding: 22px 20px;
		border-right: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.pillar-card:last-child {
		border-right: 0;
	}

	.pillar-meta {
		display: flex;
		justify-content: space-between;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--accent-mesh);
	}

	.pillar-card h3 {
		font-size: 1.08rem;
	}

	.pillar-card p {
		font-size: 0.92rem;
		color: var(--ink-muted);
	}

	.mcp-config-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
		gap: 24px;
		align-items: center;
		padding: 22px;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-well);
	}

	.mcp-config-copy h3 {
		font-size: 1.18rem;
		margin-bottom: 10px;
	}

	.mcp-config-copy p {
		font-size: 0.93rem;
		color: var(--ink-muted);
		margin-bottom: 16px;
	}

	.mcp-links {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.mcp-snippet-wrap {
		min-width: 0;
		max-width: 100%;
	}

	@media (max-width: 920px) {
		.pillars-grid {
			grid-template-columns: 1fr;
		}

		.pillar-card {
			border-right: 0;
			border-bottom: 1px solid var(--hairline);
		}

		.pillar-card:last-child {
			border-bottom: 0;
		}

		.mcp-config-grid {
			grid-template-columns: 1fr;
			padding: 18px;
		}
	}

	@media (max-width: 600px) {
		.section-block {
			padding-block: 48px;
		}
	}
</style>

