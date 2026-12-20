# Document Metadata
Document ID: DOC-WKL-003
Title: Cross-Functional Product & Engineering Decision Log
Category: Worklogs & Engineering History
Owner: Chief Architect / Product Governance Lead
Status: Active
Version: 3.1.0
Created Date: 2026-04-05
Last Updated: 2026-12-04
Related Documents: DOC-ARC-001, DOC-ADR-000, DOC-UX-001, DOC-UX-002, PROJECT_STATUS.md

---

# Cross-Functional Product & Engineering Decision Log

## 1. Master Decision Register

| Decision ID | Date | Domain | Decision Summary | Governing Artifact | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DEC-001** | `2026-04-05` | UI/UX | Remove nested window-inside-window chat containers; enforce full-width responsive chat layout with auto-detected response formats (Tables, Cards, Timelines, Paragraphs). | `DOC-UX-001` | Approved & Verified |
| **DEC-002** | `2026-04-05` | UI/UX | Hide Basket/Cart summary dock when viewing Customer Support Chat screen so conversation has 100% viewport focus. | `DOC-UX-001` | Approved & Verified |
| **DEC-003** | `2026-04-06` | Security / RBAC | Enforce dynamic role-based and policy-based field masking (`costPrice`, `profitMargin`, `creditLimit`, `taxBreakdown`, `auditLogs`, `warehouseStockLevels`) across UI, exports, and print templates. | `DOC-REQ-001` | Approved & Verified |
| **DEC-004** | `2026-04-07` | Print Engine | Standardize multi-format print modal supporting 80mm thermal receipts, A4 tax invoices, delivery notes, picklists, and barcode labels with Print/Preview/PDF/HTML toggles. | `DOC-UX-001` | Approved & Verified |
| **DEC-005** | `2026-04-10` | Mobile PWA UX | Anchor Quick Basket Manager dock at `bottom-[60px]` directly above the 60px mobile bottom navigation dock with collapsible drawer and full unit/pack breakdown. | `DOC-UX-001` | Approved & Verified |
| **DEC-006** | `2026-04-10` | Mobile PWA UX | Unify product card visual hierarchy and controls across `/m/shop` Overview, Catalog, Offers, and Reorder tabs. | `DOC-UX-001` | Approved & Verified |
| **DEC-007** | `2026-04-12` *(Reconciled `2026-11-21`)* | Architecture | Designate `server.ts` (Node.js/Express) as Category A AI Studio Preview Simulator only; preserve **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19`** (3-engine CI portability: MariaDB `10.11` / MySQL `8.4 LTS` / PostgreSQL `16`) at repo root `/app/Modules/*` as sole authoritative production backend (`ADR-001`, `ADR-002`), alongside optional `D-33` Google Apps Script + Sheets production continuity fallback (`/deploy/fallback/`). | `DOC-ADR-001`, `DOC-ADR-002` | Approved & Enforced |
| **DEC-008** | `2026-04-12` *(Upgraded `2026-11-21`)* | Routing | Enforce canonical History API production route families (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/m/*`) with typed entity/query deep links and automatic `replaceState` upgrades for legacy `#/...` & short aliases (`ADR-003` v5.0). | `DOC-ADR-003` | Approved & Verified |
| **DEC-009** | `2026-04-12` *(Reconciled `2026-11-21`)* | Multi-Tenancy | Enforce `business_id` (`X-Business-Id`, `X-Branch-Id`, `D-35`) tenant partitioning across `src/state/ErpContext.tsx`, `server.ts`, and Laravel 13.x middleware/migrations in `/app/Modules/*` & `/database/migrations/*` (`ADR-004`). | `DOC-ADR-004` | Approved & Verified |
| **DEC-010** | `2026-04-12` | Device & Surface | Separate `/m/shop` (B2B Trade Customer Ordering Portal) from `/m/*` (Internal Staff Mobile ERP) and enforce `DeviceRouterGuard` (`ADR-006`, `ADR-007`). | `DOC-ADR-006`, `DOC-ADR-007` | Approved & Verified |
| **DEC-011** | `2026-04-12` | Governance | Prohibit root-level `.md` sprawl; mandate 10-pillar `DOCS/` structure with metadata headers, revision tables, and consolidation provenance (`Rules 1–11`). | `DOC-GOV-004` | Approved & Verified |
| **DEC-012** | `2026-11-21` | Stack & SOT Alignment | Lock all repository documentation and `composer.json` to `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`, `D-01`–`D-92`): React `19` + Vite `8` + TanStack Router `1.x`/Query `5`/Table `v9` (`AG Grid` rejected, `D-05`) + Dexie `4`/SQLite (`D-07`, zero tokens in browser storage `D-15`) + Capacitor `8.6` / Tauri `2.12` + `vite-plugin-pwa 2.0` + PHP `8.4` / Laravel `13.x` / Pest `4` / OpenAPI `3.1.0` (`/api/v1/*`) + Profile 1 Shared Hosting vs. Profile 2 VPS. | `/PRDs/FINAL-UPDATED-PRDs/` | Approved & Enforced |
| **DEC-013** | `2026-12-02` | Security / Governance (`D-93`) | Separate customization from authorization: Owner Power Panel controls visibility, layout, and rules, while sensitive fields (`costPrice`, `profitMargin`, `supplierIban`) MUST always be enforced server-side (`server.ts` preview middleware; Laravel `13.x` Policies in production). | `Doc 01 App D`, `Doc 02 App C` | Approved & Verified |
| **DEC-014** | `2026-12-02` | Experience Theming (`D-94`) | Ship `HBC Branded Enterprise` as an independent additive Experience Theme package (`/themes/hbc-branded-enterprise/`) alongside frozen `enterprise-classic` and `nextgen-enterprise` with live `HbcContextDock` and `TypographyStudio`. | `Doc 01 App D`, `Doc 03 App B`, `DESIGN.md` | Approved & Verified |
| **DEC-015** | `2026-12-02` | Configuration Engine (`D-95`) | Converge Theme Studio, Typography, POS rules, Table settings, Mobile bottom bar policy, Audio/Notifications, and Custom Fields onto one central 10-scope Owner Power Panel engine (`GLOBAL`..`RECORD`) with Draft → Diff → Publish → Rollback. | `Doc 01 App D`, `ownerPowerPanel.ts` | Approved & Verified |
| **DEC-016** | `2026-12-04` | Mobile PWA UX (`D-96`) | Reject direct import of RN/Expo `rit3zh/expandable-bottom-tabs`; port its MIT interaction model natively on React 19 + Tailwind + `motion` (`LazyMotion` + `domAnimation`) + `lucide-react` while preserving the Classic Fixed Bottom Bar 100% intact and Admin-switchable (`RAW-23`). | `Doc 03 App B`, `MOBILE_PWA_STRATEGY.md` | Approved & Verified |
| **DEC-017** | `2026-12-02` | Overlay Safety (`D-97`) | Enforce a single capture-phase LIFO dismissal stack (`src/lib/dismiss.ts` + `window.__hbcCloseIncidents`) across all overlays so Escape, X, and outside-click close only the topmost layer reliably across navigation (`RAW-17`–`RAW-21`). | `Doc 03 App B`, `src/lib/dismiss.ts` | Approved & Verified |
| **DEC-018** | `2026-12-04` | Table Engine Lock (`D-98`) | Reconcile `@tanstack/react-table` version to `v9` (`9.3.1` in `package.json`, per `D-05`), documenting that casual `v8` references in `RAW-21` map to the installed `v9` engine with zero downgrade. | `Doc 01 App D`, `Doc 03 App B` | Approved & Enforced |
| **DEC-019** | `2026-12-04` | Design Tokens & Typography (`D-99`) | Enforce industry-standard small-screen typography floors (`16px+` mobile body, `>=16px` mobile inputs, `14px+` desktop body, `450+` mobile/dark weight, zero `<400` weights) and ship two screen-free `DESIGN-TOKENS/` packages (`v1-pure-tokens-only` and `v2-tokens-with-mock-data`). | `DESIGN_PRINCIPLES.md`, `typographyStudio.ts` | Approved & Verified |
| **DEC-020** | `2026-12-04` | Order Architecture (`D-100`) | Strictly separate 4 primary order categories (`CUSTOMER_DEMAND #CD`, `PURCHASE_ORDER #PO`, `SALES_ORDER #SO`, `MARKETPLACE_ORDER #MP`); enforce partial delivery pending rule (`deliveredQty >= requiredQty`) and never auto-convert out-of-stock Marketplace orders (Shopify/Amazon/Daraz) into Purchase Orders. | `Doc 01 App D`, `businessProcessArchitecture.ts` | Approved & Verified |
| **DEC-021** | `2026-12-04` | Warehouse Receiving (`D-101`) | Separate Procurement (`PO`) from Physical Warehouse Receiving (`GRN`) across 7 roles and 8 stages; only accepted units increment `MAIN_WAREHOUSE` sellable stock while damaged arrivals route to `QUARANTINE_DAMAGED`. | `Doc 01 App D`, `Doc 02 App C` | Approved & Verified |
| **DEC-022** | `2026-12-04` | Van Custody & EOD Settlement (`D-102`) | Model Van Stock Issue (`#SIV-*`) as a custody transfer from `MAIN_WAREHOUSE` to `VAN_ROUTE_STOCK` (`0` revenue at issue time) and enforce non-silent End-of-Day Van Reconciliation (`Expected = Issued − Sold + Customer Returns − Damaged`). | `Doc 01 App D`, `businessProcessArchitecture.ts` | Approved & Verified |
| **DEC-023** | `2026-12-04` | Document Lineage & Package Safety (`D-103`) | Enforce 15 distinct traceable transaction documents (`#CD-1001` → `#GP-1001`) and non-destructive WordPress/Shopify-style package lifecycle (`Uninstall` preserves historical transactions). | `Doc 01 App D`, `Doc 02 App C` | Approved & Verified |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-05` | Product Governance Lead | Initial decision tracking across UI/UX, workflow, and architecture logs. |
| `2.0.0` | `2026-04-12` | Chief Architect | Consolidated master cross-functional decision register in `DOCS/06-WORKLOGS/DECISION_LOG.md`. |
| `3.0.0` | `2026-11-21` | Principal Architect | Reconciled `DEC-007`–`DEC-009` and added `DEC-012` locking full repository alignment to `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`). |
| `3.1.0` | `2026-12-04` | Principal Full-Stack Architect | Added `DEC-013` through `DEC-018` (`D-93`–`D-98`) capturing `v3.3.5-SOT` Owner Modernization, Mobile Expandable Bottom Tab Bar, LIFO Dismissal, and TanStack Table `v9` lock decisions. |
| `3.2.0` | `2026-12-04` | Principal Full-Stack Architect | Added `DEC-019` through `DEC-023` (`D-99`–`D-103`) capturing Industry Typography & V1/V2 Design Token packages, 4-Category Order Separation, 8-Stage Physical GRN, 5-Location Van Custody & EOD Settlement Formula, and 15-Document Lineage (`RAW-25`). |
