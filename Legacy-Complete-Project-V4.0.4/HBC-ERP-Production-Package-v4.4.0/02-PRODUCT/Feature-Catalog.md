# Document Metadata
Document ID: DOC-PROD-002
Title: Feature Catalog
Category: 02-PRODUCT / Features
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-PROD-001, DOC-PROD-003

---
# Feature Catalog

## 1. Verified platform features (FTR register)

| ID | Feature | Class | Surface + routes | Status |
| --- | --- | --- | --- | --- |
| FTR-CAT-01 | 3-Tier Multi-UOM Product Catalog (Base Unit, Inner Pack, Master Carton) | Original SOT Requirement | /app/products, /m/products, /m/shop | 100% Active |
| FTR-CAT-02 | Customer Tier Pricing (Retail, Wholesale, VIP, Distributor) & Volume Breaks | Original SOT Requirement | /app/products, /app/sales, /m/shop | 100% Active |
| FTR-INV-01 | FEFO Batch/Lot Expiry Tracking & Quarantine Controls | Original SOT Requirement | /app/inventory, /m/inventory | 100% Active |
| FTR-WMS-01 | Mobile & Desktop WMS (GRN Receiving, Wave Picking, Cycle Stocktake, Transfers) | Original SOT Requirement | /app/warehouse, /m/warehouse, /m/receiving, /m/picking, /m/stocktake, /m/transfers | 100% Active |
| FTR-SAL-01 | Wholesale Order-to-Cash, Credit Limit Hold & Supervisor Approval Queue | Original SOT Requirement | /app/sales, /app/approvals, /m/orders, /m/sales, /m/approvals | 100% Active |
| FTR-DEL-01 | Mobile Delivery Route Manifest, Dispatch Status & Proof of Delivery (POD) | Addition | /m/delivery, /m/orders, /app/warehouse | 100% Active |
| FTR-POS-01 | High-Speed Touch POS Register, Multi-UOM Switching, Split Tender & Shift Z-Report | Original SOT Requirement | /pos, /pos/register, /pos/shifts, /m/pos | 100% Active |
| FTR-SHP-01 | B2B Trade Customer Storefront with Unified Product Cards & bottom-[60px] Quick Basket Dock | Enhancement | /m/shop | 100% Active |
| FTR-CHT-01 | Full-Width Support Chat with Auto-Formatted Tables/Cards/Timelines & Hidden Basket | Enhancement | /m/shop (Support Tab), /app/dashboard | 100% Active |
| FTR-SEC-01 | Dynamic RBAC & Field-Level Visibility Policy Masking Studio | Original SOT Requirement | /admin/policies, /admin/roles, All Surfaces | 100% Active |
| FTR-TEN-01 | Multi-Tenant Context Switcher (TENANT-001..004), Quotas & business_id-Scoped Persistence (D-35) | Original SOT Requirement | /admin/tenants, src/state/ErpContext.tsx, app/Http/Middleware/TenantScopeMiddleware.php | 100% Active |
| FTR-DEV-01 | 5-Mode Adaptive & Admin-Configurable Device Experience (Desktop, Mobile, Tablet, Kiosk, POS) | Addition | /admin/settings, /m/settings, DeviceRouterGuard | 100% Active |
| FTR-PRT-01 | Multi-Format Print Studio (80mm Thermal, A4 Invoice, Delivery Note, Picklist, Labels) | Enhancement | /app/print-center, /pos/, /m/ | 100% Active |
| FTR-GOV-01 | 10-Pillar DOCS/ Repository + 8-File Root Governance Command Center + Static Prototype Preservation | Addition | /, /DOCS/, /prototypes/, /exports/ | 100% Active |
| FTR-PWR-01 | 10-Scope Owner Power Panel, Server RBAC/ABAC Masking, Custom Field Builder (6 types) & Draft/Publish/Rollback | Addition | /app/settings/power-panel, src/core/ownerPowerPanel.ts, server.ts | WORKING / TESTED (3 field types file/image/calculated NEEDS ENHANCEMENT) |
| FTR-EXP-01 | HBC Branded Enterprise Experience Theme (6 Context-Aware Single-Plane Screens, Live HbcContextDock, Chrome Tabs, --brand-crimson Tokens) | Addition | /themes/hbc-branded-enterprise/, src/themes/themePacks.ts | WORKING / TESTED |
| FTR-TYP-01 | Live Typography & Readability Studio (Metadata Floor 11.5px; Body Floors 16px Mobile / 14px Desktop; Desktop/Mobile/Table/Label/Urdu RTL Sliders, Dark Compensation, JSON Export) | Addition | /app/settings/themes (Sub-Tab 6), src/core/typographyStudio.ts, TypographyStudioPanel.tsx | WORKING / TESTED |
| FTR-AUD-01 | Calibrated WebAudio SFX Studio (0–100% Gain Curve + Ambient Pluck Loop) & Centralized LIFO Overlay Dismissal (src/lib/dismiss.ts) | Enhancement | /app/settings, src/core/audioStudio.ts, src/lib/dismiss.ts | WORKING / TESTED (Custom audio file upload/playlist NEEDS ENHANCEMENT) |
| FTR-TBL-01 | Enterprise DataAwareTable (@tanstack/react-table 9.3.1: Multi-Sort, Drag Reorder, Auto-Fit, Group By Subtotals, Range Select, Bulk/Inline Edit, Custom Fields) | Enhancement | src/components/ui/DataAwareTable.tsx | WORKING / TESTED |
| FTR-POS-02 | 8 Independent Named POS Carts, QTYCODE Multiplier Scan, MultiCustomerInvoiceModal & Return/Void Safeguards | Enhancement | /pos/, src/surfaces/pos/PosSurface.tsx | WORKING / TESTED |
| FTR-BI-01 | Marketplace Reverse-Pricing Profitability Engine (10 Channels) & OpenRouter-Inspired Interactive BI (EnterpriseAnalyticsChart + D-83 Table Toggle) | Addition | /app/channels, /app/reports, src/core/reversePricing.ts, src/core/analytics.ts | WORKING / TESTED |
| FTR-AI-02 | Context-Aware Staged AI Proposals (ContextualAiModal: Generate → Preview → Edit → Compare → Approve → Apply, Server /api/ai/ Isolation) | Enhancement | src/components/overlays/ContextualAiModal.tsx, All Surfaces | WORKING / TESTED |
| FTR-MOB-02 | Configurable Native Expandable Floating Bottom Tab Bar (LazyMotion + Tailwind) + Preserved Classic Fixed Bar Toggle in Admin Panel & /m/settings | Enhancement | /m/, /m/field-sales, /m/warehouse, /app/settings/devices, ExpandableBottomTabBar.tsx | WORKING / TESTED |
| FTR-PWA-02 | Active-Cart PWA Safe-Update Guard (registerType: 'prompt') & Standalone Offline file:// Static Demo HTML + Downloadable ZIP (/api/demo/download) | Enhancement | src/lib/pwaUpdateGuard.ts, scripts/build-static-demo.mjs, /prototypes/ | WORKING / TESTED |

## 2. Feature families (362 rows, verbatim in Master-PRD Appendix B)

The `FR-<FAMILY>-nn` register carries all 362 features. Family codes: `ACC` (8), `ACR` (2), `AI` (11), `API` (5), `CAT` (12), `CRM` (7), `CUS` (10), `DASH` (12), `DAT` (5), `DEM` (15), `DOC` (8), `DOM` (5), `EXT` (4), `FLD` (9), `FX` (3), `GRW` (9), `INV` (12), `LNG` (6), `LOG` (6), `MSG` (8), `NFR` (7), `OFF` (15), `ORD` (7), `PAY` (10), `PLG` (8), `POS` (17), `PRN` (6), `PUR` (12), `PWA` (4), `RPT` (6), `SAL` (9), `SEC` (8), `SET` (12), `SHELL` (22), `SLA` (4), `SURF` (4), `TAX` (5), `TSK` (5), `UNI` (4), `VCE` (30), `WFE` (6), `WL` (4).
Every row states its surface and route, so the Screen Catalog can cite features and the
traceability chain stays closed: requirement -> feature -> screen -> endpoint -> table.

## 3. Implementation status honesty

Statuses come from the verified registry, not wishes: **100% Active**, **WORKING / TESTED**,
**NEEDS ENHANCEMENT** and **PLANNED** are separate values and stay separate. Known open
sub-gaps at consolidation: `file`/`image`/`calculated` custom field types, custom SFX track
upload, and the table-registry dedup (179 active vs 214 canonical) pending sign-off.

## 4. Report Catalog (mandated)

| ID | Report | Audience | Data source | Columns | Filters | Charts | Exports | Scheduling / distribution |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RPT-01 | Owner KPI dashboard | Owner, Manager, Accountant | fact tables + rollups | Sales, GP, discounts, returns, tax, cash, receivables, payables | Date + compare, branch, category | Revenue trend, sales vs purchases, category mix, payment mix | CSV/XLSX/PDF | Every card drill-through |
| RPT-02 | Sales by product / category / customer | Owner, Manager | sales invoices + lines | Qty, value, margin (permissioned), returns | Date range, branch, level | Top-N bar + trend | CSV/XLSX | Scheduled export |
| RPT-03 | Inventory health | Owner, Manager, Warehouse | stock levels + movements | On hand, reserved, reorder, expiry (FEFO), dead stock | Location, category, ABC | Stock aging chart | CSV/XLSX | Replenishment feed |
| RPT-04 | Cash and bank | Owner, Accountant | cash sessions + journals | Openings, takings, expenses, bank lines | Session, branch, account | Cash flow line | PDF/CSV | Daily close |
| RPT-05 | Customer statements + aging | Owner, Accountant, Customer | invoices + payments | Balance, 30/60/90 buckets, demands | Customer class, branch | Aging bars | PDF (branded) | WhatsApp/email distribution |
| RPT-06 | Supplier performance | Owner, Purchaser | POs + GRNs + supplier invoices | Fill rate, lead time, discrepancy rate | Supplier, period | Comparison table | CSV | Quarterly review |
| RPT-07 | Van settlement variance | Owner, Manager | SIV + returns + EOD counts | Issued, sold, returned, damaged, expected vs counted | Route, date, salesman | Variance flags | PDF | Signed at settlement |
| RPT-08 | Channel profitability | Owner, Marketing | channel orders + reverse pricing | Fees, commissions, net margin per channel | Channel, period | Stacked contribution | CSV/XLSX | Marketplace ops |
| RPT-09 | Audit + access review | Owner, Auditor | audit log + break-glass rows | Actions, actors, entities, overrides | Actor, entity, date | Override heat list | CSV | Monthly governance |
| RPT-10 | Fiscal submission status | Owner, Accountant | fiscal queue | Submitted, cleared, rejected with codes | Period, branch | Rejection Pareto | CSV | Compliance cycle |

Every report inherits the platform rules: permission-filtered columns (margin only for
permitted roles), tenant + branch scoping, ULID-correlated drill-through to the source
document, and export via the print studio (80mm thermal, A4, PDF, CSV, XLSX).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
