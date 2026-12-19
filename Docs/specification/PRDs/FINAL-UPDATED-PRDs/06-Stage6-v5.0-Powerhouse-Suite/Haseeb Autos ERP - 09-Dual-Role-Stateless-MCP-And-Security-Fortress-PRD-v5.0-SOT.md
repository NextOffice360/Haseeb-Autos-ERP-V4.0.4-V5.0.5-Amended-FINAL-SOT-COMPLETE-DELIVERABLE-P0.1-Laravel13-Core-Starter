# Haseeb Autos ERP — Dual-Role Stateless Model Context Protocol (MCP) & AI Security Fortress PRD

> **Version:** `5.0.0-FINAL-SOT` · **Stage-6 Supplement 09** · **Status: OWNER RATIFIED (December 18, 2026)**

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document ID** | `PRD-MCP-v5.0-FINAL-SOT` (Supplement 09) |
| **Requirement IDs** | `PRD-MCP-001` through `PRD-MCP-017` |
| **Decisions & Amendments** | `D-118`, `D-131`, `AM-46`, `AM-59`, `ADR-026` |
| **Amends / Extends** | `MCP-Architecture.md`, `Backend PRD §3.11, §5.6, §10`, `Master PRD §7.18` |
| **Locked Implementation Package** | Official First-Party **`laravel/mcp`** (Laravel 13.x, PHP 8.4) + Official **MCP Specification `2026-07-28`** + **MCP Apps Extension (`SEP-1865`, `ui://`)** |
| **Official Reference URLs** | https://modelcontextprotocol.io/specification/2026-07-28 · https://laravel.com/php/docs/mcp · https://modelcontextprotocol.io/extensions/apps/overview.md · https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices.md · https://datatracker.ietf.org/doc/html/rfc9728 · https://datatracker.ietf.org/doc/html/rfc8707 |
| **Configuration Law** | Zero hardcoded endpoints, scopes, tool whitelists, or rate limits. Every MCP server toggle, tool permission, virtual partner endpoint, budget ceiling, and external server pin is controlled via Admin Panel (`SCR-API-MCP-KEYS` / `SCR-MCP-CONNECTORS`) and Super Ghost Kill Switches. |

---

## 1. Executive Purpose & Architectural Problem Statement

Without a standardized AI protocol, connecting N AI models or hosts (Gemini, Claude, GPT, Qwen3.5 local Ollama, custom partner agents) to M enterprise tools (ERP Inventory, POS, Purchasing, Khata Finance, Daraz, WhatsApp, Google Drive, Slack) creates N x M brittle glue-code integrations where API keys leak into prompts and every upstream API change breaks parsers.

Model Context Protocol (MCP) reduces N x M into N + M connections while enforcing a strict separation of responsibility:
* **The LLM / AI Model is probabilistic:** It reads natural-language tool descriptions and decides *intent* (which tool to call and with what structured arguments). It **NEVER** holds database credentials, **NEVER** holds third-party API keys, and **NEVER** executes SQL or arbitrary code directly.
* **The ERP Core Engine (`app/Modules/*`) is 100% deterministic:** Every MCP tool is a thin adapter (`app/Mcp/Tools/*`) that invokes the exact same Layer-2 Module Actions, Laravel FormRequest validation rules, `StockLockService` (`AM-26`), pure-JSON RBAC/ABAC policies, and server-side field masking (`D-93`) as the REST API. If an LLM sends an invalid payload type or violates a business invariant, Laravel rejects it with a structured validation error so the LLM self-corrects cleanly without ever threatening MariaDB integrity.

---

## 2. Dual-Role Topology: Host, Client, Server & Internal Aggregator

| MCP Role | Concrete Component in Haseeb Autos ERP | Transport & Auth Boundary |
| :--- | :--- | :--- |
| **MCP Host** | (a) Internal ERP Contextual AI & `APP-AGENT-STUDIO` Orchestrator (running across `WEB-ERP`, `WEB-POS`, `WEB-STORE`, `APP-CHAT`, Mobile & Desktop).<br>(b) External AI Hosts (Claude Desktop, Cursor, ChatGPT, Partner AI apps) ONLY when explicitly authorized via `SCR-API-MCP-KEYS`. | Internal UI hosts enforce mandatory Human-in-the-Loop confirmation modals (`ActionGuardModal` / `<AutoFillOcrPopup />`). External hosts receive strictly sandboxed `ui://` widgets or draft-only responses. |
| **MCP Client** | (a) **Server-Side Outbound MCP Client** (`app/Mcp/Clients/` via `laravel/mcp` Client) connecting ERP agents to Owner-registered external MCP servers (Google Drive, Slack, Daraz, Market Intelligence, Partner `.NET`/`Node.js` services).<br>(b) **Offline POS/Tauri Local MCP Client** switching automatically from Cloud Streamable HTTP to Local OS `stdio` when shop internet drops. | Cloud outbound: Streamable HTTP + OAuth 2.1 + SHA-256 Hash Pin check on every call.<br>Offline local: OS **`stdio`** sub-process pipe ONLY (zero TCP/HTTP ports opened). |
| **MCP Server** | (a) **`ErpOperationalServer`** (`app/Mcp/Servers/ErpOperationalServer.php`) — Stateless Streamable HTTP business server & Internal Aggregator.<br>(b) **`PartnerVirtualServer`** (`/mcp/client/{client_id}`) — Scoped virtual endpoint exposing ONLY the exact allow-listed tools for an external API client.<br>(c) **`DevDocsServer`** — Preserved v4.0 engineering/architecture doc server for coding assistants.<br>(d) **`ErpLocalPosServer`** (`Mcp::local()`) — Offline POS/Desktop local SQLite/Dexie server over `stdio`. | Remote: Stateless Streamable HTTP (`2026-07-28`), **OAuth 2.1 (`RFC 9700`) + OAuth 2.0 (`RFC 9728` + `RFC 8707`)** or scoped `hbc_mcp_...` hashed API Key + strict `Origin` header validation + WAF/mTLS.<br>Local: **`stdio` ONLY**. |

### 2.1 Explicit Transport Prohibitions
* **Legacy `HTTP+SSE` Transport:** **DEPRECATED & BANNED** per MCP `2026-07-28`. All remote endpoints MUST use **Stateless Streamable HTTP**.
* **Local HTTP Ports on POS/Desktop (`localhost:xxxx`):** **BANNED** for local offline MCP communication to prevent LAN-based port probing, DNS rebinding, and cross-application hijacking. Use **OS `stdio`** exclusively.

---

## 3. Protocol Compliance, Stateless Scaling & Progressive Disclosure

1. **Stateless `2026-07-28` Horizontal Scaling:** Remote MCP servers use `server/discover` with zero in-memory session pinning, supporting round-robin scaling across multiple PHP-FPM/Octane or NestJS worker nodes.
2. **Immutable Server-Side Principal Extraction:** `business_id`, `branch_id`, `user_id`/`client_id`, `role_policy`, `hidden_fields`, and `allowed_tools` are resolved **EXCLUSIVELY** from the verified Bearer token/session on the server. Any `business_id` or `role` injected by an LLM in tool arguments is silently ignored or rejected with `403`.
3. **Defeating 150,000-Token Bloat Without Arbitrary Code Execution (`AM-59` / `D-39`):**
   * **REJECTED:** Arbitrary LLM Python code execution sandboxes (`D-39`).
   * **ADOPTED:** (a) Domain-scoped virtual MCP endpoints (`/mcp/inventory`, `/mcp/sales`, `/mcp/purchasing`, `/mcp/finance`, `/mcp/commerce`, `/mcp/client/{client_id}`); (b) Laravel MCP native **Searchable Tool Catalogs (`erp.discover_tools`)** loading only 2–5 RBAC-authorized tools per turn; (c) **Session-Boundary `notifications/tools/list_changed`** (never mid-turn) so reasoning chains stay 100% stable.

---

## 4. Three-Tier Tool Governance & Complete Canonical Tool Schemas

### 4.1 Tier 1 — Read-Only Query & Discovery Tools (`readOnlyHint: true`, `destructiveHint: false`)

| Tool Name | Owning Module (`AM-04`) | Input Parameters (JSON Schema) | Output & Mandatory Server Guards |
| :--- | :--- | :--- | :--- |
| `erp.discover_tools` | `Platform` | `query: string`, `domain?: string`, `max_results?: int (<=15)` | Returns RBAC- and module-filtered tool descriptors matching the task. |
| `inventory.search_parts` | `Catalogue` + `Inventory` | `query: string`, `vehicle_make?: string`, `model?: string`, `year?: int`, `branch_id?: int`, `limit?: int (<=50)` | Hybrid RAG (BM25 + MariaDB 11.8 Vector RRF) + live 3-state stock (`IN_STOCK` / `ON_ORDER` / `REQUEST_SOURCING`). **Strips `cost_amount` & `profit_margin` (`D-93`).** |
| `inventory.check_fitment` | `Catalogue` | `sku_or_oem: string`, `vehicle_make: string`, `model: string`, `year: int` | Exact fitment match boolean, chassis/position notes, plus interchangeable OEM alternate SKUs with live stock. |
| `inventory.get_stock_matrix` | `Inventory` | `product_ulid: string` | Stock breakdown across all 5 logical locations + incoming `#PO` ETA + active `lots` FEFO summary. |
| `sales.get_customer_360` | `Customers` + `Sales` | `customer_ulid_or_phone: string` | Customer segment, Khata balance, credit limit, overdue aging bucket, open `#CD` demands, recent invoices, and customer-specific last-sold prices (masked if unauthorized). |
| `sales.get_invoice_status` | `Sales` | `invoice_no_or_ulid: string` | Line items, payment state, delivery POD status, FBR UIN/fiscal state, and linked `#RMA` returns. |
| `purchasing.compare_suppliers` | `Purchasing` | `product_ulid: string`, `target_qty: number` | Historical buy rates, lead times, on-time %, and defect % across suppliers (**Owner / Manager / Procurement only**). |
| `field.get_van_custody_status` | `Field` | `van_code: string`, `date: YYYY-MM-DD` | Opening, issued (`#SIV`), sold, returned, damaged, expected remaining, cash collected, and EOD variance status. |
| `finance.get_aging_summary` | `Finance` | `ledger_type: 'receivable'\|'payable'`, `bucket_days?: int[]` | Aging totals & top overdue accounts (**Owner / Accountant / Manager only**). |
| `rag.search_knowledge` | `AI` | `query: string`, `module?: string`, `language?: 'en'\|'ur'\|'ur-Latn'\|'pnb'` | Executes 4-Stage Hybrid RAG v2.0 with Hard Pre-Retrieval RBAC Filter + RRF + Reranking + clickable `[Source ID]` citations (refuses below `0.70` confidence). |

### 4.2 Tier 2 — Draft-Only & Interactive Verification Tools (`readOnlyHint: false`, `destructiveHint: false` — ZERO SILENT COMMITS)

| Tool Name | Owning Module | Input Parameters | Exact Governed Outcome |
| :--- | :--- | :--- | :--- |
| `commerce.recommend_and_prepare_order` | `Growth` + `Pricing` | `customer_ulid?: string`, `items: [{sku, qty, uom}]`, `vehicle_context?: object`, `language: string` | Computes live 8-level pricing + 3-state stock and returns interactive MCP App **`ui://commerce/product-carousel`** and **`ui://commerce/order-confirm-card`**. Commits ONLY on human Confirm. |
| `sales.draft_quotation` | `Sales` | `customer_ulid: string`, `items: [{product_ulid, qty, uom, suggested_rate?}]`, `notes?: string` | Creates `#QT` in `AI_DRAFT` state + opens **`ui://forms/quotation-verify`** pre-filled modal with margin-floor check. |
| `purchasing.draft_customer_demand` | `Purchasing` | `customer_ulid: string`, `part_name: string`, `is_unlisted: bool`, `vehicle_fitment?: string`, `qty: number`, `urgency: string` | Creates `#CD` draft + opens pre-filled Customer Demand popup for operator confirmation. |
| `purchasing.draft_po_from_demands` | `Purchasing` | `demand_ulids: string[]`, `supplier_ulid: string`, `warehouse_id: int` | Creates `#PO` draft in Approvals Queue with supplier rate comparison and linked `#CD` references. |
| `inventory.draft_stock_transfer` | `Inventory` | `from_location_id: int`, `to_location_id: int`, `items: [{product_ulid, qty}]`, `reason: string` | Creates draft `#STR` awaiting Storekeeper/Manager approval before dispatch. |
| `finance.draft_payment_voucher` | `Finance` | `party_type`, `party_ulid`, `amount_decimal`, `method`, `reference`, `allocations[]` | Stages payment draft in Approvals Queue; **never releases funds autonomously**. |
| `ocr.stage_extracted_document` | `AI` | `ocr_job_ulid: string`, `target_form: 'supplier_invoice'\|'grn'\|'sales_order'\|'expense'` | Renders in-chat preview card + opens **`ui://forms/ocr-autofill-verify`** side-by-side with original scanned image and Green/Amber/Red confidence badges. |
| `voice.stage_command_preview` | `AI` | `transcript_ulid: string`, `intent: string`, `extracted_fields: object` | Displays bilingual raw + normalized transcript + pre-filled action form for explicit 1-tap human confirmation. |
| `i18n.draft_translations` | `Platform` | `keys: string[]`, `target_locale: 'ur'\|'ur-Latn'\|'pnb'` | Inserts into `translation_drafts`; requires named human reviewer with `i18n.publish` to go live. |

### 4.3 Tier 3 — Permanently Prohibited Operations (Hard-Blocked at Core Engine Level)
`db.raw_sql` · `sales.invoice_delete` · `sales.invoice_auto_void` · `finance.modify_posted_journal` · `finance.auto_release_payment` · `inventory.silent_stock_adjust` · `identity.modify_rbac_or_roles` · `platform.overwrite_tenant_backup` · `super_ghost.*` · `ai.execute_arbitrary_python_or_shell` (`D-39` / `AM-59`).

---

## 5. Subscribable Resources (`erp://...`), Interactive MCP Apps (`ui://`) & Security Fortress

1. **Subscribable Resources:** `erp://inventory/stock-levels/{warehouse_id}`, `erp://purchasing/open-demands/{branch_id}`, `erp://approvals/pending-queue/{branch_id}`, `erp://field/vans/{van_code}/custody`, `erp://kb/sops/{slug}`.
2. **Interactive MCP Apps (`SEP-1865`, `text/html;profile=mcp-app`):** Deny-by-default CSP sandboxed iframes (`sandbox="allow-scripts allow-forms"`, zero parent cookie access) over audited JSON-RPC: `ui://commerce/product-carousel`, `ui://commerce/order-confirm-card`, `ui://forms/ocr-autofill-verify`, `ui://forms/voice-command-confirm`.
3. **OAuth 2.1 (`RFC 9700`) + OAuth 2.0 (`RFC 9728` + `RFC 8707`) + `SCR-API-MCP-KEYS`:** Publishes `/.well-known/oauth-protected-resource`; rejects tokens with mismatched `aud`; validates `Origin`; defaults external MCP access to **OFF** until Owner issues scoped key/client.
4. **Canonical SHA-256 Schema Hash Pinning (Anti-Rug-Pull):** Hashes full external tool JSON (`name+title+description+inputSchema+outputSchema+annotations`) into `mcp_tool_hash_pins`. Any 1-byte tamper triggers immediate **Fail-Closed Block + Auto-Quarantine + `mcp.schema_pin.tamper_detected` Alert**.
5. **Indirect Prompt Injection, Cross-Server Isolation & URL-Mode Elicitation:** Wraps untrusted DB text in `<untrusted_erp_data>`; isolates external 3rd-party MCP servers from internal ERP finance/admin tools; hard-blocks passwords/OTP/API keys/PINs from Form-Mode Elicitation (mandating HTTPS URL-Mode Elicitation); enforces `MAX_TOOL_TURNS` (default 10) + monthly `DECIMAL(18,4)` PKR spend cap + 1-click Owner/Super Ghost Kill Switch.

---

## 6. Functional Requirements Register (`PRD-MCP-001` through `PRD-MCP-017`)

| ID | Requirement | Priority | Acceptance Verification |
| :--- | :--- | :---: | :--- |
| `PRD-MCP-001` | Operational MCP Server runs on official `laravel/mcp` using Stateless Streamable HTTP (`2026-07-28`, `server/discover`); zero legacy `HTTP+SSE` | P0 | Round-robin 2-node load-balancer test succeeds with zero session pinning |
| `PRD-MCP-002` | Thin adapter enforcement: zero Eloquent queries or raw SQL inside `app/Mcp/*`; all tools delegate strictly to `app/Modules/*/Actions` | P0 | Pest 4 Architecture test fails CI if `app/Mcp/*` imports `DB::` or `Models\*` |
| `PRD-MCP-003` | Domain-scoped virtual endpoints (`/mcp/{domain}`, `/mcp/client/{id}`) + `erp.discover_tools` limit per-turn schema overhead `<5,000` tokens | P0 | Token budget telemetry asserts `<5k` schema tokens across 500+ ERP operations |
| `PRD-MCP-004` | Strict 3-Tier tool classification: Tier-1 Read, Tier-2 Draft-Only (Human Confirm Mandatory), Tier-3 Hard-Blocked | P0 | Automated negative suite proves zero Tier-3 or unapproved writes can commit |
| `PRD-MCP-005` | Tenant `business_id` and `D-93` field masking resolved strictly from verified OAuth 2.1 / API Key token (never LLM arguments) | P0 | Cross-tenant penetration test returns `404`/`403`; Cashier token never receives `cost_amount` |
| `PRD-MCP-006` | Remote MCP enforces OAuth 2.1 + `RFC 9728` metadata + `RFC 8707` audience validation + `Origin` header check | P0 | Wrong audience returns `401`; unauthorized `Origin` returns `403` |
| `PRD-MCP-007` | External MCP Client enforces Canonical SHA-256 Hash Pinning across full tool object; 1-byte tamper triggers immediate Fail-Closed Quarantine | P0 | Simulated rug-pull modifying 1 char blocks call & fires alert |
| `PRD-MCP-008` | Cross-server tool-shadowing isolation separates external 3rd-party tools from internal ERP finance/admin tools | P0 | Policy test rejects mixed trust-domain tool attachment |
| `PRD-MCP-009` | Offline POS & Desktop Tauri local MCP uses OS `stdio` exclusively; zero open local HTTP ports | P0 | Port scan of offline POS terminal shows zero listening local MCP HTTP ports |
| `PRD-MCP-010` | Interactive MCP Apps (`ui://`, `SEP-1865`) render inside deny-by-default CSP sandboxed iframes over audited JSON-RPC | P1 | CSP audit blocks inline script injection and unauthorized outbound fetches |
| `PRD-MCP-011` | Sensitive elicitation (passwords, OTP, PIN, API keys) strictly enforces URL-Mode Elicitation | P0 | Static/runtime check blocks sensitive field types in Form-Mode schemas |
| `PRD-MCP-012` | Subscribable `erp://` resources push updates from `domain_outbox_events` without polling | P1 | Reorder crossing emits `notifications/resources/updated` within 2s |
| `PRD-MCP-013` | `notifications/tools/list_changed` buffers to session boundaries (never mutates schema mid-turn) | P1 | Module toggle during active multi-step turn completes cleanly, refreshes on next turn |
| `PRD-MCP-014` | External MCP access is **OFF by default** until Owner creates a scoped client in `SCR-API-MCP-KEYS` | P0 | Fresh install rejects external `/mcp/*` calls until key/OAuth client is created |
| `PRD-MCP-015` | Every MCP call records an immutable ULID row in `mcp_invocation_audits` and enforces `MAX_TOOL_TURNS` + PKR budget cap | P0 | 11th tool turn stops cleanly; exceeded PKR budget returns `429` |
| `PRD-MCP-016` | Automated `php artisan mcp:inspector` contract check passes in CI on every PR | P0 | CI job verifies all tool input/output JSON schemas & annotations |
| `PRD-MCP-017` | Zero arbitrary LLM code execution (`D-39` / `AM-59`): no Python/PHP sandbox execution inside AI or MCP runtime | P0 | CI static scan bans `eval`, `exec`, `shell_exec`, `proc_open` in `app/Mcp/*` & `app/Modules/AI/*` |

---

## 8. Phase P0.2 Audit-Hardening Addendum (`v5.0.2-FINAL-SOT` — Dec 19, 2026)
* **`Origin` Validation (`R-1` / `C-1`):** `App\Http\Middleware\ValidateMcpOrigin` is **mandatory on all Streamable HTTP web transports** (`/mcp/erp` and `/mcp/client/{clientUlid}`), returning `403 mcp.origin_forbidden` on invalid/unlisted origins (anti-DNS-rebinding per MCP `2026-07-28`).
* **Virtual Endpoint Alignment (`R-2` / `C-2`):** `routes/ai.php` registers `/mcp/client/{clientUlid}` guarded by `EnsureMcpClientMatchesRoute` (`403 mcp.client_route_mismatch`), matching the exact URL generated by `IssueApiClientKeyAction`.
* **Data-Driven Tool Catalog (`R-8` / `B-2`):** Tool discovery reads the `mcp_tool_catalog` table via `Modules\AI\Services\McpToolCatalogService` (zero hardcoded tool arrays in `App\Mcp`).
* **Canonical Hasher Layering (`AM-19`):** `App\Core\Security\CanonicalSchemaHasher` is shared cleanly by both `App\Mcp\Security\McpSchemaHashPinService` and `Modules\Integrations\Services\McpPinVerificationService` (zero Deptrac violation).
