# 02 — Dual-Role MCP Server, Client, Tools, Resources & Interactive MCP Apps Contract (`2026-07-28`)

**Package:** Official First-Party **`laravel/mcp`** (Laravel 13.x) + Official MCP Specification **`2026-07-28`**  
**Endpoints:**
* Remote Stateless Streamable HTTP: `POST/GET https://api.haseebautos.com/mcp/{domain}` (`erp`, `inventory`, `sales`, `purchasing`, `finance`, `commerce`, `dev`, `client/{client_id}`)
* Offline Local POS / Desktop Tauri: **OS `stdio` ONLY** (`php artisan mcp:start erp-local` / Tauri Rust bridge — zero open local HTTP ports)
* OAuth 2.1 Discovery: `GET https://api.haseebautos.com/.well-known/oauth-protected-resource` (`RFC 9728`)

---

## 1. Stateless Protocol & Security Handshake (`2026-07-28`)
1. Every remote MCP request carries `Authorization: Bearer <OAuth2.1_Token_Bound_To_RFC8707_Resource>` (or scoped `hbc_live_...` API Key from `SCR-API-MCP-KEYS`), `MCP-Protocol-Version: 2026-07-28`, and validated `Origin` header.
2. Client discovers capabilities via **`server/discover`** (stateless — no session pinning required, enabling round-robin horizontal scaling).
3. Server resolves `business_id`, `user_id`/`client_id`, `role_policy`, and `allowed_tools` exclusively from the verified token — **never trusting tenant or role arguments passed by an LLM**.

---

## 2. Authoritative MCP Tools Catalog (3-Tier Security Governance)

### Tier 1 — Read-Only Discovery & Intelligence Tools (`readOnlyHint: true`, `destructiveHint: false`)
| Tool Name | Domain | Input Schema Summary | Output & Server Guard |
| :--- | :--- | :--- | :--- |
| `erp.discover_tools` | Meta | `{ query: string, domain?: string }` | Progressive disclosure: returns only matching RBAC-authorized tools for the active user/client (prevents 150k token bloat). |
| `inventory.search_parts` | Inventory | `{ query, vehicle_make?, model?, year?, branch_id?, limit? }` | Hybrid RAG (BM25+Vector RRF) + live 3-state availability; **cost_amount masked for non-owners (`D-93`)**. |
| `inventory.check_fitment` | Catalogue | `{ sku_or_oem, vehicle_make, model, year }` | Returns guaranteed-fit verification + interchangeable alternate OEM substitutes. |
| `inventory.get_stock_matrix` | Inventory | `{ product_id }` | Returns On-Hand, Reserved, Available, Incoming PO across all 5 logical locations. |
| `sales.get_customer_360` | Customers | `{ customer_id_or_phone }` | Returns Khata balance, credit limit, aging, last-sold prices, open `#CD` demands, recent invoices. |
| `sales.get_invoice_status` | Sales | `{ invoice_no_or_ulid }` | Returns lines, payment status, delivery status, FBR UIN, and linked returns. |
| `purchasing.compare_suppliers` | Purchasing | `{ product_id, qty }` | Returns historical supplier buy rates, lead times, and defect % (Owner/Manager/Procurement only). |
| `van.get_route_and_eod_status` | Field Van | `{ van_id, date }` | Returns live van custody balance, route visits completed, recoveries, and EOD variance status. |
| `finance.get_aging_summary` | Finance | `{ type: 'receivable'\|'payable', bucket_days? }` | Returns aging totals & top overdue accounts (Accountant/Manager/Owner only). |
| `rag.search_knowledge` | Hybrid RAG | `{ query, module?, language? }` | Pre-Retrieval RBAC filtered MariaDB 11.8 Vector + BM25 RRF + Cross-Encoder Rerank + mandatory `[Source ID]` citations. |

### Tier 2 — Draft-Only & Interactive Proposal Tools (`readOnlyHint: false`, `destructiveHint: false` — ZERO SILENT COMMITS)
| Tool Name | Domain | Input Schema Summary | Exact Behavior (One-Way Intelligence Law) |
| :--- | :--- | :--- | :--- |
| `commerce.recommend_and_prepare_order` | Agent Commerce | `{ customer_id?, items[], vehicle_context?, language }` | Queries live stock + tier pricing and returns an **Interactive MCP App (`ui://commerce/order-card`)** with Product Cards & Confirm Order button. |
| `sales.draft_quotation` | Sales | `{ customer_id, items[], notes?, language }` | Creates `STATUS = AI_DRAFT` `#QT` + returns **Auto-Filled Form Popup (`ui://forms/quotation-verify`)** for human verification. |
| `demands.draft_customer_demand` | Demands | `{ customer_id, part_description, vehicle, qty, urgency }` | Stages `#CD` draft + opens pre-filled Demand Popup for operator confirmation. |
| `purchasing.draft_po_from_demands` | Purchasing | `{ demand_ids[], supplier_id }` | Stages `#PO` draft with supplier rate comparison inside Approvals Queue. |
| `ocr.stage_extracted_document` | OCR Auto-Fill | `{ ocr_job_ulid, target_form: 'supplier_invoice'\|'grn'\|'order' }` | Renders **In-Chat Preview + Auto-Filled Form Popup (`ui://forms/ocr-verify`)** with confidence badges alongside scanned image. |
| `voice.stage_command_preview` | Voice AI | `{ transcript_ulid, parsed_intent, fields }` | Never executes silently — displays bilingual confirmation card / pre-filled form for 1-tap Confirm. |
| `localization.draft_translation` | i18n | `{ keys[], target_locale: 'ur'\|'ur-Latn'\|'pnb' }` | Saves into `translation_drafts` table; requires named human reviewer to publish. |

### Tier 3 — Permanently Hard-Blocked Operations (NEVER Exposed to Any MCP Server)
`db.raw_sql` · `invoice.delete` · `invoice.auto_void` · `ledger.modify_posted` · `payment.auto_release` · `stock.silent_adjust` · `rbac.modify_permissions` · `backup.overwrite_tenant` · `super_ghost.*` · `llm.execute_python_code` (`D-39`).

---

## 3. Subscribable Real-Time MCP Resources (`erp://...`)
* `erp://inventory/stock-levels/{warehouse_id}` — Fires update notification when any SKU crosses reorder point or hits zero.
* `erp://orders/pending-demands` — Live stream of open `#CD` customer demands needing sourcing.
* `erp://approvals/pending-queue` — Live list of pending credit overrides, PO approvals, and AI drafts.
* `erp://vans/{van_id}/custody-ledger` — Live van stock & EOD settlement status.
* `erp://kb/sop-and-fitment/{slug}` — Read-only tenant SOPs and vehicle fitment manuals.

---

## 4. Interactive MCP Apps Extension (`ui://` — `SEP-1865`)
Every interactive UI widget is served as `text/html;profile=mcp-app` inside a **deny-by-default CSP sandboxed iframe** communicating strictly over auditable JSON-RPC:
* `ui://commerce/product-carousel` — Interactive recommended parts cards (photo, SKU, fitment check, live 3-state stock, UoM picker, Add to Basket / Order Now).
* `ui://commerce/order-confirm-card` — Full itemized order summary + delivery/pickup choice + explicit **Confirm Order** button.
* `ui://forms/ocr-autofill-verify` — Split-view scanned invoice image + pre-filled editable form fields color-coded by confidence (Green/Amber/Red) + **Verify & Commit** button.
* `ui://forms/voice-command-confirm` — Bilingual raw + normalized transcript + pre-filled action form + **Verify & Save** button.
