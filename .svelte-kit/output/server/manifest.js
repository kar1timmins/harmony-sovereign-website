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
		client: {start:"_app/immutable/entry/start.KPuj5L7U.js",app:"_app/immutable/entry/app.DDgDpHr5.js",imports:["_app/immutable/entry/start.KPuj5L7U.js","_app/immutable/chunks/CK2bKBM2.js","_app/immutable/chunks/Bfnb-U5a.js","_app/immutable/chunks/XoLB1nX_.js","_app/immutable/chunks/d0YYVVt0.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.DDgDpHr5.js","_app/immutable/chunks/Bfnb-U5a.js","_app/immutable/chunks/d0YYVVt0.js","_app/immutable/chunks/D60uN_Z1.js","_app/immutable/chunks/CzuMJ3Di.js","_app/immutable/chunks/DNTNG2XQ.js","_app/immutable/chunks/CA6xWE6f.js","_app/immutable/chunks/mVMaXNoc.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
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
