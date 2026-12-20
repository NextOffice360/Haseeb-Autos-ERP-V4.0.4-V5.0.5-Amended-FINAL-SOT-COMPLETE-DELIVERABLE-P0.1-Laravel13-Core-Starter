# Architecture Decision Log (`DOCS/02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md`)

Document ID: ARCH-001
Version: 3.7.0
Status: Approved & Active
Owner: Product Governance & Chief Enterprise Architect
Created: 2026-11-15
Last Updated: 2026-11-21
Last Modified By: Enterprise Architecture & Governance Engine
Category: 02-ARCHITECTURE
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/*` (`D-01`..`D-92`) & `DOCS/03-ADR/*`
Related Documents: `DOCS/03-ADR/ADR_INDEX.md`, `DOCS/02-ARCHITECTURE/ARCHITECTURE_COMPLIANCE_MASTER.md`

---

## 1. Master Architecture Decision Log (`ADR-001`..`ADR-009` & `D-01`..`D-92`)

| ADR / Decision ID | Date | Source | Status | Priority | Affected Screens / Layers | Related Modules | Decision Summary & Governance Classification | Implementation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`ADR-001` (`D-09`, `D-10`, `D-11`, `D-33`, `D-37`)** | 2026-11-15 *(Updated 2026-11-21)* | `02-Backend-PRD` & `v3.2-SOT` | **Approved & Locked** | `P0` | Backend `/app/Modules/*`, `/database/migrations/*`, `/deploy/fallback/*`, `/server.ts` | All 15 Laravel Modules | **Authoritative Backend, 3-Engine DB & Dual-Runtime Architecture:** Production backend is **PHP `8.4` + Laravel `13.x`** Modular Monolith (15 modules at repo root `/app/Modules/*`, Pest `4`, Scramble OpenAPI `3.1.0` `/api/v1/*`) + **MariaDB `10.11.19`** (3-engine CI portability: MariaDB `10.11` / MySQL `8.4 LTS` / PostgreSQL `16`), supporting Profile 1 Shared Hosting (`20i/StackCP`) and Profile 2 Linux VPS (Docker Compose + Caddy + Redis/Horizon + Meilisearch + Reverb), plus optional **Production Continuity Fallback (`D-33`: Google Apps Script + Google Sheets)**. `server.ts` (Node.js/Express) is strictly a **Category A Temporary AI Studio Preview Simulator**. | **15-Module Laravel `13.x` Scaffold & `composer.json` Verified; `server.ts` Contained as Preview Simulator** |
| **`ADR-002` (`D-35`, `A-02`)** | 2026-11-15 | `01-Master-PRD §2.4`, `02-Backend-PRD §2.1 & §2.4` | **Approved & Remediated** | `P0` | `/config/tenancy.php`, `/database/migrations/*`, `/app/Http/Middleware/TenantScopeMiddleware.php` | `MOD-PLATFORM` | **Shared-Schema Tenancy Scoped by `business_id`:** Standardizes all tenant discrimination on `business_id` (`BIGINT UNSIGNED NOT NULL`) and `X-Business-Id` HTTP header across `single_tenant_multi_branch` (Phase 1 default), `multi_tenant_saas`, and `hybrid` modes. Reverted earlier `tenant_id` drift. | **Implemented & Verified in Code** |
| **`ADR-003` (`D-03`, `v5.0`)** | 2026-11-15 *(Upgraded 2026-11-21)* | `03-Frontend-PRD §2.3 & §3.5` | **Approved & Active** | `P0` | `src/router/routes.ts`, `src/state/ErpContext.tsx`, All Surfaces | `MOD-CORE` | **Canonical Clean History API URL Hierarchy (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/m/*`):** All navigation, typed entity deep links, query params (`?q=`, `?filter=`, `?split=`, `?dock=`, `?returnTo=`), QR codes, and docs use clean Browser History API URLs. Legacy `#/...` bookmarks and short aliases auto-upgrade in-place via `history.replaceState`. | **Implemented & Verified in Code** (`src/router/routes.ts` + `routes.test.ts`) |
| **`ADR-004` (`FR-SET-09`, `D-49`)** | 2026-11-15 | `01-Master-PRD §7.31 & §9.1` | **Approved & Active** | `P0` | `/app/onboarding`, `/onboarding` (`SCR-ONBOARD`) | `MOD-PLATFORM` | **Separation of `.env` Deployment Config (`D-49`) from In-App Business Onboarding (`SCR-ONBOARD`):** Server/DB secrets stay in `.env`; business setup (Legal Profile, Vertical Template, Branches, Tax, COA, Print Policy) runs through the 6-step `OnboardingWizardView` at `/app/onboarding`. | **Implemented & Verified in Code** (`OnboardingWizardView.tsx`) |
| **`ADR-005`** | 2026-11-15 | Governance Directive §2, §3, §4 | **Approved & Active** | `P0` | `/m/*`, `/admin/devices`, `Overlays.tsx` | `MOD-PLATFORM`, All Mobile Modules | **Dedicated Mobile Application Ecosystem (`/m/*`) & Multi-Signal Device Adaptation:** Expands `/m/*` across 15 native-style mobile routes and introduces multi-signal device detection (`Phone`, `Foldable`, `Tablet`, `Laptop`, `Workstation`, `POS Terminal`, `Kiosk`) with Admin-controlled defaults and user preference memory (`Always Mobile`, `Always Desktop`, `Ask Every Time`). | **Implemented & Verified in Code** (`MobileWorkspaceSurface.tsx`, `Overlays.tsx`, `FinanceAndAdminViews.tsx`) |
| **`ADR-006` (`D-07`, `D-15`, `D-22`–`D-24`)** | 2026-11-15 *(Updated 2026-11-21)* | `03-Frontend-PRD §0.7` & Governance Directive §6, §8 | **Approved & Locked** | `P0` | `src/**`, `dist/` | All Modules | **Zero-Frontend-Rewrite & Static Offline Prototype Preservation:** React `19` + Vite `8` + TanStack Table `v9` (`AG Grid` rejected) + **Dexie `4` / SQLite** offline store (`D-07`, zero auth tokens in browser storage `D-15`, Sanctum cookie SPA) + `vite-plugin-pwa 2.0` + Capacitor `8.6` / Tauri `2.12`. Backend cutover to Laravel `13.x` `/api/v1/*` requires zero UI rewrites. | **Implemented & Verified** |
| **`ADR-008`** | 2026-11-16 | Platform Composition Strategy | **Approved & Active** | `P0` | `/apps/*`, `/admin/devices`, `src/core/platformGovernance.ts` | `MOD-PLATFORM` | **Platform Composition (`Apps`, `Services`, `Modules`, `Plugins`, `Themes`, `Skins`, `Templates`) & 5-Mode Adaptive Device Experience:** Separates independent business apps (`/apps/*`), core modules, plugins, and 5-mode device routing (`Desktop`, `Mobile`, `Tablet`, `Kiosk`, `POS`). | **Implemented & Verified in Code** |
| **`ADR-009`** | 2026-11-18 | Enterprise Theming Architecture | **Approved & Active** | `P0` | `/themes/enterprise-classic/`, `/themes/nextgen-enterprise/`, `/admin/themes` | `MOD-PLATFORM` | **Strict Separation of Experience Themes, Visual Skins & Print Templates:** `Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates`. Preserves `Enterprise Classic (Frozen Production)` alongside `NextGen Enterprise OS` across 4 visual skins and independent print templates. | **Implemented & Verified in Code** |

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-15 | 3.5.0 | Initial creation of `/ARCHITECTURE_DECISION_LOG.md` (`ADR-001`..`ADR-006`). |
| 2026-11-15 | 3.6.0 | Migrated to `DOCS/02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md` and added `ADR-007`. |
| 2026-11-21 | 3.7.0 | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated `ADR-001` (PHP `8.4`, Laravel `13.x`, 3-engine DB portability, `D-33` Continuity Fallback), `ADR-003` (clean History API routing v5.0), `ADR-006` (React `19`, Vite `8`, TanStack Table `v9`, Dexie `4`/SQLite), and added `ADR-008` & `ADR-009`. |
