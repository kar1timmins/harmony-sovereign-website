import { a as attr, b as attr_class, e as escape_html, d as derived, c as ensure_array_like, f as stringify } from "../../chunks/root.js";
import { N as Navbar, F as Footer } from "../../chunks/Footer.js";
import { C as CodeCopyBlock } from "../../chunks/CodeCopyBlock.js";
import { T as TOP_LEVEL_ROUTES, S as SITE_CONFIG } from "../../chunks/siteConfig.js";
import { H as HowItWorksTransition, A as AgenticWorkloadsSection } from "../../chunks/AgenticWorkloadsSection.js";
import { I as InteractiveCliWizard } from "../../chunks/InteractiveCliWizard.js";
import { H as HARDWARE_DEVICES, D as DEFAULT_DEVICE_STORAGE_GB, c as computeNodeBudgetDetails, r as rankClusterModels, s as serializePlannerQuery, b as buildPlannedNodesFromSpecs } from "../../chunks/hardware-planner.js";
import { E as EcosystemLinks } from "../../chunks/EcosystemLinks.js";
import { b as buildPageSchemaGraph, S as SeoHead } from "../../chunks/schema.js";
function HomeSwarmCanvas($$renderer) {
  let mode = "local";
  let egressLabel = derived(() => "0 B external egress");
  let costLabel = derived(() => "$0/mo API spend");
  let routeStatus = derived(
    () => "QUIC mTLS 1.3 · UDP :7777 · ASWT f16 activations stay inside your network"
  );
  $$renderer.push(`<section class="schematic-card svelte-1lrtdwh" aria-label="Home and office network topology schematic"><div class="schematic-toolbar svelte-1lrtdwh"><div class="mode-switch svelte-1lrtdwh" role="tablist" aria-label="Inference routing mode"><button type="button" role="tab"${attr("aria-selected", mode === "local")}${attr_class("mode-btn svelte-1lrtdwh", void 0, { "active-local": mode === "local" })}>Local Swarm</button> <button type="button" role="tab"${attr("aria-selected", mode === "cloud")}${attr_class("mode-btn svelte-1lrtdwh", void 0, { "active-cloud": mode === "cloud" })}>External Cloud</button></div> <div class="telemetry-strip tabular mono svelte-1lrtdwh"><span${attr_class("svelte-1lrtdwh", void 0, {
    "egress-alert": mode === "cloud",
    "egress-safe": mode === "local"
  })}>${escape_html(egressLabel())}</span> <span class="sep svelte-1lrtdwh" aria-hidden="true">·</span> <span>${escape_html(costLabel())}</span></div></div> <div class="svg-frame svelte-1lrtdwh"><svg viewBox="0 0 640 360" width="100%" role="img" aria-labelledby="swarm-schematic-title swarm-schematic-desc" class="svelte-1lrtdwh"><title id="swarm-schematic-title">Local network hardware pooling schematic compared with external cloud routing</title><desc id="swarm-schematic-desc">Three machines inside a home or office network boundary—a Work Laptop, an Office Mini-PC,
				and a Desktop Workstation—share a 48-layer model over encrypted QUIC links with zero
				external egress in Local Swarm mode.</desc><rect x="16" y="18" width="430" height="324" rx="4" fill="#FBF9F5"${attr("stroke", "#0F766E")} stroke-width="1.5"></rect><text x="30" y="42" class="svg-zone-title svelte-1lrtdwh">HOME / OFFICE NETWORK BOUNDARY</text><text x="30" y="59" class="svg-mono-sub svelte-1lrtdwh">192.168.1.0/24 · mTLS 1.3 PeerId</text><line x1="446" y1="145" x2="446" y2="215"${attr("stroke", "#0F766E")} stroke-width="3"></line><rect x="426" y="168" width="40" height="24" rx="2"${attr("fill", "#E0F0EE")}${attr("stroke", "#0F766E")} stroke-width="1.25"></rect><text x="446" y="184" text-anchor="middle" class="svg-gate-label svelte-1lrtdwh"${attr("fill", "#0F766E")}>${escape_html("SEALED")}</text><rect x="484" y="78" width="140" height="204" rx="4"${attr("fill", "#EFECE6")}${attr("stroke", "#D8D4CC")} stroke-width="1.5"${attr("stroke-dasharray", "5 4")}></rect><text x="554" y="106" text-anchor="middle" class="svg-zone-title svelte-1lrtdwh">EXTERNAL CLOUD</text><text x="554" y="126" text-anchor="middle" class="svg-node-sub svelte-1lrtdwh">Third-party API</text><rect x="504" y="150" width="100" height="58" rx="2" fill="#FBF9F5"${attr("stroke", "#C9C3B8")} stroke-width="1.2"></rect><text x="554" y="175" text-anchor="middle" class="svg-node-title svelte-1lrtdwh">Remote GPU</text><text x="554" y="193" text-anchor="middle" class="svg-mono-sub svelte-1lrtdwh">${escape_html("Disconnected")}</text><text x="554" y="238" text-anchor="middle" class="svg-mono-sub svelte-1lrtdwh"${attr("fill", "#6B7178")}>${escape_html("No traffic sent")}</text><path d="M 142 150 L 194 150" fill="none"${attr("stroke", "#0F766E")} stroke-width="2"></path><path d="M 326 150 L 352 150 L 352 246 L 326 246" fill="none"${attr("stroke", "#0F766E")} stroke-width="2"></path><path d="M 88 192 L 88 246 L 194 246" fill="none"${attr("stroke", "#0F766E")} stroke-width="2"></path>`);
  {
    $$renderer.push(`<!--[0--><path d="M 142 150 L 194 150 M 326 150 L 352 150 L 352 246 L 326 246 M 194 246 L 88 246 L 88 192" fill="none" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="6 8" class="flow-line-local svelte-1lrtdwh"></path>`);
  }
  $$renderer.push(`<!--]--><g transform="translate(30, 88)"><rect width="112" height="104" rx="3" fill="#EFECE6" stroke="#111315" stroke-width="1.25"></rect><text x="10" y="22" class="svg-node-title svelte-1lrtdwh">Work Laptop</text><text x="10" y="38" class="svg-node-sub svelte-1lrtdwh">16 GB RAM · CPU</text><rect x="10" y="50" width="92" height="20" rx="2" fill="#E0F0EE" stroke="#0F766E"></rect><text x="56" y="64" text-anchor="middle" class="svg-layer-tag svelte-1lrtdwh" fill="#0F766E">Layers [0..16)</text><text x="10" y="89" class="svg-mono-sub svelte-1lrtdwh">Gateway :8787</text></g><g transform="translate(194, 88)"><rect width="132" height="104" rx="3" fill="#EFECE6" stroke="#111315" stroke-width="1.25"></rect><text x="10" y="22" class="svg-node-title svelte-1lrtdwh">Office Mini-PC</text><text x="10" y="38" class="svg-node-sub svelte-1lrtdwh">16 GB RAM · Docs</text><rect x="10" y="50" width="112" height="20" rx="2" fill="#E0F0EE" stroke="#0F766E"></rect><text x="66" y="64" text-anchor="middle" class="svg-layer-tag svelte-1lrtdwh" fill="#0F766E">Layers [16..32)</text><text x="10" y="89" class="svg-mono-sub svelte-1lrtdwh">BM25 + RAGRoute</text></g><g transform="translate(194, 212)"><rect width="132" height="106" rx="3" fill="#EFECE6" stroke="#111315" stroke-width="1.25"></rect><text x="10" y="22" class="svg-node-title svelte-1lrtdwh">Desktop GPU</text><text x="10" y="38" class="svg-node-sub svelte-1lrtdwh">12 GB VRAM + 32 GB</text><rect x="10" y="50" width="112" height="20" rx="2" fill="#E0F0EE" stroke="#0F766E"></rect><text x="66" y="64" text-anchor="middle" class="svg-layer-tag svelte-1lrtdwh" fill="#0F766E">Layers [32..48)</text><text x="10" y="90" class="svg-mono-sub svelte-1lrtdwh">QUIC UDP :7777</text></g><g transform="translate(30, 268)"><rect width="144" height="50" rx="2" fill="#F7F6F2" stroke="#D8D4CC"></rect><text x="10" y="20" class="svg-mono-sub svelte-1lrtdwh">POOLED PIPELINE</text><text x="10" y="38" class="svg-node-title svelte-1lrtdwh">Qwen 2.5 14B · 48L</text></g></svg></div> <div class="schematic-footer mono svelte-1lrtdwh"><span>${escape_html(routeStatus())}</span></div></section>`);
}
function HeroSovereign($$renderer) {
  let activeTab = "scan";
  let execBin = "./harmony";
  let snippets = derived(() => ({
    scan: {
      label: "1. Inspect local RAM, VRAM & LAN peers",
      code: `${execBin} scan --workload coding --preset balanced`,
      note: "Profiles usable memory (reserving 2 GB OS RAM and 350 MB display VRAM) and ranks models."
    },
    serve: {
      label: "2. Start gateway + host auto-sized layers",
      code: `${execBin} --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --knowledge-dir ./docs serve`,
      note: "Exposes OpenAI-compatible HTTP on 127.0.0.1:8787 and encrypted QUIC mesh on UDP :7777."
    },
    contribute: {
      label: "3. Join a second machine on your LAN",
      code: `${execBin} --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --bootstrap-peers 192.168.1.10:7777 contribute`,
      note: "Auto-discovers uncovered layers, downloads only its slice, and joins over mutual TLS 1.3."
    }
  }));
  let currentSnippet = derived(() => snippets()[activeTab]);
  $$renderer.push(`<section class="hero-section svelte-1eanah0"><div class="container hero-grid svelte-1eanah0"><div class="hero-copy svelte-1eanah0"><h1 class="hero-title svelte-1eanah0">Harmony Sovereign: Decentralized LLM Inference &amp; Federated RAG</h1> <p class="hero-lead svelte-1eanah0">Pool the hardware you already own—laptops, mini-PCs, Apple Silicon Macs, and desktop
				GPUs—over encrypted QUIC to shard open-weight models and search private local documents
				with zero cloud leakage and $0/mo API bills.</p> <div class="hero-actions svelte-1eanah0"><a href="#pool-simulator" class="btn-primary svelte-1eanah0">Calculate Your Pool</a> <a href="/docs/quickstart" class="btn-secondary svelte-1eanah0">Read Quickstart</a></div> <div class="quickstart-box svelte-1eanah0"><div class="quickstart-controls svelte-1eanah0"><div class="tab-bar svelte-1eanah0" role="tablist" aria-label="Quickstart CLI steps"><button type="button" role="tab"${attr("aria-selected", activeTab === "scan")}${attr_class("tab-btn svelte-1eanah0", void 0, { "active": activeTab === "scan" })}>Scan</button> <button type="button" role="tab"${attr("aria-selected", activeTab === "serve")}${attr_class("tab-btn svelte-1eanah0", void 0, { "active": activeTab === "serve" })}>Serve Gateway</button> <button type="button" role="tab"${attr("aria-selected", activeTab === "contribute")}${attr_class("tab-btn svelte-1eanah0", void 0, { "active": activeTab === "contribute" })}>Add Peer</button></div> <div class="exec-bar mono svelte-1eanah0" role="group" aria-label="Executable path"><button type="button"${attr_class("exec-btn svelte-1eanah0", void 0, { "active": execBin === "./harmony" })}>./harmony</button> <button type="button"${attr_class("exec-btn svelte-1eanah0", void 0, { "active": execBin === ".\\harmony.exe" })}>.\\harmony.exe</button></div></div> `);
  CodeCopyBlock($$renderer, {
    label: currentSnippet().label,
    code: currentSnippet().code,
    compact: true
  });
  $$renderer.push(`<!----> <p class="snippet-note svelte-1eanah0">${escape_html(currentSnippet().note)} On macOS/Linux run <code class="mono">chmod +x harmony</code> once;
					from Windows source builds use <code class="mono">.\\target\\release\\harmony.exe</code>.</p></div></div> <div class="hero-visual svelte-1eanah0">`);
  HomeSwarmCanvas($$renderer);
  $$renderer.push(`<!----></div></div></section>`);
}
function SitelinkFeatureGrid($$renderer) {
  $$renderer.push(`<section id="platform-overview" class="section-block svelte-11q3o3v" aria-labelledby="platform-overview-heading"><div class="container"><div class="section-header svelte-11q3o3v"><h2 id="platform-overview-heading" class="svelte-11q3o3v">Explore Harmony Sovereign capabilities</h2> <p class="section-lead svelte-11q3o3v">Navigate directly to quickstart binaries, QUIC layer-slicing architecture, developer docs,
				SDKs &amp; MCP tooling, and hardware pool configuration.</p></div> <div class="route-grid svelte-11q3o3v"><!--[-->`);
  const each_array = ensure_array_like(TOP_LEVEL_ROUTES);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let route = each_array[$$index];
    $$renderer.push(`<article class="route-card svelte-11q3o3v"><span class="route-label mono svelte-11q3o3v">${escape_html(route.href)}</span> <h3 class="svelte-11q3o3v">${escape_html(route.title)}</h3> <p class="svelte-11q3o3v">${escape_html(route.summary)}</p> <a${attr("href", route.href)} class="route-link svelte-11q3o3v">${escape_html(route.anchorText)} →</a></article>`);
  }
  $$renderer.push(`<!--]--></div></div></section>`);
}
function HardwarePreview($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const PREVIEW_PRESETS = [
      {
        id: "work-laptop",
        name: "Work Laptop",
        meta: "16 GB RAM · CPU · 512 GB",
        nodeCount: 1,
        nodes: [HARDWARE_DEVICES[0]],
        defaultSelected: true
      },
      {
        id: "office-minipc",
        name: "Office Mini-PC",
        meta: "16 GB RAM · CPU · 512 GB",
        nodeCount: 1,
        nodes: [HARDWARE_DEVICES[1]],
        defaultSelected: true
      },
      {
        id: "edge-fleet-3x8",
        name: "3× 8GB Edge Fleet",
        meta: "3 nodes × 8 GB RAM · 500 GB",
        nodeCount: 3,
        nodes: [1, 2, 3].map((i) => ({
          id: `edge-${i}`,
          name: `Edge Node ${i}`,
          totalRamGb: 8,
          vramGb: 0,
          storageGb: DEFAULT_DEVICE_STORAGE_GB,
          unifiedMemory: false
        })),
        defaultSelected: false
      },
      {
        id: "desktop-gpu",
        name: "Desktop Workstation",
        meta: "32 GB RAM · 12 GB GPU · 1 TB",
        nodeCount: 1,
        nodes: [HARDWARE_DEVICES[2]],
        defaultSelected: true
      }
    ];
    let mode = "preset";
    let selectedPresetIds = PREVIEW_PRESETS.filter((p) => p.defaultSelected).map((p) => p.id);
    let workload = "all-rounder";
    function presetBudgetGb(opt) {
      const total = opt.nodes.reduce((sum, n) => sum + computeNodeBudgetDetails(n, "balanced").totalBudgetGb, 0);
      return Math.round(total * 10) / 10;
    }
    let activeSpecs = derived(() => {
      {
        return PREVIEW_PRESETS.filter((p) => selectedPresetIds.includes(p.id)).flatMap((p) => p.nodes);
      }
    });
    let plannedNodes = derived(() => buildPlannedNodesFromSpecs(activeSpecs(), "balanced"));
    let totalNodes = derived(() => plannedNodes().length);
    let clusterPoolGb = derived(() => Math.round(plannedNodes().reduce((sum, n) => sum + n.budgetGb, 0) * 10) / 10);
    let rankedModels = derived(() => rankClusterModels(plannedNodes(), workload));
    let fittingModels = derived(() => rankedModels().filter((item) => item.fitsCluster));
    let bestMatch = derived(() => fittingModels()[0] ?? null);
    let alsoUnlocked = derived(() => fittingModels().slice(1, 4));
    let fullPlannerHref = derived(() => {
      if (selectedPresetIds.length === 1 && selectedPresetIds[0] === "edge-fleet-3x8") {
        return `/hardware${serializePlannerQuery({
          mode: "custom",
          devices: 3,
          ramGb: 8,
          vramGb: 0,
          storageGb: DEFAULT_DEVICE_STORAGE_GB,
          preset: "balanced",
          workload
        })}`;
      }
      return `/hardware${serializePlannerQuery({
        mode: "preset",
        selectedPresetIds,
        preset: "balanced",
        workload
      })}`;
    });
    const workloadOptions = [
      { id: "all-rounder", label: "All-Rounder" },
      { id: "coding", label: "Coding" },
      { id: "general", label: "General & RAG" }
    ];
    $$renderer2.push(`<section id="pool-simulator" class="section-block svelte-9gotkc" aria-labelledby="sim-heading"><div id="hardware-planner" class="sr-anchor svelte-9gotkc" aria-hidden="true"></div> <div class="container"><div class="section-header svelte-9gotkc"><h2 id="sim-heading" class="svelte-9gotkc">See what your existing hardware can run together</h2> <p class="section-lead svelte-9gotkc">Check how much model capacity your laptops, mini-PCs, or GPUs unlock on your local network
				with safe OS memory headroom reserved automatically.</p></div> <div class="preview-grid svelte-9gotkc"><div class="control-card svelte-9gotkc"><div class="card-head svelte-9gotkc"><h3 class="control-title svelte-9gotkc">1. Hardware Pool</h3> <div class="mode-tabs svelte-9gotkc" role="tablist" aria-label="Hardware preview input mode"><button type="button" role="tab"${attr("aria-selected", mode === "preset")}${attr_class("mode-tab svelte-9gotkc", void 0, { "active": mode === "preset" })}>Presets</button> <button type="button" role="tab"${attr("aria-selected", mode === "custom")}${attr_class("mode-tab svelte-9gotkc", void 0, { "active": mode === "custom" })}>Quick Custom</button></div></div> `);
    {
      $$renderer2.push(`<!--[0--><div class="preset-list svelte-9gotkc"><!--[-->`);
      const each_array = ensure_array_like(PREVIEW_PRESETS);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let opt = each_array[$$index];
        const checked = selectedPresetIds.includes(opt.id);
        $$renderer2.push(`<label${attr_class("preset-row svelte-9gotkc", void 0, { "selected": checked })}><input type="checkbox"${attr("checked", checked, true)} class="svelte-9gotkc"/> <span class="preset-info svelte-9gotkc"><span class="preset-name svelte-9gotkc">${escape_html(opt.name)}</span> <span class="preset-meta svelte-9gotkc">${escape_html(opt.meta)}</span></span> <span class="preset-budget mono tabular svelte-9gotkc">+${escape_html(presetBudgetGb(opt).toFixed(1))} GB</span></label>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--> <div class="workload-block svelte-9gotkc"><h3 class="control-title svelte-9gotkc">2. Primary Workload</h3> <div class="workload-bar svelte-9gotkc" role="group" aria-label="Primary workload"><!--[-->`);
    const each_array_1 = ensure_array_like(workloadOptions);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let opt = each_array_1[$$index_1];
      $$renderer2.push(`<button type="button"${attr_class("work-btn svelte-9gotkc", void 0, { "active": workload === opt.id })}>${escape_html(opt.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div></div></div> <div class="result-card svelte-9gotkc"><div class="metrics-bar svelte-9gotkc"><div class="metric-cell svelte-9gotkc"><span class="metric-label svelte-9gotkc">Nodes</span> <span class="metric-value tabular svelte-9gotkc">${escape_html(totalNodes())}</span></div> <div class="metric-cell svelte-9gotkc"><span class="metric-label svelte-9gotkc">Usable Compute Pool</span> <span class="metric-value tabular accent-safe svelte-9gotkc">${escape_html(clusterPoolGb().toFixed(1))} GB</span></div> <div class="metric-cell svelte-9gotkc"><span class="metric-label svelte-9gotkc">Models Unlocked</span> <span class="metric-value tabular svelte-9gotkc">${escape_html(fittingModels().length)} / ${escape_html(rankedModels().length)}</span></div></div> `);
    if (totalNodes() === 0) {
      $$renderer2.push(`<!--[0--><div class="empty-verdict svelte-9gotkc">Select at least one preset or switch to Quick Custom to calculate your best Harmony model.</div>`);
    } else if (bestMatch()) {
      $$renderer2.push(`<!--[1--><div class="best-model-box svelte-9gotkc"><div class="best-top svelte-9gotkc"><span class="best-eyebrow mono svelte-9gotkc">RECOMMENDED BEST MODEL</span> <div class="best-badges mono svelte-9gotkc"><span class="param-badge svelte-9gotkc">${escape_html(bestMatch().model.paramLabel)}</span> <span class="meta-badge svelte-9gotkc">${escape_html(bestMatch().model.totalLayers)}L · ${escape_html(bestMatch().model.spdxLicense)}</span></div></div> <h3 class="best-title svelte-9gotkc">${escape_html(bestMatch().model.displayName)}</h3> <p class="best-desc svelte-9gotkc">${escape_html(bestMatch().model.summary)}</p> <div class="verdict-bar svelte-9gotkc"><span class="verdict-label mono svelte-9gotkc">SHARD / REPLICA VERDICT</span> <strong class="verdict-value svelte-9gotkc">${escape_html(bestMatch().topologySummary)}</strong></div></div> `);
      if (alsoUnlocked().length > 0) {
        $$renderer2.push(`<!--[0--><div class="also-box svelte-9gotkc"><span class="also-label mono svelte-9gotkc">ALSO UNLOCKED</span> <div class="also-pills svelte-9gotkc"><!--[-->`);
        const each_array_2 = ensure_array_like(alsoUnlocked());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let item = each_array_2[$$index_2];
          $$renderer2.push(`<div class="also-pill svelte-9gotkc"><span class="also-name svelte-9gotkc">${escape_html(item.model.displayName)}</span> <span class="also-tag mono svelte-9gotkc">${escape_html(item.shortLayoutLabel)}</span></div>`);
        }
        $$renderer2.push(`<!--]--></div></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="empty-verdict svelte-9gotkc">Current pool (${escape_html(clusterPoolGb().toFixed(1))} GB usable) is below the smallest 1.5B pipeline
						(1.3 GB). Add RAM or switch to Dedicated mode in the full planner.</div>`);
    }
    $$renderer2.push(`<!--]--> <div class="cta-row svelte-9gotkc"><a${attr("href", fullPlannerHref())} class="btn-primary full-planner-btn svelte-9gotkc">Open Full Capacity &amp; Replica Planner →</a></div></div></div></div></section>`);
  });
}
function EditionsCompare($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const rows = [
      {
        capability: "License & scope",
        openSource: "AGPL-3.0-only — free forever for personal home labs, individual developers, research, and open-source projects",
        enterprise: "Commercial License (COMMERCIAL.md) — required for commercial, office, or corporate production deployments without AGPL-3.0 network-copyleft obligations"
      },
      {
        capability: "Runtime, SDKs, MCP & wire protocol",
        openSource: "Core harmony runtime under AGPL-3.0-only (LICENSE-AGPL); wire protocol (protocol), harmony-node, TypeScript/Python SDKs & MCP server under Apache-2.0",
        enterprise: "Commercial exemption across core harmony runtime (Apache-2.0 SDKs/MCP/protocol already allow proprietary embedding) plus Corporate CLA (CLA.md) & legal indemnification"
      },
      {
        capability: "Identity & access control",
        openSource: "mTLS 1.3 PeerId pinning, --cluster-secret, --allowed-peers-file, API keys",
        enterprise: "SSO / OIDC / SAML (Entra ID, Okta), tenant RBAC & knowledge ACLs"
      },
      {
        capability: "Hardware security & governance",
        openSource: "Self-signed Ed25519/TLS leaf certs per node",
        enterprise: "PKCS#11 / HSM identity keys, automated cert rotation & FIPS-aligned crypto builds"
      },
      {
        capability: "Accounting & cluster federation",
        openSource: "Ed25519 WorkReceipts, Prometheus /metrics, single-cluster LAN/K8s",
        enterprise: "Snowflake/BigQuery/Datadog FinOps export & Multi-Cluster K8s Federation"
      },
      {
        capability: "Delivery & support SLAs",
        openSource: "GitHub source, Cargo/Docker builds & Discord community",
        enterprise: "Signed air-gapped CycloneDX SBOM bundles · Business (8×5) & P1 < 1h 24×7 SLAs"
      }
    ];
    $$renderer2.push(`<section id="editions" class="section-block svelte-1heo91a" aria-labelledby="editions-heading"><div class="container"><div class="section-header-row svelte-1heo91a"><div class="section-header svelte-1heo91a"><h2 id="editions-heading" class="svelte-1heo91a">Home &amp; Open Source (AGPL-3.0) vs. Office &amp; Enterprise</h2> <p class="section-lead svelte-1heo91a">Free forever at home under <a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">AGPL-3.0-only</a>,
					or licensed under <a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">COMMERCIAL.md</a> for office, corporate, and proprietary production use without network-copyleft source disclosure.</p></div> <div class="header-cta svelte-1heo91a"><a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="btn-secondary">Read COMMERCIAL.md ↗</a> <a${attr("href", `mailto:${stringify(SITE_CONFIG.licensingEmail)}`)} class="btn-primary">Contact Commercial Licensing</a></div></div> <div class="spec-table-wrap svelte-1heo91a"><table class="editions-table svelte-1heo91a"><thead class="svelte-1heo91a"><tr class="svelte-1heo91a"><th scope="col" class="svelte-1heo91a">Capability</th><th scope="col" class="svelte-1heo91a">Home &amp; Open Source (AGPL-3.0 — Free)</th><th scope="col" class="svelte-1heo91a">Office &amp; Enterprise (COMMERCIAL.md)</th></tr></thead><tbody class="svelte-1heo91a"><!--[-->`);
    const each_array = ensure_array_like(rows);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let row = each_array[$$index];
      $$renderer2.push(`<tr class="svelte-1heo91a"><th scope="row" class="svelte-1heo91a">${escape_html(row.capability)}</th><td class="svelte-1heo91a">${escape_html(row.openSource)}</td><td class="svelte-1heo91a">${escape_html(row.enterprise)}</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div> <p class="licensing-footnote svelte-1heo91a"><strong>Note on model weights &amp; contributors:</strong> Open-weight models loaded by users
			(such as <span class="mono">Qwen 2.5</span> or <span class="mono">Llama 3.3</span>) retain
			their respective upstream model licenses. The core <span class="mono">harmony</span> runtime
			is dual-licensed under <a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">LICENSE-AGPL</a> (<span class="mono">AGPL-3.0-only</span>) and <a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">COMMERCIAL.md</a>,
			while <span class="mono">protocol</span>, <span class="mono">harmony-node</span>, and the
			TypeScript/Python SDKs &amp; MCP server are permissively licensed under <span class="mono">Apache-2.0</span>. Upstream contributions are governed by <a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">CLA.md</a>.</p></div></section>`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const pageTitle = "Harmony Sovereign — Decentralized LLM & Federated RAG";
    const pageDesc = "Pool laptops, Macs, mini-PCs, and GPUs over encrypted QUIC for decentralized LLM inference and private Federated RAG at $0/mo cloud spend.";
    const homeJsonLd = buildPageSchemaGraph({
      canonicalPath: "/",
      title: pageTitle,
      description: pageDesc,
      imageAlt: "Harmony Sovereign — Decentralized LLM Inference, P2P QUIC Layer Slicing, and Federated Local RAG",
      extraNodes: [
        {
          "@type": "FAQPage",
          "@id": `${SITE_CONFIG.origin}/#faq`,
          mainEntity: [
            {
              "@type": "Question",
              name: "How does Harmony pool everyday hardware for decentralized LLM inference?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Harmony splits transformer models into contiguous half-open layer slices [start..end) across laptops, mini-PCs, Apple Silicon Macs, and desktop GPUs using pure-Rust CandleSliceBackend over zero-CA mutual TLS 1.3 QUIC (UDP :7777) with 40-byte ASWT frames and TurboQuant KV compression."
              }
            },
            {
              "@type": "Question",
              name: "How does Federated RAG keep local documents private across peers?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Documents indexed via --knowledge-dir stay on the host machine that owns them. Peers exchange compact RAGRoute 64-bit LSH centroids and 2048-bit lexical Bloom summaries so queries route only to relevant silos using Tantivy BM25 and TurboQuant 3.5-bit vectors with zero cloud egress."
              }
            },
            {
              "@type": "Question",
              name: "Which SDKs, MCP server, and OpenAI endpoints does Harmony expose?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Harmony exposes an OpenAI-compatible HTTP gateway on 127.0.0.1:8787 (/v1/chat/completions, /v1/models, /v1/research/deep), an official MCP v2 server (@harmony-sovereign/mcp-server), a TypeScript SDK (@harmony-sovereign/sdk), and a Python SDK (harmony-sovereign)."
              }
            },
            {
              "@type": "Question",
              name: "How is Harmony licensed for home labs vs. commercial offices?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The core Harmony runtime is dual-licensed: free forever for personal home labs, research, and open-source projects under AGPL-3.0-only (LICENSE-AGPL), and available under COMMERCIAL.md for office, corporate, or proprietary production deployments without network-copyleft disclosure. The wire protocol, harmony-node crate, TypeScript/Python SDKs, and MCP v2 server are permissively licensed under Apache-2.0."
              }
            }
          ]
        }
      ]
    });
    const sectionLinks = [
      { id: "platform-overview", label: "Platform Overview" },
      { id: "how-it-works", label: "How It Works" },
      { id: "download", label: "Download" },
      { id: "cli-wizard", label: "CLI Wizard" },
      { id: "pool-simulator", label: "Hardware Pooler" },
      { id: "ecosystem", label: "SDKs & MCP" },
      { id: "agentic-workloads", label: "Agentic Workloads" },
      { id: "editions", label: "Open Source / Pro" }
    ];
    SeoHead($$renderer2, {
      title: pageTitle,
      description: pageDesc,
      canonicalPath: "/",
      keywords: [
        "decentralized LLM inference",
        "P2P QUIC tensor parallelism",
        "pipeline parallelism",
        "Federated RAG",
        "private local AI cluster",
        "OpenAI compatible local gateway",
        "MCP v2 server",
        "A2A tool calling",
        "Starlark deep research",
        "Harmony Sovereign"
      ],
      jsonLd: homeJsonLd
    });
    $$renderer2.push(`<!----> `);
    Navbar($$renderer2);
    $$renderer2.push(`<!----> <main>`);
    HeroSovereign($$renderer2);
    $$renderer2.push(`<!----> <nav class="section-rail svelte-1uha8ag" aria-label="Page sections"><div class="container rail-inner svelte-1uha8ag"><!--[-->`);
    const each_array = ensure_array_like(sectionLinks);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let sec = each_array[$$index];
      $$renderer2.push(`<a${attr("href", `#${stringify(sec.id)}`)} class="rail-link svelte-1uha8ag">${escape_html(sec.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div></nav> `);
    SitelinkFeatureGrid($$renderer2);
    $$renderer2.push(`<!----> `);
    HowItWorksTransition($$renderer2);
    $$renderer2.push(`<!----> <section id="download" class="scroll-mt-24 svelte-1uha8ag"><div id="download-harmony" aria-hidden="true"></div> `);
    InteractiveCliWizard($$renderer2, {});
    $$renderer2.push(`<!----></section> `);
    HardwarePreview($$renderer2);
    $$renderer2.push(`<!----> `);
    AgenticWorkloadsSection($$renderer2, {});
    $$renderer2.push(`<!----> `);
    EcosystemLinks($$renderer2);
    $$renderer2.push(`<!----> `);
    EditionsCompare($$renderer2);
    $$renderer2.push(`<!----></main> `);
    Footer($$renderer2);
    $$renderer2.push(`<!---->`);
  });
}
export {
  _page as default
};
