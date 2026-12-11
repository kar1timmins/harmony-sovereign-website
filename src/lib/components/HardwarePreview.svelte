<script lang="ts">
	import {
		DEFAULT_DEVICE_STORAGE_GB,
		HARDWARE_DEVICES,
		buildPlannedNodesFromSpecs,
		clampPlannerNum,
		computeNodeBudgetDetails,
		rankClusterModels,
		serializePlannerQuery,
		type HardwareNodeSpec,
		type WorkloadKind
	} from '$lib/hardware-planner';

	interface PreviewPresetOption {
		id: string;
		name: string;
		meta: string;
		nodeCount: number;
		nodes: HardwareNodeSpec[];
		defaultSelected: boolean;
	}

	const PREVIEW_PRESETS: PreviewPresetOption[] = [
		{
			id: 'work-laptop',
			name: 'Work Laptop',
			meta: '16 GB RAM · CPU · 512 GB',
			nodeCount: 1,
			nodes: [HARDWARE_DEVICES[0]],
			defaultSelected: true
		},
		{
			id: 'office-minipc',
			name: 'Office Mini-PC',
			meta: '16 GB RAM · CPU · 512 GB',
			nodeCount: 1,
			nodes: [HARDWARE_DEVICES[1]],
			defaultSelected: true
		},
		{
			id: 'edge-fleet-3x8',
			name: '3× 8GB Edge Fleet',
			meta: '3 nodes × 8 GB RAM · 500 GB',
			nodeCount: 3,
			nodes: [1, 2, 3].map((i) => ({
				id: `edge-${i}`,
				name: `Edge Node ${i}`,
				totalRamGb: 8,
				vramGb: 0,
				storageGb: DEFAULT_DEVICE_STORAGE_GB,
				unifiedMemory: false
			})),
			defaultSelected: false
		},
		{
			id: 'desktop-gpu',
			name: 'Desktop Workstation',
			meta: '32 GB RAM · 12 GB GPU · 1 TB',
			nodeCount: 1,
			nodes: [HARDWARE_DEVICES[2]],
			defaultSelected: true
		}
	];

	let mode = $state<'preset' | 'custom'>('preset');
	let selectedPresetIds = $state<string[]>(
		PREVIEW_PRESETS.filter((p) => p.defaultSelected).map((p) => p.id)
	);
	let devices = $state<number>(3);
	let ramGb = $state<number>(8);
	let vramGb = $state<number>(0);
	let workload = $state<WorkloadKind>('all-rounder');

	function togglePreset(id: string) {
		if (id === 'edge-fleet-3x8') {
			selectedPresetIds = selectedPresetIds.includes(id) ? [] : ['edge-fleet-3x8'];
			return;
		}
		const withoutFleet = selectedPresetIds.filter((item) => item !== 'edge-fleet-3x8');
		if (withoutFleet.includes(id)) {
			selectedPresetIds = withoutFleet.filter((item) => item !== id);
		} else {
			selectedPresetIds = [...withoutFleet, id];
		}
	}

	function presetBudgetGb(opt: PreviewPresetOption): number {
		const total = opt.nodes.reduce(
			(sum, n) => sum + computeNodeBudgetDetails(n, 'balanced').totalBudgetGb,
			0
		);
		return Math.round(total * 10) / 10;
	}

	let activeSpecs = $derived.by<HardwareNodeSpec[]>(() => {
		if (mode === 'preset') {
			return PREVIEW_PRESETS.filter((p) => selectedPresetIds.includes(p.id)).flatMap((p) => p.nodes);
		}
		const count = Math.round(clampPlannerNum(devices, 1, 16));
		const ram = clampPlannerNum(ramGb, 1, 512);
		const vram = clampPlannerNum(vramGb, 0, 192);
		return Array.from({ length: count }, (_, i) => ({
			id: `quick-${i + 1}`,
			name: `Device ${i + 1}`,
			totalRamGb: ram,
			vramGb: vram,
			storageGb: DEFAULT_DEVICE_STORAGE_GB,
			unifiedMemory: false
		}));
	});

	let plannedNodes = $derived(buildPlannedNodesFromSpecs(activeSpecs, 'balanced'));
	let totalNodes = $derived(plannedNodes.length);
	let clusterPoolGb = $derived(
		Math.round(plannedNodes.reduce((sum, n) => sum + n.budgetGb, 0) * 10) / 10
	);

	let rankedModels = $derived(rankClusterModels(plannedNodes, workload));
	let fittingModels = $derived(rankedModels.filter((item) => item.fitsCluster));
	let bestMatch = $derived(fittingModels[0] ?? null);
	let alsoUnlocked = $derived(fittingModels.slice(1, 4));

	let fullPlannerHref = $derived.by(() => {
		if (mode === 'custom') {
			return `/hardware${serializePlannerQuery({
				mode: 'custom',
				devices,
				ramGb,
				vramGb,
				storageGb: DEFAULT_DEVICE_STORAGE_GB,
				preset: 'balanced',
				workload
			})}`;
		}
		if (selectedPresetIds.length === 1 && selectedPresetIds[0] === 'edge-fleet-3x8') {
			return `/hardware${serializePlannerQuery({
				mode: 'custom',
				devices: 3,
				ramGb: 8,
				vramGb: 0,
				storageGb: DEFAULT_DEVICE_STORAGE_GB,
				preset: 'balanced',
				workload
			})}`;
		}
		return `/hardware${serializePlannerQuery({
			mode: 'preset',
			selectedPresetIds,
			preset: 'balanced',
			workload
		})}`;
	});

	const workloadOptions: { id: WorkloadKind; label: string }[] = [
		{ id: 'all-rounder', label: 'All-Rounder' },
		{ id: 'coding', label: 'Coding' },
		{ id: 'general', label: 'General & RAG' }
	];
</script>

<section id="pool-simulator" class="section-block" aria-labelledby="sim-heading">
	<div id="hardware-planner" class="sr-anchor" aria-hidden="true"></div>
	<div class="container">
		<div class="section-header">
			<h2 id="sim-heading">See what your existing hardware can run together</h2>
			<p class="section-lead">
				Check how much model capacity your laptops, mini-PCs, or GPUs unlock on your local network
				with safe OS memory headroom reserved automatically.
			</p>
		</div>

		<div class="preview-grid">
			<div class="control-card">
				<div class="card-head">
					<h3 class="control-title">1. Hardware Pool</h3>
					<div class="mode-tabs" role="tablist" aria-label="Hardware preview input mode">
						<button
							type="button"
							role="tab"
							aria-selected={mode === 'preset'}
							class="mode-tab"
							class:active={mode === 'preset'}
							onclick={() => (mode = 'preset')}
						>
							Presets
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={mode === 'custom'}
							class="mode-tab"
							class:active={mode === 'custom'}
							onclick={() => (mode = 'custom')}
						>
							Quick Custom
						</button>
					</div>
				</div>

				{#if mode === 'preset'}
					<div class="preset-list">
						{#each PREVIEW_PRESETS as opt}
							{@const checked = selectedPresetIds.includes(opt.id)}
							<label class="preset-row" class:selected={checked}>
								<input type="checkbox" {checked} onchange={() => togglePreset(opt.id)} />
								<span class="preset-info">
									<span class="preset-name">{opt.name}</span>
									<span class="preset-meta">{opt.meta}</span>
								</span>
								<span class="preset-budget mono tabular">+{presetBudgetGb(opt).toFixed(1)} GB</span>
							</label>
						{/each}
					</div>
				{:else}
					<div class="quick-custom-grid">
						<label class="field-box" for="preview-devices">
							<span class="field-label">Devices</span>
							<input id="preview-devices" type="number" min="1" max="16" step="1" bind:value={devices} />
						</label>
						<label class="field-box" for="preview-ram">
							<span class="field-label">RAM (GB)</span>
							<input id="preview-ram" type="number" min="1" max="512" step="1" bind:value={ramGb} />
						</label>
						<label class="field-box" for="preview-vram">
							<span class="field-label">GPU VRAM (GB)</span>
							<input id="preview-vram" type="number" min="0" max="192" step="1" bind:value={vramGb} />
						</label>
					</div>
					<p class="custom-note mono">
						Assumes Balanced donation (50% RAM / 85% VRAM, 2 GB OS reserve) &amp; 500 GB storage/device.
					</p>
				{/if}

				<div class="workload-block">
					<h3 class="control-title">2. Primary Workload</h3>
					<div class="workload-bar" role="group" aria-label="Primary workload">
						{#each workloadOptions as opt}
							<button
								type="button"
								class="work-btn"
								class:active={workload === opt.id}
								onclick={() => (workload = opt.id)}
							>
								{opt.label}
							</button>
						{/each}
					</div>
				</div>
			</div>

			<div class="result-card">
				<div class="metrics-bar">
					<div class="metric-cell">
						<span class="metric-label">Nodes</span>
						<span class="metric-value tabular">{totalNodes}</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Usable Compute Pool</span>
						<span class="metric-value tabular accent-safe">{clusterPoolGb.toFixed(1)} GB</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Models Unlocked</span>
						<span class="metric-value tabular">{fittingModels.length} / {rankedModels.length}</span>
					</div>
				</div>

				{#if totalNodes === 0}
					<div class="empty-verdict">
						Select at least one preset or switch to Quick Custom to calculate your best Harmony model.
					</div>
				{:else if bestMatch}
					<div class="best-model-box">
						<div class="best-top">
							<span class="best-eyebrow mono">RECOMMENDED BEST MODEL</span>
							<div class="best-badges mono">
								<span class="param-badge">{bestMatch.model.paramLabel}</span>
								<span class="meta-badge">{bestMatch.model.totalLayers}L · {bestMatch.model.spdxLicense}</span>
							</div>
						</div>
						<h3 class="best-title">{bestMatch.model.displayName}</h3>
						<p class="best-desc">{bestMatch.model.summary}</p>
						<div class="verdict-bar">
							<span class="verdict-label mono">SHARD / REPLICA VERDICT</span>
							<strong class="verdict-value">{bestMatch.topologySummary}</strong>
						</div>
					</div>

					{#if alsoUnlocked.length > 0}
						<div class="also-box">
							<span class="also-label mono">ALSO UNLOCKED</span>
							<div class="also-pills">
								{#each alsoUnlocked as item}
									<div class="also-pill">
										<span class="also-name">{item.model.displayName}</span>
										<span class="also-tag mono">{item.shortLayoutLabel}</span>
									</div>
								{/each}
							</div>
						</div>
					{/if}
				{:else}
					<div class="empty-verdict">
						Current pool ({clusterPoolGb.toFixed(1)} GB usable) is below the smallest 1.5B pipeline
						(1.3 GB). Add RAM or switch to Dedicated mode in the full planner.
					</div>
				{/if}

				<div class="cta-row">
					<a href={fullPlannerHref} class="btn-primary full-planner-btn">
						Open Full Capacity &amp; Replica Planner →
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
<style>
	.section-block { padding-block: 68px; border-bottom: 1px solid var(--hairline); }
	.sr-anchor { block-size: 0; inline-size: 0; overflow: hidden; }
	.section-header { max-width: 64ch; margin-bottom: 28px; }
	.section-header h2 { font-size: clamp(1.6rem, 2.7vw, 2.2rem); margin-bottom: 10px; }
	.section-lead { color: var(--ink-muted); font-size: 1.02rem; }
	.preview-grid { display: grid; grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.12fr); gap: 28px; align-items: stretch; }
	.control-card, .result-card { min-width: 0; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); padding: 22px; display: flex; flex-direction: column; gap: 18px; }
	.card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
	.control-title { font-size: 0.94rem; margin: 0; }
	.mode-tabs { display: inline-flex; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.mode-tab { min-height: 36px; padding: 6px 12px; border: 0; background: transparent; font-size: 0.8rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.mode-tab.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.preset-list { display: flex; flex-direction: column; gap: 8px; }
	.preset-row { min-height: 52px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 12px; border: 1px solid var(--hairline); background-color: var(--bg-paper); cursor: pointer; transition: border-color 120ms ease, background-color 120ms ease; }
	.preset-row input { width: 18px; height: 18px; accent-color: var(--accent-mesh); }
	.preset-row.selected { border-color: var(--accent-mesh); background-color: var(--accent-mesh-soft); }
	.preset-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
	.preset-name { font-weight: 600; font-size: 0.93rem; }
	.preset-meta { font-size: 0.78rem; color: var(--ink-muted); }
	.preset-budget { font-size: 0.84rem; font-weight: 600; color: var(--accent-mesh); white-space: nowrap; }
	.quick-custom-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
	.field-box { display: flex; flex-direction: column; gap: 4px; padding: 10px; border: 1px solid var(--hairline); background-color: var(--bg-paper); }
	.field-label { font-size: 0.76rem; font-weight: 600; color: var(--ink-muted); }
	.field-box input { width: 100%; border: 1px solid var(--hairline-strong); background-color: #ffffff; padding: 7px 8px; font-family: var(--font-mono); font-size: 0.94rem; font-weight: 600; color: var(--ink-primary); }
	.custom-note { font-size: 0.74rem; color: var(--ink-subtle); }
	.workload-block { margin-top: auto; display: flex; flex-direction: column; gap: 10px; }
	.workload-bar { display: flex; flex-wrap: wrap; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.work-btn { min-height: 42px; flex: 1 1 auto; padding: 8px 10px; border: 0; border-right: 1px solid var(--hairline); background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.work-btn:last-child { border-right: 0; }
	.work-btn.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.metrics-bar { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); }
	.metric-cell { padding: 12px 14px; border-right: 1px solid var(--hairline); display: flex; flex-direction: column; gap: 3px; min-width: 0; }
	.metric-cell:last-child { border-right: 0; }
	.metric-label { font-size: 0.76rem; color: var(--ink-muted); }
	.metric-value { font-family: var(--font-display); font-size: 1.32rem; font-weight: 700; }
	.accent-safe { color: var(--accent-mesh); }
	.best-model-box { border: 2px solid var(--accent-mesh); background-color: var(--bg-paper); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
	.best-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
	.best-eyebrow { font-size: 0.72rem; font-weight: 700; color: var(--accent-mesh); letter-spacing: 0.04em; }
	.best-badges { display: flex; flex-wrap: wrap; gap: 6px; font-size: 0.72rem; }
	.param-badge { padding: 2px 8px; background-color: var(--accent-mesh); color: #ffffff; font-weight: 600; }
	.meta-badge { padding: 2px 8px; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); color: var(--ink-primary); }
	.best-title { font-size: 1.32rem; margin: 0; }
	.best-desc { font-size: 0.9rem; color: var(--ink-muted); }
	.verdict-bar { margin-top: 4px; padding: 10px 12px; border: 1px solid var(--accent-mesh); background-color: var(--accent-mesh-soft); display: flex; flex-direction: column; gap: 2px; }
	.verdict-label { font-size: 0.68rem; font-weight: 700; color: var(--accent-mesh); }
	.verdict-value { font-size: 0.92rem; color: var(--ink-primary); }
	.also-box { display: flex; flex-direction: column; gap: 8px; }
	.also-label { font-size: 0.72rem; font-weight: 600; color: var(--ink-subtle); }
	.also-pills { display: flex; flex-wrap: wrap; gap: 8px; }
	.also-pill { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px 10px; border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); font-size: 0.82rem; }
	.also-name { font-weight: 600; color: var(--ink-primary); }
	.also-tag { font-size: 0.72rem; color: var(--accent-mesh); font-weight: 600; }
	.empty-verdict { padding: 18px; border: 1px solid var(--accent-signal); background-color: var(--accent-signal-soft); font-size: 0.92rem; color: var(--ink-primary); }
	.cta-row { margin-top: auto; padding-top: 4px; }
	.full-planner-btn { width: 100%; }
	@media (max-width: 960px) { .preview-grid { grid-template-columns: 1fr; } }
	@media (max-width: 768px) {
		.section-block { padding-block: 48px; }
		.mode-tab, .work-btn { min-height: 44px; }
		.quick-custom-grid { grid-template-columns: 1fr; }
		.metrics-bar { grid-template-columns: 1fr; }
		.metric-cell { border-right: 0; border-bottom: 1px solid var(--hairline); }
		.metric-cell:last-child { border-bottom: 0; }
	}
</style>
