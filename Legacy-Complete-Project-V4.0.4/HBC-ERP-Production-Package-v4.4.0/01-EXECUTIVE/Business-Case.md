# Document Metadata
Document ID: DOC-EXEC-002
Title: Business Case
Category: 01-EXECUTIVE / Value
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-EXEC-001, DOC-EXEC-003

---
# Business Case

## 1. The business as it actually is

The operator runs a spare-parts wholesale and retail business with counter selling, field
salesmen on routes, warehouse receiving from multiple suppliers, and increasingly a
marketplace presence (Daraz, OLX, Shopify, WooCommerce, PakWheels, Amazon, eBay). The pain
that justifies this platform is concrete: stock truth diverges between counter, van and
warehouse; customer demands live in notebooks and WhatsApp; credit exposure is invisible until
money is lost; supplier invoices do not match receipts; and the owner cannot see margin per
channel because pricing lives in spreadsheets.

## 2. Value mechanisms, not adjectives

Each mechanism below maps to a measurable business outcome and to the requirement register:

- **Demand-to-fulfilment discipline** (PRD-ORD-010): demands become requisitions, POs and
  GRNs with partial-delivery tracking - fewer lost sales and honest promise dates.
- **Receiving integrity** (PRD-GRN-011): gate entry through bin putaway in 8 separated
  responsibilities - shrinkage and damaged-goods disputes become explicit, quantified events.
- **Van custody control** (PRD-VAN-012): custody transfers without revenue events and settles
  by formula - shortages surface the day they happen, not at year-end.
- **Marketplace reverse pricing** (PRD-MKT-004): cost + commission + fees + GST/WHT +
  returns + target margin per channel - listings stop being margin accidents.
- **Credit and demands at checkout** (SCR-POS-DEMANDS): the cashier sees outstanding demands
  and credit state before taking money.
- **Offline everything** (ADOPT-02): routes and counters keep selling through outages;
  conflicts resolve with evidence instead of data loss.

## 3. Commercial model and constraints

The platform supports tenant-based SaaS with vendor marketplace economics (plans, commission
rules, settlements) and white-label branding per tenant. Hard constraints from the owner
environment are part of the case, not footnotes: production hosts MariaDB (MySQL 8.4 cannot be
required on day one - D-11), the fleet is mixed Android-first devices with varying RAM, and
electricity/connectivity interruptions are routine - which is why offline-first and the hybrid
AI governor (battery <20% suspends OCR/bulk AI, POS unaffected) are baseline requirements
rather than enhancements.

## 4. Cost of NOT consolidating

Before this suite, five screen lists, three role counts, four table counts and two sync
policies coexisted across documents. Every week of ambiguity produces rework: a developer
implements the wrong variant, QA tests the wrong number, an owner approves a screen that
differs from the one built. The consolidation removes that tax: one registry per concept, one
authoritative catalog per artifact, and an alignment register that proves the merge preserved
every variant verbatim.
