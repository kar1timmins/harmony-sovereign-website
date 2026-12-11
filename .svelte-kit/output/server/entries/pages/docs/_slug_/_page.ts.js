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
  let prev = index > 0 ? {
    href: `/docs/${DOC_PAGES[index - 1].slug}`,
    shortTitle: DOC_PAGES[index - 1].shortTitle
  } : null;
  let next = index < DOC_PAGES.length - 1 ? {
    href: `/docs/${DOC_PAGES[index + 1].slug}`,
    shortTitle: DOC_PAGES[index + 1].shortTitle
  } : null;
  if (params.slug === "hardware-sizing") {
    next = { href: "/hardware", shortTitle: "Hardware Planner" };
  }
  if (params.slug === "quic-security") {
    prev = { href: "/hardware", shortTitle: "Hardware Planner" };
  }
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
