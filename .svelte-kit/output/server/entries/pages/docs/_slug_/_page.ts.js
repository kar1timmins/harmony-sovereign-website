import { error } from "@sveltejs/kit";
import { D as DOC_PAGES, g as getDocPage } from "../../../../chunks/docsContent.js";
const prerender = true;
function entries() {
  return DOC_PAGES.map((doc) => ({ slug: doc.slug }));
}
function load({ params }) {
  const doc = getDocPage(params.slug);
  if (!doc) {
    throw error(404, `Documentation page not found: ${params.slug}`);
  }
  const index = DOC_PAGES.findIndex((d) => d.slug === params.slug);
  const prev = index > 0 ? DOC_PAGES[index - 1] : null;
  const next = index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null;
  return {
    doc,
    prev,
    next
  };
}
export {
  entries,
  load,
  prerender
};
