export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".nojekyll","apple-touch-icon.png","CNAME","favicon.ico","favicon.svg","icon-512.png","llms-full.txt","llms.txt","og-image.png","og-image.svg","robots.txt","site.webmanifest"]),
	mimeTypes: {".png":"image/png",".svg":"image/svg+xml",".txt":"text/plain",".webmanifest":"application/manifest+json"},
	_: {
		client: {start:"_app/immutable/entry/start.CSu4pYZV.js",app:"_app/immutable/entry/app.DENCNSej.js",imports:["_app/immutable/entry/start.CSu4pYZV.js","_app/immutable/chunks/BOMSxNGu.js","_app/immutable/chunks/5iyLprKj.js","_app/immutable/chunks/Dvm_NTa0.js","_app/immutable/chunks/IxX5YUGt.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.DENCNSej.js","_app/immutable/chunks/5iyLprKj.js","_app/immutable/chunks/IxX5YUGt.js","_app/immutable/chunks/Cjo9fZfU.js","_app/immutable/chunks/BHSRG61k.js","_app/immutable/chunks/BN5sf114.js","_app/immutable/chunks/Wm3Ja3Yn.js","_app/immutable/chunks/uxk-qD7L.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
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
