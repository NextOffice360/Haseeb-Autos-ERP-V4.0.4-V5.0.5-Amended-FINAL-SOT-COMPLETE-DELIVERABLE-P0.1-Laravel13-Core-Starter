# Document Metadata
Document ID: ROOT-GOV-007
Title: Repository Decision Hierarchy & Constitutional Authority Order
Category: Repository Root Governance Layer
Owner: Platform Owner & Chief Enterprise Architect
Status: Active
Version: 6.1.0
Created Date: 2026-04-12
Last Updated: 2026-12-11
Related Documents: AI_RULES.md, AGENTS.md, DOCS/01-GOVERNANCE/PROJECT_GOVERNANCE.md, DOCS/03-ADR/ADR_INDEX.md

---

# DECISION_HIERARCHY.md — Constitution of the Repository

> **Constitutional Rule**: This document defines the binding 9-level order of authority across the entire repository. **When conflicts occur between any two artifacts or code implementations, the higher authority wins.**

---

## 1. The 9-Tier Constitutional Priority Order

| Priority Rank | Authority Tier | Governing Artifacts & Locations | Scope of Authority |
| :---: | :--- | :--- | :--- |
| **1 (Supreme)** | **Authoritative SOT PRDs (`v3.2-SOT`)** | - `/PRDs/FINAL-UPDATED-PRDs/README.md`<br>- `01-Master-PRD/Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md`<br>- `02-Backend-PRD/Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md`<br>- `03-Frontend-PRD/Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md`<br>- `04-Implementation-Specification/Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | Supreme authority for target architecture (**PHP `8.4` + Laravel `13.x`** 15-module monolith in `/app/Modules/*`, **MariaDB `10.11.19`** + MySQL `8.4 LTS` / PostgreSQL `16` portability, **`business_id`** scoping, OpenAPI `3.1.0` `/api/v1/*`, **React `19` + Vite `8` + TanStack Router `1.x`/Query `5`/Table `v9` + Dexie `4`/SQLite + Capacitor `8.6`/Tauri `2.12`**, optional Google Apps Script fallback `D-33`), `D-01`–`D-92`, domain rules, security, and acceptance gates. Immutable baseline. |
| **2** | **ADRs (Architecture Decision Records)** | - `/DOCS/03-ADR/ADR_INDEX.md`<br>- `/DOCS/03-ADR/ADR-001.md` .. `ADR-009.md`<br>- `/specification/decisions/ADR-001-to-004-SOT-Governance.md` | Binding architectural rulings governing Laravel `13.x` + Dual-Backend Continuity vs. `server.ts` preview adapter (`ADR-001`), `business_id` tenancy (`ADR-002`), canonical clean URLs (`ADR-003`), `.env`/onboarding separation (`ADR-004`), Mobile ERP (`/m/*`, `ADR-005`), Zero-Frontend-Rewrite & static build (`ADR-006`), documentation hierarchy (`ADR-007`), platform composition & 5-mode device strategy (`ADR-008`), and theming vs. skins (`ADR-009`). |
| **3** | **Governance Documents** | - `/DECISION_HIERARCHY.md`, `/AI_RULES.md`, `/AGENTS.md`, `/VISION.md`<br>- `/DOCS/01-GOVERNANCE/*` | Enforces repository structure, documentation standards, requirement classification taxonomy, `/m/shop` surface boundaries (`SSB-01..10`), and static prototype preservation. |
| **4** | **Requirements Documents** | - `/DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`<br>- `/DOCS/04-REQUIREMENTS/REQUIREMENTS_TRACEABILITY.md`<br>- `/DOCS/04-REQUIREMENTS/GAP_ANALYSIS.md` | Authoritative 10-attribute register of all baseline `v3.2-SOT` requirements (`184` core), global directives, enhancements, additions, future candidates, and experimental ideas. |
| **5** | **Feature & Enhancement Registries** | - `/DOCS/04-REQUIREMENTS/FEATURE_REGISTRY.md`<br>- `/DOCS/04-REQUIREMENTS/ENHANCEMENT_REGISTRY.md`<br>- `/DOCS/07-UX-UI/UI_UX_DECISION_LOG.md` | Catalogs every functional module, `362` baseline features, screen capabilities, and 5-stage Frontend Evolution lifecycle entries. |
| **6** | **Implementation Documents** | - `/PROJECT_STATUS.md`<br>- `/DOCS/05-IMPLEMENTATION/*`<br>- `/DOCS/02-ARCHITECTURE/*` | Tracks real-time module completion, release readiness, deployment profiles (Profile 1 Shared Hosting & Profile 2 VPS Docker), and SaaS activation checklists. |
| **7** | **Audits & Verification Reports** | - `/DOCS/09-AUDITS/*`<br>- `/DOCS/07-UX-UI/SCREEN_AUDITS.md` | Evidence-based compliance, SOT alignment, routing, multi-tenancy, visual Playwright, and production readiness audits. |
| **8** | **Worklogs & Changelogs** | - `/DOCS/06-WORKLOGS/WORKLOG.md`<br>- `/DOCS/06-WORKLOGS/CHANGELOG.md`<br>- `/DOCS/06-WORKLOGS/DECISION_LOG.md`<br>- `/DOCS/06-WORKLOGS/MILESTONE_HISTORY.md` | Chronological engineering session logs, release notes, and milestone gate records. |

---

## 2. Conflict Resolution Protocol

When a developer or AI agent encounters a conflict between any two sources (for example, between runtime prototype code in `server.ts` and an SOT PRD, or between an older worklog entry and `v3.2-SOT`):

1. **Compare Ranks (`1` through `9`)**: Identify the Priority Rank of both sources in the table above.
2. **Higher Authority Wins**: The artifact with the higher Priority Rank (`1` is highest, `9` is lowest) is legally binding.
3. **Formal Exception Path via ADR**:
   - Lower-tier implementation code may only adapt a Tier 1 SOT PRD constraint (such as running `server.ts` on Port `3000` inside the AI Studio Node container) if that adaptation is explicitly authorized and bounded by a **Tier 2 ADR** (`ADR-001`, `ADR-006`) that preserves the Tier 1 production target.
4. **Remediate & Log**: Update the lower-authority file or code to align with the higher authority, and record the correction in `DOCS/06-WORKLOGS/WORKLOG.md`.

---

## Rank-2 Governance Instruments added 2026-12-11 (Stage 4 / Stage 5)

- **Tier-1 (SOT PRDs)** remain `/PRDs/FINAL-UPDATED-PRDs/01..04` (`v3.2-SOT`), extended by the Proposed Stage-5 supplements in `/PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/` (PRD-DEV/ISL/UXV/PLS-001) and the `/SPEC-PACKAGE/` artifacts — supplements never amend closed decisions.
- **Tier-2 (ADRs + freezes)**: `DOCS/03-ADR/ADR_INDEX.md` v9.0.0 governs `ADR-001..025` (next free slot `ADR-026`); `DOCS/02-ARCHITECTURE/STAGE4_MASTER_SOT_FREEZE.md` v1.1.0 (`FRZ-01..31`) is the canonical-baseline register binding immediately below the SOT PRDs; `DOCS/02-ARCHITECTURE/STAGE5_EXPERT_ALIGNMENT_PLAN.md` sequences the Stage-5 wave (W25–W32) without displacing the backend cutover.
- **Change control**: dual sign-off (Product Governance Lead + Engineering Lead) required before any dev ticket that touches a frozen baseline.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `5.0.0` | `2026-04-12` | Platform Owner & Chief Architect | Established constitutional `DECISION_HIERARCHY.md` in repository root. |
| `6.1.0` | `2026-12-11` | Principal Architect | Added Rank-2 governance instruments (Stage-4 Freeze FRZ-01..31, Stage-5 Plan, ADR-001..025 registry, SPEC-PACKAGE) and the dual-sign-off change-control rule. |
| `6.0.0` | `2026-11-21` | Principal Architect | Reconciled Tier 1 SOT PRD paths to `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`), updated authoritative stack to PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` (3-engine portability), `business_id`, and exact `ADR-001`..`ADR-009` scopes. |
