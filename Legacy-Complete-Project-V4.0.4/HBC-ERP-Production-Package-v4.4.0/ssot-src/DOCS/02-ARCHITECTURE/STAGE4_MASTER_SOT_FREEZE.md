# Document Metadata
Document ID: DOC-ARCH-STAGE4-FREEZE
Title: Stage 4 Master SOT Freeze — Canonical Baselines, Count Reconciliation & ID Migration Register
Category: Architecture / Governance (Priority Rank 2 — binds immediately below the SOT PRDs)
Owner: Chief Enterprise Architect
Status: Approved (Stage 4 Freeze — 2026-12-11; v1.1.0 extended with Stage 5 Expert Alignment baselines FRZ-25…31)
Version: 1.1.0
Created Date: 2026-12-11
Related Documents: DECISION_HIERARCHY.md, ADR_INDEX.md (v9.0.0), ADR-013/015/018/019/021 (Stage 4), ADR-022/023/024/025 (Stage 5),
ENHANCEMENT_REGISTRY.md, GAP_ANALYSIS.md, PROJECT_GOVERNANCE.md, STAGE5_EXPERT_ALIGNMENT_PLAN.md,
/PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/ (PRD-DEV-001, PRD-ISL-001, PRD-UXV-001, PRD-PLS-001)
Source Documents: Enterprise-Grade Design Review — Haseeb Autos ERP v3.3.5-SOT Ecosystem (Stage 4, 21 dimensions,
Top-50 gaps, Top-50 enhancements, Phases A–D); Third Expert Panel Audit (Hardware, UX, Data Integrity, Security,
Governance — 6 findings); raw verified sources as cited in §13.

---

## 0. Purpose and Authority

This document is the **Stage 4 Master SOT Freeze** demanded by the Enterprise-Grade Design Review. It resolves every
cross-document conflict flagged in the review (CF-01…CF-18, GAP-ADR-01/02, GAP-DOC-01/02, GAP-API-01, GAP-VER-01/02)
by declaring **one canonical value per disputed baseline**, recording what each value supersedes, and fixing the
repository artefacts that could be fixed in place. Where a Drive-side decision could not be located in the repository,
it is registered here rather than silently lost. From the date of approval, any document contradicting this register
is non-canonical and must be corrected, and new work cites these IDs (FRZ-##) instead of restating values.

---

## 1. Frozen Baselines (FRZ-01…FRZ-24)

| ID | Baseline | Canonical value | Supersedes / resolves | Verification |
| --- | --- | --- | --- | --- |
| FRZ-01 | Shop-gate HTTP status | **HTTP 423 `SHOP_SESSION_CLOSED`** with body `{ "code": "SHOP_SESSION_CLOSED", "remediation": "OPEN_SHOP_SESSION" }`; **403 reserved exclusively for RBAC/scope denials** | Backend PRD 02 draft D-120 used 403; DOCUMENT_AUDIT/USER_FLOWS and the Arena implementation (`423 GateClosedError`) used 423. Interceptors can now distinguish "open the till" from "no permission" | CF-10 / GAP-API-01; enforced by `EnsureShopSessionOpen` middleware on all operational/financial write routes |
| FRZ-02 | Compliance-lock HTTP status | **HTTP 451 `compliance.blocked`** for the FBR >72-hour edit lock and other statutory locks | new | Gap 7.1 |
| FRZ-03 | Primary database | **MariaDB 10.11.19+ (10.11.20+/11.8 LTS at cutover)** — production source of truth; MySQL 8.4 + PostgreSQL 16 = CI-only portability engines | Register row D-11 had drifted to "MySQL 8.4 LTS" — corrected in PRD 01 §decisions on 2026-12-11 | D-11 fix applied; body §0.5 and Backend PRD §2 already locked MariaDB |
| FRZ-04 | MongoDB admission | **Replica-set only, capability-gated, never for GL/stock/fiscal documents** (standalone lacks multi-document ACID; replica sets cap transactions at `transactionLifetimeLimitSeconds` = 60 s default and 16 MB per oplog entry) | Stage 1 Addition 01's unconditional MongoDB | MongoDB manual limits page + transactions-production-considerations (cited §13) |
| FRZ-05 | Policy persistence | **DB `policy_versions` + Redis** (`t:{business_id}:policy:{rev}`), disk JSON = bootstrap fallback only; `X-Policy-Revision` propagation | ADR-013 draft disk-JSON store (GAP-DB-02) | ADR-013.md (Proposed) |
| FRZ-06 | Table client | **TanStack Table v9.3.2** (v9 stable since 2026-08-04) | Owner's original v8 lock; Arena installed base 8.21.3 upgrades at cutover; D-98 (keep v9) confirmed | TanStack releases 9.3.2 verified 2026-12-11 |
| FRZ-07 | OpenAPI client codegen | **`@hey-api/openapi-ts`** (ESM-only, TanStack Query + Zod plugins) | `openapi-typescript` (officially in maintenance mode, issue #2874, 2026-09-19) | heyapi.dev + GitHub issue cited §13 |
| FRZ-08 | Runtime pins | **PHP ≥ 8.4.28** (released 2026-11-19; 14 security fixes) · **Laravel 13.x** (13.3+ effectively requires PHP 8.4) · **Tauri 2.13.0** (2026-11-28) desktop · **Capacitor 8.x latest (review pin 8.6.2)** mobile shells | Tauri 2.12 pin; PHP 8.4 unpatched assumptions (GAP-SEC-04) | php.watch/releases; tauri.app release notes (§13). ⚠️ PHP 8.4 leaves *active* support 2026-12-31 (security support to 2028) — evaluate PHP 8.5 on Laravel 13 in Phase B |
| FRZ-09 | Native shell split | **Capacitor native apps for `/field`, `/driver`, mobile `/pos`** (Bluetooth ESC/POS, background GPS, App Attest / Play Integrity); **pure PWA for desktop, Android, Storefront** | iOS Safari lacks Web Bluetooth/Background Sync/background GPS; 7-day script-writable storage eviction unless `navigator.storage.persist()`; Guideline 4.2 rejects thin wrappers | GAP-MOB-01/02/03; ADR-019 |
| FRZ-10 | PWA storage | **`navigator.storage.persist()` mandatory on installed PWAs**; 80% quota warning; read-only floor under pressure | GAP-OFF-01 | WebKit storage policy (§13) |
| FRZ-11 | Maps | **`MapProviderAdapter` + MapLibre GL JS + self-hosted OSM-derived vector tiles or licensed commercial offline tiles** | Google Maps ToS §3.2.3 (no pre-fetch/store/cache) and OSMF Tile Usage Policy (bulk download & offline use prohibited) make naive tile caching illegal | Both policies verified §13; GAP-MAP-01 |
| FRZ-12 | Messaging cost routing | **Cheapest-Channel Escalation Ladder**: Laravel Reverb in-app (0 cost) → WebPush/ntfy → SMS → WhatsApp Cloud API utility templates; monthly PKR budget caps, quiet hours, dedup; 1-click "Copy as Styled WhatsApp Text" on every document | Meta per-message pricing for Service + utility-in-open-window effective **2026-10-01** makes unbounded WhatsApp notifications a margin leak | Meta/Twilio pricing notices (§13); GAP-MSG-01 |
| FRZ-13 | Typographic floors | **16 px+ mobile body & inputs, 14 px+ desktop body, ≥450 weight on mobile/dark, zero <400 weights, 11.5 px absolute floor retired**; compact counter presets live in the Typography Studio | Arena-era 13.5 px base / 11.5 px floor declarations (Design-Tokens v1/v2 docs, 07-UX-UI DESIGN docs, PRD 01/03 excerpts) — those values remain valid history but are NOT build targets | D-99; CF-01/03/04/16; GAP-VER-01 |
| FRZ-14 | Mobile bottom chrome | **One Owner-switchable decision: Classic Fixed \| Expandable Floating (D-96) \| Right-Edge Indicator (RAW-22)**, default Classic Fixed, per-user override where `allowUserOverride` | Three "competing" bars were three options, not three conflicts | RAW-22 + D-96 reconciled |
| FRZ-15 | Table version drift | see FRZ-06 — documents referencing v8 remain historical; new code targets v9.3.2 | CF-17 partial | GAP-VER-02 |
| FRZ-16 | Anti-theft ledger | **`pos_deleted_line_logs`, `drawer_log` (incl. no-sale opens), `cash_drops`, `reprint_log` with REPRINT #N watermark** are P0 tables in the counter domain | Candela/MintPOS-harvested controls; counters previously logged only posted invoices | Gap 7/12; GAP-SEC-02 |
| FRZ-17 | Messenger lane isolation | **`LaneIsolationSerializer`**: Amber (internal notes) and Blue (customer-facing) payloads are serialized separately at the API boundary; internal text can never enter an external WhatsApp/Instagram payload | GAP-SEC-03 | Gap 7 |
| FRZ-18 | Product guardrails | **`not_for_discount`, `allow_price_change`, `allow_below_cost`, `blocked_for_sale`, `blocked_for_po` + `bonus_qty` (12+1)** enforced in the pricing engine and GRN weighted-average-cost math; bypass requires `catalogue.override_guardrails` + Manager step-up | Gap 7.2 | CF benchmark harvesting |
| FRZ-19 | Import/export safety | **OpenSpout O(1) streaming >5k rows**; string-locked barcode columns (Excel scientific-notation corruption); 5-step Dry-Run & Owner Decision Queue for the 6 real-CSV anomaly classes; 1-click batch rollback | GAP-DAT-01..05 | Gap 2.2 |
| FRZ-20 | Reporting performance | **`kpi_rollups_daily` materialized rollups + parameterized views only; `ALTER VIEW` banned by CI** | Candela anti-pattern; ≤250 ms p95 dashboard budget at 500k invoices | Gap 9.1 |
| FRZ-21 | Plugin lifecycle | **Declarative `plugin.json` (Ed25519-signed), scoped `hbc_live_*` tokens, `plg_<appId>_*` Dexie namespaces, 4-stage non-destructive lifecycle (install → disable → uninstall → purge_data)**; uninstall refuses to drop tables while unsynced offline transactions exist; public Marketplace UI deferred | GAP-PLG-01 / D-103 | Gap 20.1 |
| FRZ-22 | Offline integrity guards | **>5-min clock-rollback revalidation; monotonic `offline_epoch` + `origin_node` on every local mutation; automatic 423 sync kill-switch if 24 h conflicts >2%** | GAP-OFF-01 | Gap 8.2 |
| FRZ-23 | AI execution law | **One-Way Intelligence Law (Generate → Preview → Edit → Compare → Approve → Apply) via the Internal ERP MCP Server** — user-RBAC inheritance, `PolicyFieldStripper`, `<untrusted_data>` prompt-injection wrappers, mandatory `citations[]`; agents L0–L4 with Owner-only L4; WebLLM gated behind RAM/WebGPU checks (0.8B–1.5B q4f16 in Web Workers); no global COOP/COEP headers | GAP-AI-01/02 | Gap 21.1 |
| FRZ-24 | Multi-tenant enforcement | **`ResolveTenantContext` + `BelongsToTenant` global scope + tenant-prefixed Redis keys, Horizon payloads, Reverb channels (`private-business.{id}`) and signed expiring file URLs; 6 cross-tenant attack tests = CI release blockers; SHARED→DEDICATED routing via `db_connection_name` inside the 9-step Migration Studio** | GAP-SAAS-01 / Gap 18.1 | Gap 18.1 |
| FRZ-25 | Device capability tiering | **Canonical T0–T3 device tiers** (ADR-022) with multi-signal probe (`hardwareConcurrency`, `deviceMemory` — Chromium-only, capped at 8, floor estimate · WebGPU adapter probe · storage estimate · battery = Chromium-only/unknown on Firefox/Safari, native-plugin-authoritative in shells); below-tier AI **silently** routes to cloud with quota-ledger metering | Expert Panel Area 1: WebLLM overload on 4 GB phones | ADR-022 + PRD-DEV-001 |
| FRZ-26 | Resource governor | **Battery < 20% / OS power-saver / manual Power Saver (when battery unknown) suspends background-heavy classes** (OCR batch, bulk sync, index rebuilds, WebLLM pre-warm); **core POS & offline sale paths are never suspended**; resume ≥ 30% or charging; memory-pressure cache purge order fixed | Expert Panel Area 1: battery management + crash risk | ADR-022 §Decision 4; caniuse battery-status (§13) |
| FRZ-27 | Integration safety layer | **Transactional Inbox**: every inbound third-party webhook → verify signature → persist raw to `channel_intake_queue` (unique dedup key) → 200-ACK < 200 ms → async apply pipeline (schema → tenant → replay check → row-locked stock check → apply/quarantine/duplicate); no payload ever writes core tables directly | Expert Panel Area 3: webhook storms, race conditions | ADR-023 + PRD-ISL-001; webhooks at-least-once/unordered (§13) |
| FRZ-28 | Sync priority & oversell ban | **P0 offline replay → P1 counter → P2 channel inventory → P3 marketplace intake → P4 outbound**; marketplace order for stock consumed offline → `OUT_OF_STOCK_CONFLICT` quarantine + decision card — **oversell and auto-cancel are impossible by construction** | Expert Panel Area 3: double-selling | ADR-023 §Decision 2–3 |
| FRZ-29 | No-auto-fix policy | **Anomalies (wholesale>retail, cost>price, negative stock, price drift) set `needs_review` and block only the affected document — silent auto-correction is banned** in integrations and imports alike | Expert Panel Area 3: fraud visibility | ADR-023 §Decision 4; extends FRZ-19 |
| FRZ-30 | Voice-first capture | **Voice is an input method, not an authority**: ASR chain per ADR-024 (Android native `ur-PK` offline pack in Capacitor shell = the only true offline path; Web Speech = cloud-backed; whisper.cpp WASM on T2/T3; VPS escalation), rule-first parser, mandatory confirmation screen under the One-Way Intelligence Law | Expert Panel Area 2: low-literacy field users | ADR-024 + PRD-UXV-001 |
| FRZ-31 | Plugin permission tiers | **VERIFIED vs UNVERIFIED trust tiers; UNVERIFIED = read-only scopes by default; write scopes need Owner step-up; no `execute` scope for web plugins (CI lint); sandboxed-iframe slots-only UI (typed postMessage, CSP); signed releases + boot-time revocation list** | Expert Panel Area 4: malware risk | ADR-025 + PRD-PLS-001; extends FRZ-21 |

---

## 2. Count Reconciliation (GAP-DOC-02 — one arithmetic, scope labels mandatory)

Conflicting table counts (179 / 193 / 201 / 214+ / 267), role counts (11 / 19 / 9) and agent counts (9 / 10 / 15)
arose because documents stated numbers **without scope labels**. From this freeze, no document may state a count
without its scope label. The canonical ladder:

| Scope label | Count | Arithmetic |
| --- | --- | --- |
| `SOT-v3.2 data dictionary` | **179 tables · 1,971 columns** | 23 classified domains; the five formerly unsectioned B-01 tables are inside this count and are now sectioned (Backend PRD §2.2, fixed 2026-12-11) |
| `+ i18n module (additive)` | **188** | 179 + 9 localisation tables (Backend PRD localisation part) |
| `+ Stage 1 expansion namespaces` | **~201** | 188 + `/db-adapters`, `/schema-intelligence`, `/db-migrations`, `/plugins`, `/vans`, `/fiscal/pakistan`, `/store`, `/mcp` schemas |
| `+ Country & Industry Packs` | **214+** | Pakistan Country Pack + Auto-Parts Industry Pack (+ grocery/pharmacy preset tables) |
| `Total platform incl. add-ons` | **267** | VCE, extension, storefront and future pack tables |

⚠️ **Correction note:** the widely-quoted "193" derived from `179 + 5 + 9` — it double-counts the five B-01 tables,
which are already inside the 179. Historical references to 193 should be re-labelled 188 (or 179-with-i18n-pending)
according to the table above. The Backend PRD remains the single authority for the dictionary; the Implementation
PRD's register-integrity check (179 tables) stays correct as written.

Role model (canonical, CF-14): **11 Core Default Roles** (owner-named personas) **+ 8 Optional Pre-Built Role
Presets** (PRD operational roles: Tenant Admin, Auditor, Senior Cashier, Order Taker, Recovery Officer, Purchasing
Officer, Marketing, Platform Operator) **+ unlimited reduce-only custom roles** (SEC-1/SEC-2 invariants).
"9 field/finance roles" was a partial subset listing, not a third model.

Agent roster (canonical, SCR-AI-CONTROL): **15 agents, `AGT-01`–`AGT-15`** — `AGT-01`–`AGT-10` = the ten operational
monitors already implemented in the Arena web layer (Reorder, Price Anomaly, Khata Risk, Stockout Watch, SLA Breach,
Competitor Watch, Duplicate SKU, Dead Stock, Cash Variance, Fraud Pattern); `AGT-11`–`AGT-15` = Strategic
Intelligence tier (names, thresholds and schedules **to be fixed by the Owner in the Power Panel** — deliberately
not invented here). Historical "9 agents" and "10 agents" statements are subsets/tiers of this roster.

---

## 3. Requirement-ID Migration Register (GAP-DOC-01)

The following IDs were double-assigned inside PRD 01. **Old IDs are retired; every future reference uses the new ID.**
The canonical sets (unchanged): SUC-01…07 and NFR-PERF-01…10 = the P0 registers in PRD 01 Part 11.5, mirrored in
PRD 04.

| Old ID (retired) | New ID | Meaning |
| --- | --- | --- |
| SUC-03 (Part 2.3) | **SUC-08** | Duplicate financial documents after any failover/failback cycle = zero |
| SUC-04 (Part 2.3) | **SUC-09** | Time to find a product by any known code < 3 s |
| SUC-05 (Part 2.3) | **SUC-10** | Customer demand requests ending without a recorded outcome = zero |
| SUC-06 (Part 2.3) | **SUC-11** | Routine configuration changes requiring a developer = zero (cross-reference updated in PRODUCT_VISION_AND_PLATFORM_PRINCIPLES §4) |
| SUC-07 (Part 2.3) | **SUC-12** | Restore from backup inside RTO |
| NFR-PERF-01…10 (engine budgets, PRD 01 §3.7 table) | **NFR-PERF-11…20** | POS 250 ms p95 · catalogue 300 ms @50k SKUs · screen load 2.5 s/1.2 s warm · 100k-row table · live update ≤2 s p99 · offline sale ≤150 ms · request memory · pricing query budget · map render · channel-sync isolation |

Applied in place: PRD 01 (Part 2.3 table + §3.7 table + decision register D-11) and
`DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`. DS-01/02/14 duplicates were not found in any
repository artefact — they exist only in Drive-side chat drafts and are void here until filed (ADR Numbering
Authority rule applies mutatis mutandis to requirement IDs).

---

## 4. ADR Numbering Resolution (GAP-ADR-01/02)

- `ADR-018` = **Three-Way DB Engine & 9-Step Controlled Migration Studio** (MongoDB replica-set-only gate).
- Universal Document Output & Google Sheets Sync = **`ADR-021`**.
- `ADR-013` (policy_versions persistence), `ADR-015` (three-tier OCR), `ADR-019` (device/hardware attestation) filed
  as Proposed with canonical files.
- `ADR-010, 011, 012, 014, 016, 017, 020` = Reserved slots (referenced by Stage 1–3 drafts, bodies not yet filed);
  file or delete before Milestone 3. `ADR-022…025` filed 2026-12-11 (Stage 5 Expert Alignment); next free number =
  **ADR-026**. Index-first issuance is mandatory (ADR_INDEX.md §2, v9.0.0).
- `DOCS/05-UX/UX-018`: no such artefact exists in this repository (10-pillar structure intact; UX documents live in
  `DOCS/07-UX-UI/`). The stray-file finding applies to Drive-side copies only; if a Drive copy is ever imported it
  must land in `07-UX-UI/` per ADR-007.

---

## 5. Go-Live Gate (unchanged in substance, now centrally registered)

**NOT READY FOR PRODUCTION** until all eight mandatory drills pass (4-hour router-disconnect trading day; HTTP 423
shop gate; 3-engine SQL portability; cross-tenant ASVS L2 attack suite; D-33 failover + restore inside RTO;
180-unit GRN with 170/5/10 routing and the 205-vs-185 van EOD; 50k-SKU performance budgets; WCAG 2.2 AA RTL parity)
**and** the six real-CSV anomaly classes are resolved through the Owner Import Decision Queue (133 wholesale>retail ·
1 cost>wholesale EWDC003 · 12 zero-price · 335 unbarcoded · 23 orphan variants · 322 unstocked · 94 drifted
categories), **and** GAP-BE-01–04 (Laravel migrations, business_id isolation, OpenAPI conformance, ShopSession/
StockMovement/JournalEntry modules) are closed. Screenshots are not evidence; "implemented" and "verified" remain
separate statuses.

---

## 6. Phased Execution (Weeks 1–24 — review Phases A–D, with corrections)

- **Phase A (W1–3) Freeze & Foundation:** ratify this register; file or delete the 7 reserved ADR slots; build the
  Laravel 15-module skeleton with `business_id` from Migration #1; DB-backed `policy_versions` + Redis (ADR-013);
  3-engine CI; contract-first pipeline (`@hey-api/openapi-ts`, FRZ-07). *Correction: pick the PHP 8.4 → 8.5 posture
  now — 8.4 active support ends 2026-12-31.*
- **Phase B (W4–9) Core Engines:** `SequenceGeneratorService` (FOR UPDATE), `EnsureShopSessionOpen` (423, FRZ-01),
  hash-chained `audit_events` + FRZ-16 anti-theft tables, transactional `outbox_events`, auth contract
  (Sanctum `__Host-` + optional RS256 JWT), plugin.json lifecycle (FRZ-21), PHP ≥8.4.28 hardening
  (`session.upload_progress.enabled=Off`, hardened `.user.ini`).
- **Phase C (W10–19) Domain & Native:** unified inventory (`stock_movements`), 8-stage GRN with landed cost, 14-step/
  5-state van custody + non-silent EOD #DS, Pakistan Country Pack (SRO 1852(I)/2025 integration, SRO 69(I)/2025
  offline alerts, 72-hour amendment lock → 451, §6A withholding as Owner-configurable effective-dated rates),
  Capacitor/Tauri shells (FRZ-08/09), MapProviderAdapter (FRZ-11), three-tier OCR (ADR-015).
- **Phase D (W20–24) SaaS, AI/MCP & DB Studio:** Module #1 SaaS-Control (SHARED/DEDICATED routing), VCE 8-model
  engine, 15-Agent Control Tower + ERP MCP Server (FRZ-23), 9-Step Migration Studio + MongoDB gate (ADR-018).
- **Stage-5 Wave (W25–W32, does not displace P0–P2):** Device Capability & Governor (PRD-DEV-001, ADR-022) rides
  with Phase C mobile shells; Integration Safety Layer (PRD-ISL-001, ADR-023) is a **release gate before the first
  marketplace connector** in Phase D; Quick Receive + Voice Urdu (PRD-UXV-001, ADR-024) follow the GRN/van modules
  in Phase C with the Urdu ASR PoC gate; Plugin Security Standards (PRD-PLS-001, ADR-025) precede any marketplace
  opening. Full sequencing: `STAGE5_EXPERT_ALIGNMENT_PLAN.md`.

---

## 13. Verification Log (researched 2026-12-11)

| Fact | Source (opened) |
| --- | --- |
| `openapi-typescript` in maintenance mode → `@hey-api/openapi-ts` | github.com/openapi-ts/openapi-typescript issue #2874 (2026-09-19); heyapi.dev/docs/openapi/typescript/get-started |
| TanStack Table v9 stable 2026-08-04; 9.3.2 current | tanstack.com/blog/announcing-tanstack-table-v9; github.com/TanStack/table/releases |
| MongoDB: 60 s default `transactionLifetimeLimitSeconds`; 16 MB per-oplog-entry limit; replica set required for multi-document ACID | mongodb.com/docs/manual/reference/limits; …/core/transactions-production-consideration; …/core/replica-set-oplog |
| iOS Safari: 7-day script-writable storage eviction; persist() exemption; no Web Bluetooth | webkit.org/blog/14403/updates-to-storage-policy; ionic.io/blog/is-apple-trying-to-kill-pwas; support.didomi.io 7-day cap note |
| PHP 8.4.28 released 2026-11-19 (14 security fixes); 8.4 active support ends 2026-12-31 | php.watch/versions/8.4/releases; php.net/releases |
| Tauri 2.13.0 released 2026-11-28 | v2.tauri.app/release/tauri/v2.13.0 |
| Capacitor 8 line (maintenance since 2025-12-08); 8.5+ in ecosystem 2026 | capacitorjs.com/docs/main/reference/support-policy; ionic.io/blog/announcing-capacitor-8 |
| Laravel 13 released 2026-03-17; 13.3+ requires PHP 8.4 (Symfony 8) | laravel.com/php/docs/releases; github.com/laravel/framework issue #59564 |
| FBR: SRO 1852(I)/2025 phased digital-invoicing integration (last category live 2025-12-31); SRO 69(I)/2025 requires offline alerting in e-invoicing/POS software; 72-hour invoice amendment/cancellation rule | download1.fbr.gov.pk SRO 1852(I)/2025 + SRO 69(I)/2025 PDFs; amtaxhub.com 72-hour guide (2026-11-17); bacoconsultants.com |
| Finance Act 2025 §6A e-commerce withholding (1% payment-intermediary regime) carried into FA 2026 amendments | pwc.com.pk Finance Bill 2026 memorandum; crowe.com.pk commentary |
| WhatsApp: per-message charging for Service + utility-in-open-window effective 2026-10-01 | developers.facebook.com pricing notice; help.twilio.com notice (Oct 2026) |
| Google Maps Platform ToS §3.2.3: no pre-fetch/store/cache; OSMF Tile Usage Policy: bulk download & offline use prohibited | cloud.google.com/maps-platform/terms; operations.osmfoundation.org/policies/tiles |
| Battery Status API: Chromium-only (Firefox 52+ removed for fingerprinting; Safari unsupported) | caniuse.com/battery-status; blog.openreplay.com/battery-status-api; testmuai.com battery-support guide (2026-05) |
| `navigator.deviceMemory`: Chromium-only, approximate, rounded down to powers of 2, capped at 8 GB | developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory (2026-11) |
| Webhooks: at-least-once delivery, NO ordering guarantee, frequent duplicates → idempotent inbox required | webhooks.fyi ops-experience/idempotency; svix.com delivery-guarantees (2026-11); prismatic.io (2026-10); hookdeck.com; xorosoft.com duplicate-webhook ERP analysis (2026-10) |
| Browser SpeechRecognition is cloud-backed (Chrome→Google, Safari→Apple); MDN adds language-availability + on-device pack APIs; whisper.cpp ships an official WASM browser example (tiny/base) with Urdu in Whisper's multilingual set | developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition; micdrop.dev/blog/web-speech-api (2026-12); ggml.ai/whisper.cpp; openai.com/index/whisper |
| Shopify Admin UI Extensions run in a host-controlled sandboxed remote DOM (no arbitrary DOM/CSS) — reference model for plugin slots | shopify.dev/docs/api/admin-extensions; community.shopify.com remote-DOM threads |

**Unverified / Owner-must-confirm flags (kept honest):**
- Capacitor "8.6.2" exact patch number — 8.x maintenance line confirmed, exact patch unverified; pin "latest 8.x".
- Daraz June-2026 tiered fee schedule and the 1%/2% COD/non-ATL §6A split — implement as effective-dated,
  Owner-configurable defaults in the Pakistan Country Pack and have the accountant confirm against the current
  SRO/circular before go-live (the platform evidences compliance; it never self-certifies rates).
- PostgreSQL 16/17/18 and SQL Server vendor EOL matrices — Milestone 0 Task 1 deliverable (GAP-DB-03).
- AGT-11–15 strategic agent names — Owner decision in the Power Panel (not invented here).
