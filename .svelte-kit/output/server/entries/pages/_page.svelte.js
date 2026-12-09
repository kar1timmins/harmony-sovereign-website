import { a as attr, b as attr_class, e as escape_html, d as derived, c as ensure_array_like, s as stringify } from "../../chunks/index.js";
import { E as ECOSYSTEM_ITEMS, S as SITE_CONFIG, N as Navbar, F as Footer } from "../../chunks/Footer.js";
import { C as CodeCopyBlock, I as InteractiveCliWizard } from "../../chunks/InteractiveCliWizard.js";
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
  let execBin = "./ai-swarm";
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
  $$renderer.push(`<section class="hero-section svelte-1eanah0"><div class="container hero-grid svelte-1eanah0"><div class="hero-copy svelte-1eanah0"><h1 class="hero-title svelte-1eanah0">Pool the hardware you already own. Keep every token on your network.</h1> <p class="hero-lead svelte-1eanah0">Link work laptops, mini-PCs, Apple Silicon Macs, and desktop GPUs over encrypted QUIC to
				shard open-weight models and search private local documents—with zero cloud data leakage
				and $0/mo API bills.</p> <div class="hero-actions svelte-1eanah0"><a href="#pool-simulator" class="btn-primary svelte-1eanah0">Calculate Your Pool</a> <a href="/docs/quickstart" class="btn-secondary svelte-1eanah0">Read Quickstart</a></div> <div class="quickstart-box svelte-1eanah0"><div class="quickstart-controls svelte-1eanah0"><div class="tab-bar svelte-1eanah0" role="tablist" aria-label="Quickstart CLI steps"><button type="button" role="tab"${attr("aria-selected", activeTab === "scan")}${attr_class("tab-btn svelte-1eanah0", void 0, { "active": activeTab === "scan" })}>Scan</button> <button type="button" role="tab"${attr("aria-selected", activeTab === "serve")}${attr_class("tab-btn svelte-1eanah0", void 0, { "active": activeTab === "serve" })}>Serve Gateway</button> <button type="button" role="tab"${attr("aria-selected", activeTab === "contribute")}${attr_class("tab-btn svelte-1eanah0", void 0, { "active": activeTab === "contribute" })}>Add Peer</button></div> <div class="exec-bar mono svelte-1eanah0" role="group" aria-label="Executable path"><button type="button"${attr_class("exec-btn svelte-1eanah0", void 0, { "active": execBin === "./ai-swarm" })}>./ai-swarm</button> <button type="button"${attr_class("exec-btn svelte-1eanah0", void 0, { "active": execBin === ".\\ai-swarm.exe" })}>.\\ai-swarm.exe</button></div></div> `);
  CodeCopyBlock($$renderer, {
    label: currentSnippet().label,
    code: currentSnippet().code,
    compact: true
  });
  $$renderer.push(`<!----> <p class="snippet-note svelte-1eanah0">${escape_html(currentSnippet().note)} On macOS/Linux run <code class="mono">chmod +x ai-swarm</code> once;
					from Windows source builds use <code class="mono">.\\target\\release\\ai-swarm.exe</code>.</p></div></div> <div class="hero-visual svelte-1eanah0">`);
  HomeSwarmCanvas($$renderer);
  $$renderer.push(`<!----></div></div></section>`);
}
function HowItWorksTransition($$renderer) {
  const steps = [
    {
      id: 1,
      shortTitle: "Link local machines",
      title: "Zero-CA mutual TLS 1.3 over QUIC",
      summary: "Nodes discover peers via private LAN UDP beacons or a single pinned seed address. Every peer authenticates using its 64-character SHA-256 leaf certificate digest.",
      specLabel: "UDP :7777 · PeerId = SHA-256(DER)",
      details: [
        "Private LAN discovery enabled by default (--lan-discovery)",
        "Pin explicit identities with --bootstrap-peers <peer-id>@<host:port>",
        "Gate cluster admission with --cluster-secret or --allowed-peers-file"
      ],
      command: "./ai-swarm scan --workload all-rounder --preset balanced"
    },
    {
      id: 2,
      shortTitle: "Split layers & compress KV",
      title: "Pure-Rust layer slicing with ASWT framing",
      summary: "Each machine downloads and loads only its assigned half-open layer slice [start..end). Activations cross QUIC in 40-byte zero-copy ASWT frames with TurboQuant KV compression.",
      specLabel: "CandleSliceBackend · f16 / int8 wire · ~5× KV savings",
      details: [
        "No C++, cmake, or libclang required for the pure-Rust engine",
        "--wire-dtype f16 cuts wire traffic by 50%; int8 saves ~75%",
        "Live --rebalance-on-join splits contiguous slices when new peers arrive"
      ],
      command: "./ai-swarm --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto contribute"
    },
    {
      id: 3,
      shortTitle: "Query models & local docs",
      title: "OpenAI-compatible API + Hybrid Federated RAG",
      summary: "Point existing apps, SDKs, or MCP clients at 127.0.0.1:8787. Queries combine Tantivy BM25, TurboQuant 3.5-bit vectors, and RAGRoute LSH/Bloom silo pruning locally.",
      specLabel: "POST /v1/chat/completions · POST /v1/research/deep",
      details: [
        "Drop-in OpenAI-compatible chat, SSE streaming, tools, and JSON schemas",
        "Index PDFs, markdown, code, images, and audio via --knowledge-dir",
        "Expose swarm_search_knowledge & swarm_deep_research over MCP v2"
      ],
      command: "./ai-swarm --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --knowledge-dir ./docs serve"
    }
  ];
  let activeStep = 1;
  let current = derived(() => steps.find((s) => s.id === activeStep) ?? steps[0]);
  $$renderer.push(`<section id="how-it-works" class="section-block svelte-x9lkyg" aria-labelledby="how-heading"><div class="container"><div class="section-header svelte-x9lkyg"><h2 id="how-heading" class="svelte-x9lkyg">How a swarm forms and runs on your network</h2> <p class="section-lead svelte-x9lkyg">Three deterministic stages turn idle RAM and VRAM across rooms into one unified model
				pipeline and document index.</p></div> <div class="stepper-shell svelte-x9lkyg"><div class="step-rail svelte-x9lkyg" role="tablist" aria-label="Swarm execution stages"><!--[-->`);
  const each_array = ensure_array_like(steps);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let step = each_array[$$index];
    $$renderer.push(`<button type="button" role="tab"${attr("aria-selected", activeStep === step.id)}${attr_class("step-tab svelte-x9lkyg", void 0, { "active": activeStep === step.id })}><span class="step-num mono tabular svelte-x9lkyg">Step ${escape_html(step.id)}</span> <span class="step-name svelte-x9lkyg">${escape_html(step.shortTitle)}</span></button>`);
  }
  $$renderer.push(`<!--]--></div> <div class="step-panel svelte-x9lkyg" role="tabpanel"><div class="panel-main svelte-x9lkyg"><div class="panel-spec mono svelte-x9lkyg">${escape_html(current().specLabel)}</div> <h3 class="svelte-x9lkyg">${escape_html(current().title)}</h3> <p class="panel-summary svelte-x9lkyg">${escape_html(current().summary)}</p> <ul class="detail-list svelte-x9lkyg"><!--[-->`);
  const each_array_1 = ensure_array_like(current().details);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let item = each_array_1[$$index_1];
    $$renderer.push(`<li>${escape_html(item)}</li>`);
  }
  $$renderer.push(`<!--]--></ul> <div class="cmd-strip mono svelte-x9lkyg"><span class="cmd-prefix svelte-x9lkyg">$</span> <code>${escape_html(current().command)}</code></div></div> <div class="panel-diagram svelte-x9lkyg" aria-hidden="true"><svg viewBox="0 0 360 220" width="100%"><rect x="8" y="8" width="344" height="204" rx="3" fill="#FBF9F5" stroke="#D8D4CC"></rect>`);
  {
    $$renderer.push(`<!--[0--><rect x="28" y="34" width="124" height="62" rx="2" fill="#EFECE6" stroke="#111315"></rect><text x="40" y="58" class="diag-title svelte-x9lkyg">Node A (Seed)</text><text x="40" y="76" class="diag-mono svelte-x9lkyg">PeerId: 7f9a...c31b</text><rect x="208" y="34" width="124" height="62" rx="2" fill="#EFECE6" stroke="#111315"></rect><text x="220" y="58" class="diag-title svelte-x9lkyg">Node B (LAN)</text><text x="220" y="76" class="diag-mono svelte-x9lkyg">PeerId: 4e12...88a0</text><line x1="152" y1="65" x2="208" y2="65" stroke="#0F766E" stroke-width="2"></line><rect x="78" y="130" width="204" height="54" rx="2" fill="#E0F0EE" stroke="#0F766E"></rect><text x="180" y="153" text-anchor="middle" class="diag-title svelte-x9lkyg" fill="#0F766E">Mutual TLS 1.3 Verified</text><text x="180" y="171" text-anchor="middle" class="diag-mono svelte-x9lkyg" fill="#0F766E">UDP Beacon + Pinned Identity</text>`);
  }
  $$renderer.push(`<!--]--></svg></div></div></div></div></section>`);
}
const GPU_DISPLAY_RESERVE_MB = 350;
const OS_RAM_RESERVE_MB = 2048;
const RESOURCE_PRESETS = {
  light: {
    id: "light",
    label: "Light",
    ramShare: 0.25,
    vramShare: 0.5,
    description: "Background-safe while you work (25% free RAM, 50% usable VRAM)."
  },
  balanced: {
    id: "balanced",
    label: "Balanced",
    ramShare: 0.5,
    vramShare: 0.8,
    description: "Default CLI preset (50% free RAM, 80% usable VRAM after 350 MB display reserve)."
  },
  maximum: {
    id: "maximum",
    label: "Maximum",
    ramShare: 0.75,
    vramShare: 0.9,
    description: "Dedicated node mode (75% free RAM, 90% usable VRAM after 350 MB display reserve)."
  }
};
const HARDWARE_DEVICES = [
  {
    id: "work-laptop",
    name: "Work Laptop",
    roleLabel: "Entry Gateway + Early Layers",
    totalRamGb: 16,
    vramGb: 0,
    unifiedMemory: false,
    gpuLabel: "CPU + TurboQuant KV",
    typicalUsage: "Everyday MacBook or ThinkPad on Wi-Fi / Ethernet",
    defaultSelected: true
  },
  {
    id: "office-minipc",
    name: "Office Mini-PC",
    roleLabel: "Middle Layers + Docs Index",
    totalRamGb: 16,
    vramGb: 0,
    unifiedMemory: false,
    gpuLabel: "CPU + Tantivy / RAG",
    typicalUsage: "Always-on desk box hosting PDFs, runbooks, and markdown",
    defaultSelected: true
  },
  {
    id: "desktop-gpu",
    name: "Desktop Workstation",
    roleLabel: "Tail Layers + Fast Prefill",
    totalRamGb: 32,
    vramGb: 12,
    unifiedMemory: false,
    gpuLabel: "12 GB Discrete GPU",
    typicalUsage: "Home or studio desktop with RTX 3060 / 4070 class GPU",
    defaultSelected: true
  },
  {
    id: "mac-mini-24",
    name: "Mac mini (24 GB)",
    roleLabel: "Unified Memory Stage",
    totalRamGb: 24,
    vramGb: 16,
    unifiedMemory: true,
    gpuLabel: "Apple Silicon Unified",
    typicalUsage: "Silent unified-memory desktop sharing Metal bandwidth",
    defaultSelected: false
  },
  {
    id: "spare-tower",
    name: "Homelab Tower",
    roleLabel: "High-Capacity Replica",
    totalRamGb: 64,
    vramGb: 24,
    unifiedMemory: false,
    gpuLabel: "24 GB GPU + 64 GB RAM",
    typicalUsage: "Dedicated closet server unlocking 32B–70B models",
    defaultSelected: false
  }
];
function computeNodeBudgetGb(device, preset) {
  const ratio = RESOURCE_PRESETS[preset];
  const osReserveGb = OS_RAM_RESERVE_MB / 1024;
  const availRamGb = Math.max(0, device.totalRamGb - osReserveGb);
  if (device.unifiedMemory) {
    const unifiedUsableGb = Math.max(device.vramGb, availRamGb);
    return Math.round(unifiedUsableGb * ratio.ramShare * 10) / 10;
  }
  const displayReserveGb = device.vramGb > 0 ? GPU_DISPLAY_RESERVE_MB / 1024 : 0;
  const usableVramGb = Math.max(0, device.vramGb - displayReserveGb);
  const contributedRam = availRamGb * ratio.ramShare;
  const contributedVram = usableVramGb * ratio.vramShare;
  return Math.round((contributedRam + contributedVram) * 10) / 10;
}
const MODEL_CATALOG = [
  {
    id: "qwen2.5-coder-1.5b",
    displayName: "Qwen 2.5 Coder 1.5B",
    repoId: "Qwen/Qwen2.5-Coder-1.5B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 28,
    weightGb: 1.1,
    fp16WeightGb: 3.1,
    minRamPerNodeGb: 1.5,
    requiresHfToken: false,
    workloads: ["coding", "all-rounder"],
    summary: "Ultra-lightweight code completion and shell assistant for edge laptops."
  },
  {
    id: "qwen2.5-7b",
    displayName: "Qwen 2.5 7B",
    repoId: "Qwen/Qwen2.5-7B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 28,
    weightGb: 5.2,
    fp16WeightGb: 15.2,
    minRamPerNodeGb: 3,
    requiresHfToken: false,
    workloads: ["general", "all-rounder"],
    summary: "Balanced everyday assistant for local document Q&A, summarization, and JSON tools."
  },
  {
    id: "qwen2.5-coder-7b",
    displayName: "Qwen 2.5 Coder 7B",
    repoId: "Qwen/Qwen2.5-Coder-7B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 28,
    weightGb: 5.2,
    fp16WeightGb: 15.2,
    minRamPerNodeGb: 3,
    requiresHfToken: false,
    workloads: ["coding", "all-rounder"],
    summary: "High-efficiency polyglot coding and refactoring model for 16 GB nodes."
  },
  {
    id: "foundation-sec-8b",
    displayName: "Foundation-Sec 8B",
    repoId: "fdtn-ai/Foundation-Sec-8B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "llama",
    totalLayers: 32,
    weightGb: 5.5,
    fp16WeightGb: 16.1,
    minRamPerNodeGb: 3.5,
    requiresHfToken: false,
    workloads: ["security", "all-rounder"],
    summary: "Cybersecurity-tuned model for private log triage, CVE review, and SOC workflows."
  },
  {
    id: "qwen2.5-14b",
    displayName: "Qwen 2.5 14B",
    repoId: "Qwen/Qwen2.5-14B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 48,
    weightGb: 9,
    fp16WeightGb: 29.5,
    minRamPerNodeGb: 4,
    requiresHfToken: false,
    workloads: ["general", "security", "all-rounder"],
    summary: "High-accuracy general & analytical reasoning model across 2–3 home or office nodes."
  },
  {
    id: "qwen2.5-coder-14b",
    displayName: "Qwen 2.5 Coder 14B",
    repoId: "Qwen/Qwen2.5-Coder-14B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 48,
    weightGb: 9,
    fp16WeightGb: 29.5,
    minRamPerNodeGb: 4,
    requiresHfToken: false,
    workloads: ["coding", "all-rounder"],
    summary: "Repository-scale code synthesis, debugging, and unit test generation."
  },
  {
    id: "devstral-small-2505",
    displayName: "Devstral Small 2505 (24B)",
    repoId: "mistralai/Devstral-Small-2505",
    spdxLicense: "Apache-2.0",
    architecture: "mistral",
    totalLayers: 40,
    weightGb: 14.5,
    fp16WeightGb: 47,
    minRamPerNodeGb: 6,
    requiresHfToken: false,
    workloads: ["coding"],
    summary: "Agentic software engineering model built for multi-step tool calling."
  },
  {
    id: "qwen2.5-32b",
    displayName: "Qwen 2.5 32B",
    repoId: "Qwen/Qwen2.5-32B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 64,
    weightGb: 19.5,
    fp16WeightGb: 65,
    minRamPerNodeGb: 6,
    requiresHfToken: false,
    workloads: ["general", "security", "all-rounder"],
    summary: "Large 64-layer reasoning & deep-research model across pooled LAN workstations."
  },
  {
    id: "qwen2.5-coder-32b",
    displayName: "Qwen 2.5 Coder 32B",
    repoId: "Qwen/Qwen2.5-Coder-32B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 64,
    weightGb: 19.5,
    fp16WeightGb: 65,
    minRamPerNodeGb: 6,
    requiresHfToken: false,
    workloads: ["coding", "all-rounder"],
    summary: "Flagship open coding model for architecture review and cross-file refactors."
  },
  {
    id: "llama-3.3-70b",
    displayName: "Llama 3.3 70B",
    repoId: "meta-llama/Llama-3.3-70B-Instruct",
    spdxLicense: "Llama-3.3",
    architecture: "llama",
    totalLayers: 80,
    weightGb: 41,
    fp16WeightGb: 141,
    minRamPerNodeGb: 8,
    requiresHfToken: true,
    workloads: ["security", "general", "all-rounder"],
    summary: "Frontier 80-layer reasoning & security model across pooled GPU + RAM clusters (needs HF_TOKEN)."
  },
  {
    id: "qwen2.5-72b",
    displayName: "Qwen 2.5 72B",
    repoId: "Qwen/Qwen2.5-72B-Instruct",
    spdxLicense: "Apache-2.0",
    architecture: "qwen2",
    totalLayers: 80,
    weightGb: 43,
    fp16WeightGb: 145,
    minRamPerNodeGb: 8,
    requiresHfToken: false,
    workloads: ["general", "all-rounder"],
    summary: "Flagship 80-layer Apache-2.0 open-weight model unlocked by pooling multi-machine LAN memory."
  }
];
function computeRequiredGb(blueprint) {
  return Math.round(blueprint.weightGb * 1.2 * 10) / 10;
}
function computeReplicaFit(blueprint, maxNodeBudgetGb, clusterPoolGb, totalNodes) {
  const pipelineMemGb = blueprint.weightGb * 1.2;
  if (totalNodes === 0 || clusterPoolGb < pipelineMemGb || maxNodeBudgetGb < blueprint.minRamPerNodeGb * 0.5) {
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
function scoreBlueprint(blueprint, workload, availableReplicas) {
  const fitBonus = availableReplicas >= 1 ? 1e4 : 0;
  const licenseBonus = !blueprint.requiresHfToken && (blueprint.spdxLicense === "Apache-2.0" || blueprint.spdxLicense === "MIT") ? 250 : !blueprint.requiresHfToken ? 100 : 0;
  let workloadBonus = 0;
  {
    workloadBonus = blueprint.workloads.includes("all-rounder") ? 220 : 0;
    if (blueprint.workloads.includes("general")) workloadBonus += 30;
  }
  const capabilityTier = Math.round(20 * Math.log(blueprint.weightGb + 1));
  const haBonus = availableReplicas >= 3 ? 85 : availableReplicas === 2 ? 60 : availableReplicas === 1 ? 10 : 0;
  return fitBonus + licenseBonus + workloadBonus + capabilityTier + haBonus;
}
function formatReplicaTierLabel(replicas) {
  if (replicas <= 0) return "Needs more pool memory";
  if (replicas === 1) return "1 Replica (Single Pipeline)";
  if (replicas === 2) return "2 Replicas (HA + 2× Concurrency)";
  return `${replicas} Replicas (High Throughput + Dedicated RAG)`;
}
function HardwarePoolSimulator($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let selectedIds = HARDWARE_DEVICES.filter((d) => d.defaultSelected).map((d) => d.id);
    let preset = "balanced";
    let workload = "all-rounder";
    let execBin = "./ai-swarm";
    let selectedDevices = derived(() => HARDWARE_DEVICES.filter((d) => selectedIds.includes(d.id)));
    let deviceBudgets = derived(() => selectedDevices().map((d) => ({ device: d, budgetGb: computeNodeBudgetGb(d, preset) })));
    let totalNodes = derived(() => deviceBudgets().length);
    let clusterPoolGb = derived(() => Math.round(deviceBudgets().reduce((sum, item) => sum + item.budgetGb, 0) * 10) / 10);
    let maxNodeBudgetGb = derived(() => deviceBudgets().reduce((max, item) => Math.max(max, item.budgetGb), 0));
    function getTierTag(weightGb, requiredGb, fitsCluster) {
      if (!fitsCluster) return null;
      if (weightGb >= 40) {
        return { label: "FLAGSHIP FIT", kind: "flagship" };
      }
      if (weightGb >= 19 && (requiredGb > maxNodeBudgetGb() || totalNodes() >= 2)) {
        return { label: "NEWLY UNLOCKED", kind: "unlocked" };
      }
      return null;
    }
    let rankedModels = derived(() => MODEL_CATALOG.map((model) => {
      const fit = computeReplicaFit(model, maxNodeBudgetGb(), clusterPoolGb(), totalNodes());
      const requiredGb = computeRequiredGb(model);
      const workloadScore = scoreBlueprint(model, workload, fit.availableReplicas);
      const tierTag = getTierTag(model.weightGb, requiredGb, fit.fitsCluster);
      return { model, fit, requiredGb, workloadScore, tierTag };
    }).sort((a, b) => {
      if (a.fit.fitsCluster !== b.fit.fitsCluster) {
        return a.fit.fitsCluster ? -1 : 1;
      }
      if (a.fit.fitsCluster && b.fit.fitsCluster) {
        if (b.requiredGb !== a.requiredGb) {
          return b.requiredGb - a.requiredGb;
        }
        return b.workloadScore - a.workloadScore;
      }
      return a.requiredGb - b.requiredGb || b.workloadScore - a.workloadScore;
    }));
    let fittingModels = derived(() => rankedModels().filter((item) => item.fit.fitsCluster));
    let topMatch = derived(() => fittingModels()[0] ?? rankedModels()[0]);
    let launchCommand = derived(() => topMatch() ? `${execBin} --hf-model ${topMatch().model.repoId} --layers auto --wire-dtype f16 serve` : `${execBin} scan --workload all-rounder --preset balanced`);
    const workloadOptions = [
      { id: "all-rounder", label: "All-Rounder" },
      { id: "coding", label: "Coding" },
      { id: "security", label: "Security" },
      { id: "general", label: "General & RAG" }
    ];
    $$renderer2.push(`<section id="pool-simulator" class="section-block svelte-1ic5la0" aria-labelledby="sim-heading"><div class="container"><div class="section-header svelte-1ic5la0"><h2 id="sim-heading" class="svelte-1ic5la0">See what your existing hardware can run together</h2> <p class="section-lead svelte-1ic5la0">Select the machines on your desk or LAN. Budgets reserve 2 GB OS RAM and 350 MB display
				VRAM automatically, matching the CLI scanner.</p></div> <div class="sim-grid svelte-1ic5la0"><div class="sim-controls svelte-1ic5la0"><div class="control-block"><h3 class="control-title svelte-1ic5la0">1. Everyday machines in your pool</h3> <div class="device-list svelte-1ic5la0"><!--[-->`);
    const each_array = ensure_array_like(HARDWARE_DEVICES);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let device = each_array[$$index];
      const checked = selectedIds.includes(device.id);
      const budget = computeNodeBudgetGb(device, preset);
      $$renderer2.push(`<label${attr_class("device-row svelte-1ic5la0", void 0, { "selected": checked })}><input type="checkbox"${attr("checked", checked, true)} class="svelte-1ic5la0"/> <span class="device-info svelte-1ic5la0"><span class="device-name svelte-1ic5la0">${escape_html(device.name)}</span> <span class="device-meta svelte-1ic5la0">${escape_html(device.gpuLabel)} · ${escape_html(device.totalRamGb)} GB RAM</span></span> <span class="device-budget mono tabular svelte-1ic5la0">+${escape_html(budget.toFixed(1))} GB</span></label>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="control-block"><h3 class="control-title svelte-1ic5la0">2. Donation preset</h3> <div class="segmented-bar svelte-1ic5la0" role="group" aria-label="Resource preset"><!--[-->`);
    const each_array_1 = ensure_array_like(Object.values(RESOURCE_PRESETS));
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let item = each_array_1[$$index_1];
      $$renderer2.push(`<button type="button"${attr_class("seg-btn svelte-1ic5la0", void 0, { "active": preset === item.id })}>${escape_html(item.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="preset-hint svelte-1ic5la0">${escape_html(RESOURCE_PRESETS[preset].description)}</p></div> <div class="control-block"><h3 class="control-title svelte-1ic5la0">3. Primary workload</h3> <div class="segmented-bar svelte-1ic5la0" role="group" aria-label="Workload selector"><!--[-->`);
    const each_array_2 = ensure_array_like(workloadOptions);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let opt = each_array_2[$$index_2];
      $$renderer2.push(`<button type="button"${attr_class("seg-btn svelte-1ic5la0", void 0, { "active": workload === opt.id })}>${escape_html(opt.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div></div></div> <div class="sim-output svelte-1ic5la0"><div class="metrics-bar svelte-1ic5la0"><div class="metric-cell svelte-1ic5la0"><span class="metric-label svelte-1ic5la0">Selected Nodes</span> <span class="metric-value tabular svelte-1ic5la0">${escape_html(totalNodes())}</span></div> <div class="metric-cell svelte-1ic5la0"><span class="metric-label svelte-1ic5la0">Usable Pool</span> <span class="metric-value tabular svelte-1ic5la0">${escape_html(clusterPoolGb().toFixed(1))} GB</span></div> <div class="metric-cell svelte-1ic5la0"><span class="metric-label svelte-1ic5la0">Models Unlocked</span> <span class="metric-value tabular svelte-1ic5la0">${escape_html(fittingModels().length)}</span></div> <div class="metric-cell svelte-1ic5la0"><span class="metric-label svelte-1ic5la0">Cloud Spend</span> <span class="metric-value tabular accent-safe svelte-1ic5la0">$0/mo</span></div></div> <div class="catalog-results svelte-1ic5la0">`);
    if (totalNodes() === 0) {
      $$renderer2.push(`<!--[0--><div class="empty-state svelte-1ic5la0">Select at least one machine on the left to calculate pipeline fit and launch flags.</div>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="results-heading svelte-1ic5la0"><span>Ranked open-weight models for your pool</span> <span class="mono">${escape_html(RESOURCE_PRESETS[preset].label)} preset</span></div> <div class="model-rows"><!--[-->`);
      const each_array_3 = ensure_array_like(rankedModels().slice(0, 6));
      for (let idx = 0, $$length = each_array_3.length; idx < $$length; idx++) {
        let item = each_array_3[idx];
        $$renderer2.push(`<div${attr_class("model-row svelte-1ic5la0", void 0, {
          "unfit": !item.fit.fitsCluster,
          "top-pick": idx === 0 && item.fit.fitsCluster
        })}><div class="model-main svelte-1ic5la0"><div class="model-title-line svelte-1ic5la0"><strong>${escape_html(item.model.displayName)}</strong> `);
        if (item.tierTag) {
          $$renderer2.push(`<!--[0--><span${attr_class("tier-tag mono svelte-1ic5la0", void 0, {
            "flagship": item.tierTag.kind === "flagship",
            "unlocked": item.tierTag.kind === "unlocked"
          })}>${escape_html(item.tierTag.label)}</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <span class="mono model-license svelte-1ic5la0">${escape_html(item.model.spdxLicense)}</span></div> <p class="model-desc svelte-1ic5la0">${escape_html(item.model.summary)}</p></div> <div class="model-stats mono tabular svelte-1ic5la0"><span>${escape_html(item.model.weightGb.toFixed(1))} GB (${escape_html(item.requiredGb.toFixed(1))} GB req) · ${escape_html(item.model.totalLayers)}L</span> <span${attr_class("svelte-1ic5la0", void 0, {
          "fit-ok": item.fit.fitsCluster,
          "fit-no": !item.fit.fitsCluster
        })}>${escape_html(formatReplicaTierLabel(item.fit.availableReplicas))}</span></div></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="launch-wrap svelte-1ic5la0"><div class="launch-os-row svelte-1ic5la0"><span class="mono launch-os-label svelte-1ic5la0">Executable path</span> <div class="exec-switch mono svelte-1ic5la0" role="group" aria-label="Simulator executable path"><button type="button"${attr_class("exec-opt svelte-1ic5la0", void 0, { "active": execBin === "./ai-swarm" })}>./ai-swarm</button> <button type="button"${attr_class("exec-opt svelte-1ic5la0", void 0, { "active": execBin === ".\\ai-swarm.exe" })}>.\\ai-swarm.exe</button></div></div> `);
    CodeCopyBlock($$renderer2, {
      label: topMatch()?.fit.fitsCluster ? `Gateway launch command for ${topMatch().model.displayName}` : "Scan your local machine first",
      code: launchCommand(),
      compact: true
    });
    $$renderer2.push(`<!----></div></div></div></div></section>`);
  });
}
function EcosystemLinks($$renderer) {
  let copiedId = null;
  $$renderer.push(`<section id="ecosystem" class="section-block svelte-1w56yb3" aria-labelledby="ecosystem-heading"><div class="container"><div class="section-header svelte-1w56yb3"><h2 id="ecosystem-heading" class="svelte-1w56yb3">Ecosystem packages, SDKs &amp; community</h2> <p class="section-lead svelte-1w56yb3">Connect existing editor agents, TypeScript or Python services, and cluster nodes with
				AGPL-3.0-only / COMMERCIAL.md dual-licensed client libraries and MCP tooling.</p></div> <div class="ledger-table svelte-1w56yb3"><!--[-->`);
  const each_array = ensure_array_like(ECOSYSTEM_ITEMS);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let item = each_array[$$index];
    $$renderer.push(`<div class="ledger-row svelte-1w56yb3"><div class="ledger-identity svelte-1w56yb3"><h3 class="svelte-1w56yb3">${escape_html(item.name)}</h3> <span class="mono pkg-slug svelte-1w56yb3">${escape_html(item.packageOrHandle)}</span></div> <p class="ledger-summary svelte-1w56yb3">${escape_html(item.summary)}</p> <div class="ledger-actions svelte-1w56yb3">`);
    if (item.command) {
      $$renderer.push(`<!--[0--><div class="cmd-pill svelte-1w56yb3"><code class="mono svelte-1w56yb3">${escape_html(item.command)}</code> <button type="button" class="mini-copy mono svelte-1w56yb3"${attr("aria-label", `Copy ${stringify(item.name)} command`)}>${escape_html(copiedId === item.id ? "Copied" : "Copy")}</button></div>`);
    } else {
      $$renderer.push("<!--[-1-->");
    }
    $$renderer.push(`<!--]--> <a${attr("href", item.href)}${attr("target", item.external ? "_blank" : void 0)}${attr("rel", item.external ? "noopener noreferrer" : void 0)} class="btn-secondary row-link svelte-1w56yb3">${escape_html(item.ctaLabel)}`);
    if (item.external) {
      $$renderer.push(`<!--[0--><span aria-hidden="true">↗</span>`);
    } else {
      $$renderer.push("<!--[-1-->");
    }
    $$renderer.push(`<!--]--></a></div></div>`);
  }
  $$renderer.push(`<!--]--></div></div></section>`);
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
        openSource: "Full ai-swarm runtime, wire protocol, TypeScript/Python SDKs & MCP server under GNU AGPLv3 (LICENSE-AGPL)",
        enterprise: "Commercial exemption across ai-swarm runtime, SDKs & MCP server plus Corporate CLA (CLA.md) & legal indemnification"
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
			their respective upstream model licenses, while the <span class="mono">ai-swarm</span> runtime
			and SDKs are dual-licensed under <a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">LICENSE-AGPL</a> (<span class="mono">AGPL-3.0-only</span>) and <a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">COMMERCIAL.md</a>.
			Upstream contributions are governed by <a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="inline-link mono svelte-1heo91a">CLA.md</a>.</p></div></section>`);
  });
}
function _page($$renderer) {
  const sectionLinks = [
    { id: "how-it-works", label: "How It Works" },
    { id: "cli-wizard", label: "CLI Wizard" },
    { id: "pool-simulator", label: "Hardware Pooler" },
    { id: "ecosystem", label: "SDKs & MCP" },
    { id: "editions", label: "Open Source / Pro" }
  ];
  Navbar($$renderer);
  $$renderer.push(`<!----> <main>`);
  HeroSovereign($$renderer);
  $$renderer.push(`<!----> <nav class="section-rail svelte-1uha8ag" aria-label="Page sections"><div class="container rail-inner svelte-1uha8ag"><!--[-->`);
  const each_array = ensure_array_like(sectionLinks);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let sec = each_array[$$index];
    $$renderer.push(`<a${attr("href", `#${stringify(sec.id)}`)} class="rail-link svelte-1uha8ag">${escape_html(sec.label)}</a>`);
  }
  $$renderer.push(`<!--]--></div></nav> `);
  HowItWorksTransition($$renderer);
  $$renderer.push(`<!----> `);
  InteractiveCliWizard($$renderer, {});
  $$renderer.push(`<!----> `);
  HardwarePoolSimulator($$renderer);
  $$renderer.push(`<!----> `);
  EcosystemLinks($$renderer);
  $$renderer.push(`<!----> `);
  EditionsCompare($$renderer);
  $$renderer.push(`<!----></main> `);
  Footer($$renderer);
  $$renderer.push(`<!---->`);
}
export {
  _page as default
};
