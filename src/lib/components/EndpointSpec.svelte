<script lang="ts">
	export interface EndpointItem {
		method: 'GET' | 'POST' | 'DELETE';
		path: string;
		summary: string;
		notes?: string;
	}

	interface Props {
		endpoints: EndpointItem[];
	}

	let { endpoints }: Props = $props();
</script>

<div class="endpoint-list">
	{#each endpoints as ep}
		<div class="endpoint-row">
			<div class="endpoint-head">
				<span
					class="method-tag mono"
					class:method-get={ep.method === 'GET'}
					class:method-post={ep.method === 'POST'}
					class:method-del={ep.method === 'DELETE'}
				>
					{ep.method}
				</span>
				<code class="endpoint-path">{ep.path}</code>
			</div>
			<p class="endpoint-summary">{ep.summary}</p>
			{#if ep.notes}
				<p class="endpoint-notes mono">{ep.notes}</p>
			{/if}
		</div>
	{/each}
</div>

<style>
	.endpoint-list {
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.endpoint-row {
		padding: 14px 16px;
		border-bottom: 1px solid var(--hairline);
	}

	.endpoint-row:last-child {
		border-bottom: 0;
	}

	.endpoint-head {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-wrap: wrap;
		margin-bottom: 6px;
	}

	.method-tag {
		padding: 2px 8px;
		font-size: 0.74rem;
		font-weight: 600;
		border: 1px solid currentColor;
	}

	.method-get {
		color: var(--accent-mesh);
		background-color: var(--accent-mesh-soft);
	}

	.method-post {
		color: var(--ink-primary);
		background-color: var(--bg-well);
	}

	.method-del {
		color: var(--accent-signal);
		background-color: var(--accent-signal-soft);
	}

	.endpoint-path {
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	.endpoint-summary {
		font-size: 0.91rem;
		color: var(--ink-muted);
	}

	.endpoint-notes {
		margin-top: 5px;
		font-size: 0.78rem;
		color: var(--ink-subtle);
	}
</style>
