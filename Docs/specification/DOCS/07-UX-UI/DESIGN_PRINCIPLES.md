# DESIGN_PRINCIPLES.md — Enterprise ERP Visual, Interaction & Platform Standards (`v5.0.4-FINAL-SOT`)

> **Document ID:** `DOC-UX-004` · **Version:** `5.0.4-FINAL-SOT` · **Date:** December 19, 2026  
> **Related:** `DESIGN.md` (`DOC-UX-000`), `DESIGN-SYSTEM/01..04`, `02-UX-Micro-Interactions-RightClick-AutoSave-And-Grid-Spec-v5.0.md`

---

## 1. Ten Non-Negotiable Enterprise Design Tenets

1. **Zero Feature Loss — Calm Chrome, Full Power:** Cleanliness NEVER means deleting features or hiding workflows. Operational screens keep top chrome slim (`<=180px` desktop / `<=56px` mobile) by placing secondary controls inside **Google/ChatGPT-style Settings Gear (`⚙`) Overlays**, **Opt-In Right-Click Context Menus**, **3-Dot (`⋮`) Menus**, **Expandable Rows (`▸`)**, and **Tabbed Slide-Over Drawers / Bottom Sheets**.
2. **Behavioral "Show, Don't Tell" Storytelling (`D-117` — Zero Wikipedia Boxes):** Never put 3–5 line instructional prose banners at the top of operational screens. Communicate live business state through clickable KPI pills (`454 Items · 🔴 2 Out of Stock · 🟠 59 Low`), status badges, inline pre-commit math (`Stock 48 → 44 pcs · Value -Rs 7,200`), and 1-click primary actions — keeping help behind quiet `?` icons or opt-in Guided mode.
3. **Stay on the Landed Screen (Zero Context Loss):** Users inspect related records, edit forms, view ledgers, chat with teammates, trigger AI suggestions, print/share documents, and confirm consequences **without leaving their landed screen** — preserving active filters, selected rows, unsaved Dexie auto-drafts, scroll position, and background tasks.
4. **Native Mobile PWA First — NEVER Shrunk Desktop:** Mobile (`<600px`) is architected natively from Apple iOS HIG and Google Material Design 3: thumb-zone bottom navigation, 3-detent spring `SwipeableBottomSheet`s, `44pt`/`48dp` targets, `env(safe-area-inset-*)` clearance, `100dvh` keyboard safety, mobile record-card tables, and zero hover-only controls.
5. **Zero Nested Window-Inside-Window Clutter:** Workspaces, tables, and chat panes use full available width with crisp `1px` structural hairlines (`--hbc-border-soft`) rather than nested double-boxed cards wasting outer margins.
6. **Automatic Format Selection:** Structured multi-row data renders as **DataAwareTable** (or mobile record cards); KPI summaries as **Cards**; audit/order journeys as **Timelines**; policy explanations as **Structured Prose**.
7. **Tabular Numeric Precision & BiDi Isolation (`<BdiCode>`):** Every SKU, OEM code, barcode, invoice #, phone number, date, quantity, UoM conversion, and PKR amount renders in `tabular-nums` inside `<bdi dir="ltr">` across all 4 display modes (`EN`, `UR RTL`, `EN+UR`, `Roman UR`).
8. **Permission & Offline Honesty (Never Lie to the User):** Server-side `D-93` strips sensitive fields (`cost_amount`, `profit_margin`, `bank_iban`). Restricted actions show a clear disabled-with-reason lock tooltip (never mystery dead buttons); offline/cached data always stamps its exact sync age and provisional `#TMP-` status.
9. **Owner Configuration Freedom (Zero Hardcoding):** Every skin, shell, typography slider, menu group, keyboard shortcut (`F1–F12`), right-click policy, default collapse state, and motion intensity slider is governed data configurable via GUI without code changes.
10. **One Component Vocabulary (Zero Duplication):** Every screen uses the single canonical component library (`DESIGN-SYSTEM/02-COMPONENT-CATALOG-AND-PRIMITIVES.md`). Custom one-off `<select>` tags, ad-hoc modals, or literal `#hex` colors in components are rejected by CI lint.

---

## 2. Hard-Enforced Typography, Weight & Legibility Floors (`D-99` + `AM-11`)

Benchmarked against **Google Material Design 3**, **Apple iOS HIG (Dynamic Type)**, **Amazon Cloudscape**, **Shopify Polaris**, **Walmart Living Design**, and **WhatsApp**:

| Token Role | Desktop (`>=768px`) | Mobile (`<768px`) | Hard Clamp Floor | Font Weight & Numeric Law |
| :--- | :--- | :--- | :--- | :--- |
| **Base Body** | `14.5px` (`14–16.5px`) | `16px` (`16–18px`) | **`>=14px` desktop / `>=16px` mobile** | `400` light desktop; **`450` dark mode & mobile** (zero `100/200/300` thin weights!) |
| **Form Inputs / Controls** | `14px` | **`>=16px` mandatory** | **`>=16px` mobile** (prevents iOS Safari auto-zoom on focus!) | `400–500`; `selectOnFocus` on numeric/search fields |
| **DataGrid Table Cells** | `13.5px` (`13–15px`) | `14px+` (Record Card) | **`>=13px` desktop / `>=14px` mobile** | Primary ID `500–600`; numbers strictly `tabular-nums` |
| **Labels & Table Headers** | `13.5px` | `14px` | `>=13px` | **`600` semibold** |
| **Secondary / Micro Metadata** | `12px–13px` | `13px` | **`>=12px` desktop / `>=13px` mobile** *(replaces legacy `11.5px`!)* | **`>=500` medium** minimum so small badges stay crisp |
| **Page / Section / Card Titles** | `26px / 20px / 17px` | `22px / 18px / 16.5px` | Scales cleanly via `clamp()` | `700` bold, `line-height: 1.25` |
| **Urdu Nastaliq (`dir="rtl"`)** | `calc(1em * 1.12)` | `calc(1em * 1.12)` | `line-height: 2.15` | Prevents ascending/descending Nastaliq ligature clipping in buttons, inputs & rows |

---

## 3. Global Reference Platform Benchmarks Adopted

| Reference Platform | Exact Pattern Adopted in Haseeb Autos ERP `v5.0.4` |
| :--- | :--- |
| **Google Material Design 3 (M3)** | 5 Adaptive Window Size Classes (`<600`, `600`, `840`, `1200`, `1600`), Co-planar vs. Floating Panes, `48×48dp` Android touch ergonomics, Navigation Bar -> Rail -> Drawer transformation, M3 Modal Bottom Sheets, and Android Predictive Back safe margins. |
| **Apple iOS / iPadOS HIG** | `44×44pt` touch floor, `env(safe-area-inset-*)` Dynamic Island & Home Indicator clearance, 3-detent spring sheets (`35% / 55% / 92%`), thumb-zone bottom primary CTAs, left-edge swipe-back conflict protection, scroll-edge translucent bar restraint, and `8pt` grid harmony. |
| **Google Workspace / ChatGPT / Chrome** | Clean screen chrome with secondary preferences tucked inside searchable **Settings Gear (`⚙`) Overlays with instant Auto-Save**, multi-tab strip with pin/reorder/split-view, and a slim non-blocking **Background Process Tray**. |
| **WhatsApp / Linear / Notion** | Hover-reveal `⌄` / `⋮` row triggers (always visible on touch), universal **Opt-In Right-Click Context Menus** (`Shift+Right-Click` native fallback), `<ContactQuickBar />` (Call / WhatsApp / SMS / Email / Copy), and Amber Private Internal Notes inside customer threads. |
| **Amazon Cloudscape & Shopify Polaris** | High-density relational TanStack Table v9 grids (`tabular-nums`, sticky totals, expandable detail rows, logical RTL column pinning), merchant-grade POS clarity, and clean scannable mobile record-card transforms. |
| **W3C WCAG 2.2 AA & DTCG `2025.10`** | Automated CI contrast verification (`288/288` pairs `>=4.5:1` text / `>=3.0:1` UI across all 12 skins × Light/Dark), machine-readable JSON token interchange, `:focus-visible` high-contrast rings, and `prefers-reduced-motion`. |
