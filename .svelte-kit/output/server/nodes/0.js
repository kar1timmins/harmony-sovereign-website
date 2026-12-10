import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.CSNg80MA.js","_app/immutable/chunks/BHSRG61k.js","_app/immutable/chunks/5iyLprKj.js","_app/immutable/chunks/5Nj75Hg5.js","_app/immutable/chunks/Wm3Ja3Yn.js","_app/immutable/chunks/GICRAd-M.js","_app/immutable/chunks/oANctMcQ.js","_app/immutable/chunks/C6c6zQGg.js"];
export const stylesheets = ["_app/immutable/assets/0.CHRRVdJk.css"];
export const fonts = [];
