<script lang="ts">
	import CodeCopyBlock from './CodeCopyBlock.svelte';
	import {
		HARDWARE_DEVICES,
		RESOURCE_PRESETS,
		computeNodeBudgetGb,
		type ResourcePreset
	} from '$lib/data/hardwarePresets';
	import {
		MODEL_CATALOG,
		computeReplicaFit,
		computeRequiredGb,
		formatReplicaTierLabel,
		scoreBlueprint,
		type WorkloadKind
	} from '$lib/data/modelCatalog';

	let selectedIds = $state<string[]>(
		HARDWARE_DEVICES.filter((d) => d.defaultSelected).map((d) => d.id)
	);
	let preset = $state<ResourcePreset>('balanced');
	let workload = $state<WorkloadKind>('all-rounder');
	let execBin = $state<'./ai-swarm' | '.\\ai-swarm.exe'>('./ai-swarm');

	function toggleDevice(id: string) {
		if (selectedIds.includes(id)) {
			selectedIds = selectedIds.filter((item) => item !== id);
		} else {
			selectedIds = [...selectedIds, id];
		}
	}

	let selectedDevices = $derived(HARDWARE_DEVICES.filter((d) => selectedIds.includes(d.id)));
	let deviceBudgets = $derived(
		selectedDevices.map((d) => ({
			device: d,
			budgetGb: computeNodeBudgetGb(d, preset)
		}))
	);
	let totalNodes = $derived(deviceBudgets.length);
	let clusterPoolGb = $derived(
		Math.round(deviceBudgets.reduce((sum, item) => sum + item.budgetGb, 0) * 10) / 10
	);
	let maxNodeBudgetGb = $derived(
		deviceBudgets.reduce((max, item) => Math.max(max, item.budgetGb), 0)
	);

	function getTierTag(
		weightGb: number,
		requiredGb: number,
		fitsCluster: boolean
	): { label: string; kind: 'flagship' | 'unlocked' } | null {
		if (!fitsCluster) return null;
		if (weightGb >= 40) {
			return { label: 'FLAGSHIP FIT', kind: 'flagship' };
		}
		if (weightGb >= 19 && (requiredGb > maxNodeBudgetGb || totalNodes >= 2)) {
			return { label: 'NEWLY UNLOCKED', kind: 'unlocked' };
		}
		return null;
	}

	let rankedModels = $derived(
		MODEL_CATALOG.map((model) => {
			const fit = computeReplicaFit(model, maxNodeBudgetGb, clusterPoolGb, totalNodes);
			const requiredGb = computeRequiredGb(model);
			const workloadScore = scoreBlueprint(model, workload, fit.availableReplicas);
			const tierTag = getTierTag(model.weightGb, requiredGb, fit.fitsCluster);
			return { model, fit, requiredGb, workloadScore, tierTag };
		}).sort((a, b) => {
			if (a.fit.fitsCluster !== b.fit.fitsCluster) {
				return a.fit.fitsCluster ? -1 : 1;
			}
			if (a.fit.fitsCluster && b.fit.fitsCluster) {
				if (b.requiredGb !== a.requiredGb) {
					return b.requiredGb - a.requiredGb;
				}
				return b.workloadScore - a.workloadScore;
			}
			return a.requiredGb - b.requiredGb || b.workloadScore - a.workloadScore;
		})
	);

	let fittingModels = $derived(rankedModels.filter((item) => item.fit.fitsCluster));
	let topMatch = $derived(fittingModels[0] ?? rankedModels[0]);

	let launchCommand = $derived(
		topMatch
			? `${execBin} --hf-model ${topMatch.model.repoId} --layers auto --wire-dtype f16 serve`
			: `${execBin} scan --workload all-rounder --preset balanced`
	);

	const workloadOptions: { id: WorkloadKind; label: string }[] = [
		{ id: 'all-rounder', label: 'All-Rounder' },
		{ id: 'coding', label: 'Coding' },
		{ id: 'security', label: 'Security' },
		{ id: 'general', label: 'General & RAG' }
	];
</script>

<section id="pool-simulator" class="section-block" aria-labelledby="sim-heading">
	<div class="container">
		<div class="section-header">
			<h2 id="sim-heading">See what your existing hardware can run together</h2>
			<p class="section-lead">
				Select the machines on your desk or LAN. Budgets reserve 2 GB OS RAM and 350 MB display
				VRAM automatically, matching the CLI scanner.
			</p>
		</div>

		<div class="sim-grid">
			<div class="sim-controls">
				<div class="control-block">
					<h3 class="control-title">1. Everyday machines in your pool</h3>
					<div class="device-list">
						{#each HARDWARE_DEVICES as device}
							{@const checked = selectedIds.includes(device.id)}
							{@const budget = computeNodeBudgetGb(device, preset)}
							<label class="device-row" class:selected={checked}>
								<input type="checkbox" {checked} onchange={() => toggleDevice(device.id)} />
								<span class="device-info">
									<span class="device-name">{device.name}</span>
									<span class="device-meta">{device.gpuLabel} · {device.totalRamGb} GB RAM</span>
								</span>
								<span class="device-budget mono tabular">+{budget.toFixed(1)} GB</span>
							</label>
						{/each}
					</div>
				</div>

				<div class="control-block">
					<h3 class="control-title">2. Donation preset</h3>
					<div class="segmented-bar" role="group" aria-label="Resource preset">
						{#each Object.values(RESOURCE_PRESETS) as item}
							<button
								type="button"
								class="seg-btn"
								class:active={preset === item.id}
								onclick={() => (preset = item.id)}
							>
								{item.label}
							</button>
						{/each}
					</div>
					<p class="preset-hint">{RESOURCE_PRESETS[preset].description}</p>
				</div>

				<div class="control-block">
					<h3 class="control-title">3. Primary workload</h3>
					<div class="segmented-bar" role="group" aria-label="Workload selector">
						{#each workloadOptions as opt}
							<button
								type="button"
								class="seg-btn"
								class:active={workload === opt.id}
								onclick={() => (workload = opt.id)}
							>
								{opt.label}
							</button>
						{/each}
					</div>
				</div>
			</div>
			<div class="sim-output">
				<div class="metrics-bar">
					<div class="metric-cell">
						<span class="metric-label">Selected Nodes</span>
						<span class="metric-value tabular">{totalNodes}</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Usable Pool</span>
						<span class="metric-value tabular">{clusterPoolGb.toFixed(1)} GB</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Models Unlocked</span>
						<span class="metric-value tabular">{fittingModels.length}</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Cloud Spend</span>
						<span class="metric-value tabular accent-safe">$0/mo</span>
					</div>
				</div>

				<div class="catalog-results">
					{#if totalNodes === 0}
						<div class="empty-state">
							Select at least one machine on the left to calculate pipeline fit and launch flags.
						</div>
					{:else}
						<div class="results-heading">
							<span>Ranked open-weight models for your pool</span>
							<span class="mono">{RESOURCE_PRESETS[preset].label} preset</span>
						</div>

						<div class="model-rows">
							{#each rankedModels.slice(0, 6) as item, idx}
								<div
									class="model-row"
									class:unfit={!item.fit.fitsCluster}
									class:top-pick={idx === 0 && item.fit.fitsCluster}
								>
									<div class="model-main">
										<div class="model-title-line">
											<strong>{item.model.displayName}</strong>
											{#if item.tierTag}
												<span
													class="tier-tag mono"
													class:flagship={item.tierTag.kind === 'flagship'}
													class:unlocked={item.tierTag.kind === 'unlocked'}
												>
													{item.tierTag.label}
												</span>
											{/if}
											<span class="mono model-license">{item.model.spdxLicense}</span>
										</div>
										<p class="model-desc">{item.model.summary}</p>
									</div>
									<div class="model-stats mono tabular">
										<span>{item.model.weightGb.toFixed(1)} GB ({item.requiredGb.toFixed(1)} GB req) · {item.model.totalLayers}L</span>
										<span class:fit-ok={item.fit.fitsCluster} class:fit-no={!item.fit.fitsCluster}>
											{formatReplicaTierLabel(item.fit.availableReplicas)}
										</span>
									</div>
								</div>
							{/each}
						</div>
					{/if}
				</div>

				<div class="launch-wrap">
					<div class="launch-os-row">
						<span class="mono launch-os-label">Executable path</span>
						<div class="exec-switch mono" role="group" aria-label="Simulator executable path">
							<button
								type="button"
								class="exec-opt"
								class:active={execBin === './ai-swarm'}
								onclick={() => (execBin = './ai-swarm')}
							>
								./ai-swarm
							</button>
							<button
								type="button"
								class="exec-opt"
								class:active={execBin === '.\\ai-swarm.exe'}
								onclick={() => (execBin = '.\\ai-swarm.exe')}
							>
								.\ai-swarm.exe
							</button>
						</div>
					</div>
					<CodeCopyBlock
						label={topMatch?.fit.fitsCluster
							? `Gateway launch command for ${topMatch.model.displayName}`
							: 'Scan your local machine first'}
						code={launchCommand}
						compact={true}
					/>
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
	.sim-grid { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.18fr); gap: 28px; align-items: start; }
	.sim-controls { min-width: 0; max-width: 100%; display: flex; flex-direction: column; gap: 22px; padding: 20px; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.control-title { font-size: 0.94rem; margin-bottom: 10px; }
	.device-list { display: flex; flex-direction: column; gap: 8px; }
	.device-row { min-height: 52px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 12px; border: 1px solid var(--hairline); background-color: var(--bg-paper); cursor: pointer; transition: border-color 120ms ease, background-color 120ms ease; }
	.device-row input[type='checkbox'] { width: 18px; height: 18px; accent-color: var(--accent-mesh); }
	.device-row.selected { border-color: var(--accent-mesh); background-color: var(--accent-mesh-soft); }
	.device-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
	.device-name { font-weight: 600; font-size: 0.93rem; }
	.device-meta { font-size: 0.8rem; color: var(--ink-muted); }
	.device-budget { font-size: 0.84rem; font-weight: 600; color: var(--accent-mesh); white-space: nowrap; }
	.segmented-bar { display: flex; flex-wrap: wrap; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.seg-btn { min-height: 44px; flex: 1 1 auto; padding: 8px 10px; border: 0; border-right: 1px solid var(--hairline); background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.seg-btn:last-child { border-right: 0; }
	.seg-btn.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.preset-hint { margin-top: 8px; font-size: 0.82rem; color: var(--ink-subtle); }
	.sim-output { min-width: 0; max-width: 100%; display: flex; flex-direction: column; gap: 16px; }
	.metrics-bar { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.metric-cell { padding: 14px 16px; border-right: 1px solid var(--hairline); display: flex; flex-direction: column; gap: 4px; min-width: 0; }
	.metric-cell:last-child { border-right: 0; }
	.metric-label { font-size: 0.78rem; color: var(--ink-muted); }
	.metric-value { font-family: var(--font-display); font-size: 1.35rem; font-weight: 700; }
	.accent-safe { color: var(--accent-mesh); }
	.catalog-results { min-width: 0; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.results-heading { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; padding: 10px 16px; border-bottom: 1px solid var(--hairline); background-color: var(--bg-well); font-size: 0.84rem; font-weight: 600; }
	.model-row { display: flex; justify-content: space-between; gap: 16px; padding: 13px 16px; border-bottom: 1px solid var(--hairline); align-items: center; }
	.model-main { min-width: 0; }
	.model-row:last-child { border-bottom: 0; }
	.model-row.top-pick { background-color: #f2f8f7; }
	.model-row.unfit { opacity: 0.58; }
	.model-title-line { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
	.tier-tag { padding: 2px 7px; font-size: 0.68rem; font-weight: 600; border: 1px solid currentColor; letter-spacing: 0.03em; }
	.tier-tag.flagship { color: var(--accent-signal); background-color: var(--accent-signal-soft); }
	.tier-tag.unlocked { color: var(--accent-mesh); background-color: var(--accent-mesh-soft); }
	.model-license { font-size: 0.73rem; color: var(--ink-subtle); }
	.model-desc { font-size: 0.84rem; color: var(--ink-muted); margin-top: 2px; }
	.model-stats { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; font-size: 0.78rem; text-align: right; flex-shrink: 0; }
	.fit-ok { color: var(--accent-mesh); font-weight: 600; }
	.fit-no { color: var(--accent-signal); }
	.empty-state { padding: 24px; color: var(--ink-muted); font-size: 0.95rem; }
	.launch-wrap { display: flex; flex-direction: column; gap: 8px; }
	.launch-os-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
	.launch-os-label { font-size: 0.76rem; color: var(--ink-muted); }
	.exec-switch { display: inline-flex; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.exec-opt { min-height: 36px; padding: 6px 11px; border: 0; background: transparent; font-size: 0.76rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.exec-opt.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	@media (max-width: 980px) { .sim-grid { grid-template-columns: 1fr; } }
	@media (max-width: 768px) {
		.exec-opt { min-height: 44px; }
		.section-block { padding-block: 48px; }
		.metrics-bar { grid-template-columns: 1fr 1fr; }
		.metric-cell:nth-child(2) { border-right: 0; }
		.metric-cell:nth-child(1), .metric-cell:nth-child(2) { border-bottom: 1px solid var(--hairline); }
		.model-row { flex-direction: column; align-items: flex-start; gap: 10px; }
		.model-stats { align-items: flex-start; text-align: left; }
	}
</style>
