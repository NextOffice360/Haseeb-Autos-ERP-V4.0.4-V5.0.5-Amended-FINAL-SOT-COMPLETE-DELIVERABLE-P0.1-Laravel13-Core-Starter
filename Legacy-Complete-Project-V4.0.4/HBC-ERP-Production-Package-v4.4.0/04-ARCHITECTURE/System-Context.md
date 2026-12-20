# Document Metadata
Document ID: DOC-ARCH-002
Title: System Context (C4 Level 1)
Category: 04-ARCHITECTURE / Context
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001

---
# System Context (C4 Level 1)

## 1. Actors and systems

Eight internal actor families (owner, cashier, purchaser, van salesman, accountant, warehouse
staff, support, customer/B2B buyer) use one platform box; five external systems touch it (the
fiscal authority for invoice clearance, SMS/WhatsApp providers, the cloud AI provider as a
**fallback only** behind the device-probed hybrid governor, marketplace channels, and inbound
webhook senders that must never write directly to the database - they enter through the
verified endpoint and the domain service path).

## 2. Actor expectations

Every actor reaches every permitted experience on one account without losing work in progress;
every experience works at 360px wide without horizontal scrolling and at 1440px+ without
wasted space; the counter and the field keep working offline (full POS selling, offline
capture) while admin-heavy surfaces degrade to read-cache + drafts.

### D-C4-L1 - C4 Context - Level 1

Source document: `/04-ARCHITECTURE/System-Context.md`

```mermaid
graph TD;
    ow(Owner)
    ca(Cashier)
    po(Purchaser)
    van(Van salesman)
    ac(Accountant)
    wh(Warehouse staff)
    sup(Support)
    cu(Customer / B2B buyer)
    fbr(Fiscal authority - FBR)
    sms(SMS / WhatsApp provider)
    ai(Cloud AI provider - fallback only)
    mkt(Marketplace channels)
    erp[Haseeb Autos ERP - offline-first platform]
    ow --> erp
    ca --> erp
    po --> erp
    van --> erp
    ac --> erp
    wh --> erp
    sup --> erp
    cu --> erp
    erp -- "fiscal submission" --> fbr
    erp --> sms
    erp -- "device-probed fallback" --> ai
    mkt -- "channel orders in" --> erp
    erp -- "listings out" --> mkt
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
