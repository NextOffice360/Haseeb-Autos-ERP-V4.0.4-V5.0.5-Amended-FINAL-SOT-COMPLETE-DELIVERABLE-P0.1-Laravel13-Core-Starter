# Document Metadata
Document ID: DOC-AUT-001
Title: Workflow Engine
Category: 11-AUTOMATION / Engine
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-AUT-002, DOC-API-003

---
# Workflow Engine

## 1. Model

Workflows are data: definitions (type, trigger event, steps, guards, SLA) and instances
(current step, entered-at, payload snapshot, state) in the workflow-engine domain - the same
tables the schema inventory registers. Triggers subscribe to the event catalogue
(`sales.credit.hold`, `purchasing.grn.discrepancy`, `sync.conflict.quarantined`,
`security.breakglass.granted`); steps are either system automations (reserve stock, open
back-order, notify) or human tasks that land in the approval queue with age and money sorting.

## 2. Registered workflows (mandated Workflow Catalog)

| Workflow | Trigger | Steps (compressed) | End states |
| --- | --- | --- | --- |
| Demand fulfilment | `demand.created` (not available) | verify -> PR -> PO -> GRN -> allocate -> deliver | closed at 100% delivered; partial stays open |
| 8-stage GRN | gate entry | GE -> bay -> match -> count -> discrepancy -> draft -> approve+post -> putaway | posted; PARTIAL_GRN keeps PO open |
| Van custody | `van.issue.requested` | SRQ -> reserve -> pick/pack -> SIV -> DC+GP -> handover -> van update -> EOD settle | settled clean; variance flagged for sign-off |
| Approval escalation | rule hold | notify approver -> remind at SLA 50% -> escalate at SLA 100% | approved / rejected / escalated |
| Conflict resolution | `sync.conflict.quarantined` | alert -> evidence -> decision -> post + converge | resolved; devices converge |
| Break-glass review | `security.breakglass.granted` | alert owner -> banner -> post-incident review task | reviewed / flagged |
| Return disposition | `return.created` | inspect -> disposition (restock/scrap/claim/exchange) -> movements + credit | dispositioned |
| Onboarding | `business.created` | template apply -> catalog seed -> users/roles -> fiscal config -> first PO demo | live tenant |
| **Saga orchestration (AM-02)** | cross-module step write | saga instance + step row in same TX; on failure: compensating action -> retry under `FOR UPDATE` -> hold + alert | no partial posting; compensation CI-enforced (PRD-SAGA-002) |
| **Saga hold review (AM-02)** | `saga.state = held` | SCR-SAGA-MON alert -> ops triage -> retry or compensate via `POST /sagas/{id}/*` | `saga.operate` permission; immutable audit |

## 3. Guarantees

Workflow state changes ride the same transactional discipline as documents; every instance
carries the originating ULID; SLA timers are data (SLA policies/timers domain), so escalation
rules are tenant-editable without code; and no workflow step ever edits a posted document -
corrections are new documents. Cross-module workflows additionally run under saga
orchestration (AM-02): every step codes its undo, retries run under MariaDB-native row locks
(AM-01), and a held saga is the only legal resting state between "started" and "completed" -
partial failures surface on `SCR-SAGA-MON` with the full ULID trace rather than hiding in
inconsistent documents. The authoritative step-to-compensation mapping is the Error Handling
Matrix (`/04-ARCHITECTURE/Master-SAD.md` §5.1).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
