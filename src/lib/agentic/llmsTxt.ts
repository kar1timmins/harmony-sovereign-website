import type { PlatformDownload, PlatformId } from '../downloads';

export interface LlmsReleaseContext {
	releaseVersion: string;
	repoBase: string;
	releaseTagUrl: string;
	sha256sumsUrl: string;
	getPlatformDownload: (id: PlatformId) => PlatformDownload;
}

export function buildLlmsTxt(ctx: LlmsReleaseContext): string {
	const winCpu = ctx.getPlatformDownload('windows-x64');
	const winCuda = ctx.getPlatformDownload('windows-x64-cuda');
	const macArm = ctx.getPlatformDownload('macos-arm64');
	const linuxCpu = ctx.getPlatformDownload('linux-x64');
	const linuxCuda = ctx.getPlatformDownload('linux-x64-cuda');
	const linuxArm = ctx.getPlatformDownload('linux-arm64');
	const macIntel = ctx.getPlatformDownload('macos-intel');

	return `# Harmony

> Pure-Rust peer-to-peer distributed LLM inference, encrypted QUIC mTLS pipeline and layer-sliced tensor parallelism, and privacy-preserving Federated RAG across everyday laptops, mini-PCs, Apple Silicon Macs, and desktop GPUs at $0/mo cloud spend.

Harmony turns heterogeneous local machines into one OpenAI-compatible inference cluster (\`127.0.0.1:8787\`) over zero-CA mutual TLS 1.3 QUIC (\`UDP :7777\`). Nodes shard transformer layers (\`--layers auto\` or explicit \`[start..end)\` spans) using zero-copy 40-byte ASWT activation frames (\`f16\` or \`int8\`) and TurboQuant KV compression (~5x memory savings), while indexing local documents via Tantivy BM25, TurboQuant 3.5-bit vectors, and RAGRoute 64-bit LSH / 2048-bit Bloom summaries. Dual-licensed under AGPL-3.0-only (free for personal home labs, research, and OSS) and COMMERCIAL.md for office or proprietary production use.

## Direct Binary Downloads (${ctx.releaseVersion})

- [GitHub Release (${ctx.releaseVersion})](${ctx.releaseTagUrl}): Prebuilt standalone binaries, CycloneDX SBOMs, Compose bundle, and \`SHA256SUMS.txt\`.
- [SHA256SUMS.txt](${ctx.sha256sumsUrl}): SHA-256 verification checksums for all release assets.
- **Windows x64 (CPU, no Rust toolchain required):** [${winCpu.filename}](${winCpu.downloadUrl})
  - PowerShell one-liner (SHA-256 verified): \`${winCpu.installCommand}\`
- **Windows x64 (NVIDIA CUDA 12.6):** [${winCuda.filename}](${winCuda.downloadUrl})
  - PowerShell one-liner (SHA-256 verified): \`${winCuda.installCommand}\`
- **macOS Apple Silicon (M1–M4):** [${macArm.filename}](${macArm.downloadUrl})
  - Terminal one-liner (SHA-256 verified): \`${macArm.installCommand}\`
- **Linux x86_64 (CPU):** [${linuxCpu.filename}](${linuxCpu.downloadUrl})
  - Terminal one-liner (SHA-256 verified): \`${linuxCpu.installCommand}\`
- **Linux x86_64 (NVIDIA CUDA 12.6):** [${linuxCuda.filename}](${linuxCuda.downloadUrl})
  - Terminal one-liner (SHA-256 verified): \`${linuxCuda.installCommand}\`
- **Linux ARM64:** [${linuxArm.filename}](${linuxArm.downloadUrl})
  - Terminal one-liner (SHA-256 verified): \`${linuxArm.installCommand}\`
- **macOS Intel (source build):** \`${macIntel.installCommand}\`

## Quick CLI Usage

- Interactive 3-step wizard (zero flags): \`./harmony\` (macOS/Linux) or \`.\\harmony.exe\` (Windows PowerShell)
- Scan hardware & rank models: \`./harmony scan --workload coding --preset balanced\`
- Start OpenAI gateway + worker: \`./harmony --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --knowledge-dir ./docs serve\`
- Issue time-bounded join invite: \`./harmony invite --ttl 1h\`
- Rotate gateway API token: \`./harmony --rotate-token\`
- Join another LAN node: \`./harmony --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --bootstrap-peers <HOST>:7777 contribute\`
- Strict air-gapped enclave: \`./harmony --air-gapped --require-model-checksums --candle-model /opt/models/qwen --layers auto serve\`

## Documentation

- [Quickstart & CLI Wizard](https://harmonysovereign.com/quickstart): Zero-flag \`./harmony\` / \`.\\harmony.exe\` setup, \`swarm://\` LAN pairing, and Metal/CUDA Cargo builds.
- [P2P QUIC & Federated RAG Architecture](https://harmonysovereign.com/architecture): Zero-CA mutual TLS 1.3 over QUIC (\`UDP :7777\`), \`CandleSliceBackend\` layer slicing, ASWT wire framing, and RAGRoute silos.
- [Developer Docs Index](https://harmonysovereign.com/docs): Overview of CLI reference, deployment, hardware sizing, QUIC security, MCP v2, and HTTP endpoints.
- [SDKs, MCP v2 & HTTP API](https://harmonysovereign.com/sdks): \`@harmony-sovereign/sdk\`, \`harmony-sovereign\`, \`@harmony-sovereign/mcp-server\`, and OpenAI-compatible gateway endpoints.
- [Configuration, Hardware Sizing & Deploy](https://harmonysovereign.com/configuration): \`~/.harmony/config.toml\` presets, OS RAM / VRAM reserves, Docker Compose, and Kubernetes manifests.
- [Full Capacity & Replica Planner](https://harmonysovereign.com/hardware): Interactive Preset, Quick Fleet, and Mixed-Node shard, replica, memory, and storage planner.
- [Quickstart: Interactive CLI Wizard & Binary Setup](https://harmonysovereign.com/docs/quickstart): Zero-flag wizard, \`~/.harmony/config.toml\` reload, \`swarm://\` pairing, subcommands, and Cargo Metal/CUDA builds.
- [Docker & Docker Compose Deployment](https://harmonysovereign.com/docs/docker): Multi-container local cluster stacks (\`docker-compose.yml\` & \`docker-compose.sim.yml\`), standalone CPU/CUDA containers, and GPU Compose overrides.
- [Kubernetes Cluster Deployment](https://harmonysovereign.com/docs/kubernetes): Gateway Deployment, Worker StatefulSet, headless DNS seed (\`--dns-seed\`), WSL2 hostPath setup, and UDP buffer sysctl tuning.
- [Hardware Sizing & Memory Math](https://harmonysovereign.com/docs/hardware-sizing): 2048 MB OS RAM / 350 MB display VRAM reserves, Light/Balanced/Dedicated presets, \`pipeline_mem_gb = weight_gb * 1.20\`, and model catalog (1.5B–70B).
- [QUIC Transport, mTLS Identity & RAG Privacy](https://harmonysovereign.com/docs/quic-security): CA-less mutual TLS 1.3 (\`PeerId = SHA-256(DER)\`), \`--air-gapped\` (\`HARMONY_AIR_GAPPED=1\`), \`harmony invite --ttl\`, \`--cluster-secret-file\`, \`--api-key-file\`, \`--rotate-token\`, \`--allowed-peers-file\`, \`--http-tls-cert\`/\`--http-tls-key\`, \`--rag-private\`, \`--allow-remote-rag-write\`, \`POST /v1/swarm/peers/{peer_id}/revoke\`, and AGPL-3.0-only / COMMERCIAL.md + Apache-2.0 SDK licensing.
- [MCP v2 Server & Editor Integration](https://harmonysovereign.com/docs/mcp-integration): Stdio and \`/mcp\` Streamable HTTP bridge for Claude Desktop, Cursor, Windsurf, Cline, and VS Code Copilot.
- [OpenAI-Compatible & Swarm HTTP API](https://harmonysovereign.com/docs/api-reference): \`/v1/chat/completions\`, \`/v1/models\`, \`/v1/research/deep\`, \`/v1/rag/*\`, \`/v1/swarm/*\`, \`/.well-known/agent.json\`, \`/v1/a2a/tasks\`, \`/metrics\`, \`/healthz\`, and \`/readyz\`.

## Agentic Workloads & MCP Integration

- **Architecture Flow:** \`User Prompt\` -> \`Harmony Local Inference & Federated RAG\` <-> \`MCP v2 / OpenAI Tool Calls\` -> \`External Web Search / Third-Party APIs / A2A Peers\`.
- **Outbound Function Calling & Third-Party Tools:** Local models served via OpenAI-compatible \`/v1/chat/completions\` (\`@harmony-sovereign/sdk\` or \`harmony-sovereign\` Python) emit structured JSON tool calls to SearXNG, Brave, Tavily, SQL databases, or external MCP servers while keeping private document context local.
- **Inbound MCP v2 & Starlark Deep Research:** Claude Desktop, Cursor, Cline, and Windsurf connect via \`npx -y @harmony-sovereign/mcp-server\` (\`stdio\` or Streamable HTTP \`/mcp\` with \`HARMONY_GATEWAY_URL=http://127.0.0.1:8787\`) to query Federated RAG (\`/v1/rag/query\`) and run sandboxed recursive Starlark research (\`/v1/research/deep\`).
- **A2A & Air-Gapped Sovereignty:** The \`harmony\` runtime (\`node-daemon\` and \`harmony-node\`) makes zero unsolicited outbound network calls by default; explicit tool/agent actions occur at the SDK/MCP gateway layer (\`/.well-known/agent.json\`, \`/v1/a2a/tasks\`) with Ed25519 \`WorkReceipt\` audit logs (\`--audit-log-path\` / \`HARMONY_RECEIPTS_PATH\`).

## Packages & Source

- [PyPI: harmony-sovereign](https://pypi.org/project/harmony-sovereign/): Python SDK (\`pip install harmony-sovereign\`) providing sync/async \`HarmonySovereignClient\` (\`rag\`, \`research\`, \`cluster\`, \`receipts\`).
- [npm: @harmony-sovereign/sdk](https://www.npmjs.com/package/@harmony-sovereign/sdk): TypeScript/JavaScript SDK (\`npm install @harmony-sovereign/sdk\`) providing \`HarmonySovereignClient\` (\`rag\`, \`research\`, \`cluster\`, \`receipts\`).
- [npm: @harmony-sovereign/mcp-server](https://www.npmjs.com/package/@harmony-sovereign/mcp-server): MCP v2 server (\`npx -y @harmony-sovereign/mcp-server\`) exposing \`swarm_search_knowledge\`, \`swarm_deep_research\`, and \`rag_*\` tools.
- [GitHub: harmony-sovereign/harmony](https://github.com/harmony-sovereign/harmony): Pure-Rust inference engine, QUIC runtime, wire protocol, and SDK source repository.

## Optional

- [Full LLM Technical Reference](https://harmonysovereign.com/llms-full.txt): Expanded Markdown specification with full CLI flags, API endpoints, sizing tables, and MCP schemas.
- [Machine-Readable Search Index](https://harmonysovereign.com/search-index.json): Structured JSON index of all Harmony documentation pages and keywords.
- [XML Sitemap](https://harmonysovereign.com/sitemap.xml): Canonical list of all public pages on \`harmonysovereign.com\`.
`;
}

export function buildLlmsFullTxt(ctx: LlmsReleaseContext): string {
	const winCpu = ctx.getPlatformDownload('windows-x64');
	const winCuda = ctx.getPlatformDownload('windows-x64-cuda');
	const macArm = ctx.getPlatformDownload('macos-arm64');
	const linuxCpu = ctx.getPlatformDownload('linux-x64');
	const linuxCuda = ctx.getPlatformDownload('linux-x64-cuda');
	const linuxArm = ctx.getPlatformDownload('linux-arm64');

	return `# Harmony — Complete Technical Reference for LLMs & Agents

> Harmony (\`https://harmonysovereign.com\`) is a pure-Rust peer-to-peer distributed LLM inference engine and federated RAG runtime. It pools heterogeneous laptops, mini-PCs, Apple Silicon Macs, and desktop GPUs over encrypted QUIC mutual TLS 1.3 (\`UDP :7777\`) to serve open-weight models (\`1.5B\` to \`70B\`) via an OpenAI-compatible HTTP gateway (\`127.0.0.1:8787\`) and MCP v2 server with zero cloud data egress.

---

## 1. Packages, Repositories & Installation

- **GitHub Repository:** ${ctx.repoBase}
- **Direct Release Binaries (\`${ctx.releaseVersion}\`):** ${ctx.releaseTagUrl}
  - **Windows x64 (CPU, no Rust toolchain required):** \`${winCpu.downloadUrl}\`
    \`\`\`powershell
    ${winCpu.installCommand}
    \`\`\`
  - **Windows x64 (NVIDIA CUDA 12.6):** \`${winCuda.downloadUrl}\`
  - **macOS Apple Silicon (M1–M4):** \`${macArm.downloadUrl}\`
    \`\`\`bash
    ${macArm.installCommand}
    \`\`\`
  - **Linux x86_64 (CPU):** \`${linuxCpu.downloadUrl}\`
    \`\`\`bash
    ${linuxCpu.installCommand}
    \`\`\`
  - **Linux x86_64 (NVIDIA CUDA 12.6):** \`${linuxCuda.downloadUrl}\`
  - **Linux ARM64:** \`${linuxArm.downloadUrl}\`
  - **Checksums:** \`${ctx.sha256sumsUrl}\`
- **Python SDK (PyPI):** \`harmony-sovereign\` — https://pypi.org/project/harmony-sovereign/
  \`\`\`bash
  pip install harmony-sovereign
  \`\`\`
- **TypeScript / JavaScript SDK (npm):** \`@harmony-sovereign/sdk\` — https://www.npmjs.com/package/@harmony-sovereign/sdk
  \`\`\`bash
  npm install @harmony-sovereign/sdk
  \`\`\`
- **MCP v2 Server (npm):** \`@harmony-sovereign/mcp-server\` — https://www.npmjs.com/package/@harmony-sovereign/mcp-server
  \`\`\`bash
  npx -y @harmony-sovereign/mcp-server
  \`\`\`
- **Rust Source Build (\`crates/node-daemon\`):**
  \`\`\`bash
  cargo build --release                                  # Pure-Rust CPU + QUIC + RAG (no C++/cmake/libclang)
  cargo build --release --features node-daemon/metal      # Apple Silicon Metal GPU kernels
  cargo build --release --features node-daemon/cuda       # NVIDIA CUDA GPU kernels
  cargo install --path crates/node-daemon                # Optional global \`harmony\` binary on PATH
  \`\`\`

---

## 2. Quickstart & Interactive CLI Wizard

Running \`./harmony\` (macOS/Linux after \`chmod +x harmony\`) or \`.\\harmony.exe\` (Windows PowerShell) with zero flags launches the 3-step guided setup:
1. \`[Step 1/3]\` Swarm Role: \`[1] Create a new Swarm (Gateway + Worker)\` or \`[2] Join an existing Swarm (Worker only)\` via \`swarm://<PEER_ID>@<HOST>:<PORT>?token=<HEX_SECRET>\`.
2. \`[Step 2/3]\` Model Weights & Layer Slice: Local Safetensors/GGUF directory or Hugging Face repo ID (\`--hf-model\`), plus \`--layers auto\` or explicit slice (\`0-14\`, \`14-28\`).
3. \`[Step 3/3]\` Resource Allocation: \`Light\`, \`Balanced\`, \`Maximum\`, or custom GB limits saved to \`~/.harmony/config.toml\`.

### CLI Subcommands & Flag Ordering
Shared flags (\`--hf-model\`, \`--candle-model\`, \`--tokenizer-path\`, \`--listen-addr\`, \`--bootstrap-peers\`, \`--contribute-ram-gb\`, \`--contribute-vram-gb\`, \`--knowledge-dir\`) must precede the subcommand (\`serve\` or \`contribute\`). Global flags (\`--layers\`, \`--wire-dtype\`, \`--kv-quant\`, \`--open\`) work before or after.

\`\`\`bash
# 1. Scan local hardware and rank models
./harmony scan --workload coding --preset balanced

# 2. Start OpenAI-compatible gateway + auto-sized worker + dashboard
./harmony --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --knowledge-dir ./docs serve --open

# 3. Join a second machine on your LAN
./harmony --hf-model Qwen/Qwen2.5-14B-Instruct --layers auto --bootstrap-peers 192.168.1.10:7777 contribute

# 4. Explicit local 2-terminal split (macOS/Linux)
./harmony --candle-model ./models/qwen_2_5_7b --tokenizer-path ./models/qwen_2_5_7b/tokenizer.json \\
  --layers 0-14 serve --http-listen-addr 127.0.0.1:8787 --open

./harmony --listen-addr 127.0.0.1:7778 --candle-model ./models/qwen_2_5_7b \\
  --tokenizer-path ./models/qwen_2_5_7b/tokenizer.json --layers 14-28 \\
  --bootstrap-peers 127.0.0.1:7777 contribute

# 5. Single-turn terminal prompt & benchmark
./harmony chat "Explain QUIC mTLS PeerId pinning"
./harmony bench
\`\`\`

---

## 3. Architecture: P2P QUIC Layer-Sliced Parallelism & Wire Protocol

- **Zero-CA Mutual TLS 1.3 over QUIC (\`UDP :7777\`):** Every node generates an Ed25519/TLS leaf certificate (\`~/.harmony/identity.key\`) and derives its \`PeerId\` as the 64-character lowercase SHA-256 hex digest of its DER certificate.
- **Admission, Air-Gap & Revocation:** Mandatory 256-bit admission (\`--cluster-secret-file\`, expiring \`harmony invite --ttl 1h\`), live \`PeerCertVerifier\` allowlist (\`--allowed-peers-file\`), \`POST /v1/swarm/peers/{peer_id}/revoke\` (\`revoked-peers.txt\`), \`--air-gapped\` (\`HARMONY_AIR_GAPPED=1\` blocking HF fetches, UDP beacons, and external DNS), \`--api-key-file\`, \`--rotate-token\`, native \`rustls\` HTTPS (\`--http-tls-cert\`/\`--http-tls-key\`), \`--rag-private\`, and \`--allow-remote-rag-write=false\` default.
- **Discovery:** Default UDP LAN discovery (\`--lan-discovery\`, disable with \`--no-lan-discovery\` or \`--air-gapped\`), and repeatable \`--dns-seed <HOST[:PORT]>\` for Kubernetes or multi-subnet meshes.
- **Layer-Sliced Pipeline Parallelism (\`CandleSliceBackend\`):** Each peer downloads and holds only its half-open transformer layer span \`[start..end)\`. Live \`--rebalance-on-join\` dynamically splits slices when new peers join. Local GGUF models (including MoE such as \`Qwen3-Coder-30B-A3B-Instruct-Q4_K_M.gguf\`) load via \`--candle-model <path-to-gguf>\` alongside \`tokenizer.json\` and \`config.json\` in the same directory, with \`--offload-mode auto\`, \`--moe-split-mode auto\`, \`--moe-cpu-repack auto\`, \`--moe-expert-replicas 2\`, and \`--spillover-policy gpu-preferred\`.
- **ASWT 40-Byte Zero-Copy Wire Framing:** Activations stream between peers with \`--wire-quant fp16|aswt-int8|auto\` (or \`--wire-dtype f16|int8\`).
- **TurboQuant KV Compression:** \`--kv-quant auto\` (default) applies ~5x KV cache compression on CPU workers while keeping GPU stages in FP16.

---

## 4. Hardware Sizing & Supported Model Blueprints

- **OS & Display Reserves:** \`2048 MB\` system RAM reserved across all presets; \`350 MB\` VRAM reserved on primary discrete GPU for display compositing.
- **Presets:**
  - \`light\`: 25% free RAM, 50% usable VRAM (background-safe)
  - \`balanced\`: 50% free RAM, 85% usable VRAM (CLI default; 80% in wizard)
  - \`dedicated\`: 80% free RAM, 100% usable VRAM (dedicated nodes/homelab towers; wizard \`Maximum\` uses 75% / 90%)
- **Pipeline Memory Formula:** \`pipeline_mem_gb = weight_gb * 1.20\` (weights + activation buffers + KV overhead).

| Model ID | Working Footprint | Layers | Min per Node |
| --- | --- | --- | --- |
| \`Qwen/Qwen2.5-Coder-1.5B-Instruct\` | 1.1 GB | 28L | 1.5 GB |
| \`Qwen/Qwen2.5-3B-Instruct\` | 2.2 GB | 36L | 2.0 GB |
| \`Qwen/Qwen2.5-7B-Instruct\` | 5.2 GB | 28L | 3.0 GB |
| \`fdtn-ai/Foundation-Sec-8B-Instruct\` | 5.5 GB | 32L | 3.5 GB |
| \`Qwen/Qwen2.5-14B-Instruct\` | 9.0 GB | 48L | 4.0 GB |
| \`mistralai/Devstral-Small-2505\` | 14.5 GB | 40L | 6.0 GB |
| \`Qwen/Qwen2.5-32B-Instruct\` | 19.5 GB | 64L | 6.0 GB |
| \`Qwen/Qwen2.5-Coder-32B-Instruct\` | 19.5 GB | 64L | 6.0 GB |
| \`meta-llama/Llama-3.3-70B-Instruct\` | 42.5 GB | 80L | 8.0 GB |

---

## 5. Agentic Workloads & MCP Integration (MCP v2, A2A & Tool Calling)

- **Architecture Flow:** \`User Prompt\` -> \`Harmony Local Inference & Federated RAG\` <-> \`MCP v2 / OpenAI Tool Calls\` -> \`External Web Search / Third-Party APIs / A2A Peers\`.
- **Outbound Function Calling & Third-Party Tools:** Via OpenAI-compatible \`POST /v1/chat/completions\` with \`@harmony-sovereign/sdk\` or \`harmony-sovereign\` (Python), local models generate structured JSON tool calls to connect to web search providers (\`SearXNG\`, \`Brave\`, \`Tavily\`), SQL databases, or external MCP servers while private documents remain inside the local mesh.
- **Inbound MCP v2 & Starlark Deep Research:** External IDEs and coding agents (\`Claude Desktop\`, \`Cursor\`, \`Cline\`, \`Windsurf\`) connect via \`npx -y @harmony-sovereign/mcp-server\` (\`stdio\` or Streamable HTTP \`/mcp\`) to query Federated RAG (\`POST /v1/rag/query\`) and execute sandboxed recursive Starlark research workflows (\`POST /v1/research/deep\`).
- **Agent-to-Agent (A2A) & Air-Gapped Boundaries:** The core \`harmony\` daemon (\`node-daemon\`) and embeddable \`harmony-node\` crate make zero unsolicited outbound network calls by default, preserving air-gapped sovereignty. Controlled external tool access happens explicitly at the SDK/MCP gateway layer (\`GET /.well-known/agent.json\`, \`POST /v1/a2a/tasks\`) with Ed25519 \`WorkReceipt\` audit logs (\`--audit-log-path\` / \`HARMONY_RECEIPTS_PATH\`).
- **Local Silo Privacy:** Documents indexed via \`--knowledge-dir\` never leave their host machine. Peers advertise compact RAGRoute summaries (64-bit LSH centroids + 2048-bit lexical Bloom filters) combining Tantivy BM25 lexical scoring with TurboQuant 3.5-bit semantic vectors and BLAKE3 deduplication.
- **MCP v2 Tools (\`@harmony-sovereign/mcp-server\`):**
  - \`swarm_search_knowledge(query, top_k, document_ids?)\`: LSH-routed federated BM25 + vector search with peer attributions.
  - \`swarm_deep_research(question, max_iterations, document_ids?)\`: Distributed Starlark recursive sub-query decomposition.
  - \`rag_ingest_document(filename, content | content_base64, tags?)\`: Upload and BLAKE3-deduplicate documents into the mesh.
  - \`rag_list_documents(tag?)\`: List ingested documents, chunk counts, and tags (optional tag filter).
  - \`rag_delete_document(document_id, tag?)\`: Delete a document from the RAG corpus or detach a single tag.

\`\`\`json
{
  "mcpServers": {
    "harmony": {
      "command": "npx",
      "args": ["-y", "@harmony-sovereign/mcp-server"],
      "env": {
        "HARMONY_GATEWAY_URL": "http://127.0.0.1:8787",
        "HARMONY_API_KEY": "optional-bearer-token"
      }
    }
  }
}
\`\`\`

---

## 6. Docker & Kubernetes Deployment

\`\`\`bash
# Default multi-container cluster stack (MockBackend out of the box; pass -f docker-compose.sim.yml when MODEL_DIR weights are present)
cp .env.example .env && docker compose up -d --build
curl http://127.0.0.1:8000/v1/models

# Kubernetes deployment (persistent API key + gateway HTTPS TLS)
kubectl create secret generic harmony-cluster --from-literal=cluster-secret="$(openssl rand -hex 32)" --from-literal=api-key="$(openssl rand -hex 32)"
kubectl create secret tls harmony-gateway-tls --cert=/path/to/tls.crt --key=/path/to/tls.key
kubectl apply -k deploy/k8s/
kubectl port-forward svc/harmony-gateway 8000:80
\`\`\`

---

## 7. OpenAI-Compatible & Swarm HTTP API (\`127.0.0.1:8787\`)

- \`GET /v1/models\` — List loaded model and hot-swappable LoRA / DoRA adapters.
- \`POST /v1/chat/completions\` — OpenAI chat completions (SSE streaming, tool calling, \`response_format\` grammar masking, \`<base-model>:<adapter>\` LoRA routing).
- \`POST /v1/research/deep\` — Starlark recursive sub-query planner over federated RAG (JSON and SSE).
- \`POST /v1/rag/documents\` — Multipart or JSON document ingestion (\`content\` / \`content_base64\`).
- \`GET /v1/rag/documents\` — List indexed documents.
- \`DELETE /v1/rag/documents/{id}\` — Delete indexed document.
- \`POST /v1/rag/query\` — Hybrid BM25 + TurboQuant federated retrieval.
- \`GET /v1/swarm/status\` — Connected peers, assigned layer spans, \`air_gapped\` flag, and pipeline coverage.
- \`GET /v1/swarm/recommend\` — Ranked \`SetupRecommendation\` blueprints for the live cluster.
- \`POST /v1/swarm/profile\` — Persist \`node-profile.json\` workload or donation preset settings.
- \`POST /v1/swarm/peers/{peer_id}/revoke\` — Permanently revoke a peer across TLS handshakes, active QUIC sessions, and \`revoked-peers.txt\`.
- \`POST /v1/swarm/token/rotate\` — Rotate the 256-bit Bearer API token (requires \`X-Harmony-Action: rotate-token\` and same-origin check).
- \`GET /.well-known/agent.json\` — Agent2Agent (A2A) capability card (Bearer-gated under \`--air-gapped\` or \`--require-auth-agent-card\`).
- \`POST /v1/a2a/tasks\` & \`GET /v1/a2a/tasks/{id}\` — Asynchronous Agent2Agent task submission and inspection.
- \`GET /metrics\`, \`GET /healthz\` & \`GET /readyz\` — Prometheus exposition, liveness probe, and unauthenticated Kubernetes pipeline readiness probe.

---

## 8. Dual Licensing & Governance

- **Core Runtime (Home, Research & Open Source):** \`AGPL-3.0-only\` (\`LICENSE-AGPL\`) — free forever for personal home labs, individual developers, research, and AGPL-compatible open-source projects.
- **Permissive SDKs, MCP & Wire Protocol:** \`Apache-2.0\` (\`sdks/LICENSE-APACHE\`) — \`protocol\`, \`harmony-node\`, \`@harmony-sovereign/sdk\`, \`harmony-sovereign\` (Python), and \`@harmony-sovereign/mcp-server\` carry zero copyleft obligations for proprietary applications.
- **Office & Enterprise:** \`COMMERCIAL.md\` — commercial exemption for corporate, office, and proprietary production deployments of the core runtime without network-copyleft source disclosure, plus SSO/OIDC/SAML, PKCS#11/HSM keys, FinOps export, and SLAs.
- **Documentation & Discovery Links:**
  - Website: https://harmonysovereign.com/
  - Hardware Planner: https://harmonysovereign.com/hardware
  - Docs: https://harmonysovereign.com/docs
  - Sitemap: https://harmonysovereign.com/sitemap.xml
  - Search Index: https://harmonysovereign.com/search-index.json
`;
}
