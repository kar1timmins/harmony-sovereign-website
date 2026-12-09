export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.svg"]),
	mimeTypes: {".svg":"image/svg+xml"},
	_: {
		client: {start:"_app/immutable/entry/start.DIslFgqP.js",app:"_app/immutable/entry/app.Mpz8osB7.js",imports:["_app/immutable/entry/start.DIslFgqP.js","_app/immutable/chunks/B983gNu7.js","_app/immutable/chunks/CXExWO9g.js","_app/immutable/chunks/BdI4KsTu.js","_app/immutable/chunks/CeGvpCXH.js","_app/immutable/chunks/B0XwC4Ot.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.Mpz8osB7.js","_app/immutable/chunks/B983gNu7.js","_app/immutable/chunks/CeGvpCXH.js","_app/immutable/chunks/CsZdzgO9.js","_app/immutable/chunks/DruU6sGa.js","_app/immutable/chunks/BdI4KsTu.js","_app/immutable/chunks/BUEbWbBO.js","_app/immutable/chunks/De_S65T7.js","_app/immutable/chunks/BVo5JAXx.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/","/docs","/docs/quickstart","/docs/docker","/docs/kubernetes","/docs/hardware-sizing","/docs/quic-security","/docs/mcp-integration","/docs/api-reference"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
