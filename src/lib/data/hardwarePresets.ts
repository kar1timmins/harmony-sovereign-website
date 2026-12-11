export const GPU_DISPLAY_RESERVE_MB = 350;
export const OS_RAM_RESERVE_MB = 2048;

export type ResourcePreset = 'light' | 'balanced' | 'dedicated';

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
		description: 'Background-safe while you work (25% free RAM, 50% usable VRAM).'
	},
	balanced: {
		id: 'balanced',
		label: 'Balanced',
		ramShare: 0.5,
		vramShare: 0.85,
		description: 'Default CLI scanner preset (50% free RAM, 85% usable VRAM after 350 MB display reserve).'
	},
	dedicated: {
		id: 'dedicated',
		label: 'Dedicated',
		ramShare: 0.8,
		vramShare: 1.0,
		description: 'Dedicated node mode (--preset dedicated: 80% free RAM, 100% usable VRAM after 350 MB display reserve).'
	}
};

export interface HardwareDevicePreset {
	id: string;
	name: string;
	roleLabel: string;
	totalRamGb: number;
	vramGb: number;
	unifiedMemory: boolean;
	gpuLabel: string;
	typicalUsage: string;
	defaultSelected: boolean;
}

export const HARDWARE_DEVICES: HardwareDevicePreset[] = [
	{
		id: 'work-laptop',
		name: 'Work Laptop',
		roleLabel: 'Entry Gateway + Early Layers',
		totalRamGb: 16,
		vramGb: 0,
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
		unifiedMemory: false,
		gpuLabel: '24 GB GPU + 64 GB RAM',
		typicalUsage: 'Dedicated closet server unlocking 32B–70B models',
		defaultSelected: false
	}
];

export function computeNodeBudgetGb(
	device: HardwareDevicePreset,
	preset: ResourcePreset
): number {
	const ratio = RESOURCE_PRESETS[preset];
	const osReserveGb = OS_RAM_RESERVE_MB / 1024;
	const availRamGb = Math.max(0, device.totalRamGb - osReserveGb);

	if (device.unifiedMemory) {
		// Unified memory shares a single physical pool; cap against available RAM.
		const unifiedUsableGb = Math.max(device.vramGb, availRamGb);
		return Math.round(unifiedUsableGb * ratio.ramShare * 10) / 10;
	}

	const displayReserveGb = device.vramGb > 0 ? GPU_DISPLAY_RESERVE_MB / 1024 : 0;
	const usableVramGb = Math.max(0, device.vramGb - displayReserveGb);
	const contributedRam = availRamGb * ratio.ramShare;
	const contributedVram = usableVramGb * ratio.vramShare;
	return Math.round((contributedRam + contributedVram) * 10) / 10;
}
