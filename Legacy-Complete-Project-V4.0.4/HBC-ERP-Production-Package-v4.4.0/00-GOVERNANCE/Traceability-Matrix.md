# Document Metadata
Document ID: DOC-GOV-006
Title: Traceability Matrix
Category: 00-GOVERNANCE / Traceability
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-GOV-001, DOC-PROD-001, DOC-ARCH-001

---
# Traceability Matrix

## 1. The six-layer chain

Every requirement, decision, screen and API in this platform follows one auditable chain, and
this suite is organized so each layer has exactly one home:

| Layer | What it holds | Authoritative file in this suite |
| --- | --- | --- |
| 1. Source of truth | 184 requirements, 362 features, 195 screens | `02-PRODUCT/Master-PRD.md`, `Feature-Catalog.md`, `Screen-Catalog.md` |
| 2. Governance + decisions | D-01..D-103 + amendment decisions D-104..D-113 (Architecture-Amendments), ADRs, philosophy | `00-GOVERNANCE/Architecture-Principles.md`, `Product-Philosophy.md`, `Architecture-Amendments.md` |
| 3. Registries | events, endpoints, tables, roles | `06-API/*`, `05-DATABASE/*`, `13-SECURITY/RBAC.md` |
| 4. Implementation contracts | SAD, DDD, SDK, mobile/desktop/extension architectures | `04-ARCHITECTURE/*`, `05-DATABASE/Master-DDD.md`, `07..12-*` |
| 5. Delivery | phases P0-P9, acceptance | `01-EXECUTIVE/Vision-and-Roadmap.md` |
| 6. Verification | audits, test gates | `99-SOURCE-ARCHIVE` audits + `14-INFRASTRUCTURE/CI-CD.md` |

## 2. Baseline reconciliation ledger

| Concept | Sources that mentioned it | Frozen value | Merge decision |
| --- | --- | --- | --- |
| Requirements count | manifest (184) / Appendix A rows (182) | 184 registered, 182 rows after SUC-03/04 dedup | `DRIFT-REQ-02` logged; both numbers preserved |
| Table count | manifest (179) / alignment register (214 canonical + 53 raw) | 179 active Stage-4 tables + 35 extension-candidate definitions | raw artifacts preserved in `/99-SOURCE-ARCHIVE`; dedup pending owner sign-off |
| Domain count | ARTIFACT-05A heading (23) / table rows (24) | 24 rows, 179 tables | `DRIFT-DOM-01` logged |
| Backend PRD domain heading | Backend PRD §0.2/§16 (23) vs its own 24-row table | 24 canonical (AM-08) | `DRIFT-COUNT-01` logged + corrected 2026-12-12 |
| Decision count | Backend PRD header (92) vs Documentation-Standards/README (103+3) | 103 + 3 = 106 canonical (AM-08) | `DRIFT-COUNT-02` logged + corrected 2026-12-12 |
| Money representation | Backend PRD §0.9 (_minor) vs §2.1/dictionary (DECIMAL(18,4)) | DECIMAL(18,4) storage; minor units transport-only (AM-05) | `DRIFT-MNY-01` logged |
| Identifier standard | Backend PRD §2.1 rule 5 (CHAR(26) PK) vs ERD blueprints (bigint PK) | hybrid: BIGINT PK + ulid CHAR(26) public (AM-06) | `DRIFT-PK-01` logged |
| Module manifest | Module-Boundaries/D-MODMONO vs Backend PRD §0.8 | source-side 15 canonical; Demand/Delivery/Localisation/Reporting map to Sales/Platform sub-domains (AM-04) | `DRIFT-MOD-01` logged |
| Naming (tables/routes/events) | Backend PRD §0.9/Appendix C vs dictionary/Event-Catalog/Master-API-Spec | canonical registry frozen (AM-07) | `DRIFT-NAME-01..03`, `DRIFT-EVT-01` logged |
| Config ladders | source MPD §7.26 (7 levels) vs PRD-OPP-001 (10 scopes) | two named chains, both canonical; trace walks both (AM-10) | `DRIFT-CFG-01` logged |
| Typography floors | FTR-TYP-01/PRD-THM-003 titles (11.5px Floor) vs D-99/D-WL (16/14 body) | 11.5px = secondary-metadata floor; body 16/14 enforced (AM-11) | `DRIFT-TYPE-01` logged |
| Build macros | 31 raw tokens shipped vs CI-CD zero-marker claim | rendered at build; token lint added (AM-12) | `DRIFT-MACRO-01` logged |
| Engine naming | "Laravel and MySQL" x3, "MySQL FULLTEXT" x5 vs D-11 (MariaDB) | corrected to MariaDB (AM-13) | `DRIFT-ENGINE-01` logged |
| Undocumented tables | sync_shared_keys, setup_runs purposeless | purpose rows added, owner to confirm (AM-14) | `DRIFT-DD-01` logged |
| Realtime serving | Hosting/Deployment pair SSE with php-fpm vs PRD-RT-004 | polling until P2; SSE from event-loop/hub only; Reverb own daemon (AM-09) | `DRIFT-RT-01` logged |
| Cron granularity | "Panel cron every minute" unmeasured (X-08) | deploy probe + hardened worker recipe (AM-15) | `DRIFT-OPS-01` logged |
| React table engine | RAW-21 quote (v8) / package.json (v9 9.3.1) / directive (9.3.2) | TanStack Table v9, code-locked version | D-98: code wins |
| Sync conflict code | directive (423 Locked) / SOT sync kernel | HTTP 423 + quarantine | aligned (ADOPT-02 refines it) |
| Role families | Master PRD 2.2 (9 families) / directive quotes (11 vs 19 vs 9) | 9 families, editable per tenant | counts were describing different levels; matrix in `13-SECURITY/RBAC.md` |
| GRN stages | directive (8) / SOT (8, named) | 8 canonical stages (PRD-GRN-011) | stage names from SOT win |
| Van custody | directive (14-step) / SOT (8-step issue + EOD formula) | 8-step issue workflow + non-silent EOD settlement | SOT/RAW-25 canonical; 14-step view merged as operational cycle in `D-WF-VAN` |

## 3. Surface coverage

| Code | Surface | Primary users | Offline expectation |
| --- | --- | --- | --- |
| SURF-MAIN | Main ERP and Admin | owner, managers, finance, admin | control the business, see the truth, configure everything |
| SURF-POS | POS and Counter | cashier, counter staff | take money fast, online or offline, without errors |
| SURF-FIELD-SALES | Field Salesman | salesman on route | sell, take orders, collect, prove visits |
| SURF-FIELD-ORDER | Field Order Taking | order taker | take orders at a shop without selling |
| SURF-WH | Warehouse | storekeeper, warehouse manager | receive, store, move, count, dispatch |
| SURF-CUSTOMER | Customer app and storefront | customers | see products, order, reorder, track, complain |
| SURF-SUPPLIER | Supplier portal | suppliers | supply, confirm, invoice |
| SURF-DRIVER | Driver | delivery drivers | stop list, navigate, prove delivery, collect |
| SURF-MSG | Messaging and support console | support staff, owner | reach customers, resolve complaints, assist staff live |
| SURF-EXT | Browser Extension | owner, buyers, merchandisers, staff | product capture, price monitoring, quick ERP actions, AI assistant across Chrome, Edge, Brave, Opera and Firef |

## 4. Requirement-to-catalog mapping

The 182-row requirement register and the 362-feature register are carried verbatim in
`02-PRODUCT/Master-PRD.md` (Appendix A) and `02-PRODUCT/Feature-Catalog.md`. Each screen in
the Screen Catalog cites its endpoints and tables; each endpoint cites its resource group;
each event cites its payload keys. The mapping is generated from the mined registries, so
counts are recomputed on every build instead of asserted.

## 5. Amendment mapping (v4.1.0)

| Amendment | Decision | Requirements | Artifacts | Stories tagged |
| --- | --- | --- | --- | --- |
| AM-01 ADOPT-04 | D-104 | PRD-LOCK-001..003 | Offline-Sync §3, SAD §4, Automation config, CI gates, Threat-Model §4, `sync.locking.strategy` | US-104-B, US-112-B, US-205-B |
| AM-02 ADOPT-05 | D-105 | PRD-SAGA-001..003 | SAD §5 Error Handling Matrix, Data-Dictionary §4 saga tables, Workflow-Engine §2, `D-SAGA`/`D-SEQ-SAGA`, `SCR-SAGA-MON` | US-204-B, US-306-B, US-401-B |
| AM-03 ADOPT-06 | D-106 | PRD-TRACE-001..003 | API §4 amendment endpoints, `D-CFGTRACE`, `SCR-CFG-TRACE`, RBAC §3 permissions, Threat-Model §4 | US-501-B, US-502-B |

Amendment additions are additive by design: 195 baseline screens + 2 amendment screens,
598 baseline ops + 6 amendment endpoints, D-01..D-103 + D-104..D-106. Nothing is renumbered.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.


## Batch 3 traceability (v4.3.0, AM-24..AM-37)

| Concern | Claimed | Verified/registered | Where |
| --- | --- | --- | --- |
| Audit 3 verdicts | 16 claims (concurrency, sync, tenancy, evolution) | A3-1..A3-16 with file/line evidence | `Audit-Verification-Register.md` 3bis |
| New decisions | D-111 (operational integrity), D-112 (evolution & DX), D-113 (conflict triage) | 3 | `Architecture-Amendments.md` section 14 |
| Requirement rows added | 28 (PRD-OFF-014..016, PRD-IDM-001..003, PRD-LOCK-004..005, PRD-AUD-001..002, PRD-TEN-001..003, PRD-PRT-001..002, PRD-SYN-001..002, PRD-API-004..005, PRD-ISL-009..010, PRD-CRD-001..002, PRD-DTO-001..002, PRD-MIG-001..003, PRD-TRI-001..003, PRD-SBX-001..002) | 28 | Amendment records 14.1-14.14; laws in Offline-Sync 5-8 |
| Mechanically amended docs | 8 files (Data-Dictionary, ERD-Blueprint, Master-API-Specification, Threat-Model, CI-CD, Offline-Sync, Backend PRD, Frontend PRD) | originals in `build/backup-pre-v4.3.0/` | patch scripts `apply_v430_fixes.py`, `v430_governance*.py` |
| Corrected audit suggestions | 425 misuse, universal dual-write, blanket AI auto-resolve, 30-second sandbox | reasons recorded | register A3-5, A3-14, A3-15, A3-16 |


## Batch 4 traceability (v4.4.0, AM-38..AM-45)

| Concern | Claimed | Verified/registered | Where |
| --- | --- | --- | --- |
| Audit 4 verdicts | 8 claims (tenant UKs, offline auth, outbox semantics, costing, rounding, restore, envelope, stock) | A4-1..A4-8 with file/line evidence; 4 audit assertions corrected | `Audit-Verification-Register.md` 3ter |
| New decisions | D-114 (schema/tenancy integrity), D-115 (offline identity), D-116 (sync protocol), D-117 (financial determination) | 4 | `Architecture-Amendments.md` section 15 |
| Requirement rows added | 20 (PRD-TEN-004..006, PRD-AUTH-010..012, PRD-SYN-003..005, PRD-COG-001..003, PRD-RND-001..002, PRD-BKP-001..002, PRD-OFF-017..018, PRD-STK-001..003) | 20 | Amendment records 15.1-15.8; laws in Offline-Sync 9-12 |
| Mechanically amended docs | 8 files (Data-Dictionary, ERD-Blueprint, Master-API-Specification, Screen-Catalog, CI-CD, Offline-Sync, Backend PRD 12.4, Frontend PRD 0.14.8/0.14.9) | originals in `build/backup-pre-v4.4.0/` | patch scripts `apply_v440_fixes.py`, `v440_governance*.py` |
| New tables registered | device_operator_verifiers, sync_outbox_quarantine, lots (+ UK registry, 16 composite UKs) | 3 tables + registry | Data-Dictionary section 5 |
