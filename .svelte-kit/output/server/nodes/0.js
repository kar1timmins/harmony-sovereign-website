import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.3nqN4Rmc.js","_app/immutable/chunks/DruU6sGa.js","_app/immutable/chunks/B983gNu7.js","_app/immutable/chunks/BXu1qhzq.js","_app/immutable/chunks/De_S65T7.js"];
export const stylesheets = ["_app/immutable/assets/0.CEVq5gHJ.css"];
export const fonts = [];
