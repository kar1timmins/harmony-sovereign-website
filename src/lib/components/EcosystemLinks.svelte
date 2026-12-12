<script lang="ts">
	import { ECOSYSTEM_ITEMS } from '$lib/data/siteConfig';

	let copiedId = $state<string | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copyCmd(id: string, cmd: string) {
		try {
			await navigator.clipboard.writeText(cmd);
			copiedId = id;
			if (timer) clearTimeout(timer);
			timer = setTimeout(() => {
				copiedId = null;
			}, 1600);
		} catch {
			copiedId = null;
		}
	}
</script>

<section id="ecosystem" class="section-block" aria-labelledby="ecosystem-heading">
	<div class="container">
		<div class="section-header">
			<h2 id="ecosystem-heading">Ecosystem packages, SDKs &amp; community</h2>
			<p class="section-lead">
				Connect existing editor agents, TypeScript or Python services, and cluster nodes with
				Apache-2.0 client libraries and MCP tooling (core runtime dual-licensed under AGPL-3.0-only / COMMERCIAL.md).
			</p>
		</div>

		<div class="ledger-table">
			{#each ECOSYSTEM_ITEMS as item (item.id)}
				<div class="ledger-row">
					<div class="ledger-identity">
						<h3>{item.name}</h3>
						<span class="mono pkg-slug">{item.packageOrHandle}</span>
					</div>

					<p class="ledger-summary">{item.summary}</p>

					<div class="ledger-actions">
						{#if item.command}
							<div class="cmd-pill">
								<code class="mono">{item.command}</code>
								<button
									type="button"
									class="mini-copy mono"
									onclick={() => copyCmd(item.id, item.command ?? '')}
									aria-label="Copy {item.name} command"
								>
									{copiedId === item.id ? 'Copied' : 'Copy'}
								</button>
							</div>
						{/if}

						<a
							href={item.href}
							target={item.external ? '_blank' : undefined}
							rel={item.external ? 'noopener noreferrer' : undefined}
							class="btn-secondary row-link"
						>
							{item.ctaLabel}{#if item.external}<span aria-hidden="true">↗</span>{/if}
						</a>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.section-block {
		padding-block: 68px;
		border-bottom: 1px solid var(--hairline);
	}

	.section-header {
		max-width: 66ch;
		margin-bottom: 28px;
	}

	.section-header h2 {
		font-size: clamp(1.6rem, 2.7vw, 2.2rem);
		margin-bottom: 10px;
	}

	.section-lead {
		color: var(--ink-muted);
		font-size: 1.02rem;
	}

	.ledger-table {
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.ledger-row {
		display: grid;
		grid-template-columns: 230px minmax(0, 1fr) auto;
		gap: 20px;
		align-items: center;
		padding: 18px 20px;
		border-bottom: 1px solid var(--hairline);
		min-width: 0;
	}

	.ledger-row:last-child {
		border-bottom: 0;
	}

	.ledger-identity,
	.ledger-summary,
	.ledger-actions {
		min-width: 0;
	}

	.ledger-identity h3 {
		font-size: 1.02rem;
		margin-bottom: 3px;
	}

	.pkg-slug {
		font-size: 0.78rem;
		color: var(--accent-mesh);
	}

	.ledger-summary {
		font-size: 0.94rem;
		color: var(--ink-muted);
	}

	.ledger-actions {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-wrap: wrap;
		justify-content: flex-end;
		max-width: 100%;
	}

	.cmd-pill {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		max-width: 100%;
		min-width: 0;
		padding: 5px 8px 5px 11px;
		background-color: var(--bg-well);
		border: 1px solid var(--hairline);
		font-size: 0.78rem;
	}

	.cmd-pill code {
		overflow-x: auto;
		white-space: nowrap;
		min-width: 0;
	}

	.mini-copy {
		min-height: 32px;
		padding: 4px 10px;
		font-size: 0.72rem;
		background-color: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		cursor: pointer;
		flex-shrink: 0;
	}

	.mini-copy:hover {
		background-color: var(--ink-primary);
		color: var(--bg-paper);
		border-color: var(--ink-primary);
	}

	.row-link {
		min-height: 44px;
		padding: 8px 14px;
		font-size: 0.86rem;
		white-space: nowrap;
	}

	@media (max-width: 960px) {
		.ledger-row {
			grid-template-columns: 1fr;
			gap: 12px;
			padding: 16px;
		}

		.ledger-actions {
			justify-content: flex-start;
		}
	}

	@media (max-width: 640px) {
		.section-block {
			padding-block: 48px;
		}

		.cmd-pill {
			width: 100%;
			justify-content: space-between;
		}

		.mini-copy {
			min-height: 40px;
		}

		.row-link {
			width: 100%;
		}
	}
</style>
