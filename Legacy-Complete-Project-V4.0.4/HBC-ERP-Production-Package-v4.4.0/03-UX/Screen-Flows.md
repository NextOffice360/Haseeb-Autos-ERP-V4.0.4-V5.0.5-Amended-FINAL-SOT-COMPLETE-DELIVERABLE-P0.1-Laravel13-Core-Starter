# Document Metadata
Document ID: DOC-UX-003
Title: Screen Flows
Category: 03-UX / Flows
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-UX-002, DOC-PROD-005

---
# Screen Flows

## 1. Flow rule

Screen flows are the approved navigation orders between screens of a family; the Screen
Catalog blocks stay authoritative for what a screen contains, this file for how screens chain.
Each flow diagram exists as mermaid + drawio + svg + png under `/15-DIAGRAMS/`.

## 2. Registered flows

| Diagram | Family | Screens chained |
| --- | --- | --- |
| `D-SF-POS` | POS family | chooser, customer, demands, held bills, payment, receipt, session |
| `D-SF-PRODUCT` | Catalogue family | list, detail, pricing, bulk, barcodes, settings-catalog, fitment |
| `D-SF-SHELL` | Shell family | login, shell, search, palette, notifications, sync, conflicts, scan, my-work, dashboards |
| `D-SF-GRN` | Receiving family | PO list/detail, GRN, approvals, invoice matching, purchase returns, supplier compare |

## 3. Flow grammar

Flows forward on intent (scan -> resolve -> cart -> pay -> receipt) and sideways on context
(invoice -> payment -> receipt; PO -> receiving -> approval -> matching). Back flows preserve
state (resume returns the cart intact; sync centre returns to the originating list with
filters kept). Error flows never dead-end: a blocked step names the missing permission, the
failed validation or the offline state, and offers the next legal action.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
