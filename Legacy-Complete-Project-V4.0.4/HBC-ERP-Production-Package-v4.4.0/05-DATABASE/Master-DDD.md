# Document Metadata
Document ID: DOC-DB-001
Title: Master DDD (Domain-Driven Design)
Category: 05-DATABASE / DDD
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-DB-002, DOC-DB-003, DOC-ARCH-001

---
# Master DDD (Domain-Driven Design)

## 1. Bounded contexts

The 15 backend modules are the bounded contexts; the 24 data domains are their
persistence projection (179 tables, 1,971 columns). One module owns each domain;
cross-context access goes through published interfaces, never across another context's
tables. The domain map below is generated from the authoritative schema inventory - it
carries 179 tables and logs the 23-vs-24 heading drift as `DRIFT-DOM-01`.

## 2. Aggregate rules that matter

| Rule | Why it exists |
| --- | --- |
| A document line points at a product **and** stores a posted snapshot | history survives price/description change |
| Stock movements point at a document, never at a user | every unit traceable to a business event |
| A payment points at an invoice allocation, not only a customer | partial payments and settlements exact |
| A journal line points at a source document or module event | accountant drill-through |
| A demand links to the PO, GRN and sale that resolved it | the demand workflow only works with these links |
| A channel order points at a sale, one to one | import idempotency is a data constraint |
| A tracking position points at a session, never a user alone | positions outside a shift refused by design |
| A permission grant points at role + scope + optional field set | field-level access is data, not code |

## 3. Domain ownership map (179 tables)

| Domain | Tables | What it owns |
| --- | --- | --- |
| Tenancy and identity | 12 | businesses, branches, users, roles, permissions, sessions, devices |
| Catalogue and pricing | 13 | categories, brands, units, tax codes, products, barcodes, alternate codes (product_alt_codes), price lists, rules |
| Customers and suppliers | 3 | customers, customer vehicles, suppliers |
| Inventory and warehouse | 12 | locations, stock levels, movements, adjustments, transfers, counts, batches |
| Purchasing | 6 | purchase orders and lines, goods receipts and lines, supplier invoices and lines |
| Sales, returns and orders | 16 | carts and lines, sales invoices and lines, quotations and lines, returns, orders, deliveries |
| Payments, cash and finance | 15 | payment intents, payments, cheques, cash sessions, expenses, journals, ledger, tax |
| Documents, messaging, support | 12 | files, upload sessions, documents, templates, print jobs, notifications, messages, cases |
| CRM, tasks and growth | 6 | leads, deals, activities, tasks, campaigns, loyalty ledger |
| Reporting, data and operations | 18 | saved views, dashboards, report schedules and exports, imports and errors, setup runs (setup_runs - AM-14 purpose: guided first-run setup run registry, PRD-TRN-001 skip/resume; proposed, owner to confirm) |
| Point of sale hardware | 3 | counters, counter seats, print profiles |
| Themes | 2 | themes and theme revisions |
| Channels, integrations and AI | 31 | channels, channel sync runs, channel orders, integrations, webhooks, deliveries, AI providers, prompts, tools, knowledge, usage |
| Sync and continuity | 3 | change feed (sync_change_feed), tombstones (sync_tombstones), shared keys (sync_shared_keys) |
| Domain & tenant routing | 4 | domains, DNS records, SSL certificates, domain health checks |
| SLA | 2 | SLA policies and SLA timers |
| Workflow engine | 2 | workflow definitions and workflow instances |
| Vendor Commerce Ecosystem | 12 | vendors, plans, commission rules, vendor products, listings, settlements, lines, performance, compliance, fulfilment models/rules, three-way inventory ownership |
| FX | 1 | FX rates |
| White label | 1 | white-label branding and domain settings |
| Browser extension | 1 | browser extension sessions |
| PWA ecosystem | 1 | PWA installations |
| Abandoned cart | 1 | abandoned carts and recovery state |
| Returns RMA | 2 | return inspections and return dispositions |

## 4. Tenancy, numbering, retention

Every business table carries `business_id` and queries are scoped in the repository layer -
cross-tenant reads are impossible by construction. Document numbering uses per-business
prefix + sequence with no gaps inside a fiscal year. Retention: ledgers and journals keep
forever; operational noise ages out by policy; archiving never deletes a posted document, it
moves it to archive storage with a tombstone pointer.

## Diagrams referenced by this document

- **D-ERD-CORE** - Core Kernel ERD: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-ERD-DOMAINMAP** - Domain Ownership Map: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
