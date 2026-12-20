# Document Metadata
Document ID: DOC-GOV-005
Title: Change Log (append-only)
Category: 00-GOVERNANCE / Change Control
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.4.0
Created Date: 2026-12-11
Last Updated: 2026-12-12
Related Documents: DOC-GOV-001

---
# Change Log

## v4.4.0 (2026-12-12) - Audit batch 4: Pre-P0 integrity checklist

- Fourth audit (hard-to-reverse Pre-P0 design flaws) cross-verified claim-by-claim;
  verdicts and evidence in `Audit-Verification-Register.md` (`A4-1..A4-8`); official-doc
  grounding in `Tech-Stack-Research-Briefs.md` (`R-22..R-24`).
- Amendments AM-38..AM-45 registered (ADOPT-14..ADOPT-16, decisions D-114..D-117):
  tenant-scoped unique keys + UK registry, device sync credential vs operator session,
  dependency-aware replay semantics, authoritative COGS at commit + landed-cost variance,
  largest-remainder rounding allocation, restore-scope separation, outbox envelope
  versioning, stock-level guards + lots normalization + nightly reconciliation.
- Audit assertions corrected against files/official docs: outbox already carries dependency
  sets with dependency-respecting replay (8.2); device credentials already exist
  (PRD-AUTH-008, 5.1) so sync never rides the operator's cookie; unique-index changes are
  INPLACE with concurrent DML (MySQL 8.4 17.12.1); no `lots` table existed (now registered
  properly).
- New findings: four more tenant-unscoped tables (customer_demands, purchase_requisitions,
  gate_entries, supplier_invoices) found and patched; no fiscal_year_id anywhere - FY
  uniqueness delivered via series-prefix tokens.
- Mechanical fixes: 4 dictionary rows scoped; stock_levels lot_no -> lot_id; cost/allocation
  columns on sales_invoice_lines + stock_movements; device credential columns on both
  devices rows; envelope versions on idempotency_keys; 3 new tables registered
  (device_operator_verifiers, sync_outbox_quarantine, lots); UK registry section; ERD
  entities + notes; sync-auth note in Master-API-Specification; restore-scope laws in
  SCR-BACKUP + Backend PRD 12.4; envelope law in Frontend PRD 0.14.8/0.14.9; UK lint in
  CI-CD; Offline-Sync sections 9-12.
- Decision count: 103 + 3 + 4 + 3 + 4 = 117 registered decisions (D-01..D-117).


## v4.3.0 (2026-12-12) - Audit batch 3: operational integrity and evolution safety

- Third audit (core-engine concurrency, sync mechanics, multi-tenancy scalability,
  evolution/developer-experience) cross-verified claim-by-claim; verdicts and evidence in
  `Audit-Verification-Register.md` (`A3-1..A3-16`); official-doc grounding in
  `Tech-Stack-Research-Briefs.md` (`R-13..R-21`).
- Amendments AM-24..AM-37 registered (ADOPT-11..ADOPT-13, decisions D-111..D-113):
  local-store eviction law, idempotency schema v2 + in-flight contract, canonical lock
  ordering, audit-chain async sealing, tenant-scope columns on all business tables,
  high-volume table lifecycle, sync retention floor + replay numbering, canonical
  409/412/423 status taxonomy, ISL backpressure mechanics, offline credit exposure
  control, DTO boundary, expand-and-contract migration law, AI-assisted conflict triage
  (proposed, gated), developer sandbox (proposed).
- Audit suggestions corrected rather than adopted: 425 for in-flight idempotency (RFC 8470
  reserves it for TLS 1.3 early-data replay), universal dual-write migrations (two sources
  of truth), blanket AI auto-resolution (would contradict ADOPT-02), 30-second sandbox on
  shared hosting (no Docker; phased per hosting tier instead).
- Mechanical fixes: `idempotency_keys` schema v2 (dictionary + ERD, originals preserved);
  `business_id` injected into the 17 tenant-unscoped dictionary rows + footnote; canonical
  status table rows in Master-API-Specification + Threat-Model; 425 note; expand-contract
  law in CI-CD; sealing law in Backend PRD 11.5; 412/423 edges in Frontend PRD 0.14.6;
  capacity law in 0.14.9; Offline-Sync sections 5-8 (AM-24/26/30/33 laws).
- Decision count: 103 + 3 (v4.1.0) + 4 (v4.2.0) + 3 (this version) = 113 registered
  decisions (D-01..D-113).


## v4.2.0 (2026-12-12) - Audit-driven alignment batch 2

- Two independent audit reports cross-verified claim-by-claim; verdicts and evidence in
  `Audit-Verification-Register.md` (DOC-GOV-011); official-doc grounding in
  `Tech-Stack-Research-Briefs.md` (DOC-GOV-012).
- Amendments AM-04..AM-23 registered (ADOPT-07..ADOPT-10, D-107..D-110): canonical module
  manifest, money/identifier/naming standards, count register, realtime hosting truth,
  configuration ladder reconciliation, typography floor semantics, macro rendering,
  engine naming, table purposes, cron/queue hardening, request-scoped context, OpenAPI
  pipeline, search portability contract, arch-test stack, module HTTP layout, ratification
  gates, Laravel-13 adoption, collation/JSON pins.
- Drift rows logged: DRIFT-MOD-01, DRIFT-MNY-01, DRIFT-PK-01, DRIFT-NAME-01..03,
  DRIFT-EVT-01, DRIFT-CFG-01, DRIFT-TYPE-01, DRIFT-MACRO-01, DRIFT-ENGINE-01, DRIFT-DD-01,
  DRIFT-COUNT-01..02, DRIFT-RT-01, DRIFT-OPS-01 (all in Traceability-Matrix; losing
  variants preserved in the register/amendment records).
- 31 raw build macros rendered; Appendix A header repaired; pre-patch copies of every
  touched file preserved in `build/backup-pre-v4.2.0/`.

## 4.1.0 - 2026-12-11 - Architecture amendments (ADOPT-04/05/06 - package pending)

- Registered three formal amendments (`/00-GOVERNANCE/Architecture-Amendments.md`), all
  additive - the frozen registers (195 screens, 598 ops, 179 tables, D-01..D-103) are
  untouched:
  - **AM-01 / ADOPT-04 / D-104**: MariaDB-native row locking (`SELECT ... FOR UPDATE`) on
    reconciliation-critical paths (quarantine apply, idempotent replay, stock/journal
    posting, saga compensation); NFR clarification - schema portable, transactional behavior
    MariaDB-optimized; `sync.locking.strategy` knob (CI-only fallback); PRD-LOCK-001..003;
    double-post guard test suite.
  - **AM-02 / ADOPT-05 / D-105**: Saga pattern with compensating transactions for all
    cross-module workflows; `saga_instances`/`saga_steps` tables; authoritative Error
    Handling Matrix (SAD §5.1, 10 rows); `D-SAGA` + `D-SEQ-SAGA` diagrams; `SCR-SAGA-MON`
    amendment screen; PRD-SAGA-001..003; saga retry config; saga CI gates (compensation
    gate + kill-test).
  - **AM-03 / ADOPT-06 / D-106**: Configuration Trace Tool - read-only effective-value
    resolution across the 10 governance scopes with winning layer, reason, set-by/at,
    version; `GET /config-trace` + `GET /config-trace/{path}/history`; `SCR-CFG-TRACE`
    amendment screen; `config.trace.read` permission (masked values never revealed);
    PRD-TRACE-001..003; support-SLA linkage.
- Story tags: US-104-B, US-112-B, US-205-B, US-204-B, US-306-B, US-401-B, US-501-B, US-502-B
  (`[ARCH-UPDATE]` register in the amendments doc).
- Diagrams: 37 -> 40 (`D-SAGA`, `D-SEQ-SAGA`, `D-CFGTRACE`); `D-WF-SYNC` note extended with
  the locking contract. Six amendment endpoints added additively (598-op register frozen).
- Version bumps across the suite to 4.1.0; packaging deferred until owner sign-off.

## 4.0.0 - 2026-12-11 - Governance consolidation (this suite)

- Consolidated the 176-file `v3.3.5-SOT` production package plus the 24-diagram expert
  alignment set into the mandated 16-folder enterprise structure; 37 blueprints emitted as
  Mermaid + Draw.io + SVG + PNG from one model (1:1 guaranteed).
- Incorporated the three expert adoptions: **ADOPT-01** ULID global transaction tracing
  (`X-Request-Id` upgrade from UUID to ULID; new `D-ULID` blueprint), **ADOPT-02**
  context-aware conflict resolution replacing blanket LWW (Critical Entity Classes,
  HTTP 423 quarantine, Managerial Dispute Dashboard; `D-WF-SYNC`, `D-SEQ-SALE-SYNC`,
  `D-ERD-SYNC` extended), **ADOPT-03** break-glass emergency override protocol
  (step-up auth, immutable owner alert; `D-WF-BREAKGLASS`, `D-SEQ-BREAKGLASS`).
- Produced the mandated output catalogs (screen, modal, field, button, workflow, report,
  notification, validation, permission, API mapping, database mapping, user stories).
- Reconciled and preserved: role counts, agent counts, table counts, duplicate SUC/NFR/DS
  rows - see `Traceability-Matrix.md` sections 3-4 for every merge decision.
- Drift items found during consolidation and logged: `DRIFT-DOM-01` (schema map heading says
  23 domains, table lists 24 rows totalling 179 tables), `DRIFT-REQ-02` (register counts 184
  requirements; Appendix A enumerates 182 rows after SUC-03/04 dedup), `DRIFT-REACT-03`
  (`@tanstack/react-table 9.3.1` in code vs `9.3.2` quoted in one directive - code lock wins,
  D-98).

## 3.3.5-SOT - 2026-12-04 - Owner modernization addenda

Registered `PRD-OPP-001`..`PRD-ARC-013` and decisions `D-93`..`D-103`; Stage-5 expert
alignment supplements (`PRD-DEV/ISL/UXV/PLS-001`); typography floors upgraded to 16px+
mobile; V1/V2 screen-free design token exports.

## 3.2-SOT - 2026-12-02 - Baseline freeze

184 requirements, 362 features, 195 screens, 179 tables, 598 API ops, D-01..D-92,
FRZ-01..FRZ-31, ADR-010..025; 10 surfaces including the browser extension (`SURF-EXT`).

## Earlier history

The verbatim lineage from v1.0.0 (2026-04-11) through v3.1/v3.2 remains in
`/99-SOURCE-ARCHIVE/` (`DOCS/06-WORKLOGS/CHANGELOG.md`, `RAW_INPUT_LOG.md`) and is not
duplicated here. Entries above are the reconciliation-relevant summary; nothing is deleted.
