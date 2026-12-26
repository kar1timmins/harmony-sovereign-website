export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".nojekyll","CNAME","_headers","apple-touch-icon.png","favicon-32x32.png","favicon.ico","favicon.svg","icon-192.png","icon-512.png","new_logo_harmony.jpeg","og-image.png","og-image.svg","robots.txt","site.webmanifest"]),
	mimeTypes: {".png":"image/png",".svg":"image/svg+xml",".jpeg":"image/jpeg",".txt":"text/plain",".webmanifest":"application/manifest+json"},
	_: {
		client: {start:"_app/immutable/entry/start.OivWDe1S.js",app:"_app/immutable/entry/app.Cn5HsC7g.js",imports:["_app/immutable/entry/start.OivWDe1S.js","_app/immutable/chunks/DpxKUX5K.js","_app/immutable/chunks/DbfIBmqO.js","_app/immutable/chunks/I1K8xjuK.js","_app/immutable/chunks/DF8UgfK2.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.Cn5HsC7g.js","_app/immutable/chunks/DbfIBmqO.js","_app/immutable/chunks/DF8UgfK2.js","_app/immutable/chunks/OoOYIIsp.js","_app/immutable/chunks/D4Ll0zCR.js","_app/immutable/chunks/yMRSZ-9e.js","_app/immutable/chunks/BTtmLa05.js","_app/immutable/chunks/CtIKlk6q.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/","/architecture","/configuration","/docs","/hardware","/llms-full.txt","/llms.txt","/quickstart","/sdks","/search-index.json","/sitemap.xml","/docs/quickstart","/docs/docker","/docs/kubernetes","/docs/hardware-sizing","/docs/quic-security","/docs/mcp-integration","/docs/api-reference"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
