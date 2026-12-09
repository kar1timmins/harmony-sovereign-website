import * as universal from '../entries/pages/docs/_page.ts.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/docs/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/docs/+page.ts";
export const imports = ["_app/immutable/nodes/4.DMb86HWF.js","_app/immutable/chunks/mUb6EDOu.js","_app/immutable/chunks/CI1Geisc.js","_app/immutable/chunks/C003A20I.js","_app/immutable/chunks/Bt-AMfwu.js","_app/immutable/chunks/Ck1i7KX5.js","_app/immutable/chunks/Dkzvbq-s.js","_app/immutable/chunks/BvV0GduJ.js","_app/immutable/chunks/B-4ldScd.js"];
export const stylesheets = ["_app/immutable/assets/4.DQ_UnQtG.css"];
export const fonts = [];
