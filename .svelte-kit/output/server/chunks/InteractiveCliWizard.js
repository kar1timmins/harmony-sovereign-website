import { a as attr, b as attr_class, e as escape_html, f as stringify, d as derived, c as ensure_array_like } from "./root.js";
import { H as HARMONY_SHA256SUMS_URL, g as getPlatformDownload, a as HARMONY_RELEASE_VERSION } from "./downloads.js";
function DownloadHeroBar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { embedded = false } = $$props;
    let platformId = "windows-x64";
    let showAllPlatforms = false;
    let selected = derived(() => getPlatformDownload(platformId));
    let selectedBadgeText = derived(() => null);
    let supportsCudaToggle = derived(() => selected().osFamily === "windows" || selected().id === "linux-x64" || selected().id === "linux-x64-cuda");
    $$renderer2.push(`<section${attr("id", embedded ? void 0 : "download-harmony")}${attr("aria-labelledby", embedded ? void 0 : "download-heading")}${attr_class("svelte-7zfk2l", void 0, { "download-section": !embedded, "embedded-download": embedded })}><div${attr_class("", void 0, { "container": !embedded })}><div class="download-card svelte-7zfk2l"><div class="download-top svelte-7zfk2l"><div class="download-copy svelte-7zfk2l"><div class="download-meta mono svelte-7zfk2l"><span class="release-pill svelte-7zfk2l">STANDALONE BINARIES · ${escape_html(HARMONY_RELEASE_VERSION)}</span> `);
    if (selectedBadgeText()) {
      $$renderer2.push(`<!--[0--><span class="detected-pill svelte-7zfk2l">${escape_html(selectedBadgeText())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <h2${attr("id", embedded ? void 0 : "download-heading")} class="svelte-7zfk2l">Download &amp; launch in zero flags</h2> <p class="download-lead svelte-7zfk2l">Prebuilt pure-Rust binaries from GitHub Releases—no Rust toolchain required on
						Windows x64, Apple Silicon, or Linux.</p> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="download-actions svelte-7zfk2l">`);
    if (selected().isPrebuilt) {
      $$renderer2.push(`<!--[0--><a${attr("href", selected().downloadUrl)} class="btn-primary primary-download-btn svelte-7zfk2l" rel="noopener noreferrer">Download Harmony for ${escape_html(selected().shortLabel)} (${escape_html(HARMONY_RELEASE_VERSION)})</a>`);
    } else {
      $$renderer2.push(`<!--[-1--><a${attr("href", selected().fallbackUrl)} target="_blank" rel="noopener noreferrer" class="btn-primary primary-download-btn svelte-7zfk2l">View Releases &amp; Source Build (${escape_html(HARMONY_RELEASE_VERSION)})</a>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (supportsCudaToggle()) {
      $$renderer2.push(`<!--[0--><button type="button" class="btn-secondary cuda-toggle-btn mono svelte-7zfk2l"${attr("aria-pressed", selected().isCudaVariant)}>${escape_html(selected().isCudaVariant ? "✓ NVIDIA CUDA 12.6" : "Switch to NVIDIA CUDA")}</button>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <button type="button" class="btn-secondary platforms-toggle-btn svelte-7zfk2l"${attr("aria-expanded", showAllPlatforms)} aria-controls="all-platforms-drawer">${escape_html("All Platforms & Checksums ▾")}</button></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="installer-strip svelte-7zfk2l"><div class="installer-header mono svelte-7zfk2l"><span>One-line install · ${escape_html(selected().shellLabel)} `);
    if (selected().filename) {
      $$renderer2.push(`<!--[0-->· <strong>${escape_html(selected().filename)}</strong>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></span> <button type="button" class="copy-install-btn mono svelte-7zfk2l"${attr("aria-label", `Copy one-line install command for ${stringify(selected().label)}`)}>${escape_html("Copy Command")}</button></div> <pre class="installer-code mono svelte-7zfk2l"><code>${escape_html(selected().installCommand)}</code></pre> <div class="installer-footer svelte-7zfk2l"><span class="installer-note">${escape_html(selected().note)}</span> <a${attr("href", HARMONY_SHA256SUMS_URL)} class="footer-checksum mono svelte-7zfk2l" rel="noopener noreferrer">SHA256SUMS.txt</a></div></div></div></div></section>`);
  });
}
function InteractiveCliWizard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { embedded = false } = $$props;
    const platformTabs = [
      { id: "windows-x64", label: "Windows" },
      { id: "macos-arm64", label: "macOS (M1–M4)" },
      { id: "linux-x64", label: "Linux x86_64" },
      { id: "linux-x64-cuda", label: "Linux CUDA" },
      { id: "linux-arm64", label: "Linux ARM64" },
      { id: "source-build", label: "Source Build" }
    ];
    let machine = "host";
    let step = 1;
    let wizardPlatform = "windows-x64";
    let renderedLines = [];
    let launchCommand = derived(() => getPlatformDownload(wizardPlatform).runCommand);
    let shellPrompt = derived(() => launchCommand().startsWith(".\\") ? "PS> " : "$ ");
    const steps = derived(() => [
      {
        id: 1,
        label: "1. Download & Hardware Scan",
        hostTitle: "Run Harmony and watch nodes unify into the mesh",
        hostExplain: "Launch with zero flags. Harmony scans available CPU/RAM/GPU and establishes QUIC mTLS mesh links before entering guided setup.",
        joinTitle: "Run on Machine 2 and validate join-side hardware",
        joinExplain: "On the second LAN machine, run the same binary. Harmony performs local hardware detection and prepares to join the existing Swarm."
      },
      {
        id: 2,
        label: "2. [Step 1/3] Swarm Role",
        hostTitle: "Create a new Swarm (Gateway + Worker)",
        hostExplain: "Choose [1] to generate ~/.harmony/identity.key and cluster.secret, bind UDP 0.0.0.0:7777 (auto-incrementing to 7778+ if busy), and act as the local gateway.",
        joinTitle: "Join an existing Swarm with the swarm:// URI",
        joinExplain: "Choose [2] Worker only and paste the swarm:// URI printed by Machine 1. Machine 2 pins the host certificate hash automatically."
      },
      {
        id: 3,
        label: "3. [Step 2–3/3] Model & Preset",
        hostTitle: "Pick model weights, layer slice & resource allocation",
        hostExplain: "Point to a local model folder (auto-resolving tokenizer.json) or Hugging Face repo, choose auto layers, and select [1] Balanced (50% RAM / 80% VRAM). Saved to ~/.harmony/config.toml.",
        joinTitle: "Auto-claim uncovered layers & save config.toml",
        joinExplain: "Machine 2 selects auto layers to claim the remaining slice from Machine 1, picks Balanced allocation, and saves ~/.harmony/config.toml."
      },
      {
        id: 4,
        label: "4. Harmony Sovereign Ready (One-Time Key & Dashboard)",
        hostTitle: "Dashboard opens with one-time API token reveal",
        hostExplain: "After /healthz is live, Harmony reveals a one-time 256-bit API token, opens the dashboard, and prints the Join URI for Machine 2.",
        joinTitle: "Machine 2 joins with issued token and URI",
        joinExplain: "Machine 2 uses the Join URI and one-time token to complete QUIC mTLS join and activate pooled execution."
      }
    ]);
    let activeSpec = derived(() => steps().find((s) => s.id === step) ?? steps()[0]);
    function isPromptLine(line) {
      return line.startsWith("$") || line.startsWith("PS>") || line.startsWith("===") || line.startsWith("[Step") || line.startsWith("Select ") || line.startsWith("Paste ");
    }
    function isOkLine(line) {
      return line.includes("✓") || line.includes("Join URI:") || line.includes("Dashboard:") || line.includes("API Token");
    }
    function isChoiceLine(line) {
      return line.includes("[default]") || />\s*[1-3]$/.test(line);
    }
    function isCenterLine(line) {
      const trimmed = line.trim();
      return trimmed === "╔══╩══╗" || trimmed === "║ HARMONY SOVEREIGN ║" || trimmed === "╚══╦══╝" || trimmed.startsWith("Nodes Unified");
    }
    $$renderer2.push(`<section${attr("id", embedded ? void 0 : "download-harmony")}${attr("aria-labelledby", embedded ? void 0 : "wizard-heading")}${attr_class("svelte-1x9zwm7", void 0, { "section-block": !embedded, "embedded-wizard": embedded })}><div${attr_class("svelte-1x9zwm7", void 0, { "container": !embedded })}>`);
    if (!embedded) {
      $$renderer2.push(`<!--[0--><div id="cli-wizard" class="sr-anchor svelte-1x9zwm7" aria-hidden="true"></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    DownloadHeroBar($$renderer2, { embedded: true });
    $$renderer2.push(`<!----> <div class="wizard-shell svelte-1x9zwm7"><div class="wizard-topbar svelte-1x9zwm7"><div class="machine-switch svelte-1x9zwm7" role="tablist" aria-label="Wizard machine view"><button type="button" role="tab"${attr("aria-selected", machine === "host")}${attr_class("machine-btn svelte-1x9zwm7", void 0, { "active": machine === "host" })}>Machine 1 (Host)</button> <button type="button" role="tab"${attr("aria-selected", machine === "join")}${attr_class("machine-btn svelte-1x9zwm7", void 0, { "active": machine === "join" })}>Machine 2 (Join)</button></div> <div class="launch-copy-group svelte-1x9zwm7"><div class="os-toggle mono svelte-1x9zwm7" role="tablist" aria-label="Wizard operating system"><!--[-->`);
    const each_array = ensure_array_like(platformTabs);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let tab = each_array[$$index];
      $$renderer2.push(`<button type="button" role="tab"${attr("aria-selected", wizardPlatform === tab.id)}${attr_class("os-btn svelte-1x9zwm7", void 0, { "active": wizardPlatform === tab.id })}>${escape_html(tab.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <button type="button" class="copy-cmd-btn mono svelte-1x9zwm7"${attr("aria-label", `Copy ${stringify(launchCommand())} launch command`)}><span class="svelte-1x9zwm7">${escape_html(shellPrompt())}${escape_html(launchCommand())}</span> <span class="copy-pill svelte-1x9zwm7">${escape_html("Copy Command")}</span></button></div></div> <div class="step-tabs svelte-1x9zwm7" role="tablist" aria-label="CLI wizard stages"><!--[-->`);
    const each_array_1 = ensure_array_like(steps());
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let item = each_array_1[$$index_1];
      $$renderer2.push(`<button type="button" role="tab"${attr("aria-selected", step === item.id)}${attr_class("wiz-tab svelte-1x9zwm7", void 0, { "active": step === item.id })}>${escape_html(item.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="wizard-body svelte-1x9zwm7"><div class="explain-col svelte-1x9zwm7"><div class="role-label mono svelte-1x9zwm7">${escape_html(
      "MACHINE 1 · GATEWAY + WORKER"
    )}</div> <h3${attr("id", embedded ? void 0 : "wizard-heading")} class="svelte-1x9zwm7">${escape_html(activeSpec().hostTitle)}</h3> <p class="explain-text svelte-1x9zwm7">${escape_html(activeSpec().hostExplain)}</p> <div class="step-controls svelte-1x9zwm7"><button type="button" class="btn-secondary nav-step-btn svelte-1x9zwm7"${attr("disabled", step === 1, true)}>← Previous</button> <button type="button" class="btn-primary nav-step-btn svelte-1x9zwm7"${attr("disabled", step === 4, true)}>Next Step →</button> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div> <div class="terminal-col svelte-1x9zwm7" aria-live="polite"><div class="terminal-chrome mono svelte-1x9zwm7"><span class="svelte-1x9zwm7">${escape_html("terminal — machine-1")}</span> <div class="terminal-meta svelte-1x9zwm7"><span class="svelte-1x9zwm7">Step ${escape_html(step)} / 4</span> <button type="button" class="replay-btn mono svelte-1x9zwm7">Replay Animation</button></div></div> <pre class="terminal-screen mono svelte-1x9zwm7"><!--[-->`);
    const each_array_2 = ensure_array_like(renderedLines);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let line = each_array_2[$$index_2];
      $$renderer2.push(`<span${attr_class("term-line svelte-1x9zwm7", void 0, {
        "term-prompt": isPromptLine(line),
        "term-ok": isOkLine(line),
        "term-choice": isChoiceLine(line),
        "term-center": isCenterLine(line)
      })}>${escape_html(line)}</span>
`);
    }
    $$renderer2.push(`<!--]-->`);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></pre></div></div></div></div></section>`);
  });
}
export {
  DownloadHeroBar as D,
  InteractiveCliWizard as I
};
