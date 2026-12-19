# 01 — Master Development Strategy, Core Engine First Architecture & Phased Build Order

**Version:** `v5.0-FINAL-SOT`  
**Core Principle:** Build a **bulletproof, minimal, immutable Core Engine first** so every subsequent ERP module, frontend app, theme, mobile wrapper, MCP tool, and commercial AI SaaS addon plugs into it cleanly without ever rewriting Layer 1.

---

## 1. Strategic Architecture Approach: "The 4-Ring Concentric Build Model"

Instead of building a messy monolith where POS, AI, themes, and database queries are tangled together, Haseeb Autos ERP is engineered in **4 strict concentric rings**:

1. **Ring 1 — Immutable Core Engine (`core-api` Foundation + `SaaS-Control` Module #1):**  
   The kernel that owns identity, multi-tenancy, permissions, database portability, auto-numbering, audit chains, settings precedence, localization, plugin registry, API/MCP token vault, and event outbox. **Once Ring 1 passes its conformance suite, its core contracts rarely change.**
2. **Ring 2 — Core Commerce & Operations Modules (Single Inventory & Single Accounting Engine):**  
   Catalogue, Inventory, POS Counter, Customers/Khata, Unified Purchasing (Demand -> PO -> 8-Stage GRN), Field Van Distribution (14-Step Custody), Warehouse Fulfillment, Delivery POD, and Double-Entry Accounting + Pakistan FBR Tax Adapter.
3. **Ring 3 — Decoupled Headless Client Apps, Themes & Mobile Wrappers:**  
   Independent React 19 + TypeScript + Vite 8 apps (`WEB-ERP`, `WEB-POS`, `WEB-STORE`, `APP-WMS`, `APP-FIELD`, `APP-DELIVERY`, `APP-CHAT`, `PORTAL-CUSTOMER`, `PORTAL-VENDOR`, `EXT-PRICE`) + Theme Engine (4 Orthogonal Shells × Installable Theme Packages) + Capacitor 8 (Android/iOS) + Tauri 2 (Desktop).
4. **Ring 4 — Enterprise AI Powerhouse, Dual-Role MCP & Commercial Agent Studio:**  
   Hybrid RAG v2.0 (MariaDB 11.8 `VECTOR` + BM25 + RRF), Stateless Streamable HTTP MCP Server + Client (`laravel/mcp`), Interactive MCP Apps (`ui://`), Botpress-Grade Visual + Conversational `APP-AGENT-STUDIO` (Standalone SaaS + Embedded), Agentic In-Chat Ordering, Auto-OCR -> Auto-Fill Popup Engine, and Adaptive Multilingual Voice Engine (`Silero VAD` + Hardware AEC + `Qwen3.5` + Pakistani Urdu/Punjabi Models).

---

## 2. Exact Answer: What Gets Built FIRST inside the Core Engine? (Core Engine MVP — Phase P0)

Before writing a single POS screen or AI agent, **Phase P0 (Core Engine MVP)** MUST ship these **14 non-negotiable foundation capabilities**:

| Order | Core Engine Component | Why It MUST Ship in Core Engine Day-1 (Cannot Be Retrofitted Cheaply) |
| :--- | :--- | :--- |
| **01** | **Monorepo + 6-Layer Clean Modular Monolith + CI Gates** | Enforces strict module boundaries (`Pest Arch` + `Deptrac`), banned-SQL linter, and 3-engine DB test matrix (MariaDB 11.8 + MySQL 8.4 + PostgreSQL 16) from Commit #1. |
| **02** | **Multi-Tenant Isolation (`business_id` + Composite UKs `AM-38`)** | Every table carries `business_id`, client-generated `ulid`, sync columns (`version`, `updated_at`, `deleted_at`, `writer_epoch`), and composite `(business_id, ...)` unique indexes. Free self-hosted runs as `business_id = 1`. |
| **03** | **Module #1: `SaaS-Control` (Hybrid Free/Paid + DB Router)** | Enables conditional Free vs. Paid SaaS plans, atomic quota/entitlement checks, and `db_connection_name` routing (Shared DB for Free/Starter/Pro; Dedicated DB for Enterprise Paid). |
| **04** | **3-Portal Identity, Auth & Security Kernel** | Stateless **RS256 JWT + OAuth 2.1 (Laravel Passport) + Sanctum Device Tokens + Fortify FIDO2 Passkeys/TOTP** + isolated **Super Ghost Owner Control Plane** (separate build, 404 masking, FIDO2 + mTLS) + Regular Admin Panel + User/Portal Auth. |
| **05** | **Pure-JSON RBAC / ABAC & Field-Masking Policy Engine (`D-93`)** | Permissions, branch/warehouse scopes, and hidden sensitive fields (`cost_price`, `profit_margin`) stored as pure JSON data so Laravel, NestJS, ASP.NET Core, and React evaluate identical rules. |
| **06** | **Admin API Key & MCP Token Center (`SCR-API-MCP-KEYS`)** | Generates scoped API Keys (`hbc_live_...`, hashed SHA-256/Argon2id) and OAuth 2.1 clients with granular scopes, rate limits, IP allowlists, instant revocation, and ready-to-paste MCP/SDK configs. |
| **07** | **Unified Auto-Numbering & Serialization Engine** | Configurable document patterns (`{PREFIX}-{BRANCH}-{FY}-{SEQ:5}`), gapless `SELECT ... FOR UPDATE` sequences, and offline `TMP-` to server final number reconciliation. |
| **08** | **7-Level Settings Precedence & Configuration Engine (`D-49..D-57`)** | Typed settings registry with provenance ladder (`Platform -> Capability -> Preset -> Jurisdiction -> Tenant -> Branch -> User`) and Draft -> Preview -> Validate -> Publish -> Rollback. |
| **09** | **Database-Driven Localization Engine (Part 16, `L-01..L-40`)** | 9 translation tables, 4 display modes (`EN`, `UR RTL`, `EN+UR`, `Roman UR`), glossary overrides, missing-key fallback, and cached language bundle API. |
| **10** | **Declarative Plugin, Theme & App Registry (`plugin.json` / `theme.json`)** | Non-destructive lifecycle (`Install -> Enable -> Configure -> Disable -> Uninstall -> Purge`), declarative UI slots, namespaced Dexie tables (`plg_{appId}_*`), and CSS-token-only themes. |
| **11** | **Immutable ULID Audit Chain & Transactional Event Outbox** | Every write emits a ULID-traced immutable audit log + outbox domain event inside the exact same DB transaction (`64+` catalog events + HMAC-SHA256 webhooks). |
| **12** | **OpenAPI 3.1.0 Contract Generator (`Scramble`) + TS Client (`@hey-api/openapi-ts`)** | Auto-generates `openapi.yaml`, typed frontend SDK, Zod 4 validation mirrors, and black-box contract conformance tests on every PR — guaranteeing zero frontend-backend drift. |
| **13** | **Offline Sync Protocol (`AM-39, AM-40, AM-44`) & Shop Open/Close Gate (`HTTP 423`)** | Dependency-aware outbox replay, `sync_outbox_quarantine`, client-ULID resolution, `contract_version`/`client_schema_version` + N-1 upcasters, device operator verifiers, and branch shift gate. |
| **14** | **Observability, Health Probes, Backup & Tenant-Scoped Logical Restore (`AM-43`)** | Structured JSON logs, `/v1/health`, nightly backups, Platform DR PITR strictly separated from Tenant logical export/preview-restore, and CI restore drills. |

---

## 3. Complete Step-by-Step Build Sequence (Phase P0 through Phase P9)

### Phase P0 — Core Engine Foundation & `SaaS-Control` (Weeks 1–3)
* **Ships:** All 14 Core Engine components listed above + Core Portable SQL Migrations (Part 1: Tenancy, Auth, RBAC, Settings, Localization, Audit, Outbox, Plugin/Theme Registry, API Keys, Super Ghost Auth) + CI 3-Engine Portability Pipeline + `openapi.yaml` v1.0.
* **Exit Gate:** 100% pass on Multi-Tenant Isolation Tests (Tenant A cannot read/write Tenant B), Portable SQL Matrix (MariaDB 11.8 + MySQL 8.4 + PostgreSQL 16), Super Ghost Zero-Enumeration 404 Tests, and OpenAPI Contract Conformance Suite.

### Phase P1 — Enterprise Shell, UX Engine & Theme System (Weeks 4–5)
* **Ships:** Single React 19 + TS 5.9 + Tailwind v4 frontend foundation (`packages/ui`, `packages/tokens`, `packages/api-client`, `packages/i18n`, `packages/offline` Dexie 4, `packages/tables` TanStack Table v9, `packages/forms`), 4 Orthogonal Shells (`-HBC-Core-OS`, `-HBC-Classic-Desk`, `-HBC-Touch-Flow`, `-HBC-Focus-Zen`), Theme Loader, **Global Right-Click Context Menu Engine**, **Google/ChatGPT-Style Settings Overlay Modal**, **Zero-Data-Loss Auto-Save + Background Task Manager**, **Contextual Multi-Window Engine (4-Level Disclosure)**, LIFO `useDismissLayer`, `Ctrl+K` Command Palette, 9-Dot App Switcher, and 4-Mode Trilingual RTL.
* **Exit Gate:** WCAG 2.2 AA audit pass, 360px–1920px zero-overflow pass, Urdu RTL visual snapshot pass, Right-Click & Settings Auto-Save E2E pass, and Theme hot-swap test (install new theme folder with zero React code changes).

### Phase P2 — Core Trading Loop: Catalogue, Inventory & Offline POS (Weeks 6–8)
* **Ships:** Catalogue (422+ real SKUs, multi-barcodes, UoM packs, Vehicle Fitment, Interchangeable Alternate Parts, 8-step Pricing Engine + Margin Floor Guard + Last-Sold-Price Memory), Unified Inventory Engine (5 logical stock locations, `StockLockService` canonical locking `AM-26`, `lots` normalization `AM-45`, Stock Overview with Health Pills, Transfers, Adjustments, Counts), Customers & Khata Credit Control, and **Offline-First Counter POS (`WEB-POS`)** (Mandatory Shop Open Gate, `F2–F10` + `Alt+1..8` shortcuts, Split Payment, Hold/Park Bill, Referral Mechanic QR, 80mm/58mm Thermal Print, Offline `TMP-` queue + 7-day offline drill).
* **Exit Gate:** Real CSV Import Wizard drill (handling 133 `WS > RT` anomalies in Owner Decision Queue), 7-day offline POS replay drill with zero double-charging, and 50,000-SKU table virtual-scroll performance test (`<100ms` barcode scan-to-cart).

### Phase P3 — Connected Supply Chain: Demand -> Bulk PO -> 8-Stage GRN (Weeks 9–10)
* **Ships:** Multi-Item Customer Demand (`#CD`, listed + unlisted custom parts, Advance/Bayana token receipt), Bulk Multi-Vendor PO Builder (`#PR` -> `#PO`, supplier price history comparison), **8-Stage / 7-Role Physical Receiving & Auto-Load GRN** (Gate Entry -> Receiving Bay -> PO Matching -> Blind Physical Count -> Discrepancy -> Draft -> Supervisor Approval -> Bin Putaway), Landed Cost Allocation (`AM-41` on-hand vs consumed split), 3-Way Supplier Invoice Matching, and Bilingual Customer Arrival Notification.
* **Exit Gate:** End-to-end `#CD -> #PO -> #GRN -> Stock + WAC Costing -> Customer Alert -> Counter/Delivery Fulfilment` automated test with partial delivery keeping demand open.

### Phase P4 — Dedicated Mobile Apps: Warehouse, Field Van & Delivery POD (Weeks 11–13)
* **Ships:**
  * `APP-WMS` (Warehouse Mobile PWA/Capacitor: Receive & Putaway, Empty-Start Two-Column Pick Verification Gate, Pack & Label, Dispatch).
  * `APP-FIELD` (Field Sales & Supply Van App: Route Planning, **14-Step / 5-State Warehouse-to-Van Issuance**, Customer-Wise Picking/Packing, 9-State Visit & Offline Order Capture, Multi-Invoice Recoveries, Quarantine Returns/Damages, Route Expenses, MapLibre + Google Maps Adapter, **10-Step Non-Silent EOD Van Settlement**).
  * `APP-DELIVERY` (Driver POD App: Manifest, GPS/Photo/Signature Proof of Delivery, COD Cash Handover, Failed Delivery Reasons).
* **Exit Gate:** Full Van Stock formula reconciliation (`Expected = Opening + Issued + Received - Sold + Returned - Damaged - Expired ± Transfers`) + Offline field sync conflict quarantine drill.

### Phase P5 — Unified Accounting, Finance, Tax, Reporting & Continuity (Weeks 14–16)
* **Ships:** 4-Level Chart of Accounts (Candela parity), Double-Entry Auto-Journals (`AM-41` COGS-at-commit + variance journals, `AM-42` Hamilton largest-remainder rounding), Bank Reconciliation, **Post-Dated Cheques (PDC)** lifecycle with auto Khata reversal on bounce, Shift-Linked Petty Cash & Staff Advances, **Pakistan Tax Pack** (FBR PRAL DI API v1.12 Sandbox-First, Sec 6A E-Commerce Tax, PRA/KPRA/SRB configurable rules), Report Builder + Scheduled Exports, **12-Output Visual Designer Studios** (Cards, Labels, Receipts, Quotes, Warranties), and Optional Google Sheets/Drive Fallback Continuity Drill.
* **Exit Gate:** Trial Balance equilibrium proof across 10,000 simulated transactions + FBR Sandbox QR/UIN generation + Backup/Restore drill.

### Phase P6 — Omnichannel Commerce, Messaging, Promotions & Loyalty (Weeks 17–19)
* **Ships:** Public Headless Storefront (`WEB-STORE` at `haseebautos.com` — Hybrid Modes A–D pricing, My Garage fitment, 3-state honest stock), Authenticated `PORTAL-CUSTOMER`, Unified `APP-CHAT` (3-Mode Contextual Messenger + Laravel Reverb + WhatsApp Cloud API + Chatwoot-style Amber Private Internal Notes + HITL Shared Inbox), Promotions Engine (Time/Role/Product/Bundle/Category + Margin Floor), Membership/Referral Cards + Mechanic Commissions (with return clawback), Loyalty Points & PKR Gift Cards, Abandoned Cart Recovery, and Marketplace Connectors (Daraz Lazop HMAC, Shopify GraphQL, Meta Catalogue Feed, OLX Assisted, eBay OAuth2 + Marketplace Fee/Profit Calculator + `channel_intake_queue` safety layer `PRD-ISL-001`).
* **Exit Gate:** Marketplace webhook storm stress test (`channel_intake_queue` prevents overselling) + Storefront Lighthouse Performance >=90 & Core Web Vitals pass.

### Phase P7 — Enterprise AI Powerhouse: Hybrid RAG v2.0, Dual-Role MCP, Voice & OCR (Weeks 20–23)
* **Ships:**
  * **Hybrid RAG v2.0 Engine:** MariaDB 11.8 LTS Native `VECTOR(N)` HNSW + BM25 Full-Text + Reciprocal Rank Fusion (RRF) + Pre-Retrieval Tenant/RBAC Gate + Cross-Encoder Reranker + Mandatory Citations + 80% Context Cap + Auto-Summarization.
  * **Dual-Role Stateless MCP (`laravel/mcp`):** Operational ERP MCP Server (Phase 7a Read-Only Resources/Tools -> Phase 7b Draft-Only Tools + **MCP Apps `ui://` Interactive Widgets**), Outbound MCP Client with **SHA-256 Canonical Schema Hash Pinning**, OAuth 2.1 (`RFC 9700`) + OAuth 2.0 (`RFC 9728`/`RFC 8707`), and Offline POS/Tauri **`stdio`-only** local bridge.
  * **Voice & OCR Auto-Fill Engine (`VCE v2.0`):** Online-First + LiveKit WebRTC + Local `Silero VAD v6.2.3` + Hardware AEC + Barge-In Cancellation Tokens + Live Hardware Micro-Benchmark & Hysteresis Selector (`Eco`/`Balanced`/`Performance`) + `Qwen3.5` 2-stage cleanup + Auto-OCR -> **In-Chat Preview + Auto-Filled Form Popup -> Mandatory Human Verification** (Zero Silent Ghost Actions) + Commercial-Safe Pakistani Urdu/Punjabi Model Catalog (`LICENSE_AUDIT_GATE`).
* **Exit Gate:** OWASP MCP security pen-test (prompt injection, schema poisoning hash-block, cross-tenant RAG leak = 0%), Pakistani Urdu/Punjabi/Roman Urdu ASR golden-set evaluation, and OCR Auto-Fill human-verification E2E test.

### Phase P8 — Commercial AI Agent Studio, Vendor Commerce Ecosystem & Browser Extension (Weeks 24–27)
* **Ships:**
  * **`APP-AGENT-STUDIO` (Embedded + Standalone Plugin + Commercial SaaS):** Botpress-inspired Dual Builder (Visual Node Canvas + Conversational *"Build & Fix with AI"*), 8 Built-in Sub-Agents, `HbcZai` Typed SDK, Automated Eval Runner, Embeddable `<HbcWebchat>` SDK with bi-directional host events, and **Agentic In-Chat Product Recommendations & Direct Ordering**.
  * **Vendor Commerce Ecosystem (VCE):** `PORTAL-VENDOR`, 8 Fulfilment Models (`MV, CV, FBP, FBV, DS, WS, FR, HY`), Three-Way Inventory Ownership, Automated Vendor Settlements, Compliance & Control Tower.
  * **`EXT-PRICE` (Manifest V3 Browser Extension):** Chrome/Edge/Brave/Opera/Firefox competitor price tracking (Daraz, Amazon, Google) + quick ERP capture + side-panel AI.
* **Exit Gate:** Standalone Agent Studio SaaS tenant signup -> build Urdu sales agent -> embed `<HbcWebchat>` -> customer orders product inside chat -> verified order lands in ERP Unified Order Hub.

### Phase P9 — Native Packaging, Polyglot Readiness, Hardening & Launch (Weeks 28–30)
* **Ships:** Capacitor 8.6 Android APK/AAB & iOS IPA (with WhisperKit CoreML + Native AEC), Tauri 2.12 Windows/macOS/Linux Desktop builds (with LAN Branch AI Server auto-discovery), Polyglot API Gateway validation (verifying Node/NestJS and ASP.NET Core boilerplates pass the exact same OpenAPI 3.1 + RS256 JWT conformance tests), OWASP ASVS 5.0 Level 2 Audit, Chaos/Failover Drills, and Production Cutover.

---

## 4. Polyglot Coexistence Strategy (Laravel + Node.js/NestJS + ASP.NET Core)

While **v1 ships on Laravel 13.x + PHP 8.4 + MariaDB 11.8 LTS**, the repository includes **ready-to-boot boilerplates** in `07-POLYGLOT-BOILERPLATES/` for:
1. **`01-laravel-core-api/`** — Primary Modular Monolith Core Engine.
2. **`02-nodejs-nestjs-service/`** — Optional high-concurrency TypeScript microservice host (ideal for Realtime AI Agent Studio Canvas, LiveKit Voice Worker, or MCP Aggregator).
3. **`03-aspnet-core-service/`** — Optional Enterprise C# / .NET host (ideal for Enterprise SQL Server clients, Heavy BI/Finance reporting, or Windows-native corporate deployments).

All three share:
* The exact same **OpenAPI 3.1.0 Contract** (`contract/openapi.yaml`)
* The exact same **Stateless RS256 JWT / OAuth 2.1 JWKS Auth**
* The exact same **Pure-JSON `AccessPolicyConfig` RBAC rules**
* The exact same **Portable SQL Schema** & **Domain Event Envelope** behind one **API Gateway (`Nginx / Caddy / Traefik`)**.
