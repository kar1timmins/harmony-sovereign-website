export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["apple-touch-icon.png","CNAME","favicon.ico","favicon.svg","icon-512.png","llms-full.txt","llms.txt","og-image.png","og-image.svg","robots.txt","site.webmanifest"]),
	mimeTypes: {".png":"image/png",".svg":"image/svg+xml",".txt":"text/plain",".webmanifest":"application/manifest+json"},
	_: {
		client: {start:"_app/immutable/entry/start.CHEUhJ1F.js",app:"_app/immutable/entry/app.CL86KY3G.js",imports:["_app/immutable/entry/start.CHEUhJ1F.js","_app/immutable/chunks/CENIKC5M.js","_app/immutable/chunks/Czl77EmZ.js","_app/immutable/chunks/C6DxNsKg.js","_app/immutable/chunks/COLn-CZm.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.CL86KY3G.js","_app/immutable/chunks/Czl77EmZ.js","_app/immutable/chunks/COLn-CZm.js","_app/immutable/chunks/DDf6hsav.js","_app/immutable/chunks/7FH7lcBx.js","_app/immutable/chunks/Dwk4sZ0w.js","_app/immutable/chunks/C_a3BhL7.js","_app/immutable/chunks/D82Uxe8Y.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/","/architecture","/configuration","/docs","/quickstart","/sdks","/search-index.json","/sitemap.xml","/docs/quickstart","/docs/docker","/docs/kubernetes","/docs/hardware-sizing","/docs/quic-security","/docs/mcp-integration","/docs/api-reference"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
