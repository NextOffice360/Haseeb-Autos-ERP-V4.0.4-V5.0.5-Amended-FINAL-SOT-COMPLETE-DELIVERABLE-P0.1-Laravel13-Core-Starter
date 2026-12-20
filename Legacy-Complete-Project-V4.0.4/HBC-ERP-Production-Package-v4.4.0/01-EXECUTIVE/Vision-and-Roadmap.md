# Document Metadata
Document ID: DOC-EXEC-003
Title: Vision and Roadmap
Category: 01-EXECUTIVE / Direction
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-EXEC-001, DOC-IMP-001

---
# Vision and Roadmap

## 1. Vision

One platform where an automotive spare-parts business - and any wholesale vertical it grows
into - runs its counter, warehouse, routes, marketplace and books on the same truth:
documents that cannot silently lie, stock that reconciles by formula, customers whose demands
and credit are visible at the moment of sale, and an owner who can re-template the entire ERP
without touching code. The platform must stay boringly reliable during load-shedding and
connectivity loss, and it must never sacrifice data truthfulness for convenience.

## 2. Delivery phases

| Phase | Scope |
| --- | --- |
| P0 | Foundation: identity, tenancy, catalogue, auth, shell |
| P1 | Counter: POS register, payments, cash sessions, receipts |
| P2 | Stock truth: inventory, movements, transfers, counts, Redis queues |
| P3/P3b/P3c | Purchasing: POs, 8-stage GRN, supplier invoices, demands chain |
| P4 | Sales depth: orders, quotations, returns, deliveries, credit |
| P5 | Finance: journals, ledger, bank rec, expenses, FBR queue |
| P6 | Field: routes, van custody, collections, driver POD |
| P7 | Growth + messaging: campaigns, loyalty, support console |
| P8/P8b | Integrations: channels, webhooks, marketplace, vendor ecosystem |
| P9 | Hardening: backups, SLA, workflow engine, AI governor, white-label |

Phases are capability gates, not dates: a phase exits when its acceptance criteria in
`99-SOURCE-ARCHIVE` (Implementation PRD Appendix) pass, including the architecture boundary
test and the unit-test gate (127/127 at freeze; 135/135 after the Stage-5 additions).

## 3. Direction after P9

Three growth vectors are registered and designed-for, none of which require re-architecture.
**Extraction seams** (D-MICRO): modules already own their data behind published interfaces, so
high-load domains (Inventory, Sales, Sync) can become services when scale demands it.
**Ecosystem** (D-MKT, D-103): the marketplace, vendor commerce and plugin lifecycle grow the
platform from a product into a channel. **Intelligence** (PRD-AI-008, ADOPT-01): the 15-agent
ecosystem, staged AI proposals and ULID-based tracing make the data corpus itself the next
product surface - searchable, replayable, trustworthy.

## 4. Non-goals (deliberate)

The platform does not attempt real-time multi-master CRDT sync across servers, does not run
MySQL on day one despite portability tests, does not auto-apply AI writes, and does not hide
unavailable capabilities from users (a disabled experience states the reason so it can be
bought, granted or explained). Saying no to these keeps the architecture honest.

## Diagrams referenced by this document

- **D-MODMONO** - Modular Monolith: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-MICRO** - Extraction Seams: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).
- **D-DEPLOY** - Deployment View: `Mermaid` source, `Draw.io` XML, `SVG` and `PNG` renditions live under `/15-DIAGRAMS/` (see `INDEX.md`).

