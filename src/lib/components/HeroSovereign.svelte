<script lang="ts">
	import CodeCopyBlock from './CodeCopyBlock.svelte';
	import HomeSwarmCanvas from './HomeSwarmCanvas.svelte';

	type QuickstartTab = 'scan' | 'serve' | 'contribute';
	type BinaryExec = './harmony' | '.\\harmony.exe' | '.\\target\\release\\harmony.exe';

	let activeTab = $state<QuickstartTab>('scan');
	let execBin = $state<BinaryExec>('./harmony');

	let snippets = $derived<Record<QuickstartTab, { label: string; code: string; note: string }>>({
		scan: {
			label: '1. Inspect local RAM, VRAM & LAN peers',
			code: `${execBin} scan --workload coding --preset balanced`,
			note: 'Profiles usable memory (reserving 2 GB OS RAM and 350 MB display VRAM) and ranks models.'
		},
		serve: {
			label: '2. Start gateway + host auto-sized layers',
			code: `${execBin} --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --knowledge-dir ./docs serve`,
			note: 'Exposes OpenAI-compatible HTTP on 127.0.0.1:8787 and encrypted QUIC mesh on UDP :7777.'
		},
		contribute: {
			label: '3. Join a second machine on your LAN',
			code: `${execBin} --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --bootstrap-peers 192.168.1.10:7777 contribute`,
			note: 'Auto-discovers uncovered layers, downloads only its slice, and joins over mutual TLS 1.3.'
		}
	});

	let currentSnippet = $derived(snippets[activeTab]);
</script>

<section class="hero-section">
	<div class="container hero-grid">
		<div class="hero-copy">
			<h1 class="hero-title">
				Harmony Sovereign: Decentralized LLM Inference &amp; Federated RAG
			</h1>
			<p class="hero-lead">
				Pool the hardware you already own—laptops, mini-PCs, Apple Silicon Macs, and desktop
				GPUs—over encrypted QUIC to shard open-weight models and search private local documents
				with zero cloud leakage and $0/mo API bills.
			</p>

			<div class="hero-actions">
				<a href="#pool-simulator" class="btn-primary">Calculate Your Pool</a>
				<a href="/docs/quickstart" class="btn-secondary">Read Quickstart</a>
			</div>

			<div class="quickstart-box">
				<div class="quickstart-controls">
					<div class="tab-bar" role="tablist" aria-label="Quickstart CLI steps">
						<button
							type="button"
							role="tab"
							aria-selected={activeTab === 'scan'}
							class="tab-btn"
							class:active={activeTab === 'scan'}
							onclick={() => (activeTab = 'scan')}
						>
							Scan
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={activeTab === 'serve'}
							class="tab-btn"
							class:active={activeTab === 'serve'}
							onclick={() => (activeTab = 'serve')}
						>
							Serve Gateway
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={activeTab === 'contribute'}
							class="tab-btn"
							class:active={activeTab === 'contribute'}
							onclick={() => (activeTab = 'contribute')}
						>
							Add Peer
						</button>
					</div>

					<div class="exec-bar mono" role="group" aria-label="Executable path">
						<button
							type="button"
							class="exec-btn"
							class:active={execBin === './harmony'}
							onclick={() => (execBin = './harmony')}
						>
							./harmony
						</button>
						<button
							type="button"
							class="exec-btn"
							class:active={execBin === '.\\harmony.exe'}
							onclick={() => (execBin = '.\\harmony.exe')}
						>
							.\harmony.exe
						</button>
					</div>
				</div>

				<CodeCopyBlock label={currentSnippet.label} code={currentSnippet.code} compact={true} />
				<p class="snippet-note">
					{currentSnippet.note} On macOS/Linux run <code class="mono">chmod +x harmony</code> once;
					from Windows source builds use <code class="mono">.\target\release\harmony.exe</code>.
				</p>
			</div>
		</div>

		<div class="hero-visual">
			<HomeSwarmCanvas />
		</div>
	</div>
</section>

<style>
	.hero-section {
		padding-block: 56px 64px;
		border-bottom: 1px solid var(--hairline);
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.02fr) minmax(0, 1.12fr);
		gap: 44px;
		align-items: start;
	}

	.hero-copy,
	.hero-visual,
	.quickstart-box {
		min-width: 0;
		max-width: 100%;
	}

	.hero-title {
		font-size: clamp(2rem, 3.8vw, 3.2rem);
		line-height: 1.07;
		letter-spacing: -0.03em;
		margin-bottom: 18px;
	}

	.hero-lead {
		font-size: 1.08rem;
		color: var(--ink-muted);
		max-width: 54ch;
		margin-bottom: 24px;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-bottom: 28px;
	}

	.quickstart-box {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.quickstart-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
	}

	.tab-bar,
	.exec-bar {
		display: inline-flex;
		flex-wrap: wrap;
		align-self: flex-start;
		max-width: 100%;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-well);
	}

	.tab-btn,
	.exec-btn {
		min-height: 44px;
		padding: 8px 14px;
		border: 0;
		background: transparent;
		font-size: 0.84rem;
		font-weight: 600;
		color: var(--ink-muted);
		cursor: pointer;
		transition: background-color 120ms ease, color 120ms ease;
	}

	.exec-btn {
		font-size: 0.78rem;
		padding: 8px 11px;
	}

	.tab-btn.active {
		background-color: var(--ink-primary);
		color: var(--bg-paper);
	}

	.exec-btn.active {
		background-color: var(--accent-mesh);
		color: #ffffff;
	}

	.snippet-note {
		font-size: 0.84rem;
		color: var(--ink-subtle);
	}

	@media (max-width: 900px) {
		.hero-grid {
			grid-template-columns: 1fr;
			gap: 32px;
		}
	}

	@media (max-width: 540px) {
		.hero-section {
			padding-block: 32px 42px;
		}

		.hero-actions .btn-primary,
		.hero-actions .btn-secondary {
			flex: 1 1 160px;
		}

		.tab-bar,
		.exec-bar {
			display: flex;
			width: 100%;
		}

		.tab-btn,
		.exec-btn {
			flex: 1 1 auto;
			padding: 8px 10px;
			font-size: 0.8rem;
		}
	}
</style>
