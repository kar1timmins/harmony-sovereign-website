export type WorkloadKind = 'all-rounder' | 'coding' | 'security' | 'general';

export interface ModelBlueprint {
	id: string;
	displayName: string;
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
	return Math.round(blueprint.weightGb * 1.2 * 10) / 10;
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
