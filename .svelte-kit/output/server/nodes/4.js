import * as universal from '../entries/pages/docs/_page.ts.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/docs/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/docs/+page.ts";
export const imports = ["_app/immutable/nodes/4.B5pv2-KU.js","_app/immutable/chunks/DruU6sGa.js","_app/immutable/chunks/B983gNu7.js","_app/immutable/chunks/B3WAFpWs.js","_app/immutable/chunks/CsZdzgO9.js","_app/immutable/chunks/B-6NEbnz.js","_app/immutable/chunks/CeGvpCXH.js","_app/immutable/chunks/Ci_qc5FM.js","_app/immutable/chunks/DefBBYvX.js"];
export const stylesheets = ["_app/immutable/assets/4.BH2LHLzv.css"];
export const fonts = [];
