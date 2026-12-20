# Document Metadata
Document ID: DOC-UX-004
Title: Enterprise ERP Design Principles & Visual Standards
Category: UX, UI & Workflow Design
Owner: Principal Product Designer
Status: Active
Version: 3.1.0
Created Date: 2026-04-05
Last Updated: 2026-12-04
Related Documents: DOC-UX-000 (DESIGN.md), DOC-UX-001, DOC-UX-003, DOC-UX-005, DOC-GOV-001, DOC-ADR-003

---

# Enterprise ERP Design Principles & Visual Standards

## 1. Core Design Tenets

1. **Zero Nested Window-Inside-Window Containers**:
   - Workspaces, tables, and chat surfaces utilize 100% of the available viewport width with clean structural borders (`border-slate-200`) rather than doubly-nested boxed cards with wasted outer margins.
2. **Automatic Response Format Selection in Conversational & Analytical Views**:
   - **Tables** for multi-row structured financial, inventory, and order line items.
   - **Cards** for executive KPI summaries, invoice headers, and customer snapshots.
   - **Timelines** for order fulfillment tracking, audit trails, and delivery milestones.
   - **Paragraphs** with clear typographic hierarchy for policy explanations and guidance.
3. **Strict Surface Separation & Context Focus**:
   - Operational screens show only tools relevant to the active workflow (e.g., hiding the Quick Basket Manager dock on support chat screens; separating `/m/shop` B2B customer ordering from `/m/*` internal staff ERP).
4. **Tabular Numeric Precision (`tabular-nums`)**:
   - All currency values, stock quantities, UOM conversion factors (`1 Carton = 12 Packs = 144 Units`), batch expiry dates, and tax percentages use monospace or `tabular-nums` alignment for rapid visual scanning.
5. **Bilingual & RTL-Ready Layout Foundation (`EN` / `UR` / Dual / Roman)**:
   - Every surface supports instant toggling between English (`LTR`), Urdu Nastaliq (`RTL`), Dual Script, and Roman Urdu with `<bdi>` isolation on codes, SKUs, and currency figures.
6. **Canonical Clean Production URLs, Contextual Deep Links & Fail-Closed Permission Fallback (`ADR-003` v5.0 & `DESIGN.md`)**:
   - Every navigation link, tab, breadcrumb, and entity link uses clean Browser History API URLs (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/m/*`) with typed entity deep links (`/app/products/:id`, `/app/sales/invoices/:id`) and contextual query parameters (`?q=`, `?filter=`, `?status=`, `?returnTo=`, `?split=`, `?dock=`).
   - Legacy `#/...` bookmarks automatically upgrade cleanly via `history.replaceState`. Mid-session permission changes immediately clear restricted drawers/split views and redirect safely to the role's permitted landing path with zero data leakage.

---

## 2. Industry-Standard Typography, Legibility Floors & Global Brand Benchmarks (`v3.3.5-SOT`)

Haseeb Autos ERP enforces strict, measurable typography and UX standards benchmarked against leading global enterprise and consumer platforms (**Google Material Design 3**, **Amazon Cloudscape**, **Shopify Polaris**, **Walmart Living Design**, **WhatsApp**, **Instagram**, and **WordPress Core Admin**):

### 2.1 Non-Negotiable Typography & Weight Floors (`src/core/typographyStudio.ts`, `src/index.css`)
- **Zero Spindly / Thin Weights (`< 400`)**: Operational UI text must never use `100` (`thin`), `200` (`extralight`), or `300` (`light`). Body copy starts at `400` (`regular`) on light desktop surfaces, lifts automatically to **`450`** in dark mode (`darkWeightCompensation`) and on small screens (`< 768px`, `--font-weight-mobile: 450`), and enforces **`500` (`medium`)** minimum on micro-labels (`12–13px`).
- **Desktop Operational Scale (`1440px+`)**:
  - Base Body (`--type-body-desktop`): **`14px–16.5px`** (default `15px`; hard clamp floor `14px`).
  - Data Table Cells (`--type-table-cell`): **`13px–15px`** (default `13.5px`; hard clamp floor `13px`; primary identifier columns at `500–600` weight; numeric columns locked to `font-variant-numeric: tabular-nums`).
  - Form & Control Labels (`--type-label`): **`13px–15px`** (`600` semibold weight).
  - Secondary / Helper Copy (`--type-secondary`): **`12.5px–13.5px`** (hard minimum readable floor `--type-min-floor`: **`12px`** on desktop, **`13px`** on mobile).
- **Small-Screen & Mobile Readability (`< 768px`)**:
  - Mobile Base Body (`--type-body-mobile`): **`16px–18px`** (default `16.5px`; hard clamp floor **`16px`** even in Compact preset).
  - Mobile Form Inputs (`input`, `select`, `textarea`): Enforced **`>= 16px`** font size so iOS Safari and mobile WebViews never trigger disorienting auto-zoom on tap.
  - Mobile Data Presentation: Multi-column desktop grids transform into structured key-value record cards or expandable rows with **`14px+`** primary cell values and **`44×44px`–`48×48px`** minimum touch targets.
- **Urdu Nastaliq (`RTL`) Optical Scaling**:
  - Automatically applies `--type-urdu-scale: 1.12` and `--type-urdu-lh: 2.15` so descending/ascending Nastaliq ligatures never clip inside buttons, inputs, or table rows.

### 2.2 Global Reference Brand Benchmarks Applied to Haseeb Autos ERP
| Benchmark Platform | Core UI/UX Standard Adopted in Haseeb Autos ERP |
| :--- | :--- |
| **Google Material Design 3 (M3)** | Adaptive elevation & tonal surface hierarchy (`--surface-canvas`, `--surface-card`, `--surface-subtle`), `48×48dp` mobile touch ergonomics, variable optical weight compensation (`400 → 450` in dark/mobile), and strict WCAG AA `4.5:1` contrast validation (`packages/tokens/src/contrast.ts`). |
| **Amazon Cloudscape (AWS Enterprise)** | High-density relational operational tables (`13.5px–14px` cells, `tabular-nums` monospace numeric lock), clear status semantics (`--status-emerald`, `--status-amber`, `--status-rose`), and expandable structured row detail panels. |
| **Shopify Polaris (Commerce & POS)** | Merchant-grade B2B/POS clarity: `14px–15px` admin body scale, crisp `1px` structural hairlines (`--border-soft`), scannable order-to-cash financial summaries, and mobile card-stack table transformations. |
| **Walmart Living Design (High-Volume Supply Chain)** | Fast warehouse/counter barcode scanning ergonomics, high-contrast UOM tier badges (`Unit / Pack / Carton`), FEFO bin indicators, and zero-latency keyboard (`F1–F12`) register workflows. |
| **WhatsApp & Instagram (Mobile Ergonomics)** | Thumb-zone bottom navigation (`ExpandableFloatingTabBar` + `Classic` toggle), instant contact action bars (`WhatsApp`, `Call`, `SMS`), smooth `150–180ms` GPU-composited sheet transitions, and zero horizontal overflow at `360px–430px`. |
| **WordPress Core / Gutenberg Studio** | Modular, non-destructive **Theme vs. Skin vs. Template** separation (`ADR-009`) and live GUI **Theme & Typography Studio** with real-time CSS custom property injection, preset switching, and JSON import/export. |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-05` | Principal Product Designer | Initial UI/UX design rules documented in `UI_UX_DECISION_LOG.md`. |
| `2.0.0` | `2026-04-12` | Principal Product Designer | Formalized into `DOCS/07-UX-UI/DESIGN_PRINCIPLES.md`. |
| `3.0.0` | `2026-11-21` | Chief Frontend Architect | Added Tenet 6 (Canonical Clean URLs, Query Contextual Deep Links & Fail-Closed Permission Fallback), updated bilingual standard, and linked `DOCS/07-UX-UI/DESIGN.md`. |
| `3.1.0` | `2026-12-04` | Principal Product Designer | Added Section 2: Industry-Standard Typography, Small-Screen Legibility Floors (`16px+` mobile body, `450+` mobile/dark weight, zero `<400` weights), and Global Brand Benchmark Matrix (Google M3, Amazon Cloudscape, Shopify Polaris, Walmart, WhatsApp/Instagram, WordPress). |
