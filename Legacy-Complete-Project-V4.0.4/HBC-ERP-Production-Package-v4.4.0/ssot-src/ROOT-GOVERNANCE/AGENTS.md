# Document Metadata
Document ID: ROOT-GOV-006
Title: Universal AI-Agent Onboarding & Navigation Protocol
Category: Repository Root Governance Layer
Owner: Chief Architect & Governance Lead
Status: Active
Version: 7.0.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: DECISION_HIERARCHY.md, AI_RULES.md, PROJECT_STATUS.md, README.md, VISION.md, CLAUDE.md, COPILOT.md

---

# AGENTS.md — Universal AI-Agent Onboarding Protocol

> **START HERE**: This is the **first file** any AI agent (Gemini, Claude, GPT, Copilot, Cursor, Windsurf, or custom CI agent) must read upon entering this repository.

---

## 1. Project Identity & Platform Composition

- **Platform Name**: **Haseeb Autos ERP** — Enterprise Multi-Branch, Multi-Tenant Wholesale & Retail Spare-Parts ERP, B2B Trade Portal, POS & Multi-Surface Operations Platform (`v3.2-SOT`)
- **Business Domain**: Automotive Spare-Parts Wholesale & Retail Distribution (primary vertical) with configurable multi-vertical presets (`General Wholesale`, `Hardware`, `Pharmacy`, `Electronics`, `FMCG`) and trilingual support (`en`, `ur` RTL, `ur-Latn` Roman Urdu — 4 display modes, `D-75`, `D-76`).
- **Authoritative SOT Baseline (`/PRDs/FINAL-UPDATED-PRDs/`, `v3.2-SOT`)**:
  - **184** requirements · **362** features (42 families) · **195** screens (103 families) · **10** surfaces · **15** backend domain modules (`app/Modules/*`) · **179** tables (`1,971` columns) · **598** API operations across **476** paths (`/api/v1/*`) · **64** catalogue events · **92** architectural decisions (`D-01`–`D-92`) · **13** delivery phases (`P0`–`P9`).
- **7-Layer Platform Composition (`ADR-008`, `ADR-009`)**:
  ```text
  Platform
  ├── Apps        (/apps/* & 10 SOT Surfaces — Main ERP, POS, Field Sales, Warehouse, Customer App & Storefront, Supplier Portal, Driver, Messaging, Browser Extension)
  ├── Services    (Core Domain, business_id Tenancy, Sanctum Auth, RBAC Field Masking, Dexie/SQLite Offline Outbox & FBR Fiscal Services)
  ├── Modules     (15 SOT Laravel Modules in app/Modules/*: Catalogue, Sales, Inventory, Purchasing, Customers, Demand, Field, Delivery, Finance, Messaging, AI, Vendor, Platform, Localisation, Reporting)
  ├── Plugins     (Payments, WhatsApp, SMS Gateway, Google Maps, Marketplaces, AI Providers via Laravel AI SDK — never hardcoded)
  ├── Themes      (Experience, Layout, Navigation & Workspace Layer + SOT Token Themes: hbc-atlas, hbc-aurora, hbc-classic-pro, enterprise-classic, nextgen-enterprise)
  ├── Skins       (Visual Brand & Appearance Presets only: Colors, Typography, Radius, Light/Dark Mode, OEM Branding)
  └── Templates   (Independently installable document layouts: 58mm/80mm POS Slip, A4 Tax Invoice, Quotation, Receipt, Label, Purchase Order)
  ```

---

## 2. Project Goals & Dual-Runtime Discipline

1. **Deliver a Production-Grade 10-Surface Platform** across Main ERP (`/app/*`), Platform Governance (`/admin/*`), Touch POS (`/pos/*`), Field Sales (`/field/*` & `/m/field-sales`), Warehouse (`/wh/*` & `/m/warehouse`), Customer App & Storefront (`/shop/*` & `/m/shop`), Supplier Portal (`/supplier/*` & `/vendor`), Driver (`/driver/*` & `/m/delivery`), Messaging (`/msg/*`), Browser Extension (`/ext/*`), Dedicated Mobile ERP (`/m/*`), and `/apps/*` launchers.
2. **Enforce Strict Separation of Platform Concepts (`ADR-008`, `ADR-009`)**:
   - **`Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates`**
   - Never confuse a **Skin** (colors, fonts, radius, logo) with a **Theme** (dashboard layout, navigation topology, workspace structure, widget placement, list/card views, POS/portal layout).
3. **Maintain 100% Alignment with Authoritative `v3.2-SOT` PRDs (`/PRDs/FINAL-UPDATED-PRDs/`)**:
   - **Production Backend (`D-09`, `D-10`, `D-11`, `D-35`, `D-37`)**: **PHP `8.4`** + **Laravel `13.x`** Modular Monolith (**15 modules** in `/app/Modules/*`) + **MariaDB `10.11.19`** (with 3-engine CI portability across MariaDB `10.11`, MySQL `8.4 LTS`, and PostgreSQL `16`), **`business_id`** tenancy scoping (`X-Business-Id`), single OpenAPI `3.1.0` `/api/v1/*` contract (`D-21`), and Sanctum cookie SPA auth (`D-15`).
   - **Production Frontend (`D-01`–`D-08`, `D-22`–`D-24`, `D-80`–`D-83`)**: **React `19`** + **TypeScript `5.9`+** + **Vite `8`** + **TanStack Router `1.x` / Query `5` / Table `v9`** (**AG Grid rejected**, `D-05`) + **Tailwind CSS `4.3`** + **Zod `4`** + **Dexie `4` / SQLite** offline store + **`vite-plugin-pwa 2.0`** + **Capacitor `8.6`** + **Tauri `2.12`** + **i18next `25`**.
   - **Production Continuity Fallback (`D-33`)**: Optional independent **Google Apps Script + Google Sheets** fallback with controlled writer authority & epoch fencing (`/deploy/fallback/`).
   - **Temporary AI Studio Validation Runtime (`ADR-001`, Category A)**: Node.js/Express (`server.ts`, Port `3000`) + `src/state/ErpContext.tsx` used solely inside the AI Studio preview container; never treat `server.ts` or `localStorage` as a replacement for Laravel `13.x` + MariaDB + Dexie/SQLite.

---

## 3. Architecture & Routing Rules

1. **Platform-Driven Canonical URL Routing (`ADR-003` v5.0, `Doc 03 Part 2`)**:
   - `/app/*` — Main ERP Workspace (and `/admin/*` governance views)
   - `/pos/*` — Counter POS & Cashier Terminal
   - `/field/*` & `/m/field-sales` — Field Sales & Order Taker
   - `/wh/*` & `/m/warehouse` — Warehouse Scanner Operations
   - `/shop/*` & `/m/shop` — Public Storefront & Isolated B2B Customer Ordering Portal (`SSB-01..10`)
   - `/supplier/*` & `/vendor` — External Supplier Portal
   - `/driver/*` & `/m/delivery` — Driver Delivery & POD
   - `/msg/*` — Omnichannel Messaging & Support Console
   - `/ext/*` — Browser Extension Surface
   - `/m/*` — Dedicated Internal Mobile ERP (`/m/dashboard`, `/m/orders`, `/m/invoices`, `/m/sales`, `/m/inventory`, `/m/transfers`, `/m/receiving`, `/m/customers`, `/m/profile`, `/m/settings`)
   - `/apps/*` — Independent Business Application Launchers
   - *Canonical URL Standard (`ADR-003` v5.0)*: All environments use clean Browser History API URLs with typed entity deep links and query parameters (`?q=`, `?filter=`, `?status=`, `?split=`, `?dock=`, `?returnTo=`). Legacy `#/...` hash bookmarks automatically upgrade via `history.replaceState`.
2. **Adaptive 5-Mode Device Experience (`ADR-005`, `ADR-008`)**:
   - Support Desktop, Mobile, Tablet (selectable), Kiosk (dedicated), and POS modes via device-aware, preference-aware, install-aware routing configurable in Admin UI—never hardcode unchangeable device locks.

---

## 4. Documentation Navigation (`/DOCS/`)

| Pillar Directory | What Lives Here | Key Entry File |
| :--- | :--- | :--- |
| `PRDs/FINAL-UPDATED-PRDs/` | **Supreme Authority (`v3.2-SOT`)**: 4 Master/Backend/Frontend/Implementation PRDs + README | `PRDs/FINAL-UPDATED-PRDs/README.md` |
| `DOCS/00-INDEX/` | Master knowledge base, registry of all docs, visual map | `DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md` |
| `DOCS/01-GOVERNANCE/` | Product principles, project/requirements/docs standards, `/m/shop` boundaries, static prototypes | `DOCS/01-GOVERNANCE/PROJECT_GOVERNANCE.md` |
| `DOCS/02-ARCHITECTURE/` | Architecture compliance, remediation, deployment, SaaS roadmap, device & app routing strategy | `DOCS/02-ARCHITECTURE/DEVICE_STRATEGY.md` |
| `DOCS/03-ADR/` | Binding Architecture Decision Records (`ADR-001` through `ADR-009`) | `DOCS/03-ADR/ADR_INDEX.md` |
| `DOCS/04-REQUIREMENTS/` | Master requirements, feature registry, enhancement registry, traceability, gap analysis | `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md` |
| `DOCS/05-IMPLEMENTATION/` | Implementation tracker, status, module matrix, release readiness | `DOCS/05-IMPLEMENTATION/IMPLEMENTATION_STATUS.md` |
| `DOCS/06-WORKLOGS/` | Chronological session worklog, changelog, decision log, milestone history | `DOCS/06-WORKLOGS/WORKLOG.md` |
| `DOCS/07-UX-UI/` | 5-stage Frontend Evolution Log, `DESIGN.md`, workflow log, screen audits, mobile PWA | `DOCS/07-UX-UI/DESIGN.md` |
| `DOCS/08-PRODUCT/` | 4-horizon product roadmap, platform capabilities, future backlog | `DOCS/08-PRODUCT/PRODUCT_ROADMAP.md` |
| `DOCS/09-AUDITS/` | SOT alignment, architecture, routing, multi-tenancy, and production readiness audits | `DOCS/09-AUDITS/SOT_ALIGNMENT_AUDIT.md` |

---

## 5. ADR Navigation (`DOCS/03-ADR/`)

- **[ADR-001](./DOCS/03-ADR/ADR-001.md)**: Primary Backend (`Laravel 13.x` + `PHP 8.4`) & Database (`MariaDB 10.11.19` + 3-Engine Portability) + Dual-Backend Continuity (`D-33`) vs. AI Studio Preview Runtime Adapter (`server.ts`)
- **[ADR-002](./DOCS/03-ADR/ADR-002.md)**: Authoritative Tenancy Discriminator Column (`business_id`) & Multi-Mode Tenancy (`D-35`)
- **[ADR-003](./DOCS/03-ADR/ADR-003.md)**: Canonical Production URL Format, Typed Deep Links, Contextual Query State & Legacy Redirects
- **[ADR-004](./DOCS/03-ADR/ADR-004.md)**: Separation of `.env` Secrets (`D-49`) from First-Time GUI Business Onboarding Wizard (`/onboarding`)
- **[ADR-005](./DOCS/03-ADR/ADR-005.md)**: Dedicated Native-Style Mobile Application Ecosystem (`/m/*`) & Multi-Signal Smart Experience Switching
- **[ADR-006](./DOCS/03-ADR/ADR-006.md)**: Zero-Frontend-Rewrite Decoupled State Store & Offline Static Build Preservation
- **[ADR-007](./DOCS/03-ADR/ADR-007.md)**: Enterprise Documentation Governance & 10-Pillar Repository Hierarchy (`DOCS/00-INDEX`..`09-AUDITS`)
- **[ADR-008](./DOCS/03-ADR/ADR-008.md)**: Platform Composition Strategy (`Apps`, `Modules`, `Plugins`, `Themes`, `Skins`, `Templates`, `Surfaces`, `Services`) & 5-Mode Device Experience
- **[ADR-009](./DOCS/03-ADR/ADR-009.md)**: Platform Composition & Enterprise Theming Architecture (`Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates`)

---

## 6. Requirements Navigation (`DOCS/04-REQUIREMENTS/`)

Whenever a user discusses or requests a requirement, classify it into:
1. **Original SOT Requirement**
2. **Enhancement**
3. **Addition**
4. **Future Candidate**
5. **Experimental Idea**

And cross-reference it in `REQUIREMENTS_MASTER.md`, `FEATURE_REGISTRY.md`, `ENHANCEMENT_REGISTRY.md`, and `REQUIREMENTS_TRACEABILITY.md`.

---

## 7. Developer & AI Expectations

- **Developer Expectations**: Keep code modular, strongly typed (`tsc --noEmit` = 0 errors), `business_id`-scoped, and RBAC-aware; consult `DECISION_HIERARCHY.md` and `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`) before modifying routes, modules, API contracts, themes, or skins.
- **AI Expectations**: Obey [`/AI_RULES.md`](./AI_RULES.md) strictly—never place ad-hoc docs in `/`, never conflate Skins with Themes, never claim `Laravel 12` or `AG Grid` or `backend/laravel/`, and always update `PROJECT_STATUS.md` and `DOCS/06-WORKLOGS/WORKLOG.md` after completing work.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `5.0.0` | `2026-04-12` | Chief Architect | Created universal `AGENTS.md` onboarding protocol in repository root. |
| `6.0.0` | `2026-04-12` | Chief Architect | Updated with `/apps/*` routing, `ADR-008` Platform Composition Strategy, and `ADR-009` Theme vs. Skin vs. Template architecture. |
| `7.0.0` | `2026-11-21` | Principal Architect | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated backend stack to **PHP 8.4 + Laravel 13.x** (15 modules in `app/Modules/*`), MariaDB `10.11.19` + 3-engine portability, `business_id` tenancy, 10 surfaces, Production Dual-Backend Continuity (`D-33`), corrected PRD paths, and synchronized exact `ADR-001`..`ADR-009` titles. |
