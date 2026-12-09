import { c as ensure_array_like, e as escape_html, b as attr_class, a4 as head, a as attr, s as stringify } from "../../../../chunks/index.js";
import { I as InteractiveCliWizard, C as CodeCopyBlock } from "../../../../chunks/InteractiveCliWizard.js";
function SpecTable($$renderer, $$props) {
  let { columns, rows, monoFirstCol = true } = $$props;
  $$renderer.push(`<div class="spec-wrap svelte-9r3xot"><table class="spec-table svelte-9r3xot"><thead class="svelte-9r3xot"><tr><!--[-->`);
  const each_array = ensure_array_like(columns);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let col = each_array[$$index];
    $$renderer.push(`<th scope="col" class="svelte-9r3xot">${escape_html(col)}</th>`);
  }
  $$renderer.push(`<!--]--></tr></thead><tbody class="svelte-9r3xot"><!--[-->`);
  const each_array_1 = ensure_array_like(rows);
  for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
    let row = each_array_1[$$index_2];
    $$renderer.push(`<tr class="svelte-9r3xot"><!--[-->`);
    const each_array_2 = ensure_array_like(row);
    for (let idx = 0, $$length2 = each_array_2.length; idx < $$length2; idx++) {
      let cell = each_array_2[idx];
      $$renderer.push(`<td${attr_class("svelte-9r3xot", void 0, { "mono": monoFirstCol && idx === 0, "key-cell": idx === 0 })}>${escape_html(cell)}</td>`);
    }
    $$renderer.push(`<!--]--></tr>`);
  }
  $$renderer.push(`<!--]--></tbody></table></div>`);
}
function EndpointSpec($$renderer, $$props) {
  let { endpoints } = $$props;
  $$renderer.push(`<div class="endpoint-list svelte-27jlq2"><!--[-->`);
  const each_array = ensure_array_like(endpoints);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let ep = each_array[$$index];
    $$renderer.push(`<div class="endpoint-row svelte-27jlq2"><div class="endpoint-head svelte-27jlq2"><span${attr_class("method-tag mono svelte-27jlq2", void 0, {
      "method-get": ep.method === "GET",
      "method-post": ep.method === "POST",
      "method-del": ep.method === "DELETE"
    })}>${escape_html(ep.method)}</span> <code class="endpoint-path svelte-27jlq2">${escape_html(ep.path)}</code></div> <p class="endpoint-summary svelte-27jlq2">${escape_html(ep.summary)}</p> `);
    if (ep.notes) {
      $$renderer.push(`<!--[0--><p class="endpoint-notes mono svelte-27jlq2">${escape_html(ep.notes)}</p>`);
    } else {
      $$renderer.push("<!--[-1-->");
    }
    $$renderer.push(`<!--]--></div>`);
  }
  $$renderer.push(`<!--]--></div>`);
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("11o795e", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<meta name="description"${attr("content", data.doc.summary)}/>`);
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.doc.title)} — AI Swarm Docs</title>`);
      });
    });
    $$renderer2.push(`<article class="doc-article svelte-11o795e"><header class="doc-header svelte-11o795e"><h1 class="svelte-11o795e">${escape_html(data.doc.title)}</h1> <p class="doc-summary svelte-11o795e">${escape_html(data.doc.summary)}</p></header> `);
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
      $$renderer2.push(`<section class="doc-section svelte-11o795e"><h2 class="svelte-11o795e">${escape_html(sec.heading)}</h2> <!--[-->`);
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
