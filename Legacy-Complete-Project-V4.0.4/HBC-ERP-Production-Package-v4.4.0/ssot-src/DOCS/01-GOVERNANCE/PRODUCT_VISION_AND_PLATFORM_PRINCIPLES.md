# Product Vision & Platform Governance Principles

Document ID: GOV-001
Version: 3.6.0
Status: Approved & Constitutional
Owner: Product Governance
Created: 2026-11-15
Last Updated: 2026-11-15
Last Modified By: Enterprise Architecture & Governance Engine
Category: 01-GOVERNANCE
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/*` (`01-Master-PRD`, `02-Backend-PRD`, `03-Frontend-PRD`, `04-Implementation-Specification`)
Related Documents: `DOCS/01-GOVERNANCE/PROJECT_GOVERNANCE.md`, `DOCS/01-GOVERNANCE/REQUIREMENTS_GOVERNANCE.md`, `DOCS/03-ADR/ADR_INDEX.md`

---

## 1. Purpose of This Constitution

As the Haseeb Autos Unified Enterprise ERP grows across **11 operational surface namespaces**, **15 backend domain modules**, **179 relational database tables**, **45+ administrative workspaces**, and a complete **Dedicated Mobile Application Ecosystem (`/m/*`)**, different decisions require strictly separated levels of governance.

This document establishes the five immutable governance tiers:
1. **What Must Never Change** (Constitutional Foundations)
2. **What May Evolve** (Continuous UX, Mobile & Workflow Refinement)
3. **What May Be Configured via GUI** (Zero-Developer Owner Control)
4. **What Requires Formal ADR Approval** (Architectural & Technical Contracts)
5. **What Requires Formal SOT PRD Updates** (Scope, Domain & Commercial Model Changes)

---

## 2. Tier 1 — What Must NEVER Change (Constitutional Foundations)

The following foundational pillars are locked by the SOT PRDs and Owner Mandate and **must never be removed, weakened, or replaced** during any prototype or production iteration:

1. **Authoritative Target Architecture (`D-01`, `D-02`, `D-04`, `01-Master-PRD §2.5`):**
   - **Phase 1:** PHP `8.4` + Laravel Modular Monolith (`app/Modules/*` across 15 domain modules) + MariaDB `10.11` (`179 tables`) running on Shared Hosting without requiring Redis or persistent background daemons (cron-driven queues).
   - **Phase 2:** Ubuntu VPS + Redis + Queue Workers (an infrastructure upgrade, never a rewrite).
   - **Phase 3:** Multi-Tenant SaaS Activation (`D-35`) + optional supporting Node.js/NestJS sidecar services.
2. **Authoritative Tenancy Model & Discriminator (`D-35`, `A-02`, `02-Backend-PRD §2.1 & §2.4`):**
   - One codebase supporting 3 operating modes via configuration (`single_tenant_multi_branch`, `multi_tenant_saas`, `hybrid`).
   - Shared-Database / Shared-Schema isolation keyed strictly by **`business_id`** (`BIGINT UNSIGNED NOT NULL`) and HTTP header **`X-Business-Id`**.
3. **Authoritative Production URL Structure (`D-03` & `ADR-003`):**
   - All product design, navigation, deep-links, QR codes, notifications, and documentation must target clean production URLs:
     - `/app/*` (Main ERP Desktop/Tablet IDE Workspace)
     - `/admin/*` (Platform, Security, Users, Roles, Tenancy & System Governance)
     - `/pos/*` (Counter POS Register, Shifts & Cash Drawer Operations)
     - `/m/*` (Complete Dedicated Native-Style Mobile Application Ecosystem: `/m/dashboard`, `/m/shop`, `/m/orders`, `/m/customers`, `/m/sales`, `/m/inventory`, `/m/delivery`, `/m/warehouse`, `/m/field-sales`, `/m/profile`, `/m/settings`, `/m/notifications`)
   - Clean Browser History API URLs (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/m/*`) are enforced everywhere (`ADR-003` v5.0). Legacy `#/...` bookmarks automatically upgrade via `history.replaceState`.
4. **Frontend Preservation & Zero-Regression Law:**
   - Validated frontend screens, components, IDE shell features, mobile ergonomics, PWA capabilities, scannable print studio templates, and domain engines (`src/core/*`) **must never be deleted or rewritten from scratch**.
   - Every iteration must **Enhance, Expand, Refine, Reorganize, or Modernize**—never discard validated work.
5. **Financial, Inventory & Security Integrity Invariants:**
   - Balanced Double-Entry Accounting (`DR === CR` on every posted journal).
   - Honest 3-State Stock Availability (`IN_STOCK`, `ON_ORDER`, `NOT_AVAILABLE`—never fabricate stock).
   - Deterministic 8-Step Pricing Waterfall with auditable `PriceTrace`.
   - Strict Customer Portal Isolation (`DOCS/01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md` `SSB-01`..`SSB-10`: zero leakage of cost price, gross margin, warehouse bins, or other customers' data).
   - Universal Typable Numeric Inputs (`<input type="number" inputMode="numeric">`) across all quantity steppers—never hardcoded click-only spans.
   - Offline-First Continuity with collision-free provisional numbering (`TMP-<branch>-<device>-<seq>`) and idempotent replay.

---

## 3. Tier 2 — What May Evolve Continuously (UX, Mobile & Workflow Refinement)

The following areas are actively encouraged to evolve across sprints to achieve **Frontend Excellence**, provided they preserve Tier 1 invariants and are logged in `DOCS/07-UX-UI/UI_UX_DECISION_LOG.md`, `DOCS/07-UX-UI/WORKFLOW_DECISION_LOG.md`, and `DOCS/04-REQUIREMENTS/ENHANCEMENT_REGISTRY.md`:

1. **Screen Organization & Information Hierarchy:**
   - Reorganizing dense screens into progressive disclosure layers, collapsible summary strips, 6-tab expandable row mini-workspaces, and contextual side drawers.
2. **Workflow Sequencing & Click-Count Reduction:**
   - Streamlining multi-step user journeys (e.g., Quote → Order → Invoice → Dispatch; Demand → PO → GRN → 3-Way Match; Customer RMA selection) to reduce clicks and keystrokes.
3. **Dedicated Mobile Ecosystem Expansion (`/m/*`):**
   - Expanding `/m/*` beyond `/m/shop` into a full native-grade mobile workspace (`/m/dashboard`, `/m/orders`, `/m/customers`, `/m/sales`, `/m/inventory`, `/m/delivery`, `/m/warehouse`, `/m/field-sales`, `/m/profile`, `/m/settings`, `/m/notifications`) with bottom sheets, swipe gestures, sticky actions, and skeleton loading.
4. **Smart Context-Aware Actions & Micro-Interactions:**
   - Inline quick actions, predictive next-step suggestions, keyboard shortcuts (`F1`–`F12`, `Cmd/Ctrl+K`), and optical barcode/QR scanning HUDs.
5. **Static Offline Prototype Packaging:**
   - Maintaining a self-contained static HTML/CSS/JS build (`dist/`) that runs 100% offline for stakeholder review, design validation, and permanent UI reference.

---

## 4. Tier 3 — What Must Be Configurable via GUI (Owner Admin Panel Control)

To minimize developer dependency (`SUC-11`, formerly SUC-06 per the Stage 4 SOT Freeze: *"Routine configuration changes requiring a developer: zero"*), the following behaviors must be controlled by the Platform Owner / Admin via the GUI (`/admin/settings` / `/app/settings`) rather than hardcoded in source files:

| Configuration Domain | GUI-Controllable Parameters |
| :--- | :--- |
| **1. Branding & White-Label** | Company legal name, Urdu Nastaliq title, logos, theme pack (`Atlas`, `Aurora`, `Bazaar`, `Classic Pro`), light/dark mode defaults, custom domain & watermark text. |
| **2. Industry Vertical & Field Terminology** | 1-click vertical presets (`Auto Parts`, `General Wholesale`, `Hardware`, `Pharmacy`, `Electronics`, `FMCG`) and custom labels for Part #, OEM Code, Fitment, Khata, and Van Delivery. |
| **3. Navigation, Menus & Home Dashboards** | Default landing route per role/device, visible sidebar module groups, pinned workspace tabs, and collapsible KPI zones. |
| **4. Device & Experience Switching Policy** | Default surface mapping by device class (`Desktop -> /app/*`, `Mobile Phone -> /m/*`, `Tablet -> User Choice`, `POS Terminal -> /pos`, `Kiosk -> /m/shop`), auto-recommendation prompts, and user preference memory (`Always Mobile`, `Always Desktop`, `Ask Every Time`). |
| **5. Print & Document Visibility Governance** | Per-document visibility toggles (`PrintPolicyConfig`) for Logo, Urdu Header, NTN/STRN, FBR QR, Code-128 Barcode, Tax Breakdown, Customer Ageing, SKU/OEM codes, and legal disclaimers across 58mm, 80mm, and A4 layouts. |
| **6. Role Permissions & Field-Level Security** | Role access matrix (`OW`, `MG`, `AC`, `CA`, `SP`, `WH`, `DR`, `CS`), cost/margin masking (`FieldVisibilityPolicy`), max cashier discount %, and idle screen-lock timers (`LockPolicyConfig`). |
| **7. Workflows, Approvals & Notifications** | Maker-checker approval thresholds (credit limit overrides, high-value POs, stock write-offs), SLA timers, WhatsApp/In-App notification triggers, and sound chime preferences. |

---

## 5. Tier 4 — What Requires Formal ADR Approval (`DOCS/03-ADR/`)

Any change to the following technical boundaries **cannot** be made ad-hoc during feature development; it requires a numbered **Architecture Decision Record (`ADR-XXX`)** in `DOCS/03-ADR/` and a recorded entry in `DOCS/02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md`:

1. Introducing, upgrading, or replacing any npm or Composer dependency in `package.json` or `composer.json`.
2. Modifying the state synchronization protocol, IndexedDB (`Dexie`) store schema (`src/core/offlineDb.ts`), or idempotency/writer-epoch fencing logic.
3. Changing the routing adapter (`src/router/routes.ts`) or adding new top-level URL prefixes outside `/app/*`, `/admin/*`, `/pos/*`, `/m/*`, `/vendor/*`, `/msg/*`, `/ext/*`, `/onboarding`.
4. Adding or modifying database migrations (`/database/migrations/*`), index strategies, or middleware pipelines (`/app/Http/Middleware/*`).
5. Introducing any temporary preview adaptation (`Category A`) required by container constraints.

---

## 6. Tier 5 — What Requires Formal SOT PRD Updates

The following changes alter the commercial or functional contract of the platform and require an explicit versioned update to the Source-of-Truth PRDs (`PRDs/FINAL-UPDATED-PRDs/*`) and `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`:

1. Adding a new ERP domain module beyond the 15 authoritative modules (`Catalogue`, `Sales`, `Inventory`, `Purchasing`, `Customers`, `Demand`, `Field`, `Delivery`, `Finance`, `Messaging`, `AI`, `Platform`, `Localisation`, `Reporting`, `Vendor`).
2. Changing core accounting, tax, or pricing formulas (e.g., altering the 8-step pricing waterfall or 10-fee marketplace settlement formula).
3. Modifying customer portal security boundaries (`DOCS/01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md` `SSB-01`..`SSB-10`).
4. Changing the SaaS commercial model, plan entitlement structure, or Phase 1/2/3 deployment targets.
5. Deprecating or removing any previously approved requirement (`PRD-*`, `FR-*`, `L-01`..`L-40`).

---

## 7. Mandatory Classification Tagging for All Future Work

Every future task, commit, worklog entry, and registry row must be explicitly tagged with one of the five **Frontend Evolution Categories** (`Rule 11`):

- **`[ORIGINAL-SOT]`** — Implementation of a baseline requirement from `v3.1-SOT` / `v3.2-SOT` PRDs.
- **`[ENHANCEMENT]`** — UX, layout, workflow, mobile, or performance improvement to an existing SOT feature.
- **`[NEW-ADDITION]`** — Approved post-PRD feature added via Owner directive.
- **`[REDESIGN]`** — Structural UI/UX reorganization that preserves 100% of underlying functionality while improving usability.
- **`[FUTURE-CANDIDATE]`** — Logged idea or roadmap item awaiting approval before implementation.

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-15 | 3.5.0 | Initial creation of `/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`. |
| 2026-11-15 | 3.6.0 | Migrated to `DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md` with Rule 4 provenance, Rule 5 metadata header, and Rule 6 revision history. |
