import { a4 as head, c as ensure_array_like, a as attr, s as stringify, e as escape_html } from "../../../chunks/index.js";
import { D as DOC_PAGES } from "../../../chunks/docsContent.js";
function _page($$renderer) {
  head("1xmjmrw", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Developer Docs — AI Swarm</title>`);
    });
  });
  $$renderer.push(`<article class="docs-index"><header class="docs-header svelte-1xmjmrw"><h1 class="svelte-1xmjmrw">Developer Documentation</h1> <p class="docs-lead svelte-1xmjmrw">Ground-truth CLI reference, hardware sizing math, mutual-TLS QUIC security, MCP server
			configuration, and HTTP endpoints for AI Swarm.</p></header> <div class="guide-list svelte-1xmjmrw"><!--[-->`);
  const each_array = ensure_array_like(DOC_PAGES);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let doc = each_array[$$index];
    $$renderer.push(`<a${attr("href", `/docs/${stringify(doc.slug)}`)} class="guide-row svelte-1xmjmrw"><div><h2 class="svelte-1xmjmrw">${escape_html(doc.title)}</h2> <p class="svelte-1xmjmrw">${escape_html(doc.summary)}</p></div> <span class="guide-arrow mono svelte-1xmjmrw">Read →</span></a>`);
  }
  $$renderer.push(`<!--]--></div></article>`);
}
export {
  _page as default
};
