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
		client: {start:"_app/immutable/entry/start.CADjgcPD.js",app:"_app/immutable/entry/app.DLTac-Gg.js",imports:["_app/immutable/entry/start.CADjgcPD.js","_app/immutable/chunks/CI1Geisc.js","_app/immutable/chunks/NpDqVHdT.js","_app/immutable/chunks/jnjk2Olu.js","_app/immutable/chunks/Dkzvbq-s.js","_app/immutable/chunks/B0XwC4Ot.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.DLTac-Gg.js","_app/immutable/chunks/CI1Geisc.js","_app/immutable/chunks/Dkzvbq-s.js","_app/immutable/chunks/Bt-AMfwu.js","_app/immutable/chunks/mUb6EDOu.js","_app/immutable/chunks/jnjk2Olu.js","_app/immutable/chunks/CEZ28QtZ.js","_app/immutable/chunks/DdQH0TRh.js","_app/immutable/chunks/OSuT7hah.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/docs",
				pattern: /^\/docs\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/docs/[slug]",
				pattern: /^\/docs\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
