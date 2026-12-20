# Document Metadata
Document ID: DOC-ARCH-001
Title: Master Software Architecture Document (SAD)
Category: 04-ARCHITECTURE / Master
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-002, DOC-ARCH-005, DOC-GOV-003

---
# Master Software Architecture Document (SAD)

## 1. Style decision

A **modular monolith**: one Laravel 13 deployable, 15 domain modules, each owning its data
behind a published interface. Extraction into microservices is a designed seam, not a runtime
state (D-MICRO) - the monolith ships the business, the seams de-risk the day scale demands a
cut. Alternatives (NestJS, Django, Rails, .NET, Go services) were evaluated and rejected with
reasons in the decision register (D-09).

## 2. Layers and request lifecycle

Caddy terminates TLS and applies WAF rules; php-fpm runs the app; SSE carries invalidation and
job progress while Reverb carries chat; a queue worker drains webhooks, notifications, exports
and rollups. Every write passes the canonical gates in order: authenticate -> resolve tenant,
branch and warehouse scope -> entitlement and quota -> policy check -> schema then domain
validation -> idempotency replay check -> transaction -> domain service (pricing, stock,
posting) -> domain event + outbox row -> commit -> response envelope with trace id. The same
gates apply to internal callers; there is no side door.

## 3. Module boundaries

| Module | Owns | May call | Must not |
| --- | --- | --- | --- |
| Identity | businesses, branches, users, roles, permissions, sessions, devices | notifications | read sales tables directly |
| Catalogue | products, codes, fitment, attributes, media | pricing | post stock |
| Pricing | price lists, rules, promotions, traces | catalogue (read interface) | post documents |
| Inventory | locations, stock, movements, transfers, counts, batches | catalogue, documents | change a posted movement |
| Purchasing | suppliers, purchase orders, GRN, landed cost | inventory, pricing, documents | post journals directly |
| Sales | carts, sales, returns, quotations, orders | pricing, inventory, customers | edit a posted invoice |
| Customers | customers, credit, CRM, deals, tasks | sales (read) | post payments |
| Field | routes, visits, consignment, collections | sales, customers, inventory | bypass credit rules |
| Finance | payments, cash, journals, ledger, tax | documents from every module | create a journal without a source document |
| Growth | campaigns, loyalty, referral, commission | sales, messaging | bypass consent |
| Messaging | templates, messages, notifications, cases | customers, providers | send without a consent check |
| AI | providers, prompts, tools, knowledge, usage | every module through registered tools | write without human confirmation |
| Platform | settings, jurisdiction, audit, backups, modules, themes | all (read) | alter posted business documents |
| Integrations | providers, quotas, channels, webhooks | modules through interfaces | call a module's internals |
| Vendor (new) | vendors, vendor products, vendor listings, vendor settlements, vendor performance, vendor compliance, vendor policies | Catalogue (read), Inventory (read), Sales (read), Finance (read), Messaging | post journals directly; change a posted document |

The boundary is enforced by an architecture test that fails the build if a module imports
another module's model class; a published interface is the only door. New capabilities attach
to existing modules unless they own data nothing else owns.

## 4. Cross-cutting decisions

Tenancy is row-scoped `business_id` with explicit branch/warehouse resolution; idempotency is
a data structure (`Idempotency-Key` + stored response); the outbox publishes 64 events with
signed, retried, dead-lettered, replayable webhooks; tracing is ULID-based end to end
(ADOPT-01); conflict resolution is context-aware with quarantine for critical entity classes
(ADOPT-02); emergency overrides are governed break-glass grants with synchronous owner alerts
(ADOPT-03). Posted documents are immutable - corrections are reversal documents. The v4.1.0
amendments add: MariaDB-native row locking on every reconciliation path (ADOPT-04, D-104),
saga orchestration with compensating transactions for all cross-module workflows (ADOPT-05,
D-105), and the read-only Configuration Trace Tool over the ten governance scopes (ADOPT-06,
D-106) - each registered formally in `/00-GOVERNANCE/Architecture-Amendments.md`.

## Diagrams referenced by this document

- **D-WF-REQUEST** - Request Lifecycle: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-MODMONO** - Module Boundaries: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-ULID** - ULID Correlation: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-SAGA** - Saga Orchestration: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).


## 5. Saga orchestration and the Error Handling Matrix (AM-02, PRD-SAGA-001..003)

Every multi-step workflow crossing a module boundary runs under a saga: a `saga_instances`
row plus one `saga_steps` row per step, written **in the same transaction** as the step's own
write. A failed step first executes its **compensating action**, then retries under
MariaDB-native row locks (ADOPT-04) with the registered backoff; exhausted attempts park the
saga `held` with an ops alert - and no partial state ever ships to a business document.
Compensation is CI-enforced: a workflow PR that adds a step without a compensating action
fails the build (PRD-SAGA-002).

### 5.1 Error Handling Matrix (authoritative)

| # | Workflow step (module) | Failure mode | Detection | Immediate guard | Compensating action | Retry policy | End states |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Demand captured (Customers) | Validation failure | synchronous 400 | none needed | none (no state change) | user retry | demand draft |
| 2 | Demand verified (Customers) | worker crash mid-verify | orphan step row on saga scan | step marked pending again | re-queue verify | auto (backoff) | verified |
| 3 | Purchase requisition raised (Purchasing) | PO creation fails | saga step failed | PR held `REQUIRES_PO` | none (PR untouched) | auto x5 then held | PO created / held |
| 4 | PO released (Purchasing) | vendor acknowledgment missing | PO state age + reminder job | PO stays `RELEASED_UNCONFIRMED` | cancel path requires explicit action | reminder escalation | confirmed / cancelled |
| 5 | GRN created stage 7 (Purchasing) | inventory update fails (event bus / 500) | saga step failed after ack timeout | **GRN auto-reverts to `PENDING_SYNC` - held, never posted** | compensating revert logged; then retry inventory post under `FOR UPDATE` | auto x5 under row lock then held + alert | posted / held |
| 6 | Inventory updated (Inventory) | allocation (#SA) fails | saga step failed | stock parked in transit location | none (stock safe) | auto x5 then held | allocated / held |
| 7 | Delivery dispatched (Field) | POD capture missing | delivery state age | delivery stays `IN_TRANSIT` | return-to-base path | driver retry + escalation | delivered / returned |
| 8 | Van EOD settlement (Field) | variance computation fails | settlement row open past close | shift stays OPEN | none (supervisor review, never silent) | manual | settled / flagged |
| 9 | Sync replay batch (Platform) | critical-entity conflict | 423 quarantine | no partial post (all-or-nothing per line) | none (human resolution) | n/a | converged |
| 10 | Journal posting (Finance) | imbalance detected | balanced-only poster | transaction rolled back | fix source doc | manual repost | posted |

## 6. Embedded architecture diagrams

### D-WF-REQUEST - Canonical Request Lifecycle (every write)

Source document: `/06-API/Master-API-Specification.md`

```mermaid
graph TD;
    req(Request)
    tls[TLS termination + WAF]
    authn[Authenticate - Sanctum cookie / device token]
    ten[Resolve tenant, branch, warehouse scope]
    ent[Entitlement + quota check]
    authz[Policy check + field-level permission]
    val[Validate - schema, then domain rules]
    idem{Idempotency key seen}
    replay[Return stored response]
    tx[Begin transaction]
    dom[Domain service - pricing, stock, posting]
    evt[Write domain change + event row]
    out[Enqueue outbox - webhooks, notifications, search]
    com[Commit]
    resp[Response envelope + trace id]
    req --> tls
    tls --> authn
    authn --> ten
    ten --> ent
    ent --> authz
    authz --> val
    val --> idem
    idem -- "yes" --> replay
    idem -- "no" --> tx
    tx --> dom
    dom --> evt
    evt --> out
    out --> com
    com --> resp
```

### D-MODMONO - Modular Monolith - 15 Domain Modules

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph LR;
    gw[Caddy TLS + WAF]
    api[Laravel 13 modular monolith]
    m1(Identity)
    m2(Catalogue)
    m3(Pricing)
    m4(Inventory)
    m5(Purchasing)
    m6(Sales)
    m7(Customers)
    m8(Field)
    m9(Finance)
    m10(Growth)
    m11(Messaging)
    m12(AI)
    m13(Platform)
    m14(Integrations)
    m15(Vendor)
    bus[(Outbox + event rows (same TX))]
    gw --> api
    m1 -- "published interface only" --> api
    m2 --> api
    m3 --> api
    m4 --> api
    m5 --> api
    m6 --> api
    m7 --> api
    m8 --> api
    m9 --> api
    m10 --> api
    m11 --> api
    m12 --> api
    m13 --> api
    m14 --> api
    m15 --> api
    m6 -- "domain events" --> bus
    m5 --> bus
    m4 --> bus
    m9 --> bus
```

### D-SAGA - Saga Orchestration - Compensating Transactions

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph TD;
    start[Saga started - cross-module workflow (9-step demand chain)]
    s1(Step A - GRN created (Purchasing))
    s2(Step B - Inventory update via event bus)
    ok{Success}
    c1(Compensate - GRN auto-reverts to PENDING_SYNC (held, not posted))
    lock[Retry under MariaDB row lock - SELECT ... FOR UPDATE]
    done(Saga completed - GRN posted + inventory consistent)
    hold(Max attempts reached - saga HELD + ops alert + no partial state)
    row[(Saga instance + step rows track every state change)]
    start --> s1
    s1 --> s2
    s2 --> ok
    ok -- "yes" --> done
    ok -- "no - step B failed" --> c1
    c1 --> lock
    lock -- "re-execute step B" --> s2
    lock -- "attempts exhausted" --> hold
    done -- "audit" --> row
    c1 --> row
    hold --> row
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
