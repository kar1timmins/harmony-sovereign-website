import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.Bm9sQB7F.js","_app/immutable/chunks/CzuMJ3Di.js","_app/immutable/chunks/Bfnb-U5a.js","_app/immutable/chunks/CfZqO8LQ.js","_app/immutable/chunks/CA6xWE6f.js","_app/immutable/chunks/vfNz17bT.js","_app/immutable/chunks/oANctMcQ.js","_app/immutable/chunks/C6O64B9-.js"];
export const stylesheets = ["_app/immutable/assets/0.CHRRVdJk.css"];
export const fonts = [];
