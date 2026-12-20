# 02 — Complete Master Feature Catalog (Plain-English 1-Line / 2-Line Register — v5.0-FINAL-SOT)

**Coverage:** Every single capability across all **22 Super-Domains (covering all 42 legacy `FR-*` families + 10 new v5.0 Powerhouse families)** written in crystal-clear, jargon-free 1-to-2-line descriptions so the Business Owner, Developers, QA Engineers, and AI Coding Agents have 100% feature clarity with zero omissions.

**Total Itemized Capabilities Below:** 356 distinct features (spanning 100% of legacy 362 `FR-*` registry + all v4.5–v5.0 extensions).

---

## 01. SHELL — Global Workspace, Navigation & Multi-Window Shell (26 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-SHELL-01`** | App Switcher (9-Dot Menu): Switch smoothly across all 12 role-permitted apps/portals without losing active work; unavailable apps explain why. |
| **`FR-SHELL-02`** | Global Context Header: Persistent Branch, Warehouse, Fiscal Year, Active Shift, Sync Status, Notifications, and User Profile selectors always visible. |
| **`FR-SHELL-03`** | Responsive Adaptive Navigation: Automatically adapts from mobile bottom tab bars (360px) to tablet rails and desktop collapsible/multi-tab workspaces (1920px). |
| **`FR-SHELL-04`** | Owner-Configurable Navigation Menu: Owners reorder, rename, group, hide, or pin sidebar/menu items per role directly from GUI without code changes. |
| **`FR-SHELL-05`** | Resizable Split-View & Docked Panels: Drag-resize sidebars, split two full screens side-by-side, and dock right/left relationship inspectors. |
| **`FR-SHELL-06`** | Global Instant Search (Omnibox): Single search across products, barcodes, OEM codes, customers, suppliers, invoices, orders, POs, demands, and documents grouped by type. |
| **`FR-SHELL-07`** | Command Palette (Ctrl+K / Cmd+K) & Shortcuts: Keyboard-first launcher for all 225+ screens, quick-create actions, theme/language toggles, and recent commands. |
| **`FR-SHELL-08`** | Data-Dependent Dynamic Forms: Forms adapt visible sections, required validations, and custom fields dynamically based on tenant preset, entity type, and role. |
| **`FR-SHELL-09`** | Permission-Filtered UI Visibility: Every button, column, tab, and widget automatically hides or shows an explainable lock reason according to server-verified permissions. |
| **`FR-SHELL-10`** | Record-Centred Navigation (<EntityLink>): Clicking any ID, customer, product, or document opens QuickViewDrawer in-place; secondary icon jumps to full workspace. |
| **`FR-SHELL-11`** | Status-Aware Contextual Actions: Action bars display only valid next lifecycle transitions (e.g., Approve, Post GRN, Dispatch, Void) for the record's current state. |
| **`FR-SHELL-12`** | 4-Level Progressive Disclosure: Keeps operational screens clean (<=200px chrome) while drilling smoothly into QuickView, Tabs, Expandable Rows, and Full Workspaces. |
| **`FR-SHELL-13`** | Zero-Data-Loss Save & Screen Switch: Switching tabs or routes never wipes form edits, active search filters, table selections, or scroll position. |
| **`FR-SHELL-14`** | Enterprise DataGrid Standard: Uniform TanStack Table v9 tables everywhere with virtual scrolling, column pinning, saved views, density, grouping, and exports. |
| **`FR-SHELL-15`** | Enterprise Form Standard: Schema-validated forms (Zod 4) with click-to-select editing, inline field errors, bilingual labels, and real IndexedDB auto-draft recovery. |
| **`FR-SHELL-16`** | Global Modal & Consequence Confirmation Standard: Single LIFO Escape/backdrop dismiss stack (useDismissLayer) plus ConsequenceConfirmModal showing before/after diffs. |
| **`FR-SHELL-17`** | Honest Feedback & Instant Undo/Rollback: Actionable toast messages in plain language with Undo support and ActionHistoryDrawer rollback for reversible edits. |
| **`FR-SHELL-18`** | Opt-In Contextual Help & Guided Mode: Plain-language ? tooltips, shortcut cheat sheets, and toggleable Guided Story banners without cluttering screens. |
| **`FR-SHELL-19`** | Shareable Deep Links with Query Hydration: Every screen, filter (?q=, ?status=, ?tab=), and QuickView drawer syncs cleanly to the URL for bookmarking and team sharing. |
| **`FR-SHELL-20`** | Global Date, Time, Currency & Number Preferences: Configurable PKR/multi-currency symbols, digit grouping, timezone, and fiscal calendar per tenant and user. |
| **`FR-SHELL-21`** | One-Click Traceability & Copyable IDs (<BdiCode>): Hover/click copy with visual checkmark for every SKU, invoice #, barcode, phone, API key, and ULID reference. |
| **`FR-SHELL-22`** | WCAG 2.2 AA Accessibility Baseline: Full keyboard navigation, >=4.5:1 contrast across all skins, screen-reader landmarks, and >=44px mobile touch targets. |
| **`FR-SHELL-23`** | Universal Opt-In Right-Click Context Menus: Right-click (or mobile long-press / hover 3-dot) on any row, card, block, tab, or canvas opens contextual actions. |
| **`FR-SHELL-24`** | Google/ChatGPT-Style Settings Gear Overlays: Secondary screen/module settings live cleanly inside a Gear Icon popup/modal with instant Auto-Save instead of cluttering screens. |
| **`FR-SHELL-25`** | Background Process Continuity Tray: File uploads, OCR invoice scans, bulk CSV imports, reports, and sync queues continue running seamlessly while navigating elsewhere. |
| **`FR-SHELL-26`** | 4 Orthogonal Shells + Additive Unified Theme: Switch seamlessly between -HBC-Core-OS, Classic-Desk, Touch-Flow, Focus-Zen, and -HBC-Unified-Enterprise via GUI. |

## 02. DASH — Executive Dashboards & Operational Analytics (12 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-DASH-01`** | Owner Home Command Dashboard: Live sales, cash/bank liquidity, gross margin (permission-gated), stock valuation, overdue Khata, pending approvals, and branch health. |
| **`FR-DASH-02`** | Role-Specific Tailored Dashboards: Distinct noise-free landing views for Branch Manager, Accountant, Cashier, Storekeeper, Field Salesman, and Support Agent. |
| **`FR-DASH-03`** | Global Timeframe & Branch/Warehouse Filters: Switch Today, 7 Days, 30 Days, Custom Range, or Fiscal Year and slice instantly across one or all branches. |
| **`FR-DASH-04`** | Financial KPI Strip: Real-time revenue, collections, receivables aging, payables due, daily expenses, and net cashflow cards with drill-down clicks. |
| **`FR-DASH-05`** | Customer & Khata KPI Cards: Top debtors, credit-limit breaches, overdue accounts, new B2B registrations, and repeat purchase rate. |
| **`FR-DASH-06`** | CRM, Demands & Sales Pipeline KPIs: Open customer demands, conversion rate, active quotes, marketplace order queue, and pending deliveries. |
| **`FR-DASH-07`** | Operational Activity & Alert Cards: Unread approvals, low-stock alerts, expiring batches, bounced cheques, and sync conflict warnings. |
| **`FR-DASH-08`** | Interactive Dual-Mode Charts: Stacked revenue/margin/channel charts with 1-click toggle between Visual Chart and Accessible Data Table (Absolute or % scale). |
| **`FR-DASH-09`** | Live Rankings Tables: Instant Branch, Staff, Customer, Supplier, and Top/Dead Product leaderboards with inline QuickView inspection. |
| **`FR-DASH-10`** | Customizable Drag/Toggle Widget Grid: Users show, hide, reorder, and auto-save dashboard widgets via Settings Gear popup without code. |
| **`FR-DASH-11`** | Analytics Directory & Drill-Down Explorer: Centralized KPI explorer linking every summary metric down to individual invoices, stock movements, and journals. |
| **`FR-DASH-12`** | Saved Views & Scheduled Dashboard Digests: Save custom filter presets and schedule automated daily/weekly PDF or Excel summaries via email/chat. |

## 03. POS — Offline-First Counter Point-of-Sale (20 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-POS-01`** | High-Speed Counter POS Workspace: Keyboard- and touch-optimized billing terminal designed for sub-20-second 5-line checkouts even on low-spec hardware. |
| **`FR-POS-02`** | Instant Barcode Scan, Multiplier & Ambiguous Match: Scan EAN/CODE128/QR or type 3*CODE for qty=3; shared barcodes pop a fast picker modal. |
| **`FR-POS-03`** | Live Qty, UoM Pack & Price Editing: Switch Piece/Set/Box/Carton inline with automatic pack conversion, customer last-sold-price hint, and margin floor protection. |
| **`FR-POS-04`** | Context-Aware Customer Selector: Pick Walk-In or Khata customer showing live balance, credit limit bar, overdue warning, price tier, and vehicle history. |
| **`FR-POS-05`** | Auto-Pop Outstanding Customer Demands at Checkout: Automatically alerts cashier when the selected customer has arrived/open #CD demands ready for billing. |
| **`FR-POS-06`** | Line & Bill Discounts with Approval Guard: Apply PKR or % discounts within role cap; excess discounts trigger inline Manager PIN / approval workflow. |
| **`FR-POS-07`** | Split-Tender Payment Screen (F8): Combine Cash, Bank Transfer/RAAST, Card, Wallet (JazzCash/EasyPaisa), Credit/Khata, Loyalty Points, and Gift Cards on one bill. |
| **`FR-POS-08`** | Atomic Offline-Safe Checkout Commit: Commits stock deduction, customer ledger, cash drawer, and provisional/final invoice inside one idempotent transaction. |
| **`FR-POS-09`** | Instant Thermal/A4 Receipt, Reprint Counter & Share: Auto-print 80mm/58mm thermal or A4 bilingual receipts with FBR QR; reprints always stamp 'COPY #N'; share via WhatsApp/PDF. |
| **`FR-POS-10`** | Multi-Cart & Hold/Park Bills (F6/F7, Alt+1..8): Run up to 8 concurrent active carts or park unlimited named bills without losing items while serving the next customer. |
| **`FR-POS-11`** | Counter Returns & Exchanges: Scan original invoice or item to process full/partial return, exchange, restock vs damaged quarantine, and instant refund/credit note. |
| **`FR-POS-12`** | Live Multi-Branch Availability & Demand Capture: See stock across all godowns/branches right inside POS; log a #CD demand in 2 clicks if out of stock. |
| **`FR-POS-13`** | Embedded Vehicle Part Finder in POS: Filter spare parts by Make, Model, Year, Engine, and Interchangeable Alternate OEM codes without leaving the cart. |
| **`FR-POS-14`** | Strict 7-Day Offline POS Operation: Continues full billing, barcode lookup, Khata checks, and thermal printing with zero internet using Dexie 4 + TMP- numbering. |
| **`FR-POS-15`** | Mandatory Shop & Cash Shift Open/Close Gate (HTTP 423): Blocks counter billing unless shift is open; enforces PKR denomination blind count and variance audit on close. |
| **`FR-POS-16`** | Quick-Create Customer, Product & Demand In-Place: Add walk-in customer, quick unlisted part, or sourcing demand via slide-over modal without abandoning the cart. |
| **`FR-POS-17`** | Multi-Till, Multi-Branch & Customer Pole Display: Supports multiple cash registers per branch, per-till print profiles, cash drawer kick, and secondary customer screen. |
| **`FR-POS-18`** | Deleted Cart-Line & Cash Skimming Audit (Candela Parity): Logs every removed cart line after scan and every mid-shift cash drop/skimming handover to prevent counter theft. |
| **`FR-POS-19`** | Mechanic/Referral QR Scan at Counter: Scan mechanic membership card at checkout to attribute referral commission automatically (with auto-clawback on return). |
| **`FR-POS-20`** | Fully Remappable POS Keymap & Quick-Key Grid (F10): Default F2–F10 shortcuts and touch quick-item tiles configurable per terminal and cashier role. |

## 04. SAL — Sales, Quotations, Invoices, Returns & Warranties (10 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-SAL-01`** | Sales Invoice Register: Filterable, virtual-scrolled list of all POS, B2B, Field Van, and Online invoices with payment, delivery, and FBR fiscal badges. |
| **`FR-SAL-02`** | Invoice 360 Detail & Document Lineage: Full line breakdown, tax/rounding details, linked Customer, Order, Delivery Note, Payments, Returns, and Journal Entry. |
| **`FR-SAL-03`** | Audited Void, Amendment & Fiscal Credit Notes: Strict permission-gated voiding and partial return credit notes using Hamilton largest-remainder rounding (AM-42). |
| **`FR-SAL-04`** | Return Authorization (RMA) & Inspection: Structured customer return intake routing items to Restockable Good Stock, Vendor Claim, or Scrap/Damaged Quarantine. |
| **`FR-SAL-05`** | Serial & Warranty Claim Tracking: Track serial/IMEI/battery warranty cards, expiry dates, replacement issuance, and supplier warranty claim recovery. |
| **`FR-SAL-06`** | Credit / Khata Account Sales: Enforces configurable credit limit, credit days, overdue lock, and Manager override with mandatory audit reason. |
| **`FR-SAL-07`** | Bilingual Sales Document Sharing: Print, download PDF, or share Invoices, Quotations, and Delivery Challans in English, Urdu, or Bilingual format. |
| **`FR-SAL-08`** | Sales Day Book & Shift Summary Reports: Daily cashier, branch, channel, category, and net-profit (permission-masked) sales registers. |
| **`FR-SAL-09`** | Salesperson & Referral Commission Attribution: Attributes every sale line to internal salesman and/or external referral mechanic with clawback protection. |
| **`FR-SAL-10`** | Quotations / Estimates to Order/Invoice Conversion: Draft, send, revise, track expiry, and convert customer quotes directly into #SO or #INV in 1 click. |

## 05. CAT — Catalogue, Products, Pricing, Fitment & Barcodes (15 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-CAT-01`** | Master Product Catalogue Grid: High-speed list of all products with configurable show/hide columns (including Wholesale, Retail, VIP, Daraz, OLX, Shopify, WooCommerce, PakWheels prices). |
| **`FR-CAT-02`** | Tabbed Product 360 Editor: Clean tabbed form (Basic, Pricing, Barcodes & UoM, Vehicle Fitment, Substitutes, Marketplace Prices, Media, Custom Fields) with real auto-save. |
| **`FR-CAT-03`** | Physical Products, Services, Kits & Bundles: Supports spare parts, workshop labor services, combo kits, and non-inventory fees under one unified catalogue. |
| **`FR-CAT-04`** | 8-Level Configurable Pricing Engine & Price History: Resolves Customer Contract -> Dealer Tier -> Bulk Qty Slab -> Promo -> Channel -> Base Retail with full audit history. |
| **`FR-CAT-05`** | Bulk Price, Cost & Margin Floor Update Studio: Adjust prices by % or fixed PKR across category/brand/supplier with dry-run preview and margin-floor alerts. |
| **`FR-CAT-06`** | Master Taxonomy Management: Owner-managed Categories, Sub-Categories, Brands, Units of Measure (with pack conversion factors), Tax Codes, and Price Levels. |
| **`FR-CAT-07`** | Multi-Barcode & Auto-Code Generator: Unlimited manufacturer + internal CODE128/EAN-13/QR barcodes per product and per UoM pack size. |
| **`FR-CAT-08`** | Vehicle Fitment & Part Finder Matrix: Map parts to Vehicle Make, Model, Year Range, Engine/Chassis code, and Side/Position (Front/Rear/Left/Right). |
| **`FR-CAT-09`** | OEM Cross-References & Interchangeable Substitutes: Link Genuine OEM numbers to aftermarket/local substitutes so cashiers and customers see instant alternatives. |
| **`FR-CAT-10`** | Real POS CSV Guided Import & Duplicate Merger: Imports legacy POS exports preserving all columns; routes 133 WS>RT anomalies to Owner Decision Queue (never silent swap). |
| **`FR-CAT-11`** | Catalogue Quality & Completeness Checker: Flags missing photos, missing barcodes, zero-price items, missing fitment, and negative margins. |
| **`FR-CAT-12`** | Slow-Moving, Fast-Moving & Dead Stock Analytics: ABC/XYZ classification highlighting capital tied up in non-moving parts for clearance promos. |
| **`FR-CAT-13`** | Policy-Driven Hybrid Wholesale & Bulk Pricing (Modes A–D): Owner configures Public Hybrid, Login-to-View, Verified B2B Gate, or Per-SKU visibility with server-side stripping. |
| **`FR-CAT-14`** | Customer Last-Sold-Price Memory: Shows exact previous rate charged to that specific customer during POS billing and quotation entry. |
| **`FR-CAT-15`** | Item Serialization Templates & Manual Serials: Configurable serial/chassis/warranty numbering templates plus manual scanner capture on receive and sale. |

## 06. INV — Unified Inventory, Multi-Warehouse & Stock Control (13 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-INV-01`** | Multi-Location Stock Overview & Health Pills: Real-time On-Hand, Reserved, Sellable Available, and Incoming PO quantities with Healthy/Low/Critical/Out/Overstock pills. |
| **`FR-INV-02`** | Product Stock 360 & Location Breakdown: Inspect stock across all 5 logical location types (MAIN_WAREHOUSE, RETAIL_COUNTER, VAN_ROUTE_STOCK, PACKING_DISPATCH, QUARANTINE_DAMAGED). |
| **`FR-INV-03`** | Immutable Stock Movement Ledger: Append-only audit trail of every unit in/out tied strictly to its source document, operator, timestamp, and ULID. |
| **`FR-INV-04`** | Inter-Branch & Godown Stock Transfers: Two-step Dispatch -> In-Transit -> Receive transfer workflow with shortage/damage reporting and Gate Pass printing. |
| **`FR-INV-05`** | Reason-Coded Stock Adjustments: Controlled write-offs, breakages, found stock, and opening balances with mandatory reason codes and approval thresholds. |
| **`FR-INV-06`** | Blind Physical Stock Counting & Cycle Audits: Freeze-free mobile/desktop stock counts comparing physical scan vs system qty with variance approval before posting. |
| **`FR-INV-07`** | Racks, Bins, Shelves, Lots, Batches & FEFO Expiry: Normalized lots table (AM-45) with per-item opt-in expiry tracking (P0 for batteries, lubricants, fluids, electricals). |
| **`FR-INV-08`** | Dedicated Mobile Warehouse App (APP-WMS): Offline-capable PDA/phone workflow for Putaway, Empty-Start Two-Column Pick Verification Gate, Pack, Label, and Dispatch. |
| **`FR-INV-09`** | Soft & Hard Stock Reservations: Auto-reserves confirmed #SO items with configurable expiry (default 7 days) so counter/online sales never double-allocate. |
| **`FR-INV-10`** | Smart Replenishment & Reorder Planner: Calculates min/max, lead time, and sales velocity to generate multi-supplier #PO drafts in 1 click. |
| **`FR-INV-11`** | Honest 3-State Availability Engine: Publishes accurate In-Stock / On-Order (with ETA) / Request-Sourcing states across POS, Storefront, and AI Agents. |
| **`FR-INV-12`** | Canonical Stock Locking & Nightly Reconciliation (AM-26/AM-45): Deadlock-free StockLockService + automated nightly ledger-vs-levels drift check with owner alert. |
| **`FR-INV-13`** | Server-Authoritative WAC Costing & Landed-Cost Split (AM-41): Weighted Average Cost computed at commit time with variance journals and consumed-layer split. |

## 07. PUR — Unified Purchasing, Suppliers & 8-Stage GRN (13 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-PUR-01`** | Purchase Order Register: Track all #PO documents across Draft, Pending Approval, Sent, Partial GRN, Received, Matched, and Closed states. |
| **`FR-PUR-02`** | Bulk Multi-Vendor PO Builder: Build POs manually, from low-stock reorder lists, or grouped from multiple customer demands with supplier rate comparison. |
| **`FR-PUR-03`** | Customer Demand (#CD) to PO Conversion: Select pending customer demands and generate consolidated supplier POs while keeping customer-line traceability intact. |
| **`FR-PUR-04`** | AI-Suggested Replenishment Drafts: AI drafts optimal order quantities and supplier splits based on velocity, margins, and lead times (human approval mandatory). |
| **`FR-PUR-05`** | Configurable PO Approval Ladder: Value- and category-based approval rules routing large purchases to Branch Manager or Owner inbox. |
| **`FR-PUR-06`** | Direct Supplier Dispatch (PDF / WhatsApp / Portal): Send bilingual POs to suppliers via Portal, Email, or WhatsApp with delivery confirmation tracking. |
| **`FR-PUR-07`** | 8-Stage Physical Receiving & Auto-Load GRN (D-101): Gate Entry (#GE) -> Receiving Bay -> PO Match -> Blind Count -> Discrepancy -> GRN Draft -> Supervisor Approval -> Bin Putaway. |
| **`FR-PUR-08`** | 3-Way Supplier Invoice Matching (#PO vs #GRN vs #SI): Flags rate or quantity discrepancies between ordered, received, and supplier-billed amounts before payable posting. |
| **`FR-PUR-09`** | Purchase Returns & Debit Notes: Return damaged/wrong supplier goods from Quarantine with automatic supplier ledger debit. |
| **`FR-PUR-10`** | Supplier Price History & Performance Comparison: Compare historical buy rates, on-time delivery %, short-supply rate, and defect rate across vendors. |
| **`FR-PUR-11`** | Landed Cost Allocation: Distribute freight, customs, bilty, and labor charges across GRN lines by value or weight into accurate inventory valuation. |
| **`FR-PUR-12`** | Supplier Shortage & Market Intelligence Notes: Track market unavailability and alternative supplier quotes directly on demand and PO records. |
| **`FR-PUR-13`** | Supplier Portal Sync & GRN Printing: Print bilingual GRN slips, discrepancy memos, and shelf/barcode labels immediately upon putaway. |

## 08. CUS & CRM — Customers, Khata, Leads, Deals & Tasks (17 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-CUS-01`** | Customer & Shopkeeper Directory: Filter by city, route, segment (Retail/Workshop/Wholesale/Dealer/Fleet), salesman, overdue status, and Khata balance. |
| **`FR-CUS-02`** | Customer 360 Tabbed Profile: Dedicated tabs for Contacts, Credit/Khata, Running Ledger, Invoices, Payments/PDC, Demands/Orders, Vehicles, Visits, Loyalty, and Notes. |
| **`FR-CUS-03`** | Khata Credit Control & Overdue Enforcement: Configurable credit limit, grace days, soft warning vs hard block, and audited Manager override. |
| **`FR-CUS-04`** | Customer Segments, Price Tiers & B2B Verification: Approve newly registered dealers/workshops in Approvals Queue to unlock wholesale pricing modes. |
| **`FR-CUS-05`** | Bilingual Khata Statements & Payment Reminders: Generate running ledger PDFs (EN/UR) and send itemized balance reminders via WhatsApp/Messenger/Email. |
| **`FR-CUS-06`** | Customer Import & Smart Deduplication: Detect duplicate phone numbers/shop names and merge ledgers safely with full audit trail. |
| **`FR-CUS-07`** | Authenticated Customer & Dealer Portal (PORTAL-CUSTOMER): Self-service catalog, tier rates, order tracking, Khata statement, RAAST payment advice, RMA, and support chat. |
| **`FR-CUS-08`** | Customer Scan-to-Order & Shelf Audit: Shopkeepers scan barcode labels on their own shelves to reorder directly into Haseeb Autos cart or demand board. |
| **`FR-CUS-09`** | Granular Customer Portal Permissions: Owner controls per customer whether they can see stock, place credit orders, download invoices, or raise RMAs. |
| **`FR-CUS-10`** | AI & History Reorder Suggestions ('Buy Again'): Surfaces exact past purchased SKUs and predicted replenishment dates inside POS and Customer Portal. |
| **`FR-CRM-01`** | Lead Capture & Qualification Pipeline: Capture walk-in, WhatsApp, website, and field leads with source attribution and follow-up reminders. |
| **`FR-CRM-02`** | B2B Deals & Fleet Contract Board: Kanban pipeline for workshop supply contracts, fleet agreements, and bulk wholesale tenders. |
| **`FR-CRM-03`** | Customer Activity & Call/Visit Timeline: Unified log of calls, WhatsApp chats, shop visits, quotes, and support interactions. |
| **`FR-TSK-01`** | Team Task List, Kanban Board & Calendar: Assign operational tasks linked directly to any customer, PO, demand, or vehicle job card. |
| **`FR-TSK-02`** | Contextual Task Detail & Checklists: Due dates, priority, watchers, attachments, and @mentions tied to ERP records. |
| **`FR-TSK-03`** | Personal My Work Queue: Unified daily cockpit showing assigned approvals, open tasks, follow-ups, and escalations. |
| **`FR-WRK-01`** | Workshop Job Cards (Optional Module): Track vehicle registration, bay, mechanic, issued spare parts, labor charges, and direct conversion to POS invoice. |

## 09. DEM & ORD — Isolated Customer Demands & Sales Orders (15 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-DEM-01`** | Multi-Item Customer Demand Capture (#CD): Log listed out-of-stock OR completely unlisted custom parts (with photo, vehicle fitment, sample ref, target price). |
| **`FR-DEM-02`** | Advance / Bayana Token Receipt on Demand: Collect cash/RAAST advance against a #CD demand, auto-credited on final billing or refunded cleanly on cancellation. |
| **`FR-DEM-03`** | 9-Step Demand-to-Fulfilment Lifecycle: OPEN -> SOURCING -> PO_ORDERED -> ARRIVED -> CUSTOMER_INFORMED -> RESERVED -> PARTIAL/FULFILLED or RECORDED_REFUSAL. |
| **`FR-DEM-04`** | Sourcing Board & Procurement Queue: Dedicated workspace for buyers to group open demands by vehicle/brand and assign to market runners or suppliers. |
| **`FR-DEM-05`** | Auto-Link GRN Arrival to Waiting Demands: Posting a GRN immediately highlights waiting customers and reserves their demanded quantity automatically. |
| **`FR-DEM-06`** | Bilingual Customer Arrival Notification: 1-click or automated Urdu/English alert ('Aap ka part aa gaya hai') via WhatsApp/SMS/App with pickup/delivery confirmation. |
| **`FR-DEM-07`** | Partial Fulfilment Keeping Demand Open: Delivering 4 of 10 demanded pieces invoices 4 and keeps remaining 6 active until fulfilled or closed. |
| **`FR-DEM-08`** | Demand Refusal & Lost-Sale Analytics: Records exact reason when a part cannot be sourced so owner spots recurring missed revenue opportunities. |
| **`FR-ORD-01`** | Unified Order Hub with Strict 4-Category Isolation (D-100): Separates #CD Demands, #PO Purchases, #SO Sales Orders, and #MP Marketplace Orders cleanly. |
| **`FR-ORD-02`** | Sales Order Capture & Multi-Channel Intake: Create #SO from Counter, Field Van, Customer Portal, Storefront, or AI Agent Commerce. |
| **`FR-ORD-03`** | Order Timeline & Fulfillment Progress Tracker: Visual step tracker showing Confirmed -> Picked -> Packed -> Dispatched -> Delivered -> Invoiced. |
| **`FR-ORD-04`** | Order State Actions (Confirm, Hold, Release, Cancel): Full reservation management releasing stock immediately upon cancellation. |
| **`FR-ORD-05`** | 1-Click Order-to-POS / Invoice Conversion: Pull confirmed #SO directly into Counter POS or batch-invoice on warehouse dispatch. |
| **`FR-ORD-06`** | Backorder & Split-Shipment Handling: Fulfill available lines immediately while tracking backordered lines cleanly without duplicate billing. |
| **`FR-ORD-07`** | Marketplace Order Stockout Guard (D-100 / PRD-ISL-001): Incoming Daraz/Shopify #MP orders route through channel_intake_queue and NEVER auto-create supplier POs. |

## 10. FLD & DEL — Field Sales, 14-Step Van Distribution & Delivery POD (14 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-FLD-01`** | Dedicated Mobile Field Sales App (APP-FIELD): Offline-first mobile cockpit for route salesmen covering visits, van stock, orders, collections, and expenses. |
| **`FR-FLD-02`** | Territory & Beat Route Planner: Organize weekly shopkeeper beat plans by town/bazaar with visit sequence and MapLibre route pins. |
| **`FR-FLD-03`** | 9-State GPS Visit Check-In & Outcome Logging: Check in at customer shop, log order/collection/no-order reason/shop-closed photo, and track visit duration. |
| **`FR-FLD-04`** | 14-Step / 5-State Warehouse-to-Van Stock Issuance (D-102): Formal custody transfer (#SIV + #GP) from MAIN_WAREHOUSE to VAN_ROUTE_STOCK without recording a sale. |
| **`FR-FLD-05`** | Customer-Wise Van Picking & Packing Mode: Pre-pack confirmed route orders per shopkeeper alongside open consignment van stock. |
| **`FR-FLD-06`** | Offline Van Spot-Billing & Thermal Print: Issue invoices straight from van stock with Bluetooth 58mm/80mm receipt printing even in zero-signal rural areas. |
| **`FR-FLD-07`** | Multi-Invoice Khata Recovery & Cheque Capture: Collect cash, RAAST reference, or post-dated cheques allocated across one or multiple overdue bills. |
| **`FR-FLD-08`** | Field Order Capture Without Van Stock: Take backorders or custom #CD demands for next-day dispatch directly from the mobile catalog. |
| **`FR-FLD-09`** | Field Returns & Damaged Stock Quarantine: Record customer returns/damages on route into separate van quarantine bucket (never mixed with sellable van stock). |
| **`FR-FLD-10`** | Route Expense Capture with Receipt Photo: Log fuel, toll, meal, and repair vouchers with mandatory photo proof tied to the active van trip. |
| **`FR-FLD-11`** | 10-Step Non-Silent EOD Van Settlement (D-102): Enforces Expected = Opening + Issued - Sold + Returns - Damaged; flags every unit/PKR shortage explicitly for supervisor sign-off. |
| **`FR-FLD-12`** | Configurable GPS Tracking & Location Privacy: Owner sets tracking intervals (shift-only, never off-duty) with clear staff disclosure. |
| **`FR-DEL-01`** | Dedicated Delivery Driver App (APP-DELIVERY): Assigned delivery manifest, turn-by-turn MapLibre/Google Maps launch, and customer quick-call/WhatsApp. |
| **`FR-DEL-02`** | Proof of Delivery (POD) & COD Handover: Capture recipient photo, digital signature, GPS stamp, COD cash collected, or failed-delivery reason with supervisor cash reconciliation. |

## 11. PAY, ACC & TAX — Finance, 4-Level COA, PDC, Journals & Pakistan FBR Tax (20 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-PAY-01`** | Multi-Method Payment Recording: Cash, Bank Transfer, RAAST, Cheque, Card Terminal, JazzCash, EasyPaisa, and Customer Advance allocation. |
| **`FR-PAY-02`** | Method-Specific Metadata & Attachment Proof: Captures TID, bank name, cheque #, slip photo, and clearing status per payment method. |
| **`FR-PAY-03`** | Payment Status Tracking & Follow-Up Queue: Pending verification, cleared, bounced, and partially allocated payment management. |
| **`FR-PAY-04`** | Audited Customer & Supplier Refunds: Reverses payment allocations cleanly and generates linked accounting journals. |
| **`FR-PAY-05`** | Branch Expenses, Petty Cash & Staff Advances: Shift-linked petty cash vouchers, expense categories, receipt attachments, and staff advance recovery. |
| **`FR-PAY-06`** | Cash Sessions & PKR Denomination Closing: Opening float, mid-shift drops/skimming, denomination-by-denomination physical count (Rs 5000..10), and variance log. |
| **`FR-PAY-07`** | Cash Variance Escalation & Owner Sign-Off: Automatic approval flag when closing cash variance exceeds configurable PKR tolerance. |
| **`FR-PAY-08`** | Pluggable Payment Gateway & Wallet Adapters: Configure JazzCash, EasyPaisa, PayFast, Stripe, or bank RAAST via Admin Panel without code. |
| **`FR-PAY-09`** | Receivables & Payables Aging Reports: Configurable buckets (0–30, 31–60, 61–90, 90+ days) with drill-down to unpaid invoices and reminder triggers. |
| **`FR-PAY-10`** | Post-Dated Cheque (PDC) Lifecycle (Candela Parity): Track Received -> Deposited -> Cleared -> Bounced, with automatic Khata balance reversal & fee posting on bounce. |
| **`FR-ACC-01`** | 4-Level Chart of Accounts (Candela Parity): Pre-seeded Pakistani/IFRS account tree customizable per tenant with parent-child rollup. |
| **`FR-ACC-02`** | Automated Double-Entry Journals & Manual Vouchers: Every sale, GRN, COGS, payment, return, and expense auto-posts balanced Debits = Credits; manual JEs audited. |
| **`FR-ACC-03`** | General Ledger, Trial Balance, Cash Book & Day Book: Real-time drillable accounting books from summary down to source invoice/GRN. |
| **`FR-ACC-04`** | Financial Statements (P&L, Balance Sheet, Cash Flow): Multi-branch consolidated and branch-comparative statements with export to PDF/Excel. |
| **`FR-ACC-05`** | Bank Statement Import & Reconciliation: Match CSV/OFX bank lines against ERP payments/cheques with unmatched item tracking. |
| **`FR-ACC-06`** | Inventory Valuation vs GL Reconciliation: Live comparison proving Stock Valuation equals Inventory Asset GL account (with variance alerts). |
| **`FR-ACC-07`** | Fiscal Period Locking & Year-End Closing: Lock closed months/years so historical entries cannot be altered (only audited adjusting entries allowed). |
| **`FR-TAX-01`** | Pakistan FBR PRAL Digital Invoicing API v1.12 Adapter: Sandbox-first Day-1 mode generating FBR UIN, QR code, HS-code line taxes, and credit-note amendments. |
| **`FR-TAX-02`** | Configurable Provincial & E-Commerce Tax Rules: Zero-hardcoded ATL/Non-ATL Sec 6A (1%/2% vs 2%/4%), 11th Schedule 2% ST, PRA/KPRA/SRB, and Cash vs Card rates. |
| **`FR-TAX-03`** | Multi-Jurisdiction Global Tax Engine: Add VAT (UAE/KSA/UK) or US Sales Tax via Tax Rule Configuration without touching core accounting code. |

## 12. RPT, STD & DOC — Reports, 12-Output Visual Studios & Document Hub (17 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-RPT-01`** | Comprehensive Pre-Built Report Catalog: 45+ operational, sales, margin, inventory, purchasing, Khata, van, vendor, and tax reports. |
| **`FR-RPT-02`** | No-Code Custom Report Builder: Owners pick entity, columns, filters, groupings, and totals via GUI and save as reusable team reports. |
| **`FR-RPT-03`** | Scheduled Report Exports & Delivery: Auto-run reports daily/weekly/monthly in CSV, XLSX, or PDF and deliver to Email/Drive/Chat. |
| **`FR-STD-01`** | Unified 12-Output Visual Designer Studio: Declarative drag-and-drop designer (zero arbitrary code D-39) for Membership Cards, Referral Cards, Loyalty Cards, Gift Cards, Digital Cards, QR Cards, Barcode Labels, Shelf Labels, Receipts, Quotations, Certificates, and Coupons. |
| **`FR-STD-02`** | Template Library & AI Template Generator: Pre-made Pakistani/Global templates plus AI layout/copy drafting (human-approved before publishing). |
| **`FR-STD-03`** | Multi-Symbology Barcode & QR Generator: Generates crisp CODE128, EAN-13, UPC-A, QR, and DataMatrix labels with batch print sheets. |
| **`FR-STD-04`** | WYSIWYG Print Preview & Dedicated Print Queue: Exact paper-matched preview (58mm, 80mm, A4, Zebra/Thermal Label) with queued batch printing and reprint copy stamps. |
| **`FR-STD-05`** | Shareable Digital Cards & Bilingual Templates: Export high-res PNG/PDF or live web-pass links in English, Urdu, or Bilingual mode. |
| **`FR-DOC-01`** | Centralized Document Hub: Searchable repository of all invoices, POs, GRNs, supplier bills, IDs, cheque scans, and warranty papers. |
| **`FR-DOC-02`** | Universal Record Attachments: Attach photos, PDFs, or voice memos to any customer, product, invoice, demand, transfer, or ticket. |
| **`FR-DOC-03`** | Safe Upload Pipeline: MIME/magic-byte verification, size caps, virus/malware hook, and background upload progress tray. |
| **`FR-DOC-04`** | 15-Document Traceable Lineage Graph: Visual clickable map tracing #CD -> #PR -> #PO -> #GE -> #GRN -> #SI -> #SO -> #INV -> #DC -> #JE. |
| **`FR-DOC-05`** | Universal Barcode/QR Resolution Hub (/app/scan): Scan any code from anywhere to jump straight to the right product, invoice, bin, PO, or member card. |
| **`FR-DOC-06`** | Pluggable Storage Administration: Switch Local Disk, S3/R2/MinIO, or Google Drive storage adapters from Admin Panel. |
| **`FR-DOC-07`** | Retention, Soft-Delete & Compliance Archival: Configurable retention policies protecting financial/tax documents from premature deletion. |
| **`FR-DAT-01`** | Guided Bulk Import Wizard (CSV/XLSX) with Dry-Run: Column auto-mapping, live error table, partial commit, and Owner Decision Queue for anomalies. |
| **`FR-DAT-02`** | Data Quality & Demo/Sandbox Reset Tools: Duplicate finder, orphan detector, and safe demo-data seeding/reset strictly gated from production. |

## 13. MSG, GRW & COM — 3-Mode Messenger, HITL Inbox, Loyalty, Storefront & Marketplaces (22 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-MSG-01`** | 3-Mode Contextual Messenger (APP-CHAT): Unified inbox for Internal Team Chat, Customer Support/Sales Chat, and Supplier/Vendor Threads. |
| **`FR-MSG-02`** | Zero-Cost Laravel Reverb Real-Time Core: Instant typing indicators, read receipts, and live record-linked messages without per-message API fees. |
| **`FR-MSG-03`** | WhatsApp Cloud API Template & Budget Guard: Metered consolidated utility alerts + Free Entry Point windows with strict monthly PKR spend caps. |
| **`FR-MSG-04`** | Amber Private Internal Team Notes (Chatwoot Pattern): Staff collaborate privately inside a customer thread with @mentions — strictly invisible to the customer. |
| **`FR-MSG-05`** | Automatic Record Context Attachment: Share live clickable Product, Order, Invoice, or Demand cards directly inside chat without re-typing details. |
| **`FR-MSG-06`** | Unified HITL Support & Escalation Shared Inbox: Seamless handoff from AI Voice/Chat agents to human staff with SLA timers, auto-summary, and reference ticket #. |
| **`FR-MSG-07`** | Central Notification Center & Escalation Rules: Priority-filtered bell drawer + configurable rules pushing alerts to In-App, Push, Email, or WhatsApp. |
| **`FR-MSG-08`** | Delivery Status Honesty: Displays Sent, Delivered, Read, Queued-Offline, or Failed with exact retry reason. |
| **`FR-GRW-01`** | No-Code Promotions & Campaign Builder: Time-bound, role-scoped, category, bundle, BOGO, and spend-threshold promos with margin-floor guard. |
| **`FR-GRW-02`** | Omnichannel Promo Application: Same promotion rules execute identically across POS, Field Van, Customer Portal, and Public Storefront. |
| **`FR-GRW-03`** | Loyalty Points & PKR Gift Cards: Configurable earn/burn point rates, expiry, digital gift card issuance, and balance lookup. |
| **`FR-GRW-04`** | Referral Agents, Mechanic Cards & Commission Clawback: Printable/digital referral QR cards attributing commissions with automatic clawback on returned goods. |
| **`FR-COM-01`** | Headless Public Storefront (WEB-STORE at haseebautos.com): Fast SEO-optimized catalog supporting Hybrid Modes A–D (Public / Login-to-View / Verified B2B / Private OTP). |
| **`FR-COM-02`** | My Garage Vehicle Fitment Selector: Visitors save their car/bike once and filter the entire storefront to guaranteed-fit parts. |
| **`FR-COM-03`** | Guest Cart Surviving Sign-In: Anonymous X-Cart-Token shopping cart seamlessly merges into authenticated customer account on login/OTP. |
| **`FR-COM-04`** | Abandoned Cart Detection & Recovery Sequences: Detects dropped storefront/portal carts and triggers timed bilingual recovery reminders. |
| **`FR-MKT-01`** | Multi-Marketplace Connectors (Daraz, Shopify, Meta, OLX, eBay): Configurable channel adapters managed in Admin Panel with per-channel price/stock rules. |
| **`FR-MKT-02`** | Integration Safety Layer (channel_intake_queue — PRD-ISL-001): Buffers marketplace webhook bursts to prevent overselling and race conditions. |
| **`FR-MKT-03`** | Marketplace Fee & Net-Profit Calculator: Live margin breakdown factoring Daraz/Shopify commission, shipping, packaging, and Sec 6A tax before listing. |
| **`FR-FX-01`** | Live Currency & FX Import Estimator Widget: Multi-currency rate feed + landed import cost estimator (USD/CNY/JPY/AED -> PKR). |
| **`FR-EXT-01`** | Manifest V3 Browser Extension (EXT-PRICE): Chrome/Edge/Brave/Opera/Firefox side-panel for competitor price capture (Daraz/Amazon/Google), quick ERP actions, and AI assistant. |
| **`FR-SLA-01`** | Configurable SLA Policy & Breach Monitor: Track response and resolution timers for customer demands, support tickets, vendor dispatch, and approvals. |

## 14. VCE — Multi-Vendor Marketplace & Supplier Ecosystem (16 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-VCE-01`** | Owner-Configurable Vendor Portal Builder: Control exact screens, tabs, fields, and actions exposed to external vendors via policy (zero hardcoding). |
| **`FR-VCE-02`** | Granular Vendor Permissions & Isolation Matrix: Vendors strictly access only their own listings, orders, and settlements. |
| **`FR-VCE-03`** | Three-Way Inventory Ownership Framework: Tracks Own Stock, Vendor Consignment Stock, and Vendor-Owned Warehouse Stock inside one unified inventory ledger. |
| **`FR-VCE-04`** | 8-Model Fulfilment Routing Engine: Supports MV, CV, FBP, FBV, DS, WS, FR, and HY routing rules configurable per vendor and category. |
| **`FR-VCE-05`** | Vendor Product Governance & Listing Approval: Vendors submit catalog proposals/price updates; Owner/Manager approves before publishing live. |
| **`FR-VCE-06`** | Vendor Pricing & Commission Policy Engine: Flat, tiered, category-based, or campaign commission schedules applied automatically per order line. |
| **`FR-VCE-07`** | Vendor Order Routing & Split Fulfillment: Splits multi-vendor customer orders into vendor-scoped sub-fulfillments transparently. |
| **`FR-VCE-08`** | Automated Vendor Settlement & Payout Engine: Calculates gross sales minus commissions, returns, and fees into auditable payout batches. |
| **`FR-VCE-09`** | Vendor Onboarding, KYC & Compliance Center: Document upload (NTN, CNIC, bank IBAN), expiry alerts, and approval workflow. |
| **`FR-VCE-10`** | Vendor Performance Scorecard & Reviews: Tracks fulfillment SLA, defect/return rate, cancellation rate, and buyer ratings. |
| **`FR-VCE-11`** | Vendor Dispute Resolution & Comms Hub: Structured settlement/return dispute threads linked directly to order and payout records. |
| **`FR-VCE-12`** | Vendor Marketplace Control Tower: Single owner cockpit monitoring all vendors, GMV, pending payouts, SLA breaches, and compliance holds. |
| **`FR-VCE-13`** | Vendor Scoped API Keys & Webhooks: Optional per-vendor API credentials for automated stock/order sync. |
| **`FR-VCE-14`** | Vendor AI Copilot Insights: Helps vendors spot fast-moving demand gaps and pricing opportunities within their isolated data scope. |
| **`FR-VCE-15`** | Vendor Customer Access Guard: Owner decides whether vendors see masked or full customer delivery contact info. |
| **`FR-VCE-16`** | Vendor Advertising & Featured Placement Slots: Configurable sponsored product slots inside Storefront search results. |

## 15. LNG & OFF — 4-Mode Trilingual RTL Localization & Offline Continuity (16 Features)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-LNG-01`** | 4 Owner/User Display Modes: Switch live between English Only, Urdu Only (Nastaliq RTL), English + Urdu Bilingual, and English + Roman Urdu. |
| **`FR-LNG-02`** | Strict RTL & Mixed Bi-Directional Integrity (<BdiCode>): Flips layouts cleanly in Urdu while keeping SKUs, part numbers, phones, barcodes, and PKR amounts crisp LTR. |
| **`FR-LNG-03`** | Database-Driven 9-Table Translation Engine: Zero hardcoded UI text; add Punjabi, Arabic, or any 4th language entirely from Admin GUI with zero code deployment. |
| **`FR-LNG-04`** | Tenant Terminology Glossary Override: Rename 'Customer' -> 'Party' or 'Invoice' -> 'Bill' once in Admin and update every screen, receipt, and report instantly. |
| **`FR-LNG-05`** | Plain-Language & Error Copy Standard (L-01..L-40): Short human words (<=18 words in transactional flows) stating what happened and what to do next. |
| **`FR-LNG-06`** | AI-Assisted Translation Drafting with Human Gate: AI drafts missing Urdu/Punjabi/Roman Urdu keys as drafts; only named human reviewers can publish. |
| **`FR-OFF-01`** | Offline-First Core Engine (Dexie 4 + SQLite): Full local operation for POS, Warehouse, Field Sales, and Delivery without internet dependency. |
| **`FR-OFF-02`** | Dependency-Aware Outbox & Partial-Pause Quarantine (AM-40): Failed item pauses only its dependent ops in sync_outbox_quarantine while unrelated sales keep syncing. |
| **`FR-OFF-03`** | Client ULID Resolution & N-1 Payload Upcasters (AM-40/AM-44): Offline client ULIDs resolve seamlessly on server; backend upcasters never reject or discard older queued app work. |
| **`FR-OFF-04`** | 7-Day Offline Device Auth & Fast Operator Switch (AM-39): Device-bound credentials + local PIN/Argon2id operator verifiers switch cashiers in <=3s offline. |
| **`FR-OFF-05`** | Sync Center, Staleness Badges & Conflict Resolution UI: Honest online/offline/queued badges with side-by-side Node A vs Node B conflict resolution. |
| **`FR-OFF-06`** | Owner-Switched Offline Selling & Credit Sub-Limits (FR-OFF-15/AM-33): Owner toggles offline selling and per-device offline credit envelopes via GUI. |
| **`FR-OFF-07`** | Failover Writer-Epoch Authority & Continuity Mode: Prevents split-brain writes during host outage; supports optional Google Sheets/Drive fallback plugin. |
| **`FR-OFF-08`** | Low-Bandwidth Pakistan 3G Optimization: Brotli compression, <20KB delta sync feeds, saveData mode, and lazy AVIF/WebP thumbnails. |
| **`FR-OFF-09`** | PWA Control Center & Native Wrapper Parity: Installable PWA across Chrome/Edge/Safari plus Capacitor 8 (Android/iOS) and Tauri 2 (Windows/macOS/Linux). |
| **`FR-OFF-10`** | Storage Quota Health & Persistence Guard: Monitors IndexedDB quota, requests navigator.storage.persist(), and warns cleanly before storage pressure. |

## 16. SAAS, MDB & NUM — Multi-Tenant SaaS Control, Multi-DB & Auto-Numbering (18 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-SAAS-01`** | Day-1 Multi-Tenant Isolation (business_id + AM-38): Every table and composite unique key is tenant-scoped from Migration #1; single-shop self-hosted runs as business_id=1. |
| **`FR-SAAS-02`** | Hybrid Free Self-Hosted vs Commercial Paid SaaS Engine: Toggleable SaaS-Control module managing plans, feature entitlements, quotas, and trials without code. |
| **`FR-SAAS-03`** | Hybrid Database Routing per Tenant: Free/Starter/Pro tenants share pooled DB cleanly; Enterprise tenants route to dedicated databases via db_connection_name. |
| **`FR-SAAS-04`** | Custom Domain, Subdomain & Auto-SSL Manager: Add tenant custom domains, verify DNS records, auto-provision SSL certificates, and monitor domain health. |
| **`FR-SAAS-05`** | White-Label & OEM Branding Pack: Per-tenant logos, favicons, email domains, custom login screens, and brand colors configured entirely via GUI. |
| **`FR-SAAS-06`** | Industry Presets (Versioned & Reversible): Switch/apply Auto Parts, General Retail, Wholesale Distributor, or Pharmacy presets with preview and rollback. |
| **`FR-MDB-01`** | 3-Way Multi-DB Architecture Separation: Strictly separates Database Abstraction (repositories), Schema Intelligence (metadata diffs), and Controlled Migration. |
| **`FR-MDB-02`** | ANSI-Portable SQL Across 4 ACID Engines: Runs cleanly on MariaDB 11.8 LTS (primary), MySQL 8.4, PostgreSQL 16, and SQL Server without rewriting business modules. |
| **`FR-MDB-03`** | Scoped MongoDB Document Adapter: Optional Replica-Set MongoDB adapter for logs, AI cache, KB documents, dynamic attributes, and analytics (never core GL). |
| **`FR-MDB-04`** | Automatic Schema Intelligence & Compatibility Inspector: Detects DB engine/version, inspects tables/indexes/constraints, and reports structural incompatibilities. |
| **`FR-MDB-05`** | 9-Step Admin-Approved Database Migration Studio: Inspect -> Map -> Generate DDL -> Migrate -> Verify Counts/Constraints -> Report -> Rollback Plan -> Admin Approve -> Cutover. |
| **`FR-MDB-06`** | Zero-Code Configuration Engine (7-Level Precedence): Platform -> Capability -> Preset -> Jurisdiction -> Tenant -> Branch -> User with Draft -> Preview -> Publish -> Rollback. |
| **`FR-NUM-01`** | Unified Dynamic Pattern Numbering Builder: Configure patterns like {PREFIX}-{BRANCH}-{FY}-{SEQ:5} across all 15 document types, SKUs, suppliers, and customers. |
| **`FR-NUM-02`** | 3 Hybrid Entry Modes per Entity: AUTO_ONLY (strict gapless SELECT FOR UPDATE), AUTO_WITH_MANUAL_OVERRIDE (pre-filled editable), or MANUAL_ONLY. |
| **`FR-NUM-03`** | Configurable Sequence Reset Policies: Reset counters NEVER, YEARLY (Fiscal/Calendar), MONTHLY, or DAILY per branch. |
| **`FR-NUM-04`** | Offline TMP- to Official Server Sequence Reconciliation: Maps offline provisional TMP- numbers to official fiscal numbers while keeping both permanently searchable. |
| **`FR-PLG-01`** | Declarative Plugin & App Registry (plugin.json): Install, Enable, Configure, Disable, or Uninstall features/addons without modifying Core Engine code or losing data. |
| **`FR-PLG-02`** | Non-Destructive Theme Package Installer (theme.json): External developers ship pure CSS-token theme folders that drop into Admin Panel and activate with zero code edits. |

## 17. MCP — Dual-Role Stateless Model Context Protocol & Security Fortress (16 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-MCP-01`** | Stateless Streamable HTTP ERP MCP Server (laravel/mcp): Implements MCP 2026-07-28 (`server/discover`, zero session pinning) for horizontal round-robin scaling. |
| **`FR-MCP-02`** | Thin Adapter Layer Architecture (app/Mcp/*): All MCP tools strictly invoke Layer 1/2 Module Services & FormRequests — AI NEVER executes raw SQL or touches DB directly. |
| **`FR-MCP-03`** | Searchable Tool Catalogs & Progressive Disclosure: Exposes role- and domain-scoped tools + erp.discover_tools so LLMs never bloat context with hundreds of schemas. |
| **`FR-MCP-04`** | 3-Tier Tool Governance: Tier-1 Read-Only Resources/Tools -> Tier-2 Draft-Only Proposal Tools (Human Approval Mandatory) -> Tier-3 Permanently Blocked Destructive Tools. |
| **`FR-MCP-05`** | Subscribable Real-Time MCP Resources (erp://...): Live push updates for low stock, pending demands, van EOD status, and Khata alerts without polling. |
| **`FR-MCP-06`** | Interactive MCP Apps Extension (ui://, SEP-1865): Renders sandboxed interactive HTML UI widgets (Product Cards, Checkout, OCR Forms) inside ERP Chat AND external AI hosts. |
| **`FR-MCP-07`** | Bi-Directional Elicitation with Security Split: Standard structured clarification uses Form-Mode; sensitive secrets/OTP/bank PIN strictly require URL-Mode Elicitation. |
| **`FR-MCP-08`** | Outbound ERP MCP Client & Internal Aggregator: Connects ERP agents to approved external MCP servers (Drive, Slack, Daraz, Market Intel, Partner .NET/Node services). |
| **`FR-MCP-09`** | Canonical SHA-256 Schema Hash Pinning (Anti-Rug-Pull): Hashes full tool object (name+title+description+inputSchema+outputSchema+annotations); 1-byte tamper = Fail-Closed Block. |
| **`FR-MCP-10`** | Cross-Server Tool-Shadowing Isolation: External 3rd-party MCP servers run in isolated trust domains separated from internal finance/admin tools. |
| **`FR-MCP-11`** | OAuth 2.1 + RFC 9728 + RFC 8707 Enforcement: Remote MCP endpoints require Protected Resource Metadata and Resource-Indicator audience-bound tokens + Origin validation. |
| **`FR-MCP-12`** | Offline POS & Desktop stdio-Only Local MCP Bridge: Local POS/Tauri AI communicates strictly over OS stdio (zero open local HTTP ports on shop LAN). |
| **`FR-MCP-13`** | Session-Boundary Schema Stability: Buffers notifications/tools/list_changed to session boundaries so active multi-step agent chains never hallucinate mid-workflow. |
| **`FR-MCP-14`** | Deterministic OpenAPI-to-MCP Sync & Inspector Gate: Tool contracts stay synchronized with OpenAPI 3.1.0 and pass automated php artisan mcp:inspector CI verification. |
| **`FR-MCP-15`** | Zero Exposure by Default (Opt-In External Access): External clients/apps can ONLY interact with ERP APIs or MCP endpoints after Owner explicitly creates a scoped key/client. |
| **`FR-MCP-16`** | Per-Call ULID Audit Trail & Token/Turn Caps: Every MCP invocation logs caller, tenant, tool, args hash, result status, and enforces hard MAX_TOOL_TURNS and budget limits. |

## 18. RAG — Enterprise Hybrid RAG v2.0 & Context Engineering (12 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-RAG-01`** | MariaDB 11.8 LTS Native VECTOR(N) + Modified HNSW Index: Stores embeddings inside primary ACID database (no extra vector server needed for Profile 1/2) with inner top-K query rule. |
| **`FR-RAG-02`** | Pluggable Scale & Offline Vector Adapters: Swap seamlessly to Qdrant/OpenSearch on Profile 3 Enterprise or SQLite-vec/Dexie offline behind one VectorStoreContract. |
| **`FR-RAG-03`** | Structure-Aware Contextual Chunking & Bilingual Aliases: Preserves doc titles, SKU/OEM metadata, vehicle fitment tables, and Urdu/Roman Urdu/Punjabi part nicknames. |
| **`FR-RAG-04`** | Real-Time Event-Bus Index Sync & Tombstoning: Updating or deleting a product, price, or SOP immediately updates or tombstones its vector chunks (zero stale/deleted leaks). |
| **`FR-RAG-05`** | Hard Pre-Retrieval Multi-Tenant & RBAC Gate: Filters WHERE business_id = ? AND visibility_tier IN (...) BEFORE similarity scoring using server-verified JWT claims. |
| **`FR-RAG-06`** | Hybrid BM25 Keyword + Dense Vector + RRF Fusion: Combines exact SKU/OEM/invoice keyword matching with semantic natural-language search via Reciprocal Rank Fusion. |
| **`FR-RAG-07`** | Cross-Encoder Reranking & Confidence Refusal Gate: Reranks top-50 candidates to top-5/8 precision passages; refuses to guess below 0.70 confidence and offers human escalation. |
| **`FR-RAG-08`** | Mandatory Inline Grounded Citations: Every RAG answer links directly to clickable source records ([SKU/Invoice/SOP ID]) opening in QuickViewDrawer. |
| **`FR-RAG-09`** | 80% Context Window Cap & Lost-in-the-Middle Guard: Never exceeds 80% context capacity; pins critical policies at prompt start/end; auto-summarizes older turns beyond last 5–10. |
| **`FR-RAG-10`** | Domain Few-Shot Prompt Injection Inside RAG: Attaches verified Urdu/Roman Urdu auto-parts and invoice JSON examples alongside retrieved chunks for strict output formatting. |
| **`FR-RAG-11`** | RAGAS Continuous Quality & Faithfulness Dashboard: Tracks retrieval precision, recall, hallucination rate, and unanswered queries inside AI Control Center. |
| **`FR-RAG-12`** | Governed Self-Learning Knowledge Loop: Human-corrected answers and verified voice/OCR parses can be promoted into tenant KB only after explicit reviewer approval. |

## 19. AST & ACOM — Commercial AI Agent Studio & Agentic Commerce (16 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-AST-01`** | Dual-Deployment APP-AGENT-STUDIO: Runs embedded inside ERP (/app/ai/studio), as a Standalone Installable Plugin, AND as a Commercial Public SaaS (agents.haseebautos.com). |
| **`FR-AST-02`** | Visual Node-Based Agent Workflow Canvas: Drag-and-drop DAG/stateful builder with Trigger, Hybrid RAG, MCP Tool, LLM/SLM Router, Voice/OCR, Logic, Approval Gate, and Output nodes. |
| **`FR-AST-03`** | Conversational 'Build & Fix with AI' Builder (Botpress Viber Pattern): Describe desired agent in Urdu/English -> auto-generates instructions, RAG, MCP tools & HITL -> fix mistakes via chat. |
| **`FR-AST-04`** | Hybrid Deterministic + Autonomous Nodes: Combine strict business-rule branches with bounded Autonomous LLM Nodes featuring a live thought-process inspector. |
| **`FR-AST-05`** | 8 Built-In Reusable Platform Sub-Agents: Summary, Personality, Policy/Safety, Translator (EN/UR/Punjabi/Roman UR), Knowledge (RAG), HITL Escalation, Vision/OCR, and Spend-Tracking. |
| **`FR-AST-06`** | 5 Strict Variable Scopes: Enforces Workflow, User, Conversation, Bot, and Configuration variable isolation so customer contexts never bleed. |
| **`FR-AST-07`** | Agents-as-Code ADK & HbcZai Typed SDK: Developers author versioned agents in TypeScript/Laravel with auto-discovery + extract<Schema>(), classify(), validate(), filter() utilities. |
| **`FR-AST-08`** | Automated Multilingual Eval Runner & Trace Map: Runs golden Pakistani Urdu, Punjabi, Roman Urdu, and English regression suites before publishing any agent version. |
| **`FR-AST-09`** | Commercial SaaS Subscriptions & Metering: Plan tiers, per-workspace token/tool quotas, tenant isolation, agent template marketplace, and 1-click ERP backend linking. |
| **`FR-AST-10`** | Embeddable React <HbcWebchat> SDK & 1-Line Script: Drop onto any website/WordPress/Shopify with Website->Chat context passing and Chat->Website live UI triggers. |
| **`FR-AST-11`** | 15 Canonical Pre-Built ERP Specialist Agents: Ready-to-toggle Fraud, Financial, Inventory, Sales, Demand Sourcing, Auto-Research, Price Watch, Support, and Reporting agents. |
| **`FR-ACOM-01`** | In-Chat Smart Product Recommendations: Agents query Hybrid RAG + Vehicle Fitment + Honest 3-State Live Stock + Customer Tier Pricing to suggest exact matching parts. |
| **`FR-ACOM-02`** | Interactive In-Chat Product Cards (MCP Apps ui://): Renders photo, SKU, fitment check, live price, UoM selector, and Add-to-Basket / Order Now buttons right inside chat. |
| **`FR-ACOM-03`** | In-Chat Order Confirmation & Direct ERP Placement: Clicking Order opens an interactive summary preview -> explicit customer Confirm submits directly into ERP Unified Order Hub. |
| **`FR-ACOM-04`** | Proactive Outbound Commerce Triggers: Automatically notifies opted-in customers via Webchat/WhatsApp/Telegram when a demanded part arrives or cart is abandoned. |
| **`FR-ACOM-05`** | AI Spend Governance & Emergency Kill Switch: Per-tenant/per-agent monthly PKR budget caps, hard stopovers, and instant 1-click pause from Admin/Super Ghost. |

## 20. VOC & OCR — Real-Time Voice AI (VAD/WebRTC/BVC), Hardware Auto-Detect, Urdu/Punjabi Models & Auto-OCR (20 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-VOC-01`** | Online-First + Seamless Offline Auto-Switch Voice Architecture: Instant Day-1 operation online (zero forced downloads) with automatic switch to LAN PC or local models offline. |
| **`FR-VOC-02`** | Sub-500ms Cascaded Streaming Pipeline (LiveKit SPB2T-eLrOg): Modular VAD (15–30ms) -> Streaming STT -> Streaming LLM -> Sentence-Streamed TTS with parallel non-blocking I/O. |
| **`FR-VOC-03`** | WebRTC over UDP Transport (Opus + Jitter Buffer + ABR): Eliminates TCP Head-of-Line blocking (unlike HTTP/WebSockets) for crisp voice even on shaky Pakistani 3G/4G. |
| **`FR-VOC-04`** | Silero VAD v6.2.3 (MIT) + Semantic End-of-Turn Detection: Strips silence (<1ms/chunk) to save tokens AND predicts semantic utterance completion so operators aren't cut off mid-thought. |
| **`FR-VOC-05`** | Background Noise & Background Voice Cancellation (BVC): Filters workshop/traffic noise and surrounding shop chatter so only the active speaker triggers transcription. |
| **`FR-VOC-06`** | Full-Duplex Hardware AEC & Instant Barge-In Cancellation: Enforces WebRTC AEC3 / Android AcousticEchoCanceler / iOS VoiceProcessingIO + instant cancellation tokens on user interrupt. |
| **`FR-VOC-07`** | Tool-Token & Reasoning Filter (SpeechOnlyGraph): Strips intermediate LLM tool JSON and chain-of-thought from TTS stream so users only hear clean spoken responses. |
| **`FR-VOC-08`** | FluidVoice 3-Mode Voice Bar (Switchable Mid-Speech): Switch Dictation Mode, In-Place Edit Mode, and ERP Command Mode seamlessly without restarting recording. |
| **`FR-VOC-09`** | Hold-Space-to-Mute, Audio Device Picker & Recovery Copy: Mute mid-dictation while talking to walk-in customers, select exact mic/headset via GUI, and never lose transcribed text. |
| **`FR-VOC-10`** | Stage-2 Pakistani Urdu/Punjabi Cleanup & Custom Auto-Parts Dictionary: Qwen3.5 cleans fillers and learns local shop jargon ('tappet', 'kamaan', 'shocker', 'Corolla') + outputs Urdu/Shahmukhi Punjabi/Roman Urdu/EN. |
| **`FR-VOC-11`** | Live Urdu/Punjabi/English Voice Auto-Translation & Dual Transcripts: Stores both exact raw_transcript and normalized_transcript; forbids tool execution on partial ASR. |
| **`FR-VOC-12`** | Optional Local Meeting/Supplier-Call Recorder (FluidMeet Pattern): Local diarized recording, segment replay, re-translate, and authorized MCP summary. |
| **`FR-HW-01`** | Sub-50ms Cross-Platform Hardware Auto-Detector: Probes CPU/AVX2, RAM, WebGPU/CUDA/Metal/ANE VRAM, disk quota, battery, and thermals across PWA, Capacitor 8, and Tauri 2. |
| **`FR-HW-02`** | 5-Tier Auto-Model Suggestion & Live Micro-Benchmark + Hysteresis: Benchmarks full ASR+LLM+TTS+UI footprint (Eco/Balanced/Performance) with cooldown hysteresis to stop oscillation. |
| **`FR-HW-03`** | Shop LAN Branch-PC AI Offloading (Remote-Client Pattern): Low-end 3–4 GB shop phones automatically offload Urdu/Punjabi voice & LLM to 1 T3/T4 Branch PC over local Wi-Fi at PKR 0. |
| **`FR-HW-04`** | Verified Commercial-Safe Urdu/Punjabi Model Catalog (LICENSE_AUDIT_GATE): Blocks CC-BY-NC weights (e.g. SPRING_F5) and unusable Urdu models (whisper-tiny/base); ships Apache 2.0/MIT Qwen3.5, Qwen3-ASR, Omnilingual ASR, Whisper Large v3 Turbo Urdu-FT, Silero VAD v6.2.3, Kokoro-82M + resumable downloads. |
| **`FR-HW-05`** | iOS Safari PWA vs Native Capacitor iOS Parity: Protects Safari tabs from WebLLM OOM crashes while unlocking WhisperKit CoreML/ANE + Native AEC in Capacitor iOS. |
| **`FR-OCR-01`** | 3-Tier Self-Owned Invoice & Bill OCR Pipeline: Client Tesseract.js WASM -> Branch/VPS PaddleOCR PP-StructureV3 -> Local Qwen3.5-4B Vision (zero mandatory per-page cloud cost). |
| **`FR-OCR-02`** | In-Chat Preview + Auto-Filled Popup Form (Zero Silent Ghost Actions): Scanning a bill or dictating an order renders a chat preview AND pops up the pre-filled ERP form with color-coded confidence badges (Green >=90%, Amber 70-89%, Red <70%) beside the original image. |
| **`FR-OCR-03`** | Explicit Human Verification & Provenance Commit: User edits/verifies extracted fields and clicks Verify & Save / Place Order -> commits cleanly to DB with attachment link and ULID audit. |

## 21. SEC & GHOST — 3-Portal Security, Super Ghost Control Plane & API/MCP Token Center (16 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-SEC-01`** | Multi-Method Enterprise Authentication: Password + Argon2id, OTP/SMS/Email, TOTP MFA, FIDO2/WebAuthn Hardware Passkeys, and OAuth 2.1 / OIDC SSO. |
| **`FR-SEC-02`** | Active Session, Terminal Lock & Instant Revocation: Idle screen lock, remote force-logout, and device telemetry anti-hijack monitoring (ADR-019). |
| **`FR-SEC-03`** | Pure-JSON RBAC / ABAC & Server-Side Field Masking (D-93): Enforces hidden costPrice, profitMargin, bankIban, and audit logs strictly in backend serializers across all stacks. |
| **`FR-SEC-04`** | Permission Simulator ('What Can This User Do?'): Test any user/role's exact screen, action, and field visibility before saving permission changes. |
| **`FR-SEC-05`** | Immutable Hash-Chained ULID Audit Log: Tamper-evident record of every login, view of sensitive data, write, override, break-glass, AI draft, and MCP call. |
| **`FR-SEC-06`** | Break-Glass Emergency Override Protocol: Time-boxed emergency access firing non-dismissible Owner alerts and immutable red-flag audit entries. |
| **`FR-SEC-07`** | Separated Platform DR PITR vs Tenant Logical Restore (AM-43): Platform operators run full cluster PITR; Tenant Owners run previewed business_id-scoped logical export/restore. |
| **`FR-GHOST-01`** | Strict 3-Portal Separation: Cleanly isolates (1) User/Staff/Customer/Vendor Panels, (2) Delegated Regular Admin Panel, and (3) Owner-Only Super Ghost Control Plane. |
| **`FR-GHOST-02`** | Zero Footprint in Public & Admin JS Bundles: Regular frontend builds contain zero routes, links, strings, or JS chunks referencing the Super Ghost panel. |
| **`FR-GHOST-03`** | Zero-Enumeration 404 Masking: Unauthorized requests to Super Ghost return indistinguishable 404 Not Found (never 401/403 or login page reveal). |
| **`FR-GHOST-04`** | Cryptographic Hardware-Locked Owner Access: Requires FIDO2/WebAuthn Hardware Passkey + mTLS Client Certificate or Cloudflare Zero-Trust/VPN + short-lived rotating sessions. |
| **`FR-GHOST-05`** | Supreme Platform Customization & Admin Delegation: Super Ghost customizes global app structure, multi-tenant plans, DB engines, global AI/MCP kill switches, and delegates granular permissions to Regular Admins. |
| **`FR-KEY-01`** | Admin API Key, OAuth 2.1 & MCP Token Center (SCR-API-MCP-KEYS): Issue named API keys (hbc_live_...) and OAuth 2.1 clients with granular scopes, MCP tool whitelists, rate limits, IP allowlists, and expiry. |
| **`FR-KEY-02`** | One-Time Secret Display & Hashed Vault Storage: Plain API keys/secrets show exactly once on creation with 1-click copy and are stored exclusively as SHA-256/Argon2id hashes. |
| **`FR-KEY-03`** | Plug-and-Play MCP & SDK Config Generator: Outputs ready-to-paste JSON configs for Claude Desktop, Cursor, Custom MCP Clients, and Laravel/Node/.NET SDKs. |
| **`FR-KEY-04`** | Live Per-Key Telemetry, Zero-Downtime Rotation & Instant Kill: View real-time ULID call logs per API key, rotate keys safely, or revoke access in 1 click. |

## 22. UXE — Advanced Micro-Interactions, Inline Editing & DataGrid Controls (12 Features — NEW v5.0)

| Feature ID | Plain-English Feature Specification (1–2 Lines) |
| :--- | :--- |
| **`FR-UXE-01`** | Global Opt-In Right-Click Menu Engine: Contextual right-click menu on every table row, card, dashboard widget, tab, and canvas node (with opt-in toggle & native browser fallback on Shift+Right-Click). |
| **`FR-UXE-02`** | Google/ChatGPT-Style Settings Overlay System: Screen and module settings open in a clean centered/drawer overlay via Gear icon with live search and instant Auto-Save. |
| **`FR-UXE-03`** | Real Auto-Save Draft Engine Across All Forms: Every CrudModal and workspace form persists unsaved drafts automatically to Dexie 4 (and optional server draft) with Resume/Discard indicator. |
| **`FR-UXE-04`** | Per-Tab & Per-Route Scroll + Filter State Restoration: Switching tabs or routes restores exact scrollTop, search query, active filters, and expanded rows on return. |
| **`FR-UXE-05`** | Permission-Gated Inline Cell & Row Editing: Double-click or click-to-edit prices, quantities, statuses, or notes directly inside tables with optimistic save and Undo. |
| **`FR-UXE-06`** | Actionable Contact Popover (<ContactQuickBar>): Clicking any phone/email opens instant Call, WhatsApp (with pre-filled template), SMS, Email, and Copy options. |
| **`FR-UXE-07`** | Advanced TanStack Table v9 DataGrid: Column visibility toggle (incl. all marketplace price columns), drag-reorder, left/right pin, row grouping, sticky totals, density, and saved named views. |
| **`FR-UXE-08`** | Expandable Master-Detail Rows: Expand any invoice, PO, GRN, or demand row inline to view line items and quick actions without opening a separate page. |
| **`FR-UXE-09`** | Advanced Sticky Panel Scrolling: Multi-pane screens (POS, Demand Board, Agent Studio, Customer 360) keep headers, totals, and action bars anchored smoothly while scrolling. |
| **`FR-UXE-10`** | Consistent Collapse/Expand Controls Everywhere: Uniform collapsible sections and card groups remembered per user across sessions. |
| **`FR-UXE-11`** | Mobile-Native Ergonomics (Zero Clutter): Touch-first bottom sheets with half/full detents, swipe-to-dismiss, switchable Classic/Expandable bottom bars, and zero horizontal overflow. |
| **`FR-UXE-12`** | Zero-Regression Audit Fixes Built-In: Eliminates all 5 UX Flow Audit defects (broken EntityLink routes, swallowed /app/stock/* routes, raw <select>, unregistered dialogs, HbcInlineModal z-index conflicts). |
