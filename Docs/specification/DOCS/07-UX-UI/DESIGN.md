# DESIGN.md — Haseeb Autos ERP Enterprise Design System, Adaptive Shells & Canonical Routing Constitution (`v5.0.4-FINAL-SOT`)

> **Document ID:** `DOC-UX-000` · **Version:** `5.0.4-FINAL-SOT` · **Date:** December 19, 2026  
> **Status:** Authoritative & Owner-Ratified (Supersedes fragmented `v2.0.0` `DESIGN.md` & `v3.3.5` drafts — **Zero Feature Loss, Zero Legacy Contradictions**)  
> **Companion Suite:** `DESIGN_PRINCIPLES.md` (`DOC-UX-004`), `DESIGN-SYSTEM/01..04`, `01-Complete-225-Screen-By-Screen-Inventory-Fields-And-Actions-v5.0.md`, `02-UX-Micro-Interactions-RightClick-AutoSave-And-Grid-Spec-v5.0.md`, and runnable `DESIGN-TOKENS/` (`W3C DTCG 2025.10` + Tailwind v4).

---

## 1. Legacy Design System Audit — 9 Contradictions Permanently Fixed in `v5.0.4`

Before writing `v5.0.4`, every inconsistency across the prior AiStudio (`v3.3.5`) and Arena (`v3.3.5`) design docs was forensically audited and resolved:

| # | Legacy Defect / Contradiction | Permanent `v5.0.4` Resolution |
| :---: | :--- | :--- |
| **1** | **Dual Incompatible CSS Token Namespaces:** AiStudio `index.css` used `--surface-canvas` / `--brand-primary` / `--text-ink`, while Arena used `--hbc-bg` / `--hbc-primary` / `--hbc-text` (RGB triplets). | **Unified W3C DTCG `2025.10` `--hbc-*` canonical namespace** (`DESIGN-TOKENS/tokens.css`, Tailwind v4 `@theme inline`) with a clean read-only compatibility alias bridge for legacy `--surface-*`/`--brand-*`. |
| **2** | **Typography Floor Conflict:** Old `DESIGN.md` cited `11.5px` metadata and `index.css` hardcoded `13.5px` body, contradicting `D-99` (`>=14px` desktop, `>=16px` mobile). | **Hard-clamped `D-99` & `AM-11` floors:** Mobile body `16px–18px` (`16px` floor), Mobile inputs `>=16px` (zero iOS Safari zoom), Desktop body `14px–16px` (`14px` floor), Table cells `13.5px` (`13px` floor, `tabular-nums`), Micro metadata `12px` desktop / `13px` mobile (zero `<12px` anywhere!), Weight `>=400` light desktop, `>=450` dark & mobile, `>=500` micro-labels. |
| **3** | **Skin Name vs. Palette Mismatch:** Old `DESIGN.md` described `hbc-classic-pro` as *"Automotive Red"* while `tokens.json` was Indigo `#4338CA`; described `hbc-bazaar` as *"Wholesale Green"* while `tokens.json` was Marigold & Peacock `#0369A1`. | **Single Reconciled 12-Skin Canonical Registry** (`8 Flagship -HBC-` + `4 Preserved Enterprise`) with exact matching names, JSON + CSS parity, and **288/288 WCAG 2.2 AA contrast pairs mathematically verified** (`contrast-verify.mjs`). |
| **4** | **Themes vs. Shells vs. Affordance Blur:** Old docs mixed 3 Experience Themes with 4 `-HBC-` Shells without an explicit mapping. | **Strict 3-Axis Orthogonal Model (`ADR-009` / `ADR-010`):** Axis 1 = 4 Structural Shells (mapping legacy themes cleanly), Axis 2 = 12 Pure-Token Visual Skins × Light/Dark/System + White-Label, Axis 3 = Affordance Profile (`Guided`/`Hybrid`/`Power`) × View Density (`Compact`/`Standard`/`Expand Context`). |
| **5** | **Shrunk-Desktop Mobile Anti-Pattern:** Desktop tables/drawers squeezed onto narrow phones without native iOS/Android ergonomics. | **Anti-Shrunk-Desktop Native Mobile PWA Mandate:** Google M3 Window Size Classes (`<600px` Compact -> `>=1600px` Extra-Large), Apple iOS HIG Safe Areas (`env(safe-area-inset-*)`), `100dvh` keyboard safety, `44pt`/`48dp` thumb targets, 3-detent spring `SwipeableBottomSheet`, gesture-safe swipe actions, and mobile record-card table morph. |
| **6** | **TanStack Table v8 Physical Left/Right Pinning:** Broke Urdu Nastaliq RTL layouts. | **TanStack Table v9** with logical `start`/`end` RTL-aware column pinning, 50k+ virtual scroll, inline edit, expandable rows & saved views. |
| **7** | **Broken Overlay Z-Index & Unregistered Modals:** `HbcInlineModal z-[120]` rendered below popovers (`z-[140]`); 11 modals lacked `useDismissLayer`; 3 raw `<select>` elements survived. | **Single Unified LIFO Z-Index Ladder (`z-[180]` to `z-[290]`)** via `useDismissLayer`, `0` raw `<select>` (100% `<SearchableSelect />`), and `100%` Escape/X/backdrop/swipe-down parity with unsaved-draft guards. |
| **8** | **Flat `QuickViewDrawer` & Broken `EntityLink` Routes:** Only `PRODUCT` had tabs; 5 entity kinds jumped to broken hashes; `/app/stock/*` swallowed sub-routes. | **All 10 Entity Kinds Tabbed in `QuickViewDrawer`** with in-drawer `← Back` chaining + single typed `packages/router-map` fixing every entity deep link. |
| **9** | **No Real Auto-Drafts / Lost Context:** `0/50` modals persisted drafts; switching screens lost scroll and filters. | **Mandatory Dexie 4 Auto-Draft (`500ms`) + URL Query Hydration + `WorkspaceScrollCache` + Background Process Tray** across 100% of screens. |

---

## 2. Official External Standards & Platform Guidelines Alignment (Verified Dec 2026)

| Authoritative Standard | Verified Official Source | Binding Application in Haseeb Autos ERP |
| :--- | :--- | :--- |
| **W3C Design Tokens (`2025.10`)** | https://www.designtokens.org/tr/2025.10/format/ | Machine-readable `$value` / `$type` / `$description` token interchange (`DESIGN-TOKENS/tokens.dtcg.json`) powering Web, Capacitor, Tauri & Figma. |
| **Google Material Design 3 (M3)** | https://m3.material.io/foundations/layout/layout-overview/adaptive-design | 5 Adaptive Window Size Classes (`Compact`, `Medium`, `Expanded`, `Large`, `Extra-Large`), Adaptive Panes (`Co-planar`, `Floating`, `Show/Hide`, `Reflow`), `48×48dp` Android touch targets, Navigation Bar -> Rail -> Drawer progression, Bottom Sheets & Android Predictive Back safe margins. |
| **Apple iOS / iPadOS / macOS HIG** | https://developer.apple.com/design/human-interface-guidelines/layout | `44×44pt` minimum touch targets, `env(safe-area-inset-*)` Dynamic Island / Home Indicator clearance, `8pt` primary spatial grid, thumb-zone primary CTAs, progressive disclosure, scroll-edge translucent bar restraint, Dynamic Type resilience, and edge-swipe back conflict avoidance. |
| **W3C WCAG 2.2 AA** | https://www.w3.org/TR/WCAG22/ | Text contrast `>=4.5:1`, UI/icon contrast `>=3.0:1` (CI-gated), Focus Visible (`2.4.11`), Target Size (`2.5.8` exceeded via `44–48px`), `prefers-reduced-motion`, full keyboard & screen-reader landmarks. |
| **Tailwind CSS v4 + Motion + TanStack v9** | https://tailwindcss.com/docs · https://tanstack.com/table/latest | CSS-variable-first `@theme inline` (zero CSS regeneration on skin/mode swap), `motion/react` `LazyMotion` (`domAnimation`, GPU `transform`/`opacity` only), TanStack Router/Query v5/Table v9. |

---

## 3. The 3-Axis Orthogonal Architecture (`ADR-009` + `ADR-010`)

Every visual and structural setting is strictly separated into **3 independent axes** so an Owner can swap brand colors without breaking desktop tabs, or switch from Guided to Power mode without changing themes:

### Axis 1 — Four Structural Shells (Layout, Chrome, Navigation & Docking)
| Shell ID | Official Name | Legacy Theme Alignment | Layout & Ergonomic Role |
| :--- | :--- | :--- | :--- |
| `hbc-core-os` | **`-HBC-Core-OS`** *(Flagship Default)* | Maps `HBC Branded Enterprise` (`RAW-21/22`) | Single-plane modern desktop/PWA workspace: Chrome-style reorderable/pinned multi-tabs (up to 20), Split View (`25%–75%`), collapsible/resizable Left Rail (`200–360px`), Right Context Dock (`Context`, `Signals`, `AI`, `Inspector`), Bottom Operational Dock (`Sync Outbox`, `FBR/Jobs`, `Audit`), and optional restrained prism hairline accent. |
| `hbc-classic-desk` | **`-HBC-Classic-Desk`** | Maps `Enterprise Classic` (`IdeShell`, `ADR-011`) | High-density keyboard-first counter, wholesale & accounting workspace: tighter `34px` rows, `6px` radii, full `F1–F12` shortcut strips, and compact dual-pane registers. |
| `hbc-touch-flow` | **`-HBC-Touch-Flow`** | Native Mobile / Tablet / POS / WMS Shell | Thumb-first native mobile & floor workspace: `48px` minimum tap targets, `54px` rows, always-visible row action triggers (zero hover dependency), Expandable Floating vs. Classic Bottom Tab Bar (`D-96`), and 3-detent `SwipeableBottomSheet` drawers. Auto-activates on `Compact (<600px)` viewports! |
| `hbc-focus-zen` | **`-HBC-Focus-Zen`** | Maps `NextGen Enterprise OS` | Calm executive analytics & guided SaaS workspace: minimal top chrome, centered readable max-width for dashboards/reports, optional `FlowCompanionBar`, and low-noise KPI cards. |

### Axis 2 — 12 WCAG-Verified Visual Skins × Color Mode (`Light` / `Dark` / `System`) + White-Label
* **Pure CSS Tokens ONLY (`ADR-009`):** A skin changes colors, surfaces, borders, shadows, and brand assets — **NEVER layout, routes, or business logic**.
* **8 Flagship `-HBC-` Brandable Skins:** `hbc-core-slate` *(Default)*, `hbc-auto-carbon`, `hbc-bazaar-gold`, `hbc-aurora-ai`, `hbc-emerald-ledger`, `hbc-industrial-steel`, `hbc-midnight-pro`, `hbc-minimal-paper`.
* **4 Preserved Enterprise Skins:** `hbc-atlas`, `hbc-classic-pro`, `hbc-bazaar`, `hbc-aurora`.
* **White-Label Engine:** Any tenant uploads a Logo + Primary/Accent Brand Hex in Admin Power Panel -> `buildWhiteLabelSkinFromBrandHex()` automatically generates WCAG-AA-compliant Light & Dark ramps while preserving all typography/touch floors.

### Axis 3 — Affordance Profile × View Density × 4-Mode Trilingual RTL
* **Affordance Profiles (`ADR-010`):** `Guided` (clear helper labels, Quick Receive default, onboarding hints) · `Hybrid` (balanced daily default) · `Power` (terse labels, full 8-stage GRN/14-step Van controls, keyboard hints).
* **View Density (`ViewStateToolbar`):** `Compact` (high density) · `Standard` (balanced) · `Expand Context` (expands inline chips, related record badges & metadata previews without leaving the row/card).
* **4 Display Language Modes (`ADR-005`):** `English (LTR)` · `Urdu Nastaliq (RTL)` · `English + Urdu Bilingual` · `English + Roman Urdu` — with mandatory `<bdi dir="ltr">` (`<BdiCode>`) & `tabular-nums` on every SKU, OEM code, invoice #, phone, date, and PKR amount.

---

## 4. Canonical Production URL Routing, Deep Links & Fail-Closed Permission Fallback

**Hash URLs (`#/...`) are permanently retired.** Every surface uses clean Browser History API URLs (upgrading legacy `#/...` bookmarks transparently via `history.replaceState`):

* **12 Surface Route Roots:**
  * `WEB-ERP`: `/app/*` (Main ERP) & `/admin/*` (Delegated Regular Admin)
  * `WEB-POS`: `/pos/*` (Offline Counter Terminal)
  * `WEB-STORE`: `/` (Public Headless Storefront at `https://haseebautos.com`)
  * `APP-WMS`: `/m/wms/*` · `APP-FIELD`: `/m/field/*` · `APP-DELIVERY`: `/m/delivery/*` · `APP-CHAT`: `/m/chat/*`
  * `APP-AGENT-STUDIO`: `/app/ai/studio` (Embedded) & `https://agents.haseebautos.com` (Standalone SaaS)
  * `PORTAL-CUSTOMER`: `/account/*` · `PORTAL-VENDOR`: `/vendor/*` · `EXT-PRICE`: Browser Side-Panel
  * `SUPER-GHOST`: Completely isolated origin/build — zero routes or strings in any public/staff bundle!
* **Typed Entity Deep Links:** `/app/products/:ulid`, `/app/sales/invoices/:ulid`, `/app/sales/orders/:ulid`, `/app/customers/:ulid`, `/app/purchasing/orders/:ulid`, `/app/purchasing/grn/:ulid`, `/app/demands/:ulid`, `/app/sales/returns/:ulid`, `/app/vendors/:ulid`, `/app/inventory/warehouses/:ulid`.
* **Contextual Query Hydration:** `?q=`, `?filter=`, `?status=`, `?branch=`, `?warehouse=`, `?tab=`, `?returnTo=`, `?split=`, `?dock=`, `?inspect={kind}:{ulid}` — 100% synced with TanStack Router so refreshing or sharing a URL restores the exact screen + open drawer!
* **Fail-Closed Permission Fallback:** If a user's role/scope changes mid-session or they follow a restricted deep link, all open drawers, split panes, and entity inspectors clear immediately, zero restricted fields (`D-93`) remain in DOM, and navigation settles on the role's permitted landing page with a plain-language notice.
