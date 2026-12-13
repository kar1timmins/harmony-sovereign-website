<script lang="ts">
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	interface EditionRow {
		capability: string;
		openSource: string;
		enterprise: string;
	}

	let showLicensingEmail = false;

	const rows: EditionRow[] = [
		{
			capability: 'License & scope',
			openSource:
				'AGPL-3.0-only — free forever for personal home labs, individual developers, research, and open-source projects',
			enterprise:
				'Commercial License (COMMERCIAL.md) — required for commercial, office, or corporate production deployments without AGPL-3.0 network-copyleft obligations'
		},
		{
			capability: 'Runtime, SDKs, MCP & wire protocol',
			openSource:
				'Core harmony runtime under AGPL-3.0-only (LICENSE-AGPL); wire protocol (protocol), harmony-node, TypeScript/Python SDKs & MCP server under Apache-2.0',
			enterprise:
				'Commercial exemption across core harmony runtime (Apache-2.0 SDKs/MCP/protocol already allow proprietary embedding) plus Corporate CLA (CLA.md) & legal indemnification'
		},
		{
			capability: 'Identity & access control',
			openSource: 'mTLS 1.3 PeerId pinning, --cluster-secret, --allowed-peers-file, API keys',
			enterprise: 'SSO / OIDC / SAML (Entra ID, Okta), tenant RBAC & knowledge ACLs'
		},
		{
			capability: 'Hardware security & governance',
			openSource: 'Self-signed Ed25519/TLS leaf certs per node',
			enterprise: 'PKCS#11 / HSM identity keys, automated cert rotation & FIPS-aligned crypto builds'
		},
		{
			capability: 'Accounting & cluster federation',
			openSource: 'Ed25519 WorkReceipts, Prometheus /metrics, single-cluster LAN/K8s',
			enterprise: 'Snowflake/BigQuery/Datadog FinOps export & Multi-Cluster K8s Federation'
		},
		{
			capability: 'Delivery & support SLAs',
			openSource: 'GitHub source, Cargo/Docker builds & Discord community',
			enterprise: 'Signed air-gapped CycloneDX SBOM bundles · Business (8×5) & P1 < 1h 24×7 SLAs'
		}
	];
</script>

<section id="editions" class="section-block" aria-labelledby="editions-heading">
	<div class="container">
		<div class="section-header-row">
			<div class="section-header">
				<h2 id="editions-heading">Home &amp; Open Source (AGPL-3.0) vs. Office &amp; Enterprise</h2>
				<p class="section-lead">
					Free forever at home under <a href={SITE_CONFIG.licenseAgplUrl} target="_blank" rel="noopener noreferrer" class="inline-link mono">AGPL-3.0-only</a>,
					or licensed under <a href={SITE_CONFIG.commercialUrl} target="_blank" rel="noopener noreferrer" class="inline-link mono">COMMERCIAL.md</a>
					for office, corporate, and proprietary production use without network-copyleft source disclosure.
				</p>
			</div>

			<div class="header-cta">
				<a href={SITE_CONFIG.commercialUrl} target="_blank" rel="noopener noreferrer" class="btn-secondary">
					Read COMMERCIAL.md ↗
				</a>
				<button type="button" class="btn-primary" on:click={() => (showLicensingEmail = true)}>
					{showLicensingEmail ? SITE_CONFIG.licensingEmail : 'Contact Commercial Licensing'}
				</button>
			</div>
		</div>

		<div class="spec-table-wrap">
			<table class="editions-table">
				<thead>
					<tr>
						<th scope="col">Capability</th>
						<th scope="col">Home &amp; Open Source (AGPL-3.0 — Free)</th>
						<th scope="col">Office &amp; Enterprise (COMMERCIAL.md)</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as row}
						<tr>
							<th scope="row">{row.capability}</th>
							<td>{row.openSource}</td>
							<td>{row.enterprise}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<p class="licensing-footnote">
			<strong>Note on model weights &amp; contributors:</strong> Open-weight models loaded by users
			(such as <span class="mono">Qwen 2.5</span> or <span class="mono">Llama 3.3</span>) retain
			their respective upstream model licenses. The core <span class="mono">harmony</span> runtime
			is dual-licensed under
			<a href={SITE_CONFIG.licenseAgplUrl} target="_blank" rel="noopener noreferrer" class="inline-link mono">LICENSE-AGPL</a>
			(<span class="mono">AGPL-3.0-only</span>) and
			<a href={SITE_CONFIG.commercialUrl} target="_blank" rel="noopener noreferrer" class="inline-link mono">COMMERCIAL.md</a>,
			while <span class="mono">protocol</span>, <span class="mono">harmony-node</span>, and the
			TypeScript/Python SDKs &amp; MCP server are permissively licensed under
			<span class="mono">Apache-2.0</span>. Upstream contributions are governed by
			<a href={SITE_CONFIG.claUrl} target="_blank" rel="noopener noreferrer" class="inline-link mono">CLA.md</a>.
		</p>
	</div>
</section>

<style>
	.section-block {
		padding-block: 68px;
	}

	.section-header-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 28px;
	}

	.section-header {
		max-width: 64ch;
	}

	.section-header h2 {
		font-size: clamp(1.6rem, 2.7vw, 2.2rem);
		margin-bottom: 10px;
	}

	.section-lead {
		color: var(--ink-muted);
		font-size: 1.02rem;
	}

	.header-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.inline-link {
		color: var(--accent-mesh);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.licensing-footnote {
		margin-top: 16px;
		font-size: 0.88rem;
		color: var(--ink-muted);
		max-width: 78ch;
	}

	.spec-table-wrap {
		overflow-x: auto;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
	}

	.editions-table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.93rem;
	}

	.editions-table th,
	.editions-table td {
		padding: 15px 18px;
		border-bottom: 1px solid var(--hairline);
		vertical-align: top;
	}

	.editions-table thead th {
		background-color: var(--bg-well);
		font-family: var(--font-display);
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--ink-primary);
		border-bottom: 1px solid var(--hairline-strong);
	}

	.editions-table tbody th {
		font-weight: 600;
		color: var(--ink-primary);
		width: 24%;
	}

	.editions-table tbody td {
		color: var(--ink-muted);
		width: 38%;
	}

	.editions-table tbody tr:last-child th,
	.editions-table tbody tr:last-child td {
		border-bottom: 0;
	}

	@media (max-width: 680px) {
		.section-block {
			padding-block: 48px;
		}

		.editions-table thead {
			display: none;
		}

		.editions-table,
		.editions-table tbody,
		.editions-table tr,
		.editions-table th,
		.editions-table td {
			display: block;
			width: 100%;
		}

		.editions-table tr {
			border-bottom: 1px solid var(--hairline-strong);
			padding: 12px 14px;
		}

		.editions-table tr:last-child {
			border-bottom: 0;
		}

		.editions-table tbody th,
		.editions-table tbody td {
			width: 100%;
			padding: 6px 0;
			border-bottom: 0;
		}

		.editions-table tbody td:first-of-type::before {
			content: 'Home & Open Source (AGPL-3.0): ';
			font-weight: 600;
			color: var(--ink-primary);
		}

		.editions-table tbody td:last-of-type::before {
			content: 'Office & Enterprise (Commercial): ';
			font-weight: 600;
			color: var(--accent-mesh);
		}
	}
</style>
