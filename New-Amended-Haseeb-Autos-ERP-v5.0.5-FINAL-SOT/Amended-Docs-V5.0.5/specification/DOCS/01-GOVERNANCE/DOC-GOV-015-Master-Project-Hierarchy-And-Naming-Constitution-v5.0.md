# Haseeb Autos ERP — Master Project Folder Hierarchy, Governance Tree & Complete Naming Conventions Constitution (`v5.0-FINAL-SOT`)

> **Document ID:** `DOC-GOV-015` · **Version:** `5.0.0-FINAL-SOT` · **Date:** December 18, 2026  
> **Status:** Authoritative & Ratified (Non-Destructive Additive Constitution — preserves 100% of `PRD-01..04` v3.2.1-SOT, `Stage-5` Supplements `05..08`, `Architecture-Amendments.md` `AM-01..AM-45`, `ADR-001..ADR-025`, and `ITERATION-02` with ZERO deletions)  
> **Governing Method:** **No-Information-Loss Rule** — Existing SOT PRDs (1.12 MB baseline) are NEVER summarized or stripped. Every folder tree, module boundary, and naming convention below reconciles `Backend PRD §0.8–§0.9`, `Frontend PRD §0.8–§0.10`, `Implementation PRD §0.7`, `Arena 10-Pillar DOCS/`, `AM-04`, `AM-05`, `AM-06`, `AM-07`, `AM-20`, `ADR-002`, `ADR-006`, `ADR-009`, `ADR-010`, and `v5.0` Powerhouse Extensions (`AM-46..AM-60`) into ONE single authoritative map.

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document** | Master Project Folder Hierarchy, 10-Pillar Governance Tree & Complete Naming Constitution |
| **Supersedes / Reconciles** | Reconciles `PRD-02 §0.8–§0.9`, `PRD-03 §0.8–§0.10`, `PRD-04 §0.7`, `AM-04`, `AM-07`, `AM-20`, `DOCS/00-INDEX..09-AUDITS`, and adds v5.0 Polyglot, MCP, Hybrid RAG, Voice/OCR, Agent Studio & Super Ghost trees |
| **Official Production Domain** | `https://haseebautos.com` (`app.haseebautos.com`, `api.haseebautos.com/v1/`, `agents.haseebautos.com` — ZERO `.pk` references) |
| **Core Platform Layers (7 Layers per `ADR-009`)** | `1. Apps` · `2. Services` · `3. Modules` · `4. Plugins` · `5. Themes` · `6. Skins` · `7. Templates` |
| **Audience** | Business Owner, Enterprise Architects, Backend Developers (Laravel / NestJS / ASP.NET Core), Frontend & Theme/Skin Developers, Plugin Authors, DevOps/Release Engineers, AI Coding Agents |
| **Enforcement** | Automated CI checks (`Pest 4 Arch`, `Deptrac`, `CI ->unique() lint`, `OpenAPI 3.1 Scramble Gate`, `Super Ghost Zero-Footprint Scan`, `Placeholder Hygiene Scan`) |

---

## PART 1 — The 7-Layer Platform Composition Model (`ADR-009` / `ADR-010` — Restored & Locked)

Every file and folder in the entire repository belongs to **exactly one** of the 7 ratified platform layers so nothing blurs boundaries or causes developer confusion:

| Layer | Official Definition (SOT Locked — Never Conflated) | Owns | Lives In |
| :--- | :--- | :--- | :--- |
| **1. Apps (Surfaces)** | Role-scoped build targets compiled from **ONE React 19 + TypeScript 5.9 codebase** (`ADR-006` — zero separate frontend repos, zero rewrite) | Route trees, entry points, PWA manifests, surface layouts | `apps/{surface}/` (`main`, `pos`, `store`, `warehouse`, `field`, `delivery`, `chat`, `customer`, `vendor`, `extension`, `agent-studio`) + strictly isolated `super-ghost-console/` |
| **2. Services (Backend Hosts)** | Deployable backend runtime engines speaking the exact same OpenAPI 3.1.0 contract, pure-JSON policies & event envelope | HTTP/MCP/Queue/WebSocket/Voice execution runtimes | Primary: Laravel 13.x monolith (`app/`); Optional Polyglot Hosts: `services/agent-runtime-nestjs/`, `services/enterprise-engine-dotnet/`, `services/voice-ocr-sidecar-python/` |
| **3. Modules (15 Canonical Domains per `AM-04`)** | Strictly isolated business domains inside the Laravel Modular Monolith (zero cross-module Eloquent model imports; DTOs only per `AM-34`) | Domain rules, Actions, Services, Repositories, Models, Per-Module HTTP (`AM-20`), Events, Tests | `app/Modules/{CanonicalModule}/` |
| **4. Plugins & Packs (`D-103`, `PRD-PLS-001`)** | Declaratively installed, non-destructive vertical/country/feature extensions (`plugin.json` manifest, scoped API token, sandboxed UI slots, `plg_{slug}_*` Dexie tables) | Pakistan FBR Tax Pack, Haseeb Autos OEM Pack, Commercial Agent Studio Standalone Plugin, Daraz/Shopify Connectors, Google Sheets Continuity Fallback, Future HR/Payroll | `plugins/{plugin-slug}/` |
| **5. Themes (`ADR-009`)** | Structural layout, shell posture, navigation chrome, workspace docking, and screen archetype layer (NOT colors alone) | 4 Orthogonal Shells (`-HBC-Core-OS`, `-HBC-Classic-Desk`, `-HBC-Touch-Flow`, `-HBC-Focus-Zen`), `Enterprise Classic` (Core Default per `ADR-011`), `HBC Branded Enterprise`, `-HBC-Unified-Enterprise`, `NextGen Enterprise OS` | `packages/shells/` + `themes/` |
| **6. Skins (`ADR-009`)** | **Pure visual design tokens ONLY** (CSS custom properties via Tailwind v4 `@theme inline` — colors, surfaces, borders, radii, shadows, status ramps; zero behavior or layout logic) | 8 Tier-1 Flagship Skins + 9+ Derived Skins + Owner `buildSkinFromRamps()` custom skins, all Light/Dark WCAG 2.2 AA verified | `themes/skins/{skin-slug}/` + `packages/tokens/` |
| **7. Templates (Presets & Studios)** | Versioned, reversible configuration packages & declarative visual print/card/workflow templates | Industry Presets (Auto Parts, Retail, Pharmacy), 12-Output Visual Designer Studio templates, Agent Studio workflow templates | `templates/presets/`, `templates/studios/`, `templates/agents/` |

*Plus **Affordance Profiles (`ADR-010 v2.0`)** operating orthogonally above Themes & Skins: **`Guided`** (explicit labels, beginner-friendly, 1.15× density), **`Hybrid`** (balanced), and **`Power`** (terse, high-density expert 0.85×) — always honoring the 10 Mode-Invariant Guarantees.*

---

## PART 2 — Canonical 15-Module List (`AM-04` + `AM-20` Reconciled)

In `v3.2-SOT`, `Backend PRD §0.8` listed a different 15-folder list than `Module-Boundaries.md` / `D-MODMONO`. **`AM-04` (ADOPT-07, D-107)** permanently resolved that fork, and **`AM-20`** moved controllers/requests/resources **inside each module** so `app/Http/` never becomes a 660-endpoint dumping ground. Every developer and AI agent MUST use this exact canonical 15-module list:

| # | Canonical Module Folder (`app/Modules/...`) | Published Interface Namespace | Sub-Domains Owned Inside This Module (Zero Orphan Folders) |
| :---: | :--- | :--- | :--- |
| **01** | `app/Modules/Identity/` | `Modules\Identity\Contracts` | Auth (Sanctum `__Host-` cookies, Device PATs, TOTP, Passkeys, optional OIDC/OAuth 2.1), Users, Roles, Pure-JSON Permissions & Field Masking (`D-93`), Sessions, Devices, `device_operator_verifiers` (`AM-39`), Break-Glass, `SCR-API-MCP-KEYS` API/MCP Token Vault |
| **02** | `app/Modules/Catalogue/` | `Modules\Catalogue\Contracts` | Products, Variants, Categories, Brands, Units & Conversions, Multi-Barcodes, OEM Cross-References, Substitutes, Vehicle Fitment Matrix, Serialization Templates, Media |
| **03** | `app/Modules/Pricing/` | `Modules\Pricing\Contracts` | 8-Level Pricing Authority Engine, Price Lists, Bulk Slabs, Hybrid Storefront Modes A–D, Customer Last-Sold-Price Memory, Margin Floor Guards, Channel/Marketplace Fee & Net-Profit Calculator, FX Rates |
| **04** | `app/Modules/Inventory/` | `Modules\Inventory\Contracts` | Unified 5-Location Stock Engine (`MAIN_WAREHOUSE`, `RETAIL_COUNTER`, `VAN_ROUTE_STOCK`, `PACKING_DISPATCH`, `QUARANTINE_DAMAGED`), Warehouses, Bins, Normalized `lots` (`AM-45`), `StockLockService` (`AM-26`), Immutable `stock_movements`, Transfers, Adjustments, Blind Counts, Reservations, WMS Pick/Pack/Label, Nightly Reconciliation |
| **05** | `app/Modules/Purchasing/` | `Modules\Purchasing\Contracts` | Suppliers, Customer Demands (`#CD` 9-step lifecycle + Bayana advance), Purchase Requisitions (`#PR`), Bulk Multi-Vendor POs (`#PO`), 8-Stage Physical Receiving (`#GE -> #GRN`), Landed Cost Split (`AM-41`), 3-Way Supplier Invoice Matching (`#SI`), Purchase Returns |
| **06** | `app/Modules/Sales/` | `Modules\Sales\Contracts` | Counter POS (`WEB-POS`), Mandatory Shop Open/Close Gate (`HTTP 423`), Cash Sessions & PKR Denominations, Skimming & Deleted-Line Audit, Multi-Cart/Held Bills, Quotations (`#QT`), Sales Orders (`#SO`), Sales Invoices (`#INV`), Hamilton Rounding (`AM-42`), Returns & RMA Dispositions, Warranty Claims, Workshop Job Cards |
| **07** | `app/Modules/Customers/` | `Modules\Customers\Contracts` | Customers & Shopkeepers, Customer Vehicles, Khata Credit Control & Overdue Enforcement, B2B Verification, CRM Leads/Deals/Activities, Team Tasks, My Work Queue, Customer Portal (`PORTAL-CUSTOMER`) |
| **08** | `app/Modules/Field/` | `Modules\Field\Contracts` | Beat Routes, 9-State GPS Visits, 14-Step Warehouse-to-Van Custody Issuance (`#SIV+#GP`), Van Spot-Billing & Recoveries, Van Returns/Quarantine, Route Expenses, 10-Step Non-Silent EOD Van Settlement, Delivery Manifests, Driver POD & COD Handover |
| **09** | `app/Modules/Finance/` | `Modules\Finance\Contracts` | 4-Level Chart of Accounts, Balanced Double-Entry Journals (`#JE`), Authoritative COGS & Variance Journals (`AM-41`), Payments & Allocations, Post-Dated Cheques (`PDC` bounce reversal), Petty Cash & Staff Advances, Bank Reconciliation, Fiscal Period Locking, Multi-Jurisdiction Tax Engine & Pakistan FBR PRAL DI v1.12 Adapter |
| **10** | `app/Modules/Growth/` | `Modules\Growth\Contracts` | Headless Storefront (`WEB-STORE`) API, Promotions & Campaigns, Loyalty Points, PKR Gift Cards, Referral Agents / Mechanic Cards & Commission Clawback, Abandoned Cart Recovery (`ACR`) |
| **11** | `app/Modules/Messaging/` | `Modules\Messaging\Contracts` | 3-Mode Contextual Messenger (`APP-CHAT`), Laravel Reverb Real-Time Core, Metered WhatsApp Cloud API Templates, Amber Private Internal Team Notes, Unified HITL Support Desk, Notification Center & Escalation Rules, SLA Policies & Timers |
| **12** | `app/Modules/AI/` | `Modules\AI\Contracts` | Enterprise Hybrid RAG v2.0 (MariaDB 11.8 Native `VECTOR` + BM25 + RRF + Pre-Retrieval RBAC), 15 Canonical Specialist Agents, Commercial Visual + Vibe `APP-AGENT-STUDIO`, Embeddable `<HbcWebchat>`, Agentic In-Chat Ordering, Real-Time Voice (LiveKit WebRTC UDP + `Silero VAD v6.2.3` + BVC + AEC), 3-Tier Self-Owned OCR -> Auto-Fill Popup, Hardware Auto-Detect & `LICENSE_AUDIT_GATE` Model Catalog |
| **13** | `app/Modules/Platform/` | `Modules\Platform\Contracts` | Tenancy (`businesses`, `branches`), Module #1 `SaaS-Control` (Hybrid Free/Paid Plans, Quotas, Hybrid DB Router), 3-Way Multi-DB Abstraction + Schema Intelligence + 9-Step Migration Engine, 7-Level Settings Precedence & 10-Scope Policy Engine (`AM-10`), Configuration Trace (`AM-03`), Unified Auto-Numbering, Database-Driven 9-Table Localization (Part 16), Plugin/Theme/Skin Registry, Custom Domains & SSL, White-Label, Workflow Engine, Sync Outbox/Quarantine (`AM-40/44`), Sagas (`AM-02`), Reporting & 12-Output Visual Studios, Document Hub, Bulk Import Decision Queue, Audit Trail, Tenant Logical Backup/Restore (`AM-43`) |
| **14** | `app/Modules/Integrations/` | `Modules\Integrations\Contracts` | Provider Registry, `channel_intake_queue` (`PRD-ISL-001`), Daraz/Shopify/Meta/OLX/eBay Connectors, Payment Gateways (RAAST/JazzCash/EasyPaisa), MapLibre/Google Maps Adapters, Signed Outbound Webhooks, External MCP Client Registry & SHA-256 Hash Pinning, Browser Extension (`EXT-PRICE`) API, Optional Google Sheets/Drive Fallback (`D-33`) |
| **15** | `app/Modules/Vendor/` | `Modules\Vendor\Contracts` | Complete Vendor Commerce Ecosystem (`VCE`): Policy-Driven `PORTAL-VENDOR`, Vendor Permissions, Three-Way Inventory Ownership, 8 Fulfilment Models (`MV/CV/FBP/FBV/DS/WS/FR/HY`), Vendor Product Governance, Split Order Routing, Automated Settlements & Payouts, KYC Compliance, Performance & Control Tower |

*Note on **Super Ghost Owner Control Plane**: `app/SuperGhost/` sits strictly OUTSIDE `app/Modules/` and outside tenant routes (`routes/ghost.php`, mounted exclusively on an isolated edge-protected private origin with Zero-Enumeration `404` masking, mTLS/VPN, and FIDO2 Hardware Passkey).*

---

## PART 3 — Complete Self-Descriptive Repository Folder Hierarchies (All 5 Official Trees Unified)

### 3.1 Tree 1 — Master Root Monorepo Layout (`haseeb-autos-erp/` — Working Delivery Layout `PRD-04 §0.7` Extended)

```text
haseeb-autos-erp/
│
├── README.md                                  # Root onboarding, architecture quick-map & bootstrap commands
├── AGENTS.md                                  # AI coding agent root navigation contract
├── AI_RULES.md                                # Non-negotiable engineering constitution (CI-enforced)
├── CLAUDE.md                                  # Claude Code / IDE agent quick-boot reference
├── DECISION_HIERARCHY.md                      # Authority precedence rules across all documents
├── pnpm-workspace.yaml                        # Frontend apps, shared packages, themes, skins & Node services
├── turbo.json                                 # Monorepo build, lint, typecheck, contract-sync & test graph
├── composer.json                              # Primary PHP 8.4 + Laravel 13.x + laravel/mcp + Pest 4 dependencies
├── docker-compose.yml                         # Profile 2/3 stack (Caddy, PHP/Octane, MariaDB 11.8, Redis, Reverb, Meilisearch, LiveKit)
│
├── app/                                       # [TREE 1: SERVER TREE] Primary Laravel 13.x Modular Monolith (see §3.2)
├── bootstrap/                                 # Laravel framework bootstrap
├── config/                                    # Typed config files (zero committed secrets)
├── database/                                  # ANSI-portable versioned migrations, seeders (presets + CSV), factories
├── routes/                                    # api.php (/v1/*), ai.php (Mcp::web/local), channels.php, web.php, ghost.php (isolated)
├── resources/                                 # Server-rendered print/PDF templates, mail templates, fallback lang
├── public/                                    # Sole web-exposed directory
├── tests/                                     # Pest 4: Arch Boundary, 3-Engine SQL Matrix, Tenant Isolation, Contract, MCP Security
│
├── apps/                                      # [TREE 2: CLIENT TREE] Single React 19 Codebase, Multiple Build Targets (see §3.3)
├── packages/                                  # Shared versioned frontend packages (ui, ux-engine, shells, data-grid, tokens, i18n, offline, voice-ocr-sdk, webchat-sdk, api-client, permissions)
├── themes/                                    # Installable Experience Themes & Pure CSS-Token Skins (ADR-009)
├── wrappers/                                  # Native wrappers: mobile-capacitor/ (Android/iOS) & desktop-tauri/ (Win/Mac/Linux)
├── e2e/                                       # Playwright journeys, 7-day offline drills, RTL visual baselines at 6 widths
│
├── services/                                  # [POLYGLOT & SIDECAR SERVICES] Optional Coexisting Runtimes
│   ├── agent-runtime-nestjs/                  # Boilerplate #2: Node.js + NestJS + TS (Agent Canvas / MCP Aggregator)
│   ├── enterprise-engine-dotnet/              # Boilerplate #3: ASP.NET Core C# + EF Core (SQL Server / Enterprise BI)
│   └── voice-ocr-sidecar-python/              # Optional Profile 2/3 & Shop LAN PC sidecar (LiveKit + Silero VAD + Qwen3.5 + PaddleOCR)
│
├── plugins/                                   # [INSTALLABLE PLUGINS & PACKS] Declarative plugin.json Addons (Zero Core Edits)
│   ├── pack-pakistan-fbr-tax/                 # Country Pack: FBR PRAL DI v1.12, Sec 6A, PRA/KPRA/SRB, Raast/JazzCash/EasyPaisa
│   ├── pack-haseeb-autos-oem/                 # Industry Pack: Automotive OEM Fitment, My Garage, Alternate Parts, Workshop Jobs
│   ├── plugin-agent-studio/                   # Standalone + Embedded Commercial Visual/Vibe AI Agent Studio
│   ├── plugin-daraz-connector/                # Daraz Lazop HMAC Marketplace Connector
│   ├── plugin-google-continuity-fallback/     # Independent D-33 Google Apps Script/Sheets Continuity Fallback
│   └── plugin-hr-payroll-future/              # Parked optional future HR/Payroll plugin slot
│
├── templates/                                 # [LAYER 7: TEMPLATES] Presets, 12-Output Visual Studios, Agent Blueprints
│   ├── presets/                               # auto-parts.preset.json, general-retail.preset.json, pharmacy.preset.json
│   ├── studios/                               # Declarative templates for 12 visual card/label/receipt/quote studios
│   └── agents/                                # Pre-built Urdu/Punjabi/EN sales, support, demand & OCR agent templates
│
├── contract/                                  # [GENERATED SHARED CONTRACTS] Single Seam Between All Stacks (Committed in CI)
│   ├── openapi/openapi-v1.yaml                # Auto-generated OpenAPI 3.1.0 via Scramble (NEVER hand-edited)
│   ├── mcp/                                   # erp-mcp-tools-v1.json (with SHA-256 hash pins), resources, mcp-apps-manifest.json
│   ├── events/event-catalog-v1.json           # 74 canonical domain events + JSON schemas
│   ├── policies/access-policy-schema.json     # Pure-JSON RBAC/ABAC/Field-Masking schema (shared PHP/TS/C#)
│   └── manifests/                             # plugin.schema.json, theme.schema.json, skin.schema.json, preset.schema.json
│
├── specification/                             # [TREE 3: DOCS & GOVERNANCE TREE] Exact 10-Pillar DOCS/ + Full PRDs/ (see §3.4)
│   ├── DOCS/                                  # 00-INDEX through 09-AUDITS + _ARCHIVE (strict 10-pillar compliance!)
│   ├── PRDs/                                  # Complete verbatim v3.2.1/v4.4.0 4 SOT PRDs + Stage-5 (05–08) + Stage-6 (09–14)
│   └── 99-SOURCE-ARCHIVE/                     # Unmodified verbatim historical archive (No-Information-Loss Law)
│
├── deploy/                                    # [TREE 4: DEPLOY & RELEASE TREE]
│   ├── environments/                          # Commented .env templates per profile (profile-1-shared, profile-2-vps, profile-3-cluster)
│   ├── gateway/                               # Caddy / Nginx polyglot routing + Super Ghost Zero-Enum 404 mTLS config
│   ├── releases/                              # Checksummed release & rollback scripts
│   ├── migrations/                            # Pre-flight & post-flight DB verification checks
│   └── fallback/                              # Independent D-33 fallback config & sync rules (never shares primary config)
│
├── tools/                                     # Repository automation, generators & CI gate scripts
│   ├── scripts/                               # manifest-rebuild, unique-lint, macro-hygiene-scan, super-ghost-leak-scan, key-extract
│   └── reports/                               # Gate artifacts per release (coverage, WCAG contrast, 3-engine matrix, Lighthouse)
│
└── storage/                                   # Backups, exports, restore drills, local model cache (NEVER inside public/)
```

---

### 3.2 Tree 2 — Backend Server Tree (`app/` — `PRD-02 §0.8` Reconciled with `AM-04`, `AM-20`, `MCP`, & `SuperGhost`)

```text
app/
├── Console/                                   # Scheduled commands, cron-hardened Profile-1 queue drainer (AM-15), nightly stock reconcile
├── Exceptions/                                # Canonical error taxonomy (409/412/422/423/429 per AM-31) & localized API renderer
├── Http/                                      # BOOTSTRAP & CROSS-CUTTING MIDDLEWARE ONLY (AM-20: zero module controllers here!)
│   └── Middleware/
│       ├── ResolveTenantContext.php           # Request-scoped business_id from verified session/token (Octane-safe AM-16)
│       ├── EnsureShopSessionOpen.php          # Global HTTP 423 SHOP_SESSION_CLOSED write gate (D-120)
│       ├── EnforceIdempotencyKey.php          # INSERT-first AM-25 idempotency check (UNIQUE business_id + key)
│       ├── ResolveLocaleAndDisplayMode.php    # 4-mode i18n header & user preference resolver
│       ├── PropagateUlidTrace.php             # X-Request-ULID end-to-end correlation
│       └── EnforceSaasQuota.php               # Atomic Module #1 SaaS-Control entitlement & rate-limit gate
│
├── Core/                                      # LAYER 1–3 IMMUTABLE KERNEL (Zero vertical business logic)
│   ├── Contracts/                             # Engine-agnostic Repository, VectorStore, SearchDriver (AM-18), Locking (AM-01) interfaces
│   ├── Database/                              # 3-Way Multi-DB Adapters (MariaDB/MySQL/PG/MSSQL/Mongo), Schema Intelligence, 9-Step Migrator
│   ├── Policy/                                # Pure-JSON RBAC/ABAC Evaluator + Server-Side Field Masking Serializer (D-93)
│   ├── Config/                                # 7-Level Settings Ladder + 10-Scope Policy Ladder + Configuration Trace Tool (AM-03/AM-10)
│   ├── Numbering/                             # Gapless SequenceGeneratorService (FOR UPDATE) + Offline TMP- Resolver
│   ├── Saga/                                  # Multi-step Saga Orchestrator & Compensation Registry (AM-02: saga_instances/saga_steps)
│   ├── Outbox/                                # Transactional Domain Outbox + Signed HMAC-SHA256 Webhook Dispatcher
│   └── Audit/                                 # Async Daily Merkle-Style Hash-Chained ULID Audit Sealer (AM-27)
│
├── Modules/                                   # THE 15 CANONICAL DOMAIN MODULES (AM-04 — Strict Pest Arch & Deptrac Boundary!)
│   ├── Catalogue/                             # Reference template for ALL 15 modules:
│   │   ├── Http/                              # AM-20: Per-module HTTP layer (thin — validate, authorise, delegate, respond)
│   │   │   ├── Controllers/                   # Thin stateless controllers (Octane-safe)
│   │   │   ├── Requests/                      # One FormRequest per write operation
│   │   │   └── Resources/                     # Field-masked API Response Resources (D-93)
│   │   ├── Contracts/                         # Published cross-module Service Interfaces (DTOs ONLY per AM-34!)
│   │   ├── Data/                              # Typed, immutable DTOs (zero Eloquent models leak across modules!)
│   │   ├── Actions/                           # One transactional class per use case (PostSalesInvoice, CreateProduct)
│   │   ├── Services/                          # Domain logic (PricingService, StockLockService AM-26, PostingMap)
│   │   ├── Models/                            # Internal Eloquent models (private to this module!)
│   │   ├── Policies/                          # Module authorization policies
│   │   ├── Repositories/                      # Repository implementations behind Core/Contracts interfaces
│   │   ├── Rules/                             # Pure domain validators
│   │   ├── Events/                            # Canonical past-tense dotted domain events
│   │   ├── Listeners/                         # In-process reactions
│   │   ├── Jobs/                              # Queued async workers
│   │   ├── routes.php                         # Module's own versioned routes (/v1/...)
│   │   └── Tests/                             # Unit, Integration, Tenant Isolation & Arch boundary tests
│   │
│   ├── Identity/    Pricing/      Inventory/   Purchasing/   Sales/
│   ├── Customers/   Field/        Finance/     Growth/       Messaging/
│   ├── AI/          Platform/     Integrations/ Vendor/
│
├── Mcp/                                       # DEDICATED THIN MCP ADAPTER LAYER (Official laravel/mcp 13.x — ZERO raw SQL!)
│   ├── Servers/                               # ErpOperationalServer (Stateless HTTP), ErpLocalPosServer (stdio), DevDocsServer, PartnerVirtualServer
│   ├── Tools/                                 # Tier-1 Read Tools & Tier-2 Draft-Only Tools (delegate strictly to app/Modules/*/Actions)
│   ├── Resources/                             # Subscribable erp:// Resources (stock, demands, approvals, vans, kb)
│   ├── Prompts/                               # Bilingual Urdu/Punjabi/EN prompt templates
│   ├── Apps/                                  # Interactive MCP Apps (ui:// SEP-1865: product carousel, order confirm, OCR auto-fill verify)
│   ├── Clients/                               # Outbound MCP Client Manager + SHA-256 Canonical Schema Hash Pinning
│   └── Security/                              # OAuth 2.1 RFC 9700 + OAuth 2.0 RFC 9728/8707 Validator, Origin Check, Cross-Server Tool-Shadowing Isolator
│
├── SuperGhost/                                # STRICTLY ISOLATED OWNER-ONLY CONTROL PLANE (Zero tenant routes, Zero public refs!)
│   ├── Middleware/                            # ZeroEnumeration404Middleware, VerifyMtlsCert, RequireFido2Passkey
│   ├── Controllers/                           # Platform Landlord, Regular Admin Delegation, Global Kill Switches, Platform PITR DR
│   └── Audit/                                 # Append-only WORM ghost_audit_worm writer
│
├── Providers/                                 # One ServiceProvider per module + CoreServiceProvider + McpServiceProvider
└── Support/                                   # Shared primitives: MoneyDecimal, Quantity, UlidGenerator, Clock, TraceContext
```

---

### 3.3 Tree 3 — Frontend Client Tree (`apps/`, `packages/`, `themes/` — `PRD-03 §0.8` + `ADR-006` + `ADR-009` + v5.0 UX Engine)

```text
apps/                                          # ONE React 19 + TS 5.9 codebase; multiple independent Vite 8 build targets (ADR-006)
├── main/                                      # WEB-ERP: Main ERP & Delegated Regular Admin (/app/*)
│   ├── src/
│   │   ├── screens/                           # Feature folders: ONE screen = ONE self-contained folder (PRD-03 §0.9)
│   │   │   └── catalogue/
│   │   │       └── product-list/
│   │   │           ├── product-list.tsx       # Screen component (<=200px chrome, clean progressive disclosure)
│   │   │           ├── product-list.test.tsx  # Unit + RTL + a11y + permission tests
│   │   │           ├── product-list.demo.tsx  # Isolated Storybook/demo entry
│   │   │           ├── columns.tsx            # TanStack Table v9 columns (incl. all marketplace price cols + inline edit)
│   │   │           ├── queries.ts             # Generated TanStack Query hooks
│   │   │           ├── schema.ts              # Zod 4 validation mirrored from OpenAPI 3.1
│   │   │           ├── context-menu.ts        # Opt-in Right-Click / Long-Press / 3-dot contextual actions
│   │   │           └── settings-overlay.tsx   # Google/ChatGPT-style Settings Gear (⚙) auto-save popup
│   │   ├── routes/                            # Typed TanStack Router tree with URL query hydration (?q=, ?status=, ?tab=)
│   │   ├── layout/                            # Shell host instance
│   │   └── main.tsx                           # Providers, router, Dexie 4, service worker prompt guard
│   ├── vite.config.ts                         # Per-surface static build, base path, PWA manifest
│   └── index.html
├── pos/                                       # WEB-POS: Offline-First Counter Terminal (/pos/*)
├── store/                                     # WEB-STORE: Public Headless E-Commerce Storefront (https://haseebautos.com)
├── warehouse/                                 # APP-WMS: Mobile Warehouse Receive/Pick/Pack/Dispatch (/m/wms/*)
├── field/                                     # APP-FIELD: Mobile Field Sales & 14-Step Van Distribution (/m/field/*)
├── delivery/                                  # APP-DELIVERY: Driver POD & COD Handover (/m/delivery/*)
├── chat/                                      # APP-CHAT: 3-Mode Contextual Messenger & HITL Shared Inbox (/m/chat/*)
├── agent-studio/                              # APP-AGENT-STUDIO: Visual + Vibe AI Agent Studio (Embedded + Commercial SaaS)
├── customer/                                  # PORTAL-CUSTOMER: Authenticated Wholesale Dealer & Shop Portal (/account/*)
├── vendor/                                    # PORTAL-VENDOR: Multi-Vendor Marketplace & Supplier Portal (/vendor/*)
├── extension/                                 # EXT-PRICE: Manifest V3 Browser Extension (Chrome, Edge, Brave, Opera, Firefox)
└── super-ghost-console/                       # STRICTLY SEPARATE BUILD PIPELINE (Never bundled or linked from any other app!)

packages/                                      # Shared internal workspace packages (pnpm 10)
├── ui/                                        # Primitives: SearchableSelect, QuickViewDrawer (10 tabbed kinds), CrudModal, ActionGuardModal, AutoFillOcrPopup, BdiCode, ContactQuickBar, UniversalOutputBar, QrBarcodeActionBar
├── ux-engine/                                 # RightClickContextProvider (opt-in + Shift fallback), SettingsGearOverlay (auto-save), AutoSaveDraftBus (Dexie), BackgroundTaskTray, WorkspaceScrollCache, DismissLayerStack (LIFO), ViewStateToolbar (Compact/Expand-Context/Collapse-Defaults)
├── shells/                                    # 4 Orthogonal Shells: -HBC-Core-OS, -HBC-Classic-Desk, -HBC-Touch-Flow, -HBC-Focus-Zen
├── tokens/                                    # Runtime Skin & Theme loader + Tailwind v4 @theme inline contract (no literal hex in components)
├── api-client/                                # Auto-generated OpenAPI 3.1 TS client + Zod 4 schemas (@hey-api/openapi-ts)
├── i18n/                                      # 4-mode trilingual runtime (EN, UR RTL, EN+UR, Roman UR), typed key union, glossary override
├── offline/                                   # Dexie 4 per-entity IndexedDB stores, dependency outbox (AM-40/44), change feed, conflict UI, hardware probe & model download manager
├── tables/                                    # Shared TanStack Table v9 DataAwareTable (50k virtual scroll, pinning, inline edit, grouping, saved views, CSV dry-run)
├── forms/                                     # Schema-driven form runtime, field-error placement, auto-draft recovery banner
├── charts/                                    # Dual-mode charts with accessible data-table toggle
├── permissions/                               # Pure-JSON client policy evaluator + disabled-with-reason pattern (mirrors D-93)
├── voice-ocr-sdk/                             # LiveKit WebRTC UDP client, Silero VAD v6.2.3, Hardware AEC, FluidVoice 3-Mode Bar, Audio Device Picker, 3-Tier OCR -> Auto-Fill Form Binder
├── webchat-sdk/                               # Embeddable <HbcWebchat> + 1-line <script> + Bi-Directional Host Events + Sandboxed MCP Apps (ui://) Renderer
├── testing/                                   # Fixtures, MSW mock handlers, 6-width responsive & RTL visual regression helpers
└── config/                                    # Shared ESLint, TypeScript 5.9, Tailwind 4.3 & Vite 8 presets

themes/                                        # ADR-009: Themes (Structure) + Skins (Pure CSS Tokens Only)
├── experience-themes/                         # Enterprise Classic (Default), HBC Branded Enterprise, -HBC-Core-OS, -HBC-Unified-Enterprise, NextGen Enterprise OS
└── skins/                                     # Pure CSS-token-only drop-in folders (theme-skin.json + tokens.css — zero JS behavior)
    ├── hbc-core-slate/       hbc-auto-carbon/    hbc-bazaar-gold/     hbc-aurora-ai/
    ├── hbc-emerald-ledger/   hbc-industrial-steel/ hbc-midnight-pro/  hbc-minimal-paper/
    ├── hbc-atlas/            hbc-classic-pro/    _skin-starter-template/
```

---

### 3.4 Tree 4 — The Exact 10-Pillar Documentation & Governance Hierarchy (`specification/DOCS/` + `specification/PRDs/`)

Preserves the **exact Arena 10-Pillar Governance Structure (`00-INDEX` through `09-AUDITS`)** — zero unauthorized folders (relocating `UX-018` properly inside `07-UX-UI/`):

```text
specification/
├── DOCS/
│   ├── 00-INDEX/                              # DOCUMENT_MAP, DOCUMENT_REGISTRY, MASTER_PROJECT_KNOWLEDGE_BASE, ROOT_GOVERNANCE_INDEX, SOURCE_OF_TRUTH_INDEX, README
│   ├── 01-GOVERNANCE/                         # PRODUCT_VISION, BUSINESS_REALITY, PLATFORM_COMPOSITION_AND_CONFIGURATION_PRINCIPLE, DOCUMENTATION_STANDARDS, SHOP_SURFACE_BOUNDARIES, MASTER-PROJECT-HIERARCHY-AND-NAMING-CONSTITUTION-v5.0.md, Architecture-Amendments (AM-01..AM-60)
│   ├── 02-ARCHITECTURE/                       # ARCHITECTURE_COMPLIANCE_MASTER, DEPLOYMENT_STRATEGY, DEVICE_STRATEGY, SAAS_ACTIVATION_ROADMAP, STAGE4/5/6_PLANS, Master-SAD, Master-DDD, MCP-Architecture, Hybrid-RAG-v2
│   ├── 03-ADR/                                # ADR_INDEX + ADR-001 through ADR-030 (zero numbering gaps!)
│   ├── 04-REQUIREMENTS/                       # REQUIREMENTS_MASTER, FEATURE_REGISTRY, ENHANCEMENT_REGISTRY, GAP_ANALYSIS, REQUIREMENTS_TRACEABILITY, VISION_REQUIREMENT_AND_CORRECTION_REGISTER, RAW-VERBATIM-LOGS
│   ├── 05-IMPLEMENTATION/                     # IMPLEMENTATION_STATUS, MODULE_COMPLETION_MATRIX, PROJECT_IMPLEMENTATION_TRACKER, RELEASE_READINESS
│   ├── 06-WORKLOGS/                           # CHANGELOG, DECISION_LOG, MILESTONE_HISTORY, PLATFORM_WORKLOG, WORKLOG
│   ├── 07-UX-UI/                              # DESIGN-SYSTEM/ (01..06), DIRECTIVES/ (DIRECTIVE-001..003 + REGISTER), UX-018-single-workspace-pattern.md, OFFLINE_FIRST_AND_PWA_DOCTRINE, ERP_UX_GOVERNANCE, MOBILE_PWA_STRATEGY, SCREEN_AUDITS
│   ├── 08-PRODUCT/                            # PLATFORM_CAPABILITIES, PRODUCT_ROADMAP, FUTURE_FEATURE_BACKLOG
│   ├── 09-AUDITS/                             # ARCHITECTURE_AUDIT, MULTITENANCY_AUDIT, PRODUCTION_READINESS_AUDIT, ROUTING_AUDIT, SOT_ALIGNMENT_AUDIT, DESIGN_SYSTEM_FRONTEND_UX_DEFECT_REGISTER, Audit-Verification-Register (v4.4.0+), AISTUDIO-UX-FLOW-AUDIT
│   └── _ARCHIVE/                              # Historical superseded drafts (read-only, never deleted)
│
├── PRDs/
│   └── FINAL-UPDATED-PRDs/
│       ├── 01-Master-PRD/                     # VERBATIM 499 KB Haseeb Autos ERP - 01-Comprehensive-PRD (v3.2.1-SOT Base — 0 bytes deleted!)
│       ├── 02-Backend-PRD/                    # VERBATIM 203 KB Haseeb Autos ERP - 02-Backend-Technical-PRD (v3.2.1-SOT Base — 0 bytes deleted!)
│       ├── 03-Frontend-PRD/                   # VERBATIM 294 KB Haseeb Autos ERP - 03-Frontend-Technical-PRD (v3.2.1-SOT Base — 0 bytes deleted!)
│       ├── 04-Implementation-Specification/   # VERBATIM 127 KB Haseeb Autos ERP - 04-Implementation-Integration-Acceptance (v3.2.1-SOT Base — 0 bytes deleted!)
│       ├── 05-Stage5-Expert-Alignment/        # Supplements 05–08 (PRD-DEV-001, PRD-ISL-001, PRD-UXV-001, PRD-PLS-001 — Ratified)
│       └── 06-Stage6-v5.0-Powerhouse-Suite/   # FULL-LENGTH Additive PRDs (Supplements 09–14: MCP, Hybrid RAG v2.0, Agent Studio, Voice-VAD-WebRTC-Urdu-Punjabi & OCR Auto-Fill, Super Ghost & API Keys, Clean UX & Polyglot)
│
└── 99-SOURCE-ARCHIVE/                         # Unmodified verbatim historical archives
```

---

## PART 4 — Complete Master Naming Conventions (All 45 Authoritative Rules — Zero Ambiguity)

### 4.1 Backend, Database & API Naming Conventions (`PRD-02 §0.9` Preserved & Reconciled with `AM-05 / AM-06 / AM-07`)

| Artifact / Element | Mandatory Convention | Reconciled Canonical Example | Governing Rule |
| :--- | :--- | :--- | :--- |
| **Database Table** | Plural `snake_case`, domain-prefixed where ambiguous | `sales_invoices`, `stock_movements`, `translation_values`, `rag_chunks` | `PRD-02 §0.9` + `AM-07` (`sales_invoices` canonical) |
| **Primary & Public Keys** | Surrogate `BIGINT UNSIGNED` PK (`<singular>_id`) + `ulid CHAR(26)` public/sync key (`UNIQUE(business_id, ulid)`) | `invoice_id` (PK) + `ulid` (`01J...`) exposed in API | `AM-06` (reconciles `CHAR(26)` InnoDB bloat vs BIGINT join speed) |
| **Tenant Scope Column** | `business_id BIGINT UNSIGNED NOT NULL` as leading column on every business table & composite UK | `UNIQUE(business_id, sku)`, `UNIQUE(business_id, branch_id, doc_no)` | `ADR-002`, `AM-28`, `AM-38` (CI bans standalone `->unique()`) |
| **Foreign Key Column** | Singular `snake_case` + `_id` suffix, always indexed | `customer_id`, `product_id`, `location_id`, `lot_id` | `PRD-02 §0.9`, `AM-45` |
| **Money Column (Storage vs API)** | **`DECIMAL(18,4)`** in SQL storage (`*_amount` / `unit_price`); decimal string + ISO currency in REST/JSON (`AM-05`) | DB: `grand_total DECIMAL(18,4)` · API: `{"amount": "1450.00", "currency": "PKR"}` | `AM-05` (reconciles §0.9 vs §2.1 — ZERO floats anywhere) |
| **Rate / FX Column** | `DECIMAL(9,6)` | `tax_rate`, `fx_rate` | `PRD-02 §2.1` |
| **Quantity Column** | `DECIMAL(18,4)`, suffixed `_qty` (or `qty_*`) | `ordered_qty`, `received_qty`, `qty_on_hand` | `PRD-02 §0.9` |
| **Timestamp Column** | `_at` suffix, stored strictly in UTC (`TIMESTAMP`) | `created_at`, `posted_at`, `expires_at`, `deleted_at` | `PRD-02 §0.9` |
| **Boolean Column** | `is_` or `has_` prefix | `is_active`, `has_expiry`, `is_deleted` | `PRD-02 §0.9` |
| **State / Enum Column** | `_status` or `_state` suffix, stored as `VARCHAR(40)` (NEVER SQL `ENUM(...)`), validated by code Enum + lookup table | `payment_state`, `fiscal_state`, `verification_state` | `PRD-02 §0.9` + Portable SQL Law |
| **5 Sync Columns** | Every business table carries standard sync metadata | `ulid`, `version`, `updated_at`, `deleted_at`, `writer_epoch` | `PRD-02 §2.1`, `AM-06` |
| **PHP Module Folder** | Singular/canonical `PascalCase` from the 15-module `AM-04` registry | `app/Modules/Purchasing/`, `app/Modules/AI/` | `AM-04`, `AM-20` |
| **Eloquent Model** | Singular `PascalCase` (private to owning module; never imported cross-module) | `SalesInvoice`, `StockMovement`, `CustomerDemand` | `PRD-02 §0.9`, `AM-34` |
| **DTO Class** | Singular `PascalCase` + `Data` / `Dto` suffix, immutable `readonly` | `SalesInvoiceData`, `StockDeltaDto` | `AM-34` |
| **Action Class** | Imperative Verb + Noun | `PostSalesInvoice`, `ReserveStockForDemand`, `SettleVanCustody` | `PRD-02 §0.9` |
| **Service Class** | Noun + Responsibility | `PricingService`, `StockLockService`, `SequenceGeneratorService` | `PRD-02 §0.9`, `AM-26` |
| **Repository Interface** | Noun + `Repository` (or `Contract`) | `SalesInvoiceRepository`, `VectorStoreContract`, `SearchDriver` | `PRD-02 §0.9`, `AM-18` |
| **Domain Event** | Past tense, dotted `<domain>.<entity>.<past_verb>` | `sales.invoice.posted`, `inventory.stock.moved`, `mcp.schema_pin.tamper_detected` | `PRD-02 §0.9`, `AM-07` |
| **Queued Job** | Verb + Noun + `Job` | `DeliverWebhookJob`, `IndexRagChunkJob`, `RunOcrExtractionJob` | `PRD-02 §0.9` |
| **API Route** | Plural resource, `kebab-case`, version prefix `/v1/` | `POST /v1/sales-invoices/{ulid}/post`, `GET /v1/products/search` | `PRD-02 §0.9`, `AM-07` |
| **Config / Setting Key** | Dotted lowercase, module first | `sales.rounding.mode`, `sync.locking.strategy`, `voice.vad.min_delay_ms` | `PRD-02 §0.9` |
| **Permission String** | `resource.action` (plus `.subscope` where needed) | `pos.return`, `pos.refund.override`, `i18n.publish`, `config.trace.read` | `PRD-02 §0.9`, `AM-03` |
| **Feature Flag / Capability** | Dotted lowercase | `channels.daraz`, `ai.agent_studio`, `tax.pakistan_fbr` | `PRD-02 §0.9` |
| **Migration File** | Timestamp + verb + noun, explicit `utf8mb4_unicode_ci` collation pin (`AM-23`) | `2026_12_18_000100_create_sales_invoices_table.php` | `PRD-02 §0.9`, `AM-23` |
| **Test File** | Mirrors subject class + `Test` suffix | `PostSalesInvoiceTest.php`, `TenantIsolationTest.php` | `PRD-02 §0.9` |

---

### 4.2 Frontend, Theme, Skin & Screen Naming Conventions (`PRD-03 §0.10` Preserved 100% Verbatim + Extended)

| Artifact / Element | Mandatory Convention | Canonical Example | Governing Rule |
| :--- | :--- | :--- | :--- |
| **App / Surface Folder** | Lowercase, one word (or kebab if compound), matching surface | `apps/main`, `apps/pos`, `apps/warehouse`, `apps/agent-studio` | `PRD-03 §0.10`, `ADR-006` |
| **Screen Folder** | `kebab-case`, noun first | `product-list`, `demand-create`, `stock-count`, `api-mcp-keys` | `PRD-03 §0.10` |
| **Component File** | `kebab-case`, identical to its default export | `money-input.tsx` exports `MoneyInput`; `quick-view-drawer.tsx` | `PRD-03 §0.10` |
| **React Component** | `PascalCase`, noun then qualifier | `PaymentTenderPicker`, `StockAgeBadge`, `ScreenSettingsGearModal` | `PRD-03 §0.10` |
| **Custom Hook** | `use` prefix, `camelCase` | `useProductSearch`, `useOutboxStatus`, `useRightClickMenu`, `useAutoSaveDraft` | `PRD-03 §0.10` |
| **TanStack Query Key** | Array: resource first, then filters object | `['products', { q, branchId, cursor }]` | `PRD-03 §0.10` |
| **Client Route** | `kebab-case` path, resource first, ID last | `/catalogue/products/:productId`, `/inventory/transfers` | `PRD-03 §0.10` |
| **Permission Check** | Exact server permission string — NEVER invented local names | `pos.refund.override`, `sales.invoice.void` | `PRD-03 §0.10`, `D-93` |
| **Translation Key** | `namespace.area.concept` (verified across EN, UR, Roman UR) | `pos.cart.complete_sale`, `ocr.verify.confirm_button` | `PRD-03 §0.10` |
| **CSS Token** | Category, role, variant (`--hbc-*` namespace) | `--hbc-surface-raised`, `--hbc-text-muted`, `--hbc-status-danger` | `PRD-03 §0.10`, `ADR-009` |
| **Theme / Skin Folder** | `hbc-` prefix, then kebab-case name | `hbc-atlas`, `hbc-core-slate`, `hbc-classic-pro`, `hbc-bazaar-gold` | `PRD-03 §0.10`, `ADR-009` |
| **Test File** | Mirrors subject + `.test` suffix | `money-input.test.tsx`, `product-list.test.tsx` | `PRD-03 §0.10` |
| **Story / Demo Entry** | Screen name + `.demo` suffix | `pos-sell.demo.tsx`, `ocr-autofill-popup.demo.tsx` | `PRD-03 §0.10` |
| **Client Event Name** | Exact server domain event string, unchanged | `sales.invoice.posted`, `ocr.extraction.ready_for_verify` | `PRD-03 §0.10`, `AM-07` |

---

### 4.3 New v5.0 Naming Conventions (MCP, Hybrid RAG, Plugins, Voice/OCR, Super Ghost & Polyglot)

| Artifact / Element | Mandatory Convention | Canonical Example |
| :--- | :--- | :--- |
| **MCP Tool Name** | `<domain>.<verb>_<noun>` (lowercase snake_case after domain dot) | `inventory.search_parts`, `sales.draft_quotation`, `erp.discover_tools` |
| **MCP Resource URI** | `erp://<domain>/<collection>/{identifier}` | `erp://inventory/stock-levels/{warehouse_id}`, `erp://orders/pending-demands` |
| **MCP App Widget URI** | `ui://<category>/<widget-kebab-name>` (`SEP-1865`) | `ui://commerce/product-carousel`, `ui://forms/ocr-autofill-verify` |
| **Plugin Slug & Dexie Tables** | `plugin-<kebab>` or `pack-<kebab>`; Dexie tables strictly `plg_<slug>_<table>` | `plugin-agent-studio` -> `plg_agent_studio_drafts`; `/api/v1/plugins/{slug}/*` |
| **API Key Prefix** | `hbc_live_` (production) / `hbc_test_` (sandbox) / `hbc_mcp_` (MCP-scoped) | `hbc_mcp_9f3a...` (stored ONLY as SHA-256 hash) |
| **Auto-Save Draft Key** | `t:{businessId}:u:{userId}:form:{formId}:{recordId\|new}` | `t:1:u:14:form:product-edit:01J...` |
| **Voice & Model IDs** | `<family>-<variant>-<quant>` with verified license tag | `qwen3.5-4b-q4_k_m` (`Apache-2.0`), `silero-vad-v6.2.3` (`MIT`) |
| **Super Ghost Tables** | `ghost_*` prefix in isolated schema/guard, NEVER joined from tenant queries | `ghost_principals`, `ghost_delegations`, `ghost_audit_worm` |
