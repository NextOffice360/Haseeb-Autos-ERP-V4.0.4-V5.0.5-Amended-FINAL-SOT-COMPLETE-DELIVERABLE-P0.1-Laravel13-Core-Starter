# Document Metadata
Document ID: DOC-PRD-003
Title: Future Feature Backlog & Innovation Pipeline
Category: Product Strategy & Roadmap
Owner: Chief Product Officer / Engineering Lead
Status: Active
Version: 2.1.0
Created Date: 2026-04-10
Last Updated: 2026-11-21
Related Documents: DOC-PRD-001, DOC-REQ-005, DOC-UX-001

---

# Future Feature Backlog & Innovation Pipeline

## 1. Prioritized Future Feature Backlog (Post-Prototype Horizons 2–4)

| Backlog ID | Feature Title | Target Surface | Target Horizon | Business Value | Current Prototype Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BKL-001** | **Live PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` Persistence Cutover** | Backend (`/api/v1/*`, OpenAPI `3.1.0`) | Horizon 2 (`P4`–`P6`) | Replaces temporary `server.ts` simulator with ACID relational persistence (`179` tables, 3-engine CI portable across MariaDB `10.11`, MySQL `8.4 LTS`, PostgreSQL `16`) + optional `D-33` Google Fallback. | Root Laravel `13.x` 15-module scaffold (`/app/Modules/*`) & `business_id` middleware ready. |
| **BKL-002** | **Direct WebUSB / Bluetooth ESC-POS Thermal Printing** | `/pos/*`, `/m/pos`, `/m/collections` | Horizon 3 | Streams raw ESC/POS bytes directly to 80mm thermal printers without browser print dialog. | Browser CSS `@media print` 80mm engine active (`100%`). |
| **BKL-003** | **Multi-Draft B2B Shopping Baskets** | `/m/shop` | Horizon 3 | Allows wholesale buyers to maintain separate draft baskets (e.g., Weekly Dry Goods vs. Urgent Cold Chain). | Single persistent Quick Basket Manager active (`100%`). |
| **BKL-004** | **Live ZATCA Phase 2 / Regional Fiscal Cryptographic Signing** | `/app/accounting`, `/pos/*` | Horizon 3 | Real-time XML UBL 2.1 cryptographic stamp and government portal clearance. | Simulated TLV QR & fiscal hash generator active (`100%`). |
| **BKL-005** | **Automated Route Optimization & Van Load Manifests** | `/app/warehouse`, `/m/orders` | Horizon 4 | Sequences multi-drop wholesale delivery stops by vehicle weight/volume capacity and cold-chain windows. | Delivery route tags & dispatch status active (`75%`). |
| **BKL-006** | **Predictive FEFO Markdown & Replenishment Engine** | `/app/purchasing`, `/app/inventory` | Horizon 4 | Automatically recommends promotional price breaks on lots approaching 30-day expiry window. | Expiry alerts & promo pricing active (`80%`). |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-10` | Chief Product Officer | Initial backlog in `04_GAP_ANALYSIS_AND_REMAINING_BACKLOG.md` and `TODO.md`. |
| `2.0.0` | `2026-04-12` | Chief Product Officer | Consolidated into `DOCS/08-PRODUCT/FUTURE_FEATURE_BACKLOG.md`. |
| `2.1.0` | `2026-11-21` | Principal Architect | Reconciled `BKL-001` with `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`: PHP `8.4`, Laravel `13.x`, MariaDB `10.11.19` 3-engine portability, `/api/v1/*`). |
