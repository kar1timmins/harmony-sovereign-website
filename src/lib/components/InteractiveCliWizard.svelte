<script lang="ts">
	interface Props {
		embedded?: boolean;
	}

	let { embedded = false }: Props = $props();

	type MachineView = 'host' | 'join';
	type WizardStepId = 1 | 2 | 3 | 4;

	let machine = $state<MachineView>('host');
	let step = $state<WizardStepId>(1);
	let binaryName = $state<'ai-swarm' | 'ai-swarm.exe'>('ai-swarm');
	let copied = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	interface StepSpec {
		id: WizardStepId;
		label: string;
		hostTitle: string;
		hostExplain: string;
		hostTerminal: string[];
		joinTitle: string;
		joinExplain: string;
		joinTerminal: string[];
	}

	const steps: StepSpec[] = [
		{
			id: 1,
			label: '1. Launch & Auto-Scan',
			hostTitle: 'Run with zero flags to scan your machine',
			hostExplain:
				'The binary detects CPU cores, free RAM, and discrete GPUs automatically—keeping 2 GB RAM and 350 MB VRAM free for your desktop.',
			hostTerminal: [
				'$ ai-swarm',
				'  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]   (750ms · NO_COLOR supported)',
				'  Hardware scan complete:',
				'  • CPU: 8 cores · RAM: 16.0 GB free',
				'  • GPU: NVIDIA GTX 1070 (8.0 GB VRAM · 350 MB display reserve)',
				'  • Saved profile: none (starting guided setup)'
			],
			joinTitle: 'Launch on a second laptop or desktop on the same Wi-Fi',
			joinExplain:
				'Download the same binary on Machine 2 and run it with zero arguments. It scans its own RAM and GPU before asking to join.',
			joinTerminal: [
				'$ ai-swarm',
				'  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]',
				'  Hardware scan complete:',
				'  • CPU: 10 cores · RAM: 24.0 GB free',
				'  • GPU: Apple Silicon Unified Memory',
				'  • LAN discovery ready on UDP :7777'
			]
		},
		{
			id: 2,
			label: '2. Role & LAN Pairing',
			hostTitle: 'Create your local swarm & copy the pairing link',
			hostExplain:
				'Machine 1 generates ~/.ai-swarm/identity.key and cluster.secret, binds UDP 0.0.0.0:7777 (auto-stepping to 7778+ if busy), and prints a one-line join URI.',
			hostTerminal: [
				'? Select node role:',
				'  > [1] Start a new swarm (Gateway + Worker)',
				'    [2] Join an existing swarm (Worker only)',
				'  ✓ Generated ~/.ai-swarm/identity.key & cluster.secret',
				'  ✓ Listening QUIC mTLS on 0.0.0.0:7777',
				'  Share this link with Machine 2:',
				'  swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8'
			],
			joinTitle: 'Paste the pairing link from Machine 1',
			joinExplain:
				'Choose Worker only and paste the swarm:// link. Machine 2 pins Machine 1’s certificate hash automatically—no CA or manual config files needed.',
			joinTerminal: [
				'? Select node role:',
				'    [1] Start a new swarm (Gateway + Worker)',
				'  > [2] Join an existing swarm (Worker only)',
				'? Paste swarm:// pairing link:',
				'  > swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8',
				'  ✓ Pinned PeerId 7f9a4c...81e2 · QUIC mTLS handshake OK'
			]
		},
		{
			id: 3,
			label: '3. Model, Slice & Preset',
			hostTitle: 'Choose your model, layer slice & Balanced preset',
			hostExplain:
				'Point to a local model folder (tokenizer.json is resolved automatically) or enter a Hugging Face repo ID. Future launches reload ~/.ai-swarm/config.toml with one [Enter] key.',
			hostTerminal: [
				'? Local model folder or HF repo ID:',
				'  > ./models/qwen_2_5_14b  (auto-detected tokenizer.json)',
				'? Layer assignment:',
				'  > [1] auto (memory-sized slice, e.g. 0-24)',
				'? Resource donation preset:',
				'  > [1] Balanced (50% RAM / 80% VRAM)',
				'  ✓ Saved ~/.ai-swarm/config.toml  ([Enter] to reuse next time)'
			],
			joinTitle: 'Auto-claim the remaining layers on Machine 2',
			joinExplain:
				'Machine 2 asks the host for the uncovered layers, downloads or loads only its half of the weights, and saves its own config.toml.',
			joinTerminal: [
				'? Layer assignment:',
				'  > [1] auto (claims remaining uncovered slice 24-48)',
				'? Resource donation preset:',
				'  > [1] Balanced (50% RAM / 80% VRAM)',
				'  ✓ Assigned layer range [24..48) · TurboQuant KV enabled',
				'  ✓ Saved ~/.ai-swarm/config.toml'
			]
		},
		{
			id: 4,
			label: '4. Dashboard + Add Machine 2',
			hostTitle: 'Gateway health check passes & opens the dashboard',
			hostExplain:
				'Once /healthz responds, the wizard opens http://127.0.0.1:8787/dashboard (--open). Add Machine 2 at any time—the cluster rebalances automatically.',
			hostTerminal: [
				'  ✓ Waiting for /healthz on 127.0.0.1:8787 ... ready (180ms)',
				'  ✓ Opening http://127.0.0.1:8787/dashboard',
				'  • Pipeline coverage: [0..24) on Machine 1 (awaiting or pooled)',
				'  • OpenAI API ready: http://127.0.0.1:8787/v1/chat/completions'
			],
			joinTitle: 'Both machines pooled—full pipeline live on your LAN',
			joinExplain:
				'Machine 2 streams activations over encrypted QUIC to Machine 1. Your work laptop now runs a larger model locally at $0/mo.',
			joinTerminal: [
				'  ✓ Connected to Gateway 192.168.1.42:7777 (RTT 0.8ms)',
				'  ✓ Full pipeline covered: [0..24) Machine 1 + [24..48) Machine 2',
				'  ✓ Ready for chat, local docs RAG & MCP clients'
			]
		}
	];

	let activeSpec = $derived(steps.find((s) => s.id === step) ?? steps[0]);

	async function copyLaunchCmd() {
		try {
			await navigator.clipboard.writeText(binaryName);
			copied = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copied = false;
			}, 1600);
		} catch {
			copied = false;
		}
	}

	function prevStep() {
		if (step > 1) step = (step - 1) as WizardStepId;
	}

	function nextStep() {
		if (step < 4) step = (step + 1) as WizardStepId;
	}
</script>

<section
	id={embedded ? undefined : 'cli-wizard'}
	class:section-block={!embedded}
	class:embedded-wizard={embedded}
	aria-labelledby={embedded ? undefined : 'wizard-heading'}
>
	<div class:container={!embedded}>
		{#if !embedded}
			<div class="section-header">
				<h2 id="wizard-heading">Zero-flag terminal setup for everyday users</h2>
				<p class="section-lead">
					Download the binary and run it with no arguments. Click through the 4-step guided
					wizard for your first host machine and second LAN laptop.
				</p>
			</div>
		{/if}

		<div class="wizard-shell">
			<div class="wizard-topbar">
				<div class="machine-switch" role="tablist" aria-label="Wizard machine view">
					<button
						type="button"
						role="tab"
						aria-selected={machine === 'host'}
						class="machine-btn"
						class:active={machine === 'host'}
						onclick={() => (machine = 'host')}
					>
						Machine 1 (Host)
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={machine === 'join'}
						class="machine-btn"
						class:active={machine === 'join'}
						onclick={() => (machine = 'join')}
					>
						Machine 2 (Join)
					</button>
				</div>

				<div class="launch-copy-group">
					<div class="os-toggle mono" role="group" aria-label="Binary filename">
						<button
							type="button"
							class="os-btn"
							class:active={binaryName === 'ai-swarm'}
							onclick={() => (binaryName = 'ai-swarm')}
						>
							macOS / Linux
						</button>
						<button
							type="button"
							class="os-btn"
							class:active={binaryName === 'ai-swarm.exe'}
							onclick={() => (binaryName = 'ai-swarm.exe')}
						>
							Windows
						</button>
					</div>

					<button
						type="button"
						class="copy-cmd-btn mono"
						onclick={copyLaunchCmd}
						aria-label="Copy {binaryName} launch command"
					>
						<span>$ {binaryName}</span>
						<span class="copy-pill">{copied ? 'Copied' : 'Copy Command'}</span>
					</button>
				</div>
			</div>

			<div class="step-tabs" role="tablist" aria-label="CLI wizard stages">
				{#each steps as item}
					<button
						type="button"
						role="tab"
						aria-selected={step === item.id}
						class="wiz-tab"
						class:active={step === item.id}
						onclick={() => (step = item.id)}
					>
						{item.label}
					</button>
				{/each}
			</div>

			<div class="wizard-body">
				<div class="explain-col">
					<div class="role-label mono">
						{machine === 'host' ? 'MACHINE 1 · GATEWAY + WORKER' : 'MACHINE 2 · LAN WORKER'}
					</div>
					<h3>{machine === 'host' ? activeSpec.hostTitle : activeSpec.joinTitle}</h3>
					<p class="explain-text">
						{machine === 'host' ? activeSpec.hostExplain : activeSpec.joinExplain}
					</p>

					<div class="step-controls">
						<button type="button" class="btn-secondary nav-step-btn" disabled={step === 1} onclick={prevStep}>
							← Previous
						</button>
						<button type="button" class="btn-primary nav-step-btn" disabled={step === 4} onclick={nextStep}>
							Next Step →
						</button>
						{#if step === 4 && machine === 'host'}
							<button
								type="button"
								class="switch-machine-btn"
								onclick={() => {
									machine = 'join';
									step = 1;
								}}
							>
								Switch to Machine 2 View →
							</button>
						{/if}
					</div>
				</div>

				<div class="terminal-col" aria-live="polite">
					<div class="terminal-chrome mono">
						<span>{machine === 'host' ? 'terminal — machine-1' : 'terminal — machine-2'}</span>
						<span>Step {step} / 4</span>
					</div>
					<pre class="terminal-screen mono">{#each (machine === 'host' ? activeSpec.hostTerminal : activeSpec.joinTerminal) as line}<span
								class="term-line"
								class:term-prompt={line.startsWith('$') || line.startsWith('?')}
								class:term-ok={line.includes('✓') || line.includes('swarm://')}
								class:term-choice={line.includes('> [')}
							>{line}</span>{'\n'}{/each}</pre>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.section-block { padding-block: 68px; border-bottom: 1px solid var(--hairline); }
	.embedded-wizard { margin-block: 18px; }
	.section-header { max-width: 66ch; margin-bottom: 28px; }
	.section-header h2 { font-size: clamp(1.6rem, 2.7vw, 2.2rem); margin-bottom: 10px; }
	.section-lead { color: var(--ink-muted); font-size: 1.02rem; }
	.wizard-shell { border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.wizard-topbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--hairline); background-color: var(--bg-well); }
	.machine-switch, .os-toggle { display: inline-flex; border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); }
	.machine-btn, .os-btn { padding: 6px 12px; border: 0; background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
	.os-btn { font-size: 0.76rem; padding: 6px 10px; }
	.machine-btn.active { background-color: var(--accent-mesh); color: #ffffff; }
	.os-btn.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.launch-copy-group { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
	.copy-cmd-btn { display: inline-flex; align-items: center; gap: 10px; padding: 4px 6px 4px 12px; background-color: var(--bg-paper); border: 1px solid var(--hairline-strong); font-size: 0.8rem; color: var(--ink-primary); cursor: pointer; }
	.copy-pill { padding: 3px 9px; background-color: var(--ink-primary); color: var(--bg-paper); font-size: 0.74rem; font-weight: 600; }
	.copy-cmd-btn:hover .copy-pill { background-color: var(--accent-signal); }
	.step-tabs { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid var(--hairline); background-color: var(--bg-paper); }
	.wiz-tab { padding: 11px 12px; border: 0; border-right: 1px solid var(--hairline); background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); text-align: left; cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
	.wiz-tab:last-child { border-right: 0; }
	.wiz-tab.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.wizard-body { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr); gap: 24px; padding: 24px; align-items: start; }
	.role-label { font-size: 0.76rem; font-weight: 600; color: var(--accent-mesh); margin-bottom: 8px; }
	.explain-col h3 { font-size: 1.28rem; margin-bottom: 10px; }
	.explain-text { color: var(--ink-muted); font-size: 0.95rem; margin-bottom: 20px; }
	.step-controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
	.nav-step-btn { padding: 8px 14px; font-size: 0.86rem; }
	.nav-step-btn:disabled { opacity: 0.42; cursor: not-allowed; }
	.switch-machine-btn { padding: 8px 14px; background-color: var(--accent-mesh-soft); color: var(--accent-mesh); border: 1px solid var(--accent-mesh); font-size: 0.86rem; font-weight: 600; cursor: pointer; }
	.switch-machine-btn:hover { background-color: var(--accent-mesh); color: #ffffff; }
	.terminal-col { border: 1px solid var(--ink-primary); background-color: #111315; color: #f7f6f2; }
	.terminal-chrome { display: flex; justify-content: space-between; gap: 12px; padding: 8px 14px; border-bottom: 1px solid #2a2e33; background-color: #191c20; font-size: 0.74rem; color: #b9b3a8; }
	.terminal-screen { margin: 0; padding: 16px; font-size: 0.8rem; line-height: 1.62; overflow-x: auto; white-space: pre; }
	.term-line { color: #d8d4cc; }
	.term-prompt { color: #f7f6f2; font-weight: 600; }
	.term-ok { color: #5eead4; }
	.term-choice { color: #fb923c; font-weight: 600; }
	@media (max-width: 900px) {
		.step-tabs { grid-template-columns: 1fr 1fr; }
		.wiz-tab:nth-child(2) { border-right: 0; }
		.wiz-tab:nth-child(1), .wiz-tab:nth-child(2) { border-bottom: 1px solid var(--hairline); }
		.wizard-body { grid-template-columns: 1fr; padding: 18px; }
	}
	@media (max-width: 520px) {
		.step-tabs { grid-template-columns: 1fr; }
		.wiz-tab { border-right: 0; border-bottom: 1px solid var(--hairline); }
		.wiz-tab:last-child { border-bottom: 0; }
	}
</style>
