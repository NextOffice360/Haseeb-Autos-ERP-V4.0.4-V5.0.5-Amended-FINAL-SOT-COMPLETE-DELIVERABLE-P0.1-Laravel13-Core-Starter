# Project Governance & Architectural Change Control Charter

Document ID: GOV-002
Version: 3.7.0
Status: Approved & Active
Owner: Product Governance
Created: 2026-11-15
Last Updated: 2026-11-21
Last Modified By: Principal Architect
Category: 01-GOVERNANCE
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/*` (`v3.2-SOT`)
Related Documents: `DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`, `DOCS/03-ADR/ADR_INDEX.md`

---

## 1. Governing Authority Hierarchy

In the event of any ambiguity between code, sprint notes, or runtime configuration, authority is resolved strictly in this order:
1. **Original & Updated Source-of-Truth PRDs (`/PRDs/FINAL-UPDATED-PRDs/01..04`)**
2. **Owner Product Governance Directives (`DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`)**
3. **Normative Security Boundaries (`DOCS/01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md`)**
4. **Approved Architecture Decision Records (`DOCS/03-ADR/ADR-001.md`..`ADR-009.md`)**
5. **Master Requirements & Feature Registries (`DOCS/04-REQUIREMENTS/*`)**

---

## 2. Classification of Runtime Adaptations (`Category A` vs. `Category B`)

Because this repository operates both as an interactive UX/workflow validation platform inside the Google AI Studio Node.js preview environment and as the canonical monorepo for the **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19`** (3-engine portable) production deployment (plus optional **Google Apps Script + Google Sheets** continuity fallback per `D-33`), every implementation difference from the SOT PRDs is governed by a strict two-category classification:

### 2.1 Category A — Permitted Temporary Preview Runtime Adaptation
- **Definition:** An adapter introduced **solely** because the AI Studio Cloud preview container executes a single Node.js process on port `3000` without a PHP-FPM `8.4` or MariaDB `10.11.19` daemon.
- **Examples:**
  - `server.ts` (Express `4.21` preview API & in-memory seed snapshot) standing in for `/api/v1/*` during preview sessions (`ADR-001`).
  - Legacy `#/...` bookmark auto-redirect (`history.replaceState`) in `src/router/routes.ts` preserving backwards compatibility while serving **100% clean production History API URLs** (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/m/*`) everywhere (`ADR-003` v5.0).
- **Governance Rules for Category A:**
  1. Must be explicitly documented in `DOCS/03-ADR/` and `DOCS/02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md`.
  2. Must be isolated behind a single adapter boundary (`src/state/ErpContext.tsx`, `src/router/routes.ts`) so that cutting over to **Laravel `13.x` + MariaDB `10.11.19`** requires **zero frontend component rewrites**.
  3. Must never be described as a permanent replacement for the SOT **Laravel `13.x` + MariaDB** architecture.

### 2.2 Category B — Unauthorized Architecture Drift (Prohibited)
- **Definition:** Any unapproved change to schema column names, module topology, route structures, or P0 functional scope that conflicts with the SOT PRDs and is **not** required by container runtime limitations.
- **Governance Rule for Category B:**
  - Must be **reverted or remediated immediately** upon discovery.

---

## 3. Change Control & Review Workflow

1. **Before Implementing Any Change:**
   - Check `DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md` and `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`.
   - Verify whether the change touches a Tier 1 invariant (forbidden), Tier 2 UX/workflow evolution (log in decision logs), Tier 3 GUI setting, Tier 4 ADR boundary, or Tier 5 PRD boundary.
2. **During Implementation:**
   - Preserve 100% of existing validated frontend features (`Zero Frontend Rewrite`).
   - Maintain unit test coverage (`src/core/*.test.ts`) and TypeScript strictness (`npm run lint`).
3. **After Implementation:**
   - Log the change in `DOCS/04-REQUIREMENTS/FEATURE_REGISTRY.md` (or `ENHANCEMENT_REGISTRY.md`), `DOCS/06-WORKLOGS/WORKLOG.md`, and `DOCS/06-WORKLOGS/CHANGELOG.md`.

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-15 | 3.6.0 | Created formal Project Governance & Architectural Change Control Charter in `DOCS/01-GOVERNANCE/PROJECT_GOVERNANCE.md`. |
| 2026-11-21 | 3.7.0 | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated `Laravel 12` → `Laravel 13.x` + `PHP 8.4` + `MariaDB 10.11.19` and indexed `ADR-001`..`ADR-009`. |
