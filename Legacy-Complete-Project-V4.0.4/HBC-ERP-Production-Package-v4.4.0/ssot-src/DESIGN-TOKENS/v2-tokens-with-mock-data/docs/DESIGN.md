# Document Metadata
Document ID: DOC-UX-000
Title: Frontend Design System, Application Shell, Theme Governance & Canonical Routing Architecture (`DESIGN.md`)
Category: UX / UI & Frontend Architecture
Owner: Chief Frontend Architect & Design Systems Lead
Status: Active
Version: 2.0.0
Created Date: 2026-11-21
Last Updated: 2026-12-04
Related Documents: DOC-UX-001 (DESIGN_PRINCIPLES.md), DOC-ADR-003, DOC-ADR-006, DOC-ADR-007, DOC-ADR-008, DOC-ADR-009

---

# DESIGN.md — Frontend Design System, Shell Architecture & Canonical Routing Contract

> **Purpose**: Authoritative frontend design and UX architecture specification aligning Visual Skins, Experience Themes, Desktop/Mobile/POS/Shop Shells, Micro-Interactions, and Canonical Production URL Routing with the authoritative `v3.2-SOT` PRDs (`/PRDs/FINAL-UPDATED-PRDs/03-Frontend-PRD/Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md`) and `ADR-003` / `ADR-008` / `ADR-009`.

---

## 1. Visual Design System & Separation of Concerns (`ADR-009`)

The frontend strictly separates **Experience Themes** (layout, navigation, workspace structure) from **Visual Skins** (colors, typography, radii, shadows) and **Print Templates** (document layouts):

### 1.1 Semantic CSS Token Architecture (`src/index.css` & `src/themes/themePacks.ts`)
- **Surface Hierarchy**:
  - `--surface-canvas` (outer app canvas), `--surface-card` (primary cards & modals), `--surface-subtle` (secondary panels, table stripes, hover fills), `--header-bg` (frosted translucent top bar).
- **Text Hierarchy**:
  - `--text-ink` / `--text-primary` (primary high-contrast copy), `--text-secondary` (metadata & subtitles), `--text-muted` (placeholders, breadcrumbs, helper text).
- **Semantic Brand & Status Tokens**:
  - `--brand-primary`, `--brand-secondary`, `--brand-crimson` / `--brand-crimson-soft` (flagship HBC optical prism brand accent across Light & Dark modes), `--brand-emerald` (settled/cleared/in-stock), `--brand-amber` (pending/offline/low-stock), `--brand-rose` (overdue/error/credit-hold), `--brand-violet` (AI Copilot & automation).
- **4 Built-In Visual Skins** (independent of Experience Theme):
  1. `hbc-atlas` — Corporate Blue (Atlas OEM Clean)
  2. `hbc-classic-pro` — Automotive Red & Dark Slate
  3. `hbc-bazaar` — Modern Wholesale Green
  4. `hbc-aurora` — Executive Indigo / Violet
- **Live Typography & Readability Studio (`src/core/typographyStudio.ts`, `TypographyStudioPanel.tsx`)**:
  - Light & Dark Mode + 4 Typography Presets + 3 Density Modes + live CSS custom property controls for Desktop Body (`14–16px`), Mobile Body (`16–18px`), Table Rows (`13–14px`), Labels (`13–14px`), Metadata (`11.5px` strict legibility floor), Urdu Nastaliq RTL scaling, Heading Scale Ratio, Dark-Mode optical contrast/weight compensation, and JSON export/import.
- **Bilingual & Urdu RTL Rules**:
  - Supports `EN`, `اردو RTL` (`dir="rtl"`, Nastaliq font via `.font-urdu`), `EN + اردو`, and `EN + Roman`.
  - Every SKU, OEM code, invoice number, phone number, barcode, and PKR currency figure is wrapped in `<bdi>` (`BdiCode`) to prevent BiDi scrambling.

---

## 2. Three Independent Switchable Experience Themes (`ADR-009`, `D-94`)

All three Experience Themes run the exact same 59+ Main ERP screens, 11 surfaces, domain state (`ErpContext`), and clean History API router without breaking or simplifying one another:

| Experience Theme | Directory | Shell Component | Target Persona & Layout Philosophy |
| :--- | :--- | :--- | :--- |
| **Enterprise Classic (Frozen Default)** | `/themes/enterprise-classic/` | `IdeShell.tsx` | Power-user IDE workspace: 3-state collapsible left rail, 20-tab LRU window strip with pin/archive, side-by-side Split View, right utility dock (`AI`, `Inspector`, `Help`, `Outbox`, `Jobs`, `Audit`), and bottom telemetry tray. Frozen for stability & migration safety. |
| **NextGen Enterprise OS (`v5.0.0`)** | `/themes/nextgen-enterprise/` | `NextGenShell.tsx` | Modern beginner-friendly SaaS workspace: clean 2-tier 56px header, collapsible 8-pillar 54+ screen rail, per-screen `FlowCompanionBar` (upstream/current/downstream + 3-step guided walkthroughs), 6-lifecycle visual `FlowMapModal`, live snapshot `LiveRelationshipInspector`, and responsive mobile bottom chrome. |
| **HBC Branded Enterprise (`v3.3.5-SOT` Flagship)** | `/themes/hbc-branded-enterprise/` | `HbcBrandedShell.tsx` | Purpose-built single-plane hairline enterprise workspace (`RAW-21`/`RAW-22`): Chrome-style reorderable/pinned tab strip, omnibox, optical prism `--brand-crimson` surfaces, live entity- & screen-aware `HbcContextDock` (`Context`, `Signals`, `AI Copilot`), and 6 dedicated context-synced workspaces (`HbcDashboardScreen`, `HbcProductsStudioScreen`, `HbcCustomersKhataScreen`, `HbcInventoryCommandScreen`, `HbcPurchasingGrnScreen`, `HbcAnalyticsExplorerScreen`). |

---

## 3. Canonical Production URL Format & Deep-Link Contract (`ADR-003` v5.0)

**Hash URLs (`#/...`) are retired from all internal navigation, links, tabs, and documentation.** The application uses **one single canonical clean History API URL format** across every environment:

### 3.1 Clean Surface Prefixes
- **Main ERP**: `/app`, `/app/dashboard`, `/app/products`, `/app/sales/orders`, `/app/sales/invoices`, `/app/purchasing/orders`, `/app/finance/coa`, etc.
- **Independent Apps**: `/apps/shop`, `/apps/warehouse`, `/apps/field-sales`, `/apps/pos`, `/apps/delivery`, `/apps/fleet`, `/apps/crm`, `/apps/manufacturing`, `/apps/inventory`, `/apps/finance`, `/apps/hr`, `/apps/marketplace`
- **Admin Governance**: `/admin`, `/admin/users`, `/admin/roles`, `/admin/themes`, `/admin/settings`
- **Counter POS**: `/pos`, `/pos/register`, `/pos/shifts`, `/pos/receipt/:id`
- **Dedicated Mobile ERP**: `/m/dashboard`, `/m/orders`, `/m/invoices`, `/m/sales`, `/m/inventory`, `/m/transfers`, `/m/receiving`, `/m/customers`, `/m/field-sales`, `/m/order-taker`, `/m/warehouse`, `/m/delivery`, `/m/notifications`, `/m/profile`, `/m/settings`
- **Isolated External Portals**: `/m/shop` (B2B Customer Shop Portal), `/vendor` (Supplier Portal), `/msg` (Omnichannel Inbox), `/ext` (Browser Extension Dock)

### 3.2 Typed Entity Deep Links (`PRD-DL-001`)
Opening any typed entity URL loads the parent workspace and immediately opens the contextual Entity Quick View / Inspector (when permitted by RBAC):
- `/app/products/:id` (alias `/products/:id` upgrades cleanly to `/app/products/:id`)
- `/app/sales/invoices/:id` & `/pos/receipt/:id`
- `/app/sales/orders/:id`
- `/app/customers/:id`
- `/app/purchasing/orders/:id` & `/app/purchasing/grn/:id`
- `/app/demands/:id`
- `/app/sales/rma/:id` & `/app/sales/returns/:id`
- `/app/vendors/:id`
- `/app/stock/:id` & `/app/warehouses/:id`

### 3.3 Query-Based Contextual Deep Links (SOT §2.3 & §3.5)
| Query Parameter | Purpose & UI Behavior | Example |
| :--- | :--- | :--- |
| `q` | Pre-populates screen search bar | `/app/products?q=brake+pad` |
| `filter` | Activates named filter chip | `/app/sales/invoices?filter=overdue` |
| `status` | Filters document workflow state | `/app/demands?status=OPEN` |
| `returnTo` | Explicit destination for shell `Back ←` button | `/app/customers/cus-12?returnTo=/app/sales/orders` |
| `split` | Opens Desktop Split View secondary pane immediately | `/app/demands?split=/app/purchasing/orders` |
| `dock` | Opens Right Utility Dock tab (`ai`, `inspector`, `help`, `outbox`, `jobs`, `audit`) | `/app/stock?dock=ai` |
| `entity` & `entityId` | Opens Entity Quick View drawer alongside current screen | `/app/dashboard?entity=INVOICE&entityId=inv-1042` |
| `tab` | Selects active sub-tab within multi-tab screens | `/app/settings/roles?tab=widgets` |

### 3.4 Automatic Legacy `#/...` & Alias Redirects
Any legacy hash URL (`#/app/...`, `#/m/...`, `#/pos`) or short alias (`/erp/*` → `/app/*`, `/shop` → `/m/shop`, `/wh` → `/m/warehouse`, `/driver` → `/m/delivery`, `/field` → `/m/field-sales`, `/order-taker` → `/m/order-taker`, `/scan` → `/app/scan`, `/search` → `/app/search`, `/onboarding` → `/app/onboarding`) is automatically upgraded in-place via `window.history.replaceState` with full query-string preservation.

### 3.5 Safe Fallback on Permission Changes (Fail-Closed UX)
Whenever an active user's role changes mid-session or a user follows a restricted deep link:
- `resolveSafePermissionFallback(route, role)` blocks unauthorized screens/entities (`stripEntityContext: true`).
- Any open Quick View drawer, Relationship Inspector target, and Split View pane are immediately cleared so zero restricted fields remain visible.
- The URL transitions cleanly via `history.replaceState` to the role's permitted landing path (`/app`, `/pos`, `/m/field-sales`, `/m/warehouse`, `/m/delivery`, `/m/shop`, `/vendor`) accompanied by an accessible warning toast.

---

## 4. Universal Micro-Interactions, Overlays, Mobile Navigation & Accessibility Standards
- **Zero Raw `<select>` Policy**: All dropdowns use `<SearchableSelect />` (keyboard-navigable desktop popover; touch bottom sheet `role="listbox"` on mobile).
- **Centralized LIFO Overlay Dismissal (`src/lib/dismiss.ts`, `D-97`)**: Capture-phase `useDismissLayer` stack with `window.__hbcCloseIncidents` diagnostics guarantees `Escape`, `X`, and backdrop clicks close only the topmost modal, drawer, popover, or menu reliably across navigation.
- **Resizable Panels, Contextual Actions & Authentic Brand Icons**: Drawers and centered modals auto-size to content on desktop with drag-edge resizing (`ResizablePanel.tsx`), universal `ContextualActionMenu.tsx` (hover/focus/3-dot/right-click/long-press), and crisp inline SVG `<BrandIcons />` + `<ContactQuickBar />` (WhatsApp, Call, SMS, Email, Share, Copy).
- **Configurable Mobile Bottom Navigation (`D-96`, `RAW-23`)**: `/m/*`, `/m/field-sales`, and `/m/warehouse` support switching between the **Expandable Floating Bottom Tab Bar** (`LazyMotion` + `domAnimation`, frosted/solid finish, drag-select scrub, Shift Status drawer) and the preserved **Classic Fixed Bottom Bar** via Admin Panel (`Devices & Offline`, `Theme Studio Sub-Tab 6`, `Owner Power Panel`) or `/m/settings` (when staff override is allowed).
- **OpenRouter-Inspired BI + `D-83` Accessible Fallback**: `EnterpriseAnalyticsChart.tsx` delivers interactive stacked column telemetry (`Absolute | Percentage`, ranked `Total 100.0%` tooltip) paired with a 1-click `<DataAwareTable />` data-table view.
- **1-Click Copy (`BdiCode`) & Accessibility**: SKUs, invoice numbers, phones, and API keys support inline copy with `"Copied!"` feedback; semantic `<main>` landmarks on all 11 surfaces, `role="dialog" aria-modal="true"`, `:focus-visible` focus rings, `prefers-reduced-motion`, and `0px` horizontal overflow across Desktop (`1440×900`) and Mobile (`390×844`).

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-11-21` | Chief Frontend Architect | Created authoritative `DESIGN.md` uniting Design System tokens, Dual Experience Themes, Visual Skins, Canonical History API Routing (`ADR-003` v5.0), Query Contextual Deep Links, Legacy Redirects, and Safe Permission Fallback UX. |
| `2.0.0` | `2026-12-04` | Principal Full-Stack Architect | Upgraded to `v3.3.5-SOT` (`RAW-21`–`RAW-24`): added `HBC Branded Enterprise` 3rd Experience Theme, Live Typography Studio, `--brand-crimson` tokens, LIFO `src/lib/dismiss.ts`, `<BrandIcons />`, OpenRouter BI + `D-83`, and Configurable Expandable Floating vs Classic Mobile Bottom Tab Bar (`D-96`). |
