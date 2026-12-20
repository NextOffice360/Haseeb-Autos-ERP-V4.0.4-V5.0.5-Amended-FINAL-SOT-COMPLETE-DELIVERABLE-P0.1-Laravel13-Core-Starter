# START HERE - Development Kickoff Guide

**Package:** HBC-ERP Blueprint Suite v4.4.0 (four audit batches aligned, 45 amendments,
117 decisions, 16 adoptions). Everything in this suite is cross-registered: every
requirement points to screens, endpoints, tables and events, and the registers prove it.

**Your AI agent:** point it at `AGENTS.md` first. It loads topic rules from `ai/rules/` and
workflows from `ai/skills/`.

---

## 1. Read in this order (once, ~2 hours)

| # | Document | Why |
| --- | --- | --- |
| 1 | `AGENTS.md` | The 12 non-negotiable laws and the doc map |
| 2 | `01-EXECUTIVE/Executive-Summary.md` | What the product is, who pays for it |
| 3 | `00-GOVERNANCE/Architecture-Principles.md` | The frozen decisions (D-01..D-117) with rationale |
| 4 | `05-DATABASE/Data-Dictionary.md` | Tables, enums, UK registry (section 5 = batch-4 integrity) |
| 5 | `08-MOBILE/Offline-Sync.md` | The sync protocol (12 sections of laws) - the hardest part of the product |
| 6 | `06-API/Master-API-Specification.md` section 2-3 | Error model + versioning you will reuse daily |
| 7 | `02-PRODUCT/Screen-Catalog.md` (skim 5 blocks) | What a screen contract looks like |

Then work task-by-task; the per-task reading is listed in `AGENTS.md` section 3.

## 2. The three subsystems that must be right first

1. **Tenancy + identity** - every table scoped by `business_id`, composite unique keys per
   the registry, hybrid BIGINT+ULID keys, device enrollment and revocation. Retrofitting
   tenancy onto live data is the one mistake this suite exists to prevent (AM-28/38).
2. **The outbox + sync** - dependency-aware, exactly-once, versioned envelopes
   (AM-40/44), device-credential auth (AM-39). The POS is useless if 7-day offline replay
   stalls or drops sales (XC-09, NFR-AVL-02).
3. **Money integrity** - document-level rounding with largest-remainder line allocation
   (AM-42), server-authoritative COGS with variance journals (AM-41), immutable journals
   and movements (PRD-INV-001, 3.4). Penny drift and ledger divergence are permanently
   embarrassing once customers exist.

## 3. Suggested build order (maps to the registers' task lists)

| Phase | Build | Governing docs |
| --- | --- | --- |
| 0 | Monorepo, CI (lint/pretend/portability), OpenAPI 3.1 pipeline, diagram regen | CI-CD, T4-01 |
| 1 | Migrations: core tenancy (businesses, branches, locations, roles, users), UK registry, idempotency v2 | Data-Dictionary sections 1+5, AM-38 |
| 2 | Auth: sessions + CSRF, passkeys + PIN, device enrollment/revocation, verifiers | PRD-AUTH-001..012, AM-39 |
| 3 | Catalogue + pricing + inventory core: products, barcodes, lots, stock levels/movements with guards, StockLockService | PRD-INV-001..006, AM-45, AM-26 |
| 4 | Sales ledger: demands, invoices with allocation columns, returns, payments, credit control | PRD-SAL-*, AM-42, Backend 3.5 |
| 5 | Purchasing: requisitions, POs, gate entries, GRNs, supplier invoices, landed costs | PRD-PUR-*, AM-41 |
| 6 | Finance: journals, period close, valuation reconciliation incident path | Backend 3.4, AM-41 |
| 7 | Sync protocol: outbox, change feed, quarantine, ULID resolution, upcasters | Offline-Sync 9-12, Backend 8.2-8.4 |
| 8 | POS surfaces + offline UX (provisional receipts, cached credit, quick switch) | Screen-Catalog POS family, FBR-003 |
| 9 | Fiscal: FBR adapter + rule sets + exception console | PRD-FBR-001..006, D-52 |
| 10 | Ops: backups (split scopes), monitoring, nightly reconciliations, scheduler | AM-43, AM-45, Backend 12.x |

## 4. Definition of done (same for every task)

The requirement's acceptance column demonstrated + the screen's must-contain and states
implemented + idempotency/permissions/audit verified + tenant-scope lint and portability
green + tests at the named level. Details: `ai/rules/70-testing-do.md`.

## 5. Changing the spec

The suite is append-only. If you find a gap or a contradiction: verify, then register an
amendment (`ai/skills/register-amendment/SKILL.md`) - that process has already absorbed 4
external audits without losing information. Never renumber, never delete.

## 6. Package map

```
AGENTS.md            <- AI agent master briefing (start here)
START-HERE.md        <- this file
ai/rules/*.md        <- topic rules: architecture, schema, API, sync, security, fiscal, testing
ai/skills/*/SKILL.md <- workflows: requirement, schema-change, screen, endpoint, amendment
00-GOVERNANCE/       <- amendments, decisions, audit register, research briefs, change log
01-EXECUTIVE/ ... 15-DIAGRAMS/  <- the governed blueprint suite (spec, PRD, screens, API, DB, UX, security, infra)
99-SOURCE-ARCHIVE/   <- the complete pre-alignment package, unmodified (zero information loss)
ssot-src/PRDs/       <- original source PRDs (aligned with the suite)
tools/               <- diagram regeneration scripts (Mermaid/Draw.io/SVG/PNG)
reports/             <- audit verification & alignment report (v4.4.0, PDF)
```
