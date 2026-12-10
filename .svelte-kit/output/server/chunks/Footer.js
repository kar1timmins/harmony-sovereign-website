import { b as attr_class, a as attr, e as escape_html, c as ensure_array_like, f as stringify } from "./root.js";
import { p as page } from "./index.js";
import { N as NAV_LINKS, S as SITE_CONFIG } from "./siteConfig.js";
import "@sveltejs/kit/internal";
import "./exports.js";
import "./utils2.js";
import "@sveltejs/kit/internal/server";
function AgenticSearch($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { compact = false } = $$props;
    let query = "";
    let open = false;
    $$renderer2.push(`<search${attr_class("harmony-search svelte-17igtg5", void 0, { "compact": compact })} aria-label="Search Harmony documentation"><form class="search-form svelte-17igtg5"><label class="sr-only"${attr("for", compact ? "harmony-search-compact" : "harmony-search-input")}>Search Harmony documentation</label> <input${attr("id", compact ? "harmony-search-compact" : "harmony-search-input")} type="search" class="search-input svelte-17igtg5" placeholder="Search docs… (⌘K)" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list"${attr("aria-expanded", open)}${attr("aria-controls", compact ? "search-results-compact" : "search-results-main")}${attr("value", query)}/></form> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></search>`);
  });
}
function Navbar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let menuOpen = false;
    $$renderer2.push(`<header class="site-header svelte-rfuq4y"><div class="container nav-inner svelte-rfuq4y"><a href="/" class="brand svelte-rfuq4y"${attr("aria-label", `${stringify(SITE_CONFIG.name)} Home`)}><svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="4" fill="#111315"></rect><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#0F766E" stroke-width="2"></rect><rect x="18" y="5" width="9" height="9" rx="1.5" stroke="#F7F6F2" stroke-width="2"></rect><rect x="11.5" y="18" width="9" height="9" rx="1.5" stroke="#D94E1F" stroke-width="2"></rect><path d="M14 9.5H18M9.5 14V18L11.5 20M22.5 14V18L20.5 20" stroke="#D8D4CC" stroke-width="1.5"></path></svg> <span class="brand-name">${escape_html(SITE_CONFIG.name)}</span></a> <nav class="desktop-nav svelte-rfuq4y" aria-label="Primary"><!--[-->`);
    const each_array = ensure_array_like(NAV_LINKS);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      $$renderer2.push(`<a${attr("href", item.href)}${attr("target", item.external ? "_blank" : void 0)}${attr("rel", item.external ? "noopener noreferrer" : void 0)}${attr("aria-current", page.url.pathname === item.href ? "page" : void 0)}${attr_class("nav-link svelte-rfuq4y", void 0, { "active": page.url.pathname === item.href })}>${escape_html(item.label)}`);
      if (item.external) {
        $$renderer2.push(`<!--[0--><span class="ext-arrow svelte-rfuq4y" aria-hidden="true">↗</span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></a>`);
    }
    $$renderer2.push(`<!--]--></nav> <div class="nav-actions svelte-rfuq4y"><div class="desktop-search svelte-rfuq4y">`);
    AgenticSearch($$renderer2, {});
    $$renderer2.push(`<!----></div> <a href="/#pool-simulator" class="btn-primary nav-cta svelte-rfuq4y">Size Your Hardware</a> <button type="button" class="menu-toggle svelte-rfuq4y"${attr("aria-expanded", menuOpen)} aria-controls="mobile-nav-drawer" aria-label="Toggle navigation menu">${escape_html("Menu")}</button></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></header>`);
  });
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    $$renderer2.push(`<footer class="site-footer svelte-jz8lnl"><div class="container footer-grid svelte-jz8lnl"><div class="footer-brand-col"><div class="footer-brand svelte-jz8lnl"><svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="4" fill="#111315"></rect><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#0F766E" stroke-width="2"></rect><rect x="18" y="5" width="9" height="9" rx="1.5" stroke="#F7F6F2" stroke-width="2"></rect><rect x="11.5" y="18" width="9" height="9" rx="1.5" stroke="#D94E1F" stroke-width="2"></rect></svg> <span>${escape_html(SITE_CONFIG.name)}</span></div> <p class="footer-summary svelte-jz8lnl">Peer-to-peer distributed transformer inference and federated local RAG across everyday
				home and office hardware.</p> <p class="footer-legal mono svelte-jz8lnl">Runtime &amp; SDKs: <a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">AGPL-3.0-only</a> (Home Free) · <a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">COMMERCIAL.md</a> (Office/Enterprise) · <a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">CLA.md</a></p></div> <div class="footer-col"><h3 class="footer-heading svelte-jz8lnl">Documentation</h3> <ul class="svelte-jz8lnl"><li class="svelte-jz8lnl"><a href="/docs/quickstart" class="svelte-jz8lnl">Quickstart &amp; CLI Wizard</a></li> <li class="svelte-jz8lnl"><a href="/docs/docker" class="svelte-jz8lnl">Docker &amp; Compose</a></li> <li class="svelte-jz8lnl"><a href="/docs/kubernetes" class="svelte-jz8lnl">Kubernetes</a></li> <li class="svelte-jz8lnl"><a href="/docs/hardware-sizing" class="svelte-jz8lnl">Hardware Sizing</a></li> <li class="svelte-jz8lnl"><a href="/docs/quic-security" class="svelte-jz8lnl">QUIC &amp; mTLS Security</a></li> <li class="svelte-jz8lnl"><a href="/docs/mcp-integration" class="svelte-jz8lnl">MCP Integration</a></li> <li class="svelte-jz8lnl"><a href="/docs/api-reference" class="svelte-jz8lnl">HTTP API Reference</a></li></ul></div> <div class="footer-col"><h3 class="footer-heading svelte-jz8lnl">Packages &amp; Community</h3> <ul class="svelte-jz8lnl"><li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.pythonUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">PyPI: harmony-sovereign ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.npmMcpUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">MCP: @harmony/mcp-server ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.npmSdkUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">SDK: @harmony/sdk ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.repoUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">GitHub ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.discordUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">Discord ↗</a></li></ul></div> <div class="footer-col"><h3 class="footer-heading svelte-jz8lnl">Licensing &amp; Security</h3> <ul class="svelte-jz8lnl"><li class="svelte-jz8lnl"><a href="/#editions" class="svelte-jz8lnl">Home (AGPL-3.0) vs. Pro</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">LICENSE-AGPL (AGPL-3.0-only) ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">COMMERCIAL.md ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="svelte-jz8lnl">CLA.md ↗</a></li> <li class="svelte-jz8lnl"><a${attr("href", `mailto:${stringify(SITE_CONFIG.licensingEmail)}`)} class="svelte-jz8lnl">${escape_html(SITE_CONFIG.licensingEmail)}</a></li> <li class="svelte-jz8lnl"><a${attr("href", `mailto:${stringify(SITE_CONFIG.securityEmail)}`)} class="svelte-jz8lnl">${escape_html(SITE_CONFIG.securityEmail)}</a></li></ul></div></div></footer>`);
  });
}
export {
  Footer as F,
  Navbar as N
};
