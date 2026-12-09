<script lang="ts">
	interface Props {
		code: string;
		label?: string;
		compact?: boolean;
	}

	let { code, label = 'Command', compact = false }: Props = $props();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copyText() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			if (timer) clearTimeout(timer);
			timer = setTimeout(() => {
				copied = false;
			}, 1800);
		} catch {
			copied = false;
		}
	}
</script>

<div class="code-box" class:compact>
	<div class="code-header">
		<span class="code-label mono">{label}</span>
		<button
			type="button"
			class="copy-btn mono"
			onclick={copyText}
			aria-label="Copy {label} to clipboard"
		>
			{copied ? 'Copied' : 'Copy'}
		</button>
	</div>
	<pre class="code-pre"><code>{code}</code></pre>
</div>

<style>
	.code-box {
		border: 1px solid var(--hairline);
		background-color: var(--bg-surface);
	}

	.code-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 12px;
		border-bottom: 1px solid var(--hairline);
		background-color: var(--bg-well);
	}

	.code-label {
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--ink-muted);
	}

	.copy-btn {
		padding: 3px 10px;
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--ink-primary);
		background-color: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		cursor: pointer;
		transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
	}

	.copy-btn:hover {
		border-color: var(--ink-primary);
		background-color: var(--ink-primary);
		color: var(--bg-paper);
	}

	.code-pre {
		margin: 0;
		padding: 14px 16px;
		overflow-x: auto;
		font-size: 0.84rem;
		line-height: 1.5;
		color: var(--ink-primary);
		white-space: pre;
	}

	.compact .code-pre {
		padding: 11px 14px;
		font-size: 0.8125rem;
	}
</style>
