# Document Metadata
Document ID: DOC-SDK-003
Title: Module Boundaries
Category: 07-PLUGINS / Architecture
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001, DOC-DB-001

---
# Module Boundaries

## 1. Boundary law

One table, authoritative: each module's owns / may call / must not. The architecture test
fails the build on violation; published interfaces are the only door; new capabilities attach
to existing modules unless they own data nothing else owns.

| Module | May call | Must not |
| --- | --- | --- |
| Identity | notifications | read sales tables directly |
| Catalogue | pricing | post stock |
| Pricing | catalogue (read interface) | post documents |
| Inventory | catalogue, documents | change a posted movement |
| Purchasing | inventory, pricing, documents | post journals directly |
| Sales | pricing, inventory, customers | edit a posted invoice |
| Customers | sales (read) | post payments |
| Field | sales, customers, inventory | bypass credit rules |
| Finance | documents from every module | create a journal without a source document |
| Growth | sales, messaging | bypass consent |
| Messaging | customers, providers | send without a consent check |
| AI | every module through registered tools | write without human confirmation |
| Platform | all (read) | alter posted business documents |
| Integrations | modules through interfaces | call a module's internals |
| Vendor (new) | Catalogue (read), Inventory (read), Sales (read), Finance (read), Messaging | post journals directly; change a posted document |

## 2. Interface registry

Published interfaces are versioned namespaces per module (Identity, Catalogue, Pricing,
Inventory, Purchasing, Sales, Customers, Field, Finance, Growth, Messaging, AI, Platform,
Integrations, Vendor). **This list is the canonical module manifest (AM-04, D-107)**: the
Backend PRD §0.8 folder tree and any app/Modules/* layout must match it exactly; Demand,
Delivery, Localisation and Reporting intents map to Sales and Platform sub-domains per the
AM-04 mapping table. A breaking change to an interface requires a new version, deprecation
notice and the compatibility window in the change log - plugins and future service extraction
both depend on this discipline.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
