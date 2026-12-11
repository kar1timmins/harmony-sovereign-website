export const GPU_DISPLAY_RESERVE_MB = 350;
export const OS_RAM_RESERVE_MB = 2048;
export const DEFAULT_DEVICE_STORAGE_GB = 500;

export type ResourcePreset = 'light' | 'balanced' | 'dedicated';
export type WorkloadKind = 'all-rounder' | 'coding' | 'security' | 'general';
export type PlannerInputMode = 'preset' | 'custom';
export type PlannerCustomSubMode = 'fleet' | 'mixed';

export interface PresetRatio {
	id: ResourcePreset;
	label: string;
	ramShare: number;
	vramShare: number;
	description: string;
}

export const RESOURCE_PRESETS: Record<ResourcePreset, PresetRatio> = {
	light: {
		id: 'light',
		label: 'Light',
		ramShare: 0.25,
		vramShare: 0.5,
		description: 'Background-safe while you work (25% free RAM, 50% usable VRAM, 2 GB OS reserve).'
	},
	balanced: {
		id: 'balanced',
		label: 'Balanced',
		ramShare: 0.5,
		vramShare: 0.85,
		description: 'Default CLI scanner preset (50% free RAM, 85% usable VRAM after 2 GB OS & 350 MB display reserves).'
	},
	dedicated: {
		id: 'dedicated',
		label: 'Dedicated',
		ramShare: 0.8,
		vramShare: 1.0,
		description: 'Dedicated node mode (--preset dedicated: 80% free RAM capped at 2 GB OS reserve, 100% usable VRAM).'
	}
};

export interface HardwareNodeSpec {
	id: string;
	name: string;
	totalRamGb: number;
	vramGb: number;
	storageGb: number;
	unifiedMemory: boolean;
}

export interface HardwareDevicePreset extends HardwareNodeSpec {
	roleLabel: string;
	gpuLabel: string;
	typicalUsage: string;
	defaultSelected: boolean;
}

export interface NodeBudgetBreakdown {
	totalRamGb: number;
	vramGb: number;
	storageGb: number;
	osReservedRamGb: number;
	displayReservedVramGb: number;
	pledgedRamGb: number;
	pledgedVramGb: number;
	totalBudgetGb: number;
	ragBudgetGb: number;
}

export const HARDWARE_DEVICES: HardwareDevicePreset[] = [
	{
		id: 'work-laptop',
		name: 'Work Laptop',
		roleLabel: 'Entry Gateway + Early Layers',
		totalRamGb: 16,
		vramGb: 0,
		storageGb: 512,
		unifiedMemory: false,
		gpuLabel: 'CPU + TurboQuant KV',
		typicalUsage: 'Everyday MacBook or ThinkPad on Wi-Fi / Ethernet',
		defaultSelected: true
	},
	{
		id: 'office-minipc',
		name: 'Office Mini-PC',
		roleLabel: 'Middle Layers + Docs Index',
		totalRamGb: 16,
		vramGb: 0,
		storageGb: 512,
		unifiedMemory: false,
		gpuLabel: 'CPU + Tantivy / RAG',
		typicalUsage: 'Always-on desk box hosting PDFs, runbooks, and markdown',
		defaultSelected: true
	},
	{
		id: 'desktop-gpu',
		name: 'Desktop Workstation',
		roleLabel: 'Tail Layers + Fast Prefill',
		totalRamGb: 32,
		vramGb: 12,
		storageGb: 1000,
		unifiedMemory: false,
		gpuLabel: '12 GB Discrete GPU',
		typicalUsage: 'Home or studio desktop with RTX 3060 / 4070 class GPU',
		defaultSelected: true
	},
	{
		id: 'mac-mini-24',
		name: 'Mac mini (24 GB)',
		roleLabel: 'Unified Memory Stage',
		totalRamGb: 24,
		vramGb: 16,
		storageGb: 512,
		unifiedMemory: true,
		gpuLabel: 'Apple Silicon Unified',
		typicalUsage: 'Silent unified-memory desktop sharing Metal bandwidth',
		defaultSelected: false
	},
	{
		id: 'spare-tower',
		name: 'Homelab Tower',
		roleLabel: 'High-Capacity Replica',
		totalRamGb: 64,
		vramGb: 24,
		storageGb: 2000,
		unifiedMemory: false,
		gpuLabel: '24 GB GPU + 64 GB RAM',
		typicalUsage: 'Dedicated closet server unlocking 32B–70B models',
		defaultSelected: false
	}
];

function round1dp(val: number): number {
	return Math.round(val * 10) / 10;
}

export function clampPlannerNum(val: number, min: number, max: number): number {
	if (!Number.isFinite(val)) return min;
	return Math.min(max, Math.max(min, val));
}

/**
 * Mirrors `SwarmScanner::propose_setup()` (`crates/node-daemon/src/orchestrator/scanner.rs:772-841`).
 */
export function computeNodeBudgetDetails(
	device: HardwareNodeSpec,
	preset: ResourcePreset
): NodeBudgetBreakdown {
	const ratio = RESOURCE_PRESETS[preset];
	const totalRamGb = Math.max(0, Number.isFinite(device.totalRamGb) ? device.totalRamGb : 0);
	const vramGb = Math.max(0, Number.isFinite(device.vramGb) ? device.vramGb : 0);
	const storageGb = Math.max(0, Number.isFinite(device.storageGb) ? device.storageGb : 0);

	const availRamMb = totalRamGb * 1024;
	const safeCapMb =
		availRamMb > OS_RAM_RESERVE_MB + 1024
			? Math.max(0, availRamMb - OS_RAM_RESERVE_MB)
			: availRamMb / 2;
	const pledgedRamMb = Math.min(availRamMb * ratio.ramShare, safeCapMb);
	const pledgedRamGb = round1dp(pledgedRamMb / 1024);
	const osReservedRamGb = round1dp(Math.max(0, totalRamGb - safeCapMb / 1024));

	let pledgedVramGb = 0;
	let displayReservedVramGb = 0;
	if (!device.unifiedMemory && vramGb > 0) {
		const vramMb = vramGb * 1024;
		displayReservedVramGb = round1dp(Math.min(vramMb, GPU_DISPLAY_RESERVE_MB) / 1024);
		const usableVramMb = Math.max(0, vramMb - GPU_DISPLAY_RESERVE_MB);
		pledgedVramGb = round1dp((usableVramMb / 1024) * ratio.vramShare);
	}

	const totalBudgetGb = round1dp(pledgedRamGb + pledgedVramGb);
	const ragBudgetGb =
		storageGb <= 0
			? 0
			: storageGb < 4
				? round1dp(Math.min(storageGb * 0.25, 1.0))
				: round1dp(Math.min(Math.max(storageGb * 0.25, 1.0), 20.0));

	return {
		totalRamGb,
		vramGb,
		storageGb,
		osReservedRamGb,
		displayReservedVramGb,
		pledgedRamGb,
		pledgedVramGb,
		totalBudgetGb,
		ragBudgetGb
	};
}

export function computeNodeBudgetGb(device: HardwareNodeSpec, preset: ResourcePreset): number {
	return computeNodeBudgetDetails(device, preset).totalBudgetGb;
}

export function formatStorageGb(gb: number): string {
	if (gb >= 1000) {
		const tb = gb / 1000;
		return `${Number.isInteger(tb) ? tb.toFixed(0) : tb.toFixed(2).replace(/0$/, '')} TB`;
	}
	return `${Math.round(gb)} GB`;
}

export interface ModelBlueprint {
	id: string;
	displayName: string;
	paramLabel: string;
	repoId: string;
	spdxLicense: string;
	architecture: 'qwen2' | 'llama' | 'mistral';
	totalLayers: number;
	weightGb: number;
	fp16WeightGb: number;
	minRamPerNodeGb: number;
	requiresHfToken: boolean;
	workloads: WorkloadKind[];
	summary: string;
}

export interface BlueprintFit {
	availableReplicas: number;
	nodesPerReplica: number;
	fitsCluster: boolean;
}

export const MODEL_CATALOG: ModelBlueprint[] = [
	{
		id: 'qwen2.5-1.5b',
		displayName: 'Qwen 2.5 1.5B',
		paramLabel: '1.5B',
		repoId: 'Qwen/Qwen2.5-1.5B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 28,
		weightGb: 1.1,
		fp16WeightGb: 3.1,
		minRamPerNodeGb: 1.5,
		requiresHfToken: false,
		workloads: ['general', 'all-rounder'],
		summary: 'Fast, ultra-lightweight general assistant for edge laptops and mini-PCs.'
	},
	{
		id: 'qwen2.5-coder-1.5b',
		displayName: 'Qwen 2.5 Coder 1.5B',
		paramLabel: '1.5B',
		repoId: 'Qwen/Qwen2.5-Coder-1.5B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 28,
		weightGb: 1.1,
		fp16WeightGb: 3.1,
		minRamPerNodeGb: 1.5,
		requiresHfToken: false,
		workloads: ['coding', 'all-rounder'],
		summary: 'Ultra-lightweight code completion and shell assistant for edge laptops.'
	},
	{
		id: 'qwen2.5-3b',
		displayName: 'Qwen 2.5 3B',
		paramLabel: '3B',
		repoId: 'Qwen/Qwen2.5-3B-Instruct',
		spdxLicense: 'Qwen-Research',
		architecture: 'qwen2',
		totalLayers: 36,
		weightGb: 2.2,
		fp16WeightGb: 6.2,
		minRamPerNodeGb: 2.0,
		requiresHfToken: false,
		workloads: ['security', 'general', 'all-rounder'],
		summary: 'Compact 36-layer model for everyday chat, local RAG, and security triage.'
	},
	{
		id: 'qwen2.5-7b',
		displayName: 'Qwen 2.5 7B',
		paramLabel: '7B',
		repoId: 'Qwen/Qwen2.5-7B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 28,
		weightGb: 5.2,
		fp16WeightGb: 15.2,
		minRamPerNodeGb: 3.0,
		requiresHfToken: false,
		workloads: ['general', 'all-rounder'],
		summary: 'Balanced everyday assistant for local document Q&A, summarization, and JSON tools.'
	},
	{
		id: 'qwen2.5-coder-7b',
		displayName: 'Qwen 2.5 Coder 7B',
		paramLabel: '7B',
		repoId: 'Qwen/Qwen2.5-Coder-7B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 28,
		weightGb: 5.2,
		fp16WeightGb: 15.2,
		minRamPerNodeGb: 3.0,
		requiresHfToken: false,
		workloads: ['coding', 'all-rounder'],
		summary: 'High-efficiency polyglot coding and refactoring model for 16 GB nodes.'
	},
	{
		id: 'foundation-sec-8b',
		displayName: 'Foundation-Sec 8B',
		paramLabel: '8B',
		repoId: 'fdtn-ai/Foundation-Sec-8B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'llama',
		totalLayers: 32,
		weightGb: 5.5,
		fp16WeightGb: 16.1,
		minRamPerNodeGb: 3.5,
		requiresHfToken: false,
		workloads: ['security', 'all-rounder'],
		summary: 'Cybersecurity-tuned model for private log triage, CVE review, and SOC workflows.'
	},
	{
		id: 'qwen2.5-14b',
		displayName: 'Qwen 2.5 14B',
		paramLabel: '14B',
		repoId: 'Qwen/Qwen2.5-14B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 48,
		weightGb: 9.0,
		fp16WeightGb: 29.5,
		minRamPerNodeGb: 4.0,
		requiresHfToken: false,
		workloads: ['general', 'security', 'all-rounder'],
		summary: 'High-accuracy general & analytical reasoning model across 2–3 home or office nodes.'
	},
	{
		id: 'qwen2.5-coder-14b',
		displayName: 'Qwen 2.5 Coder 14B',
		paramLabel: '14B',
		repoId: 'Qwen/Qwen2.5-Coder-14B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 48,
		weightGb: 9.0,
		fp16WeightGb: 29.5,
		minRamPerNodeGb: 4.0,
		requiresHfToken: false,
		workloads: ['coding', 'all-rounder'],
		summary: 'Repository-scale code synthesis, debugging, and unit test generation.'
	},
	{
		id: 'devstral-small-2505',
		displayName: 'Devstral Small 2505 (24B)',
		paramLabel: '24B',
		repoId: 'mistralai/Devstral-Small-2505',
		spdxLicense: 'Apache-2.0',
		architecture: 'mistral',
		totalLayers: 40,
		weightGb: 14.5,
		fp16WeightGb: 47.0,
		minRamPerNodeGb: 6.0,
		requiresHfToken: false,
		workloads: ['coding'],
		summary: 'Agentic software engineering model built for multi-step tool calling.'
	},
	{
		id: 'qwen2.5-32b',
		displayName: 'Qwen 2.5 32B',
		paramLabel: '32B',
		repoId: 'Qwen/Qwen2.5-32B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 64,
		weightGb: 19.5,
		fp16WeightGb: 65.0,
		minRamPerNodeGb: 6.0,
		requiresHfToken: false,
		workloads: ['general', 'security', 'all-rounder'],
		summary: 'Large 64-layer reasoning & deep-research model across pooled LAN workstations.'
	},
	{
		id: 'qwen2.5-coder-32b',
		displayName: 'Qwen 2.5 Coder 32B',
		paramLabel: '32B',
		repoId: 'Qwen/Qwen2.5-Coder-32B-Instruct',
		spdxLicense: 'Apache-2.0',
		architecture: 'qwen2',
		totalLayers: 64,
		weightGb: 19.5,
		fp16WeightGb: 65.0,
		minRamPerNodeGb: 6.0,
		requiresHfToken: false,
		workloads: ['coding', 'all-rounder'],
		summary: 'Flagship open coding model for architecture review and cross-file refactors.'
	},
	{
		id: 'llama-3.3-70b',
		displayName: 'Llama 3.3 70B',
		paramLabel: '70B',
		repoId: 'meta-llama/Llama-3.3-70B-Instruct',
		spdxLicense: 'Llama-3.3',
		architecture: 'llama',
		totalLayers: 80,
		weightGb: 42.5,
		fp16WeightGb: 141.0,
		minRamPerNodeGb: 8.0,
		requiresHfToken: true,
		workloads: ['security', 'general', 'all-rounder'],
		summary: 'Frontier 80-layer reasoning & security model across pooled GPU + RAM clusters (needs HF_TOKEN).'
	}
];

export function computeRequiredGb(blueprint: ModelBlueprint): number {
	return round1dp(blueprint.weightGb * 1.2);
}

export function computeReplicaFit(
	blueprint: ModelBlueprint,
	maxNodeBudgetGb: number,
	clusterPoolGb: number,
	totalNodes: number
): BlueprintFit {
	const pipelineMemGb = blueprint.weightGb * 1.2;
	if (
		totalNodes === 0 ||
		clusterPoolGb < pipelineMemGb ||
		maxNodeBudgetGb < blueprint.minRamPerNodeGb * 0.5
	) {
		return {
			availableReplicas: 0,
			nodesPerReplica: 1,
			fitsCluster: false
		};
	}

	const avgNodeGb = Math.max(clusterPoolGb / totalNodes, 0.1);
	const nodesPerReplica = Math.max(1, Math.ceil(pipelineMemGb / avgNodeGb));
	if (nodesPerReplica > totalNodes) {
		return {
			availableReplicas: 0,
			nodesPerReplica,
			fitsCluster: false
		};
	}

	const rawReplicas = Math.floor(clusterPoolGb / pipelineMemGb);
	const nodeCapped = Math.floor(totalNodes / nodesPerReplica);
	const availableReplicas = Math.min(rawReplicas, nodeCapped);

	return {
		availableReplicas,
		nodesPerReplica,
		fitsCluster: availableReplicas >= 1
	};
}

export function scoreBlueprint(
	blueprint: ModelBlueprint,
	workload: WorkloadKind,
	availableReplicas: number
): number {
	const fitBonus = availableReplicas >= 1 ? 10_000 : 0;
	const licenseBonus =
		!blueprint.requiresHfToken &&
		(blueprint.spdxLicense === 'Apache-2.0' || blueprint.spdxLicense === 'MIT')
			? 250
			: !blueprint.requiresHfToken
				? 100
				: 0;

	let workloadBonus = 0;
	if (workload === 'coding') {
		if (blueprint.id.includes('coder') || blueprint.id.includes('devstral')) {
			workloadBonus = 300;
		} else if (blueprint.workloads.includes('coding')) {
			workloadBonus = 150;
		}
	} else if (workload === 'security') {
		if (blueprint.id === 'foundation-sec-8b') {
			workloadBonus = 320;
		} else if (blueprint.workloads.includes('security') && blueprint.weightGb >= 8.0) {
			workloadBonus = 240;
		} else if (blueprint.workloads.includes('security')) {
			workloadBonus = 220;
		}
	} else if (workload === 'general') {
		workloadBonus = blueprint.workloads.includes('general') ? 250 : 0;
		if (blueprint.id.includes('coder')) workloadBonus -= 40;
	} else {
		workloadBonus = blueprint.workloads.includes('all-rounder') ? 220 : 0;
		if (blueprint.workloads.includes('general')) workloadBonus += 30;
	}

	const capabilityTier = Math.round(20 * Math.log(blueprint.weightGb + 1));
	const haBonus =
		availableReplicas >= 3 ? 85 : availableReplicas === 2 ? 60 : availableReplicas === 1 ? 10 : 0;

	return fitBonus + licenseBonus + workloadBonus + capabilityTier + haBonus;
}

export function formatReplicaTierLabel(replicas: number): string {
	if (replicas <= 0) return 'Needs more pool memory';
	if (replicas === 1) return '1 Replica (Single Pipeline)';
	if (replicas === 2) return '2 Replicas (HA + 2× Concurrency)';
	return `${replicas} Replicas (High Throughput + Dedicated RAG)`;
}

export interface PlannedNodeInput {
	id: string;
	name: string;
	totalRamGb: number;
	vramGb: number;
	storageGb: number;
	pledgedRamGb: number;
	pledgedVramGb: number;
	budgetGb: number;
	ragBudgetGb: number;
}

export interface NodeShardAssignment {
	nodeId: string;
	nodeName: string;
	replicaIndex: number;
	roleLabel: string;
	layerSpan: string;
	layerCount: number;
	memUsedGb: number;
	vramUsedGb: number;
	ramUsedGb: number;
	weightDiskGb: number;
	ragDiskGb: number;
	totalDiskGb: number;
}

export type FitStatusKind = 'best-fit' | 'multi-replica' | 'sharded' | 'exceeds';

export interface ModelClusterPlan {
	model: ModelBlueprint;
	fit: BlueprintFit;
	requiredGb: number;
	fitsMemory: boolean;
	fitsStorage: boolean;
	fitsCluster: boolean;
	workloadScore: number;
	statusKind: FitStatusKind;
	statusLabel: string;
	topologySummary: string;
	shortLayoutLabel: string;
	deficitRamGb: number;
	deficitStorageGb: number;
	totalMemUsedGb: number;
	totalWeightsDiskGb: number;
	totalRagDiskGb: number;
	totalDiskUsedGb: number;
	assignments: NodeShardAssignment[];
}

function allocateLayerCounts(budgets: number[], totalLayers: number): number[] {
	if (budgets.length === 0) return [];
	if (budgets.length === 1) return [totalLayers];
	const sum = budgets.reduce((acc, b) => acc + Math.max(b, 0.1), 0);
	const raw = budgets.map((b) => (Math.max(b, 0.1) / sum) * totalLayers);
	const counts = raw.map((val) => Math.max(1, Math.floor(val)));
	let assigned = counts.reduce((acc, c) => acc + c, 0);

	while (assigned > totalLayers) {
		let maxIdx = 0;
		for (let i = 1; i < counts.length; i++) {
			if (counts[i] > counts[maxIdx]) maxIdx = i;
		}
		if (counts[maxIdx] <= 1) break;
		counts[maxIdx] -= 1;
		assigned -= 1;
	}

	const remainders = raw.map((val, idx) => ({ idx, rem: val - counts[idx] }));
	remainders.sort((a, b) => b.rem - a.rem);
	let cursor = 0;
	while (assigned < totalLayers) {
		const targetIdx = remainders[cursor % remainders.length].idx;
		counts[targetIdx] += 1;
		assigned += 1;
		cursor += 1;
	}
	return counts;
}

export function planModelForCluster(
	model: ModelBlueprint,
	nodes: PlannedNodeInput[],
	workload: WorkloadKind
): ModelClusterPlan {
	const totalNodes = nodes.length;
	const clusterPoolGb = round1dp(nodes.reduce((sum, n) => sum + n.budgetGb, 0));
	const maxNodeBudgetGb = nodes.reduce((max, n) => Math.max(max, n.budgetGb), 0);
	const requiredGb = computeRequiredGb(model);
	const fit = computeReplicaFit(model, maxNodeBudgetGb, clusterPoolGb, totalNodes);
	const workloadScore = scoreBlueprint(model, workload, fit.availableReplicas);
	const fitsMemory = fit.fitsCluster;

	const minPerNodeFloor = model.minRamPerNodeGb * 0.5;
	const deficitPoolGb = Math.max(0, round1dp(requiredGb - clusterPoolGb));
	const deficitNodeGb =
		totalNodes > 0 ? Math.max(0, round1dp(minPerNodeFloor - maxNodeBudgetGb)) : requiredGb;
	const deficitRamGb = Math.max(deficitPoolGb, deficitNodeGb);

	if (!fitsMemory || totalNodes === 0) {
		const deficitText =
			totalNodes === 0
				? 'Add at least 1 device'
				: deficitPoolGb > 0
					? `Exceeds Pool — Needs +${deficitPoolGb.toFixed(1)} GB usable RAM`
					: `Needs ≥${minPerNodeFloor.toFixed(1)} GB usable RAM on 1 node`;
		return {
			model,
			fit,
			requiredGb,
			fitsMemory: false,
			fitsStorage: false,
			fitsCluster: false,
			workloadScore,
			statusKind: 'exceeds',
			statusLabel: deficitText,
			topologySummary: `${requiredGb.toFixed(1)} GB RAM/VRAM pipeline across ${model.totalLayers}L`,
			shortLayoutLabel:
				totalNodes === 0
					? 'No nodes'
					: deficitPoolGb > 0
						? `Needs +${deficitPoolGb.toFixed(1)} GB`
						: `Needs ${minPerNodeFloor.toFixed(1)} GB/node`,
			deficitRamGb,
			deficitStorageGb: 0,
			totalMemUsedGb: 0,
			totalWeightsDiskGb: 0,
			totalRagDiskGb: 0,
			totalDiskUsedGb: 0,
			assignments: []
		};
	}

	const sortedNodes = [...nodes].sort((a, b) => b.budgetGb - a.budgetGb);
	let replicas = fit.availableReplicas;
	const nodesPerReplica = fit.nodesPerReplica;
	if (nodesPerReplica === 1) {
		const standaloneCount = sortedNodes.filter((n) => n.budgetGb >= requiredGb).length;
		if (standaloneCount >= 1) {
			replicas = Math.min(replicas, standaloneCount);
		}
	}
	const activeNodeCount = Math.min(totalNodes, replicas * nodesPerReplica);
	const assignments: NodeShardAssignment[] = [];
	let deficitStorageGb = 0;

	for (let r = 0; r < replicas; r++) {
		const group = sortedNodes.slice(r * nodesPerReplica, (r + 1) * nodesPerReplica);
		const layerCounts = allocateLayerCounts(
			group.map((n) => n.budgetGb),
			model.totalLayers
		);
		let cursor = 0;

		group.forEach((node, idx) => {
			const layers = layerCounts[idx] ?? model.totalLayers;
			const start = cursor;
			const end = cursor + layers;
			cursor = end;

			const fraction = layers / model.totalLayers;
			const memUsedGb = round1dp(Math.min(node.budgetGb, requiredGb * fraction));
			const vramUsedGb = round1dp(Math.min(node.pledgedVramGb, memUsedGb));
			const ramUsedGb = round1dp(Math.max(0, memUsedGb - vramUsedGb));
			const weightDiskGb = round1dp(model.weightGb * fraction);
			const remainingDisk = Math.max(0, node.storageGb - weightDiskGb);
			const ragDiskGb = round1dp(Math.min(node.ragBudgetGb, remainingDisk));
			const totalDiskGb = round1dp(weightDiskGb + ragDiskGb);

			if (node.storageGb < weightDiskGb + 0.2) {
				deficitStorageGb = round1dp(deficitStorageGb + (weightDiskGb + 0.2 - node.storageGb));
			}

			const isGateway = r === 0 && idx === 0;
			const roleLabel =
				nodesPerReplica === 1
					? isGateway
						? 'Gateway + Full Replica'
						: `Replica #${r + 1} Node`
					: isGateway
						? `Gateway + Shard 1/${nodesPerReplica}`
						: `Shard ${idx + 1}/${nodesPerReplica}`;

			assignments.push({
				nodeId: node.id,
				nodeName: node.name,
				replicaIndex: r + 1,
				roleLabel,
				layerSpan: nodesPerReplica === 1 ? `Full ${model.totalLayers}L` : `Layers ${start}–${end}`,
				layerCount: layers,
				memUsedGb,
				vramUsedGb,
				ramUsedGb,
				weightDiskGb,
				ragDiskGb,
				totalDiskGb
			});
		});
	}
	for (let i = activeNodeCount; i < sortedNodes.length; i++) {
		const node = sortedNodes[i];
		const ragDiskGb = round1dp(Math.min(node.ragBudgetGb, node.storageGb));
		assignments.push({
			nodeId: node.id,
			nodeName: node.name,
			replicaIndex: 0,
			roleLabel: 'RAG Silo / Standby',
			layerSpan: 'Local Index Only',
			layerCount: 0,
			memUsedGb: 0,
			vramUsedGb: 0,
			ramUsedGb: 0,
			weightDiskGb: 0,
			ragDiskGb,
			totalDiskGb: ragDiskGb
		});
	}

	const fitsStorage = deficitStorageGb <= 0;
	const totalMemUsedGb = round1dp(assignments.reduce((s, a) => s + a.memUsedGb, 0));
	const totalWeightsDiskGb = round1dp(assignments.reduce((s, a) => s + a.weightDiskGb, 0));
	const totalRagDiskGb = round1dp(assignments.reduce((s, a) => s + a.ragDiskGb, 0));
	const totalDiskUsedGb = round1dp(totalWeightsDiskGb + totalRagDiskGb);

	let statusKind: FitStatusKind = 'sharded';
	let statusLabel = `Fits Across ${nodesPerReplica} Shards`;
	let topologySummary = `${nodesPerReplica} shards across ${nodesPerReplica} nodes (1 replica)`;
	let shortLayoutLabel = `1 replica · ${nodesPerReplica} shards`;

	if (!fitsStorage) {
		statusKind = 'exceeds';
		statusLabel = `Needs +${deficitStorageGb.toFixed(1)} GB Storage`;
		topologySummary = `${nodesPerReplica} shards require ${totalWeightsDiskGb.toFixed(1)} GB disk for weights`;
		shortLayoutLabel = `Needs +${deficitStorageGb.toFixed(1)} GB disk`;
	} else if (nodesPerReplica === 1 && replicas >= 2) {
		statusKind = 'multi-replica';
		statusLabel = 'High Throughput — Multi-Replica';
		topologySummary =
			replicas === totalNodes
				? `${replicas}× full replicas (1 per node for parallel throughput & failover)`
				: `${replicas}× full replicas across ${totalNodes} nodes (parallel throughput & failover)`;
		shortLayoutLabel = `${replicas}× replicas (1/node)`;
	} else if (nodesPerReplica === 1 && replicas === 1) {
		statusKind = 'sharded';
		statusLabel = totalNodes > 1 ? '1 Full Replica + RAG Nodes' : 'Single-Node Fit';
		topologySummary =
			totalNodes > 1
				? `1 full replica on primary node + ${totalNodes - 1} RAG/standby node${totalNodes - 1 > 1 ? 's' : ''}`
				: '1 full replica on 1 node (no sharding required)';
		shortLayoutLabel = totalNodes > 1 ? '1 full replica + RAG' : '1 full replica';
	} else if (replicas >= 2) {
		statusKind = 'multi-replica';
		statusLabel = `${replicas}× Replicas (${nodesPerReplica} Shards Each)`;
		topologySummary = `${replicas}× replicas (${nodesPerReplica} shards each across ${activeNodeCount} nodes)`;
		shortLayoutLabel = `${replicas}× replicas · ${nodesPerReplica} shards ea`;
	} else if (activeNodeCount < totalNodes) {
		topologySummary = `${nodesPerReplica} shards across ${activeNodeCount} nodes (1 replica) + ${totalNodes - activeNodeCount} RAG node`;
		shortLayoutLabel = `1 replica · ${nodesPerReplica} shards`;
	}

	return {
		model,
		fit,
		requiredGb,
		fitsMemory,
		fitsStorage,
		fitsCluster: fitsMemory && fitsStorage,
		workloadScore,
		statusKind,
		statusLabel,
		topologySummary,
		shortLayoutLabel,
		deficitRamGb,
		deficitStorageGb,
		totalMemUsedGb,
		totalWeightsDiskGb,
		totalRagDiskGb,
		totalDiskUsedGb,
		assignments
	};
}

export function rankClusterModels(
	nodes: PlannedNodeInput[],
	workload: WorkloadKind
): ModelClusterPlan[] {
	const plans = MODEL_CATALOG.map((model) => planModelForCluster(model, nodes, workload));
	plans.sort((a, b) => {
		if (a.fitsCluster !== b.fitsCluster) return a.fitsCluster ? -1 : 1;
		if (a.fitsCluster && b.fitsCluster) {
			const aMatch = a.model.workloads.includes(workload) ? 1 : 0;
			const bMatch = b.model.workloads.includes(workload) ? 1 : 0;
			if (bMatch !== aMatch) return bMatch - aMatch;
			if (b.model.weightGb !== a.model.weightGb) return b.model.weightGb - a.model.weightGb;
			if (b.workloadScore !== a.workloadScore) return b.workloadScore - a.workloadScore;
			return b.fit.availableReplicas - a.fit.availableReplicas;
		}
		const scoreA = scoreBlueprint(a.model, workload, 0);
		const scoreB = scoreBlueprint(b.model, workload, 0);
		if (a.requiredGb !== b.requiredGb) return a.requiredGb - b.requiredGb;
		return scoreB - scoreA;
	});
	return plans;
}

export interface PlannerQueryState {
	mode: PlannerInputMode;
	subMode: PlannerCustomSubMode;
	selectedPresetIds: string[];
	devices: number;
	ramGb: number;
	vramGb: number;
	storageGb: number;
	unified: boolean;
	preset: ResourcePreset;
	workload: WorkloadKind;
}

export function buildPlannedNodesFromSpecs(
	specs: HardwareNodeSpec[],
	preset: ResourcePreset
): PlannedNodeInput[] {
	return specs.map((spec) => {
		const b = computeNodeBudgetDetails(spec, preset);
		return {
			id: spec.id,
			name: spec.name,
			totalRamGb: b.totalRamGb,
			vramGb: b.vramGb,
			storageGb: b.storageGb,
			pledgedRamGb: b.pledgedRamGb,
			pledgedVramGb: b.pledgedVramGb,
			budgetGb: b.totalBudgetGb,
			ragBudgetGb: b.ragBudgetGb
		};
	});
}

function encodeWorkloadParam(workload: WorkloadKind): string {
	return workload === 'all-rounder' ? 'all' : workload;
}

function parseWorkloadParam(raw: string | null): WorkloadKind {
	const v = (raw ?? '').trim().toLowerCase();
	if (v === 'coding') return 'coding';
	if (v === 'security') return 'security';
	if (v === 'general') return 'general';
	return 'all-rounder';
}

function parsePresetParam(raw: string | null): ResourcePreset {
	const v = (raw ?? '').trim().toLowerCase();
	if (v === 'light') return 'light';
	if (v === 'dedicated') return 'dedicated';
	return 'balanced';
}

export function serializePlannerQuery(state: Partial<PlannerQueryState>): string {
	const params = new URLSearchParams();
	const mode: PlannerInputMode = state.mode === 'custom' ? 'custom' : 'preset';
	const workload = state.workload ?? 'all-rounder';
	const preset = state.preset ?? 'balanced';

	params.set('mode', mode);
	if (mode === 'custom') {
		if (state.subMode === 'mixed') {
			params.set('sub', 'mixed');
		}
		params.set('devices', String(Math.round(clampPlannerNum(state.devices ?? 3, 1, 16))));
		params.set('ram', String(clampPlannerNum(state.ramGb ?? 8, 1, 512)));
		params.set('vram', String(clampPlannerNum(state.vramGb ?? 0, 0, 192)));
		params.set('storage', String(clampPlannerNum(state.storageGb ?? DEFAULT_DEVICE_STORAGE_GB, 2, 16000)));
		if (state.unified) {
			params.set('unified', '1');
		}
	} else {
		const ids = state.selectedPresetIds ?? [];
		if (ids.length > 0) {
			params.set('presets', ids.join(','));
		}
	}
	if (preset !== 'balanced') {
		params.set('preset', preset);
	}
	params.set('workload', encodeWorkloadParam(workload));
	return `?${params.toString()}`;
}

export function parsePlannerQuery(searchParams: URLSearchParams): PlannerQueryState {
	const defaultPresetIds = HARDWARE_DEVICES.filter((d) => d.defaultSelected).map((d) => d.id);
	const validPresetIds = new Set(HARDWARE_DEVICES.map((d) => d.id));

	const rawMode = (searchParams.get('mode') ?? '').trim().toLowerCase();
	const hasCustomParams =
		rawMode === 'custom' ||
		searchParams.has('devices') ||
		searchParams.has('ram') ||
		searchParams.has('vram');

	const mode: PlannerInputMode = hasCustomParams && rawMode !== 'preset' ? 'custom' : 'preset';
	const subMode: PlannerCustomSubMode =
		(searchParams.get('sub') ?? '').trim().toLowerCase() === 'mixed' ? 'mixed' : 'fleet';

	const rawPresets = (searchParams.get('presets') ?? '')
		.split(',')
		.map((s) => s.trim())
		.filter((s) => validPresetIds.has(s));

	const devices = Math.round(clampPlannerNum(Number(searchParams.get('devices') ?? 3), 1, 16));
	const ramGb = clampPlannerNum(Number(searchParams.get('ram') ?? 8), 1, 512);
	const vramGb = clampPlannerNum(Number(searchParams.get('vram') ?? 0), 0, 192);
	const storageGb = clampPlannerNum(
		Number(searchParams.get('storage') ?? DEFAULT_DEVICE_STORAGE_GB),
		2,
		16000
	);
	const unified = searchParams.get('unified') === '1' || searchParams.get('unified') === 'true';

	return {
		mode,
		subMode,
		selectedPresetIds: rawPresets.length > 0 ? rawPresets : defaultPresetIds,
		devices,
		ramGb,
		vramGb,
		storageGb,
		unified,
		preset: parsePresetParam(searchParams.get('preset')),
		workload: parseWorkloadParam(searchParams.get('workload'))
	};
}


