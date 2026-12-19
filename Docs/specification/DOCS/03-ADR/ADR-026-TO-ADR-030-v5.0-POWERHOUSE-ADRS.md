# Haseeb Autos ERP — Stage-6 Architecture Decision Records (`ADR-026` through `ADR-030`)

> **Status:** Owner Ratified (December 18, 2026) · **Detailed Specs:** See `specification/PRDs/FINAL-UPDATED-PRDs/06-Stage6-v5.0-Powerhouse-Suite/` Supplements `09`–`14`.

---

## `ADR-026` — Dual-Role Stateless MCP (`2026-07-28`) & MariaDB 11.8 Native Vector Hybrid RAG v2.0
* **Context:** AI integrations require deterministic security, low token overhead, horizontal scaling, and zero-hallucination retrieval across Pakistani auto-parts SKUs/OEM codes and Urdu/Punjabi queries without introducing an extra mandatory vector database server on Profile 2 VPS.
* **Decision:**
  1. Adopt official first-party **`laravel/mcp`** speaking **Stateless Streamable HTTP (`2026-07-28`)** remotely and **OS `stdio` ONLY** offline on POS/Desktop (banning legacy `HTTP+SSE` and local HTTP ports).
  2. Enforce **3-Tier Tool Governance** (Tier-1 Read, Tier-2 Draft-Only with mandatory Human Verification, Tier-3 Hard-Blocked), **OAuth 2.1 (`RFC 9700`) + OAuth 2.0 (`RFC 9728`/`8707`)**, **Canonical SHA-256 Schema Hash Pinning** on outbound external MCP clients, and **explicit rejection of arbitrary LLM Python code execution (`D-39`/`AM-59`)** in favor of Domain-Scoped Virtual Endpoints + Searchable Tool Catalogs.
  3. Adopt **MariaDB 11.8 LTS Native `VECTOR(1024)` HNSW + `FULLTEXT` BM25 + Reciprocal Rank Fusion (`k=60`)** behind `VectorStoreContract` with mandatory **Inner Top-K Subquery SQL** and **Hard Pre-Retrieval Multi-Tenant & RBAC Filtering** + Cross-Encoder Reranking + `<=80%` Context Window Cap.
* **Consequences:** Zero extra vector infrastructure on Profile 2; pluggable Qdrant/pgvector scale path on Profile 3; provable zero cross-tenant leaks and anti-rug-pull protection.

---

## `ADR-027` — Commercial 3-in-1 AI Agent Studio (`APP-AGENT-STUDIO`) & Agentic In-Chat Commerce
* **Context:** Both internal ERP teams and external commercial SaaS customers need to build custom Urdu/English/Punjabi sales, support, and operations agents visually or conversationally without hiring developers.
* **Decision:** Build `APP-AGENT-STUDIO` once and deploy simultaneously as (1) Embedded ERP module (`/app/ai/studio`), (2) Standalone installable plugin (`plugins/plugin-agent-studio/`), and (3) Commercial Public SaaS (`agents.haseebautos.com`) metered via Module #1 `SaaS-Control`. Combine Visual Node Canvas, Conversational "Build & Fix with AI", 8 Built-In Sub-Agents, 5 Variable Scopes, `HbcZai` ADK SDK, embeddable `<HbcWebchat>`, and sandboxed `ui://` MCP Apps for In-Chat Product Recommendations & Human-Confirmed Order Placement.
* **Consequences:** Creates an independent commercial SaaS revenue stream while sharing 100% of Core Engine RBAC, Hybrid RAG, and MCP guardrails.

---

## `ADR-028` — Real-Time Voice Pipeline (LiveKit WebRTC UDP / `Silero VAD v6.2.3` / BVC / AEC), Commercial Urdu/Punjabi Models & Auto-OCR Auto-Fill Popup
* **Context:** HTTP/WebSocket voice suffers TCP Head-of-Line blocking on Pakistani 3G/4G; silence wastes STT tokens; noisy spare-parts shops break naive VAD; vanilla `whisper-tiny/base` fail conversational Urdu (163% WER); `SPRING_F5` uses non-commercial `CC-BY-NC` weights; and operators cannot tolerate silent AI database writes.
* **Decision:**
  1. Lock **Online-First AI** with automatic fallback to **Shop LAN Branch-PC Offloading** or **Local Commercial-Safe Models (`LICENSE_AUDIT_GATE`)**.
  2. Enforce **LiveKit WebRTC over UDP (Opus + Jitter + ABR, `<=500ms` target)**, **`Silero VAD v6.2.3` (`MIT`) + Semantic End-of-Turn Detection**, **BVC Noise Cancellation**, **Platform Hardware AEC + Barge-In Cancellation Tokens**, **`SpeechOnlyGraph`**, FluidVoice 3-Mode Bar, and GUI Audio Device Selection.
  3. Enforce **Live Local Micro-Benchmark + Hysteresis** and hard-block `CC-BY-NC` weights and `whisper-tiny/base` Urdu; ship Apache 2.0 / MIT `Qwen3.5`, `Qwen3-ASR`, `Omnilingual ASR` (Urdu + Shahmukhi Punjabi `pnb`), `Whisper Large v3 Turbo Urdu-FT`, and `Kokoro-82M`.
  4. Enforce **Zero Silent Ghost Actions**: every OCR scan and voice command renders an In-Chat Preview + **Auto-Filled Editable Form Popup** with Green/Amber/Red confidence badges beside the original image/transcript requiring explicit human Verify & Save.

---

## `ADR-029` — 3-Portal Security Governance, Stealth "Super Ghost" Control Plane & `SCR-API-MCP-KEYS`
* **Context:** Platform Owners need supreme multi-tenant & kill-switch authority completely invisible to Regular Admins and attackers, while external apps (`.NET`, `Node.js`, Claude, Cursor) must have zero default access.
* **Decision:** Enforce strict 3-Portal separation: (1) Operational User Panels (Sanctum `__Host-` cookies + Device PATs `AM-39`), (2) Delegated Regular Admin Panel (`ghost_delegations`), and (3) Isolated Owner-Only **Super Ghost** Control Plane (`apps/super-ghost-console/` + `app/SuperGhost/` with zero JS footprint in public builds, Edge Zero-Enumeration `404` masking, mTLS/VPN, FIDO2 Hardware Passkey only, and WORM audit). Gate all external API/MCP integrations behind **`SCR-API-MCP-KEYS`** with one-time hashed keys, exact MCP tool whitelists, and plug-and-play config generators.

---

## `ADR-030` — Clean Feature-Rich UX Engine (`packages/ux-engine/`), 5 Audit Closures & 9-Step Multi-DB Migration
* **Context:** Enterprise ERPs easily become visually overwhelming, lose form drafts across screen switches, or get locked into one database/backend framework.
* **Decision:** Standardize `packages/ux-engine/` with opt-in Right-Click Context Menus (`Shift+Right-Click` native fallback + mobile long-press), Google/ChatGPT-style Settings Gear Overlays with instant Auto-Save, real Dexie Auto-Drafts across 100% of forms, URL query & scroll restoration, persistent Background Task Tray, permission-gated Inline Cell Editing, and automated regression closure of all 5 UX Flow Audit defects. Pair with 3-Way Multi-DB Separation (Abstraction, Schema Intelligence, 9-Step Owner-Approved Migration) and OpenAPI 3.1 / JWKS polyglot boilerplates for NestJS and ASP.NET Core.
