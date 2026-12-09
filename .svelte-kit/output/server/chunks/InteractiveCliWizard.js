import { b as attr_class, e as escape_html, a as attr, s as stringify, c as ensure_array_like, d as derived } from "./index.js";
function CodeCopyBlock($$renderer, $$props) {
  let { code, label = "Command", compact = false } = $$props;
  $$renderer.push(`<div${attr_class("code-box svelte-1ezzek1", void 0, { "compact": compact })}><div class="code-header svelte-1ezzek1"><span class="code-label mono svelte-1ezzek1">${escape_html(label)}</span> <button type="button" class="copy-btn mono svelte-1ezzek1"${attr("aria-label", `Copy ${stringify(label)} to clipboard`)}>${escape_html("Copy")}</button></div> <pre class="code-pre svelte-1ezzek1"><code>${escape_html(code)}</code></pre></div>`);
}
function InteractiveCliWizard($$renderer, $$props) {
  let { embedded = false } = $$props;
  let machine = "host";
  let step = 1;
  let binaryName = "./ai-swarm";
  let shellPrompt = derived(() => `$ ${binaryName}`);
  let steps = derived(() => [
    {
      id: 1,
      label: "1. Launch & Hardware Scan",
      hostTitle: "Run the binary with zero flags to scan your machine",
      hostExplain: "Run ./ai-swarm (after chmod +x ai-swarm) on macOS/Linux, or .\\ai-swarm.exe in PowerShell. It detects CPU cores, free RAM, and GPUs while reserving 350 MB VRAM for display.",
      hostTerminal: [
        shellPrompt(),
        "  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]   (750ms · NO_COLOR supported)",
        "=== Detected Hardware ===",
        "CPU: 8 cores | RAM: 16384 MB free / 16384 MB total",
        "GPUs: NVIDIA GeForce GTX 1070 (8192 MB total, 7842 MB usable)"
      ],
      joinTitle: "Launch on a second machine on the same Wi-Fi",
      joinExplain: "Run the same binary with zero flags on Machine 2. It prints its detected hardware before asking whether to create or join a swarm.",
      joinTerminal: [
        shellPrompt(),
        "  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]",
        "=== Detected Hardware ===",
        "CPU: 10 cores | RAM: 24576 MB free / 24576 MB total",
        "GPUs: Apple Silicon Unified Memory"
      ]
    },
    {
      id: 2,
      label: "2. [Step 1/3] Swarm Role",
      hostTitle: "Create a new Swarm (Gateway + Worker)",
      hostExplain: "Choose [1] to generate ~/.ai-swarm/identity.key and cluster.secret, bind UDP 0.0.0.0:7777 (auto-incrementing to 7778+ if busy), and act as the local gateway.",
      hostTerminal: [
        "[Step 1/3] Swarm Role",
        "  [1] Create a new Swarm (Gateway + Worker)  [default]",
        "  [2] Join an existing Swarm (Worker only)",
        "Select role [1/2] (default: 1) > 1",
        "  ✓ Generated ~/.ai-swarm/identity.key & cluster.secret"
      ],
      joinTitle: "Join an existing Swarm with the swarm:// URI",
      joinExplain: "Choose [2] Worker only and paste the swarm:// URI printed by Machine 1. Machine 2 pins the host certificate hash automatically.",
      joinTerminal: [
        "[Step 1/3] Swarm Role",
        "  [1] Create a new Swarm (Gateway + Worker)  [default]",
        "  [2] Join an existing Swarm (Worker only)",
        "Select role [1/2] (default: 1) > 2",
        "Paste swarm://<PEER_ID>@<HOST>:<PORT>?token=<SECRET> (or PEER_ID@HOST:PORT) > swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8",
        "  ✓ Pinned PeerId 7f9a4c...81e2 · QUIC mTLS handshake OK"
      ]
    },
    {
      id: 3,
      label: "3. [Step 2–3/3] Model & Preset",
      hostTitle: "Pick model weights, layer slice & resource allocation",
      hostExplain: "Point to a local model folder (auto-resolving tokenizer.json) or Hugging Face repo, choose auto layers, and select [1] Balanced (50% RAM / 80% VRAM). Saved to ~/.ai-swarm/config.toml.",
      hostTerminal: [
        "[Step 2/3] Model Weights & Layer Slice",
        "  [1] Local model directory or file (Safetensors / GGUF)",
        "  [2] Download from Hugging Face  [default]",
        "Select model source [1/2] (default: 2) > 1",
        "Path to local model directory or .safetensors/.gguf file > ./models/qwen_2_5_14b",
        "  Layer Slice Assignment:",
        "    [1] auto (auto-assign & live-split across nodes)  [default]",
        "    [2] Custom layer range (e.g. 0-14 or 14-28)",
        "Select layers [1/2] (default: 1) > 1",
        "[Step 3/3] Resource Allocation",
        "  [1] Balanced (8.0 GB RAM, 6.1 GB VRAM)  [default]",
        "  [2] Maximum  (12.0 GB RAM, 6.9 GB VRAM)",
        "  [3] Custom GB limits",
        "Select allocation [1-3] (default: 1) > 1"
      ],
      joinTitle: "Auto-claim uncovered layers & save config.toml",
      joinExplain: "Machine 2 selects auto layers to claim the remaining slice from Machine 1, picks Balanced allocation, and saves ~/.ai-swarm/config.toml.",
      joinTerminal: [
        "[Step 2/3] Model Weights & Layer Slice",
        "Select model source [1/2] (default: 2) > 1",
        "Path to local model directory or .safetensors/.gguf file > ./models/qwen_2_5_14b",
        "Select layers [1/2] (default: 1) > 1",
        "[Step 3/3] Resource Allocation",
        "  [1] Balanced (12.0 GB RAM, 0.0 GB VRAM)  [default]",
        "  [2] Maximum  (18.0 GB RAM, 0.0 GB VRAM)",
        "  [3] Custom GB limits",
        "Select allocation [1-3] (default: 1) > 1"
      ]
    },
    {
      id: 4,
      label: "4. AI Swarm Ready",
      hostTitle: "Dashboard opens & Join URI is ready for Machine 2",
      hostExplain: "Once /healthz is ready, AI Swarm opens http://127.0.0.1:8787/dashboard (--open) and prints the Join URI. Future runs press [Enter] to reload config.toml.",
      hostTerminal: [
        "=== AI Swarm Ready ===",
        "Dashboard: http://127.0.0.1:8787/dashboard",
        "QUIC Mesh: 0.0.0.0:7777",
        "Join URI:  swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8",
        `Next node: run \`${binaryName}\` on another terminal/machine and choose [2] Join an existing Swarm.`
      ],
      joinTitle: "Both machines pooled—full pipeline live on LAN",
      joinExplain: "Machine 2 connects over QUIC mTLS, hosts its assigned slice, and pools memory with Machine 1 at $0/mo cloud spend.",
      joinTerminal: [
        "=== AI Swarm Ready ===",
        "Dashboard: http://127.0.0.1:8787/dashboard",
        "QUIC Mesh: 0.0.0.0:7778",
        "  ✓ Connected to Gateway 192.168.1.42:7777 (RTT 0.8ms)",
        "  ✓ Full pipeline covered across Machine 1 + Machine 2"
      ]
    }
  ]);
  let activeSpec = derived(() => steps().find((s) => s.id === step) ?? steps()[0]);
  $$renderer.push(`<section${attr("id", embedded ? void 0 : "cli-wizard")}${attr("aria-labelledby", embedded ? void 0 : "wizard-heading")}${attr_class("svelte-1x9zwm7", void 0, { "section-block": !embedded, "embedded-wizard": embedded })}><div${attr_class("", void 0, { "container": !embedded })}>`);
  if (!embedded) {
    $$renderer.push(`<!--[0--><div class="section-header svelte-1x9zwm7"><h2 id="wizard-heading" class="svelte-1x9zwm7">Zero-flag terminal setup for everyday users</h2> <p class="section-lead svelte-1x9zwm7">Download the binary and run it with no arguments. Click through the 4-step guided
					wizard for your first host machine and second LAN laptop.</p></div>`);
  } else {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]--> <div class="wizard-shell svelte-1x9zwm7"><div class="wizard-topbar svelte-1x9zwm7"><div class="machine-switch svelte-1x9zwm7" role="tablist" aria-label="Wizard machine view"><button type="button" role="tab"${attr("aria-selected", machine === "host")}${attr_class("machine-btn svelte-1x9zwm7", void 0, { "active": machine === "host" })}>Machine 1 (Host)</button> <button type="button" role="tab"${attr("aria-selected", machine === "join")}${attr_class("machine-btn svelte-1x9zwm7", void 0, { "active": machine === "join" })}>Machine 2 (Join)</button></div> <div class="launch-copy-group svelte-1x9zwm7"><div class="os-toggle mono svelte-1x9zwm7" role="group" aria-label="Executable path"><button type="button"${attr_class("os-btn svelte-1x9zwm7", void 0, { "active": binaryName === "./ai-swarm" })}>macOS / Linux</button> <button type="button"${attr_class("os-btn svelte-1x9zwm7", void 0, { "active": binaryName === ".\\ai-swarm.exe" })}>Windows</button> <button type="button"${attr_class("os-btn svelte-1x9zwm7", void 0, { "active": binaryName === ".\\target\\release\\ai-swarm.exe" })}>Source Build</button></div> <button type="button" class="copy-cmd-btn mono svelte-1x9zwm7"${attr("aria-label", `Copy ${stringify(binaryName)} launch command`)}><span>${escape_html(shellPrompt())}</span> <span class="copy-pill svelte-1x9zwm7">${escape_html("Copy Command")}</span></button></div></div> <div class="step-tabs svelte-1x9zwm7" role="tablist" aria-label="CLI wizard stages"><!--[-->`);
  const each_array = ensure_array_like(steps());
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let item = each_array[$$index];
    $$renderer.push(`<button type="button" role="tab"${attr("aria-selected", step === item.id)}${attr_class("wiz-tab svelte-1x9zwm7", void 0, { "active": step === item.id })}>${escape_html(item.label)}</button>`);
  }
  $$renderer.push(`<!--]--></div> <div class="wizard-body svelte-1x9zwm7"><div class="explain-col svelte-1x9zwm7"><div class="role-label mono svelte-1x9zwm7">${escape_html(
    "MACHINE 1 · GATEWAY + WORKER"
  )}</div> <h3 class="svelte-1x9zwm7">${escape_html(activeSpec().hostTitle)}</h3> <p class="explain-text svelte-1x9zwm7">${escape_html(activeSpec().hostExplain)}</p> <div class="step-controls svelte-1x9zwm7"><button type="button" class="btn-secondary nav-step-btn svelte-1x9zwm7"${attr("disabled", step === 1, true)}>← Previous</button> <button type="button" class="btn-primary nav-step-btn svelte-1x9zwm7"${attr("disabled", step === 4, true)}>Next Step →</button> `);
  {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]--></div></div> <div class="terminal-col svelte-1x9zwm7" aria-live="polite"><div class="terminal-chrome mono svelte-1x9zwm7"><span>${escape_html("terminal — machine-1")}</span> <span>Step ${escape_html(step)} / 4</span></div> <pre class="terminal-screen mono svelte-1x9zwm7"><!--[-->`);
  const each_array_1 = ensure_array_like(activeSpec().hostTerminal);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let line = each_array_1[$$index_1];
    $$renderer.push(`<span${attr_class("term-line svelte-1x9zwm7", void 0, {
      "term-prompt": line.startsWith("$") || line.startsWith("PS>") || line.startsWith("===") || line.startsWith("[Step"),
      "term-ok": line.includes("✓") || line.includes("Join URI:") || line.includes("Dashboard:"),
      "term-choice": line.includes("[default]") || line.includes("> 1") || line.includes("> 2")
    })}>${escape_html(line)}</span>
`);
  }
  $$renderer.push(`<!--]--></pre></div></div></div></div></section>`);
}
export {
  CodeCopyBlock as C,
  InteractiveCliWizard as I
};
