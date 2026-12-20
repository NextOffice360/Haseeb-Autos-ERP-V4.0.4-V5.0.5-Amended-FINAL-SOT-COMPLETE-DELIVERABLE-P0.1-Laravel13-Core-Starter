# Document Metadata
Document ID: DOC-PROD-003
Title: User Stories
Category: 02-PRODUCT / Stories
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-PROD-001, DOC-PROD-004, DOC-SEC-003

---
# User Stories

## 1. How stories map to the registers

Every story below cites a role family from the Master PRD (section 2.2) and lands on named
screens in the Screen Catalog. Acceptance for a story is the union of its screens' acceptance
criteria and the referenced workflows. Stories are deliberately few and deep: they are the
narrative spine; the 184 requirements and 362 features are the contract.

## 2. Story catalog

### Owner (OW)

- As an owner I open one dashboard and see sales, margin, discounts, returns, tax, cash, receivables and payables for any date range with compare, so the truth of the business is one click away.
- As an owner I approve or reject queued requests (discounts, credits, purchases) from one approval inbox, so governance does not bottleneck growth.
- As an owner I resolve quarantined sync disputes with both node claims on screen, so offline conflicts cost evidence, not money (ADOPT-02).
- As an owner I receive a synchronous immutable red-flag alert for every break-glass override, so accountability survives emergencies (ADOPT-03).
- As an owner I install, disable or uninstall a module and keep every historical transaction, so the platform evolves without destroying books (D-103).

### Cashier (CA)

- As a cashier I stay in the scan field while selling, and ambiguous barcodes present candidates instead of guessing, so counter speed never trades accuracy.
- As a cashier I hold and resume bills, split payments across ten methods and print 58/80mm receipts, so real customers with real habits are served fast.
- As a cashier I keep selling during connectivity loss with provisional receipts that sync later, so load-shedding never stops revenue.
- As a cashier I see a customer's outstanding demands and credit state at checkout, so promises and exposure are visible before money changes hands.

### Manager (MG)

- As a manager I approve GRNs with discrepancies quantified per line, so receiving integrity is a workflow, not an argument.
- As a manager I get quarantine alerts and decide with evidence which transaction stands, so conflicts close in minutes.
- As a manager I can break-glass with step-up auth for a time-boxed override when a declared emergency demands it, and the owner is alerted in the same second (ADOPT-03).

### Salesperson (field) (SP)

- As a field salesman I load van stock by custody voucher, sell offline all day, and settle by formula at end of day, so my van never becomes a rumour.
- As a salesman I capture demands and orders by voice in Urdu when my hands are busy, so the road does not cost data quality (VCE).

### Warehouse staff (WH)

- As a warehouse operator I receive through 8 gated stages with damaged units quarantined, so good stock and bad stock never mix.
- As a storekeeper I pick, pack and putaway by bin with FEFO guidance, so expiry writes off the oldest unit, not the newest.

### Accountant (AC)

- As an accountant I post journals only when they balance and drill through every line to its source document, so books reconcile by construction.
- As an accountant I match supplier invoices to GRNs with three-way evidence, so payables are proven, not asserted.

### Customer (CU)

- As a B2B buyer I browse a storefront with the same product cards across overview, catalog, offers and reorder, and check out with credit terms applied, so ordering feels like one system, not three.

### Support (SUP)

- As a support agent I run conversations with tables, cards and timelines auto-formatted and the basket hidden, so chat stays the focus until the case closes.

## 3. Permission-bearing stories

Stories that touch restricted data (margin visibility, cost price, audit log, break-glass)
inherit the field-level permission model: the UI hides what the policy denies, the server
enforces what the UI shows, and the audit records the access - no client-side-only security
ever ships (D-93).

## 4. [ARCH-UPDATE] failure-scenario acceptance criteria (v4.1.0 amendments)

Per AM-01..AM-03, every cross-module story carries failure-scenario acceptance criteria in
addition to its happy path. These are additive - the original stories above are unchanged.

| Tag | Story | Sub-task | Acceptance criterion |
| --- | --- | --- | --- |
| [ARCH-UPDATE] | US-104 Process offline sales | 104-B | Replay of a sync batch runs under MariaDB row lock (`FOR UPDATE`); two concurrent replays of the same `Idempotency-Key` produce exactly one posting (PRD-LOCK-001) |
| [ARCH-UPDATE] | US-112 Approve and post GRN | 112-B | Stage-7 posting runs under row lock + double-post guard test; a second posting attempt for the same GRN is rejected idempotently (PRD-LOCK-003) |
| [ARCH-UPDATE] | US-205 Resolve quarantined conflict | 205-B | Dispute resolution applies under a dispute-row lock; resolution is idempotent and audited (AM-01) |
| [ARCH-UPDATE] | US-204 Receive goods | 204-B | If the inventory update fails after GRN creation, the system automatically reverts the GRN to `PENDING_SYNC` and logs a compensating transaction; the GRN never stays posted against a missing inventory update (PRD-SAGA-002) |
| [ARCH-UPDATE] | US-306 Demand to fulfilment | 306-B | Any failed stage holds the chain at the failed step with no partial posting; the saga row shows the failed step and its compensation state (PRD-SAGA-003) |
| [ARCH-UPDATE] | US-401 Van EOD settlement | 401-B | Settlement computation failure parks the shift OPEN with a supervisor alert - never a silent zero-variance close (PRD-SAGA-003) |
| [ARCH-UPDATE] | US-501 Owner config change | 501-B | Change verification flow includes the Configuration Trace output for the changed attribute (winning layer + provenance) (PRD-TRACE-002) |
| [ARCH-UPDATE] | US-502 Support ticket (config issue) | 502-B | Ticket template requires the trace output; L2 SLA clock starts only with it (PRD-TRACE-003) |

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.

## Diagrams referenced by this document

- **D-UJ-CASHIER** - Cashier Day Journey: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-UJ-PROCUREMENT** - Procurement Officer Journey: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-UJ-VAN** - Van Salesman Journey: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-UJ-OWNER** - Owner Oversight Journey: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-SAGA** - Saga Orchestration: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-CFGTRACE** - Configuration Trace: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).

