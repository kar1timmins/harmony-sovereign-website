import { c as ensure_array_like, a as attr, f as stringify, e as escape_html } from "../../../chunks/root.js";
import { b as buildPageSchemaGraph, a as absoluteUrl, S as SeoHead } from "../../../chunks/schema.js";
import { P as PagePreviewImage } from "../../../chunks/PagePreviewImage.js";
import { D as DOC_PAGES } from "../../../chunks/docsContent.js";
import { S as SITE_CONFIG } from "../../../chunks/siteConfig.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const pageTitle = "Developer Documentation — Harmony Sovereign";
    const pageDesc = "Browse Harmony developer docs covering CLI quickstart, Docker, Kubernetes, hardware memory sizing, QUIC mTLS security, MCP v2, and HTTP APIs.";
    const docsIndexJsonLd = buildPageSchemaGraph({
      canonicalPath: "/docs",
      title: pageTitle,
      description: pageDesc,
      webPageType: "CollectionPage",
      imageAlt: "Harmony Sovereign Developer Documentation — CLI, QUIC, Sizing, MCP v2, and APIs",
      breadcrumbs: [
        { name: "Harmony Sovereign", path: "/" },
        { name: "Documentation", path: "/docs" }
      ],
      extraNodes: [
        {
          "@type": "TechArticle",
          "@id": `${absoluteUrl("/docs")}#article`,
          headline: "Developer Documentation",
          description: pageDesc,
          url: absoluteUrl("/docs"),
          mainEntityOfPage: { "@id": `${absoluteUrl("/docs")}#webpage` },
          author: { "@id": `${SITE_CONFIG.origin}/#organization` },
          publisher: { "@id": `${SITE_CONFIG.origin}/#organization` },
          about: [
            "Decentralized LLM inference",
            "P2P QUIC layer-sliced parallelism",
            "Federated RAG",
            "Model Context Protocol"
          ]
        }
      ]
    });
    SeoHead($$renderer2, {
      title: pageTitle,
      description: pageDesc,
      canonicalPath: "/docs",
      ogType: "article",
      keywords: [
        "Harmony developer docs",
        "decentralized LLM inference docs",
        "QUIC mTLS",
        "Federated RAG API",
        "MCP v2 server",
        "hardware sizing"
      ],
      jsonLd: docsIndexJsonLd
    });
    $$renderer2.push(`<!----> <article class="docs-index"><header class="docs-header svelte-1xmjmrw"><h1 class="svelte-1xmjmrw">Developer Documentation</h1> <p class="docs-lead svelte-1xmjmrw">Ground-truth CLI reference, hardware sizing math, mutual-TLS QUIC security, MCP server
			configuration, and HTTP endpoints for Harmony.</p></header> <div class="docs-preview svelte-1xmjmrw">`);
    PagePreviewImage($$renderer2, {
      alt: "Harmony Sovereign Developer Documentation Preview",
      caption: "Developer Reference Guides — CLI, Docker, Kubernetes, Sizing, QUIC mTLS, MCP v2 & API"
    });
    $$renderer2.push(`<!----></div> <div class="guide-list svelte-1xmjmrw"><!--[-->`);
    const each_array = ensure_array_like(DOC_PAGES);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let doc = each_array[$$index];
      $$renderer2.push(`<a${attr("href", `/docs/${stringify(doc.slug)}`)} class="guide-row svelte-1xmjmrw"><div><h2 class="svelte-1xmjmrw">${escape_html(doc.title)}</h2> <p class="svelte-1xmjmrw">${escape_html(doc.summary)}</p></div> <span class="guide-arrow mono svelte-1xmjmrw">Read →</span></a>`);
    }
    $$renderer2.push(`<!--]--></div></article>`);
  });
}
export {
  _page as default
};
