<script lang="ts">
	import { onMount } from 'svelte';
	import {
		HARMONY_RELEASE_VERSION,
		HARMONY_RELEASES_LATEST_URL,
		HARMONY_SHA256SUMS_URL,
		PLATFORM_DOWNLOADS,
		detectVisitorPlatformContext,
		getPlatformDownload,
		type PlatformId
	} from '$lib/downloads';

	interface Props {
		embedded?: boolean;
	}

	let { embedded = false }: Props = $props();

	let platformId = $state<PlatformId>('windows-x64');
	let detectedId = $state<PlatformId | null>(null);
	let mobileVisitor = $state(false);
	let userOverrodePlatform = $state(false);
	let showAllPlatforms = $state(false);
	let copiedCmd = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	let selected = $derived(getPlatformDownload(platformId));
	let selectedBadgeText = $derived(
		detectedId
			? `${userOverrodePlatform ? 'Selected' : 'Auto-detected'}: ${selected.shortLabel}`
			: null
	);
	let supportsCudaToggle = $derived(
		selected.osFamily === 'windows' ||
			selected.id === 'linux-x64' ||
			selected.id === 'linux-x64-cuda'
	);

	onMount(async () => {
		const detected = await detectVisitorPlatformContext();
		detectedId = detected.platformId;
		platformId = detected.platformId;
		mobileVisitor = detected.isMobile;
		showAllPlatforms = detected.isMobile;
		userOverrodePlatform = false;
	});

	function setPlatform(nextId: PlatformId) {
		platformId = nextId;
		userOverrodePlatform = detectedId !== null && nextId !== detectedId;
	}

	function toggleCudaVariant() {
		if (selected.id === 'windows-x64') {
			setPlatform('windows-x64-cuda');
		} else if (selected.id === 'windows-x64-cuda') {
			setPlatform('windows-x64');
		} else if (selected.id === 'linux-x64') {
			setPlatform('linux-x64-cuda');
		} else if (selected.id === 'linux-x64-cuda') {
			setPlatform('linux-x64');
		}
	}

	async function copyInstallCommand() {
		try {
			await navigator.clipboard.writeText(selected.installCommand);
			copiedCmd = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copiedCmd = false;
			}, 1800);
		} catch {
			copiedCmd = false;
		}
	}
</script>

<section
	id={embedded ? undefined : 'download-harmony'}
	class:download-section={!embedded}
	class:embedded-download={embedded}
	aria-labelledby={embedded ? undefined : 'download-heading'}
>
	<div class:container={!embedded}>
		<div class="download-card">
			<div class="download-top">
				<div class="download-copy">
					<div class="download-meta mono">
						<span class="release-pill">STANDALONE BINARIES · {HARMONY_RELEASE_VERSION}</span>
						{#if selectedBadgeText}
							<span class="detected-pill">
								{selectedBadgeText}
							</span>
						{/if}
					</div>
					<h2 id={embedded ? undefined : 'download-heading'}>
						Download &amp; launch in zero flags
					</h2>
					<p class="download-lead">
						Prebuilt pure-Rust binaries from GitHub Releases—no Rust toolchain required on
						Windows x64, Apple Silicon, or Linux.
					</p>
					{#if mobileVisitor}
						<p class="mobile-helper-note">
							Viewing on mobile — choose the OS of the computer or server you're installing
							Harmony on
						</p>
					{/if}
				</div>

				<div class="download-actions">
					{#if selected.isPrebuilt}
						<a
							href={selected.downloadUrl}
							class="btn-primary primary-download-btn"
							rel="noopener noreferrer"
						>
							Download Harmony for {selected.shortLabel} ({HARMONY_RELEASE_VERSION})
						</a>
					{:else}
						<a
							href={selected.fallbackUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="btn-primary primary-download-btn"
						>
							View Releases &amp; Source Build ({HARMONY_RELEASE_VERSION})
						</a>
					{/if}

					{#if supportsCudaToggle}
						<button
							type="button"
							class="btn-secondary cuda-toggle-btn mono"
							aria-pressed={selected.isCudaVariant}
							onclick={toggleCudaVariant}
						>
							{selected.isCudaVariant ? '✓ NVIDIA CUDA 12.4' : 'Switch to NVIDIA CUDA'}
						</button>
					{/if}

					<button
						type="button"
						class="btn-secondary platforms-toggle-btn"
						aria-expanded={showAllPlatforms}
						aria-controls="all-platforms-drawer"
						onclick={() => (showAllPlatforms = !showAllPlatforms)}
					>
						{showAllPlatforms ? 'Hide Platforms ▲' : 'All Platforms & Checksums ▾'}
					</button>
				</div>
			</div>

			{#if showAllPlatforms}
				<div id="all-platforms-drawer" class="platforms-drawer">
					<div class="platform-grid" role="group" aria-label="Select target operating system">
						{#each PLATFORM_DOWNLOADS as item}
							<div class="platform-item" class:active={item.id === platformId}>
								<button
									type="button"
									class="platform-select-btn"
									onclick={() => setPlatform(item.id)}
								>
									<span class="plat-name">{item.label}</span>
									<span class="plat-arch mono">{item.archLabel}</span>
								</button>
								<a
									href={item.downloadUrl}
									target={item.isPrebuilt ? undefined : '_blank'}
									rel="noopener noreferrer"
									class="plat-dl-link mono"
									aria-label={item.isPrebuilt
										? `Direct download ${item.filename}`
										: `Open GitHub Releases for ${item.label}`}
								>
									{item.isPrebuilt ? 'Download ↓' : 'Releases ↗'}
								</a>
							</div>
						{/each}
					</div>

					<div class="checksum-bar mono">
						<span>Verify SHA-256 or browse release artifacts:</span>
						<div class="checksum-links">
							<a href={HARMONY_SHA256SUMS_URL} rel="noopener noreferrer">SHA256SUMS.txt ↓</a>
							<a href={HARMONY_RELEASES_LATEST_URL} target="_blank" rel="noopener noreferrer">
								GitHub Releases ({HARMONY_RELEASE_VERSION}) ↗
							</a>
						</div>
					</div>
				</div>
			{/if}

			<div class="installer-strip">
				<div class="installer-header mono">
					<span>
						One-line install · {selected.shellLabel}
						{#if selected.filename}
							· <strong>{selected.filename}</strong>
						{/if}
					</span>
					<button
						type="button"
						class="copy-install-btn mono"
						onclick={copyInstallCommand}
						aria-label="Copy one-line install command for {selected.label}"
					>
						{copiedCmd ? 'Copied ✓' : 'Copy Command'}
					</button>
				</div>
				<pre class="installer-code mono"><code>{selected.installCommand}</code></pre>
				<div class="installer-footer">
					<span class="installer-note">{selected.note}</span>
					<a href={HARMONY_SHA256SUMS_URL} class="footer-checksum mono" rel="noopener noreferrer">
						SHA256SUMS.txt
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.download-section {
		padding-block: 40px 24px;
	}

	.embedded-download {
		margin-bottom: 24px;
	}

	.download-card {
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
		padding: 24px;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.download-top {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 20px;
	}

	.download-copy {
		max-width: 60ch;
	}

	.download-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		margin-bottom: 10px;
		font-size: 0.74rem;
	}

	.release-pill {
		padding: 3px 8px;
		background-color: var(--ink-primary);
		color: var(--bg-paper);
		font-weight: 600;
	}

	.detected-pill {
		padding: 3px 8px;
		background-color: var(--accent-mesh-soft);
		color: var(--accent-mesh);
		border: 1px solid var(--accent-mesh);
		font-weight: 600;
	}

	.download-copy h2 {
		font-size: clamp(1.35rem, 2.2vw, 1.75rem);
		margin-bottom: 6px;
	}

	.download-lead {
		color: var(--ink-muted);
		font-size: 0.96rem;
	}

	.mobile-helper-note {
		margin-top: 8px;
		font-size: 0.82rem;
		color: var(--ink-subtle);
	}

	.download-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
	}

	.primary-download-btn {
		background-color: var(--accent-signal);
		border-color: var(--accent-signal);
		color: #ffffff;
	}

	.primary-download-btn:hover {
		background-color: var(--accent-signal-hover);
		border-color: var(--accent-signal-hover);
	}

	.cuda-toggle-btn {
		font-size: 0.8rem;
	}

	.cuda-toggle-btn[aria-pressed='true'] {
		background-color: var(--accent-mesh-soft);
		border-color: var(--accent-mesh);
		color: var(--accent-mesh);
	}

	.platforms-drawer {
		border-top: 1px solid var(--hairline);
		padding-top: 16px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.platform-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
		gap: 10px;
	}

	.platform-item {
		display: flex;
		align-items: stretch;
		border: 1px solid var(--hairline);
		background-color: var(--bg-paper);
	}

	.platform-item.active {
		border-color: var(--ink-primary);
		background-color: var(--bg-well);
	}

	.platform-select-btn {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 44px;
		padding: 8px 12px;
		border: 0;
		background: transparent;
		text-align: left;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 2px;
	}

	.plat-name {
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	.plat-arch {
		font-size: 0.71rem;
		color: var(--ink-subtle);
	}

	.plat-dl-link {
		display: inline-flex;
		align-items: center;
		padding: 0 11px;
		border-left: 1px solid var(--hairline);
		font-size: 0.74rem;
		font-weight: 600;
		color: var(--accent-mesh);
		white-space: nowrap;
	}

	.plat-dl-link:hover {
		background-color: var(--accent-mesh);
		color: #ffffff;
	}

	.checksum-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		font-size: 0.76rem;
		color: var(--ink-muted);
	}

	.checksum-links {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}

	.checksum-links a {
		color: var(--ink-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.installer-strip {
		border: 1px solid var(--hairline);
		background-color: var(--bg-well);
	}

	.installer-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 8px 12px;
		border-bottom: 1px solid var(--hairline);
		font-size: 0.76rem;
		color: var(--ink-muted);
	}

	.copy-install-btn {
		min-height: 36px;
		padding: 5px 12px;
		border: 1px solid var(--hairline-strong);
		background-color: var(--bg-surface);
		color: var(--ink-primary);
		font-size: 0.75rem;
		font-weight: 600;
		cursor: pointer;
	}

	.copy-install-btn:hover {
		background-color: var(--ink-primary);
		border-color: var(--ink-primary);
		color: var(--bg-paper);
	}

	.installer-code {
		margin: 0;
		padding: 12px 14px;
		background-color: #111315;
		color: #f7f6f2;
		font-size: 0.8rem;
		line-height: 1.5;
		overflow-x: auto;
		white-space: pre;
	}

	.installer-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 8px 12px;
		font-size: 0.8rem;
		color: var(--ink-muted);
	}

	.footer-checksum {
		font-size: 0.74rem;
		color: var(--ink-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	@media (max-width: 640px) {
		.download-card {
			padding: 16px;
		}

		.download-actions {
			width: 100%;
		}

		.primary-download-btn,
		.cuda-toggle-btn,
		.platforms-toggle-btn {
			width: 100%;
		}

		.copy-install-btn {
			min-height: 44px;
		}
	}
</style>
