# Harmony Sovereign Architecture

This document outlines both the **Harmony Sovereign hybrid agentic workload architecture** and the **SvelteKit static web architecture** powering `https://harmonysovereign.com`.

---

## 1. Hybrid Agentic Workflow & Security Boundary

Harmony enforces a clean separation between **air-gapped local inference/RAG** and **explicit external tool execution**:

1. **Air-Gapped Inference & Federated RAG (`harmony` / `node-daemon` + `harmony-node`):** Transformer layer slices (`[start..end)`) run across local peers over CA-less mutual TLS 1.3 QUIC (`UDP :7777`) via the `harmony` (`node-daemon`) runtime, while `harmony-node` provides the embeddable Rust knowledge-contributor crate. Private documents indexed via `--knowledge-dir` remain on their owning host and are queried locally through RAGRoute (`64-bit LSH` + `2048-bit Bloom` + Tantivy BM25 + TurboQuant 3.5-bit vectors) at `POST /v1/rag/query` or recursive Starlark loops (`POST /v1/research/deep`). Both runtimes make zero unsolicited outbound network calls.
2. **Explicit SDK / MCP Orchestration Layer:** Inbound IDE agents (`Claude Desktop`, `Cursor`, `Cline`, `Windsurf`) connect via `npx -y @harmony-sovereign/mcp-server` (`stdio` or `/mcp`), while outbound function calling (`tools` on `POST /v1/chat/completions`) and `A2A` delegation (`POST /v1/a2a/tasks`) execute strictly inside the SDK/MCP orchestrator.
3. **Verifiable Execution Receipts:** When `--audit-log-path` is configured on the gateway, tool invocations, model inference steps, and research runs emit `Ed25519`-signed `WorkReceipt` JSONL logs verifiable offline via `HARMONY_RECEIPTS_PATH`.

### Agentic Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant U as "User"
    participant O as "Agent Orchestrator / IDE Client"
    participant H as "Local harmony Runtime (Air-Gapped)"
    participant E as "External Web Search / Third-Party API"
    participant R as "Federated RAG (/v1/rag/query)"

    U->>O: Submit hybrid task (local docs + live external data)
    O->>H: POST /v1/chat/completions (messages + JSON tool schemas)
    Note over H: Core runtime makes zero unsolicited outbound calls
    H-->>O: Return structured tool_call (web_search or third-party API)
    O->>E: Execute opt-in external tool call (SearXNG / Brave / Tavily / SQL)
    E-->>O: Return sanitized external tool output
    O->>R: Query private local corpus (/v1/rag/query or /v1/research/deep)
    R-->>O: Return LSH-routed local chunks + peer attributions
    O->>H: POST /v1/chat/completions (tool result + local RAG context)
    H-->>O: Grounded synthesis + Ed25519 receipt (--audit-log-path / HARMONY_RECEIPTS_PATH)
    O-->>U: Final cited response with local + external provenance
```

---

## 2. Static Site, SEO, GEO & WebMCP Architecture

- **Static Prerendering (`adapter-static`):** `src/routes/+layout.ts` enforces `prerender = true` and `trailingSlash = 'never'` for GitHub Pages (`static/CNAME` -> `harmonysovereign.com`).
- **SEO & Connected Schema.org `@graph`:** `src/lib/components/SeoHead.svelte` and `src/lib/seo/schema.ts` emit Open Graph (`1200x630` `og-image.png`), Twitter Cards, `robots` directives (`max-image-preview:large`), and a connected `@graph` (`Organization`, `WebSite`, `ImageObject`, `WebPage`/`CollectionPage`, `SoftwareApplication`, `SiteNavigationElement`, `BreadcrumbList`, `FAQPage`, `TechArticle`).
- **LLM Discovery & Sitemaps:** `static/robots.txt`, prerendered `src/routes/sitemap.xml/+server.ts`, prerendered `src/routes/llms.txt/+server.ts`, and prerendered `src/routes/llms-full.txt/+server.ts` (backed by `src/lib/agentic/llmsTxt.ts`) expose structured technical specifications pinned to `HARMONY_RELEASE_VERSION` to search and AI crawlers.
- **Cross-Browser WebMCP Search:** `src/routes/search-index.json/+server.ts`, `src/lib/agentic/webmcp.ts`, and `src/lib/components/AgenticSearch.svelte` register `search_harmony_docs` and `get_harmony_install_commands` on `navigator.modelContext` / `document.modelContext`, expose `window.__HARMONY_SEARCH__`, and render an accessible `<search>` landmark.
