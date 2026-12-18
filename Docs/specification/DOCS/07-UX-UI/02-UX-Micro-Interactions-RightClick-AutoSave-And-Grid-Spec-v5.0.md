# 02 — Engineering Specification: Right-Click Menus, Settings Overlays, Zero-Data-Loss Auto-Save, Inline Edit & Advanced DataGrid

**Design Goal:** Deliver **enterprise powerhouse depth** inside a **clean, calm, zero-confusion interface** on both Mobile (360px+) and Desktop (1920px+). Every interaction below is a **binding engineering contract** shared across `packages/ux-engine/`, `packages/ui-kit/`, and `packages/data-grid/`.

---

## 1. Universal Opt-In Right-Click Context Menu Engine (`packages/ux-engine/RightClickContextProvider.tsx`)

### 1.1 Where Right-Click Works
Every operational surface registers typed context targets:
1. **DataGrid Rows** (`product`, `customer`, `invoice`, `purchase_order`, `demand`, `grn`, `transfer`, `vendor`, `agent`, `api_key`).
2. **Cards & Kanban Items** (Product Cards, Customer Khata Cards, Demand Board Cards, CRM Deals, Dashboard Widgets).
3. **Workspace Tabs & Sidebar Items** (`Duplicate Tab`, `Split View Right`, `Pin Tab`, `Close Others`, `Copy Deep Link`, `Open in New Window`).
4. **Chat Messages & Agent Studio Canvas Nodes** (`Reply`, `Add Internal Note`, `Create Demand/Task from Message`, `Inspect Node Trace`, `Duplicate Node`).

### 1.2 Opt-In Governance & Escape Hatch
* **Owner Control (`Power Panel -> UX & Interactions`):** Enable/Disable custom right-click menus globally or per role, and configure which quick actions appear.
* **User Opt-In Preference:** Individual users can toggle *"Enable Smart Right-Click Menus"* inside their User Settings Gear Overlay (Auto-Saved).
* **Mandatory Native Fallback:** Holding **`Shift + Right-Click`** ALWAYS bypasses the custom menu and opens the native browser context menu.
* **Mobile & Accessibility Parity:** On touch devices, a **450ms long-press** OR tapping the always-reachable `⋮` button opens the exact same menu as a smooth **Bottom Sheet**; keyboard users press `Shift+F10` or the Context Menu key.
* **Layout & Dismissal:** Registered in global LIFO `useDismissLayer` (`z-[225]`), auto-flips near viewport edges, fully mirrors alignment in Urdu RTL, and shows keyboard shortcut hints + disabled lock reasons where a permission is missing.

---

## 2. Google / ChatGPT-Style Settings Gear Overlay Pattern (`<ScreenSettingsGearModal />`)

To keep screens clean and uncluttered:
* **Rule:** Operational screens show ONLY the primary CTA, instant search, top 3–5 status filter chips, and a clean **Settings Gear (`⚙`)** button. All secondary preferences (column presets, tax/print defaults, notification rules, AI behavior, layout density, right-click toggles, voice mic/speaker selection) live inside the Settings Overlay!
* **Visual Structure:**
  * Desktop: Centered draggable/resizable modal (`max-w-3xl`, `z-[245]`) with a left navigation rail of categories + top instant *"Search settings..."* input + right scrollable option cards.
  * Mobile: Full-height `SwipeableBottomSheet` with clean category pills and large touch switches.
* **Instant Auto-Save Engine:**
  * Every toggle, dropdown, or slider updates optimistically in UI + Dexie 4 and debounces (`350ms`) to `PATCH /v1/me/preferences` or `PUT /v1/settings` — displaying a crisp inline `✓ Saved` pill (with 1-click `Undo` and `Reset Section to Default`).
  * High-impact tenant-wide business rules (e.g., Tax rates, Shop Open Gate, Storefront Mode) show a live **"Draft -> Preview Impact -> Publish"** bar inside the overlay so accidental clicks never break live operations.

---

## 3. Zero-Data-Loss Auto-Save Drafts, Filter Hydration & Background Process Continuity

### 3.1 Real Auto-Save Across All 50+ Forms (`packages/ux-engine/useAutoSaveDraft.ts`)
* Every `CrudModal` and workspace form passes a unique `draftKey` (`t:{businessId}:u:{userId}:form:{formName}:{recordId|'new'}`).
* Every 500ms after user input, form values serialize to Dexie 4 (`user_form_drafts` table) and optionally sync encrypted drafts to `PUT /v1/user-drafts/{draftKey}` when online.
* Closing a drawer, switching tabs, losing Wi-Fi, or accidentally refreshing the browser preserves 100% of entered lines; reopening displays a clean banner: **`Unsaved draft restored (2m ago) · [Continue] [Discard]`**.

### 3.2 URL Query & Per-Tab Scroll Restoration
* TanStack Router syncs `?q=`, `?status=`, `?branch=`, `?warehouse=`, `?tab=`, and `?inspect={kind}:{id}` cleanly into URL search params.
* `WorkspaceScrollCache` records exact `scrollTop` per open tab/route and restores it instantaneously on return — zero lost scroll positions.

### 3.3 Persistent Background Process Tray (`BackgroundTaskProvider`)
* Long-running jobs (**OCR Invoice Scan**, **Bulk CSV Import**, **Large PDF/Excel Export**, **File Uploads**, **Local AI Model Download**, **Offline Outbox Flush**) execute in a global non-blocking store anchored to a slim bottom-right/header pill.
* Users switch screens freely (e.g., start scanning a 40-line supplier bill -> jump to POS to bill a walk-in customer -> click the green *"OCR Ready — Review 40 Lines"* notification in the tray -> Auto-Filled Form Popup opens immediately with zero lost work!).

---

## 4. Inline Editing, Micro-Interactions & Advanced TanStack Table v9 DataGrid

* **Permission-Gated Inline Editing:** Authorized roles can double-click (or click edit pencil) on permitted grid cells (e.g., Retail/Wholesale/Daraz Price, Reorder Point, Order Note, Task Priority) to edit right in place with Enter-to-save, Escape-to-cancel, optimistic update, and 1-click Undo toast.
* **Click-to-Copy Everywhere (`<BdiCode copyable />`):** Works everywhere including inside `<EntityLink>` and buttons (using an explicit trailing copy icon button with `e.stopPropagation()` so it never gets disabled inside buttons).
* **Actionable Contacts (`<ContactQuickBar />`):** Clicking any phone or email opens a clean micro-popover: **Call · WhatsApp (pre-filled bilingual template) · SMS · Email · Copy**.
* **Advanced TanStack Table v9 Features:** Virtual scrolling (50k+ rows @ 60fps), Left/Right Column Pinning, Drag-and-Drop Column Reorder, Column Show/Hide Search (including all marketplace price columns: Wholesale, Retail, VIP, Daraz, OLX, Shopify, WooCommerce, PakWheels), Row Grouping, Sticky Footer Totals, Expandable Master-Detail Sub-Rows, Compact/Standard/Comfortable Density, Named Saved Views, CSV Dry-Run Import, and Export.
* **Global `useDismissLayer` LIFO Z-Index Ladder:**
  `z-[180]` Hover Peek -> `z-[210]` Mobile Side Nav -> `z-[220]` App Switcher / Notification Drawer -> `z-[225]` Command Palette / Right-Click Menu -> `z-[230]` QuickViewDrawer / PrintPreview -> `z-[240]` CrudModal / AutoFill OCR Popup / Scanner -> `z-[245]` Settings Gear Overlay / Product Tour -> `z-[255]` ContextualAiModal / ConsequenceConfirmModal -> `z-[260]` ActionGuardModal / ToastContainer -> `z-[280]` SearchableSelect Mobile -> `z-[290]` Image Lightbox.

---

## 5. Mandatory 23-Point Per-Screen Definition of Done (CI / QA Checklist)
No screen is marked **DONE** until all 23 criteria are verified:
1. Business Goal · 2. User Outcome · 3. End-to-End Workflow · 4. User Journey · 5. Behavioral Story ("Show Don't Tell") · 6. Screen Flow · 7. Modal/Drawer Flow · 8. Side Panel/Split-View Support · 9. Data Relationships · 10. Required Fields + Zod Validation · 11. Required Table Columns · 12. Filters & URL Query Hydration · 13. Bulk Actions · 14. Quick & Right-Click Actions · 15. Alerts/Notifications · 16. Immutable ULID Audit · 17. Export/Analytics · 18. Embedded AI (`✨`) & Voice/OCR Hook · 19. Server RBAC & Field Masking (`D-93`) · 20. Offline/Dexie Behavior & Auto-Draft · 21. Mobile 360px Native Ergonomics · 22. Plain-Language Errors (`L-01..L-40`) · 23. Loading, Empty, Partial, Offline & Success States + Urdu RTL Snapshot Pass.
