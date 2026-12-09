<script lang="ts">
	interface WorkflowStep {
		id: number;
		shortTitle: string;
		title: string;
		summary: string;
		specLabel: string;
		details: string[];
		command: string;
	}

	const steps: WorkflowStep[] = [
		{
			id: 1,
			shortTitle: 'Link local machines',
			title: 'Zero-CA mutual TLS 1.3 over QUIC',
			summary:
				'Nodes discover peers via private LAN UDP beacons or a single pinned seed address. Every peer authenticates using its 64-character SHA-256 leaf certificate digest.',
			specLabel: 'UDP :7777 · PeerId = SHA-256(DER)',
			details: [
				'Private LAN discovery enabled by default (--lan-discovery)',
				'Pin explicit identities with --bootstrap-peers <peer-id>@<host:port>',
				'Gate cluster admission with --cluster-secret or --allowed-peers-file'
			],
			command: './ai-swarm scan --workload all-rounder --preset balanced'
		},
		{
			id: 2,
			shortTitle: 'Split layers & compress KV',
			title: 'Pure-Rust layer slicing with ASWT framing',
			summary:
				'Each machine downloads and loads only its assigned half-open layer slice [start..end). Activations cross QUIC in 40-byte zero-copy ASWT frames with TurboQuant KV compression.',
			specLabel: 'CandleSliceBackend · f16 / int8 wire · ~5× KV savings',
			details: [
				'No C++, cmake, or libclang required for the pure-Rust engine',
				'--wire-dtype f16 cuts wire traffic by 50%; int8 saves ~75%',
				'Live --rebalance-on-join splits contiguous slices when new peers arrive'
			],
			command: './ai-swarm --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto contribute'
		},
		{
			id: 3,
			shortTitle: 'Query models & local docs',
			title: 'OpenAI-compatible API + Hybrid Federated RAG',
			summary:
				'Point existing apps, SDKs, or MCP clients at 127.0.0.1:8787. Queries combine Tantivy BM25, TurboQuant 3.5-bit vectors, and RAGRoute LSH/Bloom silo pruning locally.',
			specLabel: 'POST /v1/chat/completions · POST /v1/research/deep',
			details: [
				'Drop-in OpenAI-compatible chat, SSE streaming, tools, and JSON schemas',
				'Index PDFs, markdown, code, images, and audio via --knowledge-dir',
				'Expose swarm_search_knowledge & swarm_deep_research over MCP v2'
			],
			command:
				'./ai-swarm --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --knowledge-dir ./docs serve'
		}
	];

	let activeStep = $state(1);
	let current = $derived(steps.find((s) => s.id === activeStep) ?? steps[0]);
</script>

<section id="how-it-works" class="section-block" aria-labelledby="how-heading">
	<div class="container">
		<div class="section-header">
			<h2 id="how-heading">How a swarm forms and runs on your network</h2>
			<p class="section-lead">
				Three deterministic stages turn idle RAM and VRAM across rooms into one unified model
				pipeline and document index.
			</p>
		</div>

		<div class="stepper-shell">
			<div class="step-rail" role="tablist" aria-label="Swarm execution stages">
				{#each steps as step}
					<button
						type="button"
						role="tab"
						aria-selected={activeStep === step.id}
						class="step-tab"
						class:active={activeStep === step.id}
						onclick={() => (activeStep = step.id)}
					>
						<span class="step-num mono tabular">Step {step.id}</span>
						<span class="step-name">{step.shortTitle}</span>
					</button>
				{/each}
			</div>

			<div class="step-panel" role="tabpanel">
				<div class="panel-main">
					<div class="panel-spec mono">{current.specLabel}</div>
					<h3>{current.title}</h3>
					<p class="panel-summary">{current.summary}</p>
					<ul class="detail-list">
						{#each current.details as item}
							<li>{item}</li>
						{/each}
					</ul>
					<div class="cmd-strip mono">
						<span class="cmd-prefix">$</span>
						<code>{current.command}</code>
					</div>
				</div>

				<div class="panel-diagram" aria-hidden="true">
					<svg viewBox="0 0 360 220" width="100%">
						<rect x="8" y="8" width="344" height="204" rx="3" fill="#FBF9F5" stroke="#D8D4CC" />
						{#if activeStep === 1}
							<rect x="28" y="34" width="124" height="62" rx="2" fill="#EFECE6" stroke="#111315" />
							<text x="40" y="58" class="diag-title">Node A (Seed)</text>
							<text x="40" y="76" class="diag-mono">PeerId: 7f9a...c31b</text>
							<rect x="208" y="34" width="124" height="62" rx="2" fill="#EFECE6" stroke="#111315" />
							<text x="220" y="58" class="diag-title">Node B (LAN)</text>
							<text x="220" y="76" class="diag-mono">PeerId: 4e12...88a0</text>
							<line x1="152" y1="65" x2="208" y2="65" stroke="#0F766E" stroke-width="2" />
							<rect x="78" y="130" width="204" height="54" rx="2" fill="#E0F0EE" stroke="#0F766E" />
							<text x="180" y="153" text-anchor="middle" class="diag-title" fill="#0F766E">Mutual TLS 1.3 Verified</text>
							<text x="180" y="171" text-anchor="middle" class="diag-mono" fill="#0F766E">UDP Beacon + Pinned Identity</text>
						{:else if activeStep === 2}
							<text x="28" y="34" class="diag-mono">MODEL WEIGHTS (48 LAYERS)</text>
							<rect x="28" y="48" width="96" height="54" rx="2" fill="#E0F0EE" stroke="#0F766E" />
							<text x="76" y="72" text-anchor="middle" class="diag-title" fill="#0F766E">[0..16)</text>
							<text x="76" y="90" text-anchor="middle" class="diag-mono">Laptop RAM</text>
							<rect x="132" y="48" width="96" height="54" rx="2" fill="#E0F0EE" stroke="#0F766E" />
							<text x="180" y="72" text-anchor="middle" class="diag-title" fill="#0F766E">[16..32)</text>
							<text x="180" y="90" text-anchor="middle" class="diag-mono">Mini-PC RAM</text>
							<rect x="236" y="48" width="96" height="54" rx="2" fill="#E0F0EE" stroke="#0F766E" />
							<text x="284" y="72" text-anchor="middle" class="diag-title" fill="#0F766E">[32..48)</text>
							<text x="284" y="90" text-anchor="middle" class="diag-mono">Desktop VRAM</text>
							<rect x="28" y="128" width="304" height="58" rx="2" fill="#EFECE6" stroke="#111315" />
							<text x="42" y="152" class="diag-title">ASWT 40B Zero-Copy Wire Frame</text>
							<text x="42" y="170" class="diag-mono">f16 (50% saved) · TurboQuant ~5× KV compression</text>
						{:else}
							<rect x="28" y="30" width="136" height="58" rx="2" fill="#EFECE6" stroke="#111315" />
							<text x="40" y="53" class="diag-title">OpenAI Gateway</text>
							<text x="40" y="71" class="diag-mono">127.0.0.1:8787</text>
							<rect x="196" y="30" width="136" height="58" rx="2" fill="#E0F0EE" stroke="#0F766E" />
							<text x="208" y="53" class="diag-title" fill="#0F766E">MCP v2 Server</text>
							<text x="208" y="71" class="diag-mono">stdio / /mcp</text>
							<rect x="28" y="116" width="304" height="72" rx="2" fill="#F7F6F2" stroke="#111315" />
							<text x="42" y="140" class="diag-title">RAGRoute Federated Index</text>
							<text x="42" y="158" class="diag-mono">Tantivy BM25 + 64-bit LSH + 2048-bit Bloom</text>
							<text x="42" y="174" class="diag-mono">Starlark Deep Research · Zero Cloud Egress</text>
						{/if}
					</svg>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.section-block { padding-block: 68px; border-bottom: 1px solid var(--hairline); }
	.section-header { max-width: 66ch; margin-bottom: 28px; }
	.section-header h2 { font-size: clamp(1.6rem, 2.7vw, 2.2rem); margin-bottom: 10px; }
	.section-lead { color: var(--ink-muted); font-size: 1.02rem; }
	.stepper-shell { display: grid; grid-template-columns: 280px minmax(0, 1fr); border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.step-rail { display: flex; flex-direction: column; border-right: 1px solid var(--hairline); background-color: var(--bg-well); }
	.step-tab { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 20px 18px; border: 0; border-bottom: 1px solid var(--hairline); background: transparent; text-align: left; cursor: pointer; transition: background-color 140ms ease, color 140ms ease; }
	.step-tab:last-child { border-bottom: 0; }
	.step-tab.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.step-num { font-size: 0.75rem; color: var(--ink-subtle); }
	.step-tab.active .step-num { color: #d8d4cc; }
	.step-name { font-family: var(--font-display); font-size: 1.02rem; font-weight: 600; }
	.step-panel { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr); gap: 24px; padding: 26px; align-items: center; min-width: 0; }
	.panel-main, .panel-diagram { min-width: 0; max-width: 100%; }
	.panel-spec { font-size: 0.78rem; font-weight: 500; color: var(--accent-mesh); margin-bottom: 8px; overflow-wrap: anywhere; }
	.panel-main h3 { font-size: 1.38rem; margin-bottom: 10px; }
	.panel-summary { color: var(--ink-muted); margin-bottom: 16px; }
	.detail-list { margin: 0 0 18px; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; color: var(--ink-primary); font-size: 0.93rem; }
	.cmd-strip { display: flex; align-items: center; gap: 8px; padding: 10px 12px; background-color: var(--bg-well); border: 1px solid var(--hairline); font-size: 0.8rem; max-width: 100%; overflow-x: auto; white-space: pre; }
	.cmd-prefix { color: var(--accent-signal); font-weight: 600; flex-shrink: 0; }
	.diag-title { font-family: var(--font-display); font-size: 12px; font-weight: 600; fill: #111315; }
	.diag-mono { font-family: var(--font-mono); font-size: 9.5px; fill: #4a4f55; }
	@media (max-width: 960px) {
		.stepper-shell { grid-template-columns: 1fr; }
		.step-rail { flex-direction: row; border-right: 0; border-bottom: 1px solid var(--hairline); overflow-x: auto; }
		.step-tab { flex: 1 0 180px; min-height: 54px; border-bottom: 0; border-right: 1px solid var(--hairline); }
		.step-tab:last-child { border-right: 0; }
	}
	@media (max-width: 720px) {
		.section-block { padding-block: 48px; }
		.step-panel { grid-template-columns: 1fr; padding: 18px; }
	}
</style>
