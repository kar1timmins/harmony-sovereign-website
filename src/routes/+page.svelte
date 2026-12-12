<script lang="ts">
  import Navbar from "$lib/components/Navbar.svelte";
  import HeroSovereign from "$lib/components/HeroSovereign.svelte";
  import SitelinkFeatureGrid from "$lib/components/SitelinkFeatureGrid.svelte";
  import HowItWorksTransition from "$lib/components/HowItWorksTransition.svelte";
  import InteractiveCliWizard from "$lib/components/InteractiveCliWizard.svelte";
  import HardwarePreview from "$lib/components/HardwarePreview.svelte";
  import EcosystemLinks from "$lib/components/EcosystemLinks.svelte";
  import AgenticWorkloadsSection from "$lib/components/AgenticWorkloadsSection.svelte";
  import EditionsCompare from "$lib/components/EditionsCompare.svelte";
  import Footer from "$lib/components/Footer.svelte";
  import SeoHead from "$lib/components/SeoHead.svelte";
  import { buildPageSchemaGraph } from "$lib/seo/schema";
  import { SITE_CONFIG } from "$lib/data/siteConfig";

  const pageTitle = "Harmony Sovereign — Decentralized LLM & Federated RAG";
  const pageDesc =
    "Pool laptops, Macs, mini-PCs, and GPUs over encrypted QUIC for decentralized LLM inference and private Federated RAG at $0/mo cloud spend.";

  const homeJsonLd = buildPageSchemaGraph({
    canonicalPath: "/",
    title: pageTitle,
    description: pageDesc,
    imageAlt:
      "Harmony Sovereign — Decentralized LLM Inference, P2P QUIC Layer Slicing, and Federated Local RAG",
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
              text: "Harmony splits transformer models into contiguous half-open layer slices [start..end) across laptops, mini-PCs, Apple Silicon Macs, and desktop GPUs using pure-Rust CandleSliceBackend over zero-CA mutual TLS 1.3 QUIC (UDP :7777) with 40-byte ASWT frames and TurboQuant KV compression.",
            },
          },
          {
            "@type": "Question",
            name: "How does Federated RAG keep local documents private across peers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Documents indexed via --knowledge-dir stay on the host machine that owns them. Peers exchange compact RAGRoute 64-bit LSH centroids and 2048-bit lexical Bloom summaries so queries route only to relevant silos using Tantivy BM25 and TurboQuant 3.5-bit vectors with zero cloud egress.",
            },
          },
          {
            "@type": "Question",
            name: "Which SDKs, MCP server, and OpenAI endpoints does Harmony expose?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Harmony exposes an OpenAI-compatible HTTP gateway on 127.0.0.1:8787 (/v1/chat/completions, /v1/models, /v1/research/deep), an official MCP v2 server (@harmony-sovereign/mcp-server), a TypeScript SDK (@harmony-sovereign/sdk), and a Python SDK (harmony-sovereign).",
            },
          },
          {
            "@type": "Question",
            name: "How is Harmony licensed for home labs vs. commercial offices?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The core Harmony runtime is dual-licensed: free forever for personal home labs, research, and open-source projects under AGPL-3.0-only (LICENSE-AGPL), and available under COMMERCIAL.md for office, corporate, or proprietary production deployments without network-copyleft disclosure. The wire protocol, harmony-node crate, TypeScript/Python SDKs, and MCP v2 server are permissively licensed under Apache-2.0.",
            },
          },
        ],
      },
    ],
  });

  const sectionLinks = [
    { id: "platform-overview", label: "Platform Overview" },
    { id: "how-it-works", label: "How It Works" },
    { id: "download", label: "Download" },
    { id: "cli-wizard", label: "CLI Wizard" },
    { id: "pool-simulator", label: "Hardware Pooler" },
    { id: "ecosystem", label: "SDKs & MCP" },
    { id: "agentic-workloads", label: "Agentic Workloads" },
    { id: "editions", label: "Open Source / Pro" },
  ];
</script>

<SeoHead
  title={pageTitle}
  description={pageDesc}
  canonicalPath="/"
  keywords={[
    "decentralized LLM inference",
    "P2P QUIC tensor parallelism",
    "pipeline parallelism",
    "Federated RAG",
    "private local AI cluster",
    "OpenAI compatible local gateway",
    "MCP v2 server",
    "A2A tool calling",
    "Starlark deep research",
    "Harmony Sovereign",
  ]}
  jsonLd={homeJsonLd}
/>

<Navbar />

<main>
  <HeroSovereign />

  <nav class="section-rail" aria-label="Page sections">
    <div class="container rail-inner">
      {#each sectionLinks as sec}
        <a href="#{sec.id}" class="rail-link">{sec.label}</a>
      {/each}
    </div>
  </nav>

  <SitelinkFeatureGrid />
  <HowItWorksTransition />
  <section id="download" class="scroll-mt-24">
    <div id="download-harmony" aria-hidden="true"></div>
    <InteractiveCliWizard />
  </section>
  <HardwarePreview />
  <AgenticWorkloadsSection />
  <EcosystemLinks />
  <EditionsCompare />
</main>

<Footer />

<style>
  .section-rail {
    background-color: var(--bg-well);
    border-bottom: 1px solid var(--hairline);
  }

  .rail-inner {
    display: flex;
    align-items: center;
    gap: 24px;
    overflow-x: auto;
    padding-block: 11px;
  }

  .rail-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--ink-muted);
    white-space: nowrap;
    transition: color 120ms ease;
  }

  .rail-link:hover {
    color: var(--ink-primary);
  }

  .scroll-mt-24 {
    scroll-margin-top: calc(var(--nav-height) + 24px);
  }
</style>
