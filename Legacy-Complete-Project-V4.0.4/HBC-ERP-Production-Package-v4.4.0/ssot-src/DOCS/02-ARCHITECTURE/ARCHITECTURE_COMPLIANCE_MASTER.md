# Master Architecture Compliance, Validation & Remediation Reference

Document ID: ARCH-002
Version: 3.7.0
Status: Approved & Consolidated Master
Owner: Product Governance & Chief Enterprise Architect
Created: 2026-11-15
Last Updated: 2026-11-21
Last Modified By: Principal Architect
Category: 02-ARCHITECTURE / Consolidated Master
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/01..04` (`v3.2-SOT`)
, `DOCS/02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md`, `DOCS/09-AUDITS/ARCHITECTURE_AUDIT.md`

---

## 1. Monorepo & Laravel 15-Module Project Hierarchy (`v3.1-SOT` / `v3.2-SOT`)

This repository implements the single-repo topology defined across `02-Backend-Technical-PRD` (§0.8), `03-Frontend-Technical-PRD` (§0.8–§0.9), and `04-Implementation-Integration-Acceptance` (§0.7), verified automatically via `node tools/scripts/verify-structure.mjs`:

```text
haseeb-autos-erp/
├── PRDs/FINAL-UPDATED-PRDs/     # Authoritative v3.1/v3.2-SOT PRDs (01 Master, 02 Backend, 03 Frontend, 04 Impl)
├── DOCS/                        # Standardized 10-Pillar Enterprise Documentation Hierarchy (00-INDEX .. 09-AUDITS)
├── app/                         # Laravel 13.x Modular Monolith Backend (PHP 8.4)
│   ├── Console/ Exceptions/ Http/ Providers/ Support/
│   └── Modules/                 # All 15 Self-Contained Domain Modules (11 canonical subfolders each = 165 dirs):
│       ├── Catalogue/ Sales/ Inventory/ Purchasing/ Customers/ Demand/ Field/ Delivery/
│       └── Finance/ Messaging/ AI/ Platform/ Localisation/ Reporting/ Vendor/
├── bootstrap/ config/ database/ routes/ resources/ storage/ tests/
├── apps/                        # Per-surface monorepo scaffolds (main, pos, field, warehouse, customer, supplier, driver, messaging; 10 SOT surfaces total incl. storefront & browser extension)
├── packages/                    # 11 Shared Workspace Libraries (ui, tokens, api-client, i18n, offline, tables, forms, charts, permissions, testing, config)
├── themes/                      # Runtime Token & Experience Theme Packages (hbc-atlas, hbc-aurora, hbc-bazaar, hbc-classic-pro, enterprise-classic, nextgen-enterprise)
├── src/                         # Active Full-Stack React 19 + TypeScript + Vite 8 + Tailwind 4.3 Client & Domain Core
│   ├── core/                    # Pure domain calculators (pricing.ts, inventory.ts, rbac.ts, security.ts, offlineDb.ts, actionGuard.ts)
│   ├── state/ErpContext.tsx     # Central state store, domain actions & Dexie 4 offline outbox engine
│   ├── router/routes.ts         # Canonical Browser History API router (/app/*, /admin/*, /pos/*, /m/*, /apps/*) + auto legacy #/ upgrade
│   ├── components/              # Shared UI, IdeShell, DataAwareTable (TanStack Table v9), BarcodeAndQrSvg, CameraBarcodeScannerModal
│   └── surfaces/                # Operational Surface Views (main, mobile, pos, shop, field, warehouse, driver, supplier, messaging, extension)
├── server.ts                    # Category A Temporary AI Studio Preview Adapter (Express 4.21 + Vite 8.3 on Port 3000)
├── contract/openapi.yaml        # OpenAPI 3.1.0 Contract (/api/v1/*)
├── specification/               # Registers & SOT Governance Decisions
├── deploy/                      # Profile 1 Shared Hosting, Profile 2 VPS & Optional Google Fallback (D-33) scripts
└── tools/scripts/               # verify-structure.mjs (100% pass across 15 modules, apps, 11 packages, themes)
```

---

## 2. Executive Architecture Synthesis: Target SOT vs. Preview Adapter

| Dimension | Authoritative SOT Target (`01`–`04` PRDs) | Active Repository Implementation | Governance Classification |
| :--- | :--- | :--- | :--- |
| **Primary Backend** | **PHP `8.4` + Laravel `13.x`** Modular Monolith (`app/Modules/*` — 15 modules, `D-09`, `D-10`) + Optional Google Apps Script Continuity Fallback (`D-33`) | Laravel 15-module topology & middleware in `/app/**`, `composer.json` (`laravel/framework: ^13.0`, `pest: ^4.0`); `server.ts` (Node.js/Express) runs preview API on port `3000`. | **`Category A` (Preview Adapter):** `server.ts` is used strictly because the AI Studio container has no PHP-FPM daemon (`ADR-001`). |
| **Database Layer** | **MariaDB `10.11.19`** (`179` tables / `1,971` columns, row-scoped by `business_id`) with **3-engine CI portability** across **MariaDB `10.11`**, **MySQL `8.4 LTS`** (`D-11`), and **PostgreSQL `16`** (`D-37`) | Initial SQL migration files (`sales_documents`, `themes`, `tenant_theme_preferences` using `business_id`) + client **Dexie `4`** IndexedDB + preview `serverSnapshot`. | **`Category A` + Cutover Item:** Remaining relational migrations scheduled for Phases `P1`–`P6` (`ADR-001`). |
| **Tenancy Model (`D-35`, `A-02`)** | Shared-DB / Shared-Schema keyed by `business_id` (`X-Business-Id`), switchable across `single_tenant_multi_branch`, `multi_tenant_saas`, and `hybrid`. | `config/tenancy.php`, `TenantScopeMiddleware.php`, and migrations standardized on `business_id` (`single_tenant_multi_branch` active per `A-02`). | **Aligned & Remediated (`ADR-002`).** |
| **Routing Hierarchy (`D-03`)** | Clean production URLs (`/app/*`, `/admin/*`, `/pos/*`, `/field/*`, `/wh/*`, `/shop/*`, `/supplier/*`, `/driver/*`, `/msg/*`, `/ext/*`, `/m/*`). | `src/router/routes.ts` enforces clean Browser History API URLs everywhere with automatic `replaceState` upgrades for legacy `#/...` bookmarks. | **Aligned (`ADR-003` v5.0).** |
| **First-Time Onboarding (`FR-SET-09`)** | Business setup wizard at `/app/onboarding` (`SCR-ONBOARD`); server secrets strictly in `.env` (`D-49`). | 6-step `OnboardingWizardView.tsx` mounted at `/onboarding` and `/app/onboarding`. | **Aligned & Remediated (`ADR-004`).** |
| **Dedicated Mobile Ecosystem** | Dedicated mobile apps + adaptive device switching (`01-Master-PRD §7.32`). | Complete `/m/*` Mobile ERP (`MobileWorkspaceSurface.tsx` + `ShopPortalSurface.tsx`) + 8-profile multi-signal device detector (`ADR-005`, `ADR-008`). | **Aligned & Enhanced (`ADR-005`).** |

---

## 3. Zero-Frontend-Rewrite Architecture Bridge

Because all surface views (`src/surfaces/**`) invoke typed domain actions on `src/state/ErpContext.tsx` and pure TypeScript domain engines in `src/core/*`, **zero frontend screens or components require rewriting** when cutting over from the AI Studio preview adapter (`server.ts`) to the **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19`** `/api/v1/*` backend (or failing over to the optional `D-33` Google Apps Script continuity provider):

```text
[ Validated React 19 + Vite 8 + TanStack Table v9 Surfaces: /app/* · /pos/* · /m/* · /shop/* ]
                                        │
                                        ▼
[ Decoupled State & Offline Outbox Engine: ErpContext.tsx + Dexie 4 (Web) / SQLite (Wrappers) ]
        (Sends X-Business-Id, X-Branch-Id, X-Warehouse-Id, Idempotency-Key)
             │                                  │                                   │
   (AI Studio Preview)             (Production Primary Authority)      (Optional Fallback — D-33)
             ▼                                  ▼                                   ▼
 [ server.ts (Port 3000) ]  [ Laravel 13.x + PHP 8.4 + MariaDB 10.11.19 ]  [ Google Apps Script ]
                            (3-Engine CI: MariaDB 10.11 / MySQL 8.4 / PG 16)  (Epoch-Fenced)
```

---

## 4. Summary of Completed Category B Remediations

1. **`business_id` Standardization (`ADR-002`):** Replaced earlier `tenant_id` drift in `/config/tenancy.php`, `/app/Http/Middleware/TenantScopeMiddleware.php`, and `/database/migrations/*` with `business_id` and `X-Business-Id`.
2. **15th Laravel Module (`Vendor`) & 165 Subdirectories (`ADR-001`):** Created `/app/Modules/Vendor/*` and all 11 canonical subdirectories across all 15 modules; verified by `node tools/scripts/verify-structure.mjs`.
3. **6-Step Onboarding Wizard (`ADR-004`):** Built `/src/surfaces/main/OnboardingWizardView.tsx` and mounted it at `/onboarding` and `/app/onboarding`.
4. **Production URL Routing & 12-Route `/m/*` Mobile Ecosystem (`ADR-003` & `ADR-005`):** Mapped `/admin/*` (12 routes), `/pos/*` (3 routes), and `/m/*` (12 routes) in `src/router/routes.ts`, `MainErpSurface.tsx`, and `MobileWorkspaceSurface.tsx`.

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-12 | 3.1.0 | Initial `ARCHITECTURE_STRUCTURE.md` created. |
| 2026-11-15 | 3.3.0 | Created `ARCHITECTURE_COMPLIANCE_AND_DEPLOYMENT_GUIDE.md`. |
| 2026-11-15 | 3.4.0 | Created `FOLLOW_UP_ARCHITECTURE_VALIDATION_REPORT.md`. |
| 2026-11-15 | 3.5.0 | Created `ARCHITECTURE_COMPLIANCE_REMEDIATION_REPORT.md`. |
| 2026-11-15 | 3.6.0 | Consolidated all four documents into `DOCS/02-ARCHITECTURE/ARCHITECTURE_COMPLIANCE_MASTER.md` (`Rule 3` & `Rule 4`). |
| 2026-11-21 | 3.7.0 | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated `Laravel 12` → `Laravel 13.x`, documented 3-engine DB portability (`MariaDB 10.11` / `MySQL 8.4 LTS` / `PostgreSQL 16`), `D-33` Google Continuity Fallback, clean Browser History API routing (`ADR-003` v5.0), and `TanStack Table v9` / `Dexie 4` + `SQLite`. |
