import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.VanuBeeD.js","_app/immutable/chunks/1Eob2OWt.js","_app/immutable/chunks/Cihy_xDj.js","_app/immutable/chunks/B86eSH_0.js","_app/immutable/chunks/V7Ovvq5Q.js","_app/immutable/chunks/BCwdYWyn.js","_app/immutable/chunks/oANctMcQ.js","_app/immutable/chunks/DBMiUy7Y.js"];
export const stylesheets = ["_app/immutable/assets/0.CHRRVdJk.css"];
export const fonts = [];
