# Document Metadata
Document ID: DOC-UX-005
Title: Dedicated Mobile ERP (/m/*) & B2B Trade Storefront (/m/shop) PWA Strategy
Category: UX, UI & Workflow Design
Owner: Mobile & PWA Architecture Lead
Status: Active
Version: 4.0.0
Created Date: 2026-04-10
Last Updated: 2026-12-04
Related Documents: DOC-ARC-007, DOC-ADR-006, DOC-ADR-007, DOC-ADR-008, DOC-GOV-005

---

# Dedicated Mobile ERP (`/m/*`) & B2B Trade Storefront (`/m/shop`) PWA Strategy

## 1. Strategic Mandate: Complete Dedicated Mobile ERP Experience

> **Core Governance Principle**: The mobile platform (`/m/*`) must be treated as a **complete, dedicated Mobile ERP experience**, not merely a mobile storefront (`/m/shop`).

### 1.1 Canonical Mobile Route Architecture (`/m/*`)

| Mobile Route | Surface Classification | Primary Users | Operational Responsibilities |
| :--- | :--- | :--- | :--- |
| **`/m/dashboard`** | Dedicated Mobile ERP | Branch Managers, Supervisors, Field Staff | Live branch KPIs, pending credit approvals, low-stock alerts, active shift status, and quick task launcher. |
| **`/m/shop`** | B2B Trade Customer Storefront | External Automotive Spare-Parts Retailers, Workshops & B2B Buyers | Wholesale catalog browsing, vehicle fitment lookup, customer tier pricing, volume breaks, Quick Basket Manager (`bottom-[60px]`), 1-tap reorder, and support chat (`SSB-01`..`SSB-10`). |
| **`/m/orders`** | Dedicated Mobile ERP | Sales Reps, Order Desk, Supervisors | End-to-end wholesale order queue, order status transitions, credit hold review, and invoice generation. |
| **`/m/customers`** | Dedicated Mobile ERP | Field Sales Reps, Finance Collectors | Customer CRM & Khata directory, credit limit exposure, aging balance breakdown, and visit check-in. |
| **`/m/profile`** | Dedicated Mobile ERP | All Mobile Staff | Active staff role, branch/warehouse assignment, shift clock-in/out, trilingual mode toggle (`EN` / `اردو RTL` / `EN+اردو` / `Roman Urdu`), and surface switcher. |
| **`/m/inventory`** | Dedicated Mobile ERP | Warehouse Staff, Buyers, Sales Reps | Real-time stock availability across Piece/Pack/Carton UOMs, FEFO batch expiry lookup, and bin locations. |
| **`/m/sales`** | Dedicated Mobile ERP | Field Sales Reps, Order Takers (`/m/field-sales`, `/m/order-taker`) | Mobile field sales order creation, van stock invoicing, promotional price lookup, and Khata debt collection (`/m/collections`). |
| **`/m/delivery`** | Dedicated Mobile ERP | Delivery Drivers, Fleet Dispatchers | Route delivery manifest, stop sequence, customer signature / Proof of Delivery (POD), and return-on-delivery logging. |
| **`/m/warehouse`** | Dedicated Mobile ERP | Warehouse Pickers, Receiving Clerks | Unified mobile WMS hub linking GRN Receiving (`/m/receiving`), Wave Picking (`/m/picking`), Cycle Stocktake (`/m/stocktake`), and Inter-Warehouse Transfers (`/m/transfers`). |
| **`/m/settings`** | Dedicated Mobile ERP | Mobile Staff, Branch Admins | Device experience mode preferences (`ADR-008`), **Bottom Tab Bar style preference** (`Expandable Floating` vs `Classic Fixed`, subject to Admin `allowUserOverride` lock), barcode scanner camera/HID configuration, thermal printer pairing, and offline outbox diagnostics. |

---

## 2. Mobile Ergonomics, Configurable Navigation & PWA Safety Standards (`v3.3.5-SOT`)
1. **Admin-Configurable Mobile Bottom Navigation (`D-96`, `RAW-23`)**:
   - Supports two switchable bottom bar modes across `/m/*` (`MobileWorkspaceSurface`), `/m/field-sales` (`FieldSalesSurface`), and `/m/warehouse` (`WarehouseSurface`), powered by `src/core/mobileBottomBar.ts` and `src/components/mobile/ExpandableBottomTabBar.tsx`:
     - **Classic Fixed Bottom Bar (Preserved 100%)**: Full-width edge-to-edge fixed navigation bar (`bottom-0 left-0 right-0 z-40`) with `env(safe-area-inset-bottom)` gesture-bar clearance.
     - **Expandable Floating Bottom Tab Bar (Optional Native Web/PWA/Capacitor Mode)**: Built strictly on existing React 19, Tailwind CSS, `motion` (`LazyMotion` + `domAnimation`), and `lucide-react` (zero React Native / Expo dependencies); provides floating pill ergonomics (`frosted` glass or `solid` finish), smooth pointer-drag tab scrubbing, and an expandable Shift Status & Quick Actions drawer integrated with the LIFO dismissal stack (`src/lib/dismiss.ts`).
   - **Centralized Admin Governance**: Switchable from **Admin Panel → Devices & Offline (`/app/settings/devices`)**, **Admin Panel → Theme Studio Sub-Tab 6 (`/app/settings/themes`)**, **Owner Power Panel (`/app/settings/power-panel`)**, and **`/m/settings`** (when Admin enables `allowUserOverride`).
2. **Quick Basket Manager Dock (`bottom-[60px]`)**:
   - In `/m/shop`, the collapsible Quick Basket Manager bar is anchored cleanly above the bottom navigation dock with zero overlap and auto-hides on Support Chat.
3. **Slim Mobile Chrome & Touch Ergonomics**:
   - Mobile sticky header + bottom chrome stays compact (`<= 15%` viewport footprint, verified `12.7%` at `390×844`, `0px` horizontal overflow).
   - Minimum `44x44px` touch targets on all steppers, UOM selectors, and action buttons; persistent camera/HID barcode trigger (`CameraBarcodeScannerModal`).
4. **Active-Cart PWA Safe-Update Guard (`vite-plugin-pwa 2.0`, `src/lib/pwaUpdateGuard.ts`)**:
   - Configured with `registerType: 'prompt'` so Service Worker updates never interrupt or wipe active POS carts or unsaved mobile forms; reload prompts defer safely until transactions settle.
5. **Standalone Offline `file://` Demo ZIP Deliverable (`PRD-DEMO-009`)**:
   - `npm run build:demo` builds both `/prototypes/v3.3.5-hbc-erp-demo/index.html` and downloadable ZIP `/prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip` (`./assets/parts/` `file://`-safe paths) served via `/api/demo/download`.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-10` | Mobile & PWA Architecture Lead | Initial mobile PWA dock and card ergonomics specifications. |
| `2.0.0` | `2026-04-12` | Mobile & PWA Architecture Lead | Consolidated into `DOCS/07-UX-UI/MOBILE_PWA_STRATEGY.md`. |
| `3.0.0` | `2026-04-12` | Mobile & PWA Architecture Lead | Expanded Mobile ERP route architecture to explicitly cover `/m/dashboard`, `/m/shop`, `/m/orders`, `/m/customers`, `/m/profile`, `/m/inventory`, `/m/sales`, `/m/delivery`, `/m/warehouse`, and `/m/settings`. |
| `4.0.0` | `2026-12-04` | Principal Full-Stack Architect | Removed stale Grocery/`EN`/`AR` drift; documented Configurable Expandable Floating vs Classic Fixed Bottom Tab Bar (`D-96`, `RAW-23`), slim mobile chrome (`<= 15%`), `registerType: 'prompt'` PWA Safe-Update Guard, and Standalone Offline Static Demo ZIP (`PRD-DEMO-009`). |
