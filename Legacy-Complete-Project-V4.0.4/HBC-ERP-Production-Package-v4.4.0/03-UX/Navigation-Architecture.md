# Document Metadata
Document ID: DOC-UX-002
Title: Navigation Architecture
Category: 03-UX / Navigation
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-UX-001, DOC-UX-003

---
# Navigation Architecture

## 1. The shell

One app shell hosts all ten surfaces: business identity and logo, app switcher, branch and
warehouse selector, global search entry, permission-driven quick-create, AI entry,
notifications with unread count, online/offline/sync badge, help + shortcut guide, and the
profile menu. Navigation adapts - expanded or icon-only sidebar on desktop (persisted),
off-canvas plus bottom bar on mobile - and active/parent states are always visible. The
header always states which experience is current and which branch/warehouse the user acts in;
an unavailable experience renders disabled with the reason, never hidden.

## 2. ERP navigation taxonomy (11 groups)

Dashboard and work queue; Sales (POS, invoices, orders, quotations, returns, warranty);
Catalogue (products, barcodes, fitment, settings-catalog); Inventory (stock, movements,
transfers, adjustments, counts, locations, replenishment); Purchasing (POs, approvals,
receiving, matching, purchase returns, supplier compare); Customers (CRM, demands, leads,
tasks, loyalty); Field (routes, visits, collections, van, driver); Finance (cash, payments,
journals, ledger, COA, bank rec, expenses, fiscal, FX); Messaging (inbox, conversations,
support, campaigns); Settings (catalog, users, roles, devices, themes, modules, integrations,
webhooks, backups, languages, workflows, security, domains, white-label); Reports and
analytics (directory, dashboards, exports). The group order is the approved mental model for
the sidebar; within a group, alphabetical by screen name unless workflow order dictates
otherwise (receiving keeps its 8-stage order).

## 3. Routes as contract

Routes are stable, deep-linkable and permission-checked at the router: `/app/*` desktop
workspace, `/m/*` mobile, `/pos/*` counter, `/wh` warehouse, `/scan` universal scanner,
`/search` global search. A screen may move route across versions only with a redirect; its
`SCR-*` identity never changes. Deep links preserve context (filters, selected record) and
the command palette and global search resolve to the same routes.

Diagram references: D-SF-SHELL (Screen Flow - Shell + Navigation).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
