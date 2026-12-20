# Document Metadata
Document ID: DOC-UX-002
Title: Operational Workflow Decision Log
Category: UX, UI & Workflow Design
Owner: Principal Product Designer / ERP Domain Lead
Status: Active
Version: 2.0.0
Created Date: 2026-04-06
Last Updated: 2026-04-12
Related Documents: DOC-UX-001, DOC-UX-003, DOC-GOV-005

---

# Operational Workflow Decision Log

## 1. End-to-End Validated ERP Workflows

| Workflow ID | Workflow Name | Primary Surface(s) | Validated State Transitions | Key Guardrails & Business Rules |
| :--- | :--- | :--- | :--- | :--- |
| **WFL-001** | **Multi-UOM Wholesale Order-to-Cash** | `/app/sales`, `/m/shop`, `/m/orders` | `DRAFT -> SUBMITTED -> CREDIT_HOLD / APPROVED -> PICKING -> DISPATCHED -> INVOICED -> PAID` | Automatically converts `Unit`, `Inner Pack`, and `Master Carton` quantities into base inventory reservations (`FEFO`) and validates customer credit exposure before approval. |
| **WFL-002** | **Credit Limit Override & Supervisor Approval** | `/app/approvals`, `/m/approvals` | `PENDING_APPROVAL -> APPROVED / REJECTED` | Orders exceeding `creditLimit` or minimum margin thresholds route to Supervisor Approval Queue with one-tap approve/reject and mandatory audit reason code. |
| **WFL-003** | **Procure-to-Pay & GRN Lot Receiving** | `/app/purchasing`, `/m/receiving` | `PO_ISSUED -> PARTIAL_GRN / FULL_GRN -> LOT_ASSIGNED -> STOCK_POSTED` | Enforces mandatory batch/lot number and expiry date entry on perishable SKUs before stock ledger increment. |
| **WFL-004** | **Warehouse Wave Picking & Bin Dispatch** | `/app/warehouse`, `/m/picking` | `PICK_ASSIGNED -> IN_PROGRESS -> PICK_VERIFIED -> PACKED` | Directs warehouse staff to pick earliest-expiring lot (`FEFO`) first and supports barcode scan verification on mobile (`/m/picking`). |
| **WFL-005** | **POS Shift Open, Split Tender & Z-Report Close** | `/pos/register`, `/pos/shifts`, `/m/pos` | `SHIFT_OPEN -> SALE_COMPLETED -> CASH_DROP -> Z_REPORT_RECONCILED` | Locks register until opening float is declared; supports split tender (Cash + Card + On-Account) and prints 80mm thermal receipt. |
| **WFL-006** | **Field Van Sales & Debt Collection** | `/m/customers`, `/m/collections`, `/m/invoices` | `INVOICE_OPEN -> PARTIAL_COLLECTED / SETTLED -> RECEIPT_ISSUED` | Allows field reps on `/m/collections` to record cash/cheque/transfer payments against open customer invoices and generate mobile thermal receipts. |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-06` | ERP Domain Lead | Initial `WORKFLOW_DECISION_LOG.md` created in root. |
| `2.0.0` | `2026-04-12` | ERP Domain Lead | Migrated to `DOCS/07-UX-UI/WORKFLOW_DECISION_LOG.md` with `/app/*`, `/pos/*`, and `/m/*` workflow mappings. |
