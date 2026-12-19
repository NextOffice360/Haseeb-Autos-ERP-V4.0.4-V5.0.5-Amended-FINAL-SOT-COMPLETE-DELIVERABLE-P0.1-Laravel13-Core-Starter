# 02 — Unified Enterprise Component Vocabulary, Primitives & Overlay Stack (`v5.0.4`)

> **One Component Rule (`DOC-UX-005`):** Every screen across all 12 surfaces uses this exact canonical component set (`packages/ui/` + `packages/ux-engine/` + `packages/tables/`). Duplicate custom tables, raw `<select>` tags, or unregistered modals are blocked in CI review.

---

## 1. Global Unified LIFO Overlay & Z-Index Ladder (`useDismissLayer`)

Closes legacy `HbcInlineModal z-[120]` bug and unregistered mobile/POS dialogs. Capture-phase `useDismissLayer` guarantees **`Escape`**, **`X`**, **outside backdrop click**, and **mobile swipe-down** close ONLY the topmost overlay cleanly (prompting an unsaved-draft guard if dirty!):

| Z-Index | Layer Name | Components Owned |
| :---: | :--- | :--- |
| `z-[40]` | Sticky Workspace Chrome | Top Command Bar, Sticky Table Headers, Sticky Sub-Pane Footers |
| `z-[180]` | Non-Blocking Hover Peeks | Tooltip, Entity Hover Card |
| `z-[210]` | Mobile Navigation Drawer | Off-Canvas Mobile Side Rail |
| `z-[220]` | Shell Popovers | 9-Dot App Switcher, Notification Center Drawer, Background Task Tray |
| `z-[225]` | Action Launchers | `Ctrl+K` Command Palette, Opt-In **Right-Click Context Menu**, `⋮` Row/Block Menu |
| `z-[230]` | In-Place Record Inspector | **`QuickViewDrawer`** (Desktop Right Slide-Over / Mobile Detent Sheet), Print Preview |
| `z-[240]` | Transactional Forms & Scanners | **`CrudModal`**, **`AutoFillOcrPopup`**, Continuous Camera Scanner, `HbcInlineModal` *(unified!)* |
| `z-[245]` | Settings & Guided Tours | **Google/ChatGPT `<ScreenSettingsGearModal />`** (Auto-Save), Onboarding Tour |
| `z-[255]` | Embedded AI & Risk Preview | **`ContextualAiModal`**, **`ConsequenceConfirmModal`** (Before/After Diff) |
| `z-[260]` | Critical Guards & Feedback | **`ActionGuardModal`** (Step-Up PIN/Audit Reason), Toast Stack |
| `z-[280]` | Mobile Combobox Sheet | `<SearchableSelect />` Mobile Full/Half Bottom Sheet (`role="listbox"`) |
| `z-[290]` | Topmost Media | Fullscreen Invoice / Scan Image Lightbox (Pinch-to-Zoom) |

---

## 2. Canonical Component & Primitive Contracts

| Component | Desktop Behavior (`>=840px`) | Native Mobile PWA Behavior (`<600px`) | Key Non-Negotiable Features |
| :--- | :--- | :--- | :--- |
| **`<DataAwareTable />`** *(TanStack Table v9)* | Virtualized 50k+ row grid (`>=55 fps`), resizable cols, logical `start`/`end` RTL-safe pinning, drag-reorder, grouping, sticky aggregate footer, **inline cell edit (`Enter` save + Undo)**, **expandable detail rows (`▸`)**, hover `⋮` + right-click, saved named views, server pagination. | **NEVER shrunk desktop table!** Automatically morphs into structured **Key-Value Mobile Record Cards** (`14px+` values, `48px` tap targets, swipe-action quick reveal, inline expandable drawer `▸`, sticky filter chip rail & bottom sort/view sheet). | Permission-hidden columns removed server-side (`D-93`); identifier col cannot be hidden; BOM-safe CSV/XLSX export; offline cached age badge. |
| **`<SearchableSelect />` & `<SearchableMultiSelect />`** | Virtualized fuzzy combobox popover (EN/UR/Roman UR/SKU/Barcode), keyboard arrow/enter nav, chip summary bar, `+ Quick Create` footer hook. | Automatically opens as a **`SwipeableBottomSheet` (`z-[280]`)** with sticky `>=16px` search bar at top and `48px` checkable rows. | **Zero raw `<select>` anywhere** (ESLint enforced); offline Dexie search `<50ms`. |
| **`<QuickViewDrawer />`** | Resizable right slide-over (`420–640px`, `220ms`), non-blocking backdrop, **ALL 10 entity kinds tabbed**, in-drawer **`← Back` chained entity history stack**, quick action bar & `↗ Open Full Screen`. | Opens as a 3-detent **`SwipeableBottomSheet`** (`55%` half -> `92%` full) with drag handle, scrollable tabs, and thumb-zone bottom action bar. | Click any linked Customer, Invoice, PO, GRN, Demand, Product, Vendor, Transfer, Return, or Warehouse inside the drawer to chain-inspect in-place without leaving the landed screen! |
| **`<SwipeableBottomSheet />`** | Adapts automatically to Resizable Drawer (for multi-line docs) or Centered Draggable Modal (`520–720px`) on desktop. | **True Native Mobile Sheet:** Spring physics (`motion/react` `LazyMotion`), 3 detents (`peek 35%`, `half 55%`, `full 92%`), velocity swipe-to-dismiss, `env(safe-area-inset-bottom)` padding, sticky CTA footer above virtual keyboard (`100dvh`). | Unsaved dirty-state guard prevents accidental swipe-down loss; respects `prefers-reduced-motion`. |
| **`<CrudModal />`** | Tabbed creation/edit modal or side drawer for all 50+ forms with live pre-commit math bar & `Ctrl/Cmd+Enter` submit. | Full-height native mobile sheet with sticky header (`Cancel` / Title / `Save`) and bottom sticky action bar. | **100% bound to Dexie 4 `useAutoSaveDraft` (`500ms`)** -> Resume/Discard banner on reopen; inline Zod validation without clearing user input. |
| **`<ScreenSettingsGearModal />`** | Google/ChatGPT-style centered modal (`max-w-3xl`, `z-[245]`): left category rail + instant *"Search settings..."* + right option cards. | Full-height `SwipeableBottomSheet` with horizontal category pills and `48px` switches. | **Instant 350ms debounced Auto-Save** (`✓ Saved · Undo` pill) for user prefs; `Draft -> Preview Impact -> Publish` bar for tenant-wide rules. |
| **`<RightClickContextMenu />`** | Opt-in contextual menu (`z-[225]`) on rows, cards, widgets, tabs & canvas nodes; auto-flips at viewport edges; **`Shift+Right-Click` native browser fallback**. | **450ms touch long-press** OR always-visible **`⋮`** trigger opens the exact same action menu as a crisp mobile bottom sheet. | Permission- and status-aware actions; keyboard `Shift+F10` support. |
| **`<ConsequenceConfirmModal />` & `<ActionGuardModal />`** | Displays exact state transition (`DRAFT → POSTED`), financial/stock before/after diffs, mandatory audit reason, and Step-Up PIN/Passkey where required. | Bottom sheet confirmation with thumb-zone destructive/confirm buttons separated cleanly. | Zero silent destructive actions; writes immutable ULID audit log. |
| **`<CollapsibleSection />` & `<ViewStateToolbar />`** | Standardized `▾`/`▸` disclosure with collapsed summary badge (e.g. `3 exceptions`), `Compact` / `Standard` / `Expand Context` toggle, `Expand All / Collapse All`, persisted per user. | `48px` header tap bar with clean chevron and count pill. | **7 Protected Never-Collapse Blocks:** Active POS Total/Pay Strip, Financial Consequence Preview, Dirty Save Bar, Offline/Sync Error Banner, Shop-Closed/Auth Gate, Mandatory Legal/FBR Warnings, Active Modal Header/CTA. |
| **`<BdiCode copyable />` & `<ContactQuickBar />`** | `<bdi dir="ltr">` + `tabular-nums` + explicit trailing copy button (`e.stopPropagation()` so it works inside links/buttons!) with `1.5s` green check; clicking any phone opens Call / WhatsApp (auto-prefilled bilingual msg) / SMS / Email / In-App Chat / Copy. | Always-visible copy icon (`44px` hit area) + haptic tick; phone tap opens native bottom action sheet. | Every external contact action logs to audit trail; works offline for `tel:`/`sms:`/`copy`. |
| **`<UniversalOutputBar />` & `<QrBarcodeActionBar />`** | 1-click Single/Bulk/Custom Print (58mm/80mm/A4/Labels), PDF/PNG Download, **1-Click Copy Styled WhatsApp Text**, Shareable Token URL + QR/Barcode Copy/Share. | Uses Web Share API (`navigator.share`) + Bluetooth thermal print / Share sheet seamlessly. | Every reprint stamps `COPY #N` and logs to `print_audit_logs`. |
| **`<ContextualAiModal />`, `<AutoFillOcrPopup />` & `<VoiceBar />`** | Compact `✨ AI` + `💬 Discuss` utility cluster on every header, card & row; split-view OCR scan + pre-filled form with Green/Amber/Red confidence badges; FluidVoice 3-mode bar + GUI Mic/Speaker selector. | Bottom-sheet AI Copilot, Camera-First OCR scan -> scrollable Verify & Save sheet, push-to-talk / LiveKit WebRTC voice pill in thumb zone. | **Zero Silent Ghost Actions:** AI/Voice/OCR always stages preview -> explicit human **Verify & Save**. |
| **`<EnterpriseAnalyticsChart />`** | Interactive stacked/bar/line/donut charts with `Absolute | Percentage` toggle, ranked tooltip, click-through to source rows, and 1-click **`<DataAwareTable />` Accessible Table toggle (`D-83`)**. | Touch-scrubbable chart cards with instant swipeable metric strips and clean data-table toggle. | Zero hardcoded colors — binds strictly to `--hbc-*` semantic status & brand tokens. |
