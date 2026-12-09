<script lang="ts">
	type TopologyMode = 'local' | 'cloud';

	let mode = $state<TopologyMode>('local');
	let egressLabel = $derived(mode === 'local' ? '0 B external egress' : 'Prompts + docs leave LAN');
	let costLabel = $derived(mode === 'local' ? '$0/mo API spend' : 'Per-token cloud billing');
	let routeStatus = $derived(
		mode === 'local'
			? 'QUIC mTLS 1.3 · UDP :7777 · ASWT f16 activations stay inside your network'
			: 'WAN HTTPS egress · Raw prompts and retrieved document chunks sent off-site'
	);
</script>

<section class="schematic-card" aria-label="Home and office network topology schematic">
	<div class="schematic-toolbar">
		<div class="mode-switch" role="tablist" aria-label="Inference routing mode">
			<button
				type="button"
				role="tab"
				aria-selected={mode === 'local'}
				class="mode-btn"
				class:active-local={mode === 'local'}
				onclick={() => (mode = 'local')}
			>
				Local Swarm
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={mode === 'cloud'}
				class="mode-btn"
				class:active-cloud={mode === 'cloud'}
				onclick={() => (mode = 'cloud')}
			>
				External Cloud
			</button>
		</div>

		<div class="telemetry-strip tabular mono">
			<span class:egress-alert={mode === 'cloud'} class:egress-safe={mode === 'local'}>
				{egressLabel}
			</span>
			<span class="sep" aria-hidden="true">·</span>
			<span>{costLabel}</span>
		</div>
	</div>

	<div class="svg-frame">
		<svg
			viewBox="0 0 640 360"
			width="100%"
			role="img"
			aria-labelledby="swarm-schematic-title swarm-schematic-desc"
		>
			<title id="swarm-schematic-title">
				Local network hardware pooling schematic compared with external cloud routing
			</title>
			<desc id="swarm-schematic-desc">
				Three machines inside a home or office network boundary—a Work Laptop, an Office Mini-PC,
				and a Desktop Workstation—share a 48-layer model over encrypted QUIC links with zero
				external egress in Local Swarm mode.
			</desc>

			<rect
				x="16"
				y="18"
				width="430"
				height="324"
				rx="4"
				fill="#FBF9F5"
				stroke={mode === 'local' ? '#0F766E' : '#B9B3A8'}
				stroke-width="1.5"
			/>
			<text x="30" y="42" class="svg-zone-title">HOME / OFFICE NETWORK BOUNDARY</text>
			<text x="30" y="59" class="svg-mono-sub">192.168.1.0/24 · mTLS 1.3 PeerId</text>

			<line
				x1="446"
				y1="145"
				x2="446"
				y2="215"
				stroke={mode === 'local' ? '#0F766E' : '#D94E1F'}
				stroke-width="3"
			/>
			<rect
				x="426"
				y="168"
				width="40"
				height="24"
				rx="2"
				fill={mode === 'local' ? '#E0F0EE' : '#F6E4DD'}
				stroke={mode === 'local' ? '#0F766E' : '#D94E1F'}
				stroke-width="1.25"
			/>
			<text
				x="446"
				y="184"
				text-anchor="middle"
				class="svg-gate-label"
				fill={mode === 'local' ? '#0F766E' : '#D94E1F'}
			>
				{mode === 'local' ? 'SEALED' : 'EGRESS'}
			</text>

			<rect
				x="484"
				y="78"
				width="140"
				height="204"
				rx="4"
				fill={mode === 'cloud' ? '#F6E4DD' : '#EFECE6'}
				stroke={mode === 'cloud' ? '#D94E1F' : '#D8D4CC'}
				stroke-width="1.5"
				stroke-dasharray={mode === 'local' ? '5 4' : 'none'}
			/>
			<text x="554" y="106" text-anchor="middle" class="svg-zone-title">EXTERNAL CLOUD</text>
			<text x="554" y="126" text-anchor="middle" class="svg-node-sub">Third-party API</text>
			<rect
				x="504"
				y="150"
				width="100"
				height="58"
				rx="2"
				fill="#FBF9F5"
				stroke={mode === 'cloud' ? '#D94E1F' : '#C9C3B8'}
				stroke-width="1.2"
			/>
			<text x="554" y="175" text-anchor="middle" class="svg-node-title">Remote GPU</text>
			<text x="554" y="193" text-anchor="middle" class="svg-mono-sub">
				{mode === 'cloud' ? '$$ / 1M tokens' : 'Disconnected'}
			</text>
			<text
				x="554"
				y="238"
				text-anchor="middle"
				class="svg-mono-sub"
				fill={mode === 'cloud' ? '#D94E1F' : '#6B7178'}
			>
				{mode === 'cloud' ? 'Raw prompts logged' : 'No traffic sent'}
			</text>

			<path d="M 142 150 L 194 150" fill="none" stroke={mode === 'local' ? '#0F766E' : '#C9C3B8'} stroke-width="2" />
			<path d="M 326 150 L 352 150 L 352 246 L 326 246" fill="none" stroke={mode === 'local' ? '#0F766E' : '#C9C3B8'} stroke-width="2" />
			<path d="M 88 192 L 88 246 L 194 246" fill="none" stroke={mode === 'local' ? '#0F766E' : '#C9C3B8'} stroke-width="2" />

			{#if mode === 'local'}
				<path
					d="M 142 150 L 194 150 M 326 150 L 352 150 L 352 246 L 326 246 M 194 246 L 88 246 L 88 192"
					fill="none"
					stroke="#0F766E"
					stroke-width="2.5"
					stroke-dasharray="6 8"
					class="flow-line-local"
				/>
			{:else}
				<path
					d="M 142 126 L 368 126 L 368 180 L 504 180"
					fill="none"
					stroke="#D94E1F"
					stroke-width="2.5"
					stroke-dasharray="6 8"
					class="flow-line-cloud"
				/>
			{/if}

			<g transform="translate(30, 88)">
				<rect width="112" height="104" rx="3" fill="#EFECE6" stroke="#111315" stroke-width="1.25" />
				<text x="10" y="22" class="svg-node-title">Work Laptop</text>
				<text x="10" y="38" class="svg-node-sub">16 GB RAM · CPU</text>
				<rect x="10" y="50" width="92" height="20" rx="2" fill="#E0F0EE" stroke="#0F766E" />
				<text x="56" y="64" text-anchor="middle" class="svg-layer-tag" fill="#0F766E">Layers [0..16)</text>
				<text x="10" y="89" class="svg-mono-sub">Gateway :8787</text>
			</g>

			<g transform="translate(194, 88)">
				<rect width="132" height="104" rx="3" fill="#EFECE6" stroke="#111315" stroke-width="1.25" />
				<text x="10" y="22" class="svg-node-title">Office Mini-PC</text>
				<text x="10" y="38" class="svg-node-sub">16 GB RAM · Docs</text>
				<rect x="10" y="50" width="112" height="20" rx="2" fill="#E0F0EE" stroke="#0F766E" />
				<text x="66" y="64" text-anchor="middle" class="svg-layer-tag" fill="#0F766E">Layers [16..32)</text>
				<text x="10" y="89" class="svg-mono-sub">BM25 + RAGRoute</text>
			</g>

			<g transform="translate(194, 212)">
				<rect width="132" height="106" rx="3" fill="#EFECE6" stroke="#111315" stroke-width="1.25" />
				<text x="10" y="22" class="svg-node-title">Desktop GPU</text>
				<text x="10" y="38" class="svg-node-sub">12 GB VRAM + 32 GB</text>
				<rect x="10" y="50" width="112" height="20" rx="2" fill="#E0F0EE" stroke="#0F766E" />
				<text x="66" y="64" text-anchor="middle" class="svg-layer-tag" fill="#0F766E">Layers [32..48)</text>
				<text x="10" y="90" class="svg-mono-sub">QUIC UDP :7777</text>
			</g>

			<g transform="translate(30, 268)">
				<rect width="144" height="50" rx="2" fill="#F7F6F2" stroke="#D8D4CC" />
				<text x="10" y="20" class="svg-mono-sub">POOLED PIPELINE</text>
				<text x="10" y="38" class="svg-node-title">Qwen 2.5 14B · 48L</text>
			</g>
		</svg>
	</div>

	<div class="schematic-footer mono">
		<span>{routeStatus}</span>
	</div>
</section>

<style>
	.schematic-card {
		min-width: 0;
		max-width: 100%;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.schematic-toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 10px 14px;
		border-bottom: 1px solid var(--hairline);
		background-color: var(--bg-well);
	}

	.mode-switch {
		display: inline-flex;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-paper);
	}

	.mode-btn {
		min-height: 44px;
		padding: 8px 14px;
		border: 0;
		background: transparent;
		font-size: 0.84rem;
		font-weight: 600;
		color: var(--ink-muted);
		cursor: pointer;
		transition: background-color 120ms ease, color 120ms ease;
	}

	.mode-btn.active-local {
		background-color: var(--accent-mesh);
		color: #ffffff;
	}

	.mode-btn.active-cloud {
		background-color: var(--accent-signal);
		color: #ffffff;
	}

	.telemetry-strip {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.egress-safe {
		color: var(--accent-mesh);
		font-weight: 600;
	}

	.egress-alert {
		color: var(--accent-signal);
		font-weight: 600;
	}

	.sep {
		color: var(--ink-subtle);
	}

	.svg-frame {
		padding: 12px;
		background-color: var(--bg-paper);
	}

	.svg-frame svg {
		display: block;
		height: auto;
	}

	.svg-zone-title {
		font-family: var(--font-display);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.05em;
		fill: #111315;
	}

	.svg-node-title {
		font-family: var(--font-display);
		font-size: 12.5px;
		font-weight: 600;
		fill: #111315;
	}

	.svg-node-sub {
		font-family: var(--font-sans);
		font-size: 11px;
		fill: #4a4f55;
	}

	.svg-mono-sub {
		font-family: var(--font-mono);
		font-size: 10px;
		fill: #4a4f55;
	}

	.svg-layer-tag {
		font-family: var(--font-mono);
		font-size: 10.5px;
		font-weight: 600;
	}

	.svg-gate-label {
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 700;
	}

	.flow-line-local,
	.flow-line-cloud {
		animation: dash-flow 1.4s linear infinite;
	}

	@keyframes dash-flow {
		to {
			stroke-dashoffset: -28;
		}
	}

	.schematic-footer {
		padding: 9px 14px;
		border-top: 1px solid var(--hairline);
		background-color: var(--bg-well);
		font-size: 0.76rem;
		color: var(--ink-muted);
		overflow-wrap: anywhere;
	}

	@media (max-width: 640px) {
		.mode-switch {
			display: flex;
			width: 100%;
		}

		.mode-btn {
			flex: 1 1 50%;
		}

		.telemetry-strip {
			width: 100%;
			flex-wrap: wrap;
			font-size: 0.75rem;
		}

		.svg-frame {
			padding: 8px;
		}
	}
</style>
