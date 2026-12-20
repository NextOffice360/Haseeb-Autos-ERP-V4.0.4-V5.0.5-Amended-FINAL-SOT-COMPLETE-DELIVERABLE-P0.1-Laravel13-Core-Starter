# Document Metadata
Document ID: DOC-GOV-002
Title: Naming Conventions
Category: 00-GOVERNANCE / Standards
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-GOV-001, DOC-ARCH-001

---
# Naming Conventions

## 1. Databases and backend

Tables are `snake_case`, plural, domain-prefixed where they would otherwise be ambiguous
(`product_alt_codes`, not `alts`). Columns are `snake_case` singular; booleans read as
predicates (`is_active`, `has_credit_hold`). Primary keys are `<entity>_id`; foreign keys keep
the referenced entity's name (`customer_id` inside `sales_invoices` means "the customer this
invoice belongs to"). Enum-like columns store stable lowercase strings (`payment_state`,
`fiscal_state`, `logical_kind`) and their allowed values are registered in the Data Dictionary.
Snapshot columns that survive master-data changes end in `_snapshot` and carry JSON
(`posted_snapshot` on invoice lines).

## 2. Transaction documents

Every business event produces a typed document with a human-readable number and a stable
prefix: `#CD-*` customer demand, `#PR-*` purchase requisition, `#PO-*` purchase order,
`#GE-*` gate entry, `#GRN-*` goods receipt, `#SI-*` supplier invoice, `#SA-*` stock allocation,
`#SO-*` sales order, `#MP-*` marketplace order, `#SIV-*` stock issue voucher, `#DC-*` delivery
challan, `#GP-*` gate pass, `#SRQ-*` stock requisition. The 15-document lineage is the
traceability backbone: `#CD-1001 -> #PR-1001 -> #PO-1001 -> #GE-1001 -> #GRN-1001 -> #SA-1001
-> #DC-1001 -> #GP-1001`, and each hop keeps its own row (D-103).

## 3. API surface

Resource paths are kebab-case plural nouns under `/api/v1/*` (`/customer-demands/{demandId}/resolve`).
Path parameters are camelCase singular identifiers ending in `Id`. Operations follow the
register in `06-API/Endpoint-Catalog.md`: `GET` lists carry filters and pagination, mutations
require `Idempotency-Key` when they create money, stock or a document, and every response
envelope carries the correlation id. Events are dot-namespace past-tense
(`inventory.stock.moved`, `sales.invoice.posted`) and are never renamed inside an API version.

## 4. Frontend

Routes are kebab-case segments under the surface root (`/app/purchasing/receipts`,
`/m/field-sales`, `/pos/pay`). Screen IDs are `SCR-<FAMILY>` and stay stable across revisions -
a screen may move route, never identity. React components are PascalCase files matching the
component name; hooks are `use*`; pure domain helpers live in `src/core/*` and carry their own
unit tests. Design tokens are `--brand-*` / `--status-*` CSS variables generated from the
token packages - no hardcoded hex in components (Configuration-Over-Hardcoding, D-95).

## 5. Modules, surfaces, agents

Backend modules are capitalized singular domains under `app/Modules/*` (Identity, Catalogue,
Pricing, Inventory, Purchasing, Sales, Customers, Field, Finance, Growth, Messaging, AI,
Platform, Integrations, Vendor) and match the bounded contexts in `05-DATABASE/Master-DDD.md`
one to one. Surfaces are `SURF-<NAME>` (10 registered). AI agents are `AGT-nn`. The same name
always means the same thing in every document; if two source documents used different words
for one concept, the alignment register fixed the term and the loser is logged.
