# Harmony Sovereign Website & Platform Docs

Static SvelteKit (`@sveltejs/adapter-static`) site for **[harmonysovereign.com](https://harmonysovereign.com)**, documenting **Harmony Sovereign**—a pure-Rust peer-to-peer distributed LLM inference engine, encrypted QUIC mTLS layer-slicing runtime, and privacy-preserving Federated RAG gateway.

---

## Agentic Workloads & Tool Orchestration

Harmony cleanly separates **air-gapped local reasoning** from **opt-in external tool execution**, supporting both inbound IDE/agent integrations and outbound function calling:

### 1. Inbound Agent Access (MCP v2, A2A & Starlark Deep Research)

- **MCP v2 Server (`@harmony-sovereign/mcp-server`):** External IDEs and coding agents (Claude Desktop, Cursor, Cline, Windsurf, VS Code Copilot) connect over `stdio` or Streamable HTTP (`/mcp`) to run `swarm_search_knowledge`, `swarm_deep_research`, and `rag_*` document tools against your local cluster.
- **Starlark Deep Research (`POST /v1/research/deep`):** Executes sandboxed recursive Starlark sub-query workflows across Federated RAG (`/v1/rag/query`) without exposing raw local documents outside your LAN.
- **Agent-to-Agent (`A2A`):** Advertises capabilities at `GET /.well-known/agent.json` and accepts asynchronous task delegation via `POST /v1/a2a/tasks` and `GET /v1/a2a/tasks/{id}`.

### 2. Outbound Agentic Tasks (OpenAI Tool Calling)

- Using the OpenAI-compatible `POST /v1/chat/completions` endpoint with `@harmony-sovereign/sdk` (TypeScript) or `harmony-sovereign` (Python), local models generate structured JSON `tools` / function calls.
- Your application or orchestrator executes those calls against external web search providers (**SearXNG**, **Brave Search**, **Tavily**), SQL databases, internal REST services, or third-party MCP servers while keeping private document silos inside your local mesh.

### 3. Security Boundary & Air-Gapped Receipts

- **Strict Air-Gapped Core:** The `harmony` daemon (`node-daemon`) and embeddable `harmony-node` contributor crate make **zero unsolicited outbound network calls** by default. Weights, KV caches, and `--knowledge-dir` indexes stay strictly on your local machines over zero-CA mutual TLS 1.3 QUIC (`UDP :7777`).
- **Opt-In Orchestration Layer:** External web search and SaaS integrations occur explicitly at the SDK or MCP client layer—never silently inside the inference daemon.
- **Cryptographic Receipts (`--audit-log-path` / `HARMONY_RECEIPTS_PATH`):** Pass `--audit-log-path` on the gateway to emit `Ed25519`-signed `WorkReceipt` JSONL logs verifiable offline via `HARMONY_RECEIPTS_PATH` in the SDKs for compliance and reproducibility.

```mermaid
flowchart LR
    U["User Prompt (IDE / CLI / App)"] --> H["Harmony Local Inference & Federated RAG (harmony / node-daemon)"]
    H <-->|"Inbound MCP v2 (stdio / /mcp) & Outbound OpenAI tools"| G["SDK / MCP Orchestration Gateway (:8787 · --audit-log-path)"]
    G -->|"Opt-in External Calls"| E["Web Search (SearXNG / Brave / Tavily) · SQL · Third-Party MCP · A2A Peers"]
```

### MCP Client Configuration (`claude_desktop_config.json` / `.cursor/mcp.json`)

```json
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
```

### Outbound Tool-Calling Example (TypeScript & Python)

```ts
// npm install @harmony-sovereign/sdk
const res = await fetch('http://127.0.0.1:8787/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'Qwen/Qwen2.5-14B-Instruct',
    messages: [{ role: 'user', content: 'Check latest CVE notes and compare with our local runbook.' }],
    tools: [
      {
        type: 'function',
        function: {
          name: 'web_search',
          description: 'Query SearXNG, Brave, or Tavily for public web results',
          parameters: {
            type: 'object',
            properties: { query: { type: 'string' } },
            required: ['query']
          }
        }
      }
    ]
  })
});
```

```python
# pip install harmony-sovereign
import requests

resp = requests.post(
    "http://127.0.0.1:8787/v1/chat/completions",
    json={
        "model": "Qwen/Qwen2.5-14B-Instruct",
        "messages": [{"role": "user", "content": "Search web for QUIC RFC 9000 updates and summarize against local docs."}],
        "tools": [{
            "type": "function",
            "function": {
                "name": "web_search",
                "description": "Opt-in outbound search executed by the Python orchestrator",
                "parameters": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]},
            },
        }],
    },
    timeout=60,
)
print(resp.json()["choices"][0]["message"].get("tool_calls"))
```

---

## Website Development & Build

```bash
pnpm install
pnpm dev      # Start local Vite dev server
pnpm check    # Run svelte-kit sync + svelte-check
pnpm build    # Build static site to build/ and emit sitemap.xml summary
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the agentic execution sequence diagram and static SEO / WebMCP architecture.
