# Document Metadata
Document ID: DOC-REQ-002
Title: Platform Feature Registry (Multi-Surface Domain Catalog & 5-Tier Classification)
Category: Requirements & Traceability
Owner: Product Governance Lead / ERP Domain Architect
Status: Active
Version: 5.3.0
Created Date: 2026-04-11
Last Updated: 2026-12-04
Related Documents: DOC-REQ-001, DOC-REQ-003, DOC-REQ-004, DOC-IMP-003

---

# Platform Feature Registry

## 1. Feature Registry Across All Operational Surfaces

| Feature ID | Feature Name | 5-Tier Classification | Primary Surface & Route(s) | Implementation Status | Governing Requirement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FTR-CAT-01** | 3-Tier Multi-UOM Product Catalog (`Base Unit`, `Inner Pack`, `Master Carton`) | Original SOT Requirement | `/app/products`, `/m/products`, `/m/shop` | **100% Active** | `REQ-DOM-001` |
| **FTR-CAT-02** | Customer Tier Pricing (`Retail`, `Wholesale`, `VIP`, `Distributor`) & Volume Breaks | Original SOT Requirement | `/app/products`, `/app/sales`, `/m/shop` | **100% Active** | `REQ-DOM-001` |
| **FTR-INV-01** | FEFO Batch/Lot Expiry Tracking & Quarantine Controls | Original SOT Requirement | `/app/inventory`, `/m/inventory` | **100% Active** | `REQ-DOM-001` |
| **FTR-WMS-01** | Mobile & Desktop WMS (GRN Receiving, Wave Picking, Cycle Stocktake, Transfers) | Original SOT Requirement | `/app/warehouse`, `/m/warehouse`, `/m/receiving`, `/m/picking`, `/m/stocktake`, `/m/transfers` | **100% Active** | `REQ-MOB-003` |
| **FTR-SAL-01** | Wholesale Order-to-Cash, Credit Limit Hold & Supervisor Approval Queue | Original SOT Requirement | `/app/sales`, `/app/approvals`, `/m/orders`, `/m/sales`, `/m/approvals` | **100% Active** | `REQ-DOM-001` |
| **FTR-DEL-01** | Mobile Delivery Route Manifest, Dispatch Status & Proof of Delivery (POD) | Addition | `/m/delivery`, `/m/orders`, `/app/warehouse` | **100% Active** | `REQ-MOB-003` |
| **FTR-POS-01** | High-Speed Touch POS Register, Multi-UOM Switching, Split Tender & Shift Z-Report | Original SOT Requirement | `/pos`, `/pos/register`, `/pos/shifts`, `/m/pos` | **100% Active** | `REQ-DOM-001` |
| **FTR-SHP-01** | B2B Trade Customer Storefront with Unified Product Cards & `bottom-[60px]` Quick Basket Dock | Enhancement | `/m/shop` | **100% Active** | `REQ-MOB-001`, `REQ-MOB-002` |
| **FTR-CHT-01** | Full-Width Support Chat with Auto-Formatted Tables/Cards/Timelines & Hidden Basket | Enhancement | `/m/shop` (Support Tab), `/app/dashboard` | **100% Active** | `REQ-UI-001`, `REQ-UI-002` |
| **FTR-SEC-01** | Dynamic RBAC & Field-Level Visibility Policy Masking Studio | Original SOT Requirement | `/admin/policies`, `/admin/roles`, All Surfaces | **100% Active** | `REQ-SEC-001` |
| **FTR-TEN-01** | Multi-Tenant Context Switcher (`TENANT-001`..`004`), Quotas & `business_id`-Scoped Persistence (`D-35`) | Original SOT Requirement | `/admin/tenants`, `src/state/ErpContext.tsx`, `app/Http/Middleware/TenantScopeMiddleware.php` | **100% Active** | `REQ-ARC-002` |
| **FTR-DEV-01** | 5-Mode Adaptive & Admin-Configurable Device Experience (`Desktop`, `Mobile`, `Tablet`, `Kiosk`, `POS`) | Addition | `/admin/settings`, `/m/settings`, `DeviceRouterGuard` | **100% Active** | `REQ-ARC-008` |
| **FTR-PRT-01** | Multi-Format Print Studio (`80mm Thermal`, `A4 Invoice`, `Delivery Note`, `Picklist`, `Labels`) | Enhancement | `/app/print-center`, `/pos/*`, `/m/*` | **100% Active** | `REQ-PRT-001` |
| **FTR-GOV-01** | 10-Pillar `DOCS/` Repository + 8-File Root Governance Command Center + Static Prototype Preservation | Addition | `/`, `/DOCS/*`, `/prototypes/`, `/exports/` | **100% Active** | `REQ-GOV-001`..`003` |
| **FTR-PWR-01** | 10-Scope Owner Power Panel, Server RBAC/ABAC Masking, Custom Field Builder (`6` types) & Draft/Publish/Rollback | Addition | `/app/settings/power-panel`, `src/core/ownerPowerPanel.ts`, `server.ts` | **WORKING / TESTED** *(3 field types `file`/`image`/`calculated` `NEEDS ENHANCEMENT`)* | `REQ-OPP-001` |
| **FTR-EXP-01** | `HBC Branded Enterprise` Experience Theme (6 Context-Aware Single-Plane Screens, Live `HbcContextDock`, Chrome Tabs, `--brand-crimson` Tokens) | Addition | `/themes/hbc-branded-enterprise/*`, `src/themes/themePacks.ts` | **WORKING / TESTED** | `REQ-THM-003` |
| **FTR-TYP-01** | Live Typography & Readability Studio (`11.5px` Floor, Desktop/Mobile/Table/Label/Urdu RTL Sliders, Dark Compensation, JSON Export) | Addition | `/app/settings/themes` (Sub-Tab 6), `src/core/typographyStudio.ts`, `TypographyStudioPanel.tsx` | **WORKING / TESTED** | `REQ-THM-003` |
| **FTR-AUD-01** | Calibrated WebAudio SFX Studio (`0–100%` Gain Curve + Ambient Pluck Loop) & Centralized LIFO Overlay Dismissal (`src/lib/dismiss.ts`) | Enhancement | `/app/settings`, `src/core/audioStudio.ts`, `src/lib/dismiss.ts` | **WORKING / TESTED** *(Custom audio file upload/playlist `NEEDS ENHANCEMENT`)* | `REQ-AUD-006`, `REQ-OVL-007` |
| **FTR-TBL-01** | Enterprise `DataAwareTable` (`@tanstack/react-table 9.3.1`: Multi-Sort, Drag Reorder, Auto-Fit, Group By Subtotals, Range Select, Bulk/Inline Edit, Custom Fields) | Enhancement | `src/components/ui/DataAwareTable.tsx` | **WORKING / TESTED** | `REQ-OVL-007` |
| **FTR-POS-02** | 8 Independent Named POS Carts, `QTY*CODE` Multiplier Scan, `MultiCustomerInvoiceModal` & Return/Void Safeguards | Enhancement | `/pos/*`, `src/surfaces/pos/PosSurface.tsx` | **WORKING / TESTED** | `REQ-OVL-007` |
| **FTR-BI-01** | Marketplace Reverse-Pricing Profitability Engine (10 Channels) & OpenRouter-Inspired Interactive BI (`EnterpriseAnalyticsChart` + `D-83` Table Toggle) | Addition | `/app/channels`, `/app/reports`, `src/core/reversePricing.ts`, `src/core/analytics.ts` | **WORKING / TESTED** | `REQ-MKT-004`, `REQ-AI-008` |
| **FTR-AI-02** | Context-Aware Staged AI Proposals (`ContextualAiModal`: Generate → Preview → Edit → Compare → Approve → Apply, Server `/api/ai/*` Isolation) | Enhancement | `src/components/overlays/ContextualAiModal.tsx`, All Surfaces | **WORKING / TESTED** | `REQ-AI-008` |
| **FTR-MOB-02** | Configurable Native Expandable Floating Bottom Tab Bar (`LazyMotion` + Tailwind) + Preserved Classic Fixed Bar Toggle in Admin Panel & `/m/settings` | Enhancement | `/m/*`, `/m/field-sales`, `/m/warehouse`, `/app/settings/devices`, `ExpandableBottomTabBar.tsx` | **WORKING / TESTED** | `REQ-MOB-005` |
| **FTR-PWA-02** | Active-Cart PWA Safe-Update Guard (`registerType: 'prompt'`) & Standalone Offline `file://` Static Demo HTML + Downloadable ZIP (`/api/demo/download`) | Enhancement | `src/lib/pwaUpdateGuard.ts`, `scripts/build-static-demo.mjs`, `/prototypes/` | **WORKING / TESTED** | `REQ-MOB-005`, `REQ-DEMO-009` |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-11` | ERP Domain Architect | Initial feature catalog in `PRD_ENHANCEMENT_AND_FEATURE_TRACEABILITY.md`. |
| `4.0.0` | `2026-04-12` | ERP Domain Architect | Standardized into `DOCS/04-REQUIREMENTS/FEATURE_REGISTRY.md`. |
| `5.0.0` | `2026-04-12` | ERP Domain Architect | Added 5-Tier Classification column and registered `FTR-DEL-01`, `FTR-DEV-01`, and `FTR-GOV-01`. |
| `5.1.0` | `2026-11-21` | Principal Architect | Reconciled `FTR-TEN-01` file references to `src/state/ErpContext.tsx`, `app/Http/Middleware/TenantScopeMiddleware.php`, and `business_id` (`D-35`). |
| `5.2.0` | `2026-12-02` | Principal Architect | Registered `v3.3.5-SOT` modernization features (`FTR-PWR-01`, `FTR-EXP-01`, `FTR-AUD-01`, `FTR-TBL-01`, `FTR-POS-02`, `FTR-BI-01`, `FTR-PWA-02`). |
| `5.3.0` | `2026-12-04` | Principal Full-Stack Architect | Upgraded verified `v3.3.5-SOT` features from `In Progress` to `WORKING / TESTED` with explicit `NEEDS ENHANCEMENT` notes and registered `FTR-TYP-01`, `FTR-AI-02`, and `FTR-MOB-02` (`RAW-22`, `RAW-23`, `RAW-24`). |
