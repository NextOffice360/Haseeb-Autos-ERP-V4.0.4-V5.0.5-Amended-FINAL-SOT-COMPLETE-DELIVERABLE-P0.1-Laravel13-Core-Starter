# Haseeb Autos ERP — Clean UX Micro-Interactions Engine, 5 UX Audit Defect Closures, 9-Step Multi-DB Migration & Polyglot Conformance PRD

> **Version:** `5.0.0-FINAL-SOT` · **Stage-6 Supplement 14** · **Status: OWNER RATIFIED (December 18, 2026)**

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document ID** | `PRD-UXE-POLY-v5.0-FINAL-SOT` (Supplement 14) |
| **Requirement IDs** | `PRD-UXE-001..012`, `PRD-MDB-001..006`, `PRD-POLY-001..003` |
| **Decisions & Amendments** | `D-126`, `D-127`, `AM-54`, `AM-55`, `E-08`, `ADR-030` |
| **Amends / Extends** | `Frontend PRD §3, §5, §6, §8`, `AISTUDIO-ADV3.3.5V-COMPLETE-UX-FLOW-AUDIT.md`, `UX-018`, `Backend PRD §0.8, §2.1`, `ADR-020` |
| **Official Reference URLs** | https://tanstack.com/table/latest · https://tanstack.com/router/latest · https://dexie.org/ · https://docs.nestjs.com/ · https://learn.microsoft.com/en-us/aspnet/core/ · https://spec.openapis.org/oas/v3.1.0 |
| **Configuration Law** | Right-Click menus (global/role/user opt-in), visible DataGrid columns, saved views, shell posture, Skins, Affordance Profiles, and DB engine routing are 100% GUI-configured with zero code rewrites. |

---

## 1. Clean Feature-Rich UX Engine (`packages/ux-engine/`)

Operational screens MUST look calm, modern, and instantly approachable on both **360px Mobile** and **1920px Desktop** without stripping away a single enterprise capability.

### 1.1 Universal Opt-In Right-Click Context Menu Engine (`PRD-UXE-001`)
* **Target Surfaces:** Every DataGrid row, Product/Customer/Demand/CRM card, Dashboard widget, Workspace tab, Sidebar navigation link, Chat message, and Agent Studio canvas node registers via `useRightClickMenu(entityKind, record)`.
* **Opt-In Governance & Native Escape Hatch:**
  * Owners enable/disable smart right-click menus globally or per role in Power Panel (`right_click_policies` table).
  * Users toggle *"Enable Smart Right-Click Menus"* in User Settings Gear Overlay (Auto-Saved).
  * **`Shift + Right-Click`** ALWAYS opens the native browser context menu so users are never trapped.
* **Mobile & Accessibility Parity:** 450ms touch long-press OR tapping the hover/persistent `⋮` trigger opens the identical action list inside a smooth bottom sheet; keyboard users press `Shift+F10` or the Context Menu key.
* **Dynamic Awareness:** Filters menu items live by `useAccessPolicy()` permissions and record lifecycle status, registers in the global LIFO `useDismissLayer` stack (`z-[225]`), auto-flips at viewport edges, and mirrors cleanly in Urdu RTL.

### 1.2 Google / ChatGPT-Style Settings Gear Overlay System (`PRD-UXE-002`)
* **Anti-Clutter Law:** Main workspaces display ONLY the primary CTA, instant search, top 3–5 status chips, and a crisp **Settings Gear (`⚙`)** button. All secondary screen/module settings move cleanly inside `<ScreenSettingsGearModal />`.
* **Layout:** Centered draggable/resizable modal on desktop (`max-w-3xl`, `z-[245]`, left category rail + top *"Search settings..."* input + right option cards) morphing to a full-height `SwipeableBottomSheet` on mobile.
* **Instant Auto-Save:** User/UI preferences debounce `350ms` -> Dexie 4 + `PATCH /v1/me/preferences` with an inline `✓ Saved · Undo` pill and `Reset to Default`. Business-wide tenant policy changes show a `Draft -> Preview Impact -> Publish` bar inside the modal.

### 1.3 Real Auto-Save Drafts, URL Filter Hydration, Per-Tab Scroll & Background Continuity (`PRD-UXE-003..004`)
1. **Real Auto-Draft Across ALL 50+ `CrudModal` & Workspace Forms (Closes UX Audit #5.3.2):**
   * Every form binds `useAutoSaveDraft({ draftKey: 't:{biz}:u:{usr}:form:{name}:{id}' })`.
   * Persists typed edits every 500ms into Dexie 4 (`user_form_drafts`) and optionally mirrors encrypted server drafts (`PUT /v1/user-drafts/{key}`).
   * Switching screens, closing drawers, or power loss NEVER discards user edits; returning shows `Unsaved draft restored · [Continue] [Discard]`.
2. **100% URL Query Hydration & Per-Tab Scroll Restoration (Closes UX Audit #5.3.1 & #5.3.3):**
   * Every list and workspace screen hydrates `?q=`, `?filter=`, `?status=`, `?branch=`, `?warehouse=`, `?tab=`, and `?inspect={kind}:{id}` via TanStack Router.
   * `WorkspaceScrollCache` saves and restores exact `scrollTop` per open tab/route automatically.
3. **Global Background Process Tray (`BackgroundTaskProvider`):**
   * Uploads, 3-Tier OCR scans, Bulk CSV imports, Report PDF/XLSX exports, Local AI model downloads, and Offline Sync flushes execute non-blocking in a global tray. Switching to POS mid-scan keeps the OCR job running; clicking the green completion pill opens the Auto-Filled Form Popup immediately.

### 1.4 Inline Editing, Micro-Interactions & Advanced TanStack Table v9 DataGrid (`PRD-UXE-005..011`)
* **Permission-Gated Inline Cell Editing:** Double-click (or edit pencil) on permitted grid cells (Retail/Wholesale/Daraz Price, Reorder Point, Priority, Notes) -> `Enter` commits optimistically with 1-click Undo toast; `Escape` cancels.
* **View State Toolbar (`ViewStateToolbar`):** Consistent `Compact View` / `Expand Context` / `Collapse All` / `Expand All` controls + persisted per-user collapse defaults across cards and sections.
* **Fixed `<BdiCode copyable />` Everywhere (Closes UX Audit #5.4.4):** Explicit trailing copy icon (`e.stopPropagation()`) so click-to-copy works even when rendered inside `<EntityLink>` or buttons.
* **Actionable Contacts (`<ContactQuickBar />`):** Clicking any phone/email opens Call, WhatsApp (pre-filled bilingual template), SMS, Email, and Copy.
* **Advanced TanStack Table v9 (`packages/tables/`):** 50k+ row virtual scroll (`>=55 fps`), Column Show/Hide (incl. Wholesale, Retail, VIP, Daraz, OLX, Shopify, WooCommerce, PakWheels prices), Left/Right RTL-aware Pinning, Drag-Reorder, Row Grouping with subtotals, Expandable Master-Detail Rows, Sticky Totals Footer, Density (`Compact/Standard/Comfortable`), Named Saved Views, CSV Dry-Run Import, and Responsive Mobile Card Morph (`<640px`, zero horizontal overflow).

---

## 2. Mandatory Closure of All 5 UX Flow Audit Defects (`PRD-UXE-012`)

Every real defect proven in `AISTUDIO-ADV3.3.5V-COMPLETE-UX-FLOW-AUDIT.md` is permanently closed by automated regression tests:

| Audit Defect | Verified Root Cause in Prototype | Permanent v5.0 Fix (CI-Gated) |
| :--- | :--- | :--- |
| **Defect 1 — Broken Entity Jumps & Swallowed Routes** | `EntityLink` mapped `VENDOR/INVOICE/RETURN/WAREHOUSE/GRN` to invalid hashes falling through to Dashboard; `/app/stock/transfers` & `/counts` swallowed by `startsWith('/app/stock')`; broken `/app/finance/bankrec`, `/cash`, `/payables` links. | Single typed route map (`packages/router-map/routes.ts`); exact route precedence fixing all 10 entity types, `/app/inventory/transfers`, `/app/inventory/counts`, and `/app/finance/bank-rec`. |
| **Defect 2 — Flat Single-Scroll `QuickViewDrawer` & Monolithic Forms** | Only `PRODUCT` had tabs in `QuickViewDrawer` (9 other kinds flat scroll); `Edit Product/Customer/PO/Invoice` stacked 20+ fields vertically; `BusinessProcessArchitecturePanel` used local `useState`; POS "Buy Again" hardcoded `.slice(0,3)`. | All 10 entity kinds tabbed in `QuickViewDrawer`; complex `CrudModal` forms tabbed; Order Hub / GRN / Van EOD bound to real API + Dexie; POS "Buy Again" queries customer's real invoice history. |
| **Defect 3 — Zero URL Hydration, Fake Drafts & Lost Scroll** | `0` screens read URL query params; `0/50` `CrudModal` callers passed `onSaveDraft`; `0` scroll caches. | Global `useAutoSaveDraft`, `useSyncedQueryFilters`, and `WorkspaceScrollCache` mandatory on every screen & modal. |
| **Defect 4 — Raw `<select>`, Broken Z-Index & Unregistered Modals** | 3 raw HTML `<select>` elements remained; `HbcInlineModal` sat at `z-[120]` below menus (`z-[140]`) & tooltips (`z-[180]`); 9 Shop Portal, 1 Driver POD & 1 PWA modal lacked `useDismissLayer`; 12 POS dialogs lacked backdrop close. | ESLint rule banning raw `<select>` (100% `<SearchableSelect />`); `HbcInlineModal` unified at `z-[240]`; 100% of modals/drawers/menus wrapped in `SwipeableBottomSheet` + `useDismissLayer` LIFO stack. |
| **Defect 5 — Missing Voice Interface & Zero EntityLinks on Secondary Views** | Zero voice UI implemented; 8 secondary screens lacked `<EntityLink />` / `openQuickView()`. | Global FluidVoice 3-Mode Voice Bar + `Silero VAD` wired; `<EntityLink />` and `<BdiCode copyable />` mandatory across Governance, Vendor, Logistics, Warehouse, Driver, Messaging & Extension views. |

---

## 3. Three-Way Multi-DB Separation & 9-Step Controlled Migration Engine (`PRD-MDB-001..006`)

1. **Engine 1 — Database Abstraction:** ANSI-portable SQL (`AM-05` `DECIMAL(18,4)`, `VARCHAR(40)` enums, `AM-38` composite tenant UKs, zero stored procedures/triggers/dialect shortcuts) CI-tested on **MariaDB 11.8 LTS + MySQL 8.4 + PostgreSQL 16** (+ SQL Server Enterprise Adapter + Replica-Set MongoDB strictly for non-GL document/telemetry/AI-cache workloads).
2. **Engine 2 — Schema Intelligence:** Auto-detects connected DB engine, version, charset/collation (`utf8mb4_unicode_ci`), native vector support (`MariaDB >=11.7` / `pgvector`), and computes non-destructive schema diffs.
3. **Engine 3 — 9-Step Owner-Approved Migration Studio (`/platform/databases/migrate`):**
   `1. Probe Source & Target` -> `2. Analyze Tables/FKs/Indexes` -> `3. Cross-Engine Type Map` -> `4. Generate Reviewable DDL` -> `5. Chunked Resumable ULID Copy (Background Task Tray)` -> `6. Verify Row Counts, Checksums, FK Graph, Trial Balance (Debit==Credit) & Inventory Valuation` -> `7. Incompatibility Report` -> `8. Automated Rollback Plan` -> `9. Explicit Owner/Super-Ghost Step-Up Auth Cutover`. **Zero silent switches.**

---

## 4. Polyglot Coexistence & Conformance Specification (`PRD-POLY-001..003`)

While **Laravel 13.x (`app/Modules/*`)** is the primary Layer 1 Core Engine, the repository ships ready-to-boot boilerplates for **Node.js / NestJS (`services/agent-runtime-nestjs/`)** and **ASP.NET Core C# (`services/enterprise-engine-dotnet/`)** behind a single API Gateway (`Caddy / Nginx`):
* **Contract Seam 1 — OpenAPI 3.1.0 (`contract/openapi/openapi-v1.yaml`):** Any polyglot service implementing a route group MUST pass the exact same black-box OpenAPI conformance suite.
* **Contract Seam 2 — Auth & Tenancy:** Polyglot services verify OAuth 2.1 / OIDC RS256 JWKS issued by Core API (`Identity` module), extract `business_id` exclusively from verified token claims, and enforce the identical **Pure-JSON `AccessPolicyConfig`** & `D-93` field masking.
* **Contract Seam 3 — Events & Data:** Every polyglot service emits the exact 74-event Transactional Outbox JSON envelope and respects `AM-05` (`DECIMAL(18,4)`) and `AM-38` (`business_id` composite UKs).

---

## 5. Functional Requirements Register (`PRD-UXE-001..012`, `PRD-MDB-001..006`, `PRD-POLY-001..003`)

| ID | Requirement | Priority | Acceptance Verification |
| :--- | :--- | :---: | :--- |
| `PRD-UXE-001` | Universal opt-in Right-Click Context Menus on all rows, cards, widgets, tabs & canvas nodes + `Shift+Right-Click` native fallback + 450ms touch long-press | P0 | Playwright desktop right-click + mobile long-press + opt-out toggle tests pass |
| `PRD-UXE-002` | Google/ChatGPT-style Settings Gear (`⚙`) Overlays keep main screens uncluttered with live search & instant debounced Auto-Save | P0 | Toggle preference inside Gear modal -> reload -> preference persists with 0 Save clicks |
| `PRD-UXE-003` | Real Dexie 4 Auto-Save Drafts on 100% of `CrudModal` & workspace forms with Resume/Discard banner | P0 | Type 5 fields -> switch screen/reload -> reopen modal -> all 5 fields restored |
| `PRD-UXE-004` | URL query filter hydration (`?q=`, `?status=`, `?tab=`), per-tab `scrollTop` restoration & persistent Background Process Tray | P0 | Background OCR scan finishes while user bills POS; returning restores exact scroll & filters |
| `PRD-UXE-005` | Permission-gated Inline Cell Editing inside `DataAwareTable` with Enter-save, Esc-cancel & Undo toast | P1 | Authorized user edits price inline; unauthorized Cashier cell stays read-only |
| `PRD-UXE-006..011` | `<BdiCode copyable>` inside buttons, `<ContactQuickBar>`, `ViewStateToolbar` (Compact/Expand-Context/Collapse), TanStack v9 50k virtual scroll & 360px mobile cards | P0 | 50k-row scroll `>=55 fps`; 360px zero horizontal overflow across all 4 language modes |
| `PRD-UXE-012` | Automated regression closure of all 5 UX Flow Audit defects (routes, 10-kind tabbed QuickView, 0 raw `<select>`, unified `z-index`, 100% `useDismissLayer`) | P0 | ESLint + Playwright audit suite verifies 0 broken EntityLinks & 0 raw `<select>` |
| `PRD-MDB-001..006` | 3-Way Multi-DB Separation (Abstraction, Schema Intelligence, 9-Step Owner-Approved Migration Studio) across MariaDB 11.8, MySQL 8.4, PostgreSQL 16, SQL Server & scoped MongoDB | P0 | 3-engine CI matrix green; 9-step dry-run verifies Trial Balance & row-count parity |
| `PRD-POLY-001..003` | Node.js/NestJS and ASP.NET Core boilerplates pass OpenAPI 3.1, JWKS tenant isolation & Pure-JSON RBAC conformance tests | P1 | Gateway routing test hits Laravel, NestJS & .NET endpoints with identical envelope |
