# Document Metadata
Document ID: DOC-WKL-002
Title: Platform Changelog & Release Notes
Category: Worklogs & Engineering History
Owner: Engineering Lead / Release Manager
Status: Active
Version: 6.8.0
Created Date: 2026-04-01
Last Updated: 2026-12-11
Related Documents: DOC-WKL-001, DOC-WKL-003, DOC-WKL-004, DOC-IMP-004, PROJECT_STATUS.md

---

# Platform Changelog & Release Notes

## [v6.8.0] — 2026-12-11 — SPEC-PACKAGE: 8 Implementation-Ready Artifacts, Full Schema Inventory, Backend Logic Plan & Repository-Wide Alignment Pass (`RAW-28`)
### Added
- **`SPEC-PACKAGE/`** (13 files): `README.md` (provenance + scope notice), `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md` (D-1…D-8 RAW-28 corrections, ND-1…ND-11 new verified discoveries, R-1…R-6 repository gaps), `ARTIFACT-01`…`ARTIFACT-08` (RAW-28 verbatim + Stage-5 alignment headers), `ARTIFACT-05A-Full-Schema-Inventory.md` (generated from Backend PRD §2.2: 23-domain/179-table map + 143 API resource groups/598 operations), `ARTIFACT-05B-Backend-Logic-Plan.md` (per-module execution/transaction/queue logic), `SOURCE-RAW/RAW-28-Spec-Package-Source-Verbatim.txt` (byte-identical source preservation).
- Filled the two empty SVG-specification sections in `ARTIFACT-04`; completed the truncated `ARTIFACT-08` workstream table; corrected `ARTIFACT-07` client generator to `@hey-api/openapi-ts` (`FRZ-07`).
### Aligned
- `SOT_PACK_MANIFEST.md` regenerated (v2.0.0, 176 curated files incl. Stage-4/5 governance, ADR-010…025, PRD supplements, SPEC-PACKAGE).
- `DOCUMENT_REGISTRY` v6.3.0 (Stage-4/5 + SPEC-PACKAGE rows; `DOC-ADR-000` now `ADR-001..025` v9.0.0), `DOCUMENT_MAP` v3.7.0, `DECISION_HIERARCHY` v6.1.0, `PROJECT_STATUS` v6.8.0, `WORKLOG` v6.9.0 (S28/S29), `RAW_INPUT_LOG` v1.8.0 (`RAW-28`).

---

## [v6.7.0] — 2026-12-11 — Stage 5 Expert Alignment (Third Expert Panel): Hybrid AI Governor, Integration Safety Layer, Voice-First Urdu, Plugin Security & Governance Upgrades
### Added
- **`DOCS/02-ARCHITECTURE/STAGE5_EXPERT_ALIGNMENT_PLAN.md`**: full traceability matrix (6 expert findings → artefacts), modified-recommendations record, Stage-5 wave sequencing (W25–W32, non-displacing of the P0–P2 backend cutover), governance upgrades and the Owner decision list.
- **`PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/`** (+ README): four Proposed supplements to the closed `v3.2-SOT` set — `PRD-DEV-001` (Device Capability & Hybrid AI Governor), `PRD-ISL-001` (Integration Safety Layer & Quarantine Inbox), `PRD-UXV-001` (Quick Receive + Voice-First Urdu + Cognitive Load Budgets), `PRD-PLS-001` (Plugin Security Standards & Permission Tiers).
- **`ADR-022`–`ADR-025`** filed (Hybrid AI & Device Tiering · Integration Safety Layer · Voice-First Urdu Capture · Plugin Security Standards) and registered in `ADR_INDEX.md` v9.0.0.
- **`FRZ-25`–`FRZ-31`** baselines added to `STAGE4_MASTER_SOT_FREEZE.md` v1.1.0, with the §13 verification log extended (Battery Status API Chromium-only · `deviceMemory` capped at 8 · webhooks at-least-once/unordered/duplicated · browser ASR cloud-backed vs `whisper.cpp` WASM offline Urdu · Shopify remote-DOM sandbox precedent).
- **`ENH-012`–`ENH-018`** registered in `ENHANCEMENT_REGISTRY.md` v5.3.0 and **`GAP-ST5-01..06`** in `GAP_ANALYSIS.md` v4.4.0 — all `Proposed` until their ratification/acceptance gates pass.
### Governance
- **Change-Request Log with dual sign-off** (Product Governance Lead + Engineering Lead) adopted for any change to frozen baselines, closed SOT decisions or ADRs (`STAGE5_EXPERT_ALIGNMENT_PLAN.md` §4).
- Go-live gate extended with the **500-event webhook storm drill** and the **emulated-2GB-device offline-sale crash drill**.

---

## [v6.6.0] — 2026-12-04 — Static Demo ZIP, Configurable Expandable Mobile Bottom Bar (`RAW-23`) & Full `v3.3.5-SOT` PRD / Docs Reconciliation (`RAW-24`)
### Added
- **Downloadable Offline Static Demo ZIP (`PRD-DEMO-009`)**: Extended `scripts/build-static-demo.mjs` with a zero-dependency pure-Node PKZIP writer & `./assets/parts/` `file://` path rewriter generating `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip` (`5.7 MB`, `10` files, CRC-verified), served via `GET /api/demo/download` (`server.ts`) and wired into Profile Menus and Theme Studio.
- **Configurable Expandable Floating Bottom Tab Bar (`PRD-MOB-005`, `D-96`)**: Built native React 19 + Tailwind CSS + `motion` (`LazyMotion` + `domAnimation`) + `lucide-react` `ExpandableBottomTabBar` & `MobileBottomBarHost` (`src/core/mobileBottomBar.ts`, `5` tests) across `/m/*`, `/m/field-sales`, and `/m/warehouse`, preserving the Classic Fixed Bottom Bar 100% intact and switchable in Admin Panel (`Devices & Offline`, `Theme Studio Sub-Tab 6`, `Owner Power Panel`) and `/m/settings`.
- **Non-Destructive `v3.3.5-SOT` PRD Addenda (`RAW-24`)**: Appended `Doc 01 Appendix D`, `Doc 02 Appendix C`, `Doc 03 Appendix B`, and `Doc 04 Appendix C` registering `PRD-OPP-001`..`PRD-DEMO-009` and `D-93`–`D-98` while preserving 100% of `v3.2-SOT` baseline specifications; synchronized all 10 `DOCS/` pillars and verified `127/127` unit tests passing.

---

## [v6.5.0] — 2026-12-03 — `HBC Branded Enterprise` Single-Plane Redesign, `HbcContextDock` & Live Typography Studio (`RAW-22`)
### Added & Fixed
- Built live **Typography & Readability Studio** (`src/core/typographyStudio.ts`, `TypographyStudioPanel.tsx` in Theme Studio Sub-Tab 6) with `11.5px` floor, Urdu Nastaliq RTL scaling, dark-mode compensation, presets, and JSON export.
- Fixed header/profile dropdown CSS explosion and added Light/Dark `--brand-crimson` semantic tokens.
- Overhauled `HBC Branded Enterprise` into 6 single-plane hairline workspaces synced with live `HbcContextDock` (Dashboard, Products Studio, Customers & Khata, Inventory Command, Purchasing & GRN, Analytics Explorer).

---

## [v6.4.0] — 2026-12-02 — `v3.3.5-SOT` Enterprise Modernization, Owner Power Panel, Interactive BI & LIFO Overlay Stack (`RAW-21`)
### Added
- Launched flagship `HBC Branded Enterprise` Experience Theme (`D-94`), 10-Scope **Owner Power Panel** + Dynamic Custom Field Builder + symmetric `server.ts` RBAC/ABAC masking (`D-93`, `D-95`), centralized capture-phase LIFO dismissal stack (`src/lib/dismiss.ts`, `D-97`), calibrated WebAudio SFX Studio (`src/core/audioStudio.ts`), Marketplace Reverse-Pricing Engine (10 channels, `src/core/reversePricing.ts`), OpenRouter-inspired interactive BI (`EnterpriseAnalyticsChart` + `D-83` table fallback), Chrome Profile Hub + Optical Prism login, SVG `<BrandIcons />` + `<ContactQuickBar />`, 8 independent named POS carts + `QTY*CODE` + `MultiCustomerInvoiceModal`, staged `ContextualAiModal`, and `registerType: 'prompt'` PWA Safe-Update Guard (`pwaUpdateGuard.ts`).

---

## [v6.3.0] — 2026-11-21 — Authoritative `v3.2-SOT` Stack, Dual-Runtime & Documentation Reconciliation
### Changed
- Reconciled all active governance docs, ADRs, architecture docs, requirements registries, audits, and `composer.json` against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`).
- Standardized **"Technology Stack & Dual-Runtime Architecture"** across the repository:
  - **Production Backend (`v3.2-SOT`)**: **PHP `8.4` + Laravel `13.x`** 15-module Modular Monolith at repo root (`/app/Modules/*`), **MariaDB `10.11.19`** (3-engine CI portability with MySQL `8.4 LTS` & PostgreSQL `16`), `business_id` scoping (`X-Business-Id`, `X-Branch-Id`), single OpenAPI `3.1.0` `/api/v1/*` contract, Sanctum cookie SPA (`D-15`, zero browser-storage tokens), **Pest `4`**.
  - **Production Frontend (`v3.2-SOT`)**: **React `19`** + **TypeScript `5.9`+** + **Vite `8`** + **TanStack Router `1.x` / Query `5` / Table `v9`** (**AG Grid rejected**, `D-05`) + **Tailwind CSS `4.3`** + **Zod `4`** + **Dexie `4` / SQLite** offline store (`D-07`) + **`vite-plugin-pwa 2.0`** + **Capacitor `8.6`** + **Tauri `2.12`** + **i18next `25`** (trilingual `en` / `ur` RTL / `ur-Latn`).
  - **Dual-Backend Continuity vs. Preview Runtime**: Explicitly separated optional **Production Continuity Fallback (`D-33`: Google Apps Script + Google Sheets in `/deploy/fallback/`)** from the temporary **Category A AI Studio Preview Simulator (`server.ts` Express + Vite on Port `3000`)**.
- Updated `composer.json` to `laravel/framework ^13.0` and `pestphp/pest ^4.0` + `pestphp/pest-plugin-laravel ^4.0`.
- Retired stale `Laravel 12`, `PHP 8.3+`, `backend/laravel/`, `ERPContext`, `IdentifyTenantMiddleware`, `/api/b2b/v1/*`, `AG Grid`, and legacy Grocery/Arabic drift across all active docs.

---

## [v5.0.0] — 2026-04-12 — Enterprise Documentation Governance & 10-Pillar `DOCS/` Architecture
### Added
- Created standardized 10-pillar `DOCS/` directory hierarchy (`00-INDEX` through `09-AUDITS`).
- Added `DOCUMENT_REGISTRY.md` and `DOCUMENT_MAP.md` indexing all 48 active project documents.
- Added standardized 10-field metadata headers (`Rule 5`) and `## Revision History` tables (`Rule 6`) across all active documents.

### Changed

---

## [v4.2.0] — 2026-04-12 — Production URL Routing (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`), Device Strategy & Mobile ERP
### Added
- Implemented canonical production route families (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`) with automatic legacy route redirects (`/erp/*`, `/mobile/*`, `/portal/*`).
- Built `src/surfaces/mobile/MobileWorkspaceSurface.tsx` delivering 15 native mobile ERP screens (`/m/dashboard`, `/m/orders`, `/m/inventory`, `/m/products`, `/m/customers`, `/m/receiving`, `/m/picking`, `/m/stocktake`, `/m/transfers`, `/m/approvals`, `/m/invoices`, `/m/collections`, `/m/reports`, `/m/alerts`, `/m/profile`) and `/m/pos`.
- Added `DeviceRouterGuard` for automatic viewport/device detection (`Mobile`, `Tablet`, `POS`, `Desktop`) with user override persistence (`ls_device_override_v1`).
- Authored `ADR-006` (Device-Aware Adaptive Surface Strategy) and `ADR-007` (B2B Ordering Portal vs Mobile ERP Boundaries).

---

## [v4.1.0] — 2026-04-12 — Multi-Tenant SaaS Isolation & Dual-Backend Governance Remediation *(Superseded in v6.3.0 by `v3.2-SOT`)*
### Added
- Added initial multi-tenant registry (`TENANT-001` through `TENANT-004`) and tenant-scoped browser partitioning (subsequently consolidated into `src/state/ErpContext.tsx` and `business_id` scoping per `ADR-004` / `D-35`).
- Added initial Laravel multi-tenant middleware and MariaDB migrations (subsequently upgraded at repo root `/app/Modules/*` & `/database/migrations/*` to **PHP `8.4` + Laravel `13.x`** with `business_id` tenancy and 3-engine portability per `v3.2-SOT`).
- Added `/api/v1/*` API routes in `server.ts` (early split `/api/b2b/v1/*` alias retired in favor of the single OpenAPI `3.1.0` `/api/v1/*` namespace).
- Authored `ADR-001` through `ADR-005`.

---

## [v3.2.0] — 2026-04-10 — Mobile Quick Basket Manager Dock & `/m/shop` Card Unification
### Fixed
- Redesigned Quick Basket Manager dock in `/m/shop` to position cleanly at `bottom-[60px]` above the 60px mobile bottom navigation bar with zero overlap.
- Unified `/m/shop` product card layout across Overview, Catalog, Offers, and Reorder views.

---

## [v3.0.0] — 2026-04-08 — Full-Width Chat UI, RBAC Field Masking & Multi-Format Print Engine
### Added
- Implemented full-width chat layout with auto-formatted tables, cards, timelines, and paragraphs; hid Basket/Cart block on chat support screens.
- Implemented Admin Field Visibility Policy engine masking `costPrice`, `profitMargin`, `creditLimit`, `taxBreakdown`, `auditLogs`, and `warehouseStockLevels` by role.
- Implemented `PrintEngineModal.tsx` supporting 80mm thermal receipts, A4 tax invoices, delivery notes, picklists, and barcode shelf/carton labels.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-01` | Release Manager | Initial platform release notes. |
| `5.0.0` | `2026-04-12` | Release Manager | Standardized into `DOCS/06-WORKLOGS/CHANGELOG.md` under Documentation Governance Directive. |
| `6.3.0` | `2026-11-21` | Principal Architect | Recorded `v6.3.0` full `v3.2-SOT` stack, dual-runtime, and documentation reconciliation; annotated superseded `v4.1.0` prototype notes. |
| `6.6.0` | `2026-12-04` | Principal Full-Stack Architect | Recorded `v6.4.0` (`RAW-21`), `v6.5.0` (`RAW-22`), and `v6.6.0` (`RAW-23` Expandable Mobile Bottom Bar + Static Demo ZIP + `RAW-24` Full PRD/Docs Sync, `127/127` tests). |
