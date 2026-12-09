import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.CB7rFRmy.js","_app/immutable/chunks/mUb6EDOu.js","_app/immutable/chunks/CI1Geisc.js","_app/immutable/chunks/C_g5qZn6.js","_app/immutable/chunks/DdQH0TRh.js"];
export const stylesheets = ["_app/immutable/assets/0.CHRRVdJk.css"];
export const fonts = [];
