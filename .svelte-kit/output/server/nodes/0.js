import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.DEQbD26f.js","_app/immutable/chunks/D4Ll0zCR.js","_app/immutable/chunks/DbfIBmqO.js","_app/immutable/chunks/D_l1A2mc.js","_app/immutable/chunks/BTtmLa05.js","_app/immutable/chunks/D04Uc-cm.js","_app/immutable/chunks/oANctMcQ.js","_app/immutable/chunks/BGsq52Jm.js"];
export const stylesheets = ["_app/immutable/assets/0.CHRRVdJk.css"];
export const fonts = [];
