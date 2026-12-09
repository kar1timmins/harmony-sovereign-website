<script lang="ts">
	interface Props {
		columns: string[];
		rows: string[][];
		monoFirstCol?: boolean;
	}

	let { columns, rows, monoFirstCol = true }: Props = $props();
</script>

<div class="spec-wrap">
	<table class="spec-table">
		<thead>
			<tr>
				{#each columns as col}
					<th scope="col">{col}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as row}
				<tr>
					{#each row as cell, idx}
						<td class:mono={monoFirstCol && idx === 0} class:key-cell={idx === 0}>{cell}</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.spec-wrap {
		min-width: 0;
		max-width: 100%;
		overflow-x: auto;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.spec-table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.89rem;
	}

	.spec-table th,
	.spec-table td {
		padding: 11px 14px;
		border-bottom: 1px solid var(--hairline);
		vertical-align: top;
	}

	.spec-table thead th {
		background-color: var(--bg-well);
		font-family: var(--font-display);
		font-size: 0.86rem;
		font-weight: 600;
		border-bottom: 1px solid var(--hairline-strong);
	}

	.spec-table tbody tr:last-child td {
		border-bottom: 0;
	}

	.key-cell {
		font-weight: 600;
		color: var(--ink-primary);
		white-space: nowrap;
	}

	td:not(.key-cell) {
		color: var(--ink-muted);
	}
</style>
