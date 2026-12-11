<script lang="ts">
	import { onMount } from 'svelte';
	import DownloadHeroBar from '$lib/components/DownloadHeroBar.svelte';
	import { detectVisitorPlatform, getPlatformDownload, type PlatformId } from '$lib/downloads';

	interface Props {
		embedded?: boolean;
	}

	let { embedded = false }: Props = $props();

	type MachineView = 'host' | 'join';
	type WizardStepId = 1 | 2 | 3 | 4;
	type WizardPlatformId = PlatformId | 'source-build';
	type TerminalToken =
		| {
				kind: 'type';
				prompt: string;
				text: string;
				charMs?: number;
				leadPauseMs?: number;
				pauseAfterMs?: number;
		  }
		| { kind: 'pause'; ms: number }
		| { kind: 'stream'; lines: string[]; lineMs?: number };

	interface StepSpec {
		id: WizardStepId;
		label: string;
		hostTitle: string;
		hostExplain: string;
		joinTitle: string;
		joinExplain: string;
	}

	const JOIN_URI = 'swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8';

	const platformTabs: { id: WizardPlatformId; label: string }[] = [
		{ id: 'windows-x64', label: 'Windows' },
		{ id: 'macos-arm64', label: 'macOS (M1–M4)' },
		{ id: 'linux-x64', label: 'Linux x86_64' },
		{ id: 'linux-x64-cuda', label: 'Linux CUDA' },
		{ id: 'linux-arm64', label: 'Linux ARM64' },
		{ id: 'source-build', label: 'Source Build' }
	];

	let machine = $state<MachineView>('host');
	let step = $state<WizardStepId>(1);
	let wizardPlatform = $state<WizardPlatformId>('windows-x64');
	let copied = $state(false);
	let reducedMotion = $state(false);
	let replayKey = $state(0);
	let renderedLines = $state<string[]>([]);
	let activePrompt = $state('');
	let activeInput = $state('');
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	let animationRunId = 0;
	let animationFrameId: number | null = null;

	let launchCommand = $derived(
		wizardPlatform === 'source-build'
			? '.\\target\\release\\harmony.exe'
			: getPlatformDownload(wizardPlatform).runCommand
	);
	let shellPrompt = $derived(launchCommand.startsWith('.\\') ? 'PS> ' : '$ ');
	let animationKey = $derived(`${step}-${machine}-${wizardPlatform}-${launchCommand}-${replayKey}`);

	const steps = $derived<StepSpec[]>([
		{
			id: 1,
			label: '1. Download & Hardware Scan',
			hostTitle: 'Run Harmony and watch nodes unify into the mesh',
			hostExplain:
				'Launch with zero flags. Harmony scans available CPU/RAM/GPU and establishes QUIC mTLS mesh links before entering guided setup.',
			joinTitle: 'Run on Machine 2 and validate join-side hardware',
			joinExplain:
				'On the second LAN machine, run the same binary. Harmony performs local hardware detection and prepares to join the existing Swarm.'
		},
		{
			id: 2,
			label: '2. [Step 1/3] Swarm Role',
			hostTitle: 'Create a new Swarm (Gateway + Worker)',
			hostExplain:
				'Choose [1] to generate ~/.harmony/identity.key and cluster.secret, bind UDP 0.0.0.0:7777 (auto-incrementing to 7778+ if busy), and act as the local gateway.',
			joinTitle: 'Join an existing Swarm with the swarm:// URI',
			joinExplain:
				'Choose [2] Worker only and paste the swarm:// URI printed by Machine 1. Machine 2 pins the host certificate hash automatically.'
		},
		{
			id: 3,
			label: '3. [Step 2–3/3] Model & Preset',
			hostTitle: 'Pick model weights, layer slice & resource allocation',
			hostExplain:
				'Point to a local model folder (auto-resolving tokenizer.json) or Hugging Face repo, choose auto layers, and select [1] Balanced (50% RAM / 80% VRAM). Saved to ~/.harmony/config.toml.',
			joinTitle: 'Auto-claim uncovered layers & save config.toml',
			joinExplain:
				'Machine 2 selects auto layers to claim the remaining slice from Machine 1, picks Balanced allocation, and saves ~/.harmony/config.toml.'
		},
		{
			id: 4,
			label: '4. Harmony Sovereign Ready (One-Time Key & Dashboard)',
			hostTitle: 'Dashboard opens with one-time API token reveal',
			hostExplain:
				'After /healthz is live, Harmony reveals a one-time 256-bit API token, opens the dashboard, and prints the Join URI for Machine 2.',
			joinTitle: 'Machine 2 joins with issued token and URI',
			joinExplain:
				'Machine 2 uses the Join URI and one-time token to complete QUIC mTLS join and activate pooled execution.'
		}
	]);

	let activeSpec = $derived(steps.find((s) => s.id === step) ?? steps[0]);

	onMount(() => {
		void detectVisitorPlatform().then((detected) => {
			wizardPlatform = detected === 'macos-intel' ? 'source-build' : detected;
		});

		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
			return;
		}

		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		const syncReducedMotion = () => {
			reducedMotion = media.matches;
		};

		syncReducedMotion();
		if (typeof media.addEventListener === 'function') {
			media.addEventListener('change', syncReducedMotion);
			return () => media.removeEventListener('change', syncReducedMotion);
		}

		media.addListener(syncReducedMotion);
		return () => media.removeListener(syncReducedMotion);
	});

	$effect(() => {
		const _context = animationKey;
		void _context;

		const runId = beginTerminalRun();
		const script = buildTerminalScript(step, machine, wizardPlatform, launchCommand, shellPrompt);

		if (reducedMotion) {
			renderedLines = flattenTerminalScript(script);
			activePrompt = '';
			activeInput = '';
			return () => stopTerminalRun(runId);
		}

		void playTerminalScript(script, runId);
		return () => stopTerminalRun(runId);
	});

	function beginTerminalRun(): number {
		animationRunId += 1;
		if (animationFrameId !== null) {
			cancelAnimationFrame(animationFrameId);
			animationFrameId = null;
		}
		renderedLines = [];
		activePrompt = '';
		activeInput = '';
		return animationRunId;
	}

	function stopTerminalRun(runId: number) {
		if (runId !== animationRunId) return;
		animationRunId += 1;
		if (animationFrameId !== null) {
			cancelAnimationFrame(animationFrameId);
			animationFrameId = null;
		}
	}

	async function waitForMs(ms: number, runId: number): Promise<boolean> {
		if (ms <= 0) return runId === animationRunId;

		return new Promise((resolve) => {
			const startAt = performance.now();
			const tick = (now: number) => {
				if (runId !== animationRunId) {
					resolve(false);
					return;
				}
				if (now - startAt >= ms) {
					resolve(true);
					return;
				}
				animationFrameId = requestAnimationFrame(tick);
			};

			animationFrameId = requestAnimationFrame(tick);
		});
	}

	async function playTerminalScript(script: TerminalToken[], runId: number) {
		for (const token of script) {
			if (runId !== animationRunId) return;

			if (token.kind === 'pause') {
				if (!(await waitForMs(token.ms, runId))) return;
				continue;
			}

			if (token.kind === 'stream') {
				for (const line of token.lines) {
					if (!(await waitForMs(token.lineMs ?? 80, runId))) return;
					renderedLines = [...renderedLines, line];
				}
				continue;
			}

			activePrompt = token.prompt;
			activeInput = '';

			if (token.leadPauseMs && !(await waitForMs(token.leadPauseMs, runId))) return;

			for (const char of token.text) {
				if (!(await waitForMs(token.charMs ?? 32, runId))) return;
				activeInput += char;
			}

			renderedLines = [...renderedLines, `${token.prompt}${activeInput}`];
			activePrompt = '';
			activeInput = '';

			if (token.pauseAfterMs && !(await waitForMs(token.pauseAfterMs, runId))) return;
		}

		activePrompt = '';
		activeInput = '';
	}

	function flattenTerminalScript(script: TerminalToken[]): string[] {
		const lines: string[] = [];
		for (const token of script) {
			if (token.kind === 'stream') {
				lines.push(...token.lines);
			}
			if (token.kind === 'type') {
				lines.push(`${token.prompt}${token.text}`);
			}
		}
		return lines;
	}

	function hashSeed(seed: string): number {
		let hash = 2166136261;
		for (let i = 0; i < seed.length; i += 1) {
			hash ^= seed.charCodeAt(i);
			hash = Math.imul(hash, 16777619);
		}
		return Math.abs(hash >>> 0);
	}

	function seededRange(seed: number, min: number, max: number, offset = 0): number {
		const span = max - min + 1;
		return min + ((seed + offset) % span);
	}

	function getHardwareSnapshot(platform: WizardPlatformId, machineView: MachineView): string[] {
		const cpu = machineView === 'host' ? 'CPU: 12 cores' : 'CPU: 8 cores';
		const ram =
			machineView === 'host'
				? 'RAM: 24576 MB free / 32768 MB total'
				: 'RAM: 15360 MB free / 16384 MB total';

		let gpu = 'GPU: Auto-selected runtime backend';
		if (platform === 'windows-x64' || platform === 'windows-x64-cuda') {
			gpu =
				platform === 'windows-x64-cuda'
					? 'GPU: NVIDIA GeForce RTX 4070 (12288 MB total, 11710 MB usable)'
					: 'GPU: DirectML-compatible adapter (4096 MB shared)';
		} else if (platform === 'macos-arm64') {
			gpu = 'GPU: Apple Silicon unified memory (18 GB shared)';
		} else if (platform === 'linux-x64' || platform === 'linux-x64-cuda') {
			gpu =
				platform === 'linux-x64-cuda'
					? 'GPU: NVIDIA RTX 3080 (10240 MB total, 9800 MB usable)'
					: 'GPU: AMD Radeon RX 6600 (8192 MB total, 7812 MB usable)';
		} else if (platform === 'linux-arm64') {
			gpu = 'GPU: ARM64 edge profile (6144 MB shared)';
		} else if (platform === 'source-build') {
			gpu = 'GPU: Source build backend auto-detected at runtime';
		}

		return [cpu, ram, gpu];
	}

	function buildTerminalScript(
		stepId: WizardStepId,
		machineView: MachineView,
		platform: WizardPlatformId,
		launchCmd: string,
		promptPrefix: string
	): TerminalToken[] {
		const seed = hashSeed(`${stepId}-${machineView}-${platform}`);
		const charMs = seededRange(seed, 28, 38);
		const streamMs = seededRange(seed, 65, 95, 3);
		const beatMs = seededRange(seed, 250, 400, 9);

		if (stepId === 1) {
			return [
				{
					kind: 'type',
					prompt: promptPrefix,
					text: launchCmd,
					charMs,
					pauseAfterMs: beatMs
				},
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: [
						'[LAPTOP]    ◌ probing CPU cores + free RAM',
						'[DESKTOP]   ◌ probing GPU VRAM + tensor lanes',
						'[MINI-PC]   ◌ loading local identity + cert pin',
						'[GPU-NODE]  ◌ warming inference backend',
						'[LAPTOP] ━━◈━━ [DESKTOP]',
						'[MINI-PC] ━━◈━━ [GPU-NODE]',
						'            ╔══╩══╗',
						'            ║ HARMONY SOVEREIGN ║',
						'            ╚══╦══╝',
						'Nodes Unified · QUIC mTLS Mesh · Federated Local RAG',
						'=== Detected Hardware ===',
						...getHardwareSnapshot(platform, machineView)
					]
				}
			];
		}

		if (stepId === 2) {
			const common: TerminalToken[] = [
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: [
						'[Step 1/3] Swarm Role',
						'  [1] Create a new Swarm (Gateway + Worker)  [default]',
						'  [2] Join an existing Swarm (Worker only)'
					]
				}
			];

			if (machineView === 'host') {
				return [
					...common,
					{
						kind: 'type',
						prompt: 'Select role [1/2] (default: 1) > ',
						text: '1',
						leadPauseMs: beatMs,
						charMs,
						pauseAfterMs: beatMs
					},
					{
						kind: 'stream',
						lineMs: streamMs,
						lines: ['  ✓ Generated ~/.harmony/identity.key & cluster.secret']
					}
				];
			}

			return [
				...common,
				{
					kind: 'type',
					prompt: 'Select role [1/2] (default: 1) > ',
					text: '2',
					leadPauseMs: beatMs,
					charMs,
					pauseAfterMs: beatMs
				},
				{
					kind: 'type',
					prompt: 'Paste swarm://<PEER_ID>@<HOST>:<PORT>?token=<SECRET> (or PEER_ID@HOST:PORT) > ',
					text: JOIN_URI,
					leadPauseMs: beatMs,
					charMs,
					pauseAfterMs: beatMs
				},
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: [
						'  ✓ Authenticated against seed node',
						'  ✓ Pinned PeerId 7f9a4c...81e2 · QUIC mTLS handshake OK'
					]
				}
			];
		}

		if (stepId === 3) {
			const allocationLines =
				machineView === 'host'
					? [
						'  [1] Balanced (8.0 GB RAM, 6.1 GB VRAM)  [default]',
						'  [2] Maximum  (12.0 GB RAM, 6.9 GB VRAM)',
						'  [3] Custom GB limits'
					]
					: [
						'  [1] Balanced (12.0 GB RAM, 0.0 GB VRAM)  [default]',
						'  [2] Maximum  (18.0 GB RAM, 0.0 GB VRAM)',
						'  [3] Custom GB limits'
					];

			return [
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: [
						'[Step 2/3] Model Weights & Layer Slice',
						'  [1] Local model directory or file (Safetensors / GGUF)',
						'  [2] Download from Hugging Face  [default]'
					]
				},
				{
					kind: 'type',
					prompt: 'Select model source [1/2] (default: 2) > ',
					text: '1',
					leadPauseMs: beatMs,
					charMs,
					pauseAfterMs: beatMs
				},
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: [
						'Path to local model directory or .safetensors/.gguf file > ./models/qwen_2_5_14b',
						'  Layer Slice Assignment:',
						'    [1] auto (auto-assign & live-split across nodes)  [default]',
						'    [2] Custom layer range (e.g. 0-14 or 14-28)'
					]
				},
				{
					kind: 'type',
					prompt: 'Select layers [1/2] (default: 1) > ',
					text: '1',
					leadPauseMs: beatMs,
					charMs,
					pauseAfterMs: beatMs
				},
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: ['[Step 3/3] Resource Allocation', ...allocationLines]
				},
				{
					kind: 'type',
					prompt: 'Select allocation [1-3] (default: 1) > ',
					text: '1',
					leadPauseMs: beatMs,
					charMs,
					pauseAfterMs: beatMs
				},
				{
					kind: 'stream',
					lineMs: streamMs,
					lines:
						machineView === 'host'
							? ['  ✓ Saved ~/.harmony/config.toml']
							: ['  ✓ Claimed unassigned layers from gateway', '  ✓ Saved ~/.harmony/config.toml']
				}
			];
		}

		if (machineView === 'host') {
			return [
				{ kind: 'stream', lineMs: streamMs, lines: ['=== Harmony Sovereign Ready ==='] },
				{
					kind: 'stream',
					lineMs: streamMs,
					lines: [
						'Dashboard: http://127.0.0.1:8787/dashboard',
						'API Token: 5d8f4f8ce78c0f4d2a1490f72a7567f38a91b2c4d6e8f0123456789abcdef012',
						'QUIC Mesh: 0.0.0.0:7777',
						`Join URI:  ${JOIN_URI}`,
						'  ✓ Saved restricted credentials to ~/.harmony/node-profile.json (0600)',
						`Next node: run \`${launchCmd}\` on another terminal/machine and choose [2] Join an existing Swarm.`
					]
				}
			];
		}

		return [
			{ kind: 'stream', lineMs: streamMs, lines: ['=== Harmony Worker Active ==='] },
			{
				kind: 'stream',
				lineMs: streamMs,
				lines: [
					'Cluster Secret: verified via mutual-TLS admission handshake',
					'QUIC Mesh: 0.0.0.0:7777 (WorkerOnly)',
					'  ✓ Connected to Gateway 192.168.1.42:7777 (RTT 0.8ms)',
					'  ✓ Full pipeline covered across Machine 1 + Machine 2'
				]
			}
		];
	}

	function isPromptLine(line: string): boolean {
		return (
			line.startsWith('$') ||
			line.startsWith('PS>') ||
			line.startsWith('===') ||
			line.startsWith('[Step') ||
			line.startsWith('Select ') ||
			line.startsWith('Paste ')
		);
	}

	function isOkLine(line: string): boolean {
		return (
			line.includes('✓') ||
			line.includes('Join URI:') ||
			line.includes('Dashboard:') ||
			line.includes('API Token')
		);
	}

	function isChoiceLine(line: string): boolean {
		return line.includes('[default]') || />\s*[1-3]$/.test(line);
	}

	function isCenterLine(line: string): boolean {
		const trimmed = line.trim();
		return (
			trimmed === '╔══╩══╗' ||
			trimmed === '║ HARMONY SOVEREIGN ║' ||
			trimmed === '╚══╦══╝' ||
			trimmed.startsWith('Nodes Unified')
		);
	}

	async function copyLaunchCmd() {
		try {
			await navigator.clipboard.writeText(launchCommand);
			copied = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copied = false;
			}, 1600);
		} catch {
			copied = false;
		}
	}

	function selectPlatform(next: WizardPlatformId) {
		wizardPlatform = next;
	}

	function replayAnimation() {
		replayKey += 1;
	}

	function prevStep() {
		if (step > 1) step = (step - 1) as WizardStepId;
	}

	function nextStep() {
		if (step < 4) step = (step + 1) as WizardStepId;
	}
</script>

<section
	id={embedded ? undefined : 'download-harmony'}
	class:section-block={!embedded}
	class:embedded-wizard={embedded}
	aria-labelledby={embedded ? undefined : 'wizard-heading'}
>
	<div class:container={!embedded}>
		{#if !embedded}
			<div id="cli-wizard" class="sr-anchor" aria-hidden="true"></div>
		{/if}

		<DownloadHeroBar embedded={true} />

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
					<div class="os-toggle mono" role="tablist" aria-label="Wizard operating system">
						{#each platformTabs as tab}
							<button
								type="button"
								role="tab"
								aria-selected={wizardPlatform === tab.id}
								class="os-btn"
								class:active={wizardPlatform === tab.id}
								onclick={() => selectPlatform(tab.id)}
							>
								{tab.label}
							</button>
						{/each}
					</div>

					<button
						type="button"
						class="copy-cmd-btn mono"
						onclick={copyLaunchCmd}
						aria-label="Copy {launchCommand} launch command"
					>
						<span>{shellPrompt}{launchCommand}</span>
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
					<h3 id={embedded ? undefined : 'wizard-heading'}>
						{machine === 'host' ? activeSpec.hostTitle : activeSpec.joinTitle}
					</h3>
					<p class="explain-text">
						{machine === 'host' ? activeSpec.hostExplain : activeSpec.joinExplain}
					</p>

					<div class="step-controls">
						<button
							type="button"
							class="btn-secondary nav-step-btn"
							disabled={step === 1}
							onclick={prevStep}
						>
							← Previous
						</button>
						<button
							type="button"
							class="btn-primary nav-step-btn"
							disabled={step === 4}
							onclick={nextStep}
						>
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
						<div class="terminal-meta">
							<span>Step {step} / 4</span>
							<button type="button" class="replay-btn mono" onclick={replayAnimation}>
								Replay Animation
							</button>
						</div>
					</div>
					<pre class="terminal-screen mono">{#each renderedLines as line}<span
								class="term-line"
								class:term-prompt={isPromptLine(line)}
								class:term-ok={isOkLine(line)}
								class:term-choice={isChoiceLine(line)}
								class:term-center={isCenterLine(line)}
							>{line}</span>{'\n'}{/each}{#if activePrompt}<span class="term-line term-prompt">{activePrompt}{activeInput}<span
									class="term-cursor"
									aria-hidden="true"
								>█</span></span>{/if}</pre>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.section-block { padding-block: 40px 68px; border-bottom: 1px solid var(--hairline); }
	.embedded-wizard { margin-block: 18px; }
	.sr-anchor { block-size: 0; inline-size: 0; overflow: hidden; }
	.wizard-shell { min-width: 0; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.wizard-topbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--hairline); background-color: var(--bg-well); }
	.machine-switch, .os-toggle { display: inline-flex; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); }
	.machine-btn, .os-btn { min-height: 44px; padding: 8px 12px; border: 0; background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
	.os-toggle { flex-wrap: wrap; }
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
	.terminal-meta { display: inline-flex; align-items: center; gap: 10px; }
	.replay-btn { min-height: 28px; padding: 4px 8px; border: 1px solid #46505b; background-color: #20242a; color: #d8d4cc; font-size: 0.7rem; cursor: pointer; }
	.replay-btn:hover { border-color: #fb923c; color: #fb923c; }
	.terminal-screen {
		margin: 0;
		max-width: 100%;
		min-height: 260px;
		padding: 16px;
		font-size: 0.8rem;
		line-height: 1.62;
		overflow-x: auto;
		overflow-y: hidden;
		white-space: pre;
	}
	.term-line { color: #d8d4cc; display: inline-block; width: 100%; }
	.term-prompt { color: #f7f6f2; font-weight: 600; }
	.term-ok { color: #5eead4; }
	.term-choice { color: #fb923c; font-weight: 600; }
	.term-center { color: #fb923c; font-weight: 700; text-align: center; }
	.term-cursor {
		display: inline-block;
		margin-left: 1px;
		color: #f7f6f2;
		animation: cursorBlink 1s steps(1, end) infinite;
	}

	@keyframes cursorBlink {
		0%, 49% { opacity: 1; }
		50%, 100% { opacity: 0; }
	}

	@media (prefers-reduced-motion: reduce) {
		.term-cursor {
			animation: none;
			opacity: 1;
		}
	}

	@media (max-width: 900px) {
		.step-tabs { grid-template-columns: 1fr 1fr; }
		.wiz-tab:nth-child(2) { border-right: 0; }
		.wiz-tab:nth-child(1), .wiz-tab:nth-child(2) { border-bottom: 1px solid var(--hairline); }
		.wizard-body { grid-template-columns: 1fr; padding: 18px; }
	}

	@media (max-width: 720px) {
		.os-btn { flex: 1 1 calc(50% - 2px); }
	}

	@media (max-width: 600px) {
		.section-block { padding-block: 28px 48px; }
		.machine-switch, .launch-copy-group, .os-toggle, .copy-cmd-btn { width: 100%; }
		.machine-btn { flex: 1 1 50%; }
		.copy-cmd-btn { justify-content: space-between; }
	}

	@media (max-width: 520px) {
		.step-tabs { grid-template-columns: 1fr; }
		.wiz-tab { border-right: 0; border-bottom: 1px solid var(--hairline); }
		.wiz-tab:last-child { border-bottom: 0; }
	}
</style>
