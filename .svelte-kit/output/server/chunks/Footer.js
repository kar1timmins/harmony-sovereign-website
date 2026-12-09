import { a as attr, e as escape_html, c as ensure_array_like, s as stringify } from "./index.js";
const SITE_CONFIG = {
  name: "AI Swarm",
  repoUrl: "https://github.com/ai-swarm/ai-swarm",
  licenseAgplUrl: "https://github.com/ai-swarm/ai-swarm/blob/main/LICENSE-AGPL",
  commercialUrl: "https://github.com/ai-swarm/ai-swarm/blob/main/COMMERCIAL.md",
  claUrl: "https://github.com/ai-swarm/ai-swarm/blob/main/CLA.md",
  discordUrl: "https://discord.gg/ai-swarm",
  npmOrgUrl: "https://www.npmjs.com/package/@ai-swarm/cli",
  npmMcpUrl: "https://www.npmjs.com/package/@ai-swarm/mcp-server",
  npmSdkUrl: "https://www.npmjs.com/package/@ai-swarm/sdk",
  licensingEmail: "licensing@ai-swarm.dev",
  securityEmail: "security@ai-swarm.dev"
};
const NAV_LINKS = [
  { label: "Developer Docs", href: "/docs/quickstart", kind: "internal" },
  { label: "npm Registry", href: SITE_CONFIG.npmOrgUrl, external: true, kind: "external" },
  { label: "MCP Server", href: "/docs/mcp-integration", kind: "internal" },
  { label: "GitHub", href: SITE_CONFIG.repoUrl, external: true, kind: "external" },
  { label: "Discord", href: SITE_CONFIG.discordUrl, external: true, kind: "external" },
  { label: "Open Source / Pro", href: "/#editions", kind: "anchor" }
];
const ECOSYSTEM_ITEMS = [
  {
    id: "cli-npm",
    name: "CLI & Node Launcher",
    packageOrHandle: "@ai-swarm/cli",
    summary: "Scan local hardware, size model layers, and join or start a LAN swarm from any terminal.",
    command: "npx @ai-swarm/cli scan",
    href: SITE_CONFIG.npmOrgUrl,
    external: true,
    ctaLabel: "npm Registry"
  },
  {
    id: "mcp-server",
    name: "MCP v2 Server",
    packageOrHandle: "@ai-swarm/mcp-server",
    summary: "Connect Claude Desktop, Cursor, Windsurf, Cline, or VS Code Copilot to federated RAG and deep research.",
    command: "npx -y @ai-swarm/mcp-server",
    href: SITE_CONFIG.npmMcpUrl,
    external: true,
    ctaLabel: "MCP Package"
  },
  {
    id: "ts-python-sdk",
    name: "TypeScript & Python SDKs",
    packageOrHandle: "@ai-swarm/sdk · ai-swarm",
    summary: "Typed client libraries under AGPL-3.0-only for home/OSS, or COMMERCIAL.md for proprietary apps.",
    command: "npm install @ai-swarm/sdk",
    href: SITE_CONFIG.npmSdkUrl,
    external: true,
    ctaLabel: "View SDK"
  },
  {
    id: "docs",
    name: "Developer Docs",
    packageOrHandle: "/docs/quickstart",
    summary: "Hardware sizing math, CA-less QUIC mTLS identity, MCP setup, and OpenAI-compatible HTTP API.",
    href: "/docs/quickstart",
    external: false,
    ctaLabel: "Read Docs"
  },
  {
    id: "github",
    name: "Source & Issues",
    packageOrHandle: "github.com/ai-swarm",
    summary: "Pure-Rust inference engine, runtime, wire protocol, and SDKs (AGPL-3.0-only / COMMERCIAL.md).",
    href: SITE_CONFIG.repoUrl,
    external: true,
    ctaLabel: "GitHub Repo"
  },
  {
    id: "discord",
    name: "Community Mesh",
    packageOrHandle: "discord.gg/ai-swarm",
    summary: "Cluster topology clinics, hardware sizing help, and release coordination with maintainers.",
    href: SITE_CONFIG.discordUrl,
    external: true,
    ctaLabel: "Join Discord"
  }
];
function Navbar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let menuOpen = false;
    $$renderer2.push(`<header class="site-header svelte-rfuq4y"><div class="container nav-inner svelte-rfuq4y"><a href="/" class="brand svelte-rfuq4y"${attr("aria-label", `${stringify(SITE_CONFIG.name)} Home`)}><svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="4" fill="#111315"></rect><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#0F766E" stroke-width="2"></rect><rect x="18" y="5" width="9" height="9" rx="1.5" stroke="#F7F6F2" stroke-width="2"></rect><rect x="11.5" y="18" width="9" height="9" rx="1.5" stroke="#D94E1F" stroke-width="2"></rect><path d="M14 9.5H18M9.5 14V18L11.5 20M22.5 14V18L20.5 20" stroke="#D8D4CC" stroke-width="1.5"></path></svg> <span class="brand-name">${escape_html(SITE_CONFIG.name)}</span></a> <nav class="desktop-nav svelte-rfuq4y" aria-label="Primary"><!--[-->`);
    const each_array = ensure_array_like(NAV_LINKS);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      $$renderer2.push(`<a${attr("href", item.href)}${attr("target", item.external ? "_blank" : void 0)}${attr("rel", item.external ? "noopener noreferrer" : void 0)} class="nav-link svelte-rfuq4y">${escape_html(item.label)}`);
      if (item.external) {
        $$renderer2.push(`<!--[0--><span class="ext-arrow svelte-rfuq4y" aria-hidden="true">↗</span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></a>`);
    }
    $$renderer2.push(`<!--]--></nav> <div class="nav-actions svelte-rfuq4y"><a href="/#pool-simulator" class="btn-primary nav-cta svelte-rfuq4y">Size Your Hardware</a> <button type="button" class="menu-toggle svelte-rfuq4y"${attr("aria-expanded", menuOpen)} aria-controls="mobile-nav-drawer" aria-label="Toggle navigation menu">${escape_html("Menu")}</button></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></header>`);
  });
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    $$renderer2.push(`<footer class="site-footer svelte-jz8lnl"><div class="container footer-grid svelte-jz8lnl"><div class="footer-brand-col"><div class="footer-brand svelte-jz8lnl"><svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="4" fill="#111315"></rect><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#0F766E" stroke-width="2"></rect><rect x="18" y="5" width="9" height="9" rx="1.5" stroke="#F7F6F2" stroke-width="2"></rect><rect x="11.5" y="18" width="9" height="9" rx="1.5" stroke="#D94E1F" stroke-width="2"></rect></svg> <span>${escape_html(SITE_CONFIG.name)}</span></div> <p class="footer-summary svelte-jz8lnl">Peer-to-peer distributed transformer inference and federated local RAG across everyday
				home and office hardware.</p> <p class="footer-legal mono svelte-jz8lnl">Runtime &amp; SDKs: <a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">AGPL-3.0-only</a> (Home Free) · <a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">COMMERCIAL.md</a> (Office/Enterprise) · <a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">CLA.md</a></p></div> <div class="footer-col"><h3 class="footer-heading svelte-jz8lnl">Documentation</h3> <ul class="svelte-jz8lnl"><li class="svelte-jz8lnl"><a href="/docs/quickstart" class="svelte-jz8lnl">Quickstart &amp; CLI Wizard</a></li> <li class="svelte-jz8lnl"><a href="/docs/docker" class="svelte-jz8lnl">Docker &amp; Compose</a></li> <li class="svelte-jz8lnl"><a href="/docs/kubernetes" class="svelte-jz8lnl">Kubernetes</a></li> <li class="svelte-jz8lnl"><a href="/docs/hardware-sizing" class="svelte-jz8lnl">Hardware Sizing</a></li> <li class="svelte-jz8lnl"><a href="/docs/quic-security" class="svelte-jz8lnl">QUIC &amp; mTLS Security</a></li> <li class="svelte-jz8lnl"><a href="/docs/mcp-integration" class="svelte-jz8lnl">MCP Integration</a></li> <li class="svelte-jz8lnl"><a href="/docs/api-reference" class="svelte-jz8lnl">HTTP API Reference</a></li></ul></div> <div class="footer-col"><h3 class="footer-heading svelte-jz8lnl">Packages &amp; Community</h3> <ul class="svelte-jz8lnl"><li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.npmOrgUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">npm: @ai-swarm/cli ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.npmMcpUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">MCP: @ai-swarm/mcp-server ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.npmSdkUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">SDK: @ai-swarm/sdk ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.repoUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">GitHub ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.discordUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">Discord ↗</a></li></ul></div> <div class="footer-col"><h3 class="footer-heading svelte-jz8lnl">Licensing &amp; Security</h3> <ul class="svelte-jz8lnl"><li class="svelte-jz8lnl"><a href="/#editions" class="svelte-jz8lnl">Home (AGPL-3.0) vs. Pro</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">LICENSE-AGPL (AGPL-3.0-only) ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">COMMERCIAL.md ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">CLA.md ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", `mailto:${stringify(SITE_CONFIG.licensingEmail)}`)} class="svelte-jz8lnl">${escape_html(SITE_CONFIG.licensingEmail)}</a></li> <li class="svelte-jz8lnl"><a${attr("href", `mailto:${stringify(SITE_CONFIG.securityEmail)}`)} class="svelte-jz8lnl">${escape_html(SITE_CONFIG.securityEmail)}</a></li></ul></div></div></footer>`);
  });
}
export {
  ECOSYSTEM_ITEMS as E,
  Footer as F,
  Navbar as N,
  SITE_CONFIG as S
};
