export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".nojekyll","apple-touch-icon.png","CNAME","favicon-32x32.png","favicon.ico","favicon.svg","icon-192.png","icon-512.png","llms-full.txt","llms.txt","new_logo_harmony.jpeg","og-image.png","og-image.svg","robots.txt","site.webmanifest"]),
	mimeTypes: {".png":"image/png",".svg":"image/svg+xml",".txt":"text/plain",".jpeg":"image/jpeg",".webmanifest":"application/manifest+json"},
	_: {
		client: {start:"_app/immutable/entry/start.BLb-2t6n.js",app:"_app/immutable/entry/app.xWy6Ud-u.js",imports:["_app/immutable/entry/start.BLb-2t6n.js","_app/immutable/chunks/CbBsji6M.js","_app/immutable/chunks/Cihy_xDj.js","_app/immutable/chunks/CpZWUesX.js","_app/immutable/chunks/DLnM6dvZ.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.xWy6Ud-u.js","_app/immutable/chunks/Cihy_xDj.js","_app/immutable/chunks/DLnM6dvZ.js","_app/immutable/chunks/CLyFVwcB.js","_app/immutable/chunks/1Eob2OWt.js","_app/immutable/chunks/30jsuB1c.js","_app/immutable/chunks/V7Ovvq5Q.js","_app/immutable/chunks/ejGbfUL6.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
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
