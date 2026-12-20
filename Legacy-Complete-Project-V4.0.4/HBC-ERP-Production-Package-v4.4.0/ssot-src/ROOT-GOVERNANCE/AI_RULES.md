# Document Metadata
Document ID: ROOT-GOV-003
Title: Mandatory Governance Rules & Guardrails for All AI Agents
Category: Repository Root Governance Layer
Owner: Chief Architect & Product Governance Lead
Status: Active
Version: 7.0.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: DECISION_HIERARCHY.md, AGENTS.md, CLAUDE.md, COPILOT.md, DOCS/03-ADR/ADR-001.md, DOCS/03-ADR/ADR-008.md, DOCS/03-ADR/ADR-009.md

---

# AI_RULES.md — Mandatory Governance Rules for All AI Agents

> **CRITICAL DIRECTIVE**: Every AI coding agent, assistant, or automated workflow operating in this repository MUST read and obey these rules before creating, modifying, moving, or deleting any code or documentation file.

---

## 1. SOT Authority Rules (Strict Priority Order)

All engineering and documentation decisions are governed by the following strict hierarchy (defined in full in [`/DECISION_HIERARCHY.md`](./DECISION_HIERARCHY.md)):

1. **Authoritative SOT PRDs (`/PRDs/FINAL-UPDATED-PRDs/`, `v3.2-SOT`)** — *Supreme baseline authority for product scope (`184` reqs, `362` features, `195` screens, `10` surfaces), domain logic, **PHP `8.4` + Laravel `13.x`** (15 modules in `/app/Modules/*`), **MariaDB `10.11.19`** (with 3-engine CI portability across MariaDB `10.11`, MySQL `8.4 LTS`, PostgreSQL `16`), **`business_id`** tenancy (`D-35`), **OpenAPI `3.1.0`** `/api/v1/*` contract (`D-21`), Sanctum cookie auth (`D-15`), **React `19` + Vite `8` + TanStack Router `1.x` / Query `5` / Table `v9` + Dexie `4`/SQLite + Capacitor `8.6` / Tauri `2.12`**, and optional **Google Apps Script + Google Sheets** continuity fallback (`D-33`).*
2. **ADRs (Architecture Decision Records)** (`/DOCS/03-ADR/ADR-001.md` .. `ADR-009.md`) — *Binding architectural rulings governing backend/preview dual-runtime separation, `business_id` tenancy, canonical clean URLs, `.env`/onboarding separation, mobile ecosystem, zero-frontend-rewrite policy, docs governance, platform composition, and theming.*
3. **Governance Documents** (`/DECISION_HIERARCHY.md`, `/AI_RULES.md`, `/DOCS/01-GOVERNANCE/*`) — *Mandatory structural, routing, surface boundary, and documentation rules.*
4. **Requirements Registry** (`/DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`, `REQUIREMENTS_TRACEABILITY.md`) — *Authoritative register of all 10-attribute requirements.*
5. **Feature Registry** (`/DOCS/04-REQUIREMENTS/FEATURE_REGISTRY.md`, `ENHANCEMENT_REGISTRY.md`) — *Catalog of implemented features, enhancements, and 5-stage frontend evolutions.*
6. **Implementation Documents** (`/PROJECT_STATUS.md`, `/DOCS/05-IMPLEMENTATION/*`) — *Current execution status, trackers, and release readiness.*

**Conflict Resolution Rule**: When any discrepancy exists between lower-level code/notes and a higher authority document, **the higher authority wins**.

---

## 2. AI Restrictions (What AI Agents Must NEVER Do)

AI agents must **NEVER**:

1. **Never Conflate Platform Composition Layers (`ADR-008`, `ADR-009`)**:
   ```text
   Apps  ≠  Modules  ≠  Plugins  ≠  Themes  ≠  Skins  ≠  Templates
   ```
   - **Never call a color/font/radius preset a "Theme"**: Visual color/typography/brand presets are **Skins** (`Brand Presets` / `Appearance Presets`).
   - **Themes** are full **Experience, Layout, Navigation, and Workspace Layers** (plus SOT token theme packages in `/themes/*`).
   - **Apps / Surfaces** (`/app/*`, `/pos/*`, `/field/*`, `/wh/*`, `/shop/*`, `/supplier/*`, `/driver/*`, `/msg/*`, `/ext/*`, `/m/*`, `/apps/*`) consume the **15 SOT Modules** (`/app/Modules/*`).
   - **Plugins** (Payments, WhatsApp, SMS Gateway, Google Maps, Marketplaces, AI Providers via Laravel AI SDK) are lifecycle-managed, admin-configured extensions—never hardcoded.
   - **Templates** (`58mm`/`80mm` POS Slip, `A4` Tax Invoice, Quotation, Receipt, Label, Purchase Order) are independently installable document print/export layouts.
2. **Never Limit Routing Thinking Only to Screen Sizes (`ADR-003`, `ADR-008`)**:
   - Enforce **one canonical clean URL format** via the Browser History API across all environments (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/field/*`, `/wh/*`, `/shop/*`, `/supplier/*`, `/driver/*`, `/msg/*`, `/ext/*`, `/m/*`) with typed entity deep links, query-based contextual state, and safe fallback on permission changes (`ADR-003` v5.0). Never emit `#/...` links in code or docs; legacy `#/...` bookmarks are auto-upgraded via `history.replaceState`.
3. **Never Introduce Technology Stack or Dual-Runtime Drift (`ADR-001`, `ADR-002`, `D-01`–`D-92`)**:
   - Never cite outdated **`Laravel 12`**, **`PHP 8.3+`**, non-existent **`backend/laravel/`**, **`AG Grid`** (explicitly rejected by `D-05`), **`Next.js`/`Inertia.js`** (explicitly rejected by `Doc 03 §0.7`), or split **`/api/b2b/v1/*`** namespaces.
   - Never treat the AI Studio Node.js simulator (`server.ts`) or browser `localStorage` as a replacement for the authoritative **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` (3-engine portable)** backend or **Dexie `4` / SQLite** offline store (`D-07`).
   - Never store access or refresh tokens in browser `localStorage`/`sessionStorage` (`D-15`, `PRD-AUTH-001`).
   - Always use **`business_id`** (`X-Business-Id`, `X-Branch-Id`) as the tenant discriminator (`ADR-002`, `D-35`).
4. **Never Hardcode Device Forcing (`ADR-005`, `ADR-008`)**:
   - Device routing (`Desktop`, `Mobile`, `Tablet`, `Kiosk`, `POS`) must remain device-aware, preference-aware, install-aware, and configurable via the Admin UI.
5. **Never Create Ad-Hoc Documentation in Repository Root**:
   - Only the 8 approved strategic command-center files (`README.md`, `PROJECT_STATUS.md`, `AI_RULES.md`, `CLAUDE.md`, `COPILOT.md`, `AGENTS.md`, `DECISION_HIERARCHY.md`, `VISION.md`) belong in `/`. All other documentation MUST reside in `/DOCS/00-INDEX/` through `/DOCS/09-AUDITS/`.
6. **Never Modify Immutable Authoritative PRDs or Archives**:
7. **Never Overwrite UX/Workflow History Without Recording Rationale**:
   - Record all UX/UI evolutions across the 5-stage lifecycle (`Original Feature`, `Enhancement`, `Addition`, `Redesign`, `Future Idea`) in `DOCS/07-UX-UI/UI_UX_DECISION_LOG.md`.

---

## 3. AI Obligations (What AI Agents Must ALWAYS Do)

1. **Automatically Classify New Requirements**: Classify every new user requirement into `Original SOT Requirement`, `Enhancement`, `Addition`, `Future Candidate`, or `Experimental Idea`.
2. **Update Traceability & Registries**: Update `REQUIREMENTS_MASTER.md`, `FEATURE_REGISTRY.md`, `ENHANCEMENT_REGISTRY.md`, and `REQUIREMENTS_TRACEABILITY.md` with all 10 required attributes.
3. **Update ADRs & Audit Trail**: Update `DOCS/03-ADR/`, `DOCS/06-WORKLOGS/WORKLOG.md`, and `/PROJECT_STATUS.md`, and increment `# Document Metadata` versions and `## Revision History` tables.
4. **Verify Build & Lint**: Run `compile_applet` and `lint_applet` before finishing any turn that changes code.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `5.0.0` | `2026-04-12` | Chief Architect | Created authoritative `AI_RULES.md` in repository root. |
| `6.0.0` | `2026-04-12` | Chief Architect | Added `Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates` (`ADR-008`, `ADR-009`) and `/apps/*` + `/erp/*` routing rules. |
| `7.0.0` | `2026-11-21` | Principal Architect | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): replaced `Laravel 12` / `PHP 8.3+` / old PRD paths with **PHP 8.4 + Laravel 13.x + MariaDB 10.11.19 (3-engine portability)**, `business_id`, `/api/v1/*`, Dexie 4/SQLite, TanStack Table v9 (AG Grid rejected), and Google Fallback (`D-33`). |
