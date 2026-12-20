# Document Metadata
Document ID: DOC-SEC-001
Title: Security Architecture
Category: 13-SECURITY / Architecture
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-SEC-002, DOC-SEC-003, DOC-SEC-004

---
# Security Architecture

## 1. Principles

Server-enforced everything: the UI hides what policy denies, the server enforces what the UI
shows, and neither is trusted alone (D-93). Authorization is data (role + scope + field-set
grants), authentication is layered (Sanctum cookie SPA, device tokens for surfaces,
Fortify passkeys, OTP step-up), and every mutation that creates money, stock or a document
demands an idempotency key so replays are harmless. Tenancy is row-scoped `business_id`;
field-level masking covers the sensitive set (`costPrice`, `profitMargin`, `bankIban`, audit
logs); error copy never reveals account existence.

## 2. The three special powers (and their rails)

**Break-glass (ADOPT-03)**: declared trigger -> step-up (PIN + biometric) -> narrow,
time-boxed grant -> synchronous immutable owner red-flag (who/when/why/what) -> post-incident
review task. **Quarantine (ADOPT-02)**: critical conflicts park behind HTTP 423 with both
node claims verbatim - the resolution dashboard is a security surface as much as an ops one.
**Plugin sandbox**: manifest-declared R/W/X scopes, predefined UI slots, read-only views for
unverified plugins, no direct DB ever.

## 3. Commerce actors

| Actor | Definition | May not |
| --- | --- | --- |
| Platform Owner (Tenant Owner) | The organisation operating the ERP. Top-level authority inside a tenant. | Nothing inside their own tenant, except the platform invariants. |
| Supplier | A party that supplies products to the Platform Owner. Flow: Supplier → Platform Owner → Customer. | Sell directly to customers. See another supplier's records. |
| Vendor (Marketplace Seller) | A party that sells through the Platform Owner's marketplace. Flow: Vendor → Platform Marketplace → Customer. | See another vendor's data. Change platform rules. |
| Customer | A party that purchases products and services. | See another customer's prices or balance. |
| Fulfilment Partner | A party responsible for logistics and deliveries. | See unrelated orders or customer financial data. |
| Warehouse Partner | A party that stores inventory. | Sell, approve purchases, alter a posted receipt. |

Inventory ownership is three-dimensional (physical holder / financial owner / fulfilment
owner) and the data model records all three - access control reasons about the dimension the
viewer needs, not a single owner column.

## Diagrams referenced by this document

- **D-WF-BREAKGLASS** - Break-Glass Override: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-PLUGIN** - Plugin Security Law: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
