
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/architecture" | "/configuration" | "/docs" | "/docs/[slug]" | "/hardware" | "/llms-full.txt" | "/llms.txt" | "/quickstart" | "/sdks" | "/search-index.json" | "/sitemap.xml";
		RouteParams(): {
			"/docs/[slug]": { slug: string }
		};
		LayoutParams(): {
			"/": { slug?: string | undefined };
			"/architecture": Record<string, never>;
			"/configuration": Record<string, never>;
			"/docs": { slug?: string | undefined };
			"/docs/[slug]": { slug: string };
			"/hardware": Record<string, never>;
			"/llms-full.txt": Record<string, never>;
			"/llms.txt": Record<string, never>;
			"/quickstart": Record<string, never>;
			"/sdks": Record<string, never>;
			"/search-index.json": Record<string, never>;
			"/sitemap.xml": Record<string, never>
		};
		Pathname(): "/" | "/architecture" | "/configuration" | "/docs" | `/docs/${string}` & {} | `/docs/${string}/` & {} | "/hardware" | "/llms-full.txt" | "/llms.txt" | "/quickstart" | "/sdks" | "/search-index.json" | "/sitemap.xml";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/.nojekyll" | "/apple-touch-icon.png" | "/CNAME" | "/favicon-32x32.png" | "/favicon.ico" | "/favicon.svg" | "/icon-192.png" | "/icon-512.png" | "/new_logo_harmony.jpeg" | "/og-image.png" | "/og-image.svg" | "/robots.txt" | "/site.webmanifest" | "/_headers" | string & {};
	}
}