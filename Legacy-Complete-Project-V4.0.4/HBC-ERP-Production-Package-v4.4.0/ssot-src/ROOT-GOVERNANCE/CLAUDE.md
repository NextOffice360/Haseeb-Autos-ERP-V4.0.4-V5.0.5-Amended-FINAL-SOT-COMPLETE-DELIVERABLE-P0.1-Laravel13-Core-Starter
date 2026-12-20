# Document Metadata
Document ID: ROOT-GOV-004
Title: Claude AI Onboarding & Context Guide
Category: Repository Root Governance Layer
Owner: Platform Architecture Team
Status: Active
Version: 6.0.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: AGENTS.md, AI_RULES.md, DECISION_HIERARCHY.md, PROJECT_STATUS.md, README.md

---

# CLAUDE.md — Claude-Specific Onboarding & Engineering Context

> **Welcome, Claude**: Read this file first at the start of every session to understand the project identity, `v3.2-SOT` architecture, reading order, constraints, and real repository structure within 60 seconds.

---

## 1. Project Summary

This repository contains **Haseeb Autos ERP** — an **Enterprise Multi-Branch, Multi-Tenant Wholesale & Retail Automotive Spare-Parts ERP, B2B Trade Ordering Portal, Counter POS, and Mobile Operations Platform** (`v3.2-SOT`, extensible across wholesale verticals via `FR-SET-09`).
- **Domain**: Automotive spare-parts distribution with OEM/cross-reference fitment, 3-tier packaging UOM (`Piece`, `Pack`, `Carton`), FEFO/batch & multi-warehouse bin control, tiered B2B customer pricing, credit limit approval workflows, counter demand sourcing, FBR fiscal invoicing, RBAC field visibility masking, trilingual localisation (`en`, `ur` RTL, `ur-Latn` Roman Urdu — 4 display modes), and calibrated `58mm`/`80mm`/`A4`/label printing.
- **10 Canonical Operational Surfaces (`v3.2-SOT` `Doc 03 Part 2.1`) + Dedicated Mobile ERP**:
  - `/app/*` & `/admin/*` — Main Enterprise ERP Back-Office & Platform Governance (`src/surfaces/main/MainErpSurface.tsx`)
  - `/pos/*` — Counter POS & Cashier Terminal (`src/surfaces/pos/PosSurface.tsx`)
  - `/field/*` & `/m/field-sales` — Field Sales & Order Taker (`src/surfaces/field/FieldSalesSurface.tsx`)
  - `/wh/*` & `/m/warehouse` — Warehouse Scanner Operations (`src/surfaces/warehouse/WarehouseSurface.tsx`)
  - `/shop/*` & `/m/shop` — Public Storefront & Isolated B2B Trade Customer Portal (`src/surfaces/shop/ShopPortalSurface.tsx`)
  - `/supplier/*` & `/vendor` — External Supplier Portal (`src/surfaces/supplier/SupplierAndMessagingSurfaces.tsx`)
  - `/driver/*` & `/m/delivery` — Driver Stop List & POD (`src/surfaces/driver/DriverSurface.tsx`)
  - `/msg/*` — Omnichannel Messaging & Support Console (`src/surfaces/supplier/SupplierAndMessagingSurfaces.tsx`)
  - `/ext/*` — Browser Extension Surface (`src/surfaces/extension/ExtensionSurface.tsx`)
  - `/m/*` — Dedicated Internal Mobile ERP (`src/surfaces/mobile/MobileWorkspaceSurface.tsx`)

---

## 2. Technology Stack & Dual-Runtime Architecture (`v3.2-SOT`)

1. **Authoritative Production Target (`/PRDs/FINAL-UPDATED-PRDs/` `v3.2-SOT` + `ADR-001`..`009`)**:
   - **Backend**: **PHP `8.4`** + **Laravel `13.x`** Modular Monolith (**15 domain modules** at repo root `/app/Modules/*`), Composer `2.x`, **OpenAPI `3.1.0`** `/api/v1/*` contract generated via Scramble (`D-21`), Sanctum cookie SPA auth + TOTP/Fortify passkeys (`D-15`), **Pest `4`** testing (`D-27`).
   - **Database**: Initial host **MariaDB `10.11.19`** (`179` tables / `1,971` columns) with **3-engine CI portability** across **MariaDB `10.11`**, **MySQL `8.4 LTS`** (`D-11`), and **PostgreSQL `16`** (`D-37`), using **`business_id`** (`X-Business-Id`, `X-Branch-Id`) scoping (`ADR-002`, `D-35`).
   - **Frontend**: **React `19`** + **TypeScript `5.9`+** + **Vite `8`** + **pnpm `10`** workspaces + **TanStack Router `1.x` / Query `5` / Table `v9`** (**AG Grid rejected**, `D-05`) + **Tailwind CSS `4.3`** + **Zod `4`** + **Dexie `4` / SQLite** offline store (`D-07`) + **`vite-plugin-pwa 2.0`** (`D-24`) + **Capacitor `8.6`** (`D-22`) + **Tauri `2.12`** (`D-23`) + **i18next `25`** (`D-80`).
   - **Deployment Profiles (`D-25`, `D-36`)**: Profile 1 = Shared Hosting (`20i/StackCP`, cron DB queue, DB cache, FULLTEXT, conditional polling); Profile 2 = Linux VPS Docker Compose behind Caddy (Redis + Horizon, Meilisearch + Scout, Reverb).
2. **Production Dual-Backend Continuity Fallback (`D-33`, `Doc 02 Part 9`)**:
   - Optional independent **Google Apps Script + Google Sheets** continuity provider (`/deploy/fallback/`) with controlled writer authority, epoch fencing, and supervised conflict reconciliation during primary outages.
3. **AI Studio Validation Runtime (`ADR-001`, Category A Temporary Adaptation)**:
   - Because the AI Studio preview container runs Node.js on Port `3000` without PHP-FPM or MariaDB, `server.ts` (Express `4.21` + Vite `8.3` middleware) acts as an `/api/v1/*` contract simulator and `src/state/ErpContext.tsx` + `src/core/offlineDb.ts` (`dexie 4.4.7`) provides deterministic tenant-scoped state hydration.

---

## 3. Required Reading Order for Claude Sessions

Before making code or documentation changes, consult files in this exact order:
1. [`/PRDs/FINAL-UPDATED-PRDs/README.md`](./PRDs/FINAL-UPDATED-PRDs/README.md) — Supreme `v3.2-SOT` baseline authority.
2. [`/DECISION_HIERARCHY.md`](./DECISION_HIERARCHY.md) — 9-level constitutional authority hierarchy.
3. [`/AI_RULES.md`](./AI_RULES.md) — Mandatory AI restrictions and traceability obligations.
4. [`/PROJECT_STATUS.md`](./PROJECT_STATUS.md) — Current completion, prototype vs. production status, and next priorities.
5. [`/DOCS/03-ADR/ADR_INDEX.md`](./DOCS/03-ADR/ADR_INDEX.md) — Binding `ADR-001` through `ADR-009`.

---

## 4. Important Constraints & Guardrails

- **Single Canonical Production URL Format (`ADR-003` v5.0)**: Always use clean Browser History API paths (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/field/*`, `/wh/*`, `/shop/*`, `/supplier/*`, `/driver/*`, `/msg/*`, `/ext/*`, `/m/*`), typed entity deep links, and contextual query params (`?q=`, `?filter=`, `?status=`, `?split=`, `?dock=`, `?returnTo=`). Never emit `#/...` routes; legacy `#/...` links auto-upgrade via `history.replaceState`.
- **RBAC Field Masking & Zero Token Leakage**: Always enforce field visibility policies (`costPrice`, `profitMargin`, `creditLimit`, `taxBreakdown`, `auditLogs`, `warehouseStockLevels`) and never store auth tokens in browser storage (`D-15`).
- **Zero Root Documentation Sprawl**: Never create new `.md` files in `/`. All documentation lives in `/DOCS/00-INDEX/`..`09-AUDITS/` with a standardized metadata header and revision history table.

---

## 5. Actual Repository Folder Structure

```text
/
├── README.md, PROJECT_STATUS.md, AI_RULES.md, CLAUDE.md, COPILOT.md, AGENTS.md, DECISION_HIERARCHY.md, VISION.md
├── composer.json, artisan     # Root Laravel 13.x + PHP 8.4 manifest & CLI
├── app/Modules/               # All 15 authoritative SOT Laravel domain modules
├── bootstrap/, config/, database/migrations/, routes/, resources/, storage/
├── contract/openapi.yaml      # Versioned OpenAPI 3.1.0 (/api/v1/*) contract
├── apps/                      # Per-surface monorepo entry scaffolds (main, pos, field, warehouse, customer, supplier, driver, messaging)
├── packages/                  # Shared packages (api-client, charts, config, forms, i18n, offline, permissions, tables, testing, tokens, ui)
├── themes/                    # Theme packages (hbc-atlas, hbc-aurora, hbc-bazaar, hbc-classic-pro, enterprise-classic, nextgen-enterprise)
├── deploy/                    # Deployment profiles, preflight migrations & Google fallback scripts
├── PRDs/FINAL-UPDATED-PRDs/   # Immutable v3.2-SOT PRDs (01-Master, 02-Backend, 03-Frontend, 04-Implementation + README)
├── DOCS/                      # 10-Pillar Enterprise Documentation Repository (00-INDEX .. 09-AUDITS)
├── specification/             # Contract, data, requirements & SOT ADR summaries
├── src/                       # Active React 19 + Vite 8 + Tailwind 4.3 multi-surface SPA preview
│   ├── core/                  # Pure domain logic, offlineDb (Dexie 4), offlineSync, rbac, actionGuard & unit tests
│   ├── state/ErpContext.tsx   # Decoupled multi-tenant state & action facade (ADR-006)
│   ├── components/            # Shell, DataAwareTable (TanStack Table v9), overlays, ActionGuardModal, InlineProgressButton
│   └── surfaces/              # main, pos, field, warehouse, shop, supplier, driver, extension, mobile
├── server.ts                  # AI Studio Port 3000 /api/v1/* preview simulator (Category A temporary)
└── prototypes/, exports/      # Preserved static HTML/CSS/JS review deliverables
```

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `5.0.0` | `2026-04-12` | Platform Architecture Team | Created `CLAUDE.md` onboarding guide in repository root. |
| `6.0.0` | `2026-11-21` | Principal Architect | Reconciled completely against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`) and actual workspace layout: replaced stale Grocery/`Laravel 12`/`backend/laravel/`/`ERPContext` references with **Haseeb Autos ERP**, **PHP 8.4 + Laravel 13.x** (`/app/Modules/*`), **MariaDB 10.11.19** (3-engine portable), `business_id`, `/api/v1/*`, `src/state/ErpContext.tsx`, and 10 surfaces. |
