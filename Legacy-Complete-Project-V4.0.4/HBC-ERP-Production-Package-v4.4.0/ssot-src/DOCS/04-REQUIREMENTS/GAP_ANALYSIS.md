# Comprehensive Gap Analysis & Technical Debt Register (`DOCS/04-REQUIREMENTS/GAP_ANALYSIS.md`)

Document ID: REQ-005
Version: 4.4.0
Status: Approved & Active
Owner: Product Governance & Chief Enterprise Architect
Created: 2026-11-13
Last Updated: 2026-12-11
Last Modified By: Principal Full-Stack Architect
Category: 04-REQUIREMENTS / Gap Analysis
Source of Truth: `/PRDs/FINAL-UPDATED-PRDs/01..04` (`v3.2-SOT` + `v3.3.5-SOT` Addenda), `DOCS/06-WORKLOGS/RAW_INPUT_LOG.md` (`RAW-17`..`RAW-24`)
, `DOCS/09-AUDITS/ARCHITECTURE_AUDIT.md`, `DOCS/08-PRODUCT/FUTURE_FEATURE_BACKLOG.md`

---

## 1. Master Directive Reality Audit (`v3.3.5-SOT` / `RAW-21` through `RAW-24` Baseline)

An end-to-end codebase, Playwright visual & live unit-test audit updated on **2026-12-04** tracks all `v3.3.5-SOT` (`RAW-21`–`RAW-24`) areas with **`127/127` unit tests passing** (`0` failing, `0` skipped):

| Area | Directive Scope | Code Reality Classification | Lifecycle Status | Concrete Verification Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **01. Design Tokens & Typography Studio** | WCAG AA Light/Dark parity, live Typography Studio (`desktop/mobile/table/label/Urdu` sliders + presets + JSON export), `--brand-crimson` tokens, Status Colors & Motion Controls | **WORKING** | **Resolved & Verified** | Implemented `src/core/typographyStudio.ts` (`typographyStudio.test.ts`), `TypographyStudioPanel.tsx` (Theme Studio Sub-Tab 6), Light/Dark `--brand-crimson` tokens, and verified live `Large` scale DOM updates in Playwright. |
| **02. `HBC Branded Enterprise` Experience Theme & Context-Aware Screens** | Independently switchable Experience Theme (`hbc-branded-enterprise`) with single-plane hairline layouts, live `HbcContextDock`, and 6 purpose-built context-aware workspaces | **WORKING** | **Resolved & Verified** | Built `/themes/hbc-branded-enterprise/` (`HbcBrandedShell.tsx`, `HbcContextDock.tsx`, `HbcStoryPrimitives.tsx`, and 6 context-synced screens: Dashboard, Products, Customers, Inventory, Purchasing/GRN, Analytics); fixed header dropdown CSS & verified in Playwright Desktop/Dark/Mobile (`0px` overflow, `0` console errors). |
| **03. Owner Power Panel (10-Scope Governance)** | Schema-driven policy registry across 10 scopes (`GLOBAL`..`RECORD`), inheritance resolver, Custom Field Builder, Draft→Publish→Rollback | **WORKING** | **Resolved & Verified** | Implemented `src/core/ownerPowerPanel.ts` (`ownerPowerPanel.test.ts`), mounted `OwnerPowerPanelView.tsx`, and integrated `<CustomFieldsSection />` across forms, drawers, and `DataAwareTable`. |
| **04. Server-Side RBAC/ABAC Masking (`server.ts`)** | Enforce session auth & RBAC/ABAC field masking in `server.ts` `/api/erp/bootstrap` and `/api/erp/sync` | **WORKING** | **Resolved & Verified** | Added role-aware cost/margin/bank-IBAN masking middleware in `server.ts` aligned with client `ROLE_MATRIX`. |
| **05. Shell Multi-Tab & Layout Polish** | Tab drag-reorder, module grouping, Reopen Closed Tab (`Ctrl+Shift+T`), dirty-tab close guard, split pane & Profile Hub Login | **WORKING** | **Resolved & Verified** | Implemented Chrome-style tab strip + reopen closed tabs + omnibox + Chrome Profile Hub + Optical Prism Gateway login redesign (`AuthAndLockGate.tsx`, 4-col balanced profile grid verified). |
| **06. Overlay Dismissal Stack (`src/lib/dismiss.ts`)** | Centralized LIFO dismissal stack (`window.__hbcCloseIncidents`), Escape/X/topmost outside-click isolation across all modules | **WORKING** | **Resolved & Verified** | Implemented `src/lib/dismiss.ts` (`dismiss.test.ts`) + `useDismissLayer` across modals, drawers, popovers, POS overlays, and `ContextualAiModal`. |
| **07. Windowed Modals & Drawers + Contextual Action Menu** | Header drag-to-move, edge resize, nested child overlays, `ContextualActionMenu`, SVG `<BrandIcons />` & `<ContactQuickBar />`, product zoom lightbox | **WORKING** | **Resolved & Verified** | Upgraded `ResizablePanel.tsx`, `QuickViewDrawer.tsx` (lightbox + substitutes + ContactQuickBar), `ContextualActionMenu.tsx`, and `BrandIcons.tsx` (WhatsApp, Call, SMS, Email, Share, Copy). |
| **08. Audio Studio & Standardized Notifications** | WebAudio SFX + ambient loop, calibrated `0..100%` Master Volume gain curve, per-event sound bindings, mute/autoplay-safe | **WORKING** | **Resolved & Verified** | Implemented `src/core/audioStudio.ts` (`audioStudio.test.ts`) with full 0–100% WebAudio gain curve, shell mute toggle, and live sound settings panel. |
| **09. `DataAwareTable` Enterprise Completion** | Multi-col sort, drag reorder, Auto-Fit, Group By + aggregate subtotals, multi-select, inline/bulk edit, custom fields integration | **WORKING** | **Resolved & Verified** | Upgraded `DataAwareTable.tsx` with multi-column sort, grouping + subtotals, range/multi-select, inline edits, and dynamic custom fields. |
| **10. POS 8-Carts, `3*CODE` Scan & `MultiCustomerInvoiceModal`** | Up to 8 named carts, `QTY*CODE` multiplier scan, unknown barcode demand logging, `MultiCustomerInvoiceModal`, return/void reversal | **WORKING** | **Resolved & Verified** | Upgraded `PosSurface.tsx` + `ErpContext.tsx` supporting 8 named carts, `QTY*CODE` quick-multiplier scanning, and multi-customer invoice billing. |
| **11. Marketplace Reverse-Pricing Engine** | Forward & reverse channel profitability calculator (`Cost + Fees + GST/WHT + Returns + Target Profit -> Min/List Price`) | **WORKING** | **Resolved & Verified** | Implemented `src/core/reversePricing.ts` (`reversePricing.test.ts`) + `MarketplaceReversePricingWidget.tsx` inside channel views. |
| **12. OpenRouter-Inspired Interactive Analytics + `D-83` Table Toggle** | Interactive SVG 100%-normalized stacked time-series, Top-9 + Others, Floating Date Chip + Ranked Tooltip (`Total 100.0%`), `D-83` Table toggle | **WORKING** | **Resolved & Verified** | Implemented `src/core/analytics.ts` (`analytics.test.ts`) + `EnterpriseAnalyticsChart.tsx` across Dashboard & Reports; bar hover tooltip (`Total 100.0%`) & `<DataAwareTable />` fallback verified in Playwright. |
| **13. Context-Aware AI Integration (`Generate -> Preview -> Edit -> Compare -> Approve -> Apply`)** | Server-side `/api/ai/*`, staged human-in-the-loop modal across shell/rows/quick-views | **WORKING** | **Resolved & Verified** | Built `ContextualAiModal.tsx` (`Stage: Preview & Edit`, diff Compare, Approve, Apply governance audit) wired to `HbcBrandedShell`, `QuickViewDrawer`, and `ContextualActionMenu`, verified in Playwright. |
| **14. Mobile `/m/*`, PWA Safe-Update Guard & Static `file://` Demo ZIP** | Mobile slim sticky chrome (`<= 15%`), `>= 44px` targets, `registerType: 'prompt'` active-cart reload guard, standalone `file://` build + downloadable `.zip` package (`/api/demo/download`) | **WORKING** | **TESTED** | Slimmed `MobileWorkspaceSurface.tsx` (`12.7%` header+bottom chrome, `44px` tap targets, `0px` overflow), enforced `pwaUpdateGuard.ts` (`registerType: 'prompt'`), and shipped both `/prototypes/v3.3.5-hbc-erp-demo/index.html` and CRC-verified `/prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip` (`5.7 MB`, `10` files, `./assets/parts/` relative paths) with 1-click download actions in Profile Menus & Theme Studio. |
| **15. Configurable Expandable Floating Bottom Tab Bar (`RAW-23`, `D-96`)** | Native React 19 + Tailwind + `motion` (`LazyMotion` + `domAnimation`) + `lucide-react` Expandable Floating Bottom Tab Bar preserving Classic Fixed Bar as Admin- & Staff-switchable option across `/m/*`, `/m/field-sales`, `/m/warehouse` | **WORKING** | **TESTED** | Built `src/core/mobileBottomBar.ts` (`mobileBottomBar.test.ts`, 5 tests), `ExpandableBottomTabBar.tsx`, `MobileBottomBarAdminCard.tsx`, wired Admin Panel switchers (`Devices & Offline`, `Theme Studio Sub-Tab 6`, `Owner Power Panel`) & `/m/settings`, and verified via Playwright (`390×844` + `1440×900`, `0` errors, `0px` overflow, reload persistence). |

### 1.1 Honest Granular `NEEDS ENHANCEMENT` / `PLANNED` Sub-Items (`RAW-21` Deep Line Audit)

To maintain strict zero-inflation honesty, fine-grained Owner requests from `RAW-21` whose core frameworks are `WORKING` but whose secondary extensions are not yet built are tracked explicitly below:

| Sub-Gap ID | RAW-21 Reference | Missing / Partial Granular Extension | Current Reality Classification | Delivery Status |
| :--- | :--- | :--- | :--- | :--- |
| **GAP-CF-01** | `RAW-21` §5.2 | Additional Custom Field input types: `file`, `image`, and formula `calculated` fields (`ownerPowerPanel.ts` currently implements `text`, `number`, `currency`, `select`, `boolean`, `date`) | **NEEDS ENHANCEMENT** | **PLANNED** |
| **GAP-AUD-01** | `RAW-21` §10 | Custom audio file upload & multi-track background music playlist (`audioStudio.ts` currently provides calibrated WebAudio SFX + autoplay-safe ambient pluck loop) | **NEEDS ENHANCEMENT** | **PLANNED** |
| **GAP-LOC-01** | `RAW-21` §17 | Automated AI Translation Memory diff review UI for bulk locale keys (bilingual/trilingual 4-mode rendering + rename-anything terminology work today) | **NEEDS ENHANCEMENT** | **PLANNED** |
| **GAP-AGT-01** | `RAW-21` §18 | Production server-side scheduled cron execution for the 9 domain agents (currently runs interactive governance/preview simulation in `GovernanceAndAutomationViews.tsx`; production scheduler moves to Laravel `13.x` Horizon/Schedule in Horizon 2) | **NEEDS ENHANCEMENT** | **PLANNED** (Horizon 2) |
| **GAP-TBL-VER** | `RAW-21` §2 vs `D-05` | Version note reconciliation: `RAW-21` referenced TanStack Table `v8`, while `package.json` and `v3.2-SOT` `D-05` lock `@tanstack/react-table 9.3.1` (`v9`) — formally reconciled as `D-98` (keep `v9`, no downgrade) | **Resolved (`D-98`)** | **TESTED** |

---

## 2. Historical Reconciled Gaps (`GAP-FE-01`..`07`) & Backend Cutover Debt (`GAP-BE-01`..`04`)

| Historical Gap ID | Description | Resolution Status | Verification Evidence |
| :--- | :--- | :--- | :--- |
| **GAP-FE-01** | Missing Approvals, Marketplace Channels, HR Workforce, and Workshop Job Cards | **Resolved (Sprint 2)** | Mounted at `/app/approvals`, `/app/channels`, `/admin/users`, `/app/workshop/jobs`. |
| **GAP-FE-02** | Shallow Dashboard & Missing Expandable Row Intelligence | **Resolved (Sprint 3 & 4)** | 5-Zone Executive Command Center & 6-Tab Row Mini-Workspaces. |
| **GAP-FE-03** | Click-Only Quantity Spans & Overlapping Mobile Basket Sheet on `/m/shop` | **Resolved (Sprint 5 & 8)** | Typable numeric steppers + non-overlapping inline Quick Basket Dock. |
| **GAP-FE-04** | Missing Hardware Camera Scanner & Vector Barcode/QR Print Suite | **Resolved (Sprint 4 & 7)** | `CameraBarcodeScannerModal.tsx` + `BarcodeAndQrSvg.tsx` + `PrintPolicyConfig`. |
| **GAP-FE-05** | Missing `/onboarding` Setup Wizard (`SCR-ONBOARD` / `FR-SET-09`) | **Resolved (Sprint 10)** | 6-step `OnboardingWizardView.tsx` mounted at `/onboarding` and `/app/onboarding`. |
| **GAP-FE-06** | Missing 15th Laravel Module (`Vendor`) & `tenant_id` vs `business_id` Drift | **Resolved (Sprint 10)** | Added `/app/Modules/Vendor/*` and standardized `business_id` (`ADR-002`). |
| **GAP-FE-07** | Missing Dedicated `/m/*` Mobile Ecosystem & Production `/admin/*` URLs | **Resolved (Sprint 10)** | `MobileWorkspaceSurface.tsx` (12 `/m/*` routes) & `<SmartExperienceBanner />`. |
| **`GAP-BE-01..04`** | Production PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` 179-table cutover & Sanctum DB auth | **Planned (Horizon 2)** | AI Studio preview container runs Node/Express `server.ts`; Laravel 15-module skeleton stands ready for Phase 1 cutover. |

---

## 3. Stage-5 Expert Alignment Gaps (`GAP-ST5-01`..`06`) — Third Expert Panel (2026-12-11)

Every gap below is **specified and researched** (no guessed platform limits — verification log in
`STAGE4_MASTER_SOT_FREEZE.md` §13); each is `Proposed` until its artefact's ratification/acceptance gate passes.

| Stage-5 Gap ID | Panel Finding | Specified Resolution | Governing Artefacts |
| :--- | :--- | :--- | :--- |
| **GAP-ST5-01** | Local WebLLM overload crashes ≤4 GB devices during offline sales | `T0`–`T3` device tiering, multi-signal capability probe, silent cloud fallback with quota metering, battery/memory governor that never suspends POS | `ADR-022` · `PRD-DEV-001` · `FRZ-25/26` |
| **GAP-ST5-02** | Complexity overkill → paper-register regression risk for warehouse/field users | "Quick Receive" progressive disclosure (backend audit depth unchanged), voice-first Urdu capture (rule-first parser + confirmation gate), per-role cognitive load budgets | `ADR-024` · `PRD-UXV-001` · `FRZ-30` |
| **GAP-ST5-03** | Webhook recovery storms race the offline replay → double orders / overselling | Transactional inbox (`channel_intake_queue`), dedup + 200-ACK, row-locked apply-time stock checks, sync-priority rules P0→P4, `OUT_OF_STOCK_CONFLICT` decision cards | `ADR-023` · `PRD-ISL-001` · `FRZ-27/28` |
| **GAP-ST5-04** | Silent auto-fix of data anomalies hides supplier fraud | `needs_review` flagging policy; auto-correction banned in imports and integrations alike | `FRZ-29` (extends `FRZ-19`) |
| **GAP-ST5-05** | Open plugin ecosystem → code-injection / malware risk | `VERIFIED`/`UNVERIFIED` trust tiers, enumerated scopes with dual-layer enforcement, no-execute CI lint, sandboxed-iframe slots-only UI, signed revocation list | `ADR-025` · `PRD-PLS-001` · `FRZ-31` |
| **GAP-ST5-06** | Governance: no change-control gate; canonical domain unconfirmed | CR Log with dual sign-off (Product Governance Lead + Engineering Lead); canonical domain/DNS confirmation as an Owner action per `ADR-003` topology | `STAGE5_EXPERT_ALIGNMENT_PLAN.md` §4–5 |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `2.0.0` | `2026-11-13` | ERP Domain Architect | Initial `/GAP_ANALYSIS_AND_TODO_v2.md` created. |
| `3.6.0` | `2026-11-15` | Architecture Engine | Consolidated resolved frontend gaps and active Phase 1–3 backend cutover gaps. |
| `4.0.0` | `2026-12-02` | Principal Architect | Executed full Phase 0 reality audit against `v3.3.5-SOT` / `RAW-21` directive (`WORKING`, `NEEDS ENHANCEMENT`, `MISSING / BROKEN` + lifecycle tags across all 14 areas). |
| `4.1.0` | `2026-12-02` | Principal Full-Stack Architect | Marked all 14 `v3.3.5-SOT` modernization gaps Resolved & Verified (`119/119` unit tests, Playwright Desktop/Dark-Tablet/Mobile/`file://` QA, and `npm run build:demo`). |
| `4.2.0` | `2026-12-03` | Principal Full-Stack Architect | Completed `RAW-22` corrective iteration: Typography Studio engine (`122/122` tests), header dropdown & `--brand-crimson` CSS fixes, `HbcContextDock`, and 6 context-aware single-plane HBC Branded screens verified in Playwright. |
| `4.3.0` | `2026-12-04` | Principal Full-Stack Architect | Audited all `RAW-21`–`RAW-24` directives line-by-line: added Area 15 (`Expandable Floating Bottom Tab Bar` + Static Demo ZIP), updated verified test count to `127/127`, and documented honest granular `NEEDS ENHANCEMENT` / `PLANNED` sub-items (`GAP-CF-01`, `GAP-AUD-01`, `GAP-LOC-01`, `GAP-AGT-01`, `GAP-TBL-VER`). |
| `4.4.0` | `2026-12-11` | Principal Architect | Added §3 `GAP-ST5-01..06` from the Third Expert Panel Audit (hardware governor, cognitive load, integration safety, no-auto-fix policy, plugin security, change-control governance) — all specified with researched artefacts (`ADR-022..025`, PRD supplements 05–08, `FRZ-25..31`). |
