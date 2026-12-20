# Document Metadata
Document ID: DOC-GOV-007
Title: Architecture Amendments (v3.3.5-Architecture-Amendments)
Category: 00-GOVERNANCE / Amendments
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.4.0
Created Date: 2026-12-11
Last Updated: 2026-12-12
Related Documents: DOC-GOV-003, DOC-GOV-004, DOC-ARCH-001, DOC-MOB-003, DOC-GOV-011 (Audit Verification Register), DOC-GOV-012 (Tech Stack Research Briefs)

---
# Architecture Amendments (v3.3.5-Architecture-Amendments)

## 1. Amendment method - no rewrite, no breakage

The finalized PRDs are **not rewritten**. Each expert fix below is registered as a formal
amendment (AM-01..AM-03) that names the exact sections it modifies, quotes the original
adopted wording (preserved verbatim in `/99-SOURCE-ARCHIVE/`), states the amended standard,
and adds - never edits - requirement rows (`PRD-LOCK-*`, `PRD-SAGA-*`, `PRD-TRACE-*`),
decisions (`D-104..D-106`), artifacts and configuration. Where an original row is superseded
in spirit (the portability posture), the original text survives verbatim in the archive and
the amendment record is the authoritative interpretation going forward. This is the same
additive discipline the suite used for `v3.3.5-SOT` (RAW-21..24) and Stage-5.

**Batch 2 (2026-12-12, AM-04..AM-23)** follows the same method for the two independent
audit reports: every audit claim was first re-verified against the files (verdicts and
evidence in `Audit-Verification-Register.md`, DOC-GOV-011), every adopted enhancement was
checked against official stack documentation (DOC-GOV-012, including verification against
the Scramble package source itself), and only then was it registered here. Batch 2 is
scheduled **before the first backend migration** so no drift is baked into the initial
schema.

**Batch 3 (2026-12-12, AM-24..AM-37)** applies the same discipline to the third audit
(core-engine concurrency, sync mechanics, multi-tenancy scalability, and
evolution/developer-experience suggestions): every claim was re-verified against the
files first (`A3-1..A3-16` in `Audit-Verification-Register.md`), every adopted
enhancement was checked against official documentation (MySQL 8.4 manual deadlock
guidance, RFC 9110/8470, MDN Storage API, MariaDB instant-DDL, MySQL partitioning keys,
Laravel migrations/queries docs), and **two audit suggestions were corrected rather
than adopted** (using 425 for in-flight idempotency would misuse RFC 8470, which
reserves it for TLS 1.3 early-data replay; blanket AI auto-resolution would contradict
the ratified ADOPT-02 posture). The audit's Architectural Amendment Protocol (ADRs,
`[ARCH-MOD]` tags, phased rollout) maps onto this register directly - see section 6.

**Batch 4 (2026-12-12, AM-38..AM-45)** registers the Pre-P0 integrity checklist (the
fourth audit): tenant-scoped unique keys, offline identity split, dependency-aware
replay semantics, authoritative costing at commit, largest-remainder rounding
allocation, restore-scope separation, outbox envelope versioning, and stock-level
integrity. Verdicts `A4-1..A4-8` in the register; briefs R-22..R-24. Three audit
assertions were corrected against the files and official docs: the outbox already
carries dependency sets and dependency-respecting replay (Backend PRD 8.2), device
credentials already exist (PRD-AUTH-008, 5.1) so sync does not ride the operator's
cookie, and unique-index changes on MariaDB are INPLACE with concurrent DML (MySQL
8.4 17.12.1) - the day-1 requirement stands on correctness, not DDL mechanics.

## 2. Amendment register

| AM | Adoption | Decision | Problem (one line) | Sections amended | Requirements added | New artifacts | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AM-01 | ADOPT-04 | D-104 | Generic-SQL transactional posture leaves race conditions in offline reconciliation under high concurrency | Master PRD §11.6 + stack table row "Server data" + XC-05; Backend PRD §4.7, §6.8, Part 8; D-08, D-11, D-37; NFR classes | PRD-LOCK-001..003 | Locking adapter contract; `sync.locking.strategy` config; double-post guard tests | Adopted |
| AM-02 | ADOPT-05 | D-105 | ULID gives tracking, not atomicity: a partial failure between GRN creation and inventory update leaves inconsistent state | Master PRD §7.7, §7.9, §7.34; Backend PRD Part 8; D-08; user stories | PRD-SAGA-001..003 | `saga_instances` / `saga_steps` tables; Error Handling Matrix (SAD §6); `D-SAGA` + `D-SEQ-SAGA` diagrams; SCR-SAGA-MON | Adopted |
| AM-03 | ADOPT-06 | D-106 | Ten-scope configuration is a troubleshooting black box: nobody can answer "which layer hid this field?" | Master PRD §7.25, §7.26; PRD-OPP-001; RBAC register | PRD-TRACE-001..003 | Configuration Trace Tool (`GET /config-trace`); `D-CFGTRACE` diagram; SCR-CFG-TRACE; `config.trace.read` permission | Adopted |
| AM-04 | ADOPT-07 | D-107 | Two different 15-module lists (Module-Boundaries/D-MODMONO vs Backend PRD §0.8) would fork the code layout at the first migration | Backend PRD §0.8; Module-Boundaries.md (published interfaces); D-MODMONO | PRD-MOD-001..003 | Canonical module list + sub-domain mapping table; CI module-manifest lint | Proposed (batch 2) |
| AM-05 | ADOPT-07 | D-107 | §0.9 mandates integer `_minor` money columns while §2.1 and the data dictionary mandate DECIMAL(18,4) | Backend PRD §0.9 money row, §2.1 rule 4 | PRD-MNY-001..002 | Money representation standard (DECIMAL storage, minor-units transport only) | Proposed (batch 2) |
| AM-06 | ADOPT-07 | D-107 | CHAR(26) PKs (§2.1 rule 5) vs bigint PKs (ERD blueprints) - both cannot be true; a CHAR(26) PK also bloats every InnoDB secondary index | Backend PRD §2.1 rule 5; ERD blueprints D-ERD-CORE/PROC/SYNC | PRD-ID-001..003 | Hybrid identifier standard: BIGINT internal PK + `ulid CHAR(26)` public/sync key | Proposed (batch 2) |
| AM-07 | ADOPT-07 | D-107 | Table/route/event naming drift (sales_documents vs sales_invoices; /v1 vs /api/v1; sales.document_posted vs sales.invoice.posted; barcodes/price_lists vs product_barcodes/price_levels/prices; D-EVENTBUS lists two uncataloged events) | Backend PRD §0.9, Appendix C; Endpoint-Catalog; Blueprints (D-EVENTBUS); Master-API-Specification | PRD-NAM-001..004 | Canonical naming registry; schema-name registry generator + CI lints (names, route prefix, event names) | Proposed (batch 2) |
| AM-08 | ADOPT-09 | D-109 | Count drift: 23 vs 24 domains; 92 vs 103+3 decisions; additive tables (9 localisation, channel_intake_queue) unregistered | Backend PRD §0.2/§16.2; README; Documentation-Standards; Traceability-Matrix | PRD-CNT-001..002 | Count register (frozen + additive tables); drift rows DRIFT-COUNT-01..02 | Proposed (batch 2) |
| AM-09 | ADOPT-08 | D-108 | Hosting/Deployment docs pair SSE with PHP-FPM, contradicting PRD-RT-004 | Hosting.md §1; Deployment-Architecture.md §1/§3/D-DEPLOY; Master PRD stack table | PRD-RT-007..008 | Realtime hosting truth: SSE never under php-fpm; Reverb = separate daemon; polling fallback on shared hosting | Proposed (batch 2) |
| AM-10 | ADOPT-09 | D-109 | 7-level settings ladder vs 10-scope policy ladder collide under one name; trace tool must walk both | Master PRD §7.26 (source), §4 gate 3; PRD-OPP-001; Architecture-Principles D-95 | PRD-CFG-001..002 | Ladder reconciliation (settings precedence ladder 7 / policy scope ladder 10); trace walks both; CI precedence test extended | Proposed (batch 2) |
| AM-11 | ADOPT-09 | D-109 | Bare "11.5px Floor" titles contradict the enforced 16/14 body floors (D-99/D-WL); 11.5px is actually the secondary-metadata floor | Feature-Catalog FTR-TYP-01; Master PRD PRD-THM-003 | PRD-THM-004 | Typography floor semantics fixed (body 16/14; metadata floor 11.5px); titles reworded | Proposed (batch 2) |
| AM-12 | ADOPT-09 | D-109 | 31 raw build macros render in shipped docs; the CI-CD hygiene gate is contradicted by its own output | CI-CD.md §hygiene gate; 25 doc files | PRD-CI-001..002 | Macros rendered at build time; CI placeholder-token lint (code-sample allowlist) | Proposed (batch 2) |
| AM-13 | ADOPT-09 | D-109 | "Laravel and MySQL" x3 and "MySQL FULLTEXT" x5 survive despite D-11 locking MariaDB | Master PRD (source) §7.16 + appendix mapping; Backend PRD §9.1 + 5 rows | PRD-ENG-001 | Engine naming corrected; D-11 wording enforced by CI grep gate | Proposed (batch 2) |
| AM-14 | ADOPT-09 | D-109 | sync_shared_keys and setup_runs have no documented purpose (the unresolved half of B-01) | Data-Dictionary §1/§5; Entity-Catalog; Master-DDD | PRD-DD-001..002 | Purpose rows written (proposed semantics, owner to confirm); dictionary completeness rule | Proposed (batch 2) |
| AM-15 | ADOPT-08 | D-108 | Queue SLAs assume a 1-minute cron the host has never measured; the worker command is not hardened for shared hosting | Backend PRD §13 tables; Hosting.md; DevOps | PRD-OPS-001..003 | Cron/CLI capability probe (X-08 closed); hardened worker recipe; SLAs re-based to measured intervals | Proposed (batch 2) |
| AM-16 | ADOPT-08 | D-108 | Tenant/epoch singletons would leak across tenants the day Octane/FrankenPHP worker mode lands (D-12/D-14 roadmap) | Backend PRD Part 2/Part 13; D-12; D-14 | PRD-CTX-001..002 | Request-scoped context discipline (middleware + Laravel Context); arch test bans constructor injection of Container/Request into singletons | Proposed (batch 2) |
| AM-17 | ADOPT-08 | D-108 | OpenAPI contract generation not pinned to a CI export pipeline; PUT/PATCH ambiguity; webhook payloads need transform ownership | Backend PRD contract/; Master-API-Specification; CI-CD | PRD-API-001..003 | scramble:export in CI (openapi.yaml committed); preferPatchMethod; DocumentTransformer per webhook family; scramble:cache on deploy; enforceSchema gate | Proposed (batch 2) |
| AM-18 | ADOPT-08 | D-108 | FULLTEXT DDL is engine-specific; the PostgreSQL 16 CI leg would fail raw FULLTEXT/search SQL | Backend PRD stack rows (search); Implementation PRD §8.4 | PRD-SRC-001..002 | SearchDriver contract: MariaDbFulltext / PostgresTsvector / Meilisearch; driver-guarded DDL; LIKE fallback CI-only | Proposed (batch 2) |
| AM-19 | ADOPT-08 | D-108 | Boundary rules need layered enforcement (naming/layer arch tests + static dep gate) to hold at 598 operations | Backend PRD §arch test; CI-CD | PRD-ARCH-001..002 | Pest arch presets + module-boundary arch tests + Deptrac in CI; thin stateless controllers | Proposed (batch 2) |
| AM-20 | ADOPT-08 | D-108 | §0.8 parks Http/Controllers/Requests/Resources globally while routes are per-module - a 598-endpoint dumping ground | Backend PRD §0.8 repository layout | PRD-MOD-004 | HTTP layer inside each module (app/Modules/{M}/Http/*); app/Http keeps bootstrap + cross-cutting middleware only | Proposed (batch 2) |
| AM-21 | ADOPT-10 | D-110 | Stage-5 supplements (ISL, DEV) are still Proposed; channel_intake_queue risks retrofit | Stage-5 PRD-ISL-001; PRD-DEV-001; Backend PRD §0.2 | PRD-RAT-001..002 | Ratification release gates; intake table joins the initial migration set upon ISL ratification | Proposed (batch 2) |
| AM-22 | ADOPT-10 | D-110 | Stack currency + Laravel 13 capability adoption unregistered (AI SDK, Queue::route, Cache::touch); Vite 8/Rolldown plugin peer-range watch | Backend PRD §0.7; Frontend PRD stack tables; CI-CD | PRD-L13-001..002 | Laravel 13 adoption notes behind ports/adapters; CI plugin peer-range pin check | Proposed (batch 2) |
| AM-23 | ADOPT-10 | D-110 | Three engines, three default collations; MariaDB JSON = LONGTEXT alias; PostgreSQL 16 has no JSON_TABLE - pins must be explicit or the CI matrix silently diverges | Backend PRD §2.1; Implementation PRD §8.4 | PRD-POR-001..002 | Collation pin (utf8mb4_unicode_ci) in every migration + explicit config; JSON portability restated with engine evidence | Proposed (batch 2) |
| AM-24 | ADOPT-11 | D-111 | 50 MB IndexedDB budget vs 50k SKUs / 100k customers; browser eviction is whole-origin, outbox included | Frontend PRD 0.14.9; Offline-Sync 5; Master PRD NFR-CAP-01/02 | PRD-OFF-014..016 | Two-tier local store; `persist()`/`estimate()`/QuotaExceededError law | Proposed (batch 3) |
| AM-25 | ADOPT-11 | D-111 | `idempotency_keys` lacks business_id/request_hash/status and requires device_id - no tenant isolation, no mismatch detection, no API-client idempotency; D-WF-REQUEST has an in-flight race | Data-Dictionary (D-ERD-SYNC); ERD-Blueprint; D-WF-REQUEST; Backend PRD 4.7/6.8 | PRD-IDM-001..003 | Idempotency schema v2 (`UNIQUE (business_id, idempotency_key)`, request_hash, status, issuer_type); INSERT-first contract | Proposed (batch 3) |
| AM-26 | ADOPT-11 | D-111 | Multi-SKU locking paths have no canonical order - concurrent invoices deadlock (SQLSTATE 40001) | Offline-Sync 6; Backend PRD 2.1/4.7 | PRD-LOCK-004..005 | `StockLockService` with deterministic `(business_id, product_id, location_id)` ordering; deadlock retry law | Proposed (batch 3) |
| AM-27 | ADOPT-11 | D-111 | Inline hash-chain computation would serialize every tenant write behind one audit row | Backend PRD 11.5 | PRD-AUD-001..002 | Async daily sealing (per-tenant-day seq + Merkle-style chain, RFC 9162 lineage) | Proposed (batch 3) |
| AM-28 | ADOPT-11 | D-111 | 17 core/sync tables carry no `business_id` in the canonical dictionary - global TenantScope fails, device revocation unscoped | Data-Dictionary; ERD-Blueprint; Backend PRD 2.4 | PRD-TEN-001..003 | `business_id` on every business table; composite UKs; leading index columns | Proposed (batch 3) |
| AM-29 | ADOPT-11 | D-111 | High-volume append tables purge by DELETE - bloat and stalls on shared hosting at NFR-CAP-06 volumes | Backend PRD 8/13; Master PRD NFR-CAP-06 | PRD-PRT-001..002 | Time-bounded lifecycle: partition drop or archive-and-truncate; PK includes the partition column | Proposed (batch 3) |
| AM-30 | ADOPT-11 | D-111 | Retention window can be shorter than the 30-day offline grace; final-number assignment on replay unstated | Backend PRD 8.3/2.5; SCR-SET-OFFLINE; PRD-OFF-013 | PRD-SYN-001..002 | Retention floor = max grace + 7 days; numbers assigned at replay commit under the sequence lock | Proposed (batch 3) |
| AM-31 | ADOPT-11 | D-111 | 409/412/423 mapped three different ways; the frontend flowchart handles only 409; 425 misread by the audit | Master-API-Specification; Backend PRD 4.4; Threat-Model; Frontend PRD 0.14.6 | PRD-API-004..005 | Canonical status table (412 = If-Match precondition; 409 = state/concurrency/idempotency; 423 = two machine codes); 425 reserved (RFC 8470) | Proposed (batch 3) |
| AM-32 | ADOPT-11 | D-111 | ISL-004 backpressure lacks a mechanism - on cron-queue hosts P3 retries burn attempts while P0 replay stalls | Stage-5 PRD-ISL-001; Backend PRD 13 | PRD-ISL-009..010 | Deferred intake rows; dispatch on replay-completion event or sweep; attempts not consumed while deferred | Proposed (batch 3) |
| AM-33 | ADOPT-11 | D-111 | Concurrent offline terminals can each spend the same remaining credit limit before sync | Offline-Sync 8; PRD-CUS-001; Frontend customer cache | PRD-CRD-001..002 | Replay-side exposure re-check with credit-hold quarantine; optional per-device envelopes | Proposed (batch 3) |
| AM-34 | ADOPT-12 | D-112 | Repository boundary is declared but return types are unstated - Eloquent models can leak across published interfaces | Backend PRD 0.8/2.1; Module-Boundaries | PRD-DTO-001..002 | Published interfaces exchange DTOs only; arch test bans Eloquent types in cross-module signatures | Proposed (batch 3) |
| AM-35 | ADOPT-12 | D-112 | Rollback window is the only stated safety net; destructive ALTERs can strand or lose captured data | CI-CD 2; Backend PRD 2.1; DevOps | PRD-MIG-001..003 | Expand-and-contract law; `down()` never discards captured data; `--pretend` review gate | Proposed (batch 3) |
| AM-36 | ADOPT-13 | D-113 | Manual-only quarantine is a scaling bottleneck, but blind AI auto-resolution would contradict ADOPT-02 | Offline-Sync 2; ADOPT-02; AI module | PRD-TRI-001..003 | AI-assisted triage (advisory drafts, families, vector-clock causality metadata); auto-resolve ONLY exact replays + owner-whitelisted non-financial metadata | Proposed (batch 3) - owner ratification required |
| AM-37 | ADOPT-12 | D-112 | No technical pathway for safe schema/script experimentation - a sandbox exists for plugins only | Plugin-SDK; CI-CD; Implementation PRD | PRD-SBX-001..002 | Dry-run migration report + ephemeral schema sandbox with a safety report; phased P2/P3 | Proposed (batch 3) |
| AM-38 | ADOPT-14 | D-114 | Standalone tenant-owned UKs (code/sku/barcode/phone/device_code/doc_no/je_no) collide across tenants at 100-tenant scale; 4 more tables lack business_id entirely | Data-Dictionary section 5 (UK registry); Backend PRD 2.1; NFR-CAP-05 | PRD-TEN-004..006 | Composite UK registry (business_id leading); fiscal-year-distinct doc_no via series prefix; CI `->unique()` linter | Proposed (batch 4) |
| AM-39 | ADOPT-15 | D-115 | Offline operator switching and 7-day replay need a device credential decoupled from operator shift sessions - token expiry vs offline grace unstated, offline PIN verifiers absent | Offline-Sync 10; Backend PRD 5.1; PRD-AUTH-001/002/007/008 | PRD-AUTH-010..012 | Device credential (expiry >= max_offline_days, revocable); device_operator_verifiers; operator_user_id on every outbox row | Proposed (batch 4) |
| AM-40 | ADOPT-15 | D-116 | Mid-queue 423/422 semantics unstated; client-ULID -> server-ID resolution protocol missing (8.2 dependency sets already exist - audit overstated FIFO) | Offline-Sync 9; Backend PRD 8.2 | PRD-SYN-003..005 | Quarantined op pauses only dependents; sync_outbox_quarantine; in-batch ULID resolution | Proposed (batch 4) |
| AM-41 | ADOPT-16 | D-117 | Offline sales and delayed landed costs can corrupt WAC layers and diverge valuation from the ledger - no variance rule specified | Offline-Sync 12; Backend PRD 3.4/2.2; PRD-INV-006; PRD-PUR-003 | PRD-COG-001..003 | Server-authoritative COGS at commit (provisional -> settled + variance journal); landed-cost split on-hand vs consumed | Proposed (batch 4) |
| AM-42 | ADOPT-16 | D-117 | Document-level rounding (XC-11) has no line-allocation rule - partial returns and FBR credit notes drift by pennies | Backend PRD 2.1 rule 4 family; PRD-SAL-002; PRD-FBR-006 | PRD-RND-001..002 | Largest-remainder (Hamilton) allocation at posting; net_refundable_total per line | Proposed (batch 4) |
| AM-43 | ADOPT-14 | D-114 | SCR-BACKUP grants restore to Owner while 12.4 restores the whole shared schema - tenant restore would overwrite tenants B..Z | Backend PRD 12.4; SCR-BACKUP; PRD-ADM-005; NFR-CAP-05 | PRD-BKP-001..002 | PITR = Platform-Operator DR only; tenant restore = logical export keyed by (business_id, ulid) + previewed re-import | Proposed (batch 4) |
| AM-44 | ADOPT-15 | D-116 | Outbox items lack contract_version/client_schema_version; "migrates or discards" can discard unsynced sales; no N-1 upcaster rule | Offline-Sync 11; Frontend PRD 0.14.9/8.4; Backend PRD 8.2 | PRD-OFF-017..018 | Envelope version fields from day one; N-1 upcasters; never discard unsynced work; flush gate | Proposed (batch 4) |
| AM-45 | ADOPT-14 | D-114 | stock_levels is a mutable aggregate with free-text lot_no; drift vs SUM(movements.delta) would be silent | Offline-Sync 6 (AM-26); Backend PRD 3.4; PRD-INV-001/003 | PRD-STK-001..003 | Guarded atomic updates (qty guard) in the movements' transaction; lot_id FK + lots table; nightly levels-vs-ledger reconciliation | Proposed (batch 4) |

## 3. AM-01 - MariaDB-native transactional locking (ADOPT-04, D-104)

**Original adopted wording (quoted, archived verbatim).** Master PRD §11.6: *"Every
dependency has an exit: database by repository boundaries with engine-specific features
documented..."*; stack table: *"MySQL and PostgreSQL, continuous integration only ...
portability is tested, never promised. Rejected: engine-specific SQL"*; XC-05: *"MariaDB
10.11 now; MySQL 8.4 and PostgreSQL proven in CI"*. D-08 locks the sync approach (outbox +
change feed + epoch fencing); D-11 locks MariaDB as the production source of truth.

**Issue.** The offline-first replay path - quarantine inbox processing, idempotency-key
replay, stock posting, journal posting - was specified against generic SQL behavior. Under
high-concurrency reconnection bursts (end of route day, branch power restoration), generic
optimistic behavior risks duplicate postings or lost updates precisely on the entities that
can least afford them (inventory quantities, prices, financial amounts).

**Amended standard.** The **schema stays portable; the transactional behavior is
MariaDB-optimized in production**. Every reconciliation-critical path MUST execute under
MariaDB-native row-level locks (`SELECT ... FOR UPDATE`) inside the enclosing transaction:
quarantine inbox processing and dispute resolution application, idempotency replay
registration, stock movement posting, journal posting, and saga compensation application.
Row locking is ANSI-standard SQL (also native in PostgreSQL and MySQL), so the portability
cost is low; the truly engine-specific primitives (for example MariaDB `GET_LOCK()` used for
cross-instance scheduler guards) are isolated inside a documented locking adapter with a
portable fallback that carries a **degraded-guarantee** marker. `SELECT ... FOR UPDATE`
equivalents exist on all three engines, so the exit path (§11.6) remains real - the
conformance suite still runs the three-engine matrix.

**Requirements added.**

| ID | Requirement | Acceptance |
| --- | --- | --- |
| PRD-LOCK-001 | Conflict-resolution logic MUST leverage MariaDB native locking primitives (`SELECT ... FOR UPDATE`) inside the reconciliation transaction | Code review + concurrency test: two concurrent replays of the same idempotency key produce exactly one posting |
| PRD-LOCK-002 | NFR amendment: database agnosticism is clarified - schema portable, transactional behavior optimized for MariaDB production; `portable_fallback` mode is CI-only and MUST NOT run production reconciliation | Health check asserts `sync.locking.strategy=native_mariadb` in production; CI runs both modes |
| PRD-LOCK-003 | Quarantine inbox processing MUST run under row locks on the dispute row and every affected stock row; double-post guard is a named test | CI gate: double-post guard test suite passes on MariaDB; quarantine apply is idempotent |

**Configuration added.** `sync.locking.strategy`: `native_mariadb` (production default) |
`portable_fallback` (CI only). Owner Power Panel exposes it read-only (it is an
invariant-adjacent knob, not a tenant preference).

**Risk mitigation.** Vendor lock-in is accepted as a deliberate trade-off for immediate
stability, mitigated three ways: (1) engine-specific SQL lives only in the locking adapter;
(2) `SELECT ... FOR UPDATE` is ANSI and portable; (3) the §11.6 exit path is re-verified by
the three-engine conformance suite every release.

**[ARCH-UPDATE] story tags.** US-104 (Process offline sales) gains sub-task **104-B Apply
MariaDB lock during replay**; US-112 (Approve and post GRN) gains **112-B Posting runs under
row lock + double-post guard**; US-205 (Resolve quarantined conflict) gains **205-B
Resolution applies under dispute-row lock**.

## 4. AM-02 - Saga pattern with compensating transactions (ADOPT-05, D-105)

**Original adopted wording.** D-08: *"Authored outbox + change feed + epoch fencing"*;
Master PRD §7.9 registers the nine-step demand chain; §7.7 the eight-stage GRN. ADOPT-01
added ULID tracing (blueprint `D-ULID`, which already carries "Saga state rows for
multi-step flows" as a node).

**Issue.** ULID provides **tracking, not atomicity**. The Customer Demand workflow crosses
Purchasing -> Inventory across module boundaries: if Stage 6 (GRN created) succeeds but the
Stage 7 event-bus inventory update fails (network glitch, consumer error), no protocol
defined how Stage 6 is reversed - the system could hold goods received but never stocked.

**Amended standard.** All multi-step workflows that cross a module boundary run under **saga
orchestration with explicit compensating actions**. A saga instance row + one saga step row
per step (same transaction as the step's own write) tracks state
(`running / compensating / held / completed / compensated / failed`); a failing step first
triggers its **compensating action** (for example: GRN auto-reverts to `PENDING_SYNC` -
held, never posted), then retries under ADOPT-04 row locks with the registered backoff; on
exhausted attempts the saga parks `held` with an ops alert - and **no partial state ever
ships to a business document**. The full step-to-compensation mapping is the **Error
Handling Matrix**, authoritative in `Master-SAD.md` §6 and summarized in the Workflow
Catalog.

**Requirements added.**

| ID | Requirement | Acceptance |
| --- | --- | --- |
| PRD-SAGA-001 | Every cross-module workflow (demand chain, GRN->inventory, van settlement, channel import, fiscal submission) runs under saga orchestration | Saga instance exists for every run; ULID links instance, steps, documents |
| PRD-SAGA-002 | Every saga step defines its compensating action and failure acceptance criteria before the step ships | Error Handling Matrix row exists per step; CI fails a workflow PR that adds a step without a compensation |
| PRD-SAGA-003 | Cross-module user stories carry failure-scenario acceptance criteria tagged `[ARCH-UPDATE]` | Example criterion verbatim: "If the inventory update fails, the system automatically reverts the GRN to Pending Sync and logs a compensating transaction" |

**Configuration added.** `saga.retry.max_attempts` (default 5), `saga.retry.backoff`
(exponential, cap 300 s), `saga.hold.alert_channel` (owner + ops). All editable via the
Power Panel Draft -> Publish -> Rollback; the existence of a compensation (PRD-SAGA-002) is
not editable - it is enforced in CI.

**[ARCH-UPDATE] story tags.** US-104 (offline sales), US-204 (Receive goods) gains **204-B
If the inventory update fails, the GRN must auto-revert to Pending Sync and a compensating
transaction must be logged**; US-306 (Demand to fulfilment) gains **306-B Any failed stage
holds the chain at the failed step with no partial posting**; US-401 (Van settlement) gains
**401-B Settlement failure parks the shift OPEN with supervisor alert**.

## 5. AM-03 - Configuration Trace Tool (ADOPT-06, D-106)

**Original adopted wording.** PRD-OPP-001 registers the ten-scope Owner Power Panel
(`GLOBAL > BUSINESS > BRANCH > MODULE > PAGE_COMPONENT > ROLE > USER > DEVICE > WORKFLOW >
RECORD`); Master PRD §7.25/§7.26 register settings and configuration architecture; D-93
separates customization from authorization.

**Issue.** Ten override layers with Draft -> Publish -> Rollback is powerful - and opaque.
When a field disappears or a price changes unexpectedly, support must guess which layer won.
That opacity converts configuration flexibility into technical debt and slow ticket
resolution.

**Amended standard.** The platform provides a **Configuration Trace Tool**: a read-only
inspection mode in the Owner Power Panel that, for any configurable attribute (field
visibility, price rule, workflow knob, table default, notification setting), walks all ten
scopes in precedence order and reports the **effective value, the winning layer, the reason
recorded at publish time, who set it, when, and the config version** - mirroring how pricing
traces already explain a price. Output shape: *"Field 'Discount %' hidden by: [Level 4:
Branch Override] > Reason: 'Regional Policy' > Set by: Admin X on 2026-12-11 (v12)"*. The
tool is strictly read-only (it cannot change values - publishing stays behind
`config.publish`), every trace query is itself audited, and it is exposed via
`GET /api/v1/config-trace` and screen `SCR-CFG-TRACE`.

**Requirements added.**

| ID | Requirement | Acceptance |
| --- | --- | --- |
| PRD-TRACE-001 | System SHALL provide read-only inspection of the effective value source for any configurable attribute across all 10 hierarchy levels | Any field/price/knob resolvable to winning layer + provenance in one call |
| PRD-TRACE-002 | Trace results expose the full chain (all ten layers with presence/absence), reason, set-by, set-at and config version | Trace panel renders the chain; API returns it as structured JSON |
| PRD-TRACE-003 | Support SLAs link to the tool: L2 tickets for "wrong value/hidden field" require the trace output; resolution targets shorten accordingly | Support runbook updated; trace output attaches to ticket template |

**Permissions added.** `config.trace.read` (Owner, admin, support L2) - masked attributes
appear only as "denied by policy", never with their value, so the trace tool cannot leak what
RBAC hides (D-93 preserved).

**Risk mitigation.** The tool reads only configuration rows and never executes business
logic; audit rows for trace usage prevent silent snooping; performance is bounded by a
ten-row-per-attribute indexed read.

## 6. [ARCH-UPDATE] tag register

| Story | Surface | Sub-task added | Amendment |
| --- | --- | --- | --- |
| US-104 Process offline sales | POS / field | 104-B Apply MariaDB lock during replay | AM-01 |
| US-112 Approve and post GRN | Purchasing | 112-B Posting under row lock + double-post guard | AM-01 |
| US-205 Resolve quarantined conflict | Sync centre | 205-B Resolution applies under dispute-row lock | AM-01 |
| US-204 Receive goods | Warehouse | 204-B Inventory-failure compensation reverts GRN to Pending Sync | AM-02 |
| US-306 Demand to fulfilment | Sales/Purchasing | 306-B Failed stage holds chain, no partial posting | AM-02 |
| US-401 Van EOD settlement | Field | 401-B Settlement failure parks shift OPEN + supervisor alert | AM-02 |
| US-501 Owner config change | Admin | 501-B Trace output required in change-verification flow | AM-03 |
| US-502 Support ticket (config issue) | Support | 502-B Ticket must attach configuration trace output | AM-03 |

## 7. Risk mitigation plan

| Risk | Statement | Mitigation | Residual |
| --- | --- | --- | --- |
| Vendor lock-in (AM-01) | Transactional behavior is tuned to MariaDB | ANSI `FOR UPDATE` keeps cost low; engine-specific calls isolated in the locking adapter; three-engine conformance suite re-verifies §11.6 exit every release | Accepted, reviewed quarterly |
| Saga complexity (AM-02) | Compensation logic can drift from step logic | Compensation defined in the same PR as the step (CI-enforced, PRD-SAGA-002); saga rows + ULID make drift observable; developer briefing required at sprint planning | Low |
| Trace tool misuse (AM-03) | Inspection could become a side channel | Read-only, permissioned, audited; masked attributes never reveal values | Low |

## 8. Developer briefing (saga discipline)

Writing a workflow step is writing its **undo**. The briefing rule for every developer:
a cross-module step is not "done" until its compensating action exists, its failure
acceptance criteria are written into the story (`[ARCH-UPDATE]`), and its saga rows survive a
kill-test (kill the consumer mid-step; the chain must hold, compensate or retry - never
half-post). Compensation tests run in CI next to the architecture boundary test. Locking has
the same discipline: any new reconciliation path without the locking adapter fails review.

## 9. Non-destruction statement

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and
the losing variant is preserved verbatim in the alignment register; every registry row from
the `v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The
complete prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation
reduces clutter, never knowledge.

Diagram references: D-SAGA (Saga Orchestration), D-SEQ-SAGA (Saga Compensation Sequence), D-CFGTRACE (Configuration Trace Resolution), D-WF-SYNC (Sync with MariaDB Locks).

## 10. Batch 2 - audit-driven contradiction resolution (AM-04..AM-23, 2026-12-12)

Drift rows logged with this batch (registered in Change-Log / Traceability-Matrix, losing
variants preserved): `DRIFT-MOD-01` (two 15-module lists), `DRIFT-MNY-01` (_minor vs
DECIMAL), `DRIFT-PK-01` (CHAR(26) vs bigint), `DRIFT-NAME-01` (document/route/event names),
`DRIFT-NAME-02` (route prefix styles), `DRIFT-NAME-03` (Appendix C aliases),
`DRIFT-EVT-01` (uncataloged event names in D-EVENTBUS), `DRIFT-CFG-01` (7 vs 10 ladders),
`DRIFT-TYPE-01` (typography floor titles), `DRIFT-MACRO-01` (31 raw build macros),
`DRIFT-ENGINE-01` (MySQL leftovers x8), `DRIFT-DD-01` (two undocumented tables),
`DRIFT-COUNT-01` (23 vs 24 domains - resolves `DRIFT-DOM-01`'s Backend-PRD side),
`DRIFT-COUNT-02` (decision counts 92/103/106), `DRIFT-RT-01` (SSE under php-fpm),
`DRIFT-OPS-01` (unmeasured cron). Verified evidence for every row: DOC-GOV-011.

### 10.1 AM-04 - Canonical 15-module list (ADOPT-07, D-107)

**Original adopted wording.** Module-Boundaries.md: "Published interfaces are versioned
namespaces per module (Identity, Catalogue, Pricing, Inventory, Purchasing, Sales,
Customers, Field, Finance, Growth, Messaging, AI, Platform, Integrations, Vendor)".
D-MODMONO renders the same 15 nodes. Backend PRD §0.8 instead listed app/Modules/ folders
as "Catalogue, Sales, Inventory, Purchasing, Customers, Demand, Field, Delivery, Finance,
Messaging, AI, Vendor, Platform, Localisation, Reporting".

**Issue.** Two disjoint module sets (differing in four members) cannot both govern the
first migration. The source-side list is carried by four independent artifacts (boundaries
doc, diagram, mined registry, Master-DDD bounded contexts); the Backend PRD list is the
outlier.

**Amended standard (PRD-MOD-001..003).** The canonical 15 modules are **Identity, Catalogue,
Pricing, Inventory, Purchasing, Sales, Customers, Field, Finance, Growth, Messaging, AI,
Platform, Integrations, Vendor**. §0.8's extra intents are preserved as **sub-domains
inside owning modules** (never lost, never separate modules):

| §0.8 member | Canonical home (module) | Mapping rationale |
| --- | --- | --- |
| Demand | Sales (sub-domain `Sales/Domain/Demand`) | demand capture/fulfilment is the Sales-to-Purchasing chain; Purchasing consumes via its published interface |
| Delivery | Sales (sub-domain `Sales/Domain/Delivery`) | deliveries are rows in the "Sales, returns and orders" data domain; van/field custody stays in Field |
| Localisation | Platform (sub-domain `Platform/Domain/Localisation`) | jurisdiction rule sets, language packs and translations are configuration/data publishes (D-50, §7.26) |
| Reporting | Platform (sub-domain `Platform/Domain/Reporting`) + Integrations (imports) | dashboards/saved views/exports are operations; imports are intake (Integrations) |

CI lint (PRD-MOD-003): the module manifest (app/Modules/*) is diffed against this list;
any new folder or missing folder fails the build.

### 10.2 AM-05 - Money representation standard (ADOPT-07, D-107)

**Original adopted wording.** §0.9: "Money column | integer minor units, suffixed
`_minor` | `total_minor`, `rate_minor`"; §2.1 rule 4: "Money is `DECIMAL(18,4)`; rates are
`DECIMAL(9,6)`; quantities `DECIMAL(18,4)`. No floats."

**Issue.** Two contradictory storage standards; the data dictionary (179 tables) and the
ERD blueprints all use decimal columns, so `_minor` was never reflected anywhere.

**Amended standard (PRD-MNY-001..002).** Storage is **DECIMAL(18,4)** for money,
DECIMAL(9,6) for rates, DECIMAL(18,4) for quantities - canonical and unchanged. The
`_minor` integer encoding is re-scoped to **transport envelopes only** (offline outbox
payloads, webhook envelopes, idempotency hashing) where a language-independent integer is
required; minor-unit fields are always *derived at the edge* from the DECIMAL source of
truth and are never authoritative. §0.9 row corrected to: "Money column | DECIMAL(18,4)
(rates DECIMAL(9,6)); minor-unit integer encoding is transport-only, derived | `total`,
`rate`; `total_minor` (derived in envelopes)".

### 10.3 AM-06 - Hybrid identifier standard (ADOPT-07, D-107)

**Original adopted wording.** §2.1 rule 5: "Identifiers are ULIDs in `CHAR(26)`, sortable
and portable, never auto-increment in the API surface"; ERD blueprints: every PK/FK
`bigint`.

**Issue.** Both cannot hold. Additionally, MySQL manual §17.6.2.1: InnoDB clusters on the
primary key and every secondary index carries the PK columns - a CHAR(26) PK (up to 104
bytes indexed under utf8mb4; 26 under ascii_bin) bloats every secondary index versus an
8-byte BIGINT (R-06).

**Amended standard (PRD-ID-001..003).** Every table: internal `id BIGINT UNSIGNED
AUTO_INCREMENT` PRIMARY KEY (joins, FKs - ERD blueprints stay true); plus `ulid
CHAR(26)` (ascii_bin, UNIQUE INDEX) minted client-side or server-side, the **public
identifier** used in API responses, sync payloads, webhooks, audit rows and `X-Request-Id`
- so "never auto-increment in the API surface" remains true. `BINARY(16)` is recorded as a
future storage-compression option, not a day-one requirement. Eloquent: `HasUlids`-style
trait customized to the hybrid pattern; the conformance suite asserts no API response
exposes the auto-increment id.

### 10.4 AM-07 - Naming registry freeze (ADOPT-07, D-107)

**Original adopted wording.** §0.9 examples (`sales_documents`, `SalesDocument`,
`PostSalesDocument`, `/v1/sales-documents/{id}/post`, `sales.document_posted`); Appendix C
(`product_barcodes`, `price_levels`, `prices`); Event-Catalog canonical (`sales_invoices`
in the dictionary, `sales.invoice.posted`, `money.journal.posted`,
`agent.approval.requested`); Master-API-Specification: "REST under `/api/v1/*`".

**Issue (verified, DRIFT-NAME-01..03, DRIFT-EVT-01).** Four naming collisions plus two
uncataloged event names in D-EVENTBUS (`finance.journal.imbalance`, `ai.approval.requested`)
and three route-prefix styles.

**Amended standard (PRD-NAM-001..004).**

| Domain | Canonical | Losing variant (preserved here) |
| --- | --- | --- |
| Sales document table/model/event | `sales_invoices` / `SalesInvoice` / `sales.invoice.posted` | `sales_documents` / `SalesDocument` / `sales.document_posted` / `finance.journal.imbalance`, `ai.approval.requested` (must exist in the Event-Catalog before any diagram references them) |
| Barcode / price tables | `barcodes`, `price_lists` (Data-Dictionary + D-ERD-CORE + Endpoint-Catalog group) | `product_barcodes`, `price_levels`, `prices` (Appendix C aliases; renamed in the first migration sprint; mapping preserved as an Appendix C footnote) |
| REST base | `/api/v1/...` (Master-API-Specification) | `/v1/...` in FR rows and §0.9 examples; unprefixed Endpoint-Catalog display (annotated) |
| Journal events | `money.journal.posted` | `finance.journal.imbalance` (not cataloged; if an imbalance alert is wanted, add it to the Event-Catalog first) |

A generated **schema-name registry** (table -> migration -> ERD reference -> module) plus
CI lints for table names, route prefixes and event names ship before the first migration.

### 10.5 AM-08 - Count register (ADOPT-09, D-109)

**Amended standard (PRD-CNT-001..002).** Canonical counts: **179 frozen dictionary tables
across 24 domains** (Backend PRD "23 domains" corrected in both spots), 1,971 columns,
**103 + 3 = 106 decisions** (D-104..D-106; "92 decisions" corrected), 598 operations / 476
paths / 143 groups, 64 events in 13 families, 184 registered requirements. Additive
register (never folded silently into the frozen counts): 9 localisation tables (built with
the language system, §16.2), `channel_intake_queue` (upon PRD-ISL-001 ratification),
`saga_instances`/`saga_steps` (AM-01..02 batch) - tracked total 192 at full build-out.

### 10.6 AM-09 - Realtime hosting truth (ADOPT-08, D-108)

**Original adopted wording.** Hosting.md §1: "php-fpm behind Caddy with TLS and WAF rules,
SSE + Reverb for realtime"; Deployment-Architecture §1/D-DEPLOY: the realtime channel as a
sibling of php-fpm; PRD-RT-004: "SSE MUST NOT be served by PHP-FPM workers ... event-loop
runtime (FrankenPHP/Octane worker mode) or a dedicated hub".

**Amended standard (PRD-RT-007..008).** PRD-RT-004 is normative over the infra prose:
shared hosting serves realtime with **ETag polling** (the P0 row already in the Backend PRD
matrix) until the P2 Octane/FrankenPHP step; SSE is served only from the event-loop runtime
or a dedicated hub; **Reverb runs as its own long-running daemon** (`reverb:start`), shown
as a separate process node in D-DEPLOY, never an FPM worker. Hosting.md §1 and
Deployment-Architecture §1/§3/D-DEPLOY reworded accordingly.

### 10.7 AM-10 - Configuration ladder reconciliation (ADOPT-09, D-109)

**Original adopted wording.** Source Master PRD §7.26: "A seven-level precedence ladder:
platform default, capability default, preset default, jurisdiction rule set, tenant
override, branch override, user preference"; PRD-OPP-001: 10-scope Owner Power Panel
(`GLOBAL > BUSINESS > BRANCH > MODULE > PAGE_COMPONENT > ROLE > USER > DEVICE > WORKFLOW >
RECORD`); §4 CI gate 3: "a value set at each of the seven levels resolves in the documented
order".

**Issue.** Verified as two different chains that collide under one name (DRIFT-CFG-01);
choosing one would delete the other - forbidden by the no-loss rule.

**Amended standard (PRD-CFG-001..002).** Two named chains, both canonical, each in its own
jurisdiction: the **settings precedence ladder (7 levels)** resolves stored *setting
values*; the **policy scope ladder (10 scopes)** resolves Owner Power Panel *UI/policy
customization*. The Configuration Trace Tool (AM-03) walks **both**: setting values report
their settings-ladder chain; UI attributes report their scope-ladder chain; a value touched
by both (e.g., a field default) shows the two chains joined at the resolved value. CI
precedence test (gate 3) extended: values resolve through 7 levels, UI knobs through 10
scopes, in the documented orders.

### 10.8 AM-11 - Typography floor semantics (ADOPT-09, D-109)

**Amended standard (PRD-THM-004).** Canonical, one sentence: body floors are **16px mobile
/ 14px desktop** (D-99, D-WL - enforced), weight floors per D-99 (450+ mobile/dark, no
<400); **11.5px is the secondary-metadata strict legibility floor** (the studio's metadata
slider minimum), never a body size. FTR-TYP-01 reworded: "Live Typography & Readability
Studio (Metadata Floor 11.5px; Body Floors 16px Mobile / 14px Desktop; Desktop/Mobile/
Table/Label/Urdu RTL Sliders, Dark Compensation, JSON Export)". PRD-THM-003 reworded the
same way. Frontend PRD line 3425 was already correct and is now the reference wording.

### 10.9 AM-12 - Build hygiene: macro rendering (ADOPT-09, D-109)

**Issue (verified).** `### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.` raw in 25 files, `{diagram_refs(` raw in 5,
`{len(REQS)}` + a broken `{REQS[0]...}` table header in Master-PRD Appendix A - while
CI-CD.md's hygiene gate claims zero unfinished markers (it self-fails).

**Amended standard (PRD-CI-001..002).** All macros render at build time (applied in this
release); the CI hygiene gate gains a literal-token lint: `NO_LOSS_RULE`, `diagram_refs(`,
`{len(`, `{REQS` are build failures outside fenced code samples and backtick-quoted inline specimens; the Appendix A
header renders the registered count (184) with the proper 5-column header.

### 10.10 AM-13 - Engine naming corrections (ADOPT-09, D-109)

**Amended standard (PRD-ENG-001).** "Laravel and MySQL" -> "Laravel and MariaDB" (source
Master PRD §7.16 + appendix mapping row; Backend PRD §9.1 four-stores row). "MySQL
FULLTEXT" -> "MariaDB/MySQL FULLTEXT (InnoDB FULLTEXT)" in the five Backend PRD rows (the
production engine is MariaDB per D-11; MySQL is CI-only). CI grep gate: no doc or
migration may name a non-MariaDB engine as production writer/search.

### 10.11 AM-14 - Undocumented tables documented (ADOPT-09, D-109)

**Amended standard (PRD-DD-001..002).** Data-Dictionary gains purpose rows (§5):
`sync_shared_keys` - **proposed purpose**: per-scope shared key registry used by the
sync/failover controller for fallback pairing and writer-epoch signing (grounded in
D-ERD-SYNC and the four-store failover flow); `setup_runs` - **proposed purpose**: one row
per guided first-run setup execution (start/resume/complete states), the persistence of
PRD-TRN-001 ("First-run guided setup ... with skip/resume"). Both marked **owner to
confirm** (register §R-4/R-5 in DOC-GOV-011); `setup_runs` is added to the dictionary's
Reporting, data and operations section so the 179-table inventory is complete. New rule:
every table row in any inventory carries a one-line purpose; the dictionary generator
fails on purpose-less tables.

### 10.12 AM-15 - Shared-hosting queue and cron hardening (ADOPT-08, D-108)

**Original adopted wording.** Backend PRD: "Queue | database queue, drained by cron";
"Scheduler | Panel cron every minute"; "cron is the only scheduling primitive the host
guarantees".

**Amended standard (PRD-OPS-001..003).** (1) Deploy-time **cron/CLI capability probe**
(X-08 closed): measures the actual cron interval, `register_argc_argv`, `proc_open`
availability; results recorded in the ops register. (2) Hardened worker recipe (official
options, R-04/R-05): `php -d register_argc_argv=On artisan queue:work --stop-when-empty
--max-time=50` scheduled under `withoutOverlapping()` with the lease shorter than the
measured interval. (3) Queue-drain SLAs re-based: expressed in measured cron intervals
("drain within N intervals") with the assumption "every minute" downgraded to "to be
measured" until the probe runs; the Backend PRD scheduler row amended accordingly.

### 10.13 AM-16 - Request-scoped context discipline (ADOPT-08, D-108)

**Amended standard (PRD-CTX-001..002).** Tenant, branch, writer epoch, locale and ULID are
resolved **per request** in middleware and propagated via Laravel `Context` (and the
request container); no singleton may capture them in a constructor. Grounded in the Octane
docs container-injection rule (R-03) and the D-12/D-14 FrankenPHP roadmap. Pest arch test
(PR-ARCH family): a class registered as a singleton must not type-hint Container,
Request, or context carriers in its constructor. Worker mode readiness is therefore a
day-one property, not a later refactor.

### 10.14 AM-17 - OpenAPI pipeline (ADOPT-08, D-108)

**Amended standard (PRD-API-001..003).** Scramble is the contract generator (OpenAPI
3.1.0, verified R-02): (1) CI runs `scramble:export` and commits `contract/openapi.yaml`
- the shared host never generates the document live; `scramble:cache` on deploy,
`scramble:clear` on release. (2) `Scramble::configure()->preferPatchMethod()` aligns
PUT|PATCH registration with the PATCH-first Endpoint-Catalog. (3) One `DocumentTransformer`
per webhook payload family so all 64 catalogue events emit the documented envelope;
`Scramble::enforceSchema()` gates forbidden schema types in CI; the D-38 conformance suite
consumes the exported artifact.

### 10.15 AM-18 - Search portability contract (ADOPT-08, D-108)

**Amended standard (PRD-SRC-001..002).** All product/customer/document search goes through
one `SearchDriver` contract with three implementations: `MariaDbFulltextSearch`
(production), `PostgresTsvectorSearch` (CI portability leg), `Meilisearch` (VPS tier);
Urdu normalisation is a contract concern, not an engine one. FULLTEXT/tsvector DDL is
driver-guarded (MariaDB-only DDL never runs in the PostgreSQL leg; CI uses a LIKE
fallback with a degraded-guarantee marker, same pattern as `sync.locking.strategy`).

### 10.16 AM-19 - Architecture test stack (ADOPT-08, D-108)

**Amended standard (PRD-ARCH-001..002).** Pest arch presets (`laravel`, `php`, `security`)
plus custom module-boundary arch tests (no cross-module model imports - existing; no
cross-module HTTP controllers - AM-20) run in CI; Deptrac enforces the layer map
statically ("failing builds, not suggestions"). Controllers are thin and stateless as an
arch-tested rule; a lines-of-code ceiling (<40) is recorded as a guideline, not a gate.

### 10.17 AM-20 - HTTP layer inside modules (ADOPT-08, D-108)

**Amended standard (PRD-MOD-004).** §0.8 layout amended: each `app/Modules/{Module}/`
carries its own `Http/Controllers`, `Http/Requests`, `Http/Resources` beside
`routes.php`; `app/Http/` retains only bootstrap-level wiring (framework kernel
registration) and truly cross-cutting middleware (tenant scope, locale, idempotency, rate
limit, audit). Grounded in the modular-monolith guidance (R-10 sources); original §0.8
tree preserved in the archive.

### 10.18 AM-21 - Ratification release gates (ADOPT-10, D-110)

**Amended standard (PRD-RAT-001..002).** PRD-ISL-001 and PRD-DEV-001 are formal release
gates: no marketplace connector goes live without ISL ratification; no device-capability
AI governor ships without DEV ratification. Upon ISL ratification, `channel_intake_queue`
joins the **initial migration set** (audit-2 fix order #3) and the count register (AM-08)
advances. Owner ratification is recorded in the Change-Log with date and decision ID.

### 10.19 AM-22 - Laravel 13 capability adoption (ADOPT-10, D-110)

**Amended standard (PRD-L13-001..002).** Non-breaking adoptions behind the existing
ports/adapters: Laravel **AI SDK** as the first driver behind the AI provider port (15
agents unchanged; provider exits preserved); `Queue::route(...)` centralizes the
P0-first sync priority routing (local offline sales > counter > channel inventory >
marketplace orders); `Cache::touch()` replaces get+put TTL extension; PHP attributes
optional. PHP floor note: Laravel 13 requires >= 8.3; the project pins 8.4 (valid, within
8.3-8.5). CI pins `@tailwindcss/vite` and other Vite-8 plugin peer ranges (Rolldown
watch-item, R-11).

### 10.20 AM-23 - Collation and JSON portability pins (ADOPT-10, D-110)

**Amended standard (PRD-POR-001..002).** Every migration pins `charset=utf8mb4` and
`collation=utf8mb4_unicode_ci` explicitly (three engines, three server defaults:
MariaDB 10.11 `utf8mb4_general_ci`, MariaDB 11.6+ `utf8mb4_uca1400_ai_ci`, MySQL 8.4
`utf8mb4_0900_ai_ci` - and `config/database.php` sets the collation explicitly instead of
inheriting the server default). JSON rule restated with engine evidence (R-07): JSON
columns are LONGTEXT + CHECK (json_valid(...)); no engine JSON functions in SQL
(MariaDB JSON is a LONGTEXT alias; MySQL JSON is native binary; PostgreSQL 16 has no
`JSON_TABLE`); JSON shredding happens in PHP. The schema-name registry lint (AM-07) fails
any migration missing the pin.

## 11. Batch-2 backend task register (order before the first migration, mirrors audit fix-order)

| # | Task | Amendment | Gate |
| --- | --- | --- | --- |
| BT-01 | Freeze canonical module list; regenerate §0.8 tree + module manifest lint | AM-04 | CI lint green |
| BT-02 | Apply money standard (DECIMAL storage; transport-only minor units) | AM-05 | Dictionary diff clean |
| BT-03 | Apply hybrid identifier standard to the migration blueprint | AM-06 | Conformance: no auto-increment in API surface |
| BT-04 | Generate schema-name registry + CI lints (tables, route prefix, event names) | AM-07 | Lints green |
| BT-05 | Correct counts (24 domains; 106 decisions) + additive register | AM-08 | Traceability rows added |
| BT-06 | Apply realtime hosting truth to Hosting/Deployment/D-DEPLOY | AM-09 | PRD-RT-004 alignment check |
| BT-07 | Extend trace tool spec to walk both ladders; extend precedence test | AM-10 | CI gate 3 extended |
| BT-08 | Render all build macros; add placeholder-token lint | AM-12 | Zero raw tokens |
| BT-09 | Engine-naming corrections + CI grep gate | AM-13 | Zero "Laravel and MySQL" |
| BT-10 | Write purpose rows for sync_shared_keys/setup_runs; owner confirmation | AM-14 | Register §R-4/R-5 |
| BT-11 | Cron/CLI probe script + hardened worker recipe + SLA re-basing | AM-15 | Probe recorded |
| BT-12 | Context middleware + arch test (singleton discipline) | AM-16 | Arch test green |
| BT-13 | Scramble CI pipeline (export, transformers, cache, enforceSchema) | AM-17 | openapi.yaml committed |
| BT-14 | SearchDriver contract + driver-guarded DDL; Deptrac + arch presets; module HTTP layout; collation/JSON pins; Laravel-13 adoption notes | AM-18/19/20/22/23 | CI matrix green |

## 12. Developer briefing 02 (backend readiness - read before writing migrations)

1. **Write the identifier, not just the column.** Every migration: `id` BIGINT UNSIGNED
   AUTO_INCREMENT PK + `ulid` CHAR(26) ascii_bin unique. The API never shows `id`.
2. **Money is DECIMAL(18,4).** If you need minor units for an envelope, derive them at the
   edge; never store a `*_minor` authority column.
3. **Pin the collation.** `charset=utf8mb4, collation=utf8mb4_unicode_ci` in every
   migration and in `config/database.php`. The three CI engines have different server
   defaults; un-pinned DDL silently diverges or hard-fails.
4. **A module is a folder plus a boundary.** Controllers, Requests, Resources and
   routes.php live inside `app/Modules/{Module}`; cross-module access only via published
   interfaces; Deptrac and Pest arch tests fail the build, not the review.
5. **Context is request-scoped.** Tenant/branch/epoch/locale resolve in middleware and ride
   Laravel Context; a singleton that captures them works on php-fpm and leaks on Octane -
   the arch test stops it at the PR.
6. **Writing a workflow step is writing its undo** (batch-1 briefing, still law): saga
   compensation in the same PR, failure criteria in the story, kill-test in CI.
7. **The contract is generated, committed and gated.** Scramble exports `openapi.yaml` in
   CI; PATCH-first via `preferPatchMethod`; webhook payloads get one DocumentTransformer
   per family; the conformance suite consumes the exported artifact, not a live render.
8. **Search goes through the driver.** No raw FULLTEXT SQL outside `MariaDbFulltextSearch`;
   the PostgreSQL CI leg speaks tsvector; Meilisearch is the VPS upgrade.
9. **Assume nothing about the host.** Probe cron interval and CLI flags at deploy; the
   queue worker uses `--stop-when-empty --max-time=50` under `withoutOverlapping`; SLAs
   quote measured intervals.
10. **One name, one place.** Tables, events and routes resolve through the schema-name
    registry; if you write `finance.journal.imbalance` before it exists in the
    Event-Catalog, CI fails you - add the event first.

## 13. Batch-2 non-destruction note

All original wording replaced or superseded by this batch is preserved verbatim in
`/99-SOURCE-ARCHIVE/` (prior package ZIP) and in `build/backup-pre-v4.2.0/` (pre-patch
copies of every touched file, 2026-12-12). Evidence, verdicts and losing variants:
`Audit-Verification-Register.md` (DOC-GOV-011). Official-source grounding: DOC-GOV-012.


## 14. Batch 3 - operational integrity and evolution safety (AM-24..AM-37, 2026-12-12)

Third audit (core-engine, concurrency, scalability, evolution). Verification verdicts and
evidence for every claim: `A3-1..A3-16` in `Audit-Verification-Register.md`. External
grounding: briefs R-13..R-21 in `Tech-Stack-Research-Briefs.md`.

### 14.1 AM-24 - Local store capacity and eviction law (ADOPT-11, D-111)

**Verified problem.** Frontend PRD 0.14.9 caps IndexedDB at 50 MB with LRU eviction while
NFR-CAP-01/02 size tenants at 50,000 products and 100,000 customers - full records for the
maxima cannot fit, and LRU could evict POS-critical tuples (slow-moving SKUs, credit
limits) during a 7-day outage. Cross-check finding the audit missed: per the MDN Storage
API, eviction is **whole-origin** - under storage pressure the user agent clears the
entire origin bucket (outbox included) in best-effort mode, without warning.

**Amended standard.** Two-tier local store (non-evictable slim POS index + LRU detail
tier); `navigator.storage.persist()` after first sync; `estimate()` at boot; QuotaExceededError
forces an outbox flush. The 50 MB web budget stands; wrappers budget SQLite separately.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-OFF-014 | Two-tier store; eviction never removes POS-critical tuples while offline mode is enabled | Forced-eviction simulation still completes cash + within-limit credit sale |
| PRD-OFF-015 | `persist()` after first sync; `persisted()` surfaced; `estimate()` at boot; `QuotaExceededError` -> outbox flush | Reduced-quota test flushes the outbox before any eviction |
| PRD-OFF-016 | Slim-index sizing per branch scope fits the per-surface budget at the NFR-CAP maxima | Sizing table documented (~250 B/product, ~200 B/customer) |

**Grounding.** MDN Storage API (quotas, whole-origin eviction, `persist()`/`estimate()`) -
R-15. Requirement rows and the law text live in `Offline-Sync.md` section 5; the Frontend
PRD 0.14.9 carries the capacity-law paragraph.

### 14.2 AM-25 - Idempotency schema v2 and the in-flight contract (ADOPT-11, D-111)

**Verified problem.** D-ERD-SYNC defines `idempotency_keys (key PK; device_id FK; stored_response; created_at)`:
no `business_id` (tenant-unscoped table), no `request_hash` (mismatch detection would
diff raw JSON), no `status` (no in-flight representation), and `device_id NOT NULL`
excludes `api_clients` and web sessions - contradicting Backend PRD 4.7/6.8 and the
Threat-Model replay control. D-WF-REQUEST gates on "Idempotency key seen?" before
`Begin transaction`: two retries 10 ms apart both see "no" and the loser crashes on the
unique key - a 500 instead of a replay.

**Amended standard.** Schema v2: `id (BIGINT PK)`, `ulid CHAR(26) UK` (AM-06 hybrid),
`business_id FK`, `idempotency_key`, `request_hash CHAR(64)`, `status (in_progress |
completed)`, `issuer_type (device | api_client | session)`, `issuer_id (nullable)`,
`stored_response JSON`, `created_at`, `expires_at`, `UNIQUE (business_id, idempotency_key)`.
Contract: the writer INSERTs the `in_progress` row atomically first; on duplicate key -
`completed` replays the stored response; `in_progress` answers `409 idempotency.in_progress`
+ `Retry-After`; a `request_hash` mismatch answers `409 idempotency.key_reused_with_different_payload`
(code already defined in Backend PRD 4.4).

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-IDM-001 | Idempotency keys are tenant-scoped and issuer-agnostic; every creating/money-moving op inserts the claim row before the business transaction | Two concurrent same-key replays produce exactly one posting + one replay, zero 500s |
| PRD-IDM-002 | Same key + different payload = 409 mismatch + incident record (Backend PRD 6.8), decided by `request_hash`, never by JSON diffing | Mismatch test surfaces the named code |
| PRD-IDM-003 | In-flight duplicates wait on `409 idempotency.in_progress` + `Retry-After`; RFC 8470 `425` is NOT used (it is reserved for TLS 1.3 early-data replay) | Parallel replay test observes Retry-After, then the replayed response |

**Grounding.** RFC 9110 (409/412 semantics), RFC 8470 (425 reserved) - R-14. Audit
correction recorded in the register (A3-5). Canonical rows: Data-Dictionary + ERD-Blueprint
(amended in place, originals preserved).

### 14.3 AM-26 - Canonical lock ordering and deadlock discipline (ADOPT-11, D-111)

**Verified problem.** ADOPT-04 / PRD-LOCK-001..003 mandate `SELECT ... FOR UPDATE` on
reconciliation paths but nowhere define an acquisition order. A 10-line POS invoice and a
webhook worker touching the same SKUs in opposite order deadlock (SQLSTATE 40001) -
precisely what the MySQL 8.4 manual's guidance prevents: "When modifying multiple tables
within a transaction, or different sets of rows in the same table, do those operations in
a consistent order each time. Then transactions form well-defined queues and do not
deadlock."

**Amended standard.** One `StockLockService` owns every stock-row locking path; it
deduplicates and sorts `(business_id, product_id, location_id)` pairs before any
`lockForUpdate()` (Laravel pessimistic locking, inside a transaction); locking reads hit
an index; reconciliation workers run `READ COMMITTED` on locking-read paths, keep
transactions short, and retry deadlocks (error 1213) with bounded backoff.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-LOCK-004 | Single lock service; deterministic sorted ordering; indexed scans | Reverse-order race test: zero deadlocks over 200 iterations |
| PRD-LOCK-005 | READ COMMITTED on locking paths; bounded deadlock retry; counters logged/alerted | Injected deadlock retried, committed exactly once |

**Grounding.** MySQL 8.4 Reference Manual 17.7.5.3 (quotes above); Laravel Query Builder
"pessimistic locking" (`lockForUpdate()`/`sharedLock()`) - R-13, R-19. Law text:
`Offline-Sync.md` section 6.

### 14.4 AM-27 - Audit chain sealing moved off the OLTP path (ADOPT-11, D-111)

**Verified problem.** Backend PRD 11.5 mandates the audit log be hash-chained per tenant
per day but does not state where the chain is computed. Computed inline, every write must
read the previous row's hash before committing - a single-row serialization point across
all 25 concurrent terminals plus jobs.

**Amended standard.** Audit rows append concurrently with a per-tenant-day monotonic
`seq`; a scheduled sealing job computes and seals the daily chain (Merkle-style, RFC 9162
lineage) and a verification job re-walks it. Inline chain computation is an
implementation defect. Tamper evidence is unchanged: the sealed chain still proves
per-day integrity.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-AUD-001 | Audit inserts take no chain lock; sealing is a scheduled job per tenant-day | 25-terminal concurrency test: audit insert latency unchanged vs unchained baseline |
| PRD-AUD-002 | Sealed chain verifies per tenant-day; a gap or hash break names the first bad `seq` | Tamper test (mutate a row) detected at the exact row |

**Grounding.** RFC 9162 (Merkle tree hash lineage for append-only logs) - R-21. Law text:
Backend PRD 11.5 (Sealing law paragraph added).

### 14.5 AM-28 - Tenant-scope columns on every business table (ADOPT-11, D-111)

**Verified problem.** Master PRD 11.4 and Backend PRD 2.4 state every business table
carries `business_id`, but the canonical dictionary defines 17 core/sync tables without it
(`locations`, `barcodes`, `price_lists`, `stock_levels`, `stock_movements`, `devices`,
`sessions`, `sales_invoices`, `sales_invoice_lines`, `payments`, `journals`,
`journal_lines`, `purchase_orders`, `goods_receipts`, `sync_tombstones`,
`quarantine_disputes`, `webhook_deliveries`). A global TenantScope either fails or falls
back to expensive joins; `devices` without tenancy makes revocation unscoped.

**Amended standard.** Every business table carries `business_id (bigint FK)` as the
leading scoping column; table-level unique keys become composite with `business_id`
leading (e.g. `locations.code` UK -> `(business_id, code)`); hot composite indexes lead
with `business_id`; the repository base-class scope applies uniformly and a scope-less
query fails the tenant-scope test. Dictionary rows amended in place (originals preserved
in the archive; the migration set carries the change).

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-TEN-001 | Every business table carries `business_id`; the dictionary completeness lint fails any new table without it | Schema lint passes over all tables |
| PRD-TEN-002 | Hot composite indexes lead with `business_id`; unique keys include it | `EXPLAIN` on the top-20 queries shows index use with the tenant predicate |
| PRD-TEN-003 | `devices` and `sessions` are tenant-scoped for revocation | Revoking a business's device touches only that tenant's rows |

### 14.6 AM-29 - Time-bounded lifecycle for high-volume tables (ADOPT-11, D-111)

**Verified problem.** NFR-CAP-06 budgets 5,000 tracking positions per subject per day with
90-day raw retention (~1.8M rows/subject/year), alongside `stock_movements`,
`sync_change_feed`, `audit_log`, `webhook_deliveries`. Retention purges by mass `DELETE`
cause bloat and long lock stalls - worst on shared hosting.

**Amended standard.** Time-bounded tables rotate: monthly partitioning with `DROP
PARTITION` where ALTER privileges exist, or archive-and-truncate rotation (shared-hosting
default - no ALTER privilege assumed). If partitioned, the partitioning column joins every
unique key including the PK (MySQL 8.4 26.6.1, ERROR 1503) - composed with the AM-06
hybrid PK as `(id, created_at)`; dedup unique keys move to the application/outbox layer
when they cannot include the partition column.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-PRT-001 | Each high-volume table declares its lifecycle (partitioned / archive-and-truncate) and retention; purge never runs a mass DELETE on the hot table | Retention job runtime bounded; table size stable over 90 days |
| PRD-PRT-002 | Partitioned tables include the partition column in PK/unique keys; host ALTER capability is probed (X-08 family) before choosing the strategy | Capability probe result recorded; strategy matches probe |

**Grounding.** MySQL 8.4 Reference Manual 26.6.1 - R-16.

### 14.7 AM-30 - Sync retention floor and numbering on replay (ADOPT-11, D-111)

**Verified problem.** Backend PRD 8.3 re-bootstraps any device whose cursor is older than
the retention window, while SCR-SET-OFFLINE allows a 30-day offline grace and no floor
ties the two - a 14-day feed purges devices still inside their grace, forcing full
re-bootstraps on 3G/4G. Separately, the offline path never states that final document
numbers are assigned at replay commit (the audit's "collision" concern is overstated:
assignment under the sequence row's transactional lock serializes issuance - but the rule
must be written).

**Amended standard.** Retention floor: feed + tombstone retention >= maximum configured
offline grace + 7 days, invariant-class (D-57 discipline). Numbering: final numbers are
assigned by the server at replay commit, in commit order, under the sequence row's
transactional lock (2.5's "transactional and lock-safe" made explicit); device TMP numbers
(PRD-OFF-013) never enter fiscal fields; gapless series remain a per-series setting with
its stated concurrency cost.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-SYN-001 | Retention >= max offline grace + 7 days; setting below the floor is refused | Grace 30d / retention 14d refused, conflict named |
| PRD-SYN-002 | Final numbers assigned at replay commit order; TMP never fiscal; gapless per setting | Overlapping replays get strictly increasing numbers; grep test for TMP in fiscal fields stays green |

Law text: `Offline-Sync.md` section 7.

### 14.8 AM-31 - Canonical HTTP status taxonomy (ADOPT-11, D-111)

**Verified problem.** Four documents disagree: Backend PRD 4.4 maps 409 ->
`concurrency.stale_version` and 423 -> `record.locked`; Master-API-Specification maps 412
-> `version.stale` (If-Match) and 423 -> `sync.conflict.quarantined`; Threat-Model uses
the latter two; Frontend PRD 0.14.6's flowchart handles only 409. The audit additionally
proposed 425 for in-flight idempotency - a misreading of RFC 8470, which reserves 425 for
TLS 1.3 early-data replay.

**Amended standard (canonical, enforced by contract tests).**

| Status | Machine codes | Semantics |
| --- | --- | --- |
| 409 | `conflict.*`, `concurrency.stale_version`, `idempotency.in_progress` (+ Retry-After), `idempotency.key_reused_with_different_payload` | State conflicts: stock race, stale write **without** If-Match, in-flight duplicate, payload mismatch |
| 412 | `version.stale` | A client-supplied `If-Match` precondition failed (RFC 9110 15.5.13) - same client behaviour as the 409 path, different entry |
| 423 | `sync.conflict.quarantined` (sync paths) / `record.period_closed` (period/approval lock) | Critical-entity conflict parked for human resolution (ADOPT-02); distinct code for record/period locks (Backend PRD 4.4) |
| 425 | - | NOT used: reserved for TLS 1.3 early-data replay (RFC 8470) |

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-API-004 | The canonical table is the single source; Scramble-enforced contract tests assert each code on its path | Contract test suite asserts 409/412/423 per case |
| PRD-API-005 | The client flowchart handles 409 (incl. `in_progress` + Retry-After), 412 (refetch + retry once), 423 (conflict queue) | Frontend PRD 0.14.6 updated; unit tests simulate each code |

**Grounding.** RFC 9110 (If-Match 13.1.1; 409 15.5.10; 412 15.5.13), RFC 4918 (423),
RFC 8470 (425 reserved) - R-14.

### 14.9 AM-32 - ISL-004 backpressure mechanism (ADOPT-11, D-111)

**Verified problem.** PRD-ISL-004 mandates "P0 drains before P3 intake resumes per
backpressure cap" with no mechanism. On the shared-hosting database queue (drained by
cron, AM-15), re-queueing P3 webhook jobs in a tight loop while a device replay stalls
burns their attempt counters into the dead letter - losing valid marketplace orders - or
times out the cron worker.

**Amended standard.** Deferred intake rows stay in `channel_intake_queue` with
`status = 'deferred'`; they are re-dispatched by the P0 replay-completion event or a
five-minute sweep. Attempt counters do not advance while deferred; dead-lettering is
only for genuine apply failures.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-ISL-009 | Backpressure parks P3 rows as `deferred` in the intake table; no re-enqueue loop; attempts frozen while deferred | Storm test with a stalled replay: no dead-lettered valid orders |
| PRD-ISL-010 | Dispatch triggers: replay-completion event or 5-minute sweep; both idempotent | Double-dispatch test applies each event exactly once |

### 14.10 AM-33 - Offline credit exposure control (ADOPT-11, D-111)

**Verified problem.** Offline credit sales are checked against the device-cached balance
(Frontend PRD customer cache; PRD-CUS-001 shows limit/available). Multiple field reps and
counters operating offline can each approve the remaining limit; the sum breaches the cap
until sync, with no server-side rule.

**Amended standard.** The server recomputes total exposure at replay; a breach parks a
credit-hold quarantine with an admin decision card (approve via approval flow / downgrade
to cash / reject) - never silent acceptance, never auto-cancel. Owners may allocate
per-device offline credit envelopes (sub-limits) enforced device-side, as a policy
setting with provenance in the Configuration Trace Tool.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-CRD-001 | Replay-side exposure re-check; breach -> credit-hold quarantine + decision card; audited | Two-device breach parks exactly one hold; ledger balanced |
| PRD-CRD-002 | Optional per-device envelopes, device-enforced, trace-tool provenance | Envelope respected; exceeding requires online re-check or fails offline |

Law text: `Offline-Sync.md` section 8.

### 14.11 AM-34 - DTO boundary across published interfaces (ADOPT-12, D-112)

**Verified problem.** The suite already mandates "Eloquent behind repositories" (Backend
PRD 0.7/2.1) and typed immutable DTOs (0.8 `Data/`), so the audit's "false abstraction"
is overstated - but the return-type boundary is unstated: repositories may return Eloquent
models across published interfaces, coupling consumers to the ORM.

**Amended standard.** Published interfaces exchange DTOs only; repository return types are
DTOs or scalar/VO types, never Eloquent models or collections; the architecture test bans
Eloquent types in cross-module signatures. The escape hatch stays explicit: an
engine-specific repository may use Eloquent internally (documented, per 0.7). Memory
overhead of DTO hydration is bounded by streaming large reads; no premature optimization.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-DTO-001 | Published interfaces declare DTO returns; no Eloquent types cross module boundaries | Deptrac/arch test green; one violation = build failure |
| PRD-DTO-002 | Swapping the DB driver config does not break domain-logic unit tests (repositories mocked on interfaces) | Test suite runs green on all three CI engines |

### 14.12 AM-35 - Expand-and-contract migration law (ADOPT-12, D-112)

**Verified problem.** CI-CD names a rollback window as the deployment safety net; no
document constrains destructive schema changes. A destructive `down()` after new data was
written loses it (Laravel's documented `down()` contract: "the down method should reverse
the operations performed by the up method").

**Amended standard.** Destructive schema changes follow expand -> backfill -> contract
across releases: ship the replacement structure first (MariaDB instant `ADD COLUMN` makes
the expand step O(1) on MariaDB 10.11), backfill asynchronously, switch reads, contract
the old structure only in a later verified release. `down()` migrations never discard
captured data - destructive steps are forward-only by policy, and the rollback window
protects code, not data. Production migrations run after a `migrate --pretend` review.
The audit's universal dual-write requirement is rejected as overkill: it creates two
sources of truth; backfill + read-switch achieves the same zero-downtime goal.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-MIG-001 | No destructive ALTER in the release that introduces its replacement; contract steps land in a later release with a zero-dependent-read check | CI migration-lint fails destructive-in-same-release patterns |
| PRD-MIG-002 | `down()` must not discard captured data; destructive steps forward-only | Migration review checklist; archive-preserve test |
| PRD-MIG-003 | Production migrations gated on `--pretend` review output attached to the release | Release checklist item; DevOps runbook updated |

**Grounding.** Laravel migrations docs (up/down, rollback, `--pretend`, destructive-command
prompt, `schema:dump`); MariaDB instant ADD COLUMN - R-17, R-18.

### 14.13 AM-36 - AI-assisted conflict triage and causality metadata (ADOPT-13, D-113) - PROPOSED, ratification required

**Verified problem.** ADOPT-02 parks every critical-entity conflict in
`quarantine_disputes` for human resolution. At replay-storm scale (thousands of rows per
device), a manual-only inbox is a throughput bottleneck. The audit proposes an AI
pre-processor resolving ~90-95% automatically plus vector clocks - but **auto-commit of
financial/stock resolutions would contradict ADOPT-02's ratified "never auto-resolve"
posture**, so the suggestion is adopted in amended form only.

**Amended standard.** An advisory AI triage layer (behind the AI provider port): clusters
conflicts into families, groups replays/near-duplicates by similarity, drafts a proposed
resolution with its evidence, and orders the inbox by risk - the human still commits
every critical-class resolution with one click. Auto-resolution is permitted ONLY for (a)
exact-replay duplicates (idempotent by definition, not conflicts) and (b) owner-whitelisted
non-financial metadata policies - both fully audited. Node claims carry vector-clock
metadata (`{device_id: counter}` map, Dynamo-style) so the dispute UI can display true
causality (A after B) instead of wall-clock guesses.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-TRI-001 | Triage is advisory; critical-class commits remain human (ADOPT-02 unchanged) | Triage output never mutates state without a human decision |
| PRD-TRI-002 | Auto-resolve whitelist: exact replays + owner-whitelisted non-financial metadata; every auto-action audited with its policy id | Whitelist off by default; audit rows carry policy + confidence |
| PRD-TRI-003 | Node claims carry vector-clock metadata; the dispute UI shows causality | Seeded causality test renders A-after-B correctly |

**Grounding.** Vector clocks: DeCandia et al., "Dynamo: Amazon's Highly Available
Key-value Store", SOSP 2007 (standard literature reference; R-20). This amendment amends
the ADOPT-02 posture in the narrow, whitelisted sense above and therefore requires Owner
ratification before implementation.

### 14.14 AM-37 - Developer sandbox and dry-run capability (ADOPT-12, D-112)

**Verified problem.** The platform has a plugin sandbox (Plugin SDK: no direct DB, seeded
harness) but no pathway for technical adaptors to test custom schema changes or scripts
against production-like data - CI-CD and DevOps offer no dry-run or clone capability. The
audit's "spins up within 30 seconds" is not honestly achievable on a shared host (no
Docker); the capability is specified honestly for the hosting ladder.

**Amended standard.** Two capabilities behind the Platform module, phased: (1) P1-P2 -
dry-run mode: `migrate --pretend`-class reports plus a schema-diff safety report (lock
scope, table size, estimated runtime, engine-portability flags) rendered for any proposed
migration, no execution; (2) P2-P3 (VPS tier or where the host allows a second database) -
ephemeral schema sandbox: a clone of the production schema + anonymized seed on the same
MariaDB instance (dump/restore, TTL, one at a time per user), with the safety report
generated before merge. Destructive testing never touches production data.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-SBX-001 | Dry-run report available for any proposed migration/script; lists lock scope, row estimates, portability flags | Report generated on a sample destructive migration without executing it |
| PRD-SBX-002 | Ephemeral sandbox (when hosting allows): schema clone + anonymized seed, TTL, per-user limit, safety report before merge | Sandbox create/destroy cycle leaves production untouched; report attached |

### 14.15 Batch-3 task register (order before/with the first migrations)

| # | Task | Amendments | When |
| --- | --- | --- | --- |
| T3-1 | Freeze idempotency schema v2 in the initial migration set (`UNIQUE (business_id, idempotency_key)`, request_hash, status, issuer) | AM-25 | P0 migrations |
| T3-2 | Carry `business_id` on every business table; composite UKs; leading index columns | AM-28 | P0 migrations |
| T3-3 | Implement StockLockService (canonical ordering) + deadlock retry wrapper | AM-26 | P0 posting code |
| T3-4 | Audit `seq` column + sealing/verification scheduled jobs | AM-27 | P0 audit code |
| T3-5 | Local-store two-tier implementation + persist()/estimate() wiring | AM-24 | P0 client capture |
| T3-6 | Status-taxonomy contract tests (409/412/423) + client flowchart handlers | AM-31 | P0 contract |
| T3-7 | Retention floor setting + replay-commit numbering rule | AM-30 | P1 |
| T3-8 | Intake deferred-status mechanics + sweep | AM-32 | P1 (with ISL) |
| T3-9 | Credit-exposure replay check + envelopes | AM-33 | P1 |
| T3-10 | High-volume lifecycle strategy per table (probe-gated) | AM-29 | P1-P2 |
| T3-11 | DTO return-type arch test + Deptrac signature rule | AM-34 | P2 |
| T3-12 | Expand-contract migration lint + --pretend release gate | AM-35 | P2 |
| T3-13 | AI triage + vector-clock claim metadata (post-ratification) | AM-36 | P2-P3, gated |
| T3-14 | Dry-run report; sandbox capability per hosting tier | AM-37 | P2-P3 |

### 14.16 Batch-3 non-destruction note

Nothing from the third audit or from the governed documents was deleted. Originals of
every mechanically amended row/section are preserved in `build/backup-pre-v4.3.0/` and in
the archive; audit suggestions that were corrected rather than adopted (425 misuse,
universal dual-write, blanket AI auto-resolution, 30-second sandbox) are recorded with
their reasons in the register (A3-5, A3-14, A3-15, A3-16). `[ARCH-MOD]` (the third
audit's proposed tag) is an alias of this suite's `[ARCH-UPDATE]` tag - section 6.


## 15. Batch 4 - Pre-P0 integrity checklist (AM-38..AM-45, 2026-12-12)

Fourth audit (hard-to-reverse design flaws to fix before migrations, field devices, or
multi-tenant data exist). Verification verdicts: `A4-1..A4-8` in
`Audit-Verification-Register.md`; external grounding: R-22..R-24 in
`Tech-Stack-Research-Briefs.md`.

### 15.1 AM-38 - Tenant-scoped unique keys (ADOPT-14, D-114)

**Verified problem.** Every business-owned unique key in the canonical dictionary is
standalone: `branches.code`, `locations.code`, `roles.role_code`, `products.sku`,
`barcodes.barcode`, `customers.phone`, `suppliers.phone`, `devices.device_code`, and
`doc_no`/`je_no` on eight document tables. At the NFR-CAP-05 ceiling (100 tenants) Tenant B
cannot register Tenant A's manufacturer barcode or create a cashier role. **New finding:**
`customer_demands`, `purchase_requisitions`, `gate_entries`, `supplier_invoices` carry no
`business_id` at all - four tables the batch-3 tenancy pass had not listed (now patched).
**Audit correction:** "changing UNIQUE indexes later requires table rebuilds and downtime"
is wrong for secondary/unique indexes - MySQL 8.4 17.12.1: INPLACE, concurrent DML, no
rebuild (only ADD PRIMARY KEY rebuilds). The day-1 requirement stands on correctness.

**Amended standard.** The UK registry (Data-Dictionary section 5) replaces every standalone
UK with `(business_id, ...)`; document tables stay `(business_id, doc_no)` with the
numbering prefix carrying a fiscal-year token wherever a series resets per fiscal year
(2.5); the CI migration lint rejects `->unique()` on a tenant-owned table whose leading
column is not `business_id`.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-TEN-004 | The UK registry is the single source; every tenant-owned UK is composite with business_id leading | Schema lint passes; cross-tenant duplicate barcode inserts succeed per tenant |
| PRD-TEN-005 | Fiscal documents: (business_id, doc_no) unique; FY-distinct numbering guaranteed by the series prefix | Two FY series under one business never collide |
| PRD-TEN-006 | The four newly scoped tables carry business_id + scoped UKs; dictionary completeness lint extended | Tenant-scope tests cover all 21 business tables |

### 15.2 AM-39 - Device sync credential vs operator shift session (ADOPT-15, D-115)

**Verified problem.** The audit claimed sync rides the operator's HttpOnly cookie and dies
at token expiry - **overstated**: PRD-AUTH-001 mandates device-bound tokens, PRD-AUTH-008
mandates enrolled device keypairs with revocation, and Backend PRD 5.1 already defines a
device-token path. The genuine gaps: no rule tying device-credential expiry to the offline
grace (a token expiring inside a 7-day outage would stall replay with 401s), no offline
operator-verifier store for the <= 3 s switch (PRD-AUTH-007) and PIN unlock (PRD-AUTH-002),
and no explicit operator attribution on outbox rows.

**Amended standard.** The device credential is a long-lived revocable token/keypair whose
expiry is >= `max_offline_days` (default 7) or unset - matching Sanctum's personal-access
token model (no default expiry, revocable, SHA-256 hashed at rest, per-token expiration
override); `/api/v1/sync/operations` authenticates the device credential + `X-Writer-Epoch`;
`device_operator_verifiers` (Argon2id/PBKDF2 via PHP `password_hash`, expires_at, UNIQUE
(business_id, device_id, user_id)) powers offline switches; PWA keeps secrets in WebCrypto
non-extractable keys, wrappers in Keychain/Keystore; every outbox row carries
`operator_user_id`.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-AUTH-010 | Device credential expiry >= max_offline_days or unset; revocation still blocks sync (403) | 7-day offline replay with zero 401s; revoked device blocked, queue retained (PRD-AUTH-008 acceptance) |
| PRD-AUTH-011 | Offline PIN verifiers per (business, device, user), hashed, expiring | Switch <= 3 s offline; expired verifier forces re-enrollment |
| PRD-AUTH-012 | Outbox rows carry operator_user_id (+ shift ref); server attribution uses the row's operator | Mid-day switch attributes each replayed sale correctly |

### 15.3 AM-40 - Dependency-aware replay made operational (ADOPT-15, D-116)

**Verified problem.** The audit's poison-pill claim ("strict per-device FIFO blocks #4..#50
behind a 423 on #3") contradicts Backend PRD 8.2, which already gives every outbox record "a
dependency set" and mandates "replay order respects dependencies (a sale before its
payment)" with failures "surfaced, never dropped". What 8.2 does NOT state: (a) that a
parked op pauses only its transitive dependents while unrelated ops continue, (b) the
client-ULID -> server-ID resolution protocol inside a replay batch, (c) where parked ops
live server-side.

**Amended standard.** Parked ops (423 quarantine / 422 credit hold) land in
`sync_outbox_quarantine` with `aggregate_key`, `depends_on_ulid`, `status` - mirroring the
ISL-005 decision-card UX; only operations whose dependency sets chain to the parked op wait;
unrelated sales continue immediately; offline-creatable entities resolve client ULIDs ->
server IDs inside the batch (the AM-06 `ulid` column is the join key; the
`UNIQUE (business_id, client_ulid)` is declared on offline-creatable tables).

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-SYN-003 | Parked op pauses only transitive dependents; unrelated ops continue; parked ops recorded | 50-op storm: #4..#50 complete while #3's chain holds |
| PRD-SYN-004 | Client-ULID resolution in-batch for offline-creatable entities and their children | customer -> credit sale -> partial payment replays in one batch, FKs correct |
| PRD-SYN-005 | Dependency edges declared per record type; dangling/cycle edges surface exactly | Undeclared-edge test names the missing edge |

### 15.4 AM-41 - Authoritative costing at commit (ADOPT-16, D-117)

**Verified problem.** Backend PRD 3.4 is honest but incomplete: WAC per warehouse with cost
layers, landed cost "writes into the layer", valuation-vs-ledger difference "raises an
incident". Unstated: what happens when (a) an offline sale replays after later GRNs moved
the average - the device's cached average is stale; (b) landed costs arrive after the layer
was consumed into an immutable COGS journal. Either path silently diverges the Inventory
Valuation report from the Inventory Ledger account.

**Amended standard.** The server computes authoritative COGS at replay commit from the
current WAC; the device's provisional cost is retained (`provisional_unit_cost` ->
`settled_unit_cost`) and any delta posts as a COGS variance journal - posted invoices and
past journals are never mutated. Landed-cost allocation to a consumed layer splits: on-hand
portion adjusts inventory asset, consumed portion posts to a COGS landed-cost variance
journal (PRD-PUR-003 distribution preserved). The 3.4 incident rule stays as the backstop.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-COG-001 | Server-authoritative COGS at commit; provisional -> settled retained | Monday sale replayed Wednesday posts Tuesday's average with variance line |
| PRD-COG-002 | Variance journals balance; immutability preserved | No mutation of posted documents; journals balance |
| PRD-COG-003 | Landed-cost split on-hand vs consumed | Friday freight reconciles ledger to valuation exactly |

### 15.5 AM-42 - Line-level rounding allocation (ADOPT-16, D-117)

**Verified problem.** XC-11 (verified, Master PRD line 810) mandates rounding once at
document level with a visible line; PRD-SAL-002 requires partial returns with exact COGS
reversal and fiscal credit notes; PRD-FBR-006 requires per-line tax fields. Nothing
distributes the document-level rounding/discount to lines, so a 1-of-3 return cannot
reconcile to the original total - permanent penny variances in FBR submissions and customer
ledgers.

**Amended standard.** At posting, document-level discounts and the single rounding
adjustment are distributed across `sales_invoice_lines` via largest-remainder (Hamilton)
allocation in deterministic line order, so SUM(net_refundable_total) == grand_total exactly;
returns and credit notes refund from `net_refundable_total` x qty. Columns registered:
`allocated_discount`, `allocated_rounding`, `net_refundable_total`.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-RND-001 | Deterministic largest-remainder allocation at posting; sums exact | Property test: every split/combination of line returns sums to the invoice total |
| PRD-RND-002 | Returns/credit notes refund proportionally from net_refundable_total; FBR fields per line reconcile | Credit-note totals match original submission to the decimal |

### 15.6 AM-43 - Restore scope separation (ADOPT-14, D-114)

**Verified problem.** SCR-BACKUP (roles: Owner) promises "restore with preview"; PRD-ADM-005
gates restore with step-up auth; Backend PRD 12.4 restores "nightly full dump plus
binary-log shipping". On the shared schema (business_id row scoping), a full-dump/PITR
restore restores every tenant - at the 100-tenant ceiling one tenant's restore overwrites
the rest; conversely, row-level restore across 179 FK tables needs stable tenant-scoped
keys. Nuance: NFR-CAP-05 starts at 1 tenant (the owner's business), where "Owner" is
effectively the platform operator - but the architecture must be correct at 100.

**Amended standard.** Full-dump/PITR restore = Platform-Operator disaster recovery only,
never exposed to tenant roles. Tenant backup/restore = logical export keyed by
`(business_id, ulid)` (AM-06 hybrid keys make rows stable across BIGINT PK churn) with a
previewed, step-up-gated re-import/rollback. SCR-BACKUP purpose line and Backend PRD 12.4
carry the restore-scope law.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-BKP-001 | PITR/platform restore is operator-only (permission distinct from tenant roles) | Tenant-role token cannot reach the PITR route; audit records attempts |
| PRD-BKP-002 | Tenant logical export + previewed rollback; ULID-keyed; FK-safe re-import | Single-tenant restore touches only that business's rows; preview matches outcome |

### 15.7 AM-44 - Outbox envelope versioning (ADOPT-15, D-116)

**Verified problem.** Frontend PRD 8.4 already blocks "only the operations the new contract
removed" (verified) and 0.14.9 says a schema bump "migrates or discards, never corrupts" -
but *discard* violates the outbox promise (PRD-OFF-003) for unsynced work, and the 8.2
envelope has no explicit `contract_version` / `client_schema_version` pair, with no N-1
upcaster duty on the server.

**Amended standard.** Every outbox item carries `contract_version` + `client_schema_version`
from day one (mirrored on the idempotency row - AM-25 schema extended); the server ships N-1
payload upcasters so a backend deploy never 400-rejects queued v1 work; local schema bumps
migrate or upcast, never discard unsynced records; app updates that alter local storage gate
on outbox flush (the 8.4 security-update rule, extended to schema-breaking updates).

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-OFF-017 | Envelope version fields + N-1 upcasters | v1-recorded sale replays cleanly after a v2 deploy |
| PRD-OFF-018 | Local bumps migrate/upcast, never discard; flush gate on storage-changing updates | 30 queued sales survive a destructive local migration |

### 15.8 AM-45 - stock_levels integrity: guards, lots, reconciliation (ADOPT-14, D-114)

**Verified problem.** `stock_levels` is a mutable aggregate over the immutable movements
ledger (PRD-INV-001) and carries free-text `lot_no` while 3.4 promises "cost layers for
traceable items". **Audit correction:** there is no separate `lots` table in the dictionary
(the audit assumed one); the lot identity is genuinely missing. PRD-INV-003's 7-day
reservation expiry relies on the generic nightly scheduler (verified). No stock-specific
levels-vs-ledger reconciliation exists (3.4's valuation-vs-ledger incident is the finance
side). AM-26 already owns lock ordering.

**Amended standard.** `stock_levels` mutations happen only via guarded atomic updates
(`UPDATE ... SET qty_on_hand = qty_on_hand - ? WHERE ... AND (qty_on_hand - qty_reserved) >= ?`)
inside the same transaction as the `stock_movements` insert; lot identity is normalized
(`lot_id` FK + registered `lots` table, UNIQUE (business_id, product_id, lot_no)); a nightly
reconciliation compares `qty_on_hand` against SUM(movements.delta) per
(business_id, product_id, location_id[, lot]) and alerts on any non-zero drift.

| # | Requirement (summary) | Acceptance (summary) |
| --- | --- | --- |
| PRD-STK-001 | Guarded atomic updates only; no read-modify-write of stock_levels | Concurrent oversell race test: guard rejects; levels never negative |
| PRD-STK-002 | lot_id FK normalization; lots table registered | Traceable items carry lot layers; free-text lot_no retired |
| PRD-STK-003 | Nightly levels-vs-ledger reconciliation with drift alert | Injected drift detected within one nightly cycle |

### 15.9 Batch-4 task register (P0 migrations and protocol work)

| # | Task | Amendments | When |
| --- | --- | --- | --- |
| T4-01 | Apply the UK registry in the initial migration set + `->unique()` lint | AM-38 | P0 migrations |
| T4-02 | Device credential columns + verifier table + sync-endpoint auth | AM-39 | P0 auth/sync |
| T4-03 | Outbox envelope (dependency set, client ULIDs, contract/client versions) | AM-40/44 | P0 client+server |
| T4-04 | sync_outbox_quarantine + partial-pause semantics | AM-40 | P0 sync |
| T4-05 | COGS-at-commit + variance journals + landed-cost split | AM-41 | P0 posting |
| T4-06 | Largest-remainder allocation on posting | AM-42 | P0 posting |
| T4-07 | Restore-scope split (permissions + logical export) | AM-43 | P1 |
| T4-08 | stock guard + lots normalization + nightly reconciliation | AM-45 | P0 stock |

### 15.10 Batch-4 non-destruction note

Nothing from the fourth audit or the governed documents was deleted. Amended rows carry
[AM-xx] annotations in place; originals live in `build/backup-pre-v4.4.0/` and the archive;
the audit's corrected assertions (strict FIFO, cookie-based sync auth, table-rebuild claim,
"separate lots table") are recorded with evidence in the register (A4-2, A4-3, A4-1, A4-8).
