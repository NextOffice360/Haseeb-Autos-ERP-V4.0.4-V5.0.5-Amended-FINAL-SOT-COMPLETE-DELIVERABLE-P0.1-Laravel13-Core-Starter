# Document Metadata
Document ID: DOC-UX-001
Title: UI/UX Decision Log & Frontend Evolution Governance Register
Category: UX, UI & Workflow Design
Owner: Principal Product Designer / Frontend Architect
Status: Active
Version: 5.2.0
Created Date: 2026-04-05
Last Updated: 2026-12-04
Related Documents: DOC-UX-002, DOC-UX-003, DOC-UX-004, DOC-UX-005, DOC-REQ-003, DOC-GOV-006

---

# UI/UX Decision Log & Frontend Evolution Governance Register

## 1. Frontend Evolution Governance Policy

### 1.1 What Must Be Preserved
The platform's **enterprise shell**, **multi-tenant brandability** (`packages/ui-tokens`), **surface separation** (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`, `/m/shop`), and **core domain structure** are foundational assets and must be preserved across all iterations.

### 1.2 What Is Expected to Continuously Evolve
To achieve world-class wholesale usability, the following dimensions are expected to continuously evolve as real-world operational feedback is gathered:
1. **Screen Layouts** (density, responsive grids, split-pane ergonomics)
2. **Navigation** (contextual shortcuts, quick-switch bars, command palettes)
3. **Feature Placement** (action bar hierarchy, thumb-zone ergonomics on `/m/*`)
4. **Information Hierarchy** (tabular numeric scannability, status badges, progressive disclosure)
5. **Workflows** (fewer clicks/taps from order entry to pick-pack-ship and invoice settlement)
6. **Micro-Interactions** (instant stepper feedback, barcode scan confirmation cues, drawer transitions)
7. **Deep-Linking** (direct URL addressability for `/app/*`, `/admin/*`, `/pos/*`, and `/m/*` entities)
8. **Discoverability** (contextual empty states, inline KPI drill-downs, role-aware quick actions)
9. **Interaction Design** (keyboard-first desktop speed on `/app/*` + touch-first field ergonomics on `/m/*` and `/pos/*`)

### 1.3 Non-Destructive Evolution Rule
> **Mandatory Rule**: Frontend improvements must **never overwrite historical decisions without recording the rationale**. Every UX/UI change must be appended to the **5-Stage Frontend Evolution Log** below, and prior visual baselines should be preserved in `/prototypes/` or `/exports/` (`DOC-GOV-006`).

---

## 2. 5-Stage Frontend Evolution Log (`Rule 11`)

| Surface / Component | 1. Original Feature (SOT Baseline) | 2. Enhancement | 3. Addition | 4. Redesign | 5. Future Idea |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chat UI & Response Layout** | Basic support message thread inside card modal. | Auto-detection of structured response types (Tables, Cards, Timelines, Paragraphs) with badges & thin dividers. | Inline order status lookup, invoice summary cards, and stock availability tables inside chat responses. | Removed nested window-inside-window containers and excess horizontal margins; expanded to 100% available viewport width. | Voice-to-order transcription and live ERP action buttons embedded inside chat timeline cards. |
| **Conversation Screen Optimization** | Persistent global layout with floating cart/basket widget visible across all tabs. | Context-aware route detection in `/m/shop` and support views. | Dedicated distraction-free support header with live ticket status badge. | Completely hid Basket/Cart dock (`Quick Basket Manager`) when active tab is Support Chat to maximize vertical viewport space. | Picture-in-picture floating support thread while browsing wholesale catalog. |
| **Quick Basket Manager Dock (`/m/shop`)** | Simple sticky bottom checkout bar in mobile portal. | Added live Unit + Pack + Carton quantity breakdown, weight/volume totals, and savings badges. | Added one-tap inline quantity steppers, UOM switcher, and clear-basket confirmation inside expanded drawer. | Redesigned dock placement to anchor at `bottom-[60px]` directly above the 60px mobile bottom navigation dock with zero overlap and smooth expand/collapse sheet. | Multi-draft basket tabs allowing trade buyers to build separate weekly vs. urgent restock baskets simultaneously. |
| **`/m/shop` Product Card Architecture** | Separate card layouts for Overview, Catalog, Offers, and Reorder screens. | Added tier price breaks, stock status pills, and promo countdown badges. | Added dual Unit/Pack quick-add buttons with instant basket badge synchronization. | Unified all `/m/shop` tabs (Catalog, Offers, Reorder) to share the exact same high-density card layout used in the `/m/shop` Overview screen. | AR shelf-tag camera overlay showing live customer-specific net margin on physical products. |
| **Complete Dedicated Mobile ERP (`/m/*`)** | Mobile wrapper around selected B2B portal views. | Added barcode scanner modal, role-aware KPI cards, and quick action sheets. | Expanded to full Mobile ERP route suite: `/m/dashboard`, `/m/shop`, `/m/orders`, `/m/customers`, `/m/profile`, `/m/inventory`, `/m/sales`, `/m/delivery`, `/m/warehouse`, `/m/settings` (+ receiving/picking/stocktake/transfers/approvals/invoices/collections/pos). | Separated internal staff Mobile ERP (`/m/*`) from B2B Customer Ordering Portal (`/m/shop`) with distinct navigation docks (`ADR-007`, `ADR-008`). | Offline Bluetooth ring-scanner HID mode with hands-free audio confirmation cues for warehouse pickers. |
| **Multi-Format Print Studio** | Browser `window.print()` on current page. | Dedicated modal with paper-size selector (`80mm Thermal`, `A4`, `50x30mm`, `100x150mm`). | Added toggleable header, logo, barcode, QR code, tax breakdown, and signature blocks + HTML/PDF export. | Redesigned preview canvas with exact millimeter aspect-ratio scaling and RBAC-masked cost/tax fields. | Direct WebUSB / ESC-POS raw byte streaming to network thermal printers without browser print dialog. |
| **NextGen Enterprise OS (`/themes/nextgen-enterprise/`)** | Frozen Classic IDE Shell (`MainErpSurface`, `MobileWorkspaceSurface`, `IdeShell`) preserved untouched under `/themes/enterprise-classic/`. | Repaired swallowed Classic routes (`/app/stock/*`, `/app/suppliers`, `/app/invoices`, `/app/returns`, `/app/warehouses`) and real `ErpStateSnapshot` relationship traversal across all 10 business entities. | `FlowCompanionBar` (upstream/current/downstream + 3-step Guided walkthroughs on all 54 screens), 6-lifecycle `FlowMapModal`, live `LiveRelationshipInspector`, and `NextGenDashboard` with Order-to-Cash & Procure-to-Pay pipelines. | Rebuilt (`v5.0.0`) from user critique into a clean 2-tier enterprise SaaS shell (`NextGenShell`) retaining 100% of Classic's 54 operational screens, multi-tab split view, RBAC masking, Urdu RTL, and `/m/*` mobile parity without IDE chrome clutter. | Role-personalized homepage presets pinned per staff shift in Admin Theme Studio. |
| **`HBC Branded Enterprise` & Live Typography Studio (`/themes/hbc-branded-enterprise/`, `RAW-21`–`RAW-22`)** | Existing `enterprise-classic` & `nextgen-enterprise` preserved untouched (`D-94`). | Fixed header dropdown CSS positioning & `--brand-crimson` Light/Dark tokens; added `11.5px` readability floor and dark-mode optical weight compensation. | Live `TypographyStudioPanel` (desktop/mobile/table/label/Urdu RTL sliders + presets + JSON export) and live entity/screen-aware `HbcContextDock`. | Overhauled 6 core workspaces (Dashboard, Products Studio, Customers & Khata, Inventory Command, Purchasing & GRN, Analytics Explorer) into single-plane hairline layouts with Chrome tab strip and Optical Prism Profile Hub login. | Per-role saved workspace canvas layouts and drag-drop KPI widget composer. |
| **Configurable Expandable Floating Bottom Tab Bar (`/m/*`, `RAW-23`, `D-96`)** | Fixed 60px classic bottom navigation bar across mobile surfaces. | Added safe-area gesture insets, `>= 44px` tap targets, and `<= 15%` slim mobile chrome footprint. | Native React 19 + Tailwind + `motion` (`LazyMotion` + `domAnimation`) Expandable Floating Bottom Tab Bar (`ExpandableBottomTabBar.tsx`) with pointer-drag scrub, frosted/solid surface finish, expandable Shift Status drawer, and Admin Panel + `/m/settings` switcher. | Preserved the Classic Fixed Bottom Bar 100% intact alongside the optional floating expandable mode across `/m/*`, `/m/field-sales`, and `/m/warehouse` without adding any React Native/Expo dependencies. | Haptic feedback bridge via Capacitor Haptics plugin on native Android/iOS builds. |
| **Interactive BI, LIFO Overlays & Staged Contextual AI (`RAW-21`)** | Basic modal dismissal, static summary charts, and isolated AI dock. | Centralized capture-phase LIFO dismissal (`src/lib/dismiss.ts` + `__hbcCloseIncidents`), SVG `<BrandIcons />` + `<ContactQuickBar />`, and universal `ContextualActionMenu`. | OpenRouter-inspired stacked column BI (`EnterpriseAnalyticsChart` with Absolute/Percentage toggle, ranked `Total 100.0%` tooltip, `D-83` `<DataAwareTable />` fallback) and `ContextualAiModal` (`Generate -> Preview -> Edit -> Compare -> Approve -> Apply`). | Replaced ad-hoc modal close listeners and generic icon circles with a deterministic overlay stack and human-in-the-loop staged AI approval flow across shells, rows, and quick-views. | Voice-commanded AI draft proposals and automated scheduled BI anomaly digests. |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-05` | Principal Product Designer | Initial `UI_UX_DECISION_LOG.md` created in root. |
| `3.0.0` | `2026-04-12` | Principal Product Designer | Migrated to `DOCS/07-UX-UI/UI_UX_DECISION_LOG.md` with Rule 11 5-stage Frontend Evolution Log. |
| `4.0.0` | `2026-04-12` | Principal Product Designer | Added formal Frontend Evolution Governance Policy (Section 1) and expanded `/m/*` Mobile ERP route coverage. |
| `5.0.0` | `2026-11-18` | Chief Frontend Architect | Executed Master Theme Reconstruction Directive: froze `enterprise-classic` under `/themes/enterprise-classic/` and introduced `nextgen-enterprise` Experience Layer. |
| `5.1.0` | `2026-11-18` | Principal Frontend Architect | Rebuilt `/themes/nextgen-enterprise/` to `v5.0.0`: unified all 54 Classic ERP screens inside a modern 2-tier SaaS shell (`NextGenShell`) with repaired Classic routes, `FlowCompanionBar`, live snapshot `LiveRelationshipInspector`, 6-lifecycle `FlowMapModal`, and flagship `NextGenDashboard`. |
| `5.2.0` | `2026-12-04` | Principal Full-Stack Architect | Logged `v3.3.5-SOT` 5-stage evolution entries for `HBC Branded Enterprise` + Live Typography Studio (`RAW-21`/`RAW-22`), Configurable Expandable Floating Bottom Tab Bar (`RAW-23`), and OpenRouter BI + LIFO Dismissal + Staged Contextual AI. |
