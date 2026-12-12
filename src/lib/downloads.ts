declare const process: { env: Record<string, string | undefined> };

const rawReleaseVersion =
	(typeof import.meta.env !== 'undefined'
		? import.meta.env.VITE_HARMONY_RELEASE_VERSION
		: undefined) ||
	process.env.HARMONY_RELEASE_VERSION ||
	'v0.1.0';

export const HARMONY_RELEASE_VERSION: string = rawReleaseVersion.trim() || 'v0.1.0';
export const HARMONY_REPO_BASE = 'https://github.com/harmony-sovereign/harmony';
export const HARMONY_RELEASES_LATEST_URL = `${HARMONY_REPO_BASE}/releases/latest`;
export const HARMONY_RELEASE_TAG_URL = `${HARMONY_REPO_BASE}/releases/tag/${HARMONY_RELEASE_VERSION}`;
export const HARMONY_DOWNLOAD_BASE_URL = `${HARMONY_REPO_BASE}/releases/download/${HARMONY_RELEASE_VERSION}`;
export const HARMONY_SHA256SUMS_URL = `${HARMONY_DOWNLOAD_BASE_URL}/SHA256SUMS.txt`;

export type PlatformId =
	| 'windows-x64'
	| 'windows-x64-cuda'
	| 'macos-arm64'
	| 'macos-intel'
	| 'linux-x64'
	| 'linux-x64-cuda'
	| 'linux-arm64';

export type OsFamily = 'windows' | 'macos' | 'linux';

export interface PlatformDownload {
	id: PlatformId;
	osFamily: OsFamily;
	label: string;
	shortLabel: string;
	archLabel: string;
	targetTriple: string;
	filename: string | null;
	downloadUrl: string;
	fallbackUrl: string;
	isPrebuilt: boolean;
	isCudaVariant: boolean;
	shellLabel: 'PowerShell' | 'macOS / Linux Terminal';
	installCommand: string;
	runCommand: string;
	note: string;
}

function releaseAssetUrl(filename: string): string {
	return `${HARMONY_DOWNLOAD_BASE_URL}/${filename}`;
}

function windowsVerifiedInstallCommand(filename: string): string {
	const escapedFilename = filename.replace(/\./g, '\\.');
	return `& { $ErrorActionPreference = 'Stop'; irm ${releaseAssetUrl(filename)} -OutFile ${filename}; irm ${HARMONY_SHA256SUMS_URL} -OutFile SHA256SUMS.txt; $exp = (Select-String '  ${escapedFilename}$' SHA256SUMS.txt).Line.Split(' ')[0]; if (-not $exp -or (Get-FileHash ${filename} -Algorithm SHA256).Hash.ToLower() -ne $exp.ToLower()) { throw 'SHA-256 mismatch!' }; Move-Item -Force ${filename} harmony.exe; .\\harmony.exe }`;
}

function macosVerifiedInstallCommand(filename: string): string {
	return `curl -fsSLO ${releaseAssetUrl(filename)} && curl -fsSLO ${HARMONY_SHA256SUMS_URL} && grep '  ${filename}$' SHA256SUMS.txt | shasum -a 256 -c - && chmod +x ${filename} && mv ${filename} harmony && ./harmony`;
}

function linuxVerifiedInstallCommand(filename: string): string {
	return `curl -fsSLO ${releaseAssetUrl(filename)} && curl -fsSLO ${HARMONY_SHA256SUMS_URL} && grep '  ${filename}$' SHA256SUMS.txt | sha256sum -c - && chmod +x ${filename} && mv ${filename} harmony && ./harmony`;
}

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
	{
		id: 'windows-x64',
		osFamily: 'windows',
		label: 'Windows x64',
		shortLabel: 'Windows x64',
		archLabel: 'x86_64 · CPU (Out-of-the-box)',
		targetTriple: 'x86_64-pc-windows-msvc',
		filename: 'harmony-windows-x86_64.exe',
		downloadUrl: releaseAssetUrl('harmony-windows-x86_64.exe'),
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'PowerShell',
		installCommand: windowsVerifiedInstallCommand('harmony-windows-x86_64.exe'),
		runCommand: '.\\harmony.exe',
		note: 'Verifies SHA-256 against SHA256SUMS.txt before execution — runs on CPU out of the box, or pick the CUDA binary if you have NVIDIA drivers.'
	},
	{
		id: 'windows-x64-cuda',
		osFamily: 'windows',
		label: 'Windows x64 (NVIDIA CUDA)',
		shortLabel: 'Windows x64 CUDA',
		archLabel: 'x86_64 · NVIDIA CUDA 12.6',
		targetTriple: 'x86_64-pc-windows-msvc',
		filename: 'harmony-windows-x86_64-cuda.exe',
		downloadUrl: releaseAssetUrl('harmony-windows-x86_64-cuda.exe'),
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: true,
		isCudaVariant: true,
		shellLabel: 'PowerShell',
		installCommand: windowsVerifiedInstallCommand('harmony-windows-x86_64-cuda.exe'),
		runCommand: '.\\harmony.exe',
		note: 'Verifies SHA-256 against SHA256SUMS.txt before execution. Requires NVIDIA GPU drivers (CUDA 12.6 runtime); no Rust or Visual Studio toolchain required.'
	},
	{
		id: 'macos-arm64',
		osFamily: 'macos',
		label: 'macOS Apple Silicon (M1–M4)',
		shortLabel: 'macOS Apple Silicon',
		archLabel: 'arm64 · Apple Silicon M1–M4',
		targetTriple: 'aarch64-apple-darwin',
		filename: 'harmony-macos-arm64',
		downloadUrl: releaseAssetUrl('harmony-macos-arm64'),
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: macosVerifiedInstallCommand('harmony-macos-arm64'),
		runCommand: './harmony',
		note: 'Verifies SHA-256 via shasum before chmod +x. For Metal GPU acceleration, build from source with --features node-daemon/metal.'
	},
	{
		id: 'macos-intel',
		osFamily: 'macos',
		label: 'macOS Intel (Source Build)',
		shortLabel: 'macOS Intel',
		archLabel: 'x86_64 · Build from source',
		targetTriple: 'x86_64-apple-darwin',
		filename: null,
		downloadUrl: HARMONY_RELEASE_TAG_URL,
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: false,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: `git clone ${HARMONY_REPO_BASE}.git && cd harmony && cargo build --release --bin harmony && ./target/release/harmony`,
		runCommand: './target/release/harmony',
		note: 'Prebuilt macOS release binaries currently target Apple Silicon (arm64); Intel Macs compile cleanly in pure Rust.'
	},
	{
		id: 'linux-x64',
		osFamily: 'linux',
		label: 'Linux x86_64',
		shortLabel: 'Linux x86_64',
		archLabel: 'x86_64 · CPU',
		targetTriple: 'x86_64-unknown-linux-gnu',
		filename: 'harmony-linux-x86_64',
		downloadUrl: releaseAssetUrl('harmony-linux-x86_64'),
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: linuxVerifiedInstallCommand('harmony-linux-x86_64'),
		runCommand: './harmony',
		note: 'Verifies SHA-256 via sha256sum before chmod +x. Use the CUDA binary below for NVIDIA GPU acceleration.'
	},
	{
		id: 'linux-x64-cuda',
		osFamily: 'linux',
		label: 'Linux x86_64 (NVIDIA CUDA)',
		shortLabel: 'Linux x86_64 CUDA',
		archLabel: 'x86_64 · NVIDIA CUDA 12.6',
		targetTriple: 'x86_64-unknown-linux-gnu',
		filename: 'harmony-linux-x86_64-cuda',
		downloadUrl: releaseAssetUrl('harmony-linux-x86_64-cuda'),
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: true,
		isCudaVariant: true,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: linuxVerifiedInstallCommand('harmony-linux-x86_64-cuda'),
		runCommand: './harmony',
		note: 'Verifies SHA-256 via sha256sum before chmod +x. Linux x86_64 binary compiled with NVIDIA CUDA 12.6 support.'
	},
	{
		id: 'linux-arm64',
		osFamily: 'linux',
		label: 'Linux ARM64',
		shortLabel: 'Linux ARM64',
		archLabel: 'aarch64 · Servers, SBCs & Jetson',
		targetTriple: 'aarch64-unknown-linux-gnu',
		filename: 'harmony-linux-arm64',
		downloadUrl: releaseAssetUrl('harmony-linux-arm64'),
		fallbackUrl: HARMONY_RELEASE_TAG_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: linuxVerifiedInstallCommand('harmony-linux-arm64'),
		runCommand: './harmony',
		note: 'Verifies SHA-256 via sha256sum before chmod +x. Standalone ARM64 Linux binary for ARM servers, Raspberry Pi / SBCs, and ARM64 cloud VMs.'
	}
];

export const PREBUILT_DOWNLOADS = PLATFORM_DOWNLOADS.filter((item) => item.isPrebuilt);

export const PREBUILT_DOWNLOAD_URLS = PREBUILT_DOWNLOADS.map((item) => item.downloadUrl);

export function getPlatformDownload(id: PlatformId): PlatformDownload {
	return PLATFORM_DOWNLOADS.find((item) => item.id === id) ?? PLATFORM_DOWNLOADS[0];
}

interface NavigatorUADataLike {
	platform?: string;
	mobile?: boolean;
	getHighEntropyValues?: (hints: string[]) => Promise<{
		platform?: string;
		architecture?: string;
	}>;
}

export interface VisitorPlatformDetection {
	platformId: PlatformId;
	isMobile: boolean;
}

function isMobileVisitor(
	nav: Navigator & { userAgentData?: NavigatorUADataLike },
	userAgent: string,
	platform: string
): boolean {
	if (nav.userAgentData?.mobile === true) {
		return true;
	}

	if (/Android|iPhone|iPad|iPod/i.test(userAgent)) {
		return true;
	}

	return platform.toLowerCase() === 'macintel' && /Mobile/i.test(userAgent);
}

function getMobileDefaultPlatform(userAgent: string, platformHint: string): PlatformId {
	const combined = `${userAgent} ${platformHint}`.toLowerCase();
	return combined.includes('android') ? 'linux-x64' : 'windows-x64';
}

export function detectVisitorPlatformContextSync(): VisitorPlatformDetection {
	if (typeof navigator === 'undefined') {
		return { platformId: 'windows-x64', isMobile: false };
	}

	const nav = navigator as Navigator & { userAgentData?: NavigatorUADataLike };
	const userAgent = navigator.userAgent ?? '';
	const platform = navigator.platform ?? '';
	const mobile = isMobileVisitor(nav, userAgent, platform);
	if (mobile) {
		return {
			platformId: getMobileDefaultPlatform(userAgent, `${nav.userAgentData?.platform ?? ''} ${platform}`),
			isMobile: true
		};
	}

	const uaDataPlatform = (nav.userAgentData?.platform ?? '').toLowerCase();
	const normalizedPlatform = platform.toLowerCase();
	const ua = userAgent.toLowerCase();
	const combined = `${uaDataPlatform} ${normalizedPlatform} ${ua}`;

	if (combined.includes('win')) {
		return { platformId: 'windows-x64', isMobile: false };
	}

	if (combined.includes('mac') || combined.includes('darwin')) {
		if (combined.includes('x86_64') && !combined.includes('arm') && !combined.includes('macintel')) {
			return { platformId: 'macos-intel', isMobile: false };
		}
		return { platformId: 'macos-arm64', isMobile: false };
	}

	if (combined.includes('linux') || combined.includes('x11')) {
		if (combined.includes('aarch64') || combined.includes('arm64')) {
			return { platformId: 'linux-arm64', isMobile: false };
		}
		return { platformId: 'linux-x64', isMobile: false };
	}

	if (normalizedPlatform.includes('mac')) {
		return { platformId: 'macos-arm64', isMobile: false };
	}

	return { platformId: 'windows-x64', isMobile: false };
}

export function detectVisitorPlatformSync(): PlatformId {
	return detectVisitorPlatformContextSync().platformId;
}

export async function detectVisitorPlatformContext(): Promise<VisitorPlatformDetection> {
	const fallback = detectVisitorPlatformContextSync();
	if (typeof navigator === 'undefined') {
		return fallback;
	}

	const nav = navigator as Navigator & { userAgentData?: NavigatorUADataLike };
	const userAgent = navigator.userAgent ?? '';
	const platform = navigator.platform ?? '';
	if (isMobileVisitor(nav, userAgent, platform)) {
		return {
			platformId: getMobileDefaultPlatform(userAgent, `${nav.userAgentData?.platform ?? ''} ${platform}`),
			isMobile: true
		};
	}

	if (typeof nav.userAgentData?.getHighEntropyValues === 'function') {
		try {
			const hints = await nav.userAgentData.getHighEntropyValues(['platform', 'architecture']);
			const plat = (hints.platform ?? nav.userAgentData.platform ?? '').toLowerCase();
			const arch = (hints.architecture ?? '').toLowerCase();
			const mobile = nav.userAgentData?.mobile === true || /Android|iPhone|iPad|iPod/i.test(userAgent);
			if (mobile) {
				return {
					platformId: getMobileDefaultPlatform(userAgent, plat),
					isMobile: true
				};
			}

			if (plat.includes('win')) {
				return { platformId: 'windows-x64', isMobile: false };
			}
			if (plat.includes('mac')) {
				if (arch === 'x86') {
					return { platformId: 'macos-intel', isMobile: false };
				}
				return { platformId: 'macos-arm64', isMobile: false };
			}
			if (plat.includes('linux')) {
				if (arch === 'arm' || arch === 'arm64' || arch === 'aarch64') {
					return { platformId: 'linux-arm64', isMobile: false };
				}
				return { platformId: 'linux-x64', isMobile: false };
			}
		} catch {
			return fallback;
		}
	}

	return fallback;
}

export async function detectVisitorPlatform(): Promise<PlatformId> {
	const result = await detectVisitorPlatformContext();
	return result.platformId;
}
