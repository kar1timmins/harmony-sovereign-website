import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import test from 'node:test';
import { buildLlmsFullTxt, buildLlmsTxt } from '../src/lib/agentic/llmsTxt.ts';
import {
	HARMONY_DOWNLOAD_BASE_URL,
	HARMONY_RELEASE_TAG_URL,
	HARMONY_RELEASE_VERSION,
	HARMONY_REPO_BASE,
	HARMONY_SHA256SUMS_URL,
	PLATFORM_DOWNLOADS,
	PREBUILT_DOWNLOADS,
	PREBUILT_DOWNLOAD_URLS,
	getPlatformDownload
} from '../src/lib/downloads.ts';

test('release URLs are pinned to HARMONY_RELEASE_VERSION instead of /releases/latest/download', () => {
	assert.equal(HARMONY_REPO_BASE, 'https://github.com/harmony-sovereign/harmony');
	assert.equal(
		HARMONY_DOWNLOAD_BASE_URL,
		`https://github.com/harmony-sovereign/harmony/releases/download/${HARMONY_RELEASE_VERSION}`
	);
	assert.equal(
		HARMONY_RELEASE_TAG_URL,
		`https://github.com/harmony-sovereign/harmony/releases/tag/${HARMONY_RELEASE_VERSION}`
	);
	assert.equal(HARMONY_SHA256SUMS_URL, `${HARMONY_DOWNLOAD_BASE_URL}/SHA256SUMS.txt`);
	for (const url of PREBUILT_DOWNLOAD_URLS) {
		assert.ok(url.startsWith(`${HARMONY_DOWNLOAD_BASE_URL}/`), `expected pinned URL, got: ${url}`);
		assert.ok(!url.includes('/releases/latest/download/'), `unpinned URL found: ${url}`);
	}
});

test('all prebuilt install commands verify SHA256SUMS.txt before chmod/execution', () => {
	assert.equal(PREBUILT_DOWNLOADS.length, 6);

	for (const item of PREBUILT_DOWNLOADS) {
		assert.ok(item.filename, `prebuilt platform ${item.id} must define filename`);
		assert.ok(
			item.installCommand.includes(item.downloadUrl),
			`${item.id} installCommand must download pinned ${item.downloadUrl}`
		);
		assert.ok(
			item.installCommand.includes(HARMONY_SHA256SUMS_URL),
			`${item.id} installCommand must fetch ${HARMONY_SHA256SUMS_URL}`
		);
		assert.ok(
			!item.installCommand.includes('/releases/latest/download/'),
			`${item.id} installCommand must not reference /releases/latest/download/`
		);

		if (item.osFamily === 'linux') {
			const verifyNeedle = `grep '  ${item.filename}$' SHA256SUMS.txt | sha256sum -c -`;
			const verifyIdx = item.installCommand.indexOf(verifyNeedle);
			const chmodIdx = item.installCommand.indexOf('chmod +x');
			const execIdx = item.installCommand.indexOf('./harmony');
			assert.ok(verifyIdx !== -1, `${item.id} missing sha256sum check`);
			assert.ok(chmodIdx > verifyIdx, `${item.id} must verify before chmod +x`);
			assert.ok(execIdx > chmodIdx, `${item.id} must chmod +x before ./harmony`);
		} else if (item.osFamily === 'macos') {
			const verifyNeedle = `grep '  ${item.filename}$' SHA256SUMS.txt | shasum -a 256 -c -`;
			const verifyIdx = item.installCommand.indexOf(verifyNeedle);
			const chmodIdx = item.installCommand.indexOf('chmod +x');
			const execIdx = item.installCommand.indexOf('./harmony');
			assert.ok(verifyIdx !== -1, `${item.id} missing shasum -a 256 check`);
			assert.ok(chmodIdx > verifyIdx, `${item.id} must verify before chmod +x`);
			assert.ok(execIdx > chmodIdx, `${item.id} must chmod +x before ./harmony`);
		} else if (item.osFamily === 'windows') {
			const escaped = item.filename.replace(/\./g, '\\.');
			const selectNeedle = `Select-String '  ${escaped}$' SHA256SUMS.txt`;
			const selectIdx = item.installCommand.indexOf(selectNeedle);
			const hashIdx = item.installCommand.indexOf('Get-FileHash');
			const throwIdx = item.installCommand.indexOf("throw 'SHA-256 mismatch!'");
			const moveIdx = item.installCommand.indexOf('Move-Item -Force');
			const execIdx = item.installCommand.indexOf('.\\harmony.exe');

			assert.ok(
				item.installCommand.startsWith("& { $ErrorActionPreference = 'Stop'; "),
				`${item.id} should scope ErrorActionPreference = 'Stop'`
			);
			assert.ok(selectIdx !== -1, `${item.id} missing Select-String for ${item.filename}`);
			assert.ok(hashIdx > selectIdx, `${item.id} must run Get-FileHash`);
			assert.ok(throwIdx > hashIdx, `${item.id} must throw on SHA-256 mismatch`);
			assert.ok(moveIdx > throwIdx, `${item.id} must verify before Move-Item`);
			assert.ok(execIdx > moveIdx, `${item.id} must Move-Item before .\\harmony.exe`);
		}
	}

	const intel = PLATFORM_DOWNLOADS.find((item) => item.id === 'macos-intel');
	assert.ok(intel && !intel.isPrebuilt);
});

test('generated llms.txt and llms-full.txt use pinned release URLs and verified commands', () => {
	const ctx = {
		releaseVersion: HARMONY_RELEASE_VERSION,
		repoBase: HARMONY_REPO_BASE,
		releaseTagUrl: HARMONY_RELEASE_TAG_URL,
		sha256sumsUrl: HARMONY_SHA256SUMS_URL,
		getPlatformDownload
	};
	for (const [name, content] of [
		['llms.txt', buildLlmsTxt(ctx)],
		['llms-full.txt', buildLlmsFullTxt(ctx)]
	]) {
		assert.ok(
			!content.includes('/releases/latest/download/'),
			`${name} must not contain unpinned /releases/latest/download/ URLs`
		);
		assert.ok(
			content.includes(`/releases/download/${HARMONY_RELEASE_VERSION}/SHA256SUMS.txt`),
			`${name} must reference pinned SHA256SUMS.txt`
		);
		assert.ok(
			content.includes(`/releases/tag/${HARMONY_RELEASE_VERSION}`),
			`${name} must reference pinned release tag URL`
		);
		assert.ok(content.includes('sha256sum -c -'), `${name} must include sha256sum check`);
		assert.ok(content.includes('shasum -a 256 -c -'), `${name} must include shasum check`);
		assert.ok(content.includes('Get-FileHash'), `${name} must include PowerShell Get-FileHash check`);
		assert.ok(content.includes('--air-gapped'), `${name} must document --air-gapped`);
		assert.ok(content.includes('--rotate-token'), `${name} must document --rotate-token`);
		assert.ok(content.includes('/readyz'), `${name} must document /readyz`);
	}
	assert.ok(
		buildLlmsFullTxt(ctx).includes('Apache-2.0'),
		'llms-full.txt must document Apache-2.0 licensing for SDKs/MCP/protocol'
	);
});

test('HARMONY_RELEASE_VERSION defaults to v0.1.0 and respects env override across llms outputs', () => {
	assert.equal(HARMONY_RELEASE_VERSION, 'v0.1.0');
	const overridden = execFileSync(
		process.execPath,
		[
			'--input-type=module',
			'-e',
			"import { buildLlmsTxt, buildLlmsFullTxt } from './src/lib/agentic/llmsTxt.ts'; import { HARMONY_RELEASE_VERSION, HARMONY_REPO_BASE, HARMONY_RELEASE_TAG_URL, HARMONY_DOWNLOAD_BASE_URL, HARMONY_SHA256SUMS_URL, getPlatformDownload } from './src/lib/downloads.ts'; const ctx = { releaseVersion: HARMONY_RELEASE_VERSION, repoBase: HARMONY_REPO_BASE, releaseTagUrl: HARMONY_RELEASE_TAG_URL, sha256sumsUrl: HARMONY_SHA256SUMS_URL, getPlatformDownload }; console.log(JSON.stringify({ HARMONY_RELEASE_VERSION, HARMONY_DOWNLOAD_BASE_URL, llms: buildLlmsTxt(ctx), llmsFull: buildLlmsFullTxt(ctx) }));"
		],
		{
			cwd: resolve(import.meta.dirname, '..'),
			env: { ...process.env, HARMONY_RELEASE_VERSION: 'v0.9.0' },
			encoding: 'utf8'
		}
	);
	const parsed = JSON.parse(overridden.trim());
	assert.equal(parsed.HARMONY_RELEASE_VERSION, 'v0.9.0');
	assert.equal(
		parsed.HARMONY_DOWNLOAD_BASE_URL,
		'https://github.com/harmony-sovereign/harmony/releases/download/v0.9.0'
	);
	assert.ok(parsed.llms.includes('Direct Binary Downloads (v0.9.0)'));
	assert.ok(parsed.llms.includes('/releases/download/v0.9.0/SHA256SUMS.txt'));
	assert.ok(!parsed.llms.includes('v0.1.0'));
	assert.ok(parsed.llmsFull.includes('Direct Release Binaries (`v0.9.0`)'));
	assert.ok(parsed.llmsFull.includes('/releases/download/v0.9.0/SHA256SUMS.txt'));
	assert.ok(!parsed.llmsFull.includes('v0.1.0'));
});
