<script lang="ts">
	interface Props {
		embedded?: boolean;
	}

	let { embedded = false }: Props = $props();

	type MachineView = 'host' | 'join';
	type WizardStepId = 1 | 2 | 3 | 4;
	type BinaryVariant = './ai-swarm' | '.\\ai-swarm.exe' | '.\\target\\release\\ai-swarm.exe';

	let machine = $state<MachineView>('host');
	let step = $state<WizardStepId>(1);
	let binaryName = $state<BinaryVariant>('./ai-swarm');
	let copied = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	let shellPrompt = $derived(binaryName === './ai-swarm' ? `$ ${binaryName}` : `PS> ${binaryName}`);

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

	let steps = $derived<StepSpec[]>([
		{
			id: 1,
			label: '1. Launch & Hardware Scan',
			hostTitle: 'Run the binary with zero flags to scan your machine',
			hostExplain:
				'Run ./ai-swarm (after chmod +x ai-swarm) on macOS/Linux, or .\\ai-swarm.exe in PowerShell. It detects CPU cores, free RAM, and GPUs while reserving 350 MB VRAM for display.',
			hostTerminal: [
				shellPrompt,
				'  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]   (750ms · NO_COLOR supported)',
				'=== Detected Hardware ===',
				'CPU: 8 cores | RAM: 16384 MB free / 16384 MB total',
				'GPUs: NVIDIA GeForce GTX 1070 (8192 MB total, 7842 MB usable)'
			],
			joinTitle: 'Launch on a second machine on the same Wi-Fi',
			joinExplain:
				'Run the same binary with zero flags on Machine 2. It prints its detected hardware before asking whether to create or join a swarm.',
			joinTerminal: [
				shellPrompt,
				'  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]',
				'=== Detected Hardware ===',
				'CPU: 10 cores | RAM: 24576 MB free / 24576 MB total',
				'GPUs: Apple Silicon Unified Memory'
			]
		},
		{
			id: 2,
			label: '2. [Step 1/3] Swarm Role',
			hostTitle: 'Create a new Swarm (Gateway + Worker)',
			hostExplain:
				'Choose [1] to generate ~/.ai-swarm/identity.key and cluster.secret, bind UDP 0.0.0.0:7777 (auto-incrementing to 7778+ if busy), and act as the local gateway.',
			hostTerminal: [
				'[Step 1/3] Swarm Role',
				'  [1] Create a new Swarm (Gateway + Worker)  [default]',
				'  [2] Join an existing Swarm (Worker only)',
				'Select role [1/2] (default: 1) > 1',
				'  ✓ Generated ~/.ai-swarm/identity.key & cluster.secret'
			],
			joinTitle: 'Join an existing Swarm with the swarm:// URI',
			joinExplain:
				'Choose [2] Worker only and paste the swarm:// URI printed by Machine 1. Machine 2 pins the host certificate hash automatically.',
			joinTerminal: [
				'[Step 1/3] Swarm Role',
				'  [1] Create a new Swarm (Gateway + Worker)  [default]',
				'  [2] Join an existing Swarm (Worker only)',
				'Select role [1/2] (default: 1) > 2',
				'Paste swarm://<PEER_ID>@<HOST>:<PORT>?token=<SECRET> (or PEER_ID@HOST:PORT) > swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8',
				'  ✓ Pinned PeerId 7f9a4c...81e2 · QUIC mTLS handshake OK'
			]
		},
		{
			id: 3,
			label: '3. [Step 2–3/3] Model & Preset',
			hostTitle: 'Pick model weights, layer slice & resource allocation',
			hostExplain:
				'Point to a local model folder (auto-resolving tokenizer.json) or Hugging Face repo, choose auto layers, and select [1] Balanced (50% RAM / 80% VRAM). Saved to ~/.ai-swarm/config.toml.',
			hostTerminal: [
				'[Step 2/3] Model Weights & Layer Slice',
				'  [1] Local model directory or file (Safetensors / GGUF)',
				'  [2] Download from Hugging Face  [default]',
				'Select model source [1/2] (default: 2) > 1',
				'Path to local model directory or .safetensors/.gguf file > ./models/qwen_2_5_14b',
				'  Layer Slice Assignment:',
				'    [1] auto (auto-assign & live-split across nodes)  [default]',
				'    [2] Custom layer range (e.g. 0-14 or 14-28)',
				'Select layers [1/2] (default: 1) > 1',
				'[Step 3/3] Resource Allocation',
				'  [1] Balanced (8.0 GB RAM, 6.1 GB VRAM)  [default]',
				'  [2] Maximum  (12.0 GB RAM, 6.9 GB VRAM)',
				'  [3] Custom GB limits',
				'Select allocation [1-3] (default: 1) > 1'
			],
			joinTitle: 'Auto-claim uncovered layers & save config.toml',
			joinExplain:
				'Machine 2 selects auto layers to claim the remaining slice from Machine 1, picks Balanced allocation, and saves ~/.ai-swarm/config.toml.',
			joinTerminal: [
				'[Step 2/3] Model Weights & Layer Slice',
				'Select model source [1/2] (default: 2) > 1',
				'Path to local model directory or .safetensors/.gguf file > ./models/qwen_2_5_14b',
				'Select layers [1/2] (default: 1) > 1',
				'[Step 3/3] Resource Allocation',
				'  [1] Balanced (12.0 GB RAM, 0.0 GB VRAM)  [default]',
				'  [2] Maximum  (18.0 GB RAM, 0.0 GB VRAM)',
				'  [3] Custom GB limits',
				'Select allocation [1-3] (default: 1) > 1'
			]
		},
		{
			id: 4,
			label: '4. AI Swarm Ready',
			hostTitle: 'Dashboard opens & Join URI is ready for Machine 2',
			hostExplain:
				'Once /healthz is ready, AI Swarm opens http://127.0.0.1:8787/dashboard (--open) and prints the Join URI. Future runs press [Enter] to reload config.toml.',
			hostTerminal: [
				'=== AI Swarm Ready ===',
				'Dashboard: http://127.0.0.1:8787/dashboard',
				'QUIC Mesh: 0.0.0.0:7777',
				'Join URI:  swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8',
				`Next node: run \`${binaryName}\` on another terminal/machine and choose [2] Join an existing Swarm.`
			],
			joinTitle: 'Both machines pooled—full pipeline live on LAN',
			joinExplain:
				'Machine 2 connects over QUIC mTLS, hosts its assigned slice, and pools memory with Machine 1 at $0/mo cloud spend.',
			joinTerminal: [
				'=== AI Swarm Ready ===',
				'Dashboard: http://127.0.0.1:8787/dashboard',
				'QUIC Mesh: 0.0.0.0:7778',
				'  ✓ Connected to Gateway 192.168.1.42:7777 (RTT 0.8ms)',
				'  ✓ Full pipeline covered across Machine 1 + Machine 2'
			]
		}
	]);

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
					<div class="os-toggle mono" role="group" aria-label="Executable path">
						<button
							type="button"
							class="os-btn"
							class:active={binaryName === './ai-swarm'}
							onclick={() => (binaryName = './ai-swarm')}
						>
							macOS / Linux
						</button>
						<button
							type="button"
							class="os-btn"
							class:active={binaryName === '.\\ai-swarm.exe'}
							onclick={() => (binaryName = '.\\ai-swarm.exe')}
						>
							Windows
						</button>
						<button
							type="button"
							class="os-btn"
							class:active={binaryName === '.\\target\\release\\ai-swarm.exe'}
							onclick={() => (binaryName = '.\\target\\release\\ai-swarm.exe')}
						>
							Source Build
						</button>
					</div>

					<button
						type="button"
						class="copy-cmd-btn mono"
						onclick={copyLaunchCmd}
						aria-label="Copy {binaryName} launch command"
					>
						<span>{shellPrompt}</span>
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
								class:term-prompt={line.startsWith('$') || line.startsWith('PS>') || line.startsWith('===') || line.startsWith('[Step')}
								class:term-ok={line.includes('✓') || line.includes('Join URI:') || line.includes('Dashboard:')}
								class:term-choice={line.includes('[default]') || line.includes('> 1') || line.includes('> 2')}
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
	.wizard-shell { min-width: 0; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.wizard-topbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--hairline); background-color: var(--bg-well); }
	.machine-switch, .os-toggle { display: inline-flex; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); }
	.machine-btn, .os-btn { min-height: 44px; padding: 8px 12px; border: 0; background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
	.os-btn { font-size: 0.76rem; padding: 8px 10px; }
	.machine-btn.active { background-color: var(--accent-mesh); color: #ffffff; }
	.os-btn.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.launch-copy-group { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; max-width: 100%; }
	.copy-cmd-btn { min-height: 44px; display: inline-flex; align-items: center; gap: 10px; padding: 4px 6px 4px 12px; background-color: var(--bg-paper); border: 1px solid var(--hairline-strong); font-size: 0.8rem; color: var(--ink-primary); cursor: pointer; }
	.copy-pill { padding: 6px 10px; background-color: var(--ink-primary); color: var(--bg-paper); font-size: 0.74rem; font-weight: 600; }
	.copy-cmd-btn:hover .copy-pill { background-color: var(--accent-signal); }
	.step-tabs { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid var(--hairline); background-color: var(--bg-paper); }
	.wiz-tab { min-height: 44px; padding: 11px 12px; border: 0; border-right: 1px solid var(--hairline); background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); text-align: left; cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
	.wiz-tab:last-child { border-right: 0; }
	.wiz-tab.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.wizard-body { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr); gap: 24px; padding: 24px; align-items: start; min-width: 0; }
	.explain-col, .terminal-col { min-width: 0; max-width: 100%; }
	.role-label { font-size: 0.76rem; font-weight: 600; color: var(--accent-mesh); margin-bottom: 8px; }
	.explain-col h3 { font-size: 1.28rem; margin-bottom: 10px; }
	.explain-text { color: var(--ink-muted); font-size: 0.95rem; margin-bottom: 20px; }
	.step-controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
	.nav-step-btn { min-height: 44px; padding: 8px 14px; font-size: 0.86rem; }
	.nav-step-btn:disabled { opacity: 0.42; cursor: not-allowed; }
	.switch-machine-btn { min-height: 44px; padding: 8px 14px; background-color: var(--accent-mesh-soft); color: var(--accent-mesh); border: 1px solid var(--accent-mesh); font-size: 0.86rem; font-weight: 600; cursor: pointer; }
	.switch-machine-btn:hover { background-color: var(--accent-mesh); color: #ffffff; }
	.terminal-col { border: 1px solid var(--ink-primary); background-color: #111315; color: #f7f6f2; }
	.terminal-chrome { display: flex; justify-content: space-between; gap: 12px; padding: 8px 14px; border-bottom: 1px solid #2a2e33; background-color: #191c20; font-size: 0.74rem; color: #b9b3a8; }
	.terminal-screen { margin: 0; max-width: 100%; padding: 16px; font-size: 0.8rem; line-height: 1.62; overflow-x: auto; white-space: pre; }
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
	@media (max-width: 600px) {
		.section-block { padding-block: 48px; }
		.machine-switch, .launch-copy-group, .os-toggle, .copy-cmd-btn { width: 100%; }
		.machine-btn, .os-btn { flex: 1 1 50%; }
		.copy-cmd-btn { justify-content: space-between; }
	}
	@media (max-width: 520px) {
		.step-tabs { grid-template-columns: 1fr; }
		.wiz-tab { border-right: 0; border-bottom: 1px solid var(--hairline); }
		.wiz-tab:last-child { border-bottom: 0; }
	}
</style>
