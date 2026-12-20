# Document Metadata
Document ID: ROOT-GOV-001
Title: Haseeb Autos ERP — Multi-Tenant Wholesale & Retail Spare-Parts ERP, POS, Mobile & B2B Trade Platform — Repository Gateway
Category: Repository Root Governance Layer
Owner: Platform Architecture & Product Governance Team
Status: Active
Version: 6.0.0
Created Date: 2026-04-01
Last Updated: 2026-11-21
Related Documents: PROJECT_STATUS.md, AI_RULES.md, AGENTS.md, DECISION_HIERARCHY.md, VISION.md, DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md

---

# Haseeb Autos ERP — Enterprise Multi-Surface Operations Platform (`v3.2-SOT`)

> **Repository Command Center**: This `README.md` is the strategic gateway for human developers, AI agents, architects, and stakeholders. Authoritative Source-of-Truth specifications live in `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`) and structured project documentation lives in `/DOCS/`. Do not duplicate `/DOCS/` content in root.

---

## 1. Project Overview

An enterprise-grade, multi-branch, multi-tenant **Wholesale & Retail Automotive Spare-Parts ERP Platform** (extensible across wholesale verticals via `FR-SET-09` presets) engineered around the **`v3.2-SOT`** baseline: **184** requirements, **362** features (42 families), **195** screens (103 families), **15** backend domain modules (`app/Modules/*`), **179** relational tables (`1,971` columns), **598** REST API operations across **476** paths, **64** catalogue events, **92** architectural decisions (`D-01`–`D-92`), **40** language requirements (`en`, `ur` RTL, `ur-Latn` Roman Urdu — 4 display modes), and **10** role-focused surfaces:

1. **Main ERP Workspace (`/app/*` & `/admin/*`)**: Full back-office workbench for Catalogue & Fitment, Sales & FBR Invoicing, Multi-Warehouse Inventory & 3-tier Packaging UOM (`Piece` / `Pack` / `Carton`), Purchasing & GRN, Customers & Credit Control, Counter Demand Sourcing, Finance & Ledger, Messaging, AI Governance, Print Studio, and Multi-Tenant Governance.
2. **Counter POS Terminal (`/pos/*`)**: Keyboard-first, offline-capable wholesale & retail checkout with barcode/camera scanning, multi-UOM line switching, split tender, held orders, shift Z-reports, and `58mm`/`80mm`/`A4` calibrated receipts.
3. **Field Sales (`/field/*` & `/m/field-sales`)**: Phone-first, one-hand order taking, route visits, live stock/credit checks, and field collections.
4. **Warehouse Operations (`/wh/*` & `/m/warehouse`)**: Scanner-first receiving, putaway, wave picking, bin transfers, and cycle stocktakes.
5. **Customer App & Public B2B Storefront (`/shop/*` & `/m/shop`)**: Public catalogue browsing and isolated authenticated B2B self-service ordering (`ADR-007` / `SSB-01..10`) with vehicle fitment filtering, Quick Basket Manager, statements, and full-height support chat.
6. **Supplier Portal (`/supplier/*` & `/vendor`)**: Restricted vendor self-service portal for RFQs, PO confirmations, dispatch notices, and settlement statements.
7. **Driver Delivery App (`/driver/*` & `/m/delivery`)**: Stop list, route sequence, Proof of Delivery (POD), and COD collection reconciliation.
8. **Messaging & Support Console (`/msg/*`)**: Unified omnichannel inbox (WhatsApp, SMS, internal tickets, customer chat).
9. **Browser Extension (`/ext/*`)**: Rapid product capture, price monitoring, quick ERP actions, and AI assistant dock.
10. **Dedicated Internal Mobile ERP (`/m/*`) & Independent Business Apps (`/apps/*`)**: Complete touch-first staff workspace (`/m/dashboard`, `/m/orders`, `/m/invoices`, `/m/sales`, `/m/inventory`, `/m/transfers`, `/m/receiving`, `/m/customers`, `/m/settings`) and modular `/apps/*` launchers (`ADR-005`, `ADR-008`).

---

## 2. Current Status & Project Maturity Level

- **Project Maturity Level**: **Stage 4 — Full Interactive Multi-Surface Validation & Production Cutover Pack Ready**
  - **UX, Workflows & Multi-Surface Validation**: Operational across all surfaces with clean Browser History API routing (`ADR-003` v5.0), Enterprise Action Transparency (`ActionGuardModal`, `InlineProgressButton`, `MultiStageActionCard`, Undo/Rollback), PWA mobile gestures, and `0` TypeScript/build errors.
  - **Repository Structure Alignment**: All **15** SOT Laravel domain modules scaffolded at repo root (`app/Modules/*`), OpenAPI contract at `contract/openapi.yaml`, monorepo surface/package scaffolds under `apps/*`, `packages/*`, and `themes/*`, plus deployment scripts under `deploy/`.
  - **Quick Health Check**: Read [`/PROJECT_STATUS.md`](./PROJECT_STATUS.md) for real-time module, backend, database, SaaS, mobile, and deployment readiness.

---

## 3. Technology Stack & Dual-Runtime Architecture

> **Critical Architectural Clarity**: This platform distinguishes **(A) Authoritative Production Target Architecture (`v3.2-SOT`)**, **(B) Production Dual-Backend Continuity Fallback (`D-33`)**, and **(C) Temporary AI Studio Sandbox Preview Runtime (`ADR-001`)**. Never conflate the temporary Node.js preview simulator with the authoritative Laravel `13.x` + PHP `8.4` production backend.

### 3.1 Authoritative Production Stack (`v3.2-SOT`) vs. AI Studio Preview Runtime

| Layer | Authoritative Production Stack (`/PRDs/FINAL-UPDATED-PRDs/` `v3.2-SOT`) | AI Studio Sandbox Validation Runtime (`ADR-001`, Category A Temporary) |
| :--- | :--- | :--- |
| **Backend Runtime & Framework** | **PHP `8.4`** + **Laravel `13.x`** Modular Monolith (**15 domain modules** in `/app/Modules/*`), Composer `2.x` (`D-09`, `D-10`, `Doc 02 §0.7`) | **Node.js + Express `4.21`** (`server.ts` on Port `3000`) acting strictly as an `/api/v1/*` contract simulator because AI Studio runs Node-only without PHP-FPM/MariaDB |
| **Database & Portability** | **MariaDB `10.11.19`** (`InnoDB`, initial shared host) with **3-engine CI portability** across **MariaDB `10.11`**, **MySQL `8.4 LTS`** (`D-11`), and **PostgreSQL `16`** (`D-37`); **`179` tables / `1,971` columns** scoped by **`business_id`** (`X-Business-Id`, `X-Branch-Id`, `D-35`) | Deterministic in-memory `server.ts` snapshot + client-side **Dexie `4.4.7`** IndexedDB / tenant-partitioned state hydration (`src/state/ErpContext.tsx`) |
| **API Contract & Auth** | Single versioned **OpenAPI `3.1.0`** REST contract (`/api/v1/*`, `598` ops / `476` paths, generated via Scramble, `D-21`); **Laravel Sanctum** cookie SPA (`__Host-`, `HttpOnly`, `Secure`, `SameSite=Lax` + CSRF) + device-bound tokens + TOTP/Fortify passkeys (`D-15`; zero tokens in browser storage) | Shared `/api/v1/*` simulation routes + OpenAPI spec at `/contract/openapi.yaml` + interactive Auth/2FA/RBAC gate simulation |
| **Queue / Cache / Search / Realtime** | **Profile 1 (Shared Hosting — 20i / StackCP)**: DB queue via host cron, DB cache, MySQL FULLTEXT, Conditional polling (primary; SSE where permitted, `zlib.output_compression=Off`)<br>**Profile 2 (Linux VPS — Docker Compose behind Caddy)**: Redis + Horizon, Redis cache, Meilisearch + Scout (`D-18`, `D-20`), Laravel Reverb (`D-13`, `D-16`, `D-25`, `D-36`) | Local single-process Node dev server + simulated `/api/health` heartbeat & offline outbox queue |
| **Frontend Runtime & Tooling** | **React `19`** + **TypeScript `5.9`** (strict) + **Vite `8`** (`@vitejs/plugin-react 6`, one static build per surface) + **pnpm `10`** workspaces + Turborepo (`D-01`, `D-02`, `D-28`) | Shared **React `19.0.1`** + **Vite `8.3.0`** + **TypeScript** (`src/` unified SPA + `apps/*` / `packages/*` monorepo scaffolds) |
| **Routing, State & Tables** | SPA (no Next.js / no Inertia.js); **TanStack Router `1.x`** (`D-03`), **TanStack Query `5`** (`D-04`), **TanStack Table `v9`** (`D-05` — **AG Grid explicitly rejected**) | Clean Browser History API routing (`ADR-003` v5.0, auto `replaceState` for legacy `#/...`), **`@tanstack/react-table 9.3.1`**, `src/state/ErpContext.tsx` |
| **Styling, Forms & Icons** | **Tailwind CSS `4.3`** + runtime CSS tokens (`D-06`, `D-40`), in-house accessible UI (`packages/ui`), own inline SVG icon sprite (`D-82`), declarative SVG charts with table fallback (`D-83`), **Zod `4`** contract forms | **Tailwind CSS `4.3.3`**, **Zod `4.6.7`**, runtime token themes (`/themes/*`, `packages/tokens`) |
| **Offline, PWA & Wrappers** | **Dexie `4`** (IndexedDB on web) + **SQLite** (native wrappers) (`D-07` — `localStorage` rejected as production offline store); authored outbox + change feed + epoch fencing (`D-08`); **`vite-plugin-pwa 2.0`** / Workbox (`D-24`); **Capacitor `8.6`** (Android/iOS, `D-22`) & **Tauri `2.12`** (Windows/macOS, `D-23`) | **`dexie 4.4.7`** (`src/core/offlineDb.ts`) + **`vite-plugin-pwa 2.0.0`** + Outbox Conflict Resolution UI (`src/core/offlineSync.ts`) |
| **i18n & Testing** | **i18next `25`** + `Intl` (`D-80`), 3 locales (`en`, `ur` RTL, `ur-Latn` Roman Urdu) & 4 display modes (`D-75`, `D-76`); **Pest `4`** (backend) + **Vitest `4`** / **Playwright `1.62`** / axe-core `4` (frontend, `D-27`, `D-37`, `D-38`) | Trilingual `en`/`ur`/`ur-Latn` display engine + `node:test` pure core tests (`src/core/*.test.ts`) + Chromium Playwright verification |

### 3.2 Production Dual-Backend Continuity Architecture (`D-33`, `Doc 02 Part 9`)

Independent of the temporary AI Studio preview simulator, the authoritative `v3.2-SOT` architecture specifies an **optional production continuity fallback** for uninterrupted counter/wholesale operations during hosting outages:
1. **Primary Authority**: **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19`** (Shared Hosting Profile 1 or Linux VPS Profile 2).
2. **Optional Fallback Provider (`D-33`)**: Independent **Google Apps Script + Google Sheets** fallback behind a fallback-provider interface (`/deploy/fallback/`) with explicit **writer authority**, **epoch fencing**, and supervised conflict reconciliation before primary failback.

---

## 4. Strategic Root Command Center & Documentation Entry Points

### 4.1 Root Command Center Files
| File | Purpose |
| :--- | :--- |
| [`/AGENTS.md`](./AGENTS.md) | **Start Here for AI Agents**: Universal AI onboarding, navigation map, and operational rules. |
| [`/DECISION_HIERARCHY.md`](./DECISION_HIERARCHY.md) | **Repository Constitution**: 9-tier authority hierarchy (`v3.2-SOT PRDs` > `ADRs` > `Governance` > ...). |
| [`/AI_RULES.md`](./AI_RULES.md) | Mandatory rules, restrictions, and traceability obligations for all AI coding agents. |
| [`/PROJECT_STATUS.md`](./PROJECT_STATUS.md) | Live single source of truth for project health, production readiness, and next milestones. |
| [`/VISION.md`](./VISION.md) | Current, 5-Year, 10-Year, and 20-Year product & ecosystem direction. |
| [`/CLAUDE.md`](./CLAUDE.md) | Claude-specific context, reading order, and architectural guardrails. |
| [`/COPILOT.md`](./COPILOT.md) | GitHub Copilot-specific context, UX priorities, and frontend evolution standards. |

### 4.2 Authoritative SOT PRDs & Structured Documentation (`/DOCS/`)
- **Authoritative SOT PRDs (`v3.2-SOT`)**: [`/PRDs/FINAL-UPDATED-PRDs/README.md`](./PRDs/FINAL-UPDATED-PRDs/README.md) (`01-Master-PRD`, `02-Backend-PRD`, `03-Frontend-PRD`, `04-Implementation-Specification`)
- **Master Documentation Index**: [`DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md`](./DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md)
- **Document Registry**: [`DOCS/00-INDEX/DOCUMENT_REGISTRY.md`](./DOCS/00-INDEX/DOCUMENT_REGISTRY.md)
- **Visual Document Map**: [`DOCS/00-INDEX/DOCUMENT_MAP.md`](./DOCS/00-INDEX/DOCUMENT_MAP.md)

---

## 5. Quick Start References

```bash
# 1. Install workspace dependencies
npm install

# 2. Start the AI Studio preview dev server & /api/v1 simulator (Port 3000)
npm run dev

# 3. Run TypeScript typecheck verification
npm run lint

# 4. Run pure core domain unit tests
npx --yes tsx --test src/core/*.test.ts

# 5. Build static production preview bundle
npm run build
```

---

## 6. Delivery Roadmap Summary (`v3.2-SOT` Phases `P0`–`P9`)

- **Phases `P0`–`P3c` (Foundations, Core Catalogue/Sales/Inventory/Purchasing, Multi-Surface UX Validation)**: Interactive multi-surface validation complete in `src/`, 15 Laravel domain module skeletons in `app/Modules/*`, OpenAPI contract at `contract/openapi.yaml`, and 10-pillar `/DOCS/` governance active.
- **Phases `P4`–`P6` (Production Laravel `13.x` + MariaDB `10.11.19` Cutover)**: Author remaining `179` relational migrations, wire `/api/v1/*` controllers & Scramble OpenAPI `3.1.0` generator, enforce Sanctum cookie SPA auth, and deploy Profile 1 Shared Hosting (`20i/StackCP`) / Profile 2 VPS Docker Compose (`DOCS/02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md`).
- **Phases `P7`–`P9` (Field/Warehouse/Driver Wrappers, FBR Fiscal Clearance, AI Providers, Multi-Tenant SaaS Activation `D-35`)**: Ship Capacitor `8.6` & Tauri `2.12` wrappers, Meilisearch/Horizon/Reverb scaling, and multi-tenant SaaS plans (`VISION.md`).

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-01` | Platform Architecture Team | Initial repository README. |
| `5.0.0` | `2026-04-12` | Platform Architecture Team | Established as Root Command Center Gateway under Repository Root Governance Layer Directive. |
| `6.0.0` | `2026-11-21` | Principal Architect | Reconciled completely against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated stack to **PHP 8.4 + Laravel 13.x** (15 modules at `/app/Modules/*`) + **MariaDB 10.11.19** (3-engine CI portability with MySQL 8.4 LTS & PostgreSQL 16) + `business_id` scoping, disambiguated Production Dual-Backend Continuity (`D-33` Google Fallback) from AI Studio `server.ts` preview runtime, aligned 10 surfaces & trilingual (`en`/`ur`/`ur-Latn`) spare-parts domain, and fixed PRD paths. |
