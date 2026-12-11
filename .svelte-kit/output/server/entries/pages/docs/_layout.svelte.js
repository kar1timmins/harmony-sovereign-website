import { a as attr, e as escape_html, b as attr_class, c as ensure_array_like } from "../../../chunks/root.js";
import { p as page } from "../../../chunks/index.js";
import { N as Navbar, F as Footer } from "../../../chunks/Footer.js";
import { D as DOC_PAGES } from "../../../chunks/docsContent.js";
import { S as SITE_CONFIG } from "../../../chunks/siteConfig.js";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    let docsMenuOpen = false;
    Navbar($$renderer2);
    $$renderer2.push(`<!----> <div class="container docs-shell svelte-1bpnej"><aside class="docs-sidebar svelte-1bpnej" aria-label="Documentation Navigation"><button type="button" class="docs-accordion-toggle svelte-1bpnej"${attr("aria-expanded", docsMenuOpen)} aria-controls="docs-nav-body"><span>Documentation Menu</span> <span class="mono">${escape_html("Browse +")}</span></button> <div id="docs-nav-body"${attr_class("docs-nav-body svelte-1bpnej", void 0, { "open": docsMenuOpen })}><div class="sidebar-group"><a href="/docs"${attr_class("sidebar-title svelte-1bpnej", void 0, { "active": page.url.pathname === "/docs" })}>Developer Docs</a> <ul class="sidebar-list svelte-1bpnej"><!--[-->`);
    const each_array = ensure_array_like(DOC_PAGES);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let doc = each_array[$$index];
      const href = `/docs/${doc.slug}`;
      $$renderer2.push(`<li><a${attr("href", href)}${attr_class("sidebar-link svelte-1bpnej", void 0, { "active": page.url.pathname === href })}>${escape_html(doc.shortTitle)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div> <div class="sidebar-group external-group svelte-1bpnej"><span class="sidebar-subtitle svelte-1bpnej">Ecosystem</span> <ul class="sidebar-list svelte-1bpnej"><li><a${attr("href", SITE_CONFIG.pythonUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">PyPI: ${escape_html(SITE_CONFIG.pythonPackage)} ↗</a></li> <li><a${attr("href", SITE_CONFIG.npmSdkUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">SDK: ${escape_html(SITE_CONFIG.npmSdkPackage)} ↗</a></li> <li><a${attr("href", SITE_CONFIG.npmMcpUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">MCP: ${escape_html(SITE_CONFIG.npmMcpPackage)} ↗</a></li> <li><a${attr("href", SITE_CONFIG.repoUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">GitHub ↗</a></li> <li><a${attr("href", SITE_CONFIG.discordUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">Discord ↗</a></li> <li><a${attr("href", SITE_CONFIG.licenseAgplUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">LICENSE-AGPL ↗</a></li> <li><a${attr("href", SITE_CONFIG.commercialUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">COMMERCIAL.md ↗</a></li> <li><a${attr("href", SITE_CONFIG.claUrl)} target="_blank" rel="noopener noreferrer" class="sidebar-link svelte-1bpnej">CLA.md ↗</a></li></ul></div></div></aside> <main class="docs-main svelte-1bpnej">`);
    children($$renderer2);
    $$renderer2.push(`<!----></main></div> `);
    Footer($$renderer2);
    $$renderer2.push(`<!---->`);
  });
}
export {
  _layout as default
};
