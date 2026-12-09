import { b as attr_class, e as escape_html, a as attr, s as stringify, c as ensure_array_like, d as derived } from "./index.js";
function CodeCopyBlock($$renderer, $$props) {
  let { code, label = "Command", compact = false } = $$props;
  $$renderer.push(`<div${attr_class("code-box svelte-1ezzek1", void 0, { "compact": compact })}><div class="code-header svelte-1ezzek1"><span class="code-label mono svelte-1ezzek1">${escape_html(label)}</span> <button type="button" class="copy-btn mono svelte-1ezzek1"${attr("aria-label", `Copy ${stringify(label)} to clipboard`)}>${escape_html("Copy")}</button></div> <pre class="code-pre svelte-1ezzek1"><code>${escape_html(code)}</code></pre></div>`);
}
function InteractiveCliWizard($$renderer, $$props) {
  let { embedded = false } = $$props;
  let machine = "host";
  let step = 1;
  let binaryName = "ai-swarm";
  const steps = [
    {
      id: 1,
      label: "1. Launch & Auto-Scan",
      hostTitle: "Run with zero flags to scan your machine",
      hostExplain: "The binary detects CPU cores, free RAM, and discrete GPUs automatically—keeping 2 GB RAM and 350 MB VRAM free for your desktop.",
      hostTerminal: [
        "$ ai-swarm",
        "  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]   (750ms · NO_COLOR supported)",
        "  Hardware scan complete:",
        "  • CPU: 8 cores · RAM: 16.0 GB free",
        "  • GPU: NVIDIA GTX 1070 (8.0 GB VRAM · 350 MB display reserve)",
        "  • Saved profile: none (starting guided setup)"
      ],
      joinTitle: "Launch on a second laptop or desktop on the same Wi-Fi",
      joinExplain: "Download the same binary on Machine 2 and run it with zero arguments. It scans its own RAM and GPU before asking to join.",
      joinTerminal: [
        "$ ai-swarm",
        "  [NODE-0] ━━▶ [GATEWAY] ━━▶ [NODE-1]",
        "  Hardware scan complete:",
        "  • CPU: 10 cores · RAM: 24.0 GB free",
        "  • GPU: Apple Silicon Unified Memory",
        "  • LAN discovery ready on UDP :7777"
      ]
    },
    {
      id: 2,
      label: "2. Role & LAN Pairing",
      hostTitle: "Create your local swarm & copy the pairing link",
      hostExplain: "Machine 1 generates ~/.ai-swarm/identity.key and cluster.secret, binds UDP 0.0.0.0:7777 (auto-stepping to 7778+ if busy), and prints a one-line join URI.",
      hostTerminal: [
        "? Select node role:",
        "  > [1] Start a new swarm (Gateway + Worker)",
        "    [2] Join an existing swarm (Worker only)",
        "  ✓ Generated ~/.ai-swarm/identity.key & cluster.secret",
        "  ✓ Listening QUIC mTLS on 0.0.0.0:7777",
        "  Share this link with Machine 2:",
        "  swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8"
      ],
      joinTitle: "Paste the pairing link from Machine 1",
      joinExplain: "Choose Worker only and paste the swarm:// link. Machine 2 pins Machine 1’s certificate hash automatically—no CA or manual config files needed.",
      joinTerminal: [
        "? Select node role:",
        "    [1] Start a new swarm (Gateway + Worker)",
        "  > [2] Join an existing swarm (Worker only)",
        "? Paste swarm:// pairing link:",
        "  > swarm://7f9a4c...81e2@192.168.1.42:7777?token=9b4e10a7c3f8",
        "  ✓ Pinned PeerId 7f9a4c...81e2 · QUIC mTLS handshake OK"
      ]
    },
    {
      id: 3,
      label: "3. Model, Slice & Preset",
      hostTitle: "Choose your model, layer slice & Balanced preset",
      hostExplain: "Point to a local model folder (tokenizer.json is resolved automatically) or enter a Hugging Face repo ID. Future launches reload ~/.ai-swarm/config.toml with one [Enter] key.",
      hostTerminal: [
        "? Local model folder or HF repo ID:",
        "  > ./models/qwen_2_5_14b  (auto-detected tokenizer.json)",
        "? Layer assignment:",
        "  > [1] auto (memory-sized slice, e.g. 0-24)",
        "? Resource donation preset:",
        "  > [1] Balanced (50% RAM / 80% VRAM)",
        "  ✓ Saved ~/.ai-swarm/config.toml  ([Enter] to reuse next time)"
      ],
      joinTitle: "Auto-claim the remaining layers on Machine 2",
      joinExplain: "Machine 2 asks the host for the uncovered layers, downloads or loads only its half of the weights, and saves its own config.toml.",
      joinTerminal: [
        "? Layer assignment:",
        "  > [1] auto (claims remaining uncovered slice 24-48)",
        "? Resource donation preset:",
        "  > [1] Balanced (50% RAM / 80% VRAM)",
        "  ✓ Assigned layer range [24..48) · TurboQuant KV enabled",
        "  ✓ Saved ~/.ai-swarm/config.toml"
      ]
    },
    {
      id: 4,
      label: "4. Dashboard + Add Machine 2",
      hostTitle: "Gateway health check passes & opens the dashboard",
      hostExplain: "Once /healthz responds, the wizard opens http://127.0.0.1:8787/dashboard (--open). Add Machine 2 at any time—the cluster rebalances automatically.",
      hostTerminal: [
        "  ✓ Waiting for /healthz on 127.0.0.1:8787 ... ready (180ms)",
        "  ✓ Opening http://127.0.0.1:8787/dashboard",
        "  • Pipeline coverage: [0..24) on Machine 1 (awaiting or pooled)",
        "  • OpenAI API ready: http://127.0.0.1:8787/v1/chat/completions"
      ],
      joinTitle: "Both machines pooled—full pipeline live on your LAN",
      joinExplain: "Machine 2 streams activations over encrypted QUIC to Machine 1. Your work laptop now runs a larger model locally at $0/mo.",
      joinTerminal: [
        "  ✓ Connected to Gateway 192.168.1.42:7777 (RTT 0.8ms)",
        "  ✓ Full pipeline covered: [0..24) Machine 1 + [24..48) Machine 2",
        "  ✓ Ready for chat, local docs RAG & MCP clients"
      ]
    }
  ];
  let activeSpec = derived(() => steps.find((s) => s.id === step) ?? steps[0]);
  $$renderer.push(`<section${attr("id", embedded ? void 0 : "cli-wizard")}${attr("aria-labelledby", embedded ? void 0 : "wizard-heading")}${attr_class("svelte-1x9zwm7", void 0, { "section-block": !embedded, "embedded-wizard": embedded })}><div${attr_class("", void 0, { "container": !embedded })}>`);
  if (!embedded) {
    $$renderer.push(`<!--[0--><div class="section-header svelte-1x9zwm7"><h2 id="wizard-heading" class="svelte-1x9zwm7">Zero-flag terminal setup for everyday users</h2> <p class="section-lead svelte-1x9zwm7">Download the binary and run it with no arguments. Click through the 4-step guided
					wizard for your first host machine and second LAN laptop.</p></div>`);
  } else {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]--> <div class="wizard-shell svelte-1x9zwm7"><div class="wizard-topbar svelte-1x9zwm7"><div class="machine-switch svelte-1x9zwm7" role="tablist" aria-label="Wizard machine view"><button type="button" role="tab"${attr("aria-selected", machine === "host")}${attr_class("machine-btn svelte-1x9zwm7", void 0, { "active": machine === "host" })}>Machine 1 (Host)</button> <button type="button" role="tab"${attr("aria-selected", machine === "join")}${attr_class("machine-btn svelte-1x9zwm7", void 0, { "active": machine === "join" })}>Machine 2 (Join)</button></div> <div class="launch-copy-group svelte-1x9zwm7"><div class="os-toggle mono svelte-1x9zwm7" role="group" aria-label="Binary filename"><button type="button"${attr_class("os-btn svelte-1x9zwm7", void 0, { "active": binaryName === "ai-swarm" })}>macOS / Linux</button> <button type="button"${attr_class("os-btn svelte-1x9zwm7", void 0, { "active": binaryName === "ai-swarm.exe" })}>Windows</button></div> <button type="button" class="copy-cmd-btn mono svelte-1x9zwm7"${attr("aria-label", `Copy ${stringify(binaryName)} launch command`)}><span>$ ${escape_html(binaryName)}</span> <span class="copy-pill svelte-1x9zwm7">${escape_html("Copy Command")}</span></button></div></div> <div class="step-tabs svelte-1x9zwm7" role="tablist" aria-label="CLI wizard stages"><!--[-->`);
  const each_array = ensure_array_like(steps);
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
      "term-prompt": line.startsWith("$") || line.startsWith("?"),
      "term-ok": line.includes("✓") || line.includes("swarm://"),
      "term-choice": line.includes("> [")
    })}>${escape_html(line)}</span>
`);
  }
  $$renderer.push(`<!--]--></pre></div></div></div></div></section>`);
}
export {
  CodeCopyBlock as C,
  InteractiveCliWizard as I
};
