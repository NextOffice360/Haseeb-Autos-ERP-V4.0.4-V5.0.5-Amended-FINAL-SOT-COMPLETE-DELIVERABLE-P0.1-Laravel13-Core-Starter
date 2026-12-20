# 03 — Native Mobile PWA Architecture & Polished Desktop Adaptive Workspace Spec (`v5.0.4`)

> **Core Mandate:** Mobile PWA MUST feel indistinguishable from a flagship native iOS/Android app — **NEVER a shrunk desktop website**. Desktop PWA MUST feel like a calm, brandable, ultra-fast VS Code / Linear / Google Workspace enterprise cockpit — **with zero feature loss on either device**.

---

## 1. Adaptive Window Size Classes (Google Material Design 3 + Apple HIG Matrix)

Instead of arbitrary CSS hacks, every surface adapts cleanly across **5 official Material Design 3 Window Size Classes**:

| Window Class | Width Range | Primary Navigation Chrome | Workspace Pane Layout | Overlay Presentation | Data Table Presentation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Compact`** *(Phones Portrait)* | **`360px – 599px`** | **Thumb-Zone Bottom Tab Bar** (`4–5` primary items, Expandable Floating or Classic per `D-96`) + Top Slim App Bar (`<=56px`) + Off-Canvas Drawer (`☰`) | Single focused pane (`100dvh`, `0px` horizontal overflow) | **3-Detent Spring `SwipeableBottomSheet`** (`35% / 55% / 92%`) + Full-Height Form Sheets | **Mobile Record Cards** (`14px+` key-value rows, `▸` inline expand, swipe quick actions) |
| **`Medium`** *(Tablets Portrait / Foldables)* | **`600px – 839px`** | **Collapsible Icon Navigation Rail** (`72px`) + Adaptive Bottom/Side Action Bar | Single pane or `60/40` Floating Detail Sheet | Wider Bottom Sheet (`max-w-xl`) or Floating Side Drawer (`420px`) | Compact Priority Columns (`4–5` cols + `▸` expand row) |
| **`Expanded`** *(Tablets Landscape / Small Laptops)* | **`840px – 1199px`** | **Expanded/Collapsible Left Rail** (`216–240px`) + Slim Breadcrumb/Tab Header | **Co-Planar 2-Pane** (List + Resizable Right `QuickViewDrawer`) | Right Slide-Over Drawer (`440–520px`) or Centered Modal | Full TanStack Table v9 with horizontal virtual scroll & pinned ID col |
| **`Large`** *(Standard Desktop)* | **`1200px – 1599px`** | **Left Rail (`3 states`) + Chrome Multi-Tab Strip** (`up to 20 tabs`) + Top Command Bar | **Multi-Pane + Split View (`25%–75%`) + Toggleable Right & Bottom Docks** | Resizable Drawers, Draggable Modals, Settings Gear Overlay, Right-Click Menus | Full TanStack Table v9 (Pinned Start/End, Inline Edit, Grouping, Sticky Footer) |
| **`Extra-Large`** *(1920px+ / 4K Command)* | **`>= 1600px`** | Full Multi-Tab + Pinned Workspaces + Live Branch/Sync Strip | **3-Pane Co-Planar Command Layout** (List + Live Inspector + Contextual AI/Chat Dock simultaneously!) | Multi-window coordinated drawers without occluding main canvas | Full enterprise matrix with zero cramping & spacious typography |

---

## 2. True Native Mobile PWA UI/UX Engineering Rules (`Compact <600px`)

### 2.1 iOS & Android Safe Areas, Viewport & Virtual Keyboard Physics
* **Safe-Area Insets (Apple HIG + Android Edge-to-Edge):**
  * Top App Bar adds `padding-top: env(safe-area-inset-top)` (clears Dynamic Island, Notch & Android status bar).
  * Bottom Tab Bar & Sticky Sheet Footers add `padding-bottom: max(12px, env(safe-area-inset-bottom))` (clears iOS Home Indicator & Android gesture bar).
  * `viewport-fit=cover` in `index.html` with `<meta name="theme-color">` dynamically updated on Skin / Dark-Mode change!
* **Dynamic Viewport Height (`100dvh` & `visualViewport`):** Fullscreen mobile sheets and POS/Chat composers use `100dvh` + `visualViewport` height tracking so opening the iOS/Android soft keyboard NEVER hides the `Save` / `Send` / `Complete Sale` button.
* **Zero iOS Auto-Zoom:** Every `<input>`, `<textarea>`, and combobox search field enforces `font-size >= 16px` below `768px`.

### 2.2 Native Gesture Ergonomics & OS Gesture Conflict Avoidance
| Gesture | Mobile PWA Behavior | Mandatory OS Conflict Guard |
| :--- | :--- | :--- |
| **Vertical Sheet Drag** | Smooth velocity-aware swipe between `peek (35%)` -> `half (55%)` -> `full (92%)` -> `dismiss` with haptic tick at detent snap. | Drag handle + header grabber only; inner content scrolls normally until `scrollTop === 0` (`overscroll-behavior: contain`). |
| **Horizontal Row Swipe** | Reveals `1–2` primary quick actions (e.g., Right Swipe: *Quick Inspect / Call*; Left Swipe: *Transfer / Archive*) — mirrored automatically in Urdu RTL! | **24px Edge Dead-Zone:** Horizontal row swipes NEVER start within `24px` of the left/right screen edges so they **NEVER conflict with iOS Safari edge-swipe Back or Android Predictive Back**! |
| **Long Press (`450ms`)** | Opens the exact same **Contextual Action Menu** as Desktop Right-Click inside a crisp bottom sheet + subtle haptic pulse. | Suppressed during scroll (`>8px` pointer move cancels timer); always backed by an explicit visible `⋮` icon (`44–48px` target). |
| **Pull-to-Refresh** | Native top-pull refresh indicator on list/dashboard views triggering TanStack Query refetch + Outbox sync check. | Disabled cleanly inside modals, drawers, and active POS billing so cashiers never lose a cart by pulling down. |
| **Bottom Tab Bar Scrub (`D-96`)** | Owner/User switches between **Expandable Floating Tab Bar** (pill-style translucent frosted bar with active expand label & Shift Status drawer) and **Classic Fixed Bottom Tab Bar**. | Maximum `4–5` top-level items (M3 & Apple HIG rule); overflow cleanly inside `More` sheet; `min-height: 56px` + safe area. |

### 2.3 Honest iOS vs. Android PWA Capabilities & Safe-Update Lifecycle
* **Installability (`G-10`):**
  * **Android / Desktop Chromium:** Captures `beforeinstallprompt` and presents a subtle contextual *"Install App"* banner inside the header/settings (never nagging during active billing).
  * **iOS Safari (`standalone` check):** Detects `navigator.standalone === false` and displays a clean visual 2-step guide (*Tap Share → Add to Home Screen*) rather than assuming an unsupported browser install prompt.
* **Active-Cart Safe-Update Guard (`G-11` / `vite-plugin-pwa` `registerType: 'prompt'`):**
  * Service worker NEVER calls `skipWaiting()` silently while the user has an active POS cart, unsaved Dexie form draft, or mid-flight sync batch.
  * Shows a non-blocking banner: **`New update ready · [Update Now] [Later]`** — preserving 100% of IndexedDB queues & drafts across reloads.
* **Native Wrapper Parity (Capacitor 8 Android/iOS & Tauri 2 Desktop):** Same React build unlocks native Bluetooth thermal printing, hardware barcode scanners, native Keychain/Biometrics, WhisperKit CoreML / Android offline Urdu ASR, and Hardware AEC seamlessly via capability detection.

---

## 3. Polished Desktop PWA & Enterprise Command Workspace (`Large >=1200px`)

1. **Calm, Uncluttered Visual Hierarchy:**
   * Slim `48px` Top Command Bar: Branch/Warehouse Switcher, **Shop Open/Closed Pill**, `+` Global Quick-Create, `Ctrl+K` Command Palette, Sync Status Pill, Background Task Tray Pill, Notifications Bell, **Settings Gear (`⚙`)**, `✨ Ask AI`, Voice Mic, and 9-Dot App Switcher.
   * Clean `36px` Chrome-style Multi-Tab Strip (drag-reorder, pin/unpin, right-click `Split View Right` / `Duplicate` / `Close Others`, archived tab recovery, up to 20 tabs).
2. **Multi-Window Stay-In-Place Ergonomics:**
   * **3-State Left Navigation Rail** (`Expanded 240px` / `Icon Rail 64px` / `Hidden` with hover edge reveal; drag-resizable `200–360px`; grouped bold pillar headings; active parent highlight always visible).
   * **Side-by-Side Split View (`25%–75%`):** Compare Demand Board beside Purchase Orders, Customer Khata beside Sales Invoice, or Supplier Bill OCR beside GRN on one screen with swap & `50:50` reset.
   * **Movable Right/Left Contextual Dock (`280–520px`):** Live Context Inspector, AI Copilot, Signals/Alerts, and Record Collaboration Chat — toggleable between trailing/leading side.
   * **Collapsible Bottom Operational Dock (`140–420px`):** Live Offline Outbox Queue, Background Jobs, FBR Fiscal Queue, and ULID Audit Stream.
3. **Advanced Sticky Panel Scrolling Physics:**
   * Multi-pane workspaces (POS Billing + Cart Totals, Demand Board + Sourcing Panel, Customer 360 + Ledger, Agent Studio Canvas + Node Inspector) use independent scroll containers (`overflow-y: auto; overscroll-behavior: contain`) with sticky headers/totals anchored cleanly — shorter companion panes remain pinned until reaching their natural attachment point and scroll together smoothly with zero double-scrollbar jank.
