import { SITE_CONFIG } from '$lib/data/siteConfig';

export type InstallTarget = 'all' | 'cli' | 'python' | 'sdk' | 'mcp' | 'rust' | 'docker';
export type InstallOs = 'all' | 'linux' | 'macos' | 'windows';

export interface InstallCommandItem {
	id: string;
	target: Exclude<InstallTarget, 'all'>;
	os: InstallOs;
	label: string;
	command: string;
	sourceUrl: string;
	notes: string;
}

export function getHarmonyInstallCommands(
	target: InstallTarget = 'all',
	os: InstallOs = 'all'
): InstallCommandItem[] {
	const catalog: InstallCommandItem[] = [
		{
			id: 'cli-unix',
			target: 'cli',
			os: 'linux',
			label: 'Harmony CLI Binary (Linux / macOS)',
			command: 'chmod +x harmony && ./harmony',
			sourceUrl: SITE_CONFIG.repoUrl,
			notes: 'Launches the zero-flag 3-step setup wizard and writes ~/.harmony/config.toml.'
		},
		{
			id: 'cli-macos',
			target: 'cli',
			os: 'macos',
			label: 'Harmony CLI Binary (macOS)',
			command: 'chmod +x harmony && ./harmony scan --workload all-rounder --preset balanced',
			sourceUrl: SITE_CONFIG.repoUrl,
			notes: 'Scans Apple Silicon / CPU RAM and ranks fitting open-weight models.'
		},
		{
			id: 'cli-windows',
			target: 'cli',
			os: 'windows',
			label: 'Harmony CLI Binary (Windows PowerShell)',
			command: '.\\harmony.exe',
			sourceUrl: SITE_CONFIG.repoUrl,
			notes: 'Run inside PowerShell; use .\\target\\release\\harmony.exe for source builds.'
		},
		{
			id: 'pypi-sdk',
			target: 'python',
			os: 'all',
			label: 'Python SDK (PyPI: harmony-sovereign)',
			command: 'pip install harmony-sovereign',
			sourceUrl: SITE_CONFIG.pythonUrl,
			notes: 'Typed Python client for gateway inference, RAG ingestion, and deep research.'
		},
		{
			id: 'npm-sdk',
			target: 'sdk',
			os: 'all',
			label: 'TypeScript SDK (npm: @harmony-sovereign/sdk)',
			command: 'npm install @harmony-sovereign/sdk',
			sourceUrl: SITE_CONFIG.npmSdkUrl,
			notes: 'TypeScript/JavaScript SDK under AGPL-3.0-only / COMMERCIAL.md.'
		},
		{
			id: 'npm-mcp',
			target: 'mcp',
			os: 'all',
			label: 'MCP v2 Server (npm: @harmony-sovereign/mcp-server)',
			command: 'npx -y @harmony-sovereign/mcp-server',
			sourceUrl: SITE_CONFIG.npmMcpUrl,
			notes: 'Bridges Claude Desktop, Cursor, Windsurf, Cline, and VS Code Copilot to Harmony RAG.'
		},
		{
			id: 'rust-cargo',
			target: 'rust',
			os: 'all',
			label: 'Pure-Rust Source Build (Cargo)',
			command: 'cargo build --release && cargo install --path crates/node-daemon',
			sourceUrl: SITE_CONFIG.repoUrl,
			notes: 'Optional features: --features node-daemon/metal (macOS) or node-daemon/cuda (NVIDIA).'
		},
		{
			id: 'docker-sim',
			target: 'docker',
			os: 'all',
			label: 'Docker Compose Multi-Node Simulation',
			command: 'cp .env.example .env && docker compose -f docker-compose.sim.yml up -d --build',
			sourceUrl: `${SITE_CONFIG.origin}/docs/docker`,
			notes: 'Spins up two layer-sliced workers (0-14, 14-28) and OpenAI gateway on port 8000.'
		}
	];

	return catalog.filter((item) => {
		const targetOk = target === 'all' || item.target === target;
		const osOk = os === 'all' || item.os === 'all' || item.os === os;
		return targetOk && osOk;
	});
}
