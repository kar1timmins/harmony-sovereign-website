<script lang="ts">
	import { SITE_CONFIG } from '$lib/data/siteConfig';

	interface EditionRow {
		capability: string;
		openSource: string;
		enterprise: string;
	}

	const rows: EditionRow[] = [
		{
			capability: 'Core inference & federated RAG engine',
			openSource: 'AGPL-3.0 (free for internal home, lab & company clusters)',
			enterprise: 'Commercial AGPL-3.0 exemption for hosted SaaS & OEM appliances'
		},
		{
			capability: 'SDKs, MCP server & wire protocol',
			openSource: 'Apache-2.0 (@ai-swarm/sdk, ai-swarm, @ai-swarm/mcp-server, protocol)',
			enterprise: 'Apache-2.0 + Corporate CLA countersignature & legal indemnification'
		},
		{
			capability: 'Identity & access control',
			openSource: 'mTLS 1.3 PeerId pinning, --cluster-secret, --allowed-peers-file, API keys',
			enterprise: 'SSO / OIDC / SAML (Entra ID, Okta), tenant RBAC & knowledge ACLs'
		},
		{
			capability: 'Hardware security & compliance',
			openSource: 'Self-signed Ed25519/TLS leaf certs per node',
			enterprise: 'PKCS#11 / HSM identity keys, auto rotation & FIPS-aligned crypto builds'
		},
		{
			capability: 'Accounting & cluster federation',
			openSource: 'Ed25519 WorkReceipts, Prometheus /metrics, single-cluster LAN/K8s',
			enterprise: 'Snowflake/BigQuery/Datadog FinOps export & Multi-Cluster K8s Federation'
		},
		{
			capability: 'Delivery & support SLAs',
			openSource: 'GitHub source, Cargo/Docker builds & Discord community',
			enterprise: 'Signed air-gapped CycloneDX SBOM bundles · Business (8×5) & P1 < 1h 24×7'
		}
	];
</script>

<section id="editions" class="section-block" aria-labelledby="editions-heading">
	<div class="container">
		<div class="section-header-row">
			<div class="section-header">
				<h2 id="editions-heading">Open Source Self-Hosted vs. Commercial Pro</h2>
				<p class="section-lead">
					Permissive Apache-2.0 client SDKs and MCP integrations with zero copyleft friction,
					paired with AGPL-3.0 core nodes and optional commercial licensing.
				</p>
			</div>

			<div class="header-cta">
				<a href="mailto:{SITE_CONFIG.licensingEmail}" class="btn-primary">
					Contact Enterprise Licensing
				</a>
			</div>
		</div>

		<div class="spec-table-wrap">
			<table class="editions-table">
				<thead>
					<tr>
						<th scope="col">Capability</th>
						<th scope="col">Open Source (Self-Hosted)</th>
						<th scope="col">Commercial / Enterprise</th>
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
			content: 'Open Source: ';
			font-weight: 600;
			color: var(--ink-primary);
		}

		.editions-table tbody td:last-of-type::before {
			content: 'Commercial / Enterprise: ';
			font-weight: 600;
			color: var(--accent-mesh);
		}
	}
</style>
