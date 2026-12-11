# PLAN.md — Cross-Repository Ground-Truth Alignment (`harmony/` → `website_swarm/`)

> **Paste directly into Hydrogen (Act Mode)** in `website_swarm/` to fix every cross-repo mismatch in one pass.

---

## 1. Executive Summary & Audit Findings Table

Auditing `../harmony/` source code (`crates/node-daemon`, `crates/harmony-node`, `crates/control-plane`, `crates/protocol`, `sdks/mcp-server`, `sdks/typescript`, `sdks/python`, `Dockerfile`, `docker-compose*.yml`, `.github/workflows/release.yml`) against every file in `website_swarm/` confirmed:
- **Zero raw `ai-swarm` / `ai_swarm` / `AISwarm` / `~/.ai-swarm` strings remain** in `website_swarm/` source files (and zero `AI_SWARM_*` env aliases remain in `../harmony/` runtime code).
- **28 concrete mismatches exist across 20 files** in `website_swarm/`, mostly caused by an over-broad `swarm` → `harmony` replacement that broke live runtime URIs (`harmony://`), HTTP endpoints (`/v1/harmony/*`), MCP tool names (`harmony_search_knowledge`), package scopes (`@harmony/*`, `PyPI: @harmony/cli`), Docker secrets (`"change-me"`), CLI flags (`--preset maximum`), CUDA versions (`12.4` vs `12.6`), and model catalog specs.

| # | File Path | Line(s) | Current Website Text | Ground-Truth `../harmony/` Value | Reason |
|---|---|---|---|---|---|
| 1 | `src/lib/data/siteConfig.ts` | L45–46 | `"@harmony/sdk"`, `"@harmony/mcp-server"` | `"@harmony-sovereign/sdk"`, `"@harmony-sovereign/mcp-server"` | Wrong npm scope (`sdks/*/package.json`). |
| 2 | `src/lib/data/siteConfig.ts` | L95, L110–125, L153 | `Light/Balanced/Maximum`, `@harmony/mcp-server`, `npx -y @harmony/mcp-server`, `@harmony/sdk`, `npm install @harmony/sdk`, `github.com/harmony` | `Light/Balanced/Dedicated`, `@harmony-sovereign/mcp-server`, `npx -y @harmony-sovereign/mcp-server`, `@harmony-sovereign/sdk`, `npm install @harmony-sovereign/sdk`, `github.com/harmony-sovereign/harmony` | Broken copy-paste `npm`/`npx` commands and wrong GitHub org handle. |
| 3 | `src/lib/components/Footer.svelte` | L54, L59 | `MCP: @harmony/mcp-server ↗`, `SDK: @harmony/sdk ↗` | `MCP: @harmony-sovereign/mcp-server ↗`, `SDK: @harmony-sovereign/sdk ↗` | Wrong npm package names in footer. |
| 4 | `src/routes/docs/+layout.svelte` | L64 | `PyPI: @harmony/cli ↗` | `PyPI: harmony-sovereign ↗` (+ `@harmony-sovereign/sdk` link) | `@harmony/cli` does not exist; URL targets `pypi.org/project/harmony-sovereign/`. |
| 5 | `src/routes/docs/[slug]/+page.svelte` | L32, L42 | `Light/Balanced/Maximum` (L32), `@harmony/mcp-server` (L42) | `Light/Balanced/Dedicated`, `@harmony-sovereign/mcp-server` | Matches `harmony scan` presets & MCP npm package. |
| 6 | `src/lib/data/docsContent.ts` | L29, L54, L61, L80 | `harmony://`, `[Step 1/3] harmony Role`, `=== Harmony Ready ===`, `Join an existing harmony` | `swarm://`, `[Step 1/3] Swarm Role`, `=== Harmony Sovereign Ready ===`, `Join an existing Swarm` | **Runtime breakage:** `parse_swarm_uri()` (`swarm_config.rs:52`) rejects `harmony://`. |
| 7 | `src/lib/data/docsContent.ts` | L111–118 | Claims `docker-compose.sim.yml` runs `MockBackend` when `./models` is empty | `docker-compose.yml` runs `MockBackend` with empty `./models`; `docker-compose.sim.yml` requires local weights | `docker-compose.sim.yml` passes `--candle-model /models` and fails if `./models` is empty. |
| 8 | `src/lib/data/docsContent.ts` | L128, L139 | `ghcr.io/example/harmony:latest`, `/var/lib/aiharmony/...`, `ghcr.io/example/harmony:cuda`, `HARMONY_CLUSTER_SECRET="change-me"`, GPU compose without `--build` | `ghcr.io/harmony-sovereign/harmony:latest`, `/var/lib/harmony/...`, `--build-arg FEATURES=compute-plane/cuda`, `"$(openssl rand -hex 32)"`, `up -d --build` | **Runtime breakage:** `is_placeholder_secret()` (`scanner.rs:950`) rejects `"change-me*"`, causing mismatched random secrets across containers; `:cuda` tag is not pushed by `release.yml`. |
| 9 | `src/lib/data/docsContent.ts` | L149 | `Deploy an Harmony Gateway` | `Deploy a Harmony Gateway` | Leftover grammar artifact from `an AI Swarm`. |
| 10 | `src/lib/data/docsContent.ts` | L203–206, L225–226 | `balanced` = `80% VRAM`, `maximum` = `75% / 90%`; `Llama-3.3-70B` = `41.0 GB`; `Qwen2.5-72B` = `43.0 GB` | `balanced` = `50% / 85%` (`80%` wizard), `dedicated` = `80% / 100%` (`75% / 90%` wizard `Maximum`); `Llama-3.3-70B` = `42.5 GB`; replace unlisted `72B` with `Qwen2.5-3B` (`2.2 GB`, `36L`) | Matches `scanner.rs:778-798` and `model_catalog.rs:154-381`. |
| 11 | `src/lib/data/docsContent.ts` | L261–262 | `github.com/harmony/harmony/blob/main/...` | `github.com/harmony-sovereign/harmony/blob/main/...` | Broken 404 GitHub URLs. |
| 12 | `src/lib/data/docsContent.ts` | L272, L277, L282–286 | `@harmony/mcp-server`; `harmony_search_knowledge`, `harmony_deep_research`; `rag_list_documents`: `limit?, offset?`; `rag_delete_document`: `document_id` | `@harmony-sovereign/mcp-server`; **`swarm_search_knowledge`**, **`swarm_deep_research`**; `rag_list_documents`: **`tag?`**; `rag_delete_document`: **`document_id, tag?`** | **Runtime breakage:** MCP tool calls fail against `sdks/mcp-server/src/server.ts`. |
| 13 | `src/lib/data/docsContent.ts` | L293, L298, L304 | `"HARMONY_RECEIPTS_PATH"` in `mcpServers.harmony.env`; `harmony-node` as full daemon | `"HARMONY_API_KEY"` in `mcpServers.harmony.env`; `--audit-log-path` writes receipts verified via `HARMONY_RECEIPTS_PATH`; `harmony` daemon (`node-daemon`) + `harmony-node` | MCP server (`cli.ts`) only reads `HARMONY_URL`/`HARMONY_GATEWAY_URL`, `HARMONY_API_KEY`, `HARMONY_DATA_DIR`, `MCP_*`. |
| 14 | `src/lib/data/docsContent.ts` | L368, L373, L378 | `/v1/harmony/status`, `/v1/harmony/recommend`, `/v1/harmony/profile` | **`/v1/swarm/status`**, **`/v1/swarm/recommend`**, **`/v1/swarm/profile`** | **Runtime 404:** `http_api/mod.rs:578-580` mounts `/v1/swarm/*`. |
| 15 | `src/routes/configuration/+page.svelte` | L74–75, L83 | `--preset balanced` (`80%`), `--preset maximum` (`75%/90%`), `docker-compose.sim.yml` | `--preset balanced` (`50%/85%`), **`--preset dedicated`** (`80%/100%`), `docker compose up -d --build` | **Runtime CLI error:** Clap rejects `--preset maximum`. |
| 16 | `src/lib/data/hardwarePresets.ts` | L4, L21–36 | `'light' \| 'balanced' \| 'maximum'` (`0.8`, `0.75/0.9`) | `'light' \| 'balanced' \| 'dedicated'` (`0.85`, `0.80/1.0`) | Matches `SwarmScanner::propose_setup()` (`scanner.rs`). |
| 17 | `src/lib/data/modelCatalog.ts` | L158, L165–179 | `llama-3.3-70b` `41.0` GB; unlisted `qwen2.5-72b` (`Apache-2.0`); missing `1.5b` & `3b` | `llama-3.3-70b` `42.5` GB; remove `qwen2.5-72b`; add `qwen2.5-1.5b` & `qwen2.5-3b` | 1:1 parity with `builtin_model_catalog()` (`model_catalog.rs`). |
| 18 | `src/lib/downloads.ts` | L63, L73, L131, L141 | `CUDA 12.4` | `CUDA 12.6` | `release.yml:64,71` builds with `cuda: "12.6.0"`. |
| 19 | `src/lib/components/DownloadHeroBar.svelte` | L139 | `✓ NVIDIA CUDA 12.4` | `✓ NVIDIA CUDA 12.6` | Matches `release.yml`. |
| 20 | `src/lib/seo/schema.ts` | L102 | `NVIDIA CUDA 12.4 drivers` | `NVIDIA CUDA 12.6 drivers` | Matches `release.yml`. |
| 21 | `src/lib/components/InteractiveCliWizard.svelte` | L102, L471–498 | `=== Harmony Ready (One-Time Reveal) ===`, `hs_...`, `~/.harmony/token.cache`, Machine 2 `Dashboard: :8787` | `=== Harmony Sovereign Ready ===`, 64-char hex token, `~/.harmony/node-profile.json (0600)`, Machine 2 `WorkerOnly` (no HTTP listener) | Matches `launch.rs:186-235` & `scanner.rs:981-987`. |
| 22 | `src/lib/components/AgenticWorkloadsSection.svelte` | L40, L57, L87, L131 | Calls full mesh `harmony-node`; tells MCP users to set `HARMONY_RECEIPTS_PATH` | Clarify `harmony` runtime (`node-daemon` & `harmony-node`); `HARMONY_API_KEY` for MCP + `--audit-log-path` / `HARMONY_RECEIPTS_PATH` for receipts | Accurate daemon vs crate and env var boundaries. |
| 23 | `src/lib/agentic/installCommands.ts` | L60, L93–97 | Python `gateway inference`; `docker-compose.sim.yml` | Python `HarmonySovereignClient` scope; `cp .env.example .env && docker compose up -d --build` | `docker-compose.yml` runs out-of-the-box without weights. |
| 24 | `src/routes/sdks/+page.svelte` | L66–103 | Install one-liners only; omits client code & `/v1/swarm/status` | Add TS & Python `HarmonySovereignClient` snippets (`base_url="http://127.0.0.1:8787"`) + `GET /v1/swarm/status` | Python SDK defaults to `:8000`; bare-metal `:8787` users need explicit `base_url`. |
| 25 | `src/routes/search-index.json/+server.ts` | L39, L50, L80, L160, L170 | `1.5B–72B`, missing `dedicated`, inaccurate SDK descriptions | `1.5B–70B`, add `dedicated`, accurate `HarmonySovereignClient` summaries | Keeps `/search-index.json` & WebMCP tools accurate. |
| 26 | `static/llms.txt` | L13, L19, L40–58 | `CUDA 12.4`, `Light/Balanced/Maximum`, `1.5B–72B`, `harmony-node` | `CUDA 12.6`, `Light/Balanced/Dedicated`, `1.5B–70B`, `harmony` runtime | Keeps `/llms.txt` aligned with `v0.1.0`. |
| 27 | `static/llms-full.txt` | L3, L15, L24, L98–155 | `72B`, `CUDA 12.4`, old preset/model numbers, `rag_list_documents(limit?, offset?)`, `HARMONY_RECEIPTS_PATH` in `mcpServers` | `70B`, `CUDA 12.6`, exact presets & catalog, `rag_list_documents(tag?)`, `rag_delete_document(document_id, tag?)`, `HARMONY_API_KEY` in `mcpServers` | Fixes MCP tool schemas & model specs for LLM crawlers. |
| 28 | `README.md` & `ARCHITECTURE.md` | `README.md` L13, L24–48; `ARCHITECTURE.md` L11–35 | `harmony_search_knowledge`, `harmony_deep_research`, `HARMONY_RECEIPTS_PATH` in `mcpServers`, `harmony-node` as full daemon | `swarm_search_knowledge`, `swarm_deep_research`, `HARMONY_API_KEY` in `mcpServers`, `harmony` (`node-daemon`) vs `harmony-node` | Fixes repo Markdown docs. |

---

## 2. Runtime Naming Nuances (DO NOT BREAK)

Do **NOT** rename these active `../harmony/` runtime identifiers to `harmony`:
1. **Join URI scheme:** `swarm://<PEER_ID>@<HOST>:<PORT>?token=<HEX_SECRET>` (`swarm_config.rs:34,52` rejects `harmony://`).
2. **HTTP routes:** `GET /v1/swarm/status`, `GET /v1/swarm/recommend`, `POST /v1/swarm/profile`, `POST /v1/swarm/credentials/reveal`, `POST /v1/swarm/credentials/ack`, `POST /v1/swarm/token/rotate`, and `GET /healthz` (`http_api/mod.rs:573-592`). *(Note: No `/v1/embeddings`, `/health`, `/status`, or `/v1/harmony/*` routes exist.)*
3. **MCP tool names & schemas (`sdks/mcp-server/src/server.ts`):**
   - `swarm_search_knowledge` (`{ query, top_k?: 1..32, document_ids? }`)
   - `swarm_deep_research` (`{ question, max_iterations?: 1..5, document_ids? }`)
   - `rag_ingest_document` (`{ filename, content?, content_base64?, tags? }`)
   - `rag_list_documents` (`{ tag? }` — **no** `limit`/`offset`)
   - `rag_delete_document` (`{ document_id, tag? }`)
4. **Wire framing & telemetry:** 40-byte `ASWT` activation header (`crates/protocol/src/activation.rs:9`), `swarm_telemetry` response object (`cache.rs:511`), `X-Swarm-Peer-Id` header (`auth.rs:139`), `--mode swarm-node`, `--swarm-wait-secs`, fallback model ID `"swarm-auto"`.
5. **CLI binary vs embeddable Rust crate:**
   - Binary: `harmony` / `harmony.exe` (built from `crates/node-daemon`) — full inference, QUIC mesh, Federated RAG, and OpenAI HTTP gateway.
   - Library crate: `harmony-node` (`SwarmContributorNode`, `SwarmNodeBuilder`) — embeddable Rust knowledge contributor (`serves RagQueryRequest only`).

---

## 3. Step-by-Step Implementation Checklist (`website_swarm/`)

- [x] **3.1 `src/lib/downloads.ts`**: Replace all 4 occurrences of `CUDA 12.4` with `CUDA 12.6` (L63, L73, L131, L141).
- [x] **3.2 `src/lib/data/siteConfig.ts`**: Update `npmSdkPackage` (`@harmony-sovereign/sdk`), `npmMcpPackage` (`@harmony-sovereign/mcp-server`), `Light/Balanced/Dedicated`, `ECOSYSTEM_ITEMS` (`@harmony-sovereign/mcp-server`, `TypeScript SDK` / `@harmony-sovereign/sdk`), and `github.com/harmony-sovereign/harmony`.
- [x] **3.3 `src/lib/data/docsContent.ts`**:
  - [x] Quickstart: `swarm://`, `[Step 1/3] Swarm Role`, `~/.harmony/node-profile.json`, `=== Harmony Sovereign Ready ===`, `Join an existing Swarm` / `Join an existing swarm`.
  - [x] Docker: Distinguish `docker-compose.yml` (`MockBackend` out of the box) vs `docker-compose.sim.yml` (local `MODEL_DIR`), replace `"change-me"` with `$(openssl rand -hex 32)`, fix `ghcr.io/harmony-sovereign/harmony:latest`, `/var/lib/harmony/...`, `--build-arg FEATURES=compute-plane/cuda`, and `up -d --build`.
  - [x] Kubernetes: Fix `Deploy an Harmony Gateway` → `Deploy a Harmony Gateway`.
  - [x] Hardware Sizing: Update `balanced` (`50%` / `85%`, `80%` wizard), `dedicated` (`80%` / `100%`, `75% / 90%` wizard `Maximum`), add `Qwen/Qwen2.5-3B-Instruct`, update `Llama-3.3-70B-Instruct` to `42.5 GB`, remove `Qwen/Qwen2.5-72B-Instruct`.
  - [x] QUIC Security: Fix 3 `github.com/harmony/harmony/` URLs → `github.com/harmony-sovereign/harmony/`.
  - [x] MCP Integration: Fix `@harmony-sovereign/mcp-server`, `swarm_search_knowledge`, `swarm_deep_research`, `rag_list_documents(tag?)`, `rag_delete_document(document_id, tag?)`, replace `HARMONY_RECEIPTS_PATH` in `mcpServers` with `HARMONY_API_KEY`, clarify `harmony` (`node-daemon`) vs `harmony-node` & `--audit-log-path` / `HARMONY_RECEIPTS_PATH`.
  - [x] API Reference: `/v1/swarm/status`, `/v1/swarm/recommend`, `/v1/swarm/profile`.
- [x] **3.4 `src/lib/data/hardwarePresets.ts`**: Change `'maximum'` → `'dedicated'`, `balanced.vramShare` → `0.85`, `dedicated` → `0.80 / 1.0`.
- [x] **3.5 `src/lib/data/modelCatalog.ts`**: Insert `qwen2.5-1.5b` and `qwen2.5-3b`, update `llama-3.3-70b` `weightGb` to `42.5`, remove `qwen2.5-72b`.
- [x] **3.6 `src/lib/agentic/installCommands.ts`**: Update `pypi-sdk` notes for `HarmonySovereignClient`; update `docker-sim` to `Docker Compose Multi-Node Stack` (`cp .env.example .env && docker compose up -d --build`).
- [x] **3.7 `src/lib/seo/schema.ts`**: `NVIDIA CUDA 12.4 drivers` → `NVIDIA CUDA 12.6 drivers`.
- [x] **3.8 `src/lib/components/DownloadHeroBar.svelte`**: `✓ NVIDIA CUDA 12.4` → `✓ NVIDIA CUDA 12.6`.
- [x] **3.9 `src/lib/components/Footer.svelte`**: Use `{SITE_CONFIG.npmMcpPackage}` and `{SITE_CONFIG.npmSdkPackage}`.
- [x] **3.10 `src/lib/components/InteractiveCliWizard.svelte`**: Step 4 `Harmony Sovereign Ready`, 64-char hex token, `QUIC Mesh: 0.0.0.0:7777`, `~/.harmony/node-profile.json (0600)`, Machine 2 `Harmony Worker Active` (`WorkerOnly`, no HTTP listener).
- [x] **3.11 `src/lib/components/AgenticWorkloadsSection.svelte`**: Clarify `harmony` (`node-daemon` + `harmony-node`), `AIR-GAPPED HARMONY MESH`, and `HARMONY_API_KEY` + `--audit-log-path` / `HARMONY_RECEIPTS_PATH`.
- [x] **3.12 `src/routes/configuration/+page.svelte`**: `--preset balanced` (`50% / 85%`), `--preset dedicated` (`80% / 100%`), `cp .env.example .env && docker compose up -d --build`.
- [x] **3.13 `src/routes/docs/+layout.svelte`**: Replace `PyPI: @harmony/cli ↗` with `PyPI: {SITE_CONFIG.pythonPackage} ↗`, add `SDK: {SITE_CONFIG.npmSdkPackage} ↗`, update `MCP: {SITE_CONFIG.npmMcpPackage} ↗`.
- [x] **3.14 `src/routes/docs/[slug]/+page.svelte`**: `Light/Balanced/Dedicated` and `@harmony-sovereign/mcp-server`.
- [x] **3.15 `src/routes/sdks/+page.svelte`**: Add TypeScript and Python (`base_url="http://127.0.0.1:8787"`) `HarmonySovereignClient` snippets and `GET /v1/swarm/status`.
- [x] **3.16 `src/routes/search-index.json/+server.ts`**: `Qwen 2.5 (1.5B–32B)`, add `'dedicated'`, clarify `node-daemon` + `harmony-node`, update Python/TypeScript SDK summaries.
- [x] **3.17 `static/llms.txt`**: `CUDA 12.6`, `docker-compose.yml` & `docker-compose.sim.yml`, `Light/Balanced/Dedicated`, `1.5B–70B`, `harmony` runtime + `--audit-log-path` / `HARMONY_RECEIPTS_PATH`, `HarmonySovereignClient` scope.
- [x] **3.18 `static/llms-full.txt`**: `1.5B` to `70B`, `CUDA 12.6`, exact presets & model catalog, `harmony` (`node-daemon`) + `harmony-node`, `rag_list_documents(tag?)`, `rag_delete_document(document_id, tag?)`, `HARMONY_API_KEY` in `mcpServers`, `docker compose up -d --build`.
- [x] **3.19 `README.md`**: `swarm_search_knowledge`, `swarm_deep_research`, `harmony` (`node-daemon`) + `harmony-node`, `--audit-log-path` / `HARMONY_RECEIPTS_PATH`, `HARMONY_API_KEY` in `mcpServers`.
- [x] **3.20 `ARCHITECTURE.md`**: Clarify `harmony` (`node-daemon` + `harmony-node`) and `--audit-log-path` / `HARMONY_RECEIPTS_PATH`.

---

## 4. Verification Execution Log

- [x] Confirmed zero legacy `ai-swarm` / `ai_swarm` / `aiharmony` references in `src/`, `static/`, `README.md`, `ARCHITECTURE.md`, and `package.json`.
- [x] Confirmed zero broken over-renamed identifiers, wrong npm/GitHub scopes, or outdated specs (`@harmony/`, `github.com/harmony/`, `ghcr.io/example`, `harmony://`, `/v1/harmony`, `harmony_search_knowledge`, `harmony_deep_research`, `CUDA 12.4`, `token.cache`, `limit?, offset?`, `--preset maximum`, `Qwen2.5-72B`, `qwen2.5-72b`).
- [x] Verified runtime-critical identifiers remain intact (`swarm://`, `/v1/swarm/status`, `swarm_search_knowledge`, `swarm_deep_research`, `@harmony-sovereign/mcp-server`, `@harmony-sovereign/sdk`).
- [x] Ran `pnpm check` (`svelte-check` found 0 errors and 0 warnings) and `pnpm build` (13 routes prerendered into `build/` cleanly).
- [x] Re-scanned `build/` output to confirm zero stale strings in prerendered HTML/JSON/TXT.

