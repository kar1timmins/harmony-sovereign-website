<script lang="ts">
	import { SITE_CONFIG } from '$lib/data/siteConfig';
</script>

<footer class="site-footer">
	<div class="container footer-grid">
		<div class="footer-brand-col">
			<div class="footer-brand">
				<svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
					<rect width="32" height="32" rx="4" fill="#111315" />
					<rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#0F766E" stroke-width="2" />
					<rect x="18" y="5" width="9" height="9" rx="1.5" stroke="#F7F6F2" stroke-width="2" />
					<rect x="11.5" y="18" width="9" height="9" rx="1.5" stroke="#D94E1F" stroke-width="2" />
				</svg>
				<span>{SITE_CONFIG.name}</span>
			</div>
			<p class="footer-summary">
				Peer-to-peer distributed transformer inference and federated local RAG across everyday
				home and office hardware.
			</p>
			<p class="footer-legal mono">
				Runtime &amp; SDKs: <a href={SITE_CONFIG.licenseAgplUrl} target="_blank" rel="noopener noreferrer">AGPL-3.0-only</a> (Home Free) ·
				<a href={SITE_CONFIG.commercialUrl} target="_blank" rel="noopener noreferrer">COMMERCIAL.md</a> (Office/Enterprise) ·
				<a href={SITE_CONFIG.claUrl} target="_blank" rel="noopener noreferrer">CLA.md</a>
			</p>
		</div>

		<div class="footer-col">
			<h3 class="footer-heading">Documentation</h3>
			<ul>
				<li><a href="/docs/quickstart">Quickstart &amp; CLI Wizard</a></li>
				<li><a href="/docs/docker">Docker &amp; Compose</a></li>
				<li><a href="/docs/kubernetes">Kubernetes</a></li>
				<li><a href="/docs/hardware-sizing">Hardware Sizing</a></li>
				<li><a href="/docs/quic-security">QUIC &amp; mTLS Security</a></li>
				<li><a href="/docs/mcp-integration">MCP Integration</a></li>
				<li><a href="/docs/api-reference">HTTP API Reference</a></li>
			</ul>
		</div>

		<div class="footer-col">
			<h3 class="footer-heading">Packages &amp; Community</h3>
			<ul>
				<li>
					<a href={SITE_CONFIG.pythonUrl} target="_blank" rel="noopener noreferrer">
						PyPI: ai-swarm-sovereign ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.npmMcpUrl} target="_blank" rel="noopener noreferrer">
						MCP: @ai-swarm/mcp-server ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.npmSdkUrl} target="_blank" rel="noopener noreferrer">
						SDK: @ai-swarm/sdk ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
				</li>
				<li>
					<a href={SITE_CONFIG.discordUrl} target="_blank" rel="noopener noreferrer">Discord ↗</a>
				</li>
			</ul>
		</div>

		<div class="footer-col">
			<h3 class="footer-heading">Licensing &amp; Security</h3>
			<ul>
				<li><a href="/#editions">Home (AGPL-3.0) vs. Pro</a></li>
				<li>
					<a href={SITE_CONFIG.licenseAgplUrl} target="_blank" rel="noopener noreferrer">
						LICENSE-AGPL (AGPL-3.0-only) ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.commercialUrl} target="_blank" rel="noopener noreferrer">
						COMMERCIAL.md ↗
					</a>
				</li>
				<li>
					<a href={SITE_CONFIG.claUrl} target="_blank" rel="noopener noreferrer">
						CLA.md ↗
					</a>
				</li>
				<li>
					<a href="mailto:{SITE_CONFIG.licensingEmail}">{SITE_CONFIG.licensingEmail}</a>
				</li>
				<li>
					<a href="mailto:{SITE_CONFIG.securityEmail}">{SITE_CONFIG.securityEmail}</a>
				</li>
			</ul>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 1px solid var(--hairline);
		background-color: var(--bg-well);
		padding-block: 56px 48px;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 1.5fr 1fr 1fr 1fr;
		gap: 32px;
	}

	.footer-brand {
		display: flex;
		align-items: center;
		gap: 10px;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.05rem;
		margin-bottom: 12px;
	}

	.footer-summary {
		font-size: 0.92rem;
		color: var(--ink-muted);
		max-width: 34ch;
		margin-bottom: 14px;
	}

	.footer-legal {
		font-size: 0.76rem;
		color: var(--ink-subtle);
	}

	.footer-legal a {
		color: var(--ink-primary);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.footer-heading {
		font-size: 0.875rem;
		font-weight: 600;
		margin-bottom: 12px;
		color: var(--ink-primary);
	}

	ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	li a {
		font-size: 0.9rem;
		color: var(--ink-muted);
		transition: color 120ms ease;
	}

	li a:hover {
		color: var(--ink-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	@media (max-width: 900px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media (max-width: 560px) {
		.footer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
