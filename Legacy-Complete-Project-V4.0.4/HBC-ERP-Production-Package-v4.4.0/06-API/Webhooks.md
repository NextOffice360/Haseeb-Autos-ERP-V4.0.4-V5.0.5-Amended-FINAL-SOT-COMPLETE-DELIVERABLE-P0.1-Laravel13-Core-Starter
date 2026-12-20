# Document Metadata
Document ID: DOC-API-004
Title: Webhooks
Category: 06-API / Webhooks
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-API-001, DOC-API-003

---
# Webhooks

## 1. Outbound

Subscribers register per tenant with event-type filters and an HMAC secret. Deliveries are
signed, retried with exponential backoff, dead-lettered after the retry budget and replayable
from the delivery log. Payloads ride the stable event envelope; the ULID of the originating
request travels in the delivery, connecting a customer's webhook back to the exact audit rows
(ADOPT-01).

## 2. Inbound

Inbound webhooks (marketplace channels, integrations) are **never** allowed to write directly
to the database: signature + timestamp verification first, raw event persisted idempotently,
then async processing through the domain service path; unmappable events quarantine for
review; dead-letter after budget. This preserves every invariant (stock, ledger, audit) even
when a channel misbehaves.

### D-SEQ-WEBHOOK - Inbound Webhook -> Quarantine (never direct DB)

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


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
