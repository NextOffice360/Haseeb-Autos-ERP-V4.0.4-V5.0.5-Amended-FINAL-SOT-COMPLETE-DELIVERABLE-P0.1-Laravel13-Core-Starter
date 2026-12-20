# Document Metadata
Document ID: DOC-AUD-002
Title: Technical Architecture & Dual-Runtime Governance Audit
Category: Audits & Verification Reports
Owner: Chief Architect
Status: Active
Version: 3.0.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: DOC-ARC-002, DOC-ARC-003, DOC-ARC-004, DOC-ADR-001, DOC-ADR-002

---

# Technical Architecture & Dual-Runtime Governance Audit (`v3.2-SOT`)

## 1. Executive Audit Findings & Remediation Status

| Architectural Layer | Authoritative `v3.2-SOT` Standard | Pre-Reconciliation Drift | Post-Reconciliation State | Governance Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Backend Runtime** | **PHP `8.4` + Laravel `13.x`** Modular Monolith (**15 domain modules** at `/app/Modules/*`), Composer `2.x`, Pest `4` (`D-09`, `D-10`, `D-27`) | Stale docs & `composer.json` cited `Laravel 12`, `PHP 8.3+`, and non-existent `backend/laravel/`. | Reconciled `composer.json` (`laravel/framework: ^13.0`, `pestphp/pest: ^4.0`) and all docs to `/app/Modules/*`; `server.ts` explicitly bounded as Category A AI Studio preview simulator (`ADR-001`). | `DOC-ADR-001` |
| **Production Continuity Fallback (`D-33`)** | Optional independent **Google Apps Script + Google Sheets** fallback behind a fallback-provider interface with writer authority & epoch fencing (`/deploy/fallback/`) | Conflated with `server.ts` preview runtime in older docs. | Explicitly separated Production Dual-Backend Continuity (`D-33`) from the temporary AI Studio preview simulator across `README.md`, `ADR-001`, and `DEPLOYMENT_STRATEGY.md`. | `DOC-ADR-001`, `DOC-ARC-005` |
| **Database Engine & Portability** | Initial host **MariaDB `10.11.19`**, **3-engine CI portability** (**MariaDB `10.11`**, **MySQL `8.4 LTS`**, **PostgreSQL `16`**), `179` tables / `1,971` columns scoped by **`business_id`** (`D-11`, `D-35`, `D-37`) | Stale docs cited `tenant_id` in non-existent `backend/laravel/database/migrations/`. | Root `/database/migrations/`, `/config/tenancy.php`, and `/app/Http/Middleware/TenantScopeMiddleware.php` standardized on `business_id` + `X-Business-Id` (`ADR-002`). | `DOC-ADR-002` |
| **API Contract & Auth** | Single versioned **OpenAPI `3.1.0`** `/api/v1/*` (`598` ops / `476` paths via Scramble, `D-21`); Sanctum cookie SPA (`D-15`, zero tokens in browser storage) | Older docs referenced split `/api/b2b/v1/*` namespace. | Standardized on single `/api/v1/*` contract (`/contract/openapi.yaml`) and Sanctum cookie SPA auth model. | `DOC-ADR-001`, `DOC-ADR-003` |
| **Frontend & Offline Stack** | **React `19` + TypeScript `5.9`+ + Vite `8` + Tailwind `4.3` + TanStack Router `1.x` / Query `5` / Table `v9`** (`AG Grid` rejected, `D-05`) + **Dexie `4` / SQLite** (`D-07`) + **`vite-plugin-pwa 2.0`** (`D-24`) + **Capacitor `8.6`** / **Tauri `2.12`** | `PLATFORM_WORKLOG.md` cited `AG Grid`; older docs cited `localStorage` as offline store. | Removed `AG Grid` reference; active preview uses `@tanstack/react-table 9.3.1`, `dexie 4.4.7`, `vite 8.3.0`, `tailwindcss 4.3.3`, `zod 4.6.7`, `vite-plugin-pwa 2.0.0`. | `DOC-ADR-006` |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-12` | Chief Architect | Initial architecture compliance and challenge validation reports. |
| `2.0.0` | `2026-04-12` | Chief Architect | Consolidated into `DOCS/09-AUDITS/ARCHITECTURE_AUDIT.md`. |
| `3.0.0` | `2026-11-21` | Principal Architect | Reconciled completely against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): PHP `8.4`, Laravel `13.x`, 3-engine DB portability, `business_id`, `/api/v1/*`, `D-33` Continuity Fallback, TanStack Table v9, and Dexie `4`/SQLite. |
