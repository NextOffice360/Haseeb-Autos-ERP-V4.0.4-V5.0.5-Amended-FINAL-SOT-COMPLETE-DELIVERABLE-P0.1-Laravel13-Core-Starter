# 04 — Stay-In-Place Interlinked Flows, Data-Aware Conditional UI/UX & Activity-Aware Motion (`v5.0.4`)

---

## 1. Stay-on-Landed-Screen Architecture (Zero Orphan Screens, Zero Lost Context)

Every screen is designed as a **connected hub** using the **4-Level Progressive Disclosure Ladder** and **7-Carrier Global Context Bus** (`Tenant/Branch`, `Role/Policy`, `Active Record Anchor`, `Active Carts/Background Processes`, `Search/Filters`, `LIFO Overlay Stack`, `ReturnTo/History Trail`):

| Disclosure Level | Trigger | Desktop Presentation | Native Mobile PWA Presentation | Context Guarantee |
| :---: | :--- | :--- | :--- | :--- |
| **Level 1 (On-Screen)** | Default Landing | Clean DataGrid / Workspace + KPI Pills + Inline Expandable Row (`▸`) | Structured Mobile Record Cards + Filter Chip Strip + Inline Expand (`▸`) | `<=180px` desktop / `<=56px` mobile chrome; zero prose walls. |
| **Level 2 (Quick Context)** | Left-click `<EntityLink>`, hover/tap `⋮`, Right-Click, `⚙` Gear, `✨` AI, `💬` Chat | Resizable **`QuickViewDrawer`** (`z-[230]`), **`RightClickContextMenu`** (`z-[225]`), **`ScreenSettingsGearModal`** (`z-[245]`), or Right Dock | 3-Detent **`SwipeableBottomSheet`** (`half 55%` -> `full 92%`) | Landed screen stays mounted underneath; filters, selection & `scrollTop` 100% preserved! |
| **Level 3 (Chained Multi-Modal / Action)** | Click related record inside Drawer, click Edit / Create / Transfer / OCR / Pay / Void | **In-drawer `← Back` chaining** (e.g., Invoice -> Customer -> Open Demand -> PO), **`CrudModal`** (`z-[240]`), **`AutoFillOcrPopup`** (`z-[240]`), **`ConsequenceConfirmModal`** (`z-[255]`) | Stacked sheet with crisp `← Back` breadcrumb + Dexie Auto-Draft (`500ms`) + sticky bottom Confirm CTA | Closing returns user to the exact parent drawer or landed row with zero form loss! |
| **Level 4 (Full Workspace / Split-View)** | Click `↗ Open Full Workspace` or Right-Click `Open in Split View` | Opens dedicated module route in a **New Tab** or **Side-by-Side Split View** with `?returnTo=` preserved | Full-screen route with clean `← Back` bar restoring prior scroll & filter state | Full 225-screen power always 1 click away without ever stranding the user. |

---

## 2. Data-Aware Conditional UI/UX Matrix (Dynamic, Never Hardcoded)

The UI adapts its fields, badges, panels, and available actions automatically from live record data, tenant policy, network state, and server-verified permissions:

| Domain / Trigger Data | Conditional UI/UX Adaptation Rendered Automatically |
| :--- | :--- |
| **Shop Shift Status = `CLOSED`** | Header pill turns Amber `Shop Closed`; POS/Cash billing actions display locked state (`HTTP 423`) with 1-click **`Open Shift`** drawer — zero confusing failed checkouts. |
| **Payment Method Selected (`F8` / Payment Modal)** | `Cash` → shows Tendered + Instant Change + PKR denomination quick-chips · `Bank / RAAST` → Bank Account + Reference/TID + Slip Photo · `JazzCash / EasyPaisa` → Mobile Wallet # + TID · `Cheque (PDC)` → Bank + Cheque # + Maturity Date + Photo · `Credit / Khata` → Live Balance vs. Limit progress bar (shows red Manager Override button if over limit!). |
| **Product Stock Health** | `Available > Min` → Quiet neutral count · `0 < Available <= Min` → Amber row hairline + `Low (3)` chip + 1-click `[Reorder]` · `Available == 0` → Red `Out` pill + `[Transfer]` / `[Log #CD Demand]` · `Incoming PO > 0` → Blue `On Order (+20 · ETA 2d)` chip (clickable to inspect `#PO` in-place!). |
| **Customer Selected at POS** | Automatically pops a compact non-blocking banner if the customer has **Arrived `#CD` Demands** (*"2 demanded parts arrived — [Add to Cart]"*), **Overdue Balance**, or **Last-Sold-Price** history on scanned items. |
| **Role & Sensitive Field Masking (`D-93`)** | Server omits `cost_amount`, `profit_margin`, `wac_unit_cost_amount`, `bank_iban` for Cashiers/Storekeepers/Salesmen; UI renders clean column layout without blank gaps and shows explainable lock tooltips on restricted buttons. |
| **Network = `OFFLINE` / Stale Cache** | Top status pill shifts cleanly to Amber `Offline · 4 Queued`; offline invoices stamp `#TMP-` provisional badge; server-only actions (e.g., FBR Live Submit, Cloud RAG) show honest *"Queued / Needs Connection"* indicator while POS, WMS Scan & Field Capture stay 100% green. |
| **OCR Confidence Score (`AM-51`)** | Inside `<AutoFillOcrPopup />`, every extracted field renders conditional border & pill: **Green (`>=90%`)**, **Amber (`70–89%` — quick review)**, **Red (`<70%` — auto-focused & highlights exact bounding box on original bill photo)**. |
| **Item Type & Tracking Flags** | Selecting `track_lots = true` (batteries/lubricants) conditionally reveals Batch/Expiry FEFO picker; `track_serials = true` reveals Serial/IMEI scan strip; `item_type = 'service'` hides warehouse bin/stock fields cleanly. |

---

## 3. Activity-Aware Subtle Motion System (`motion/react` `LazyMotion`)

* **Engine:** `motion/react` wrapped in `<LazyMotion features={domAnimation}>` + CSS GPU-only animations (`transform`, `opacity`, `border-color`) — zero layout thrashing, zero paid animation libraries.
* **Google / Gemini-Style Restraint (Never Distracting):**
  * Subtle animated edge/border shimmer (`.hbc-edge-live`, `.hbc-edge-warn`, `.hbc-edge-ai`) activates **ONLY on high-signal live events** enabled by Owner policy: *New Order/Sale Arrived*, *Stockout Hit*, *Price Anomaly (`WS>RT`)*, *AI/OCR Draft Ready*, *Approval Waiting*, *Syncing*, or *Bulk Selection Active* — **NEVER on static decoration**.
* **100% Owner & User Controllable:**
  * Sliders in **Settings Gear Overlay -> Motion & Feedback**: `Intensity (0%–100%)`, `Speed (50%–200%)`, per-event toggles, and automatic zeroing when OS `prefers-reduced-motion: reduce` is active.

---

## 4. Worked End-to-End "Stay-In-Place" User Journeys (Developer & AI Agent Blueprints)

### Journey A — Desktop Operator: Inventory Stock Check → Chain Inspect → Transfer → Ask AI (Zero Page Leaves!)
1. **Land on `SCR-STOCK` (`/app/inventory/stock`):** Clean KPI strip shows `🔴 2 Out of Stock` — operator clicks the red pill (filters table instantly; URL updates to `?filter=out_of_stock`).
2. **Inline Expand (`▸`):** Expands SKU `FL00007` row right inside `DataAwareTable` -> sees `Counter: 0`, `Main Godown: 42`, `Van-1: 6`.
3. **In-Place QuickView (`QuickViewDrawer`):** Clicks `FL00007` (`<EntityLink>`) -> right drawer opens with tabs (`Overview`, `Locations`, `Movements`, `Suppliers`, `Demands`, `Chats`). Sees 1 waiting Customer Demand `#CD-108`.
4. **Chained Inspection (`← Back`):** Clicks `#CD-108` inside the drawer -> drawer transitions smoothly to `#CD-108` details -> clicks customer's phone (`<ContactQuickBar>`) -> sends pre-filled Urdu WhatsApp message -> clicks `← Back` to return to `FL00007`.
5. **In-Place Action (`CrudModal`):** Right-clicks `FL00007` row -> selects **`Transfer Stock`** -> modal opens with live math preview (`Main 42 → 32`, `Counter 0 → 10`) -> presses `Ctrl+Enter` -> commits, toast offers `Print Gate Pass` or `Undo`.
6. **Result:** Operator completed 5 cross-module tasks in 28 seconds **without ever leaving `/app/inventory/stock`**, losing their filter, or losing scroll position!

### Journey B — Native Mobile PWA Field Salesman: Offline Route Visit → Voice Order → OCR Cheque → Sync
1. **Thumb-Zone Launch (`APP-FIELD`, `390×844`):** Opens from iPhone/Android home screen (`standalone` PWA, Dynamic Island & Home Indicator respected). Bottom Floating Tab Bar shows `Route`, `Van Stock`, `Orders`, `Collect`, `More`.
2. **One-Hand Check-In:** Taps customer shop card -> `SwipeableBottomSheet` (`55%`) shows Khata balance (`tabular-nums`), last order, and thumb-zone `[New Order]` / `[Collect Cash]` buttons.
3. **Voice Capture + Auto-Fill Confirm:** Taps Mic pill (`VoiceBar`) -> speaks Urdu/Punjabi (*"10 Corolla brake pad aur 5 oil filter"*). Rule-first/LAN/Local parser fills `<AutoFillOcrPopup />` with confidence pills -> salesman verifies qty -> taps **`Confirm Order`** (saved to Dexie 4 `#TMP-` offline outbox!).
4. **Cheque Photo & Background Sync:** Taps `Collect` -> selects `PDC Cheque` (data-aware fields appear cleanly) -> snaps cheque photo -> switches to next shop while photo upload & sync badge wait safely in the Background Process Tray until 4G returns.
