# AGENTS.md - AI Coding Agent Master Briefing

**Project:** Haseeb Autos ERP - multi-tenant tyre & auto-parts retail/wholesale platform
(Lahore, Pakistan; multi-branch; FBR-fiscal; offline-first POS).
**Spec version:** v4.4.0 (four audit batches aligned; 45 amendments AM-01..AM-45,
decisions D-01..D-117, adoptions ADOPT-01..ADOPT-16).

You are building from a **governed specification suite** - every requirement, screen,
endpoint, table and diagram already exists and is cross-registered. Your job is
implementation, not redesign. When you disagree with the spec, do not silently change it:
register an amendment (see `ai/skills/register-amendment/SKILL.md`).

---

## 1. What you are building

- **One product, several surfaces, one contract** (D-41): React 19 + TypeScript + Vite PWA
  (no server-rendered bridge - D-01), wrapped by **Capacitor 8** on Android and **Tauri 2**
  on Windows (WebView2) / macOS (WKWebView). The wrappers add native capability only; the
  web app remains the product.
- **Backend:** PHP 8.4 / Laravel, **MariaDB 10.11** primary; MySQL 8.4 and PostgreSQL must
  keep passing CI portability tests (D-11, D-37, XC-05). OpenAPI **3.1.0** is the API
  contract (D-21, XC-03).
- **Scale contract (NFR-CAP-05):** the deployment starts with **1 tenant** (the owner's
  business) but the architecture must support **100 tenants without redesign**. Every
  tenant-owned table carries `business_id`; every tenant-owned unique key is composite with
  `business_id` leading.
- **Offline contract (NFR-AVL-02):** POS runs **7+ consecutive days offline** with durable,
  exactly-once replay (XC-09). The outbox is authored, not a library (D-08).
- **Size of the spec:** 184 requirements, 362 features, **195 screens** (each a full
  implementation contract) + 2 amendment screens, **179 tables across 24 domains**, 598 API
  operations in 143 groups + 6 amendment endpoints, 64 events in 13 families, 40 blueprint
  diagrams (Mermaid + Draw.io + SVG + PNG, 1:1).

## 2. Non-negotiable laws (violate none of these)

| # | Law | Source |
| --- | --- | --- |
| 1 | **Hybrid keys:** every table = BIGINT auto-increment PK (internal FK) + `ulid CHAR(26)` public/sync/trace key. Client-created entities carry client-generated ULIDs; the server resolves client_ulid -> server_id inside the replay batch. | AM-06, AM-40 |
| 2 | **Tenant scoping:** `business_id` on every business table; unique keys composite `(business_id, ...)` - the registry in `05-DATABASE/Data-Dictionary.md` section 5 is canonical; document numbers `(business_id, doc_no)` with the fiscal-year token in the series prefix. A CI lint rejects any `->unique()` on a tenant-owned table without `business_id` leading. | AM-28, AM-38 |
| 3 | **Immutable ledgers:** every stock change is an immutable movement (PRD-INV-001); money journals are immutable (Backend PRD 3.4). Corrections are new journals (reversal/variance), never mutations. | PRD-INV-001, AM-41 |
| 4 | **stock_levels is a cache:** mutated only via guarded atomic `UPDATE ... WHERE (qty_on_hand - qty_reserved) >= ?` inside the same transaction as the movements insert, with `FOR UPDATE` locks acquired in canonical order (`product_id, location_id, lot_id` - StockLockService). Nightly levels-vs-ledger reconciliation alerts on drift. | AM-26, AM-45 |
| 5 | **Outbox envelope:** every record = identifier, type, payload, local version, **dependency set** (client ULIDs), **idempotency key**, **contract_version + client_schema_version**. Replay respects dependencies; a parked op (423 quarantine / 422 hold) pauses **only its transitive dependents** - unrelated sales keep syncing. Local schema bumps migrate or upcast, **never discard** unsynced work. | Backend PRD 8.2, AM-40, AM-44 |
| 6 | **Writer authority:** epochs + fencing tokens; exactly one writer at a time; the fallback writes only after confirmed primary loss. Sync authenticates the **device credential** (revocable, expiry >= `max_offline_days`) + `X-Writer-Epoch`, **never** an operator's browser session. Every outbox row carries `operator_user_id`. | D-08, PRD-AUTH-008, AM-39 |
| 7 | **Money:** rounding happens **once, at document level**, with a visible rounding line (XC-11); document-level discounts/rounding are allocated to lines by **largest-remainder (Hamilton)** in fixed line order so line returns sum exactly to the invoice total. WAC per warehouse with cost layers; **COGS is computed server-side at replay commit** (device's provisional cost retained, delta posted as a variance journal); landed costs arriving after consumption split on-hand (inventory) vs consumed (COGS variance). | XC-11, AM-42, AM-41 |
| 8 | **Authentication:** server-side sessions (HttpOnly cookies) for the web app; passkeys + PIN for POS; permissions enforced **server-side per object, per field, per action** (the UI is never the control); field-level masking (D-93); step-up re-auth on high-risk actions; separation of duties on approvals; offline PIN switches via per-device Argon2id verifiers. | PRD-AUTH-001..012 |
| 9 | **Restore scope:** full-dump/PITR restore = Platform-Operator disaster recovery only. Tenant restore = logical export keyed by `(business_id, ulid)` + previewed re-import. One tenant can never overwrite another. | AM-43 |
| 10 | **Fiscal:** FBR is one adapter behind an interface with jurisdiction rule sets (D-52); offline sales issue non-fiscal provisional receipts, cleared on reconnect within the legal window; per-line HS code/tax validation before submission. | PRD-FBR-001..006 |
| 11 | **Gapless numbering** per branch, per document type, configurable prefix, per business inside the fiscal year, with a gap policy (Backend PRD 2.5). | Backend PRD 2.5 |
| 12 | **Amendment discipline:** the spec is append-only. Never renumber requirements, screens, endpoints, tables or decisions. New capability = new IDs + a registered amendment (AM-xx) with rationale. | 00-GOVERNANCE |

## 3. Where everything lives

| Need | Read |
| --- | --- |
| What the product is / why | `01-EXECUTIVE/Executive-Summary.md`, `Business-Case.md` |
| Every requirement + acceptance | `02-PRODUCT/Master-PRD.md` (184 rows: PRD-XXX-NNN) |
| Every screen's implementation contract | `02-PRODUCT/Screen-Catalog.md` (195 blocks: identity, roles, permissions, navigation, must-contain, endpoints, events, empty/loading/error states) |
| Every endpoint + error codes | `06-API/Master-API-Specification.md`, `Endpoint-Catalog.md` |
| Every table + columns + enums | `05-DATABASE/Data-Dictionary.md` (+ section 5 amendment tables & UK registry) |
| ERDs, C4, flows | `15-DIAGRAMS/INDEX.md` (40 diagrams; Mermaid sources in `Blueprints/`) |
| Offline/sync protocol laws | `08-MOBILE/Offline-Sync.md` (sections 1-12) |
| Architecture decisions + rationale | `00-GOVERNANCE/Architecture-Principles.md`, `Architecture-Amendments.md` (D-01..D-117, AM-01..AM-45) |
| Audit verdicts / evidence | `00-GOVERNANCE/Audit-Verification-Register.md` (A1-A4 claims) |
| External research grounding | `00-GOVERNANCE/Tech-Stack-Research-Briefs.md` (R-01..R-24) |
| Original PRDs (provenance) | `ssot-src/PRDs/FINAL-UPDATED-PRDs/` |
| What changed between versions | `00-GOVERNANCE/Change-Log.md` |
| Everything old (zero info loss) | `99-SOURCE-ARCHIVE/` |

## 4. Definition of done (every task)

A task is done when:

1. The behaviour satisfies the **acceptance column** of every requirement row it touches
   (e.g. PRD-AUTH-002 is not done until "PIN unlock <= 2 s; 5 failures -> lockout 60 s" is
   tested).
2. The screen implements its **must-contain list** and its **empty / loading / error**
   states - those states are part of the contract, not polish.
3. Writes are idempotent (idempotency key), permission-filtered server-side (forbidden
   fields absent from JSON, exports, PDFs, webhooks, SSE), and audited.
4. Schema changes pass the tenant-scope lint, are additive (expand first, contract later -
   AM-35), and were reviewed with `migrate --pretend` (AM-37).
5. Portability holds: the migration runs green on MariaDB 10.11, MySQL 8.4 and PostgreSQL
   in CI (D-37).
6. Tests exist at the level the spec names (unit for pricing/tax/rounding rules; property
   tests for allocation sums and oversell races; drift tests for stock; replay tests for
   the outbox).

## 5. How to work

- **Read before writing.** For any task: the requirement rows -> the screen block(s) ->
  the endpoint(s) -> the table(s) -> the relevant `ai/rules/*.md` file. The registers
  (`Traceability-Matrix.md`) already map these together.
- **Priorities:** P0 rows are launch-blocking; P1/P2 are scheduled. Build order starts at
  `START-HERE.md` section 3.
- **Loaded context rules:** this repo ships `ai/rules/*.md` (topic rules) and
  `ai/skills/*/SKILL.md` (workflows). Load the rule file for the layer you are touching
  before generating code for it.
- **Never:** renumber IDs; delete or rewrite spec rows; store auth tokens in browser
  storage (PRD-AUTH-001); mutate posted journals or past invoices; write stock_levels
  directly; trust the device's cached average cost for COGS; restore a full dump for a
  single tenant; scrape marketplaces (XC-13); hardcode a tax jurisdiction (XC-12).
- **When the spec and reality conflict:** verify against the documents, then register an
  amendment instead of diverging quietly (`ai/skills/register-amendment/SKILL.md`).
