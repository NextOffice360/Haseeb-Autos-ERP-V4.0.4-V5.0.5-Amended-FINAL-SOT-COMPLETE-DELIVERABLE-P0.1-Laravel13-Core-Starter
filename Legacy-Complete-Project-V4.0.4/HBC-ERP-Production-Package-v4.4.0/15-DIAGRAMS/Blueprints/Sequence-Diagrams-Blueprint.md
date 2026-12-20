# Sequence-Diagrams Blueprint Pack

5 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-SEQ-SALE-SYNC` | Offline Sale -> Sync -> Quarantine Resolution | `Mermaid/Sequence-Diagrams/D-SEQ-SALE-SYNC.mmd` | `Drawio/XML-Files/D-SEQ-SALE-SYNC.drawio` | /08-MOBILE/Offline-Sync.md |
| `D-SEQ-GRN` | GRN 8-Stage Posting with ULID Trace | `Mermaid/Sequence-Diagrams/D-SEQ-GRN.mmd` | `Drawio/XML-Files/D-SEQ-GRN.drawio` | /02-PRODUCT/Master-PRD.md |
| `D-SEQ-BREAKGLASS` | Break-Glass Override with Immutable Owner Alert | `Mermaid/Sequence-Diagrams/D-SEQ-BREAKGLASS.mmd` | `Drawio/XML-Files/D-SEQ-BREAKGLASS.drawio` | /13-SECURITY/Security-Architecture.md |
| `D-SEQ-WEBHOOK` | Inbound Webhook -> Quarantine (never direct DB) | `Mermaid/Sequence-Diagrams/D-SEQ-WEBHOOK.mmd` | `Drawio/XML-Files/D-SEQ-WEBHOOK.drawio` | /06-API/Webhooks.md |
| `D-SEQ-SAGA` | Saga Compensation - GRN Success, Inventory Failure | `Mermaid/Sequence-Diagrams/D-SEQ-SAGA.mmd` | `Drawio/XML-Files/D-SEQ-SAGA.drawio` | /02-PRODUCT/Master-PRD.md |

## D-SEQ-SALE-SYNC - Offline Sale -> Sync -> Quarantine Resolution

Source document: `/08-MOBILE/Offline-Sync.md`

```mermaid
sequenceDiagram
    autonumber
    participant POS
    participant DeviceDB
    participant API
    participant Quarantine
    participant Manager
    participant Ledger
    POS->>DeviceDB: Write sale locally - source of record
    DeviceDB-->>POS: Provisional receipt printed
    DeviceDB->>API: POST batch (local-sales first, Idempotency-Key)
    API->>API: Validate + classify entity classes
    API->>Ledger: Post clean lines (change feed + outbox)
    API-->>DeviceDB: 423 Locked - stock qty conflict on SKU-1024
    API->>Quarantine: Park dispute: node A field claim vs node B counter claim
    Quarantine->>Manager: Dispute dashboard alert
    Manager->>Quarantine: Decide: honour counter sale + back-order field line
    Quarantine->>API: Resolution applied + audit row
    API-->>DeviceDB: Change feed delta - device converges
```

**Note**: ADOPT-02: high-risk fields never LWW; the manager sees both claims with evidence before anything posts.

## D-SEQ-GRN - GRN 8-Stage Posting with ULID Trace

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
sequenceDiagram
    autonumber
    participant Vendor
    participant Gate
    participant Receiver
    participant QC
    participant API
    participant Stock
    participant Supervisor
    Vendor->>Gate: Arrives with PO papers - gate entry #GE-1001
    Gate->>API: GE created (ULID minted at gateway)
    Gate->>Receiver: Bay staging
    Receiver->>API: PO match check
    Receiver->>QC: Physical count + discrepancy record
    QC->>API: GRN draft #GRN-1001 (accepted 96, damaged 4)
    API->>Supervisor: Approval request
    Supervisor->>API: Approve + post
    API->>Stock: Accepted to available damaged to QUARANTINE_DAMAGED
    API->>Stock: Bin putaway task
    Stock-->>Supervisor: Trace: one ULID shows all 8 stages
```

**Note**: Same ULID on gate entry, GRN, movements and journal: searching one ID in logs shows the whole receipt lifecycle (ADOPT-01).

## D-SEQ-BREAKGLASS - Break-Glass Override with Immutable Owner Alert

Source document: `/13-SECURITY/Security-Architecture.md`

```mermaid
sequenceDiagram
    autonumber
    participant Cashier
    participant System
    participant Manager
    participant OwnerDash
    participant Audit
    Cashier->>System: Attempt: view margin to negotiate VIP discount
    System-->>Cashier: 403 field_denied - break-glass offered (declared trigger)
    Cashier->>Manager: Escalation ping - VIP waiting 30 min
    Manager->>System: Step-up auth: PIN + biometric, reason recorded
    System->>Manager: Temporary scope: margin view, 15 min, single customer
    System->>Cashier: Margin visible - discount negotiated
    System->>OwnerDash: Immutable red-flag alert: who / when / why / what
    System->>Audit: Append-only break-glass row + banner
    OwnerDash-->>Audit: Post-incident review
```

**Note**: ADOPT-03: the alert is non-dismissable and synchronous with the grant - accountability is never batched or delayed.

## D-SEQ-WEBHOOK - Inbound Webhook -> Quarantine (never direct DB)

Source document: `/06-API/Webhooks.md`

```mermaid
sequenceDiagram
    autonumber
    participant Channel
    participant Endpoint
    participant Verifier
    participant Queue
    participant Worker
    participant DB
    Channel->>Endpoint: POST webhook + signature
    Endpoint->>Verifier: HMAC verify + timestamp window
    Verifier-->>Endpoint: 400 invalid signature - reject, log source
    Verifier->>Queue: Raw event persisted - idempotent key
    Queue->>Worker: Async pickup
    Worker->>DB: Mapped write through domain service only
    Worker->>DB: Unmappable event - quarantine row for review
    DB-->>Worker: Dead-letter after retry budget
```

**Note**: Webhooks never write direct to DB; the domain service path keeps stock, ledger and audit invariants intact.

## D-SEQ-SAGA - Saga Compensation - GRN Success, Inventory Failure

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
sequenceDiagram
    autonumber
    participant Purchasing
    participant API
    participant Saga
    participant Inventory
    participant OpsDash
    Purchasing->>API: Stage 7: post GRN (same transaction: GRN row + saga step row)
    API->>Saga: Step A marked done step B queued
    Saga->>Inventory: Apply inventory update (event bus consumer)
    Inventory-->>Saga: 500 service error after retries
    Saga->>Saga: State compensating run compensating action
    Saga->>Purchasing: GRN reverted to PENDING_SYNC - held, never posted
    Saga->>Inventory: Retry under SELECT ... FOR UPDATE row lock
    Inventory->>Saga: Step B done
    Saga->>Purchasing: Replay stage 7 posting (idempotent)
    Saga->>OpsDash: Saga completed full ULID trace visible
```

**Note**: ADOPT-05: the saga owns cross-module consistency; ULID + saga rows make every partial failure visible and reversible.
