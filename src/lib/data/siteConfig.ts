export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  kind?: "internal" | "anchor" | "external";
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

export interface TopLevelRoute {
  label: string;
  href: string;
  title: string;
  summary: string;
  anchorText: string;
}

export const SITE_CONFIG = {
  name: "Harmony",
  siteName: "Harmony Sovereign",
  tagline:
    "Pool the hardware you already own. Keep every token on your network.",
  description:
    "Turn everyday laptops, mini-PCs, Macs, and desktop GPUs into a private, encrypted AI cluster on your home or office network—zero cloud data egress and $0/mo API spend.",
  origin: "https://harmonysovereign.com",
  url: "https://harmonysovereign.com/",
  repoUrl: "https://github.com/harmony-sovereign/harmony",
  releasesUrl: "https://github.com/harmony-sovereign/harmony/releases/latest",
  releaseVersion: "v0.1.0",
  licenseAgplUrl:
    "https://github.com/harmony-sovereign/harmony/blob/main/LICENSE-AGPL",
  commercialUrl:
    "https://github.com/harmony-sovereign/harmony/blob/main/COMMERCIAL.md",
  securityUrl: "https://github.com/harmony-sovereign/harmony/blob/main/SECURITY.md",
  claUrl: "https://github.com/harmony-sovereign/harmony/blob/main/CLA.md",
  discordUrl: "https://discord.gg/kB9Jh6M6u",
  npmSdkPackage: "@harmony-sovereign/sdk",
  npmMcpPackage: "@harmony-sovereign/mcp-server",
  npmMcpUrl: "https://www.npmjs.com/package/@harmony-sovereign/mcp-server",
  npmSdkUrl: "https://www.npmjs.com/package/@harmony-sovereign/sdk",
  pypiSdkUrl: "https://pypi.org/project/harmony-sovereign/",
  pythonUrl: "https://pypi.org/project/harmony-sovereign/",
  pythonPackage: "harmony-sovereign",
  rustCrate: "harmony-node",
  licensingEmail: "sales@harmonysovereign.com",
  securityEmail: "security@harmonysovereign.com",

} as const;

export const TOP_LEVEL_ROUTES: TopLevelRoute[] = [
  {
    label: "Quickstart",
    href: "/quickstart",
    title: "Zero-Flag CLI Wizard & Binary Quickstart",
    summary:
      "Run ./harmony or .\\harmony.exe to scan local RAM/VRAM, pair a second LAN machine via swarm://, or compile with Metal and CUDA.",
    anchorText: "Open the Harmony Quickstart & CLI Wizard guide",
  },
  {
    label: "Architecture",
    href: "/architecture",
    title: "P2P QUIC Layer Slicing & Federated RAG",
    summary:
      "Zero-CA mutual TLS 1.3 transport over UDP :7777, 40-byte ASWT activation frames, TurboQuant KV compression, and RAGRoute local silos.",
    anchorText: "Explore P2P QUIC & Federated RAG architecture",
  },
  {
    label: "Documentation",
    href: "/docs",
    title: "Complete Developer Documentation Hub",
    summary:
      "Ground-truth guides for CLI flags, Docker Compose, Kubernetes StatefulSets, memory sizing math, mTLS identity, MCP v2, and HTTP APIs.",
    anchorText: "Browse all Harmony Developer Documentation guides",
  },
  {
    label: "SDKs & MCP",
    href: "/sdks",
    title: "TypeScript, Python SDKs & MCP v2 Server",
    summary:
      "Connect @harmony-sovereign/sdk, harmony-sovereign (PyPI), @harmony-sovereign/mcp-server, and OpenAI-compatible HTTP endpoints on :8787.",
    anchorText: "Integrate Harmony SDKs, MCP v2 & OpenAI HTTP APIs",
  },
  {
    label: "Configuration",
    href: "/configuration",
    title: "Hardware Budgets, config.toml & Cluster Deploy",
    summary:
      "Tune Light/Balanced/Dedicated memory presets, 2 GB OS RAM / 350 MB VRAM reserves, Docker Compose files, and Kubernetes manifests.",
    anchorText: "Configure hardware sizing, config.toml & cluster deploys",
  },
];

export const NAV_LINKS: NavLink[] = TOP_LEVEL_ROUTES.map((route) => ({
  label: route.label,
  href: route.href,
  kind: "internal",
}));

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  {
    id: "mcp-server",
    name: "MCP v2 Server",
    packageOrHandle: "@harmony-sovereign/mcp-server",
    summary:
      "Connect Claude Desktop, Cursor, Windsurf, Cline, or VS Code Copilot to federated RAG and deep research.",
    command: "npx -y @harmony-sovereign/mcp-server",
    href: SITE_CONFIG.npmMcpUrl,
    external: true,
    ctaLabel: "MCP Package",
  },
  {
    id: "ts-sdk",
    name: "TypeScript SDK",
    packageOrHandle: "@harmony-sovereign/sdk",
    summary:
      "Typed client libraries under Apache-2.0 for commercial, proprietary, and open-source apps.",
    command: "npm install @harmony-sovereign/sdk",
    href: SITE_CONFIG.npmSdkUrl,
    external: true,
    ctaLabel: "View SDK",
  },
  {
    id: "python-sdk",
    name: "Python SDK",
    packageOrHandle: "harmony-sovereign",
    summary:
      "Python client libraries under Apache-2.0 for commercial, proprietary, and open-source apps.",
    command: "pip install harmony-sovereign",
    href: SITE_CONFIG.pypiSdkUrl,
    external: true,
    ctaLabel: "View SDK",
  },
  {
    id: "docs",
    name: "Developer Docs",
    packageOrHandle: "/docs/quickstart",
    summary:
      "Hardware sizing math, CA-less QUIC mTLS identity, MCP setup, and OpenAI-compatible HTTP API.",
    href: "/docs/quickstart",
    external: false,
    ctaLabel: "Read Docs",
  },
  {
    id: "github",
    name: "Source & Issues",
    packageOrHandle: "github.com/harmony-sovereign/harmony",
    summary:
      "Pure-Rust inference runtime (AGPL-3.0-only / COMMERCIAL.md) plus Apache-2.0 wire protocol, harmony-node, SDKs, and MCP server.",
    href: SITE_CONFIG.repoUrl,
    external: true,
    ctaLabel: "GitHub Repo",
  },
  {
    id: "discord",
    name: "Community Mesh",
    packageOrHandle: "discord.gg/harmony",
    summary:
      "Cluster topology clinics, hardware sizing help, and release coordination with maintainers.",
    href: SITE_CONFIG.discordUrl,
    external: true,
    ctaLabel: "Join Discord",
  },
];
