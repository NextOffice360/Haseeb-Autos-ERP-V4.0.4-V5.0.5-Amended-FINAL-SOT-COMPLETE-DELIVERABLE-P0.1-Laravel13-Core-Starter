# Master Project Knowledge Base — Haseeb Autos Unified Enterprise ERP

Document ID: DOC-IDX-000
Version: 3.8.0
Status: Approved & Authoritative Entry Point
Owner: Product Governance & Chief Enterprise Architect
Created: 2026-11-12
Last Updated: 2026-12-04
Last Modified By: Principal Full-Stack Architect
Category: 00-INDEX / Master Knowledge Base
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/*` (`v3.2-SOT` + `v3.3.5-SOT` Addenda)
Related Documents: `DOCS/00-INDEX/DOCUMENT_REGISTRY.md`, `DOCS/00-INDEX/DOCUMENT_MAP.md`, `DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`

---

## 1. Purpose of This Document (Start Here for All Future Engineers & AI Agents)

**`DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md`** is the **single authoritative entry point** for the entire **Haseeb Autos Unified Enterprise ERP** repository.

Whenever any engineer, architect, auditor, or AI coding agent resumes work on this project, **start here first**. This document prevents institutional knowledge from scattering across dozens of root files and links directly to:
1. **Authoritative Source-of-Truth (SOT) PRDs** (`/PRDs/FINAL-UPDATED-PRDs/`)
2. **Governance & Platform Principles** (`DOCS/01-GOVERNANCE/`)
3. **Architecture & SaaS/Device/Deployment Strategy** (`DOCS/02-ARCHITECTURE/`)
4. **Architecture Decision Records (`ADR-001`–`ADR-009`)** (`DOCS/03-ADR/`)
5. **Requirements, Feature & Enhancement Registries** (`DOCS/04-REQUIREMENTS/`)
6. **Implementation Trackers, Module Matrix & Release Readiness** (`DOCS/05-IMPLEMENTATION/`)
7. **Chronological Worklogs, Changelogs & Decision Logs** (`DOCS/06-WORKLOGS/`)
8. **UI/UX Decisions, Workflow Decisions, Screen Audits & Mobile/PWA Strategy** (`DOCS/07-UX-UI/`)
9. **Product Roadmap, Platform Capabilities & Future Backlog** (`DOCS/08-PRODUCT/`)
10. **SOT Alignment, Architecture, Routing, Multi-Tenancy & Production Readiness Audits** (`DOCS/09-AUDITS/`)

---

## 2. Non-Negotiable Constitutional Rules (Read Before Writing Any Code)

1. **No New Documentation in Project Root (`Rule 1`):**
   - Never create `.md` reports, audits, TODOs, or trackers in the repository root (`/`). All documentation lives strictly inside `DOCS/00-INDEX/` through `DOCS/09-AUDITS/`.
2. **SOT PRDs Are the Sole Governing Authority:**
   - `/PRDs/FINAL-UPDATED-PRDs/01-Master-PRD/Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md`
   - `/PRDs/FINAL-UPDATED-PRDs/02-Backend-PRD/Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md`
   - `/PRDs/FINAL-UPDATED-PRDs/03-Frontend-PRD/Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md`
   - `/PRDs/FINAL-UPDATED-PRDs/04-Implementation-Specification/Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md`
3. **Zero Frontend Rewrite & 100% Feature Preservation Law:**
   - The validated React 19 + TypeScript + Tailwind CSS v4 frontend (`src/**`) is a permanent, high-value asset (`412` live features across `11` surface namespaces). Never delete or regress validated screens, workflows, mobile docks, or domain calculators. Always **enhance, expand, refine, or reorganize**.
4. **Production URLs First (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`):**
   - Design, implement, and document all routes using **one canonical clean production URL format** via the Browser History API (`/app/dashboard`, `/admin/roles`, `/pos/shifts`, `/m/dashboard`, `/m/shop`, `/m/orders`) with typed entity deep links and contextual query params (`ADR-003` v5.0). Legacy `#/...` bookmarks auto-upgrade cleanly via `history.replaceState`.
5. **Target Backend, Continuity Fallback & Preview Runtime (`ADR-001` & `ADR-002`):**
   - **Production Target (`v3.2-SOT`):** **PHP `8.4`** + **Laravel `13.x`** Modular Monolith (`/app/Modules/*` — 15 domain modules) + **MariaDB `10.11.19`** (`179` tables / `1,971` columns scoped by `business_id` and `X-Business-Id`, verified in CI against MariaDB `10.11`, MySQL `8.4 LTS`, and PostgreSQL `16`), single **OpenAPI `3.1.0`** `/api/v1/*` contract (`598` ops), supporting **Profile 1 Shared Hosting (`20i/StackCP`)**, **Profile 2 Linux VPS Docker Compose**, and Multi-Tenant SaaS (`D-35`).
   - **Production Continuity Fallback (`D-33`):** Optional independent **Google Apps Script + Google Sheets** fallback (`/deploy/fallback/`) with writer authority & epoch fencing during primary outages.
   - **Preview Adapter (Category A Temporary):** `server.ts` (Node.js/Express on port `3000`) is a temporary preview runtime adaptation exclusively for the AI Studio container.
6. **Mandatory UI/UX Invariants:**
   - **Universal Typable Steppers:** Every quantity stepper must use `<input type="number" inputMode="numeric">` with `onFocus={(e) => e.target.select()}`—never click-only `<span>` elements.
   - **Mobile Bottom Nav Clearance:** On `/m/shop`, the Quick Basket Manager dock sits strictly at `bottom-12 md:bottom-2` above the `h-12` mobile bottom navigation menu and auto-hides on the Support Chat screen.
   - **Shop Portal Isolation (`SSB-01`..`SSB-10`):** Zero exposure of `costPrice`, `marginPct`, `binCode`, supplier IBANs, or staff App Switcher inside `/m/shop`.

---

## 3. Master Navigation Directory Across All 10 `DOCS/` Pillars

### Pillar 00 — Index & Discovery (`DOCS/00-INDEX/`)
- [`DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md`](./MASTER_PROJECT_KNOWLEDGE_BASE.md) — **Master Entry Point (This File)**
- [`DOCS/00-INDEX/README.md`](./README.md) — Quick-start guide to the documentation tree
- [`DOCS/00-INDEX/DOCUMENT_REGISTRY.md`](./DOCUMENT_REGISTRY.md) — Master inventory of all maintained & archived documents (`Rule 7`)
- [`DOCS/00-INDEX/DOCUMENT_MAP.md`](./DOCUMENT_MAP.md) — End-to-end traceability flow map from SOT PRDs to Audits (`Rule 8`)

### Pillar 01 — Governance & Standards (`DOCS/01-GOVERNANCE/`)
- [`DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`](../01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md) — 5 Governance Tiers (What never changes, What evolves, GUI config, ADR gate, PRD gate)
- [`DOCS/01-GOVERNANCE/PROJECT_GOVERNANCE.md`](../01-GOVERNANCE/PROJECT_GOVERNANCE.md) — Category A vs. Category B classification & architectural change control
- [`DOCS/01-GOVERNANCE/REQUIREMENTS_GOVERNANCE.md`](../01-GOVERNANCE/REQUIREMENTS_GOVERNANCE.md) — Requirement capture policy (`Rule 10`) & Frontend Evolution Log rules (`Rule 11`)
- [`DOCS/01-GOVERNANCE/DOCUMENTATION_STANDARDS.md`](../01-GOVERNANCE/DOCUMENTATION_STANDARDS.md) — Mandatory folder hierarchy, metadata headers (`Rule 5`), revision history (`Rule 6`), and archival rules (`Rules 1–11`)
- [`DOCS/01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md`](../01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md) — Normative security & isolation contract (`SSB-01`..`SSB-10`) for `/m/shop`

### Pillar 02 — Architecture & Infrastructure (`DOCS/02-ARCHITECTURE/`)
- [`DOCS/02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md`](../02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md) — Master log of architectural decisions (`ADR-001`..`ADR-007` & `D-01`..`D-92`)
- [`DOCS/02-ARCHITECTURE/ARCHITECTURE_COMPLIANCE_MASTER.md`](../02-ARCHITECTURE/ARCHITECTURE_COMPLIANCE_MASTER.md) — Consolidated master merging all compliance reviews, remediation reports, and validation audits (`Rule 3`)
- [`DOCS/02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md`](../02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md) — Local Dev, Static Offline Build (`dist/`), Shared PHP Hosting, Ubuntu VPS, and Cloud runbooks
- [`DOCS/02-ARCHITECTURE/SAAS_ACTIVATION_ROADMAP.md`](../02-ARCHITECTURE/SAAS_ACTIVATION_ROADMAP.md) — `single_tenant_multi_branch` → `multi_tenant_saas` → `hybrid` (`D-35`) roadmap
- [`DOCS/02-ARCHITECTURE/DEVICE_STRATEGY.md`](../02-ARCHITECTURE/DEVICE_STRATEGY.md) — 8-profile multi-signal hardware detection & Smart Experience Switching

### Pillar 03 — Architecture Decision Records (`DOCS/03-ADR/`)
- [`DOCS/03-ADR/ADR_INDEX.md`](../03-ADR/ADR_INDEX.md) — Index of all formal ADRs (`ADR-001`–`ADR-009`)
- [`DOCS/03-ADR/ADR-001.md`](../03-ADR/ADR-001.md) — Primary Backend (`Laravel 13.x` + `PHP 8.4`), Database (`MariaDB 10.11.19` + 3-Engine Portability) & Continuity Fallback (`D-33`) vs. Preview Adapter (`server.ts`)
- [`DOCS/03-ADR/ADR-002.md`](../03-ADR/ADR-002.md) — Authoritative Tenancy Discriminator (`business_id` & `X-Business-Id`, `D-35`)
- [`DOCS/03-ADR/ADR-003.md`](../03-ADR/ADR-003.md) — Canonical Production URL Format, Typed Deep Links, Contextual Query State & Legacy Redirects (`v5.0`)
- [`DOCS/03-ADR/ADR-004.md`](../03-ADR/ADR-004.md) — First-Time Business Setup Wizard (`/app/onboarding`) & `.env` Separation (`D-49`)
- [`DOCS/03-ADR/ADR-005.md`](../03-ADR/ADR-005.md) — Dedicated Mobile Ecosystem (`/m/*`) & Multi-Signal Smart Experience Switching
- [`DOCS/03-ADR/ADR-006.md`](../03-ADR/ADR-006.md) — Zero-Frontend-Rewrite Decoupled State (`ErpContext` + Dexie `4`/SQLite) & Offline Static Build
- [`DOCS/03-ADR/ADR-007.md`](../03-ADR/ADR-007.md) — Enterprise Documentation Governance & 10-Pillar Repository Hierarchy
- [`DOCS/03-ADR/ADR-008.md`](../03-ADR/ADR-008.md) — Platform Composition Strategy & 5-Mode Adaptive Device Experience
- [`DOCS/03-ADR/ADR-009.md`](../03-ADR/ADR-009.md) — Platform Composition & Enterprise Theming Architecture (`Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates`)

### Pillar 04 — Requirements & Feature Registries (`DOCS/04-REQUIREMENTS/`)
- [`DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`](../04-REQUIREMENTS/REQUIREMENTS_MASTER.md) — Authoritative master requirements register
- [`DOCS/04-REQUIREMENTS/FEATURE_REGISTRY.md`](../04-REQUIREMENTS/FEATURE_REGISTRY.md) — Complete registry of all `412` features with Frontend Evolution Log tags (`Rule 10` & `Rule 11`)
- [`DOCS/04-REQUIREMENTS/ENHANCEMENT_REGISTRY.md`](../04-REQUIREMENTS/ENHANCEMENT_REGISTRY.md) — Post-PRD UX, mobile, print, and workflow enhancements (`ENH-001`..`ENH-010`)
- [`DOCS/04-REQUIREMENTS/REQUIREMENTS_TRACEABILITY.md`](../04-REQUIREMENTS/REQUIREMENTS_TRACEABILITY.md) — End-to-end PRD-to-Code-to-Test traceability matrix
- [`DOCS/04-REQUIREMENTS/GAP_ANALYSIS.md`](../04-REQUIREMENTS/GAP_ANALYSIS.md) — Reconciled Frontend (0 UI gaps) vs. Backend/Production Cutover gap analysis

### Pillar 05 — Implementation & Release Tracking (`DOCS/05-IMPLEMENTATION/`)
- [`DOCS/05-IMPLEMENTATION/PROJECT_IMPLEMENTATION_TRACKER.md`](../05-IMPLEMENTATION/PROJECT_IMPLEMENTATION_TRACKER.md) — Master phase gates, sprint checklists, and QA/UAT verification tracker
- [`DOCS/05-IMPLEMENTATION/IMPLEMENTATION_STATUS.md`](../05-IMPLEMENTATION/IMPLEMENTATION_STATUS.md) — Real-time completion scorecard across Frontend, Backend, DB, PWA, and SaaS layers
- [`DOCS/05-IMPLEMENTATION/MODULE_COMPLETION_MATRIX.md`](../05-IMPLEMENTATION/MODULE_COMPLETION_MATRIX.md) — Completion matrix across all 15 Backend Modules and 11 Frontend Surfaces
- [`DOCS/05-IMPLEMENTATION/RELEASE_READINESS.md`](../05-IMPLEMENTATION/RELEASE_READINESS.md) — Release readiness sign-off criteria for Preview, Phase 1 Shared Hosting, Phase 2 VPS, and Phase 3 SaaS

### Pillar 06 — Worklogs & History (`DOCS/06-WORKLOGS/`)
- [`DOCS/06-WORKLOGS/WORKLOG.md`](../06-WORKLOGS/WORKLOG.md) — Chronological engineering worklog across Sessions `S1`–`S27`
- [`DOCS/06-WORKLOGS/CHANGELOG.md`](../06-WORKLOGS/CHANGELOG.md) — Structured versioned release changelog (`v1.0.0` → `v6.6.0`)
- [`DOCS/06-WORKLOGS/DECISION_LOG.md`](../06-WORKLOGS/DECISION_LOG.md) — Unified cross-domain decision log index (`DEC-001`–`DEC-018` / `D-93`–`D-98`)
- [`DOCS/06-WORKLOGS/MILESTONE_HISTORY.md`](../06-WORKLOGS/MILESTONE_HISTORY.md) — Major project milestone completion timeline
- [`DOCS/06-WORKLOGS/RAW_INPUT_LOG.md`](../06-WORKLOGS/RAW_INPUT_LOG.md) — Mandatory append-only verbatim Owner directive log (`RAW-17`–`RAW-24`)

### Pillar 07 — UX/UI, Workflows & Mobile/PWA (`DOCS/07-UX-UI/`)
- [`DOCS/07-UX-UI/DESIGN.md`](../07-UX-UI/DESIGN.md) — Authoritative Design System, 3 Experience Themes (`enterprise-classic`, `nextgen-enterprise`, `hbc-branded-enterprise`), Live Typography Studio & Canonical Routing Contract
- [`DOCS/07-UX-UI/UI_UX_DECISION_LOG.md`](../07-UX-UI/UI_UX_DECISION_LOG.md) — Recorded UI/UX & ergonomic decisions + 5-stage Frontend Evolution Log
- [`DOCS/07-UX-UI/WORKFLOW_DECISION_LOG.md`](../07-UX-UI/WORKFLOW_DECISION_LOG.md) — End-to-end ERP workflow decisions (`WFD-001`..`WFD-007`)
- [`DOCS/07-UX-UI/SCREEN_AUDITS.md`](../07-UX-UI/SCREEN_AUDITS.md) — Exhaustive screen-by-screen audit matrix across all 11 surface namespaces
- [`DOCS/07-UX-UI/DESIGN_PRINCIPLES.md`](../07-UX-UI/DESIGN_PRINCIPLES.md) — 5-Layer Operational Workspace Standard & 8 Mandatory Screen Questions
- [`DOCS/07-UX-UI/MOBILE_PWA_STRATEGY.md`](../07-UX-UI/MOBILE_PWA_STRATEGY.md) — Dedicated Mobile Ecosystem (`/m/*`), Configurable Expandable vs Classic Bottom Tab Bar (`D-96`), PWA Safe-Update Guard & Offline Static Demo ZIP strategy

### Pillar 08 — Product Strategy & Backlog (`DOCS/08-PRODUCT/`)
- [`DOCS/08-PRODUCT/PRODUCT_ROADMAP.md`](../08-PRODUCT/PRODUCT_ROADMAP.md) — Track 0 UX Validation → Phase 1 Shared Hosting → Phase 2 VPS → Phase 3 Multi-Tenant SaaS
- [`DOCS/08-PRODUCT/PLATFORM_CAPABILITIES.md`](../08-PRODUCT/PLATFORM_CAPABILITIES.md) — Complete executive & commercial capability catalog
- [`DOCS/08-PRODUCT/FUTURE_FEATURE_BACKLOG.md`](../08-PRODUCT/FUTURE_FEATURE_BACKLOG.md) — Prioritized backlog of Future Ideas & Phase P8+ candidates (`Rule 11`)

### Pillar 09 — Formal Audits (`DOCS/09-AUDITS/`)
- [`DOCS/09-AUDITS/SOT_ALIGNMENT_AUDIT.md`](../09-AUDITS/SOT_ALIGNMENT_AUDIT.md) — Comprehensive SOT PRD alignment & feature reconciliation audit
- [`DOCS/09-AUDITS/ARCHITECTURE_AUDIT.md`](../09-AUDITS/ARCHITECTURE_AUDIT.md) — Evidence-based backend, database, stack, and technical debt audit
- [`DOCS/09-AUDITS/ROUTING_AUDIT.md`](../09-AUDITS/ROUTING_AUDIT.md) — Production URL (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`) & Hash Adapter audit
- [`DOCS/09-AUDITS/MULTITENANCY_AUDIT.md`](../09-AUDITS/MULTITENANCY_AUDIT.md) — Multi-tenancy (`business_id`, `D-35`, `A-02`) & tenant isolation audit
- [`DOCS/09-AUDITS/PRODUCTION_READINESS_AUDIT.md`](../09-AUDITS/PRODUCTION_READINESS_AUDIT.md) — Independent production readiness scorecard, data survival matrix & shared hosting audit

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-12 | 1.0.0 | Initial PRD baseline & architecture index established. |
| 2026-11-14 | 3.2.0 | Added `/DOCS/00_README_AND_INDEX.md` and operational workspace blueprints. |
| 2026-11-15 | 3.5.0 | Added Product Vision, Routing, Device, PWA, and SaaS governance registries. |
| 2026-11-15 | 3.6.0 | Created `DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md` as the single authoritative project entry point and standardized the 10-pillar `DOCS/` hierarchy (`Rules 1–11`). |
| 2026-11-21 | 3.7.0 | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated `Laravel 12` → `Laravel 13.x` + `PHP 8.4`, documented 3-engine DB portability & `D-33` Continuity Fallback, and indexed `ADR-008` & `ADR-009`. |
| 2026-12-04 | 3.8.0 | Synchronized with `v3.3.5-SOT` PRD Addenda (`RAW-21`–`RAW-24`), indexed `RAW_INPUT_LOG.md` & `DESIGN.md`, and updated worklog/changelog/decision cross-references (`127/127` unit tests). |
