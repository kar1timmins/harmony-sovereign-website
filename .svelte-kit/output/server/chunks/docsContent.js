const DOC_PAGES = [
  {
    slug: "quickstart",
    title: "Quickstart: Interactive CLI Wizard & Binary Setup",
    shortTitle: "Quickstart",
    summary: "Launch the binary with zero flags (./harmony or .\\harmony.exe) to scan hardware, save ~/.harmony/config.toml, pair a second machine via swarm://, or run explicit subcommands.",
    sections: [
      {
        heading: "1. Running the binary (Windows PowerShell, macOS & Linux)",
        paragraphs: [
          "PowerShell and Unix shells do not execute binaries in the current directory unless prefixed with .\\ (Windows) or ./ (macOS/Linux). Use the exact path for your setup below to avoid CommandNotFoundException."
        ],
        table: {
          columns: ["Environment", "Exact Command"],
          rows: [
            ["Windows (PowerShell — downloaded release)", ".\\harmony.exe"],
            ["Windows (PowerShell — built from source)", ".\\target\\release\\harmony.exe"],
            ["macOS / Linux (after chmod +x harmony)", "./harmony"],
            ["Global PATH install (optional, any directory)", "cargo install --path crates/node-daemon"]
          ]
        },
        code: {
          label: "First Launch by OS",
          snippet: "# Windows PowerShell (downloaded release)\n.\\harmony.exe\n\n# Windows PowerShell (source build)\n.\\target\\release\\harmony.exe\n\n# macOS / Linux\nchmod +x harmony && ./harmony"
        }
      },
      {
        heading: "2. Zero-flag wizard & saved config reload",
        paragraphs: [
          "Running ./harmony or .\\harmony.exe with zero flags opens the 3-step guided setup: [Step 1/3] Swarm Role, [Step 2/3] Model Weights & Layer Slice, and [Step 3/3] Resource Allocation. It writes ~/.harmony/identity.key, cluster.secret, ~/.harmony/node-profile.json, and ~/.harmony/config.toml.",
          "On subsequent launches, press [Enter] to reload ~/.harmony/config.toml immediately, press [r] to reconfigure, or run ./harmony setup (or .\\harmony.exe setup)."
        ]
      },
      {
        heading: "3. Pairing extra machines & testing two terminals locally",
        paragraphs: [
          "The host prints === Harmony Sovereign Ready === with a copyable Join URI: swarm://<PEER_ID>@<HOST>:<PORT>?token=<HEX_SECRET>. Run the binary on a second laptop, choose [2] Join an existing Swarm (Worker only), and paste that URI.",
          "If UDP :7777 is already bound (such as running two terminals on one machine), harmony automatically steps to 7778+ and isolates keys per port in ~/.harmony/identity-<PORT>.key."
        ],
        code: {
          label: "Explicit Local Multi-Node Split (0-14 & 14-28)",
          snippet: "# Terminal 1 (macOS/Linux): Gateway + layers 0-14 (--open launches dashboard)\n./harmony --candle-model ./models/qwen_2_5_7b --tokenizer-path ./models/qwen_2_5_7b/tokenizer.json \\\n  --layers 0-14 serve --http-listen-addr 127.0.0.1:8787 --open\n\n# Terminal 2 (macOS/Linux): Worker on port 7778 hosting layers 14-28\n./harmony --listen-addr 127.0.0.1:7778 --candle-model ./models/qwen_2_5_7b \\\n  --tokenizer-path ./models/qwen_2_5_7b/tokenizer.json --layers 14-28 \\\n  --bootstrap-peers 127.0.0.1:7777 contribute"
        }
      },
      {
        heading: "4. CLI subcommands & flag ordering rule",
        paragraphs: [
          "Shared flags such as --hf-model, --candle-model, --tokenizer-path, --listen-addr, --bootstrap-peers, --contribute-ram-gb, --contribute-vram-gb, and --knowledge-dir must precede the subcommand (serve or contribute). Global flags (--layers, --wire-dtype, --kv-quant, --open) work before or after."
        ],
        table: {
          columns: ["Subcommand", "Purpose"],
          rows: [
            ["./harmony (or .\\harmony.exe)", "Zero-flag interactive wizard (or [Enter] reload from ~/.harmony/config.toml)"],
            ["./harmony serve --open", "Start OpenAI-compatible gateway (:8787) and open /dashboard"],
            ["./harmony contribute", "Join an existing swarm and host an assigned or auto-sized layer slice"],
            ["./harmony scan", "Probe local RAM/VRAM/GPUs and rank models for your cluster"],
            ["./harmony setup", "Re-run the 3-step guided configuration wizard"],
            ["./harmony invite --ttl 1h", "Generate an expiring signed swarm:// join URI without sharing raw cluster.secret"],
            ["./harmony --rotate-token", "Rotate the 256-bit gateway Bearer API token in node-profile.json"],
            ['./harmony chat "text"', "Ask one question directly from the terminal"],
            ["./harmony bench", "Measure throughput, TTFT, and wire bandwidth savings"]
          ]
        }
      },
      {
        heading: "5. Pure-Rust builds, local GGUF/MoE & optional GPU kernels",
        paragraphs: [
          "The default pure-Rust CandleSliceBackend requires no C++, cmake, or libclang. Optional Cargo features enable Apple Metal or NVIDIA CUDA kernels, and cargo install --path crates/node-daemon installs harmony globally on your PATH.",
          "To run local GGUF models—including MoE checkpoints such as Qwen3-Coder-30B-A3B-Instruct-Q4_K_M.gguf—place tokenizer.json and config.json in the same directory as the .gguf file and pass --candle-model <path-to-gguf>. CandleSliceBackend uses a device-aware MoeLayer::expert_cache (preventing Q4_K_M tensor math: Invalid storage errors), clamps non-CUDA layers to CPU-only, and reports structured layer/op/device error context."
        ],
        code: {
          label: "Local GGUF MoE & Cargo Feature Builds",
          snippet: "# Local GGUF MoE with offload, repack, and ASWT INT8 wire quantization\n./harmony --candle-model /var/lib/harmony-models/Qwen3-Coder-30B-A3B-Instruct-Q4_K_M.gguf \\\n  --offload-mode auto --moe-split-mode auto --moe-cpu-repack auto --moe-expert-replicas 2 \\\n  --wire-quant aswt-int8 --spillover-policy gpu-preferred --no-lan-discovery \\\n  --layers auto serve --http-listen-addr 127.0.0.1:8787\n\ncargo build --release                                  # Pure-Rust CPU + QUIC + RAG\ncargo build --release --features node-daemon/metal      # Apple Silicon GPU\ncargo build --release --features node-daemon/cuda       # NVIDIA CUDA kernels\ncargo install --path crates/node-daemon                # Optional global `harmony` on PATH"
        }
      }
    ]
  },
  {
    slug: "docker",
    title: "Docker & Docker Compose Deployment",
    shortTitle: "Docker & Compose",
    summary: "Run a multi-container local Harmony cluster stack or deploy individual gateway and GPU worker containers with mounted model weights and RAG volumes.",
    sections: [
      {
        heading: "1. Multi-container Compose stacks (docker-compose.yml & docker-compose.sim.yml)",
        paragraphs: [
          "The default docker-compose.yml stack runs out of the box with MockBackend (plus Prometheus on :9090 and Grafana on :3000) when ./models is empty, while docker-compose.sim.yml spins up two isolated layer-sliced workers (worker-1 holding 0-14, worker-2 holding 14-28) plus an HTTP gateway on :8000 backed by real local weights from MODEL_DIR (default ./models/qwen_2_5_1_5).",
          'Configure MODEL_DIR and a strong HARMONY_CLUSTER_SECRET (never a placeholder like "change-me", which the node rejects) in .env before launching.'
        ],
        code: {
          label: ".env + Compose Stacks",
          snippet: "cp .env.example .env\n# Default stack (MockBackend out of the box, plus Prometheus :9090 & Grafana :3000)\ndocker compose up -d --build\ncurl http://127.0.0.1:8000/v1/models\n\n# Real-weight 3-node bridge simulation (requires MODEL_DIR, default ./models/qwen_2_5_1_5)\ndocker compose -f docker-compose.sim.yml up -d --build"
        }
      },
      {
        heading: "2. Single-container Gateway & Worker commands",
        paragraphs: [
          "Expose TCP 8787 (HTTP API & dashboard) and UDP 7777 (QUIC mesh) when running standalone containers. Mount local weights read-only at /models and persist Tantivy RAG indexes plus identity keys in /var/lib/harmony."
        ],
        code: {
          label: "Standalone Gateway & GPU Worker",
          snippet: 'export HARMONY_CLUSTER_SECRET="$(openssl rand -hex 32)"\n\n# Gateway container (official multi-arch CPU image)\ndocker run --rm -p 8787:8787 -p 7777:7777/udp \\\n  -v "$PWD/models:/models:ro" -v harmony-data:/var/lib/harmony \\\n  -e HARMONY_CLUSTER_SECRET="$HARMONY_CLUSTER_SECRET" \\\n  ghcr.io/harmony-sovereign/harmony:latest \\\n  --listen-addr 0.0.0.0:7777 --candle-model /models --tokenizer-path /models/tokenizer.json \\\n  --layers auto --data-dir /var/lib/harmony serve --http-listen-addr 0.0.0.0:8787\n\n# Build & run GPU Worker container (--gpus all, CUDA kernels)\ndocker build --build-arg FEATURES=compute-plane/cuda -t harmony:cuda .\ndocker run --rm --gpus all -p 7777:7777/udp \\\n  -v "$PWD/models:/models:ro" -v harmony-hf:/var/lib/harmony/.cache/huggingface \\\n  -e HARMONY_CLUSTER_SECRET="$HARMONY_CLUSTER_SECRET" \\\n  harmony:cuda \\\n  --listen-addr 0.0.0.0:7777 --candle-model /models --layers auto \\\n  --bootstrap-peers 192.168.1.10:7777 contribute'
        }
      },
      {
        heading: "3. Production GPU Compose override",
        paragraphs: [
          "For multi-GPU Docker hosts, layer deploy/compose/docker-compose.gpu.yml on top of docker-compose.yml with --build to build CUDA worker images and pass NVIDIA devices cleanly."
        ],
        code: {
          label: "GPU Compose Stack",
          snippet: "docker compose -f docker-compose.yml -f deploy/compose/docker-compose.gpu.yml up -d --build"
        }
      }
    ]
  },
  {
    slug: "kubernetes",
    title: "Kubernetes Cluster Deployment",
    shortTitle: "Kubernetes",
    summary: "Deploy a Harmony Gateway Deployment, StatefulSet Workers, headless DNS seed service, cluster secrets, and local WSL2 hostPath mounts.",
    sections: [
      {
        heading: "1. Core manifests, HTTPS gateway TLS & persistent API key",
        paragraphs: [
          "The deploy/k8s/ directory provides a Gateway Deployment (deploy/k8s/gateway-deployment.yaml), a Worker StatefulSet (deploy/k8s/worker-statefulset.yaml) pinned to --hf-revision 2e1fd397ee46e1388853d2af2c993145b0f1098a for Qwen/Qwen2.5-Coder-1.5B-Instruct, and a headless UDP service for --dns-seed harmony-headless.default.svc.cluster.local:7777.",
          "Store both the QUIC admission secret (cluster-secret) and persistent HTTP Bearer token (api-key, optional: false) in the harmony-cluster Secret so restarts preserve your saved browser localStorage token without --rotate-token. Mount the required harmony-gateway-tls Secret at /var/run/secrets/harmony-tls (--http-tls-cert / --http-tls-key) with scheme: HTTPS on /healthz and /readyz probes."
        ],
        code: {
          label: "Create Secrets & Apply Kustomize",
          snippet: `kubectl create secret generic harmony-cluster \\
  --from-literal=cluster-secret="$(openssl rand -hex 32)" \\
  --from-literal=api-key="$(openssl rand -hex 32)"

kubectl create secret tls harmony-gateway-tls \\
  --cert=/path/to/tls.crt --key=/path/to/tls.key

kubectl apply -k deploy/k8s/

# Retrieve persisted API key
kubectl get secret harmony-cluster -o jsonpath='{.data.api-key}' | base64 -d`
        }
      },
      {
        heading: "2. Local Docker Desktop WSL2 hostPath & port-forwarding",
        paragraphs: [
          "When testing on Docker Desktop Kubernetes under Windows/WSL2, deploy/k8s-local/apply.ps1 maps MODEL_DIR to /run/desktop/mnt/host/<drive>/... so pods mount your host weights without copying multi-gigabyte files.",
          "Forward the Gateway service to access the OpenAI API and dashboard locally on port 8000."
        ],
        code: {
          label: "Local K8s Apply & Port-Forward",
          snippet: "# Render & apply WSL2 hostPath manifests from .env\n./deploy/k8s-local/apply.ps1 -Action apply\n\n# Forward Gateway HTTP service to localhost:8000\nkubectl port-forward svc/harmony-gateway 8000:80"
        }
      },
      {
        heading: "3. Optional Linux sysctl UDP buffer tuning DaemonSet",
        paragraphs: [
          "QUIC transport requests 16 MiB UDP socket buffers. On Linux clusters with strict kernel defaults, apply deploy/k8s-local/host-network-sysctl-daemonset.example.yaml to raise net.core.rmem_max and wmem_max across worker nodes."
        ],
        code: {
          label: "Apply Optional UDP Sysctl DaemonSet",
          snippet: "kubectl apply -f deploy/k8s-local/host-network-sysctl-daemonset.example.yaml"
        }
      },
      {
        heading: "4. Hybrid K3s + Windows Multi-GPU workflow & known limitations",
        paragraphs: [
          "K3s Gateway (harmony-gateway) serves the QUIC mesh (:7777) and HTTPS/HTTP API & dashboard (:8787, /readyz, /v1/swarm/status, /v1/models, /v1/chat/completions), loading local GGUF weights from its PVC. K3s CPU Worker (harmony-worker) mounts /var/lib/harmony-models read-only with a unique mountPath (remove any conflicting /models mount before patching) and acts as a CPU worker or Standby peer when GPUs cover all layers.",
          "Windows Multi-GPU workers run one harmony.exe process per GPU using distinct --listen-addr ports (7777, 7778), separate --data-dir paths, --gpu-index 0 / --gpu-index 1, --no-lan-discovery, and MoE/offload flags (--offload-mode auto --moe-split-mode auto --moe-cpu-repack auto --moe-expert-replicas 2 --wire-quant aswt-int8 --spillover-policy gpu-preferred).",
          "Startup order with --rebalance-on-join=false: (1) Start/restart harmony-gateway (with harmony-worker scaled to 0 if you want GPUs to lead); (2) start the Windows GPU workers and wait for connected to bootstrap peer; (3) scale harmony-worker to 1 once GPU workers are connected so plan_epoch=1 converges cleanly with overlaps=0, gaps=0.",
          "Known limitations: On multi-GPU hosts, automatic VRAM pledging currently sums free VRAM across detected GPUs even when targeting a single --gpu-index (tune balance with manual --layers ranges or --contribute-vram-gb if needed). Peers that initially join as Standby under --rebalance-on-join=false may need a restart to pick up a later plan_epoch assignment after a coordinator replan."
        ],
        code: {
          label: "Verify Hybrid Cluster & Scale-to-Zero",
          snippet: `# Confirm converged Cluster Plan Table & verify gateway endpoints
kubectl logs deploy/harmony-gateway | grep -A 8 "Cluster Plan Table"
curl -kfsS https://127.0.0.1:8787/readyz
curl -kfsS -H "Authorization: Bearer <API_KEY>" https://127.0.0.1:8787/v1/swarm/status
curl -kfsS -H "Authorization: Bearer <API_KEY>" -H "Content-Type: application/json" \\
  https://127.0.0.1:8787/v1/chat/completions \\
  -d '{"model":"swarm-auto","max_tokens":32,"messages":[{"role":"user","content":"ping"}]}'

# Scale cluster to zero when idle
kubectl scale deploy/harmony-gateway --replicas=0
kubectl scale statefulset/harmony-worker --replicas=0`
        }
      }
    ]
  },
  {
    slug: "hardware-sizing",
    title: "Hardware Sizing & Memory Math",
    shortTitle: "Hardware Sizing",
    summary: "How harmony scan reserves OS and display memory, calculates Light/Balanced/Dedicated budgets, and sizes 1, 2 (HA), or 3+ pipeline replicas.",
    sections: [
      {
        heading: "1. OS & primary GPU display reserves",
        paragraphs: [
          "The scanner keeps 2048 MB of system RAM untouched across all presets so background daemons and desktop apps remain responsive. On the primary discrete GPU, 350 MB of VRAM is reserved for display compositing."
        ],
        table: {
          columns: ["Preset", "RAM Share", "Usable VRAM Share", "Intended Use"],
          rows: [
            ["light", "25% free RAM", "50% usable VRAM", "Background-safe during active desktop work"],
            ["balanced", "50% free RAM", "85% usable VRAM (80% in wizard)", "Default CLI setting (after 2048 MB OS & 350 MB display reserves)"],
            ["dedicated", "80% free RAM (75% in wizard Maximum)", "100% usable VRAM (90% in wizard)", "Dedicated nodes, mini-PCs, and homelab towers (--preset dedicated)"]
          ]
        }
      },
      {
        heading: "2. Pipeline memory & replica tiers",
        paragraphs: [
          "Each model blueprint requires pipeline_mem_gb = weight_gb * 1.20 across the cluster to cover weights, activation buffers, and KV overhead. With --kv-quant auto (the default), CPU workers apply TurboQuant (~5× KV compression) while GPU stages keep attention in FP16.",
          "Wire activations default to --wire-dtype f16 (50% wire bandwidth saved vs FP32). Over slower WAN links, pass --wire-dtype int8 to cut activation payloads by ~75%."
        ],
        table: {
          columns: ["Model", "Working Footprint", "Layers", "Min per Node"],
          rows: [
            ["Qwen/Qwen2.5-Coder-1.5B-Instruct", "1.1 GB", "28L", "1.5 GB"],
            ["Qwen/Qwen2.5-3B-Instruct", "2.2 GB", "36L", "2.0 GB"],
            ["Qwen/Qwen2.5-7B-Instruct", "5.2 GB", "28L", "3.0 GB"],
            ["fdtn-ai/Foundation-Sec-8B-Instruct", "5.5 GB", "32L", "3.5 GB"],
            ["Qwen/Qwen2.5-14B-Instruct", "9.0 GB", "48L", "4.0 GB"],
            ["mistralai/Devstral-Small-2505", "14.5 GB", "40L", "6.0 GB"],
            ["Qwen/Qwen2.5-32B-Instruct", "19.5 GB", "64L", "6.0 GB"],
            ["Qwen/Qwen2.5-Coder-32B-Instruct", "19.5 GB", "64L", "6.0 GB"],
            ["meta-llama/Llama-3.3-70B-Instruct", "42.5 GB", "80L", "8.0 GB"]
          ]
        }
      }
    ]
  },
  {
    slug: "quic-security",
    title: "QUIC Transport, mTLS Identity & RAG Privacy",
    shortTitle: "QUIC & Security",
    summary: "CA-less mutual TLS 1.3 authentication, cluster admission controls, DNS/LAN discovery, and private federated document routing.",
    sections: [
      {
        heading: "1. CA-less mutual TLS 1.3 (PeerId = SHA-256 of DER)",
        paragraphs: [
          "Each node generates a self-signed TLS 1.3 certificate and derives its PeerId as the 64-character lowercase SHA-256 hex digest of its leaf DER certificate. No central certificate authority is required.",
          "When dialing --bootstrap-peers <peer-id>@<host:port>, the transport pins the remote certificate digest and aborts immediately if an unexpected identity answers."
        ],
        code: {
          label: "Pinned Cluster Admission & HTTPS (Secret Files)",
          snippet: "./harmony \\\n  --cluster-secret-file /etc/harmony/cluster.secret \\\n  --allowed-peers-file /etc/harmony/allowed-peers.txt \\\n  --api-key-file /etc/harmony/api.key \\\n  --http-tls-cert /etc/harmony/gateway.crt \\\n  --http-tls-key /etc/harmony/gateway.key \\\n  --rate-limit-rpm 120 \\\n  serve"
        }
      },
      {
        heading: "2. Air-Gap Mode, Expiring Invites, Live Revocation & RAG Isolation",
        paragraphs: [
          "Pass --air-gapped (or set HARMONY_AIR_GAPPED=1) to enforce strict offline enclave operation: blocks Hugging Face HTTP fetches, disables UDP LAN discovery beacons, restricts model providers to local-filesystem local-mirror, rejects external --dns-seed resolution, gates GET /.well-known/agent.json behind Bearer auth, and defaults --rag-private=true.",
          "Issue time-bounded invites via harmony invite --ttl 1h (swarm://...?exp=<UNIX>&sig=<BLAKE3>) so workers can join without exposing raw cluster.secret. Revoke compromised peers live via POST /v1/swarm/peers/{peer_id}/revoke (persisted to revoked-peers.txt and checked inside the TLS handshake), and rotate the gateway Bearer token at any time with harmony --rotate-token.",
          "Documents indexed via --knowledge-dir stay on their owning host. Remote QUIC mutations are disabled by default (--allow-remote-rag-write=false), --rag-private + --rag-allowed-peers enforce read ACLs, and retrieved chunks are wrapped in <untrusted_context> XML tags with special-token neutralization."
        ]
      },
      {
        heading: "3. Discovery & Federated RAG Silo Privacy",
        paragraphs: [
          "On private or loopback listen addresses, nodes emit UDP LAN discovery beacons by default (--lan-discovery; disable with --no-lan-discovery). For multi-subnet or Kubernetes deployments, pass repeatable --dns-seed <HOST[:PORT]> flags.",
          "Peers advertise compact RAGRoute summaries (64-bit LSH centroids and 2048-bit lexical Bloom filters) so only relevant silos are queried, combining Tantivy BM25 and TurboQuant 3.5-bit vectors."
        ]
      },
      {
        heading: "4. Dual Licensing & Governance (AGPL-3.0-only + COMMERCIAL.md)",
        paragraphs: [
          "The harmony runtime (node-daemon, compute-plane, latency-engine) is free for personal home labs, individual developers, research, and open-source projects under LICENSE-AGPL (AGPL-3.0-only): https://github.com/harmony-sovereign/harmony/blob/main/LICENSE-AGPL. The wire protocol (protocol), embeddable contributor crate (harmony-node), TypeScript/Python SDKs, and MCP server are permissively licensed under Apache-2.0 (LICENSE-APACHE).",
          "Commercial, office, or corporate production deployments that do not disclose network-service source under AGPL-3.0 require a Commercial License under COMMERCIAL.md (https://github.com/harmony-sovereign/harmony/blob/main/COMMERCIAL.md). Upstream contributions follow CLA.md (https://github.com/harmony-sovereign/harmony/blob/main/CLA.md). Open-weight models loaded by users (e.g. Qwen 2.5, Llama 3.3) retain their own upstream licenses."
        ]
      }
    ]
  },
  {
    slug: "mcp-integration",
    title: "MCP v2 Server & Editor Integration",
    shortTitle: "MCP Integration",
    summary: "Connect Claude Desktop, Cursor, Windsurf, Cline, or VS Code Copilot to your local Harmony gateway via @harmony-sovereign/mcp-server.",
    sections: [
      {
        heading: "1. Exposed MCP tools (Apache-2.0)",
        paragraphs: [
          "The official @harmony-sovereign/mcp-server package bridges your AI coding assistant to your private federated RAG corpus and recursive Starlark deep-research engine over stdio or Streamable HTTP (/mcp)."
        ],
        table: {
          columns: ["MCP Tool", "Parameters", "Behavior"],
          rows: [
            ["swarm_search_knowledge", "query, top_k? (1..32, default 5), document_ids?", "LSH-routed federated BM25 + vector search with peer attributions"],
            ["swarm_deep_research", "question, max_iterations? (1..5, default 3), document_ids?", "Distributed Starlark recursive sub-query decomposition"],
            ["rag_ingest_document", "filename, content | content_base64, tags?", "Upload and BLAKE3-deduplicate a document into the mesh"],
            ["rag_list_documents", "tag?", "List ingested documents, chunk counts, and tags (optional tag filter)"],
            ["rag_delete_document", "document_id, tag?", "Delete a document or detach a single tag without removing shared content"]
          ]
        }
      },
      {
        heading: "2. Claude Desktop / Cursor / VS Code configuration",
        paragraphs: [
          "Point HARMONY_GATEWAY_URL at your running node (http://127.0.0.1:8787 for bare-metal serve, or http://127.0.0.1:8000 for Docker Compose). Optionally set HARMONY_API_KEY if your gateway enforces Bearer authentication."
        ],
        code: {
          label: "mcpServers JSON",
          snippet: '{\n  "mcpServers": {\n    "harmony": {\n      "command": "npx",\n      "args": ["-y", "@harmony-sovereign/mcp-server"],\n      "env": {\n        "HARMONY_GATEWAY_URL": "http://127.0.0.1:8787",\n        "HARMONY_API_KEY": "optional-bearer-token"\n      }\n    }\n  }\n}'
        }
      },
      {
        heading: "3. Outbound tool calling & air-gapped sovereignty",
        paragraphs: [
          "The core harmony daemon (node-daemon) and embeddable harmony-node contributor crate make zero unsolicited outbound network calls by default—keeping weights, KV caches, and --knowledge-dir indexes air-gapped on your LAN. Pass --audit-log-path on the gateway to emit Ed25519-signed WorkReceipt JSONL records verifiable offline via HARMONY_RECEIPTS_PATH.",
          "When workflows need live web search (SearXNG, Brave, Tavily), SQL databases, or external SaaS APIs, local models emit structured OpenAI JSON tool calls on POST /v1/chat/completions that your @harmony-sovereign/sdk or harmony-sovereign orchestrator executes explicitly at the gateway boundary."
        ]
      }
    ]
  },
  {
    slug: "api-reference",
    title: "OpenAI-Compatible & Harmony HTTP API",
    shortTitle: "API Reference",
    summary: "Drop-in OpenAI endpoints alongside federated RAG ingestion, Starlark deep research, A2A task endpoints, and Prometheus metrics.",
    sections: [
      {
        heading: "1. Inference & OpenAI compatibility",
        paragraphs: [
          "The gateway listens on 127.0.0.1:8787 by default (or :8000 in Docker Compose). Pass --api-key or HARMONY_API_KEY to enforce Bearer authentication."
        ],
        endpoints: [
          {
            method: "GET",
            path: "/v1/models",
            summary: "List active loaded model and hot-swappable LoRA / DoRA adapters."
          },
          {
            method: "POST",
            path: "/v1/chat/completions",
            summary: "OpenAI chat completions with SSE streaming, tool calling, response_format grammar masking, and <base-model>:<adapter> LoRA routing."
          },
          {
            method: "POST",
            path: "/v1/research/deep",
            summary: "Starlark recursive sub-query planner over federated RAG (supports JSON and SSE streaming)."
          }
        ]
      },
      {
        heading: "2. Document management, cluster health & A2A",
        paragraphs: [
          "Upload Markdown, text, source code, PDF, image, or audio payloads with automatic BLAKE3 deduplication and zstd compression."
        ],
        endpoints: [
          {
            method: "POST",
            path: "/v1/rag/documents",
            summary: "Ingest multipart or JSON (content / content_base64) documents into the local mesh."
          },
          {
            method: "GET",
            path: "/v1/rag/documents",
            summary: "List indexed documents across the knowledge store."
          },
          {
            method: "DELETE",
            path: "/v1/rag/documents/{id}",
            summary: "Remove an indexed document by ID."
          },
          {
            method: "POST",
            path: "/v1/rag/query",
            summary: "Execute Hybrid BM25 + TurboQuant federated retrieval (optional document_ids filter)."
          },
          {
            method: "GET",
            path: "/v1/swarm/status",
            summary: "Inspect connected peers, assigned layer spans, and pipeline coverage."
          },
          {
            method: "GET",
            path: "/v1/swarm/recommend",
            summary: "Return ranked SetupRecommendation blueprints for the live cluster."
          },
          {
            method: "POST",
            path: "/v1/swarm/profile",
            summary: "Persist updated node-profile.json workload or donation preset settings."
          },
          {
            method: "GET",
            path: "/.well-known/agent.json",
            summary: "Agent2Agent (A2A) capability card (Bearer-gated when --air-gapped or --require-auth-agent-card is set)."
          },
          {
            method: "POST",
            path: "/v1/a2a/tasks",
            summary: "Submit an asynchronous Agent2Agent task; inspect via GET /v1/a2a/tasks/{id}."
          },
          {
            method: "POST",
            path: "/v1/swarm/peers/{peer_id}/revoke",
            summary: "Permanently revoke a peer across TLS handshakes, active QUIC sessions, and revoked-peers.txt."
          },
          {
            method: "POST",
            path: "/v1/swarm/token/rotate",
            summary: "Rotate the 256-bit Bearer API token (requires X-Harmony-Action: rotate-token and same-origin check)."
          },
          {
            method: "GET",
            path: "/metrics",
            summary: "Prometheus exposition endpoint (alongside GET /healthz liveness and unauthenticated GET /readyz pipeline readiness)."
          }
        ]
      }
    ]
  }
];
function getDocPage(slug) {
  return DOC_PAGES.find((p) => p.slug === slug);
}
export {
  DOC_PAGES as D,
  getDocPage as g
};
