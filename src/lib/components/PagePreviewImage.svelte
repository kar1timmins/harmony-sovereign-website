<script lang="ts">
	interface Props {
		alt: string;
		caption?: string;
	}

	let { alt, caption }: Props = $props();
</script>

<figure class="preview-figure">
	<img
		src="/og-image.png"
		width="1200"
		height="630"
		{alt}
		loading="eager"
		decoding="async"
		class="preview-img"
	/>
	{#if caption}
		<figcaption class="preview-caption mono">{caption}</figcaption>
	{/if}
</figure>

<style>
	.preview-figure {
		margin: 0;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.preview-img {
		display: block;
		width: 100%;
		height: auto;
	}

	.preview-caption {
		padding: 8px 14px;
		border-top: 1px solid var(--hairline);
		background-color: var(--bg-well);
		font-size: 0.76rem;
		color: var(--ink-muted);
	}
</style>
