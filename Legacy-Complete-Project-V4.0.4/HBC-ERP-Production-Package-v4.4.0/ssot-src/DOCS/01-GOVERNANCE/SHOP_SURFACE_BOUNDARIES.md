# Shop Surface Boundaries (`SURF-CUSTOMER` / `/m/shop`)

Document ID: GOV-005
Version: 3.6.0
Status: Approved & Normative Security Contract
Owner: Product Governance & Security Architecture
Created: 2026-11-12
Last Updated: 2026-11-15
Last Modified By: Enterprise Architecture & Governance Engine
Category: 01-GOVERNANCE / Security Boundaries
Source of Truth: `01-Master-PRD` (§7.20) & Master Directive (12 Nov 2026)
Related Documents: `DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`, `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`

---

## 1. Strict Surface Separation Principle

`SURF-CUSTOMER` (`/m/shop`, with automatic `replaceState` redirect from legacy `#/m/shop` or `/shop` per `ADR-003` v5.0) is an **external buyer portal**, NOT an internal ERP surface. Although it consumes the **single shared ERP domain core** (catalogue, live branch stock availability, customer-tier pricing engine, orders, invoices, payments, delivery tracking, and messaging), its presentation, permissions, identity boundary, navigation chrome, and data projection are strictly isolated from staff surfaces (`SURF-MAIN`, `SURF-MOBILE`, `SURF-POS`, `SURF-FIELD-SALES`, `SURF-FIELD-ORDER`, `SURF-WH`, `SURF-DRIVER`, `SURF-MSG`).

### Non-Negotiable Boundary Rules (`SSB-01` – `SSB-10`)

| Rule ID | Boundary Requirement | Enforcement Mechanism |
| --- | --- | --- |
| **SSB-01** | **Identity Gate Before Catalogue** | Unauthenticated visitors on `/m/shop` MUST see the dedicated **Customer Sign-In / Registration Gate** (phone + OTP or account code + invitation) BEFORE browsing personalised prices, orders, lists, or statements. A public preview teaser never exposes wholesale rates or customer balances. |
| **SSB-02** | **Strict `customerId` Scoping** | Every query, cart item, basket, order, invoice, ageing bucket, list, and message thread inside `/m/shop` MUST filter strictly by `session.customerId`. Cross-customer reads or writes are blocked at both `src/core/rbac.ts` (`buildCustomerPortalSnapshot`) and `server.ts` API guards. |
| **SSB-03** | **Zero Internal Business Exposure** | Purchase costs (`costPrice`), landed costs, gross margins (`marginPct`), supplier bank/payout details, supplier bills, internal bin/rack locations (`binCode`), other customers' prices, credit override notes, staff audit logs, and internal branch P&L are **never** returned to or rendered in `/m/shop`. |
| **SSB-04** | **No Staff App Switcher Inside Shop** | Inside `/m/shop`, the customer navigation consists exclusively of buyer tabs (`Overview`, `Reorder`, `Items`, `Bag`, `Orders`, `Ledger`). The internal **App Switcher** (`POS`, `Main ERP`, `Warehouse`, `Field`, `Driver`) MUST NEVER render inside `/m/shop` for a customer session. |
| **SSB-05** | **Staff Preview Link Labelling** | Inside internal staff surfaces' App Switcher, the customer portal appears ONLY in a separated external section clearly labelled **"Open the customer's view"** (with a distinct external-customer badge and explicit preview-customer selector). Exiting back to staff workspace is only shown when a `staffPreviewSession` exists. |
| **SSB-06** | **AI Draft Governance ("Nothing is ordered until you submit")** | The Home screen **AI Suggested Order** (generated from purchase rhythm, stock alerts, and vehicle fitment) opens as an editable **Draft**. It MUST carry the explicit banner **"Nothing is ordered until you submit"** and MUST require an explicit human **Review & Submit Order** confirmation sheet before creating any `SalesOrder` or `CustomerDemand`. |
| **SSB-07** | **Honest Three-State Availability** | Every product and order line on `/m/shop` states stock honestly in plain words: **In Stock**, **On Order for You** (with expected ETA), or **Not Available — Ask Us to Arrange (Demand)** (with typical sourcing lead time, e.g. 3 days). Never accept a false promise for zero-stock items without creating a tracked Customer Demand. |
| **SSB-08** | **Multi-Unit Coexistence in Basket** | `pc` (single piece) and `box` (carton/pack with factor, e.g. `1 box = 10 pc`) or `set` MUST coexist cleanly as distinct selectable units in the product chooser, bulk selector, and Shop Basket without silently collapsing distinct UoMs or miscalculating unit vs pack totals. |
| **SSB-09** | **Language & RTL Integrity** | Full support for English (`en`), Urdu Nastaliq RTL (`ur`), English + Urdu (`en_ur`), and English + Roman Urdu (`en_ur_latn`). Part numbers, OEM codes, phone numbers, invoice IDs, and PKR amounts remain wrapped in `<bdi dir="ltr">` so RTL layout never reverses a part number. |
| **SSB-10** | **Customer-Scoped Documents & Ageing** | Shopkeepers can view and print/share their own **Delivery Notes**, **Invoices**, **Return Claims**, and **Ageing Statement** (`Not Due`, `1–30 Days`, `31–60 Days`, `60+ Days`) plus their own Saved Lists and Support Messages, governed by the Owner's `PrintPolicyConfig`. |

---

## 2. Shop Portal Navigation & Screen Map (`/m/shop`)

- `/m/shop` (`Overview` / `Home`) — Collapsible 4-card Executive Summary KPI grid, Collapsible 5-Stage Animated Van Delivery Timeline, Collapsible 4-Bucket Credit Ageing Bar, AI Suggested Order draft card ("Nothing is ordered until you submit"), Buy It Again shelf, and Special Sourcing Request tracker.
- `/m/shop/products` (`Items`) — Grid/List toggle, Vehicle Fitment & Category filter, Camera Barcode/QR Scanner modal, explicit pack conversion badges (`1 SET = 2 PCS`, `1 BOX = 10 PCS`), and typable numeric steppers (`<input type="number" inputMode="numeric">`).
- `/m/shop/basket` (`Bag`) — Coexisting `pc` + `box` + `set` line items, unit switcher, live price breakdown, Van Delivery vs Counter Pickup selector, credit limit vs COD check, and Inline Quick Basket Manager Dock anchored strictly at `bottom-12 md:bottom-2` above the `h-12` mobile bottom navigation menu.
- `/m/shop/orders` (`Orders`) — 5-Stage visual Van Delivery timeline (`Placed → Packed → Van Loaded → In Transit → Delivered`), Self-Service RMA & Warranty Claim Workspace, and Printable/Scannable Delivery Challan & Tax Invoice modals.
- `/m/shop/ledger` (`Ledger`) — Credit limit, used credit, available balance, 4-bucket Ageing breakdown, payment history, and printable Khata & Ageing statements.
- `/m/shop/lists` (`Reorder`) — Saved reorder templates + 1-tap add list to basket.
- `/m/shop/messages` (`Support Desk`) — Full-width mixed-format conversation screen (with floating basket dock hidden) featuring Dispatch/Accounts/Specialist channel strips, Order/Invoice attachment sheet, and instant ERP Bot replies.

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-12 | 1.0.0 | Initial normative contract `/SHOP_SURFACE_BOUNDARIES.md` (`SSB-01`..`SSB-10`). |
| 2026-11-15 | 3.6.0 | Migrated to `DOCS/01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md` with Rule 4 provenance, Rule 5 metadata header, and Sprint 5–9 mobile dock & print policy updates. |
