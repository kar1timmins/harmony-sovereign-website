<script lang="ts">
	import { TOP_LEVEL_ROUTES } from '$lib/data/siteConfig';
	import PagePreviewImage from './PagePreviewImage.svelte';
</script>

<section id="platform-overview" class="section-block" aria-labelledby="platform-overview-heading">
	<div class="container">
		<div class="section-header">
			<h2 id="platform-overview-heading">Explore Harmony Sovereign capabilities</h2>
			<p class="section-lead">
				Navigate directly to quickstart binaries, QUIC layer-slicing architecture, developer docs,
				SDKs &amp; MCP tooling, and hardware pool configuration.
			</p>
		</div>

		<div class="preview-wrap">
			<PagePreviewImage
				alt="Harmony Sovereign architecture card showing decentralized LLM inference, QUIC mTLS layer slicing, OpenAI API, MCP v2, and Federated Local RAG"
				caption="Harmony Sovereign — Pure-Rust P2P QUIC inference &amp; Federated Local RAG (1200×630 overview)"
			/>
		</div>

		<div class="route-grid">
			{#each TOP_LEVEL_ROUTES as route}
				<article class="route-card">
					<span class="route-label mono">{route.href}</span>
					<h3>{route.title}</h3>
					<p>{route.summary}</p>
					<a href={route.href} class="route-link">
						{route.anchorText} →
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.section-block {
		padding-block: 60px;
		border-bottom: 1px solid var(--hairline);
	}

	.section-header {
		max-width: 66ch;
		margin-bottom: 24px;
	}

	.section-header h2 {
		font-size: clamp(1.6rem, 2.7vw, 2.2rem);
		margin-bottom: 10px;
	}

	.section-lead {
		color: var(--ink-muted);
		font-size: 1.02rem;
	}

	.preview-wrap {
		margin-bottom: 28px;
	}

	.route-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.route-card {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 20px;
		border-right: 1px solid var(--hairline);
		border-bottom: 1px solid var(--hairline);
	}

	.route-label {
		font-size: 0.76rem;
		font-weight: 600;
		color: var(--accent-mesh);
	}

	.route-card h3 {
		font-size: 1.08rem;
	}

	.route-card p {
		font-size: 0.9rem;
		color: var(--ink-muted);
		flex: 1 1 auto;
	}

	.route-link {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-size: 0.88rem;
		font-weight: 600;
		color: var(--ink-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.route-link:hover {
		color: var(--accent-signal);
	}
</style>
