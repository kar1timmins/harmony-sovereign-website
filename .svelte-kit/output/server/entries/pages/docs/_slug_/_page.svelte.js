import { f as stringify, e as escape_html, c as ensure_array_like, a as attr, d as derived } from "../../../../chunks/root.js";
import { C as CodeCopyBlock } from "../../../../chunks/CodeCopyBlock.js";
import { S as SpecTable } from "../../../../chunks/SpecTable.js";
import { E as EndpointSpec } from "../../../../chunks/EndpointSpec.js";
import { I as InteractiveCliWizard } from "../../../../chunks/InteractiveCliWizard.js";
import { P as PagePreviewImage } from "../../../../chunks/PagePreviewImage.js";
import { S as SeoHead, b as buildPageSchemaGraph, a as absoluteUrl } from "../../../../chunks/schema.js";
import { s as slugifyHeading } from "../../../../chunks/search.js";
import { S as SITE_CONFIG } from "../../../../chunks/siteConfig.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const DOC_SEO = {
      quickstart: {
        title: "CLI Quickstart & Binary Setup — Harmony Docs",
        description: "Launch ./harmony or harmony.exe with zero flags to scan hardware, save config.toml, pair workers via swarm://, or run explicit CLI subcommands."
      },
      docker: {
        title: "Docker & Compose Deployment — Harmony Docs",
        description: "Run multi-container Harmony swarm simulations with docker-compose.sim.yml or deploy standalone CPU and CUDA GPU worker containers with Docker."
      },
      kubernetes: {
        title: "Kubernetes Cluster Deployment — Harmony Docs",
        description: "Deploy Harmony Gateway Deployments, Worker StatefulSets, headless DNS discovery seeds, cluster secrets, and local WSL2 hostPath weight mounts."
      },
      "hardware-sizing": {
        title: "Hardware Sizing & Memory Math — Harmony Docs",
        description: "Understand how harmony scan reserves OS RAM and display VRAM, computes Light/Balanced/Maximum budgets, and sizes 1 to 3+ pipeline replicas."
      },
      "quic-security": {
        title: "QUIC Transport, mTLS & RAG — Harmony Docs",
        description: "Configure CA-less mutual TLS 1.3 PeerId pinning, --cluster-secret admission controls, LAN/DNS discovery, and private Federated RAG silos."
      },
      "mcp-integration": {
        title: "MCP v2 Server Integration — Harmony Docs",
        description: "Connect Claude Desktop, Cursor, Windsurf, Cline, and VS Code Copilot to local Harmony Federated RAG and deep research via @harmony/mcp-server."
      },
      "api-reference": {
        title: "OpenAI & Swarm HTTP API — Harmony Docs",
        description: "Use drop-in OpenAI chat completions, LoRA routing, Federated RAG ingestion, Starlark deep research, A2A tasks, and Prometheus metrics on :8787."
      }
    };
    let seoMeta = derived(() => DOC_SEO[data.doc.slug] ?? {
      title: `${data.doc.shortTitle} — Harmony Docs`,
      description: data.doc.summary
    });
    let articleJsonLd = derived(() => buildPageSchemaGraph({
      canonicalPath: `/docs/${data.doc.slug}`,
      title: seoMeta().title,
      description: seoMeta().description,
      imageAlt: `${data.doc.title} — Harmony Sovereign Technical Guide`,
      breadcrumbs: [
        { name: "Harmony Sovereign", path: "/" },
        { name: "Documentation", path: "/docs" },
        { name: data.doc.shortTitle, path: `/docs/${data.doc.slug}` }
      ],
      extraNodes: [
        {
          "@type": "TechArticle",
          "@id": `${absoluteUrl(`/docs/${data.doc.slug}`)}#article`,
          headline: data.doc.title,
          description: seoMeta().description,
          url: absoluteUrl(`/docs/${data.doc.slug}`),
          mainEntityOfPage: { "@id": `${absoluteUrl(`/docs/${data.doc.slug}`)}#webpage` },
          author: { "@id": `${SITE_CONFIG.origin}/#organization` },
          publisher: { "@id": `${SITE_CONFIG.origin}/#organization` },
          isPartOf: { "@id": `${SITE_CONFIG.origin}/docs#webpage` },
          about: [
            "Decentralized LLM inference",
            "P2P QUIC tensor and layer-sliced parallelism",
            "Federated RAG",
            data.doc.shortTitle
          ],
          keywords: [
            "Harmony",
            data.doc.shortTitle,
            "decentralized LLM inference",
            "P2P QUIC",
            "Federated RAG"
          ].join(", ")
        }
      ]
    }));
    SeoHead($$renderer2, {
      title: seoMeta().title,
      description: seoMeta().description,
      canonicalPath: `/docs/${stringify(data.doc.slug)}`,
      ogType: "article",
      keywords: [
        "Harmony",
        data.doc.shortTitle,
        "decentralized LLM inference",
        "P2P QUIC parallelism",
        "Federated RAG"
      ],
      jsonLd: articleJsonLd()
    });
    $$renderer2.push(`<!----> <article class="doc-article svelte-11o795e"><header class="doc-header svelte-11o795e"><h1 class="svelte-11o795e">${escape_html(data.doc.title)}</h1> <p class="doc-summary svelte-11o795e">${escape_html(data.doc.summary)}</p></header> <div class="doc-preview svelte-11o795e">`);
    PagePreviewImage($$renderer2, {
      alt: `${stringify(data.doc.title)} — Harmony Sovereign Documentation`,
      caption: `Harmony Docs · ${stringify(data.doc.shortTitle)}`
    });
    $$renderer2.push(`<!----></div> `);
    if (data.doc.slug === "quickstart") {
      $$renderer2.push(`<!--[0--><div class="wizard-embed-wrap svelte-11o795e">`);
      InteractiveCliWizard($$renderer2, { embedded: true });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="doc-sections svelte-11o795e"><!--[-->`);
    const each_array = ensure_array_like(data.doc.sections);
    for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
      let sec = each_array[$$index_1];
      $$renderer2.push(`<section class="doc-section svelte-11o795e"${attr("id", slugifyHeading(sec.heading))}><h2 class="svelte-11o795e">${escape_html(sec.heading)}</h2> <!--[-->`);
      const each_array_1 = ensure_array_like(sec.paragraphs);
      for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
        let p = each_array_1[$$index];
        $$renderer2.push(`<p class="doc-p svelte-11o795e">${escape_html(p)}</p>`);
      }
      $$renderer2.push(`<!--]--> `);
      if (sec.code) {
        $$renderer2.push(`<!--[0--><div class="doc-block svelte-11o795e">`);
        CodeCopyBlock($$renderer2, { label: sec.code.label, code: sec.code.snippet });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (sec.table) {
        $$renderer2.push(`<!--[0--><div class="doc-block svelte-11o795e">`);
        SpecTable($$renderer2, {
          columns: sec.table.columns,
          rows: sec.table.rows,
          monoFirstCol: sec.table.monoFirstCol ?? true
        });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (sec.endpoints) {
        $$renderer2.push(`<!--[0--><div class="doc-block svelte-11o795e">`);
        EndpointSpec($$renderer2, { endpoints: sec.endpoints });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></section>`);
    }
    $$renderer2.push(`<!--]--></div> <nav class="doc-pager svelte-11o795e" aria-label="Documentation pagination"><div>`);
    if (data.prev) {
      $$renderer2.push(`<!--[0--><a${attr("href", `/docs/${stringify(data.prev.slug)}`)} class="pager-link svelte-11o795e"><span class="pager-dir mono svelte-11o795e">← Previous</span> <span class="pager-title svelte-11o795e">${escape_html(data.prev.shortTitle)}</span></a>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="pager-right svelte-11o795e">`);
    if (data.next) {
      $$renderer2.push(`<!--[0--><a${attr("href", `/docs/${stringify(data.next.slug)}`)} class="pager-link svelte-11o795e"><span class="pager-dir mono svelte-11o795e">Next →</span> <span class="pager-title svelte-11o795e">${escape_html(data.next.shortTitle)}</span></a>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></nav></article>`);
  });
}
export {
  _page as default
};
