import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
	HARMONY_DOWNLOAD_BASE_URL,
	HARMONY_RELEASE_TAG_URL,
	HARMONY_RELEASE_VERSION,
	HARMONY_SHA256SUMS_URL,
	PLATFORM_DOWNLOADS,
	PREBUILT_DOWNLOADS,
	PREBUILT_DOWNLOAD_URLS
} from '../src/lib/downloads.ts';

test('release URLs are pinned to HARMONY_RELEASE_VERSION instead of /releases/latest/download', () => {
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

test('static llms.txt and llms-full.txt use pinned release URLs and verified commands', () => {
	const rootDir = resolve(import.meta.dirname, '..');
	for (const relPath of ['static/llms.txt', 'static/llms-full.txt']) {
		const content = readFileSync(resolve(rootDir, relPath), 'utf8');
		assert.ok(
			!content.includes('/releases/latest/download/'),
			`${relPath} must not contain unpinned /releases/latest/download/ URLs`
		);
		assert.ok(
			content.includes(`/releases/download/${HARMONY_RELEASE_VERSION}/SHA256SUMS.txt`),
			`${relPath} must reference pinned SHA256SUMS.txt`
		);
		assert.ok(content.includes('sha256sum -c -'), `${relPath} must include sha256sum check`);
		assert.ok(content.includes('shasum -a 256 -c -'), `${relPath} must include shasum check`);
		assert.ok(content.includes('Get-FileHash'), `${relPath} must include PowerShell Get-FileHash check`);
	}
});
