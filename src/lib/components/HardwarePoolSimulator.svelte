<script lang="ts">
	import CodeCopyBlock from './CodeCopyBlock.svelte';
	import {
		DEFAULT_DEVICE_STORAGE_GB,
		HARDWARE_DEVICES,
		MODEL_CATALOG,
		RESOURCE_PRESETS,
		buildPlannedNodesFromSpecs,
		clampPlannerNum,
		computeNodeBudgetDetails,
		rankClusterModels,
		type HardwareNodeSpec,
		type PlannerCustomSubMode,
		type PlannerInputMode,
		type PlannerQueryState,
		type ResourcePreset,
		type WorkloadKind
	} from '$lib/hardware-planner';

	interface Props {
		initialState?: PlannerQueryState | null;
		embedded?: boolean;
	}

	let { initialState = null, embedded = false }: Props = $props();

	interface CustomNodeDraft {
		id: string;
		name: string;
		totalRamGb: number;
		vramGb: number;
		storageGb: number;
		unifiedMemory: boolean;
	}

	let inputMode = $state<PlannerInputMode>('preset');
	let customSubMode = $state<PlannerCustomSubMode>('fleet');
	let selectedIds = $state<string[]>(
		HARDWARE_DEVICES.filter((d) => d.defaultSelected).map((d) => d.id)
	);

	let fleetCount = $state<number>(3);
	let fleetRamGb = $state<number>(8);
	let fleetStorageGb = $state<number>(DEFAULT_DEVICE_STORAGE_GB);
	let fleetVramGb = $state<number>(0);
	let fleetUnified = $state<boolean>(false);

	let nextNodeSeq = 4;
	let customNodes = $state<CustomNodeDraft[]>([
		{ id: 'node-1', name: 'Desktop GPU', totalRamGb: 16, vramGb: 12, storageGb: 1000, unifiedMemory: false },
		{ id: 'node-2', name: 'Laptop 1', totalRamGb: 8, vramGb: 0, storageGb: 500, unifiedMemory: false },
		{ id: 'node-3', name: 'Laptop 2', totalRamGb: 8, vramGb: 0, storageGb: 500, unifiedMemory: false }
	]);

	let preset = $state<ResourcePreset>('balanced');
	let workload = $state<WorkloadKind>('all-rounder');
	let execBin = $state<'./harmony' | '.\\harmony.exe'>('./harmony');
	let showCompatibleOnly = $state<boolean>(false);
	let inspectedModelId = $state<string | null>(null);

	$effect(() => {
		if (!initialState) return;
		inputMode = initialState.mode;
		customSubMode = initialState.subMode;
		selectedIds = initialState.selectedPresetIds;
		fleetCount = initialState.devices;
		fleetRamGb = initialState.ramGb;
		fleetStorageGb = initialState.storageGb;
		fleetVramGb = initialState.vramGb;
		fleetUnified = initialState.unified;
		preset = initialState.preset;
		workload = initialState.workload;
	});

	function toggleDevice(id: string) {
		if (selectedIds.includes(id)) {
			selectedIds = selectedIds.filter((item) => item !== id);
		} else {
			selectedIds = [...selectedIds, id];
		}
	}

	function applyFleetPreset(count: number, ram: number, storage: number, vram: number, unified = false) {
		customSubMode = 'fleet';
		fleetCount = count;
		fleetRamGb = ram;
		fleetStorageGb = storage;
		fleetVramGb = vram;
		fleetUnified = unified;
	}

	function addMixedNode(name: string, totalRamGb: number, vramGb: number, storageGb: number, unifiedMemory = false) {
		if (customNodes.length >= 16) return;
		const idx = nextNodeSeq;
		nextNodeSeq += 1;
		customNodes = [
			...customNodes,
			{ id: `node-${idx}`, name: `${name} ${idx}`, totalRamGb, vramGb, storageGb, unifiedMemory }
		];
	}

	function removeMixedNode(id: string) {
		if (customNodes.length <= 1) return;
		customNodes = customNodes.filter((n) => n.id !== id);
	}

	function clampNum(val: number, min: number, max: number): number {
		if (!Number.isFinite(val)) return min;
		return Math.min(max, Math.max(min, val));
	}

	let activeNodeSpecs = $derived.by<HardwareNodeSpec[]>(() => {
		if (inputMode === 'preset') {
			return HARDWARE_DEVICES.filter((d) => selectedIds.includes(d.id));
		}
		if (customSubMode === 'fleet') {
			const count = Math.round(clampNum(fleetCount, 1, 16));
			const ram = clampNum(fleetRamGb, 1, 512);
			const storage = clampNum(fleetStorageGb, 2, 16000);
			const vram = clampNum(fleetVramGb, 0, 192);
			return Array.from({ length: count }, (_, i) => ({
				id: `fleet-${i + 1}`,
				name: `Device ${i + 1}`,
				totalRamGb: ram,
				vramGb: vram,
				storageGb: storage,
				unifiedMemory: fleetUnified
			}));
		}
		return customNodes.map((n, idx) => ({
			id: n.id,
			name: n.name.trim() || `Node ${idx + 1}`,
			totalRamGb: clampNum(n.totalRamGb, 1, 512),
			vramGb: clampNum(n.vramGb, 0, 192),
			storageGb: clampNum(n.storageGb, 2, 16000),
			unifiedMemory: n.unifiedMemory
		}));
	});

	let plannedNodes = $derived(buildPlannedNodesFromSpecs(activeNodeSpecs, preset));

	let totalNodes = $derived(plannedNodes.length);
	let totalPhysicalRamGb = $derived(
		Math.round(plannedNodes.reduce((s, n) => s + n.totalRamGb, 0) * 10) / 10
	);
	let totalPhysicalVramGb = $derived(
		Math.round(plannedNodes.reduce((s, n) => s + n.vramGb, 0) * 10) / 10
	);
	let totalStorageGb = $derived(
		Math.round(plannedNodes.reduce((s, n) => s + n.storageGb, 0) * 10) / 10
	);
	let totalRagPoolGb = $derived(
		Math.round(plannedNodes.reduce((s, n) => s + n.ragBudgetGb, 0) * 10) / 10
	);
	let clusterPoolGb = $derived(
		Math.round(plannedNodes.reduce((s, n) => s + n.budgetGb, 0) * 10) / 10
	);
	let fleetSingleBudget = $derived(
		computeNodeBudgetDetails(
			{
				id: 'preview',
				name: 'Preview',
				totalRamGb: clampPlannerNum(fleetRamGb, 1, 512),
				vramGb: clampPlannerNum(fleetVramGb, 0, 192),
				storageGb: clampPlannerNum(fleetStorageGb, 2, 16000),
				unifiedMemory: fleetUnified
			},
			preset
		)
	);

	let rankedModels = $derived(rankClusterModels(plannedNodes, workload));

	let fittingModels = $derived(rankedModels.filter((item) => item.fitsCluster));
	let bestFitPlan = $derived(fittingModels[0] ?? null);
	let activeHeroPlan = $derived(
		(inspectedModelId
			? fittingModels.find((item) => item.model.id === inspectedModelId)
			: null) ??
			bestFitPlan ??
			rankedModels[0] ??
			null
	);
	let visibleMatrixModels = $derived(showCompatibleOnly ? fittingModels : rankedModels);

	let launchCommand = $derived.by(() => {
		const target = activeHeroPlan;
		if (!target || !target.fitsCluster) {
			return `${execBin} scan --workload ${workload} --preset ${preset}`;
		}
		const baseCmd = `${execBin} --hf-model ${target.model.repoId} --layers auto --wire-dtype f16 serve`;
		if (totalNodes <= 1) return baseCmd;
		return `# Machine 1 (Gateway + Worker)\n${baseCmd}\n\n# Machines 2..${totalNodes} (Join Swarm & Auto-Slice)\n${execBin} --hf-model ${target.model.repoId} --layers auto --bootstrap-peers <HOST_IP>:7777 contribute`;
	});

	function formatStorage(gb: number): string {
		if (gb >= 1000) {
			const tb = gb / 1000;
			return `${Number.isInteger(tb) ? tb.toFixed(0) : tb.toFixed(2).replace(/0$/, '')} TB`;
		}
		return `${Math.round(gb)} GB`;
	}

	const workloadOptions: { id: WorkloadKind; label: string }[] = [
		{ id: 'all-rounder', label: 'All-Rounder' },
		{ id: 'coding', label: 'Coding' },
		{ id: 'security', label: 'Security' },
		{ id: 'general', label: 'General & RAG' }
	];
</script>

<section id={embedded ? undefined : 'pool-simulator'} class:section-block={!embedded} class:embedded-planner={embedded} aria-labelledby="sim-heading">
	<div class:container={!embedded}>
		{#if !embedded}
			<div class="section-header">
				<h2 id="sim-heading">See what your existing hardware can run together</h2>
				<p class="section-lead">
					Pick preset devices or enter your own RAM, VRAM, and storage across any number of machines.
					Budgets match <code>harmony scan</code> (2 GB OS RAM + 350 MB display VRAM reserves).
				</p>
			</div>
		{:else}
			<h2 id="sim-heading" class="sr-only">Cluster Hardware &amp; Model Capacity Planner</h2>
		{/if}

		<div class="sim-grid">
			<div class="sim-controls">
				<div class="control-block">
					<div class="mode-header">
						<h3 class="control-title">1. Cluster Hardware</h3>
						<div class="mode-tabs" role="tablist" aria-label="Hardware input mode">
							<button
								type="button"
								role="tab"
								aria-selected={inputMode === 'preset'}
								class="mode-tab"
								class:active={inputMode === 'preset'}
								onclick={() => (inputMode = 'preset')}
							>
								Preset Cluster
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={inputMode === 'custom'}
								class="mode-tab"
								class:active={inputMode === 'custom'}
								onclick={() => (inputMode = 'custom')}
							>
								Custom Hardware
							</button>
						</div>
					</div>

					{#if inputMode === 'preset'}
						<div class="device-list">
							{#each HARDWARE_DEVICES as device}
								{@const checked = selectedIds.includes(device.id)}
								{@const budget = computeNodeBudgetDetails(device, preset)}
								<label class="device-row" class:selected={checked}>
									<input type="checkbox" {checked} onchange={() => toggleDevice(device.id)} />
									<span class="device-info">
										<span class="device-name">{device.name}</span>
										<span class="device-meta">
											{device.gpuLabel} · {device.totalRamGb} GB RAM · {formatStorage(device.storageGb)}
										</span>
									</span>
									<span class="device-budget mono tabular">+{budget.totalBudgetGb.toFixed(1)} GB</span>
								</label>
							{/each}
						</div>
					{:else}
						<div class="custom-panel">
							<div class="submode-bar" role="tablist" aria-label="Custom hardware builder mode">
								<button
									type="button"
									role="tab"
									aria-selected={customSubMode === 'fleet'}
									class="submode-btn"
									class:active={customSubMode === 'fleet'}
									onclick={() => (customSubMode = 'fleet')}
								>
									Quick Fleet (Identical)
								</button>
								<button
									type="button"
									role="tab"
									aria-selected={customSubMode === 'mixed'}
									class="submode-btn"
									class:active={customSubMode === 'mixed'}
									onclick={() => (customSubMode = 'mixed')}
								>
									Mixed Nodes (+ Add Node)
								</button>
							</div>

							{#if customSubMode === 'fleet'}
								<div class="fleet-presets mono">
									<button type="button" class="chip-btn" onclick={() => applyFleetPreset(3, 8, 500, 0)}>
										3× 8 GB / 500 GB
									</button>
									<button type="button" class="chip-btn" onclick={() => applyFleetPreset(2, 16, 1000, 0)}>
										2× 16 GB / 1 TB
									</button>
									<button type="button" class="chip-btn" onclick={() => applyFleetPreset(4, 4, 128, 0)}>
										4× 4 GB Edge
									</button>
									<button type="button" class="chip-btn" onclick={() => applyFleetPreset(2, 32, 1000, 12)}>
										2× 12 GB GPU
									</button>
								</div>

								<div class="fleet-inputs-grid">
									<label class="field-box" for="fleet-count">
										<span class="field-label">Devices</span>
										<input id="fleet-count" type="number" min="1" max="16" step="1" bind:value={fleetCount} />
									</label>
									<label class="field-box" for="fleet-ram">
										<span class="field-label">RAM / Device (GB)</span>
										<input id="fleet-ram" type="number" min="1" max="512" step="1" bind:value={fleetRamGb} />
									</label>
									<label class="field-box" for="fleet-storage">
										<span class="field-label">Storage / Device (GB)</span>
										<input id="fleet-storage" type="number" min="2" max="16000" step="10" bind:value={fleetStorageGb} />
									</label>
									<label class="field-box" for="fleet-vram">
										<span class="field-label">GPU VRAM / Device (GB)</span>
										<input id="fleet-vram" type="number" min="0" max="192" step="1" bind:value={fleetVramGb} />
									</label>
								</div>

								<div class="fleet-foot">
									<label class="unified-toggle">
										<input type="checkbox" bind:checked={fleetUnified} />
										<span>Unified Memory (Apple Silicon / APU)</span>
									</label>
									<div class="fleet-summary mono tabular">
										+{fleetSingleBudget.totalBudgetGb.toFixed(1)} GB usable/node · {clusterPoolGb.toFixed(1)} GB pool · {formatStorage(totalStorageGb)} disk
									</div>
								</div>
							{:else}
								<div class="mixed-list">
									{#each customNodes as node, idx (node.id)}
										{@const bd = computeNodeBudgetDetails(
											{
												id: node.id,
												name: node.name,
												totalRamGb: clampNum(node.totalRamGb, 1, 512),
												vramGb: clampNum(node.vramGb, 0, 192),
												storageGb: clampNum(node.storageGb, 2, 16000),
												unifiedMemory: node.unifiedMemory
											},
											preset
										)}
										<div class="mixed-card">
											<div class="mixed-card-head">
												<input
													type="text"
													class="mixed-name-input"
													aria-label={`Node ${idx + 1} name`}
													bind:value={node.name}
												/>
												<span class="device-budget mono tabular">+{bd.totalBudgetGb.toFixed(1)} GB</span>
												<button
													type="button"
													class="remove-node-btn"
													disabled={customNodes.length <= 1}
													onclick={() => removeMixedNode(node.id)}
													aria-label={`Remove ${node.name}`}
												>
													×
												</button>
											</div>
											<div class="mixed-fields">
												<label class="mini-field">
													<span>RAM (GB)</span>
													<input type="number" min="1" max="512" step="1" bind:value={node.totalRamGb} />
												</label>
												<label class="mini-field">
													<span>VRAM (GB)</span>
													<input type="number" min="0" max="192" step="1" bind:value={node.vramGb} />
												</label>
												<label class="mini-field">
													<span>Disk (GB)</span>
													<input type="number" min="2" max="16000" step="10" bind:value={node.storageGb} />
												</label>
												<label class="mini-check">
													<input type="checkbox" bind:checked={node.unifiedMemory} />
													<span>Unified</span>
												</label>
											</div>
										</div>
									{/each}
								</div>

								<div class="mixed-actions">
									<button
										type="button"
										class="btn-secondary add-node-btn"
										disabled={customNodes.length >= 16}
										onclick={() => addMixedNode('Node', 8, 0, 500)}
									>
										+ Add Node
									</button>
									<button
										type="button"
										class="chip-btn mono"
										disabled={customNodes.length >= 16}
										onclick={() => addMixedNode('Laptop', 8, 0, 500)}
									>
										+ 8 GB Laptop
									</button>
									<button
										type="button"
										class="chip-btn mono"
										disabled={customNodes.length >= 16}
										onclick={() => addMixedNode('Mini-PC', 16, 0, 512)}
									>
										+ 16 GB Mini-PC
									</button>
									<button
										type="button"
										class="chip-btn mono"
										disabled={customNodes.length >= 16}
										onclick={() => addMixedNode('GPU Rig', 32, 12, 1000)}
									>
										+ 12 GB GPU
									</button>
								</div>
							{/if}
						</div>
					{/if}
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
						<span class="metric-label">Active Nodes</span>
						<span class="metric-value tabular">{totalNodes}</span>
						<span class="metric-sub mono tabular">
							{totalPhysicalRamGb} GB RAM{totalPhysicalVramGb > 0 ? ` + ${totalPhysicalVramGb} GB VRAM` : ''}
						</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Usable Compute Pool</span>
						<span class="metric-value tabular accent-safe">{clusterPoolGb.toFixed(1)} GB</span>
						<span class="metric-sub mono">{RESOURCE_PRESETS[preset].label} preset</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Pooled Storage</span>
						<span class="metric-value tabular">{formatStorage(totalStorageGb)}</span>
						<span class="metric-sub mono tabular">Up to {totalRagPoolGb.toFixed(0)} GB RAG</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Models Unlocked</span>
						<span class="metric-value tabular">{fittingModels.length} / {MODEL_CATALOG.length}</span>
						<span class="metric-sub mono accent-safe">$0/mo API spend</span>
					</div>
				</div>

				{#if totalNodes === 0}
					<div class="catalog-results">
						<div class="empty-state">
							Select at least one machine or configure custom nodes on the left to calculate replica
							counts, layer shards, and memory/storage budgets.
						</div>
					</div>
				{:else if activeHeroPlan}
					<div class="hero-rec-card" class:hero-unfit={!activeHeroPlan.fitsCluster}>
						<div class="hero-rec-top">
							<div>
								<div class="hero-eyebrow mono">
									{#if activeHeroPlan.fitsCluster}
										{#if bestFitPlan && activeHeroPlan.model.id === bestFitPlan.model.id}
											RECOMMENDED BEST MODEL · BEST FIT
										{:else}
											INSPECTING COMPATIBLE MODEL · <button type="button" class="reset-hero-btn mono" onclick={() => (inspectedModelId = null)}>Reset to Best Fit</button>
										{/if}
									{:else}
										INSUFFICIENT CLUSTER CAPACITY
									{/if}
								</div>
								<h3 class="hero-model-name">
									{activeHeroPlan.model.displayName}
									<span class="hero-repo mono">{activeHeroPlan.model.repoId}</span>
								</h3>
							</div>
							<div class="hero-badges mono">
								<span class="pill-neutral">{activeHeroPlan.model.totalLayers}L</span>
								<span class="pill-neutral">{activeHeroPlan.model.spdxLicense}</span>
								<span class:pill-ok={activeHeroPlan.fitsCluster} class:pill-warn={!activeHeroPlan.fitsCluster}>
									{activeHeroPlan.statusLabel}
								</span>
							</div>
						</div>

						<p class="hero-summary">{activeHeroPlan.model.summary}</p>

						{#if activeHeroPlan.fitsCluster}
							<div class="hero-telemetry-grid">
								<div class="tele-box">
									<span class="tele-label mono">SHARD &amp; REPLICA LAYOUT</span>
									<strong class="tele-value">{activeHeroPlan.topologySummary}</strong>
								</div>
								<div class="tele-box">
									<span class="tele-label mono">COMPUTE ALLOCATION</span>
									<strong class="tele-value mono tabular">
										~{activeHeroPlan.totalMemUsedGb.toFixed(1)} GB / {clusterPoolGb.toFixed(1)} GB usable
									</strong>
									<span class="tele-note">
										Safe OS/display headroom preserved ({totalPhysicalRamGb} GB physical RAM{totalPhysicalVramGb > 0 ? ` + ${totalPhysicalVramGb} GB VRAM` : ''})
									</span>
								</div>
								<div class="tele-box">
									<span class="tele-label mono">STORAGE ALLOCATION</span>
									<strong class="tele-value mono tabular">
										~{activeHeroPlan.totalDiskUsedGb.toFixed(1)} GB / {formatStorage(totalStorageGb)} pooled
									</strong>
									<span class="tele-note mono tabular">
										~{activeHeroPlan.totalWeightsDiskGb.toFixed(1)} GB weights + ~{activeHeroPlan.totalRagDiskGb.toFixed(1)} GB Tantivy/vector RAG
									</span>
								</div>
							</div>

							<div class="shard-layout-wrap">
								<div class="shard-layout-head mono">
									<span>PER-NODE SHARD &amp; STORAGE BREAKDOWN</span>
									<span>{activeHeroPlan.assignments.length} nodes mapped</span>
								</div>
								<div class="shard-grid">
									{#each activeHeroPlan.assignments as node}
										<div class="shard-card" class:standby={node.layerCount === 0}>
											<div class="shard-card-top">
												<strong>{node.nodeName}</strong>
												<span class="shard-role mono">{node.roleLabel}</span>
											</div>
											<div class="shard-meta mono tabular">
												<span>{node.layerSpan}</span>
												<span>
													{#if node.layerCount > 0}
														~{node.memUsedGb.toFixed(1)} GB {node.vramUsedGb > 0 && node.ramUsedGb > 0 ? `(${node.vramUsedGb.toFixed(1)}V+${node.ramUsedGb.toFixed(1)}R)` : node.vramUsedGb > 0 ? 'VRAM' : 'RAM'}
													{:else}
														0 GB compute
													{/if}
													· ~{node.totalDiskGb.toFixed(1)} GB disk
												</span>
											</div>
										</div>
									{/each}
								</div>
							</div>
						{:else}
							<div class="hero-deficit-note">
								Your current pool ({clusterPoolGb.toFixed(1)} GB usable across {totalNodes} node{totalNodes > 1 ? 's' : ''})
								cannot satisfy the smallest model pipeline (1.3 GB). Switch to <strong>Dedicated</strong>,
								increase RAM per device, or add another node.
							</div>
						{/if}
					</div>

					<div class="catalog-results">
						<div class="results-heading">
							<span>All Compatible &amp; Catalog Models ({fittingModels.length} fit)</span>
							<div class="matrix-controls">
								<button
									type="button"
									class="filter-btn mono"
									class:active={!showCompatibleOnly}
									onclick={() => (showCompatibleOnly = false)}
								>
									All ({rankedModels.length})
								</button>
								<button
									type="button"
									class="filter-btn mono"
									class:active={showCompatibleOnly}
									onclick={() => (showCompatibleOnly = true)}
								>
									Compatible Only ({fittingModels.length})
								</button>
							</div>
						</div>

						<div class="model-rows">
							{#each visibleMatrixModels as item (item.model.id)}
								{@const isBest = bestFitPlan?.model.id === item.model.id && item.fitsCluster}
								{@const isSelected = activeHeroPlan?.model.id === item.model.id && item.fitsCluster}
								<button
									type="button"
									class="model-row"
									class:unfit={!item.fitsCluster}
									class:top-pick={isSelected}
									disabled={!item.fitsCluster}
									onclick={() => {
										if (item.fitsCluster) inspectedModelId = item.model.id;
									}}
								>
									<div class="model-main">
										<div class="model-title-line">
											<strong>{item.model.displayName}</strong>
											<span
												class="tier-tag mono"
												class:best={isBest}
												class:multi={item.statusKind === 'multi-replica' && !isBest}
												class:sharded={item.statusKind === 'sharded' && !isBest}
												class:exceeds={!item.fitsCluster}
											>
												{isBest ? 'BEST FIT' : item.statusLabel}
											</span>
											<span class="mono model-license">{item.model.spdxLicense}</span>
										</div>
										<p class="model-desc">{item.model.summary}</p>
									</div>
									<div class="model-stats mono tabular">
										<span>{item.model.weightGb.toFixed(1)} GB ({item.requiredGb.toFixed(1)} GB req) · {item.model.totalLayers}L</span>
										<span class:fit-ok={item.fitsCluster} class:fit-no={!item.fitsCluster}>
											{item.shortLayoutLabel}
										</span>
									</div>
								</button>
							{/each}
						</div>
					</div>
				{/if}

				<div class="launch-wrap">
					<div class="launch-os-row">
						<span class="mono launch-os-label">Executable path</span>
						<div class="exec-switch mono" role="group" aria-label="Simulator executable path">
							<button
								type="button"
								class="exec-opt"
								class:active={execBin === './harmony'}
								onclick={() => (execBin = './harmony')}
							>
								./harmony
							</button>
							<button
								type="button"
								class="exec-opt"
								class:active={execBin === '.\\harmony.exe'}
								onclick={() => (execBin = '.\\harmony.exe')}
							>
								.\harmony.exe
							</button>
						</div>
					</div>
					<CodeCopyBlock
						label={activeHeroPlan?.fitsCluster
							? `Gateway & worker launch commands for ${activeHeroPlan.model.displayName}`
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
	.embedded-planner { margin-block: 0; }
	.section-header { max-width: 68ch; margin-bottom: 28px; }
	.section-header h2 { font-size: clamp(1.6rem, 2.7vw, 2.2rem); margin-bottom: 10px; }
	.section-lead { color: var(--ink-muted); font-size: 1.02rem; }
	.sim-grid { display: grid; grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.22fr); gap: 28px; align-items: start; }
	.sim-controls { min-width: 0; max-width: 100%; display: flex; flex-direction: column; gap: 22px; padding: 20px; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.control-title { font-size: 0.94rem; margin-bottom: 10px; }
	.mode-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; margin-bottom: 12px; }
	.mode-header .control-title { margin-bottom: 0; }
	.mode-tabs { display: inline-flex; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.mode-tab { min-height: 36px; padding: 6px 12px; border: 0; background: transparent; font-size: 0.8rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.mode-tab.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.device-list { display: flex; flex-direction: column; gap: 8px; }
	.device-row { min-height: 52px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 12px; border: 1px solid var(--hairline); background-color: var(--bg-paper); cursor: pointer; transition: border-color 120ms ease, background-color 120ms ease; }
	.device-row input[type='checkbox'] { width: 18px; height: 18px; accent-color: var(--accent-mesh); }
	.device-row.selected { border-color: var(--accent-mesh); background-color: var(--accent-mesh-soft); }
	.device-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
	.device-name { font-weight: 600; font-size: 0.93rem; }
	.device-meta { font-size: 0.78rem; color: var(--ink-muted); }
	.device-budget { font-size: 0.84rem; font-weight: 600; color: var(--accent-mesh); white-space: nowrap; }
	.custom-panel { display: flex; flex-direction: column; gap: 12px; }
	.submode-bar { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.submode-btn { min-height: 40px; padding: 6px 10px; border: 0; border-right: 1px solid var(--hairline); background: transparent; font-size: 0.8rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.submode-btn:last-child { border-right: 0; }
	.submode-btn.active { background-color: var(--accent-mesh); color: #ffffff; }
	.fleet-presets, .mixed-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
	.chip-btn { min-height: 32px; padding: 4px 9px; border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); font-size: 0.74rem; font-weight: 600; color: var(--ink-primary); cursor: pointer; }
	.chip-btn:hover:not(:disabled) { border-color: var(--accent-mesh); color: var(--accent-mesh); }
	.chip-btn:disabled { opacity: 0.45; cursor: not-allowed; }
	.fleet-inputs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
	.field-box { display: flex; flex-direction: column; gap: 4px; padding: 8px 10px; border: 1px solid var(--hairline); background-color: var(--bg-paper); }
	.field-label { font-size: 0.76rem; font-weight: 600; color: var(--ink-muted); }
	.field-box input { width: 100%; border: 1px solid var(--hairline-strong); background-color: #ffffff; padding: 6px 8px; font-family: var(--font-mono); font-size: 0.9rem; font-weight: 600; color: var(--ink-primary); }
	.fleet-foot { display: flex; flex-direction: column; gap: 8px; }
	.unified-toggle { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--ink-muted); cursor: pointer; }
	.unified-toggle input { accent-color: var(--accent-mesh); width: 16px; height: 16px; }
	.fleet-summary { padding: 8px 10px; border: 1px solid var(--accent-mesh); background-color: var(--accent-mesh-soft); color: var(--accent-mesh); font-size: 0.78rem; font-weight: 600; }
	.mixed-list { display: flex; flex-direction: column; gap: 8px; max-height: 340px; overflow-y: auto; padding-right: 2px; }
	.mixed-card { border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); padding: 10px; display: flex; flex-direction: column; gap: 8px; }
	.mixed-card-head { display: flex; align-items: center; gap: 8px; }
	.mixed-name-input { flex: 1 1 auto; min-width: 0; border: 1px solid var(--hairline); background-color: #ffffff; padding: 5px 8px; font-size: 0.86rem; font-weight: 600; color: var(--ink-primary); }
	.remove-node-btn { min-width: 30px; min-height: 30px; border: 1px solid var(--hairline-strong); background: var(--bg-well); color: var(--ink-primary); font-weight: 700; cursor: pointer; }
	.remove-node-btn:disabled { opacity: 0.35; cursor: not-allowed; }
	.mixed-fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) auto; gap: 8px; align-items: end; }
	.mini-field { display: flex; flex-direction: column; gap: 2px; font-size: 0.72rem; color: var(--ink-muted); }
	.mini-field input { width: 100%; border: 1px solid var(--hairline); background-color: #ffffff; padding: 4px 6px; font-family: var(--font-mono); font-size: 0.82rem; font-weight: 600; }
	.mini-check { display: inline-flex; align-items: center; gap: 4px; font-size: 0.74rem; color: var(--ink-muted); min-height: 28px; cursor: pointer; }
	.add-node-btn { min-height: 34px; padding: 5px 11px; font-size: 0.8rem; }
	.segmented-bar { display: flex; flex-wrap: wrap; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.seg-btn { min-height: 44px; flex: 1 1 auto; padding: 8px 10px; border: 0; border-right: 1px solid var(--hairline); background: transparent; font-size: 0.84rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.seg-btn:last-child { border-right: 0; }
	.seg-btn.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.preset-hint { margin-top: 8px; font-size: 0.82rem; color: var(--ink-subtle); }
	.sim-output { min-width: 0; max-width: 100%; display: flex; flex-direction: column; gap: 16px; }
	.metrics-bar { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.metric-cell { padding: 14px 14px; border-right: 1px solid var(--hairline); display: flex; flex-direction: column; gap: 3px; min-width: 0; }
	.metric-cell:last-child { border-right: 0; }
	.metric-label { font-size: 0.76rem; color: var(--ink-muted); }
	.metric-value { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; }
	.metric-sub { font-size: 0.71rem; color: var(--ink-subtle); }
	.accent-safe { color: var(--accent-mesh); }
	.hero-rec-card { border: 2px solid var(--accent-mesh); background-color: var(--bg-surface); padding: 18px; display: flex; flex-direction: column; gap: 12px; }
	.hero-rec-card.hero-unfit { border-color: var(--accent-signal); }
	.hero-rec-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: flex-start; }
	.hero-eyebrow { font-size: 0.72rem; font-weight: 700; color: var(--accent-mesh); letter-spacing: 0.04em; margin-bottom: 4px; }
	.hero-unfit .hero-eyebrow { color: var(--accent-signal); }
	.reset-hero-btn { border: 0; background: transparent; padding: 0; color: var(--accent-signal); text-decoration: underline; cursor: pointer; font-size: 0.72rem; }
	.hero-model-name { font-size: 1.28rem; display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; }
	.hero-repo { font-size: 0.76rem; font-weight: 500; color: var(--ink-subtle); }
	.hero-badges { display: flex; flex-wrap: wrap; gap: 6px; font-size: 0.72rem; }
	.pill-neutral { padding: 3px 8px; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); color: var(--ink-primary); }
	.pill-ok { padding: 3px 8px; border: 1px solid var(--accent-mesh); background-color: var(--accent-mesh-soft); color: var(--accent-mesh); font-weight: 600; }
	.pill-warn { padding: 3px 8px; border: 1px solid var(--accent-signal); background-color: var(--accent-signal-soft); color: var(--accent-signal); font-weight: 600; }
	.hero-summary { font-size: 0.9rem; color: var(--ink-muted); }
	.hero-telemetry-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
	.tele-box { border: 1px solid var(--hairline); background-color: var(--bg-paper); padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; }
	.tele-label { font-size: 0.68rem; font-weight: 600; color: var(--ink-subtle); }
	.tele-value { font-size: 0.88rem; color: var(--ink-primary); }
	.tele-note { font-size: 0.72rem; color: var(--ink-muted); }
	.shard-layout-wrap { border: 1px solid var(--hairline); background-color: var(--bg-paper); }
	.shard-layout-head { display: flex; justify-content: space-between; gap: 8px; padding: 7px 12px; border-bottom: 1px solid var(--hairline); background-color: var(--bg-well); font-size: 0.71rem; font-weight: 600; color: var(--ink-muted); }
	.shard-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 8px; padding: 10px; }
	.shard-card { border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); padding: 8px 10px; display: flex; flex-direction: column; gap: 4px; }
	.shard-card.standby { opacity: 0.78; background-color: var(--bg-well); }
	.shard-card-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 0.82rem; }
	.shard-role { font-size: 0.68rem; color: var(--accent-mesh); font-weight: 600; }
	.shard-meta { display: flex; flex-direction: column; gap: 2px; font-size: 0.72rem; color: var(--ink-muted); }
	.hero-deficit-note { padding: 10px 12px; border: 1px solid var(--accent-signal); background-color: var(--accent-signal-soft); font-size: 0.88rem; color: var(--ink-primary); }
	.catalog-results { min-width: 0; max-width: 100%; border: 1px solid var(--hairline-strong); background-color: var(--bg-surface); }
	.results-heading { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px 12px; padding: 10px 16px; border-bottom: 1px solid var(--hairline); background-color: var(--bg-well); font-size: 0.84rem; font-weight: 600; }
	.matrix-controls { display: inline-flex; border: 1px solid var(--hairline-strong); background-color: var(--bg-paper); }
	.filter-btn { min-height: 30px; padding: 4px 10px; border: 0; background: transparent; font-size: 0.72rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.filter-btn.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	.model-rows { display: flex; flex-direction: column; max-height: 440px; overflow-y: auto; }
	.model-row { width: 100%; border: 0; border-bottom: 1px solid var(--hairline); background: transparent; text-align: left; display: flex; justify-content: space-between; gap: 16px; padding: 12px 16px; align-items: center; cursor: pointer; }
	.model-row:hover:not(:disabled) { background-color: var(--bg-well); }
	.model-row:disabled { cursor: default; }
	.model-main { min-width: 0; }
	.model-row:last-child { border-bottom: 0; }
	.model-row.top-pick { background-color: #ebf5f4; }
	.model-row.unfit { opacity: 0.62; }
	.model-title-line { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
	.tier-tag { padding: 2px 7px; font-size: 0.68rem; font-weight: 600; border: 1px solid currentColor; letter-spacing: 0.03em; }
	.tier-tag.best { color: #ffffff; background-color: var(--accent-mesh); border-color: var(--accent-mesh); }
	.tier-tag.multi { color: var(--accent-mesh); background-color: var(--accent-mesh-soft); }
	.tier-tag.sharded { color: var(--ink-primary); background-color: var(--bg-well); }
	.tier-tag.exceeds { color: var(--accent-signal); background-color: var(--accent-signal-soft); }
	.model-license { font-size: 0.73rem; color: var(--ink-subtle); }
	.model-desc { font-size: 0.82rem; color: var(--ink-muted); margin-top: 2px; }
	.model-stats { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; font-size: 0.76rem; text-align: right; flex-shrink: 0; }
	.fit-ok { color: var(--accent-mesh); font-weight: 600; }
	.fit-no { color: var(--accent-signal); }
	.empty-state { padding: 24px; color: var(--ink-muted); font-size: 0.95rem; }
	.launch-wrap { display: flex; flex-direction: column; gap: 8px; }
	.launch-os-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
	.launch-os-label { font-size: 0.76rem; color: var(--ink-muted); }
	.exec-switch { display: inline-flex; border: 1px solid var(--hairline-strong); background-color: var(--bg-well); }
	.exec-opt { min-height: 36px; padding: 6px 11px; border: 0; background: transparent; font-size: 0.76rem; font-weight: 600; color: var(--ink-muted); cursor: pointer; }
	.exec-opt.active { background-color: var(--ink-primary); color: var(--bg-paper); }
	@media (max-width: 1020px) {
		.sim-grid { grid-template-columns: 1fr; }
		.hero-telemetry-grid { grid-template-columns: 1fr; }
	}
	@media (max-width: 768px) {
		.exec-opt, .mode-tab, .filter-btn { min-height: 44px; }
		.section-block { padding-block: 48px; }
		.metrics-bar { grid-template-columns: 1fr 1fr; }
		.metric-cell:nth-child(2) { border-right: 0; }
		.metric-cell:nth-child(1), .metric-cell:nth-child(2) { border-bottom: 1px solid var(--hairline); }
		.fleet-inputs-grid { grid-template-columns: 1fr; }
		.mixed-fields { grid-template-columns: 1fr 1fr; }
		.model-row { flex-direction: column; align-items: flex-start; gap: 10px; }
		.model-stats { align-items: flex-start; text-align: left; }
	}
</style>
