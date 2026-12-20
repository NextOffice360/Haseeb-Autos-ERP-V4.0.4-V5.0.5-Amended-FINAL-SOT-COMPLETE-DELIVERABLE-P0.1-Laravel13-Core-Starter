# Document Metadata
Document ID: ROOT-GOV-005
Title: GitHub Copilot Onboarding & Coding Standards Guide
Category: Repository Root Governance Layer
Owner: Platform Architecture & Frontend UX Team
Status: Active
Version: 6.0.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: AGENTS.md, AI_RULES.md, DECISION_HIERARCHY.md, VISION.md, DOCS/07-UX-UI/UI_UX_DECISION_LOG.md

---

# COPILOT.md — GitHub Copilot Onboarding & Engineering Standards

> **Purpose**: Guides GitHub Copilot and IDE completion agents on product vision, `v3.2-SOT` architecture, UX priorities, frontend evolution goals, and governance standards.

---

## 1. Product Vision & Domain Identity

This platform is **Haseeb Autos ERP** — an **Enterprise Multi-Branch, Multi-Tenant Wholesale & Retail Automotive Spare-Parts ERP, B2B Ordering Portal, Counter POS, and Mobile Operations Ecosystem** (`v3.2-SOT`, see [`/VISION.md`](./VISION.md)):
- Built to scale from a **Single Multi-Branch Wholesale Business (`single_tenant_multi_branch`)** to **Multi-Tenant Cloud SaaS (`multi_tenant_saas`)**, **Hybrid deployments**, **White-Label Enterprise suites**, and a **B2B Supply Chain Marketplace** (`D-35`).
- Handles real-world wholesale spare-parts & multi-vertical distribution: OEM/vehicle fitment matching, 3-tier packaging UOM (`Piece` → `Pack` → `Carton`), FEFO/batch & bin inventory allocation, customer tier & contract pricing, credit-hold approval queues, counter demand sourcing, FBR fiscal invoicing, and trilingual (`en`, `ur` RTL, `ur-Latn` Roman Urdu — 4 display modes, `D-75`, `D-76`) operations.

---

## 2. Architecture & Routing Standards (`v3.2-SOT`)

1. **Think in Canonical Production URLs (`ADR-003` v5.0, `Doc 03 Part 2.1`)**:
   - Main ERP & Admin: `/app/*`, `/admin/*`
   - Counter POS: `/pos/*`
   - Field Sales & Warehouse: `/field/*`, `/wh/*`
   - Customer Storefront & Portal: `/shop/*`, `/m/shop`
   - Supplier, Driver, Messaging, Extension: `/supplier/*` (`/vendor`), `/driver/*`, `/msg/*`, `/ext/*`
   - Dedicated Internal Mobile ERP & Independent Apps: `/m/*`, `/apps/*`
   - *Canonical Standard (`ADR-003` v5.0)*: All environments use clean Browser History API paths with typed entity deep links and automatic `replaceState` redirects for legacy `#/...` bookmarks.
2. **Technology Stack & Dual-Runtime Discipline (`ADR-001`, `ADR-002`, `ADR-006`)**:
   - **Frontend**: React `19` + TypeScript `5.9`+ + Vite `8` + Tailwind CSS `4.3` + TanStack Router `1.x` / Query `5` / Table `v9` (**never introduce AG Grid**, `D-05`) + Zod `4` + Dexie `4` / SQLite (`D-07`) + `vite-plugin-pwa 2.0` (`D-24`) + Capacitor `8.6` / Tauri `2.12` + i18next `25`.
   - **State & API Facade**: Keep frontend interactions cleanly typed via `src/state/ErpContext.tsx` and the single versioned OpenAPI `3.1.0` `/api/v1/*` contract (`contract/openapi.yaml`, `X-Business-Id` header) so the UI cuts over cleanly from the temporary AI Studio `server.ts` preview simulator to the authoritative **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` (3-engine portable)** backend at `/app/Modules/*` — and supports optional **Google Apps Script + Google Sheets** continuity fallback (`D-33`).
3. **Configurable Device Experience (`ADR-005`, `ADR-008`)**:
   - Support Desktop, Mobile, Tablet (selectable), Kiosk (dedicated), and POS modes via preference-aware, admin-configurable routing—never hardcode unchangeable device locks.

---

## 3. UX Priorities & Frontend Evolution Goals

While preserving the enterprise shell, multi-tenant brandability, and surface boundaries, code completions and UI improvements should actively advance:
- **Zero Overflow & Single-Handed Mobile UX**: Responsive layouts with `0px` horizontal overflow, safe-area insets, and swipeable mobile bottom sheets/drawers.
- **Enterprise Action Transparency**: Classify actions by risk (`LOW`, `MEDIUM`, `HIGH`, `DESTRUCTIVE`), provide clear impact previews (`ActionGuardModal`), inline progress indicators (`InlineProgressButton` / `MultiStageActionCard`), and Undo/Rollback where reversible.
- **Zero Raw `<select>` Elements**: Use schema-driven `<SearchableSelect />` pickers with keyboard navigation and mobile bottom-sheet `role="listbox"`.
- **Trilingual RTL Logical Properties**: Always use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) so Urdu RTL requires zero separate stylesheets (`Doc 03 §0.16`).
- **Continuous Frontend Evolution (`DOCS/07-UX-UI/UI_UX_DECISION_LOG.md`)**: Log UX evolutions across the 5-stage lifecycle (`Original Feature`, `Enhancement`, `Addition`, `Redesign`, `Future Idea`).

---

## 4. Documentation Structure & Governance Standards

- **Constitutional Hierarchy**: Follow [`/DECISION_HIERARCHY.md`](./DECISION_HIERARCHY.md) (`1. v3.2-SOT PRDs in /PRDs/FINAL-UPDATED-PRDs/` > `2. ADRs` > `3. Governance` > `4. Requirements` > `5. Features` > `6. Implementation` > `7. Audits` > `8. Worklogs` > `9. Archives`).
- **Requirement Classification**: Classify every new requirement into `Original SOT Requirement`, `Enhancement`, `Addition`, `Future Candidate`, or `Experimental Idea` inside `DOCS/04-REQUIREMENTS/`.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `5.0.0` | `2026-04-12` | Platform Architecture Team | Created `COPILOT.md` onboarding guide in repository root. |
| `6.0.0` | `2026-11-21` | Principal Architect | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): aligned domain to Haseeb Autos ERP, trilingual (`en`/`ur`/`ur-Latn`), PHP `8.4` + Laravel `13.x` (`/app/Modules/*`), MariaDB `10.11.19` + 3-engine portability, `src/state/ErpContext.tsx`, `/api/v1/*`, TanStack Table v9, and Dexie 4/SQLite. |
