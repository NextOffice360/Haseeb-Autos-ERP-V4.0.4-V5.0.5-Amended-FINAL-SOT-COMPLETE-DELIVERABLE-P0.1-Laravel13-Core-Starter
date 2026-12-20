# End-to-End Requirements Traceability Matrix (`DOCS/04-REQUIREMENTS/REQUIREMENTS_TRACEABILITY.md`)

Document ID: REQ-004
Version: 3.7.0
Status: Approved & Active
Owner: Product Governance & QA Architecture
Created: 2026-11-14
Last Updated: 2026-12-04
Last Modified By: Principal Full-Stack Architect
Category: 04-REQUIREMENTS / Traceability
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/01..04` (`v3.2-SOT` + `v3.3.5-SOT` Addenda)
Related Documents: `DOCS/00-INDEX/DOCUMENT_MAP.md`, `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`, `DOCS/09-AUDITS/SOT_ALIGNMENT_AUDIT.md`

---

## 1. Core Functional, UX & Architectural Requirements Traceability Matrix

| Requirement ID | PRD Reference | Requirement Summary | Production Routes | Implementation Source Files | Frontend / UX Status | Verification & Unit Test Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| **PRD-SHELL-01** | Doc 03 Part 3 (`§3.1–3.7`) | IDE Shell with 3-state Left Rail (`pinned`, `collapsed`, `hidden`), Right Inspector/AI Dock, Bottom Sync/Outbox Dock | `/app/*`, `/admin/*` | `src/components/shell/IdeShell.tsx`, `src/state/ErpContext.tsx` | **100% Implemented** | Playwright Desktop (`1440×900`) & Mobile (`390×844`) |
| **PRD-SHELL-02** | Doc 03 `§3.2`, v3.2 Pack | Browser/VS Code 20-Tab Workspace with Pin/Unpin, Close, Close Others, Close All Unpinned, Module Groups & Session Restore | `/app/*`, `/admin/*` | `src/components/shell/IdeShell.tsx`, `src/core/v32Workflows.ts` | **100% Implemented** | `v32Workflows.test.ts` + Playwright |
| **PRD-SHELL-03** | Doc 03 `§3.1`, v3.2 Pack | Resizable Split View with draggable divider (`25%`–`75%`), `localStorage` persistence (`ha_v3_split_ratio`), Swap Panes | `/app/*`, `/admin/*` | `src/components/shell/IdeShell.tsx` | **100% Implemented** | Playwright Split View verification |
| **PRD-ONB-01** | Doc 01 `§7.31` (`FR-SET-09`) | 6-Step First-Time Business Setup Wizard (`SCR-ONBOARD`) separated from `.env` server secrets (`D-49`) | `/onboarding`, `/app/onboarding` | `src/surfaces/main/OnboardingWizardView.tsx`, `MainErpSurface.tsx` | **100% Implemented** | `ADR-004` + TypeScript & Build Verification |
| **PRD-UI-01** | Doc 03 Part 4 & 20 | Guided Contextual Help: `<Tooltip>` (auto-dismiss on click/blur/scroll/Escape) + 4-section `<InfoHint>` | All Surfaces | `src/components/ui/EnterpriseUi.tsx` | **100% Implemented** | Playwright hover & click verification |
| **PRD-UI-02** | Doc 03 Part 5 | Enterprise `DataAwareTable` with 6-Tab Expandable Row Mini-Workspace, column resize/pin, saved views & CSV export | `/app/*`, `/admin/*` | `src/components/ui/DataAwareTable.tsx` | **100% Implemented** | Playwright row expansion check |
| **PRD-UI-03** | Doc 03 Part 6, v3.2 Pack | `<SearchableSelect>` (typeahead, custom values) & `<LocationCascadeFields>` (`Country → State → City → Postal Code`) | `/app/customers`, `/app/purchasing/*`, `/app/vendors/ecosystem` | `src/components/ui/EnterpriseUi.tsx`, `src/core/v32Workflows.ts` | **100% Implemented** | `v32Workflows.test.ts` |
| **PRD-SEC-01** | Doc 01 `§7.26`, Doc 02 | Fail-Closed Auth Gate (Password, 4-digit PIN, Mobile/Email OTP, 2-step Registration) + Terminal/POS Lock (`Alt+L`) | `/login`, `/admin/security` | `src/core/security.ts`, `src/components/auth/AuthAndLockGate.tsx` | **100% Implemented** | `security.test.ts` (21 tests) |
| **PRD-PRC-01** | Doc 01 `§7.22` | 8-Step Pricing Engine (`Base → Contract → Tier → Volume → Promo → Channel → Manual → GST → Rounding`) + Multi-UoM | `/app/pricing`, `/pos`, `/m/sales`, `/m/shop` | `src/core/pricing.ts` | **100% Implemented** | `erpLogic.test.ts` |
| **PRD-POS-01** | Doc 01 `§7.3` + App D, Doc 03 | 4-Region Counter POS Cockpit with 6 Modes, **8 Independent Named Carts**, `QTY*CODE` Scan, `MultiCustomerInvoiceModal`, F1–F12 shortcuts, Split Tender (`F9`), 58mm/80mm/A4 Print | `/pos`, `/pos/register`, `/pos/shifts` | `src/surfaces/pos/PosSurface.tsx`, `src/components/overlays/Overlays.tsx` | **WORKING / TESTED** | `erpLogic.test.ts` + Playwright POS flow |
| **PRD-INV-01** | Doc 01 `§7.4–7.5` | Multi-Warehouse Stock Ledger, Bin/Rack locations, FEFO Batches, Inter-Branch Transfers, Blind Stock Count variance posting | `/app/inventory/*`, `/m/inventory`, `/m/warehouse` | `src/core/inventory.ts`, `src/surfaces/main/CatalogAndInventoryViews.tsx` | **100% Implemented** | `erpLogic.test.ts` |
| **PRD-DEM-01** | Doc 01 `§7.9` | 8-State Customer Demand Lifecycle (`OPEN` → `FULFILLED` / `CANNOT_ARRANGE`) + 1-click PO conversion | `/app/demands`, `/m/orders`, `/m/shop` | `src/surfaces/main/SalesAndDemandsViews.tsx` | **100% Implemented** | Playwright Demand → PO flow |
| **PRD-PUR-01** | Doc 01 `§7.6–7.8` | Multi-Line Purchase Orders, GRN Receiving (short/damaged), 3-Way Invoice Match (`±2%`), Supplier Returns & Debit Notes | `/app/purchasing/*`, `/m/warehouse` | `src/surfaces/main/PurchasingAndCrmViews.tsx`, `src/core/crudHelpers.ts` | **100% Implemented** | `crudHelpers.test.ts` |
| **PRD-VCE-01** | Doc 01 v3.2 (`F-VCE-*`) | Multi-Vendor Marketplace Ecosystem: Vendor KYC, 3-Way Inventory Ownership, 10-Fee Settlement Engine | `/app/vendors/ecosystem`, `/vendor` | `src/surfaces/main/VendorEcosystemViews.tsx`, `src/core/v32Workflows.ts` | **100% Implemented** | `v32Workflows.test.ts` |
| **PRD-RMA-01** | Doc 01 v3.2 (`F-RMA-*`) | 4-Grade RMA Grading (`A_MINT`..`D_DAMAGED`), Restock Fee Calculator, Customer Self-Service RMA Workspace | `/app/sales/rma`, `/m/shop` | `src/surfaces/main/GovernanceAndAutomationViews.tsx`, `ShopPortalSurface.tsx` | **100% Implemented** | `v32Workflows.test.ts` |
| **PRD-WFA-01** | Doc 01 v3.2 (`F-WFA-*`) | Visual Workflow Automation Studio, SLA Breach Monitor, AI Governance Console, Multi-Currency FX, SaaS White-Label Center | `/admin/workflows`, `/admin/ai-governance`, `/admin/whitelabel` | `src/surfaces/main/GovernanceAndAutomationViews.tsx` | **100% Implemented** | `v32Workflows.test.ts` |
| **PRD-FIN-01** | Doc 01 `§7.12–7.14` | Chart of Accounts, Balanced Double-Entry Journals (`DR === CR`), FIFO 4-Bucket Ageing, Bank Rec, FBR IRIS Queue | `/app/finance/*`, `/m/customers` | `src/surfaces/main/FinanceAndAdminViews.tsx` | **100% Implemented** | `crudHelpers.test.ts` |
| **PRD-SHOP-01** | `SHOP_SURFACE_BOUNDARIES.md` | Isolated B2B Shopkeeper Portal (`/m/shop`): Auth Gate, `customerId` scoping, zero cost/margin leaks, inline Quick Basket Dock (`bottom-12`) | `/m/shop` | `src/surfaces/shop/ShopPortalSurface.tsx`, `src/core/rbac.ts` | **100% Implemented** | `erpLogic.test.ts` (`SSB-02`/`SSB-03`) + Playwright `390×844` |
| **PRD-MOB-01** | Doc 01 `§7.32` + Directive §2 | Dedicated 12-Route Native-Style Mobile Ecosystem (`/m/*`) & 8-Profile Smart Experience Switcher | `/m/*`, `/admin/devices` | `src/surfaces/mobile/MobileWorkspaceSurface.tsx`, `src/App.tsx` | **100% Implemented** | `ADR-005` + Build & TypeScript Verification |
| **PRD-LNG-01** | Doc 01 `Part 18.16` (`L-01`..`L-40`) | 4 Display Modes (`en`, `ur` RTL, `en_ur`, `en_ur_latn`), `<bdi dir="ltr">` code isolation, 6 Language Admin Screens | All Surfaces, `/admin/languages` | `src/core/i18n.ts`, `src/components/ui/BilingualText.tsx` | **100% Implemented** | Playwright RTL & Bilingual verification |
| **PRD-PWA-01** | Doc 01 `§7.32`, Doc 03 Part 8 | Offline-First Installable PWA (`vite-plugin-pwa 2.0`, `registerType: 'prompt'` Safe-Update Guard, Dexie 4 IndexedDB, Static `dist/` build) | All Surfaces | `vite.config.ts`, `src/core/offlineDb.ts`, `src/lib/pwaUpdateGuard.ts`, `src/components/ui/PWAInstallButton.tsx` | **WORKING / TESTED** | `npm run build` (`dist/sw.js`) + `pwaUpdateGuard` |
| **PRD-OPP-001** | Doc 01 App D, Doc 02 App C (`D-93`, `D-95`) | 10-Scope Owner Power Panel, Symmetric Server RBAC/ABAC Masking, Dynamic Custom Field Builder (`6` types) & Draft/Publish/Rollback | `/app/settings/power-panel`, `/admin/policies` | `src/core/ownerPowerPanel.ts`, `OwnerPowerPanelView.tsx`, `CustomFieldsSection.tsx`, `server.ts` | **WORKING** *(3 extra field types `NEEDS ENHANCEMENT`)* | `ownerPowerPanel.test.ts` + Playwright |
| **PRD-THM-003** | Doc 01 App D, Doc 03 App B (`D-94`) | `HBC Branded Enterprise` Experience Theme (6 Single-Plane Context-Aware Screens, `HbcContextDock`, Chrome Tabs) & Live Typography Studio | `/app/*`, `/app/settings/themes` | `themes/hbc-branded-enterprise/*`, `src/core/typographyStudio.ts`, `TypographyStudioPanel.tsx` | **WORKING / TESTED** | `typographyStudio.test.ts` + Playwright Desktop/Dark/Mobile |
| **PRD-MKT-004** | Doc 01 App D | Marketplace Reverse-Pricing Profitability Engine across 10 Channels | `/app/channels`, `/app/pricing` | `src/core/reversePricing.ts`, `MarketplaceReversePricingWidget.tsx` | **WORKING / TESTED** | `reversePricing.test.ts` |
| **PRD-MOB-005** | Doc 01 App D, Doc 03 App B (`D-96`) | Configurable Native Expandable Floating Bottom Tab Bar (`LazyMotion` + Tailwind) + Preserved Classic Fixed Bar Admin/Staff Switcher | `/m/*`, `/m/field-sales`, `/m/warehouse`, `/app/settings/devices` | `src/core/mobileBottomBar.ts`, `ExpandableBottomTabBar.tsx`, `MobileBottomBarAdminCard.tsx`, `MobileWorkspaceSurface.tsx`, `FieldSalesSurface.tsx`, `WarehouseSurface.tsx` | **WORKING / TESTED** | `mobileBottomBar.test.ts` + Playwright `390×844` & `1440×900` |
| **PRD-AUD-006** | Doc 01 App D, Doc 03 App B | Calibrated WebAudio SFX Studio (`0–100%` Master Gain + Ambient Pluck Loop) & Centralized Status Colors | `/app/settings`, All Surfaces | `src/core/audioStudio.ts`, `src/core/uiRuntimePrefs.ts` | **WORKING** *(custom audio upload `NEEDS ENHANCEMENT`)* | `audioStudio.test.ts` |
| **PRD-OVL-007** | Doc 01 App D, Doc 03 App B (`D-97`, `D-98`) | Centralized Capture-Phase LIFO Overlay Dismissal (`src/lib/dismiss.ts`), `ContextualActionMenu`, SVG `<BrandIcons />` & `<ContactQuickBar />` | All Surfaces | `src/lib/dismiss.ts`, `ContextualActionMenu.tsx`, `BrandIcons.tsx`, `ResizablePanel.tsx` | **WORKING / TESTED** | `dismiss.test.ts` + Playwright |
| **PRD-AI-008** | Doc 01 App D, Doc 02 App C, Doc 03 App B | Context-Aware Staged AI Modal (`Generate -> Preview -> Edit -> Compare -> Approve -> Apply`) & OpenRouter-Inspired BI (`D-83` Table Toggle) | `/app/dashboard`, `/app/reports`, All Surfaces | `ContextualAiModal.tsx`, `EnterpriseAnalyticsChart.tsx`, `src/core/analytics.ts` | **WORKING / TESTED** | `analytics.test.ts` + Playwright |
| **PRD-DEMO-009** | Doc 01 App D, Doc 04 App C | Standalone `file://` Offline Static Demo HTML + Pure-Node Downloadable ZIP Archive (`/api/demo/download`) | `/prototypes/*`, `/api/demo/download` | `scripts/build-static-demo.mjs`, `server.ts`, `HbcBrandedShell.tsx`, `IdeShell.tsx`, `FinanceAndAdminViews.tsx` | **WORKING / TESTED** | `npm run build:demo` + ZIP CRC audit + Playwright `file://` |

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-14 | 3.2.0 | Initial `/REQUIREMENTS_TRACEABILITY.md` created. |
| 2026-11-15 | 3.5.0 | Merged with `/MASTER_PRD_ENHANCEMENT_AND_FEATURE_TRACEABILITY.md`. |
| 2026-11-15 | 3.6.0 | Standardized into `DOCS/04-REQUIREMENTS/REQUIREMENTS_TRACEABILITY.md` with production URLs and Rule 5 metadata header. |
| 2026-12-04 | 3.7.0 | Added full traceability rows for `v3.3.5-SOT` Owner Modernization requirements (`PRD-OPP-001` through `PRD-DEMO-009`, `RAW-21`–`RAW-24`) and updated `PRD-POS-01` & `PRD-PWA-01`. |
