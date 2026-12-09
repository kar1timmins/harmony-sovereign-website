export interface NavLink {
	label: string;
	href: string;
	external?: boolean;
	kind?: 'internal' | 'anchor' | 'external';
}

export interface EcosystemItem {
	id: string;
	name: string;
	packageOrHandle: string;
	summary: string;
	command?: string;
	href: string;
	external: boolean;
	ctaLabel: string;
}

export const SITE_CONFIG = {
	name: 'AI Swarm',
	tagline: 'Pool the hardware you already own. Keep every token on your network.',
	description:
		'Turn everyday laptops, mini-PCs, Macs, and desktop GPUs into a private, encrypted AI cluster on your home or office network—zero cloud data egress and $0/mo API spend.',
	url: 'https://ai-swarm.dev',
	repoUrl: 'https://github.com/ai-swarm/ai-swarm',
	licenseAgplUrl: 'https://github.com/ai-swarm/ai-swarm/blob/main/LICENSE-AGPL',
	commercialUrl: 'https://github.com/ai-swarm/ai-swarm/blob/main/COMMERCIAL.md',
	claUrl: 'https://github.com/ai-swarm/ai-swarm/blob/main/CLA.md',
	discordUrl: 'https://discord.gg/ai-swarm',
	npmOrgUrl: 'https://www.npmjs.com/package/@ai-swarm/cli',
	npmCliPackage: '@ai-swarm/cli',
	npmSdkPackage: '@ai-swarm/sdk',
	npmMcpPackage: '@ai-swarm/mcp-server',
	npmMcpUrl: 'https://www.npmjs.com/package/@ai-swarm/mcp-server',
	npmSdkUrl: 'https://www.npmjs.com/package/@ai-swarm/sdk',
	pythonPackage: 'ai-swarm',
	rustCrate: 'ai-swarm-node',
	licensingEmail: 'licensing@ai-swarm.dev',
	securityEmail: 'security@ai-swarm.dev'
} as const;

export const NAV_LINKS: NavLink[] = [
	{ label: 'Developer Docs', href: '/docs/quickstart', kind: 'internal' },
	{ label: 'npm Registry', href: SITE_CONFIG.npmOrgUrl, external: true, kind: 'external' },
	{ label: 'MCP Server', href: '/docs/mcp-integration', kind: 'internal' },
	{ label: 'GitHub', href: SITE_CONFIG.repoUrl, external: true, kind: 'external' },
	{ label: 'Discord', href: SITE_CONFIG.discordUrl, external: true, kind: 'external' },
	{ label: 'Open Source / Pro', href: '/#editions', kind: 'anchor' }
];

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
	{
		id: 'cli-npm',
		name: 'CLI & Node Launcher',
		packageOrHandle: '@ai-swarm/cli',
		summary: 'Scan local hardware, size model layers, and join or start a LAN swarm from any terminal.',
		command: 'npx @ai-swarm/cli scan',
		href: SITE_CONFIG.npmOrgUrl,
		external: true,
		ctaLabel: 'npm Registry'
	},
	{
		id: 'mcp-server',
		name: 'MCP v2 Server',
		packageOrHandle: '@ai-swarm/mcp-server',
		summary:
			'Connect Claude Desktop, Cursor, Windsurf, Cline, or VS Code Copilot to federated RAG and deep research.',
		command: 'npx -y @ai-swarm/mcp-server',
		href: SITE_CONFIG.npmMcpUrl,
		external: true,
		ctaLabel: 'MCP Package'
	},
	{
		id: 'ts-python-sdk',
		name: 'TypeScript & Python SDKs',
		packageOrHandle: '@ai-swarm/sdk · ai-swarm',
		summary: 'Typed client libraries under AGPL-3.0-only for home/OSS, or COMMERCIAL.md for proprietary apps.',
		command: 'npm install @ai-swarm/sdk',
		href: SITE_CONFIG.npmSdkUrl,
		external: true,
		ctaLabel: 'View SDK'
	},
	{
		id: 'docs',
		name: 'Developer Docs',
		packageOrHandle: '/docs/quickstart',
		summary: 'Hardware sizing math, CA-less QUIC mTLS identity, MCP setup, and OpenAI-compatible HTTP API.',
		href: '/docs/quickstart',
		external: false,
		ctaLabel: 'Read Docs'
	},
	{
		id: 'github',
		name: 'Source & Issues',
		packageOrHandle: 'github.com/ai-swarm',
		summary: 'Pure-Rust inference engine, runtime, wire protocol, and SDKs (AGPL-3.0-only / COMMERCIAL.md).',
		href: SITE_CONFIG.repoUrl,
		external: true,
		ctaLabel: 'GitHub Repo'
	},
	{
		id: 'discord',
		name: 'Community Mesh',
		packageOrHandle: 'discord.gg/ai-swarm',
		summary: 'Cluster topology clinics, hardware sizing help, and release coordination with maintainers.',
		href: SITE_CONFIG.discordUrl,
		external: true,
		ctaLabel: 'Join Discord'
	}
];
