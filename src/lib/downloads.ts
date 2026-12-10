export const HARMONY_RELEASE_VERSION = 'v0.1.0';
export const HARMONY_REPO_BASE = 'https://github.com/harmony-sovereign/harmony';
export const HARMONY_RELEASES_LATEST_URL = `${HARMONY_REPO_BASE}/releases/latest`;
export const HARMONY_DOWNLOAD_BASE_URL = `${HARMONY_RELEASES_LATEST_URL}/download`;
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

function latestAssetUrl(filename: string): string {
	return `${HARMONY_DOWNLOAD_BASE_URL}/${filename}`;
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
		downloadUrl: latestAssetUrl('harmony-windows-x86_64.exe'),
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'PowerShell',
		installCommand: `irm ${latestAssetUrl('harmony-windows-x86_64.exe')} -OutFile harmony.exe; .\\harmony.exe`,
		runCommand: '.\\harmony.exe',
		note: 'No Rust toolchain required — runs on CPU out of the box, or pick the CUDA binary if you have NVIDIA drivers.'
	},
	{
		id: 'windows-x64-cuda',
		osFamily: 'windows',
		label: 'Windows x64 (NVIDIA CUDA)',
		shortLabel: 'Windows x64 CUDA',
		archLabel: 'x86_64 · NVIDIA CUDA 12.4',
		targetTriple: 'x86_64-pc-windows-msvc',
		filename: 'harmony-windows-x86_64-cuda.exe',
		downloadUrl: latestAssetUrl('harmony-windows-x86_64-cuda.exe'),
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
		isPrebuilt: true,
		isCudaVariant: true,
		shellLabel: 'PowerShell',
		installCommand: `irm ${latestAssetUrl('harmony-windows-x86_64-cuda.exe')} -OutFile harmony.exe; .\\harmony.exe`,
		runCommand: '.\\harmony.exe',
		note: 'Requires NVIDIA GPU drivers (CUDA 12.4 runtime). No Rust or Visual Studio toolchain required.'
	},
	{
		id: 'macos-arm64',
		osFamily: 'macos',
		label: 'macOS Apple Silicon (M1–M4)',
		shortLabel: 'macOS Apple Silicon',
		archLabel: 'arm64 · Apple Silicon M1–M4',
		targetTriple: 'aarch64-apple-darwin',
		filename: 'harmony-macos-arm64',
		downloadUrl: latestAssetUrl('harmony-macos-arm64'),
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: `curl -fL ${latestAssetUrl('harmony-macos-arm64')} -o harmony && chmod +x harmony && ./harmony`,
		runCommand: './harmony',
		note: 'Native Apple Silicon binary. For Metal GPU acceleration, build from source with --features node-daemon/metal.'
	},
	{
		id: 'macos-intel',
		osFamily: 'macos',
		label: 'macOS Intel (Source Build)',
		shortLabel: 'macOS Intel',
		archLabel: 'x86_64 · Build from source',
		targetTriple: 'x86_64-apple-darwin',
		filename: null,
		downloadUrl: HARMONY_RELEASES_LATEST_URL,
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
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
		downloadUrl: latestAssetUrl('harmony-linux-x86_64'),
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: `curl -fL ${latestAssetUrl('harmony-linux-x86_64')} -o harmony && chmod +x harmony && ./harmony`,
		runCommand: './harmony',
		note: 'Standalone Linux x86_64 binary. Use the CUDA binary below for NVIDIA GPU acceleration.'
	},
	{
		id: 'linux-x64-cuda',
		osFamily: 'linux',
		label: 'Linux x86_64 (NVIDIA CUDA)',
		shortLabel: 'Linux x86_64 CUDA',
		archLabel: 'x86_64 · NVIDIA CUDA 12.4',
		targetTriple: 'x86_64-unknown-linux-gnu',
		filename: 'harmony-linux-x86_64-cuda',
		downloadUrl: latestAssetUrl('harmony-linux-x86_64-cuda'),
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
		isPrebuilt: true,
		isCudaVariant: true,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: `curl -fL ${latestAssetUrl('harmony-linux-x86_64-cuda')} -o harmony && chmod +x harmony && ./harmony`,
		runCommand: './harmony',
		note: 'Linux x86_64 binary compiled with NVIDIA CUDA 12.4 support.'
	},
	{
		id: 'linux-arm64',
		osFamily: 'linux',
		label: 'Linux ARM64',
		shortLabel: 'Linux ARM64',
		archLabel: 'aarch64 · Servers, SBCs & Jetson',
		targetTriple: 'aarch64-unknown-linux-gnu',
		filename: 'harmony-linux-arm64',
		downloadUrl: latestAssetUrl('harmony-linux-arm64'),
		fallbackUrl: HARMONY_RELEASES_LATEST_URL,
		isPrebuilt: true,
		isCudaVariant: false,
		shellLabel: 'macOS / Linux Terminal',
		installCommand: `curl -fL ${latestAssetUrl('harmony-linux-arm64')} -o harmony && chmod +x harmony && ./harmony`,
		runCommand: './harmony',
		note: 'Standalone ARM64 Linux binary for ARM servers, Raspberry Pi / SBCs, and ARM64 cloud VMs.'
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

export function detectVisitorPlatformSync(): PlatformId {
	if (typeof navigator === 'undefined') {
		return 'windows-x64';
	}

	const nav = navigator as Navigator & { userAgentData?: NavigatorUADataLike };
	const uaDataPlatform = (nav.userAgentData?.platform ?? '').toLowerCase();
	const platform = (navigator.platform ?? '').toLowerCase();
	const ua = (navigator.userAgent ?? '').toLowerCase();
	const combined = `${uaDataPlatform} ${platform} ${ua}`;

	if (combined.includes('win')) {
		return 'windows-x64';
	}

	if (combined.includes('mac') || combined.includes('darwin')) {
		if (combined.includes('x86_64') && !combined.includes('arm') && !combined.includes('macintel')) {
			return 'macos-intel';
		}
		return 'macos-arm64';
	}

	if (combined.includes('linux') || combined.includes('x11')) {
		if (combined.includes('aarch64') || combined.includes('arm64')) {
			return 'linux-arm64';
		}
		return 'linux-x64';
	}

	return 'windows-x64';
}

export async function detectVisitorPlatform(): Promise<PlatformId> {
	const fallback = detectVisitorPlatformSync();
	if (typeof navigator === 'undefined') {
		return fallback;
	}

	const nav = navigator as Navigator & { userAgentData?: NavigatorUADataLike };
	if (typeof nav.userAgentData?.getHighEntropyValues === 'function') {
		try {
			const hints = await nav.userAgentData.getHighEntropyValues(['platform', 'architecture']);
			const plat = (hints.platform ?? nav.userAgentData.platform ?? '').toLowerCase();
			const arch = (hints.architecture ?? '').toLowerCase();

			if (plat.includes('win')) {
				return 'windows-x64';
			}
			if (plat.includes('mac')) {
				if (arch === 'x86') {
					return 'macos-intel';
				}
				return 'macos-arm64';
			}
			if (plat.includes('linux')) {
				if (arch === 'arm' || arch === 'arm64' || arch === 'aarch64') {
					return 'linux-arm64';
				}
				return 'linux-x64';
			}
		} catch {
			return fallback;
		}
	}

	return fallback;
}
