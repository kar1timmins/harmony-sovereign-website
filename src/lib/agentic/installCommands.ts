import { SITE_CONFIG } from '$lib/data/siteConfig';
import { getPlatformDownload } from '$lib/downloads';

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
	const win = getPlatformDownload('windows-x64');
	const mac = getPlatformDownload('macos-arm64');
	const linux = getPlatformDownload('linux-x64');

	const catalog: InstallCommandItem[] = [
		{
			id: 'cli-unix',
			target: 'cli',
			os: 'linux',
			label: 'Harmony CLI Binary (Linux x86_64)',
			command: linux.installCommand,
			sourceUrl: linux.downloadUrl,
			notes: 'Downloads the pinned Linux x86_64 binary and SHA256SUMS.txt, verifies sha256sum before chmod +x, and launches the zero-flag 3-step setup wizard.'
		},
		{
			id: 'cli-macos',
			target: 'cli',
			os: 'macos',
			label: 'Harmony CLI Binary (macOS Apple Silicon M1–M4)',
			command: mac.installCommand,
			sourceUrl: mac.downloadUrl,
			notes: 'Downloads pinned harmony-macos-arm64 and SHA256SUMS.txt, verifies shasum -a 256 before chmod +x, and launches the zero-flag setup wizard.'
		},
		{
			id: 'cli-windows',
			target: 'cli',
			os: 'windows',
			label: 'Harmony CLI Binary (Windows PowerShell x64)',
			command: win.installCommand,
			sourceUrl: win.downloadUrl,
			notes: 'Downloads pinned harmony-windows-x86_64.exe and SHA256SUMS.txt, verifies SHA-256 via Get-FileHash before launching harmony.exe. No Rust toolchain required.'
		},
		{
			id: 'pypi-sdk',
			target: 'python',
			os: 'all',
			label: 'Python SDK (PyPI: harmony-sovereign)',
			command: 'pip install harmony-sovereign',
			sourceUrl: SITE_CONFIG.pythonUrl,
			notes: 'Typed sync/async Python client (HarmonySovereignClient) for Federated RAG, Starlark deep research, cluster status, and Ed25519 receipt verification.'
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
			label: 'Docker Compose Multi-Node Stack',
			command: 'cp .env.example .env && docker compose up -d --build',
			sourceUrl: `${SITE_CONFIG.origin}/docs/docker`,
			notes: 'Spins up two layer-sliced workers (0-14, 14-28), OpenAI gateway (:8000), Prometheus (:9090), and Grafana (:3000).'
		}
	];

	return catalog.filter((item) => {
		const targetOk = target === 'all' || item.target === target;
		const osOk = os === 'all' || item.os === 'all' || item.os === os;
		return targetOk && osOk;
	});
}
