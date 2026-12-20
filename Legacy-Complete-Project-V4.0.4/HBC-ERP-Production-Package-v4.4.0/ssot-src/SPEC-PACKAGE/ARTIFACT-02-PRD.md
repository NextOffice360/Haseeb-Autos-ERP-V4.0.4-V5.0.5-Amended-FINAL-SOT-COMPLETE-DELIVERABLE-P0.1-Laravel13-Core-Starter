# ARTIFACT 02 — Product Requirements Document (PRD)

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 02 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- "D-96" cited as terminology standard → in the canonical decision register D-96 = Mobile bottom-bar option (RAW-22); the terminology standard is governed by the 4-Mode Trilingual engine + SCR-CONFIG-TERMS; a dedicated decision ID must be ratified by the Owner (00-REGISTER D-6).
- Runtime pins: "Capacitor 8.6" → FRZ-08 pin "Capacitor 8.x latest (review pin 8.6.2)"; "Tauri 2.12" → FRZ-08 pin "Tauri 2.13.0" (released 2026-11-28).
- Stage-5 PRD supplements 05–08 (PRD-DEV/ISL/UXV/PLS-001) extend this PRD; the closed v3.2-SOT set is untouched.

---

ARTIFACT 02: PRODUCT REQUIREMENTS DOCUMENT (PRD)
2.1 ERP Ecosystem Transformation Matrix
Every capability discovered across Haseeb Autos ERP, Candela RMS, myPOS.pk/RetailPro, InstaMsgs, MintPOS, POS Pro v6.1, and Bagisto v2.5 is transformed into its exact architectural delivery channels:

Capability Domain	ERP Module	Plugin / Pack	Workflow Engine Component	Marketplace Addon	Mobile Feature (PWA / Capacitor)	Desktop Feature (Web / Tauri)	Browser Extension Feature (MV3)	AI Agent Feature
Shop Open/Close & Shift Cash Control	Sales / Finance	Core	Shift State Machine (CLOSED -> OPEN -> RECONCILED_CLOSED)	—	Mobile Shift Summary & Variance Approval	Blind PKR Denomination Counter + Dual-Printer Z-Report + Cash Drawer Kick	—	Cash Variance Agent (flags abnormal drops/shortages)
Unified Inventory & 5-Location Ledger	Inventory / Catalogue	Core + Auto-Parts Pack	Stock Reservation Expiry (7-day) & Transfer 2-Sided Approval	Multi-channel Stock Buffer Sync	Continuous Bulk Camera Scanner + Quick Adjust/Transfer	Sticky 21-Col Grid + 200ms Item 360° Drawer + Live Math Modals	Quick SKU Lookup Overlay	Inventory Intelligence, Dead Stock, Duplicate SKU, Stockout Watch
Counter POS & Split Payment	Sales	Core	Margin Floor Guard + Discount Step-Up Approval	—	Mobile Counter POS + Camera Bulk Scan	8-Tab Multi-Cart + F2–F10 Keymap + Offline TMP- Queue + Pole Display	—	Sales Analysis + Inline Counter Upsell/Alternate Suggester
Demand → Bulk PO → Auto-Load GRN	Demand / Purchasing	Core	9-Step Demand→Fulfilment & 8-Stage Physical GRN (#GE -> #GRN)	Supplier Portal ASN Sync	Mobile Demand Capture (Unlisted Part Photo) + GRN Tally	Unified PO/GRN Workspace + Landed Cost Allocator + OCR Split Review	Capture Competitor/Supplier Part URL into Demand	Reorder Agent + AI Bulk Multi-Vendor PO Splitter
Warehouse Operations (WMS)	Inventory / Delivery	Core	4-Stage Pipeline (Receive & Store -> Pick & Collect -> Verify, Pack & Label -> Dispatch & Ship)	Carrier Label API (TCS/Leopards/Trax/DEX)	Dedicated /wh/* App + Empty-Start 2-Col Pick Verification	Wave Picking Board + Packing Weight QC Bench	—	SLA Breach Agent (flags stalled pick/pack waves)
Field Sales & Supply Van Management	Field / Delivery	Core (Toggleable)	14-Step Van Custody Issue (#SIV+#GP, 0 revenue) + 10-Step Non-Silent EOD Settlement	Pluggable Map Provider Adapter (Google/OSM)	Dedicated /field/* & /driver/* Offline Apps + GPS Tracking + POD Photo	Route Planner + Live Fleet Map + Van Settlement Workbench	—	Route Profitability & Recovery Priority Agent
Promotions, Membership, Referral & Loyalty	Sales / Customers	Core	Concurrency-Safe JSON Promo Tree (SELECT FOR UPDATE) + 7-Day Commission Maturity & RMA Clawback	Storefront Coupon/Referral Sync	Digital JazzCash-Style QR Card + Apple/Google Wallet Pass	Visual Promo Builder + Simulator + Commission Slab Ledger	—	Dead-Stock Bundle & Promo Recommender
12-Output Visual Design Studios	Platform	Core Studio Engine	Template Publish/Version Workflow	—	Mobile QR Share & Preview	Interactive HTML5/SVG Canvas + ESC-POS/ZPL/A4 Compiler + Bulk Print Queue	—	AI Prompt-to-Template & Auto-Fit Label Generator
E-Commerce Storefront & 10-Channel Sync	Catalogue / Sales	WEB-STORE + Channel Connectors	#MP Strict Reserve (Zero Auto-PO) + Order Import Polling Backstop	Daraz, Shopify, WooCommerce, Amazon, eBay, TikTok, PakWheels, OLX, Meta	Mobile Storefront (/store) + My Garage Fitment Finder	Marketplace Control Tower + Live Fee/Tax/Margin Calculator (Daraz ~35%)	Competitor Price-Tracking Extension (Daraz/Amazon/Google live sync)	Competitor Watch & Price Anomaly Agents
Omnichannel Messenger & Helpdesk	Messaging	Core + WhatsApp/IG/Chatwoot Adapters	Visual Automation Canvas + 5 RAG Escalation Triggers + SLA Timers	WhatsApp Cloud API, Instagram DM, Telegram, SMS	Standalone Messenger PWA (/msg)	Record-Aware 💬 Drawer (Amber Internal vs. Blue Customer Lanes)	Messenger Browser Extension (live support & # record mentions)	RAG Support Bot + Governed Self-Learning KB
Accounting, Khata, PDC & Pakistan Tax	Finance	Core + Pakistan Country Pack	PDC Bounce → Khata Reopen + FBR/PRA/KPRA/SRB Fiscal Queue (24h offline / 72h lock)	FBR, PRA, KPRA, SRB, UAE FTA, JazzCash, EasyPaisa, Raast	Mobile Khata Collection & Expense Receipt Photo	4-Level COA (BS/P&L Notes) + Unpresented/Uncredited Bank Recon + GMROI	—	Financial Intelligence, Khata Risk, Fraud Detection
Multi-Tenant SaaS & Owner Power Panel	Platform	Module #1 (SaaS-Control)	10-Scope Config (Draft -> Preview -> Validate -> Publish -> Rollback) + 9-Step Controlled DB Migration	App Marketplace Registry (plugin.json)	Mobile Owner Approvals & Threat Alerts	Landlord /platform/* Panel + DB Switcher/Schema Intelligence + Device Trust	—	Reporting, Data Intelligence, Auto Research & Auto Fetch
2.2 Detailed Module Specifications (15 Core Domain Modules + SaaS & Studio Engines)
Every module adheres to the strict Laravel 13.x Modular Monolith boundary (Controller -> Action -> Service -> Repository -> Model) and communicates cross-module exclusively via public Service Interfaces and the Event Bus.

Module 01: Platform (Core OS, Tenancy, Power Panel, DB/Schema Intelligence, Studios, Security)
Responsibilities: Multi-tenant isolation (business_id), Hybrid Shared/Dedicated DB routing, 10-Scope Owner Power Panel (GLOBAL..RECORD), AccessPolicyConfig (ADR-012/013), Auto-Numbering & Serialization Engine, 12-Output Visual Design Studios, Universal Print/Export/Share Engine, Backup/Restore Hub (spatie/laravel-backup), Google Sheets Auto-Sync, Device Trust & Threat Monitor, Plugin/App Registry, SaaS Plans/Subscriptions (Business -> Plan -> PlanSubscribe), Schema Intelligence & 9-Step Controlled DB Migration Studio.

Entities: businesses, branches, users, roles, policy_versions, numbering_sequences, design_templates, print_audit_logs, devices, security_threats, audit_events, plugins, api_tokens, webhooks, subscription_plans, plan_subscriptions, db_connections, schema_migrations_plan, backup_jobs, sheet_sync_jobs.

Permissions: platform.power_panel.*, platform.policies.publish, platform.policies.rollback, platform.devices.approve, platform.devices.wipe, platform.db.switch, platform.db.migrate, platform.plugins.manage, platform.backup.restore, platform.saas.landlord.

APIs: /api/v1/auth/*, /api/v1/policy/*, /api/v1/power-panel/*, /api/v1/numbering/*, /api/v1/studios/*, /api/v1/devices/*, /api/v1/plugins/*, /api/v1/db-engine/*, /api/v1/backups/*, /api/v1/platform/*.

Events: PolicyPublished, DeviceEnrolled, DeviceRevoked, ThreatDetected, PluginInstalled, PluginDisabled, DatabaseMigrationCompleted, BackupCompleted, DocumentPrinted.

Hooks: beforePolicyPublish, afterTenantResolve, registerUiSlot, registerNumberingToken, registerDbAdapter.

Commands: PublishPolicyCommand, EnrollDeviceCommand, GenerateSequenceCommand, RunBackupCommand, ExecuteDbMigrationCommand.

Services: TenantContextService, PolicyEvaluationService, NumberingEngineService, DesignStudioCompilerService, SchemaIntelligenceService, ControlledMigrationService, DeviceAttestationService, BackupOrchestratorService.

UI Components: <HbcCoreOsShell/>, <PowerPanelDrawer/>, <UniversalOutputBar/>, <DesignStudioCanvas/>, <DirtyStatusBar/>, <ActionGuardModal/>, <ApprovalStepUpModal/>, <SettingsGearDrawer/>.

Reports: System Audit Trail, Print/Reprint Audit, Device Trust & Login Geo Report, SaaS Tenant Usage & Quota Report, Backup Integrity Log.

Notifications: Unapproved Device Login Alert, Impossible Travel/Hijack Freeze Alert, Policy Publish Digest, Backup Failure Alert, Quota Threshold Warning.

Settings: 10-Scope Overrides, Motion/Animation Sliders (0–100%), Typography Floors, 4 Themes × 8/17 Skins, Terminology Dictionary, Auto-Numbering Patterns, Retention Policies.

Jobs: ScheduledBackupJob, GoogleSheetsSyncJob, AuditHashChainSealJob, DeviceSessionPruneJob, AsyncExportStreamJob.

Webhooks: policy.published, device.revoked, security.threat_detected, plugin.state_changed, backup.completed.

Module 02: Catalogue (Products, Vehicle Fitment, Multi-Barcode, Pricing Tiers, Marketplace Pricing)
Responsibilities: 21 canonical POS product columns, multi-barcode aliases (5+ customer/OEM SKU codes), Vehicle Fitment (Make/Model/Year/Engine), Interchangeable/Alternate parts (Genuine vs. OEM vs. Aftermarket), Selling Units (Piece/Set/Box with conversion factors), Product Guardrails (not_for_discount, allow_price_change, allow_below_cost, blocked_for_sale, blocked_for_po), Weigh-scale PLU/tare (is_weighted, tare_weight), 14-column Multi-Tier & Marketplace Reverse Pricing Engine (Daraz ~35% FBM/FBD fees, Provincial GST 15%/16%, FBR Sec 6A WHT ATL/Non-ATL), Competitor Price Tracking feed, Bulk CSV/Excel Import (scientific-notation barcode protection).

Entities: products, product_barcodes, product_vehicle_fitments, product_alternatives, categories, brands, units, price_lists, product_prices, marketplace_fee_schedules, competitor_price_feeds, import_batches.

Permissions: catalogue.view, catalogue.create, catalogue.edit, catalogue.delete, catalogue.view_cost_margin (Hidden Sensitive Field), catalogue.bulk_price, catalogue.import_export, catalogue.override_guardrails.

APIs: /api/v1/products/*, /api/v1/fitment/*, /api/v1/pricing/calculate, /api/v1/pricing/marketplace-margin, /api/v1/competitor-prices/*, /api/v1/imports/*.

Events: ProductCreated, ProductPriceChanged, CompetitorPriceUndercut, ImportBatchCompleted, DuplicateSkuDetected.

Hooks: beforePriceCalculate, afterProductSave, resolveProductAlternatives.

Commands: CreateProductCommand, BulkUpdatePriceCommand, CalculateMarketplaceMarginCommand, ImportCatalogueCsvCommand.

Services: CatalogueService, PricingEngineService, MarketplaceFeeCalculatorService, FitmentSearchService, DuplicateReviewService.

UI Components: <Product360Drawer/>, <MarketplaceMarginCalculator/>, <FitmentFinderWidget/>, <SearchableMultiSelect/>, <DedicatedBulkScanner/>, <QrBarcodeActionBar/>.

Reports: Price List Export (per tier/channel), Margin & Profitability by Brand/Category, Competitor Undercut Report, Duplicate SKU Audit, Zero-Cost/Pricing Anomaly Report.

Notifications: Competitor Undercut Alert, Margin Floor Breach Alert, Bulk Import Completion Summary.

Settings: Default Margin Floors, Marketplace Fee Schedules (live-updated), Custom Attribute JSON Schemas, Auto-SKU Pattern.

Jobs: ProcessCsvImportJob, SyncMarketplaceCatalogJob, RecalculateChannelMarginsJob, GenerateTenantSitemapJob.

Webhooks: product.created, product.updated, product.price_changed, competitor.undercut_detected.

Module 03: Inventory (5-Location Unified Stock Ledger, Adjustments, Transfers, Counts, WMS, Lots/Expiry)
Responsibilities: Single Source of Truth immutable stock_movements ledger across 5 logical stock locations (MAIN_WAREHOUSE, RETAIL_COUNTER, VAN_ROUTE_STOCK, PACKING_DISPATCH, QUARANTINE_DAMAGED), 6 quantity buckets (on_hand, reserved, incoming, in_transit, quarantine, available), Rack/Shelf/Bin hierarchy (A-04-B-12), Weighted Average Costing (WAC) + FIFO/FEFO/LIFO batch/lot tracking, 7-day expiring reservations, 2-sided Branch Transfers with short-receipt handling, Blind Stock Counts with freeze, Math-Verified Adjustments, Customer Stock Holds, Missed-Sale tracking, and 4-stage Warehouse Execution (Receive & Store -> Pick & Collect -> Verify, Pack & Label -> Dispatch & Ship) with Empty-Start Two-Column Verification Gate.

Entities: warehouses, storage_bins, stock_levels, stock_movements, stock_batches, stock_reservations, stock_adjustments, stock_transfers, stock_counts, wh_pick_waves, wh_pack_sessions, product_holds, missed_sales, warranty_serials.

Permissions: inventory.view, inventory.adjust, inventory.transfer.create, inventory.transfer.receive, inventory.count.approve, inventory.negative_override (Manager Step-Up), inventory.view_cost_margin (Hidden Sensitive Field), warehouse.pick, warehouse.pack, warehouse.override_short_pick.

APIs: /api/v1/inventory/stock, /api/v1/inventory/movements, /api/v1/inventory/adjustments, /api/v1/inventory/transfers, /api/v1/inventory/counts, /api/v1/warehouse/waves/*, /api/v1/warehouse/pack/*.

Events: StockAdjusted, StockTransferred, StockBelowReorder, StockOutDetected, BatchExpiringSoon, PickWaveCompleted, PackSessionVerified.

Hooks: beforeStockMutate, afterStockMovement, onReservationExpire.

Commands: AdjustStockCommand, DispatchTransferCommand, ReceiveTransferCommand, PostBlindCountCommand, VerifyPickLineCommand.

Services: InventoryLedgerService, ReservationService, CostingEngineService, WarehouseExecutionService, ExpiryComplianceService.

UI Components: <InventoryHealthBar/>, <Item360Drawer/>, <StockAdjustModal/>, <StockTransferModal/>, <TwoColumnPickGate/>, <PackQcBench/>.

Reports: Branch-Wise Stock Valuation, Stock Ledger Card, Slow/Dead Stock (>120d), GMROI (Gross Margin Return on Investment), Expiry/Lot Aging, Transfer In-Transit & Shortages, Blind Count Variance, Missed Sales Analysis.

Notifications: Out-of-Stock / Low-Stock Alert, Batch Expiry Warning (30/60/90d), Transfer Dispatched/Short-Received Alert, Negative Stock Override Alert.

Settings: Negative Stock Policy, Default Costing Method (WAC/FIFO/FEFO), Reservation Expiry Hours (default 168h), Channel Stock Buffers, Mandatory Reason Codes.

Jobs: ExpireStockReservationsJob, ComputeStockHealthRollupJob, ScanExpiringBatchesJob, ComputeGmroiJob.

Webhooks: stock.level_changed, stock.out_of_stock, transfer.dispatched, transfer.received, warehouse.packed.

Module 04: Sales (Counter POS, Shop Gate, Multi-Cart, Promotions, Referrals, Returns/RMA, Storefront & Marketplace Orders)
Responsibilities: Hardened Shop/Branch/Shift Open/Close Gate (SCR-SHOP-GATE, SCR-SHOP-SUMMARY), 8-tab simultaneous Multi-Cart POS + Multi-Customer Batch Invoicing, F2–F10 remappable keyboard map (3*CODE scan prefix), Last-Sold-Price per customer pill, 1-click Alternate Parts lookup, Hold/Park Bill (F6), Split Payment (Cash + Card + Bank/Raast + JazzCash + EasyPaisa + Khata + Gift Card), Offline O1 TMP- provisional billing & idempotent sync, Deleted Cart-Line anti-theft log (pos_deleted_line_logs), No-Sale Drawer Open log (drawer_log), Cash Drops/Skimming, Promotions Engine (Time/Happy-Hour, Role/Dealer/Mechanic, BOGO/Bundles, Qty Slabs, Margin Floor Guard, SELECT FOR UPDATE coupon locks), Mechanic Referral QR & 7-day Commission Maturity + RMA Clawback, 4 Separate Return/RMA Channels (Return & Inspection), Unified 10-Channel Order Hub (#SO & #MP isolated), and Standalone WEB-STORE Checkout API.

Entities: shop_sessions, shop_session_counts, cash_drops, drawer_logs, sales_orders, sales_invoices, sales_invoice_lines, pos_held_carts, pos_deleted_line_logs, promotions, promotion_rules, coupons, coupon_redemptions, return_authorizations, rma_inspections, salesperson_commission_slabs, referral_commissions, gift_cards.

Permissions: pos.open_close_shift, pos.sell, pos.edit_price, pos.edit_discount, pos.override_discount_ceiling (Step-Up), pos.void_invoice, pos.cash_drop, pos.open_drawer_no_sale, pos.view_deleted_lines, promotions.manage, promotions.override_margin_floor, rma.inspect, rma.approve_refund.

APIs: /api/v1/shop-sessions/*, /api/v1/pos/sales, /api/v1/pos/holds, /api/v1/pos/deleted-lines, /api/v1/sales/orders, /api/v1/sales/invoices, /api/v1/promotions/*, /api/v1/returns/*, /api/v1/store/cart/*, /api/v1/store/checkout.

Events: ShopSessionOpened, ShopSessionClosed, SaleCompleted, InvoiceVoided, CartLineDeleted, HoldBillRemoved, CashDropRecorded, RmaCompleted, ReferralCommissionAccrued, ReferralCommissionClawedBack.

Hooks: beforeCheckoutCommit, evaluatePromotions, afterInvoicePosted, onRmaRestock.

Commands: OpenShopSessionCommand, CloseShopSessionBlindCommand, CommitPosSaleCommand, VoidInvoiceCommand, ProcessRmaInspectionCommand.

Services: ShopSessionGateService, PosCheckoutService, PromotionsEvaluatorService, CommissionClawbackService, RmaService, StorefrontCartService.

UI Components: <ShopGateOverlay/>, <ShiftSummaryDashboard/>, <PosMultiCartTerminal/>, <SplitPaymentModal/>, <PromotionRuleBuilder/>, <RmaInspectionDrawer/>.

Reports: Daily Z-Report / Shift Reconciliation, Hourly/Branch/Cashier Sales, Deleted Cart-Line & Void Anti-Theft Report, Hold Bill Removal Log, Promotion ROI & Coupon Redemption, Mechanic Referral & Salesperson Commission Slabs, Item-Wise Profit, RMA & Defect Rate Report.

Notifications: Manager Open-Shop Request, Cash Variance Alert, Deleted Line / Hold Bill Removal Alert, High Discount Override Alert, Commission Matured WhatsApp Notice.

Settings: PKR Variance Tolerance, POS Keymap, Margin Floor Guard, Commission Maturity Days (default 7), Dual-Printer Terminal Profiles, Offline O1 Limits, Promo Stacking Rules.

Jobs: MatureReferralCommissionsJob, SyncMarketplaceOrdersJob, FiscalizeOfflineQueueJob, ExpireGiftCardsJob.

Webhooks: sale.completed, sale.voided, shift.closed, rma.approved, order.status_changed.

Module 05: Demand (Flexible Multi-Item Customer Demand & Sourcing Pipeline)
Responsibilities: Unlimited multi-item Customer Demand (#CD) supporting both existing catalog multi-select and unlisted custom parts (part name, vehicle make/model/year, photo, target price, Bayana advance receipt), zero immediate stock deduction, 9-step Demand-to-Fulfilment lifecycle, 1-click selection of multiple open demands into AI-grouped Bulk Multi-Vendor POs (≤4 clicks for 3 demands → 1 PO), partial delivery tracking (open until deliveredQty >= requiredQty), and bilingual WhatsApp/SMS arrival notification preparation.

Entities: customer_demands, customer_demand_lines, demand_sourcing_links, demand_notifications.

Permissions: demand.view, demand.create, demand.edit, demand.convert_to_po, demand.cancel, demand.notify_arrival.

APIs: /api/v1/demands/*, /api/v1/demands/bulk-convert-po, /api/v1/demands/{id}/notify-arrival.

Events: DemandCreated, DemandLinkedToPo, DemandStockArrived, DemandFulfilled, DemandCancelled.

Hooks: onGrnReceivedCheckDemands, prepareArrivalMessage.

Commands: CreateMultiItemDemandCommand, BulkConvertDemandsToPoCommand, MarkDemandArrivedCommand.

Services: CustomerDemandService, DemandToPoClusterService, ArrivalNotificationService.

UI Components: <MultiItemDemandForm/>, <DemandSourcingBoard/>, <ArrivalNotifyDrawer/>.

Reports: Open Demands Aging, Unfulfilled/Lost Demands, Demand-to-PO Conversion Speed, Top Requested Unlisted Parts.

Notifications: Customer Arrival Alert (WhatsApp/SMS EN+UR), Procurement Aging Reminder (>48h unsourced).

Settings: Default Bayana Advance %, Auto-Allocate on GRN Toggle, Arrival Message Templates.

Jobs: CheckStaleDemandsJob, AutoMatchArrivedGrnToDemandsJob.

Webhooks: demand.created, demand.arrived, demand.fulfilled.

Module 06: Purchasing & Module 07: Vendor (Unified PO → 8-Stage GRN, Landed Cost, 3-Way Match, Supplier Portal)
Responsibilities: Cohesive single-workspace Purchasing lifecycle (SCR-PUR-WORKSPACE): Multi-product PO creation with continuous barcode/QR scan, inline last-purchase-price delta badge (+4.2%), in-transit PO/Transfer qty visibility, PO Budget Limits, Supplier Free Schemes (bonus_qty "12+1 free"), Sub-Supplier → Main Supplier rollup, Supplier WHT %, 8-Stage Physical Warehouse GRN (#GE Gate Entry → Receiving Bay → Physical Tally → Good/Quarantine-Damaged/Short/Excess → Landed Cost Allocation [Freight + Loading + Other] → Supervisor Posting & WAC update → Bin Putaway), 3-Way Match (PO vs. GRN vs. Supplier Bill via Hybrid OCR), Purchase Returns, and B2B Self-Service Supplier Portal (/vendor/* for PO acceptance, ASN dispatch notices, invoice upload, and price proposals).

Entities: suppliers, purchase_requisitions, purchase_orders, purchase_order_lines, gate_entries, goods_receipts, goods_receipt_lines, landed_cost_allocations, supplier_bills, purchase_returns, supplier_asns, po_budget_limits.

Permissions: purchasing.po.create, purchasing.po.approve (tiered by po_approval_limit), purchasing.grn.receive, purchasing.grn.post, purchasing.landed_cost, purchasing.return, vendor_portal.submit_asn, vendor_portal.propose_price.

APIs: /api/v1/suppliers/*, /api/v1/purchase-orders/*, /api/v1/gate-entries/*, /api/v1/grns/*, /api/v1/supplier-bills/*, /api/v1/vendor-portal/*.

Events: PoCreated, PoApproved, GateEntryLogged, GrnPosted, LandedCostAllocated, SupplierPriceDeltaAlert, AsnSubmitted.

Hooks: beforePoApproveBudgetCheck, afterGrnPostUpdateWac, onSupplierPriceChange.

Commands: CreatePurchaseOrderCommand, ApprovePoCommand, PostPhysicalGrnCommand, AllocateLandedCostCommand, SubmitVendorAsnCommand.

Services: ProcurementService, GrnAutoLoadService, LandedCostAllocatorService, ThreeWayMatchService, SupplierScorecardService.

UI Components: <UnifiedProcurementWorkspace/>, <GrnAutoLoadGrid/>, <LandedCostDrawer/>, <OcrSplitReviewDrawer/>, <VendorPortalShell/>.

Reports: Open POs & Expected Arrivals, GRN Variance (Short/Damaged/Excess), Supplier Scorecard (OTIF & Quality), Landed Cost Impact, 3-Way Match Exceptions, Supplier WHT Summary.

Notifications: PO Approval Request, Price Hike Alert (>5% vs. last PO), ASN Dispatched, GRN Discrepancy Notice to Supplier.

Settings: PO Approval Thresholds, Budget Enforcement Mode, Default Landed Cost Allocation Basis (Value vs. Quantity vs. Weight), Mandatory Gate Entry Toggle.

Jobs: ComputeSupplierScorecardsJob, AlertOverduePosJob, ProcessOcrSupplierBillJob.

Webhooks: po.approved, grn.posted, supplier_bill.matched, vendor.asn_submitted.

Module 08: Customers (CRM, 360° Khata Profile, Credit Limits, Membership/Referral/Loyalty/Gift Cards)
Responsibilities: Customer & Dealer 360° profile (≤15s quick-create), Wholesale/Dealer vs. Retail vs. Mechanic segments, Credit Limits & Step-Up Override Approval, Bilingual Khata Statements, Reorder History, Membership/Referral/Loyalty/Gift Card issuance & digital QR Wallet passes, Periodic Purchase/Qty Discount Abuse Caps, Birthday Double-Points, CRM Leads/Pipeline/Deals/Tasks, and Customer Portal (/account).

Entities: customers, customer_contacts, customer_vehicles (My Garage), membership_cards, loyalty_ledgers, crm_leads, crm_deals, crm_tasks.

Permissions: customers.view, customers.create, customers.edit, customers.credit_limit.edit, customers.credit_override, customers.cards.issue, crm.manage.

APIs: /api/v1/customers/*, /api/v1/customers/{id}/statement, /api/v1/membership-cards/*, /api/v1/loyalty/*, /api/v1/crm/*.

Events: CustomerCreated, CreditLimitBreached, MembershipCardIssued, LoyaltyPointsEarned, DealWon.

Hooks: beforeSaleCheckCreditLimit, afterSaleAccrueLoyalty.

Commands: QuickCreateCustomerCommand, IssueMembershipCardCommand, OverrideCreditLimitCommand.

Services: Customer360Service, CreditControlService, MembershipReferralService, LoyaltyEngineService.

UI Components: <Customer360Drawer/>, <ContactActionPopover/>, <CardDesignerModal/>, <KhataStatementViewer/>.

Reports: Customer Khata Aging (0–30 / 31–60 / 61–90 / 90+ days), Credit Utilization & Overdue, Mechanic Referral Leaderboard, Loyalty Liability, Dormant Dealers.

Notifications: Credit Limit Warning, Overdue Khata Reminder (WhatsApp/SMS), Birthday Promo, Statement Share.

Settings: Default Credit Days, Loyalty Earn/Burn Rates, Referral Commission %, Auto-Block Overdue Threshold.

Jobs: EvaluateCustomerAgingJob, SendScheduledKhataRemindersJob, ExpireLoyaltyPointsJob.

Webhooks: customer.created, customer.credit_breached, membership.issued.

Module 09: Field & Module 10: Delivery (Supply Van Management, Routes, GPS/Maps, POD, EOD Reconciliation)
Responsibilities: Complete Field Sales & Supply Van Management inside the Modular Monolith: Fleet & Vehicle Master, Route Planning & Customer Visit Schedules, 14-step / 5-state Warehouse-to-Van Issuance (requested ≠ reserved ≠ picked ≠ packed ≠ issued via #SIV + #DC + #GP, strictly custody transfer wh -> van-01 with 0 revenue at issue), Customer-Wise Picking & Packing Slips (zero cross-customer mixing), 9-state Visit & Order Lifecycle, Configurable Van vs. Warehouse Fulfillment, Multi-Invoice Collections & Recoveries, Quarantine-First Field Returns/Damages/Expiry with photo evidence, Route Expenses (Fuel, Maintenance, Tolls, Loading) & True Route Profitability, Pluggable Map Provider Adapter (Google Maps + OpenStreetMap/MapLibre/PMTiles offline tiles), Live GPS Breadcrumbs (Capacitor native background tracking), Driver POD (Photo/Signature/COD Handover), and 10-Step Non-Silent End-of-Day Van Settlement (Expected = Opening + Issued + Received - Sold + Returned - Damaged - Expired ± Transfers; discrepancy locked into immutable #DS).

Entities: vehicles, routes, route_stops, van_sessions, van_requisitions, van_issues, gate_passes, field_visits, field_collections, field_damages, route_expenses, gps_telemetry, delivery_challans, delivery_pods, van_eod_settlements.

Permissions: field.route.manage, field.van.issue, field.visit.execute, field.collection.record, field.expense.approve, field.eod.reconcile, field.eod.approve_discrepancy, delivery.dispatch, delivery.pod.capture, gps.view_live.

APIs: /api/v1/field/routes/*, /api/v1/field/van-sessions/*, /api/v1/field/visits/*, /api/v1/field/collections/*, /api/v1/field/damages/*, /api/v1/field/expenses/*, /api/v1/field/eod-settlement/*, /api/v1/delivery/challans/*, /api/v1/gps/ping.

Events: VanStockIssued, FieldVisitCompleted, FieldCollectionRecorded, FieldDamageReported, RouteDeviationDetected, PodCaptured, VanEodSettled, VanShortageFlagged.

Hooks: resolveFulfillmentSource, validateVanEodFormula, mapProviderGeocode.

Commands: IssueVanStockCommand, CompleteFieldVisitCommand, RecordFieldRecoveryCommand, SubmitVanEodSettlementCommand, CaptureDeliveryPodCommand.

Services: RouteManagementService, VanCustodyService, FieldRecoveryService, RouteProfitabilityService, MapAdapterService, VanEodReconciliationService.

UI Components: <FieldMobileDashboard/>, <CustomerVisitSheet/>, <VanIssuanceBoard/>, <LiveFleetMapWidget/>, <VanEodSettlementWorkbench/>, <DriverPodCapture/>.

Reports: Daily Route Performance, Missed Visits & Deviations, Van-Wise Stock Movement & Discrepancies, Daily Field Collections & Recoveries, Route Expenses & True Route Profitability, Order-to-Delivery OTIF, Return & Damage Rates, Vehicle Utilization.

Notifications: Route Deviation Alert, Van Shortage Investigation Alert, Expense Limit Breach, Customer Delivery ETA/POD Notice.

Settings: GPS Ping Interval, Geo-Fence Radius, Expense Auto-Approval Cap, Default Fulfillment Source (Van vs. Warehouse), Map Provider Selection.

Jobs: ProcessGpsBreadcrumbsJob, DetectRouteDeviationsJob, ComputeRouteProfitabilityJob.

Webhooks: van.issued, van.eod_settled, delivery.pod_captured, field.collection_recorded.

Module 11: Finance (Double-Entry Accounting, 4-Level COA, Bank Recon, PDC, Multi-Authority Tax, Petty Cash)
Responsibilities: Strict Double-Entry General Ledger (SUM(debit) == SUM(credit)), 4-Level Chart of Accounts (Main -> Sub -> SubSub -> SubSubDetail with Balance Sheet & P&L Note IDs), Automated Journal Posting from POS/GRN/Returns/Expenses/Collections, Bank Reconciliation (LedgerBalance + UnPresented - UnCredited = BankBalance), Post-Dated Cheques (PDC) lifecycle with automatic Bounce → Khata Balance Reopen, Shift Petty Cash & Expense Approvals, 7-Currency FX Display Widget + Foreign PO Exchange Rate Capture, and Pluggable Multi-Authority Tax Engine (FBR Digital Invoicing & POS, PRA, KPRA, SRB, UAE FTA, PCT/HS codes, differential Cash vs. Card tax rates, FBR Sec 6A WHT ATL/Non-ATL, 24h offline fiscal queue, 72h amend/cancel lock).

Entities: coa_accounts, fiscal_years, journal_entries, journal_lines, payments, pdc_cheques, bank_accounts, bank_reconciliations, expenses, tax_authorities, fiscal_queue, currency_rates.

Permissions: finance.coa.manage, finance.journal.post, finance.journal.reverse, finance.bank_recon, finance.pdc.manage, finance.expense.approve, finance.tax.configure, finance.reports.view.

APIs: /api/v1/finance/coa/*, /api/v1/finance/journals/*, /api/v1/finance/payments/*, /api/v1/finance/pdc/*, /api/v1/finance/bank-recon/*, /api/v1/finance/expenses/*, /api/v1/tax/fiscal-queue/*.

Events: JournalPosted, PaymentReceived, PdcCleared, PdcBounced, FiscalInvoiceCleared, FiscalInvoiceRejected, ExpenseApproved.

Hooks: beforeJournalPostBalanceCheck, onPdcBounceReopenKhata, resolveTaxAuthorityAdapter.

Commands: PostJournalEntryCommand, ClearPdcCommand, BouncePdcCommand, SubmitFiscalInvoiceCommand, ReconcileBankStatementCommand.

Services: DoubleEntryLedgerService, BankReconciliationService, PdcLifecycleService, MultiAuthorityFiscalService, FxRateService.

UI Components: <CoaTreeGrid/>, <JournalVoucherModal/>, <PdcTrackerBoard/>, <BankReconWorkbench/>, <FiscalQueueConsole/>, <CurrencyWidget/>.

Reports: Trial Balance (Branch & Cost-Center), Profit & Loss (Note-Mapped), Balance Sheet (Note-Mapped), Cash Flow Statement, General Ledger, Aged Receivables/Payables, Bank Reconciliation Statement, PDC Maturity & Bounce Log, GST-03 / FBR / PRA / KPRA / SRB Tax Returns, Supplier WHT Certificate Log.

Notifications: PDC Due in 48h Alert, PDC Bounced Alert, Fiscal Rejection Exception Alert, Expense Approval Pending.

Settings: Fiscal Year Dates, Base Currency (PKR), Tax Authority Credentials (encrypted vault), ATL/Non-ATL WHT Rates, Auto-Post Journal Rules.

Jobs: DrainFiscalQueueJob, AlertMaturingPdcsJob, FetchDailyFxRatesJob, CloseFiscalPeriodRollupJob.

Webhooks: journal.posted, pdc.bounced, fiscal.cleared, fiscal.rejected.

Module 12: Messaging (3-Mode Contextual Messenger, Helpdesk, Visual Automation, Omnichannel)
Responsibilities: Self-hosted, open-source hybrid Messenger running in 3 modes (ERP Module, Standalone PWA /msg, Browser Extension) with strict Amber Internal-Only vs. Blue External Customer/Supplier serializer lane isolation; Record-Aware 💬 triggers on every screen/row (# searchable mention of PO/SO/Invoice/SKU); Omnichannel connectors (Meta WhatsApp Cloud API, Instagram Messaging API, Telegram, SMS, Email, optional Chatwoot adapter); WhatsApp Template Approval Workflow; Broadcast Campaigns with opt-in consent & 24-hour window rules; Visual Automation Canvas & stateful run engine; SLA timers & escalation; Cheapest-Channel Notification Ladder (in-app -> push -> SMS -> WhatsApp) with monthly budget caps and honest sent/delivered/read states.

Entities: conversations, messages, internal_notes, tickets, sla_policies, whatsapp_templates, broadcast_campaigns, automation_flows, automation_runs, notification_logs.

Permissions: messaging.inbox.view, messaging.reply_external, messaging.internal_note, messaging.broadcast.send, messaging.templates.manage, messaging.automation.publish, messaging.sla.configure.

APIs: /api/v1/messaging/conversations/*, /api/v1/messaging/tickets/*, /api/v1/messaging/templates/*, /api/v1/messaging/broadcasts/*, /api/v1/automations/*, /api/v1/notifications/*.

Events: MessageReceived, InternalNoteAdded, TicketSlaBreached, BroadcastSent, AutomationRunCompleted, RagEscalationTriggered.

Hooks: beforeSerializeMessageStripInternal, onInboundChannelWebhook, evaluateAutomationTrigger.

Commands: SendMessageCommand, AddInternalNoteCommand, TriggerAutomationFlowCommand, LaunchBroadcastCommand.

Services: OmnichannelMessengerService, LaneIsolationSerializer, VisualAutomationEngine, NotificationLadderService, SlaMonitorService.

UI Components: <ContextualDiscussDrawer/>, <OmnichannelInbox/>, <RecordMentionPicker/>, <VisualAutomationCanvas/>, <TemplateApprovalGrid/>.

Reports: SLA Response & Resolution Compliance, Agent Workload, Broadcast Delivery & Cost Ledger, Escalation Root-Cause Analysis.

Notifications: @mention Internal Ping, SLA Breach Escalation, New Customer Inbound Message, Monthly SMS/WA Budget Cap Warning.

Settings: Channel Ladder Priority, Quiet Hours, Monthly Channel Budget Caps, SLA Matrix, WhatsApp/IG API Vault Tokens.

Jobs: ProcessAutomationStepJob, DispatchBroadcastBatchJob, EvaluateSlaBreachesJob, SyncWhatsappTemplateStatusJob.

Webhooks: message.received, ticket.sla_breached, broadcast.completed.

Module 13: AI (Embedded 17-Touchpoint AI, 15-Agent Control Center, 4-Step Zero-Cost Chain, 3-Tier Hybrid OCR, Self-Learning KB)
Responsibilities: Embedded inline ✨ AI across 5 UI containers (Inline Field Popover, Row Popup, AI Drawer, AI Side Panel, AI Chat Window) and 17 operational touchpoints; 4-Step Zero-Cost-First Execution Chain (Step 1: Local Rule/Vector DB → Step 2: In-Browser WebLLM/WASM → Step 3: Branch/VPS Ollama → Step 4: Optional Budget-Capped Cloud [OpenAI/Claude/Cohere/OpenRouter]); 15 Specialized Orchestrated Agents managed in SCR-AI-CONTROL with L0–L4 autonomy, per-agent model selection, RBAC scopes, PKR caps, and global kill switch; 3-Tier Self-Owned Hybrid OCR (Tier A Tesseract.js WASM → Tier B PaddleOCR PP-StructureV3/PP-OCRv6 → Tier C Qwen3-VL / PaddleOCR-VL-1.8 for Urdu/handwritten chits) with bounding-box confidence review (≥90% green, 70–89% amber, <70% red); Local whisper.cpp WASM voice-to-order with L-40 visual confirm; Governed Self-Learning KB (resolved tickets/chats → staging queue → Owner approval); RAG confidence scoring + 5 escalation triggers + source citations; ERP MCP Server & A2A handoffs.

Entities: ai_agents, ai_agent_runs, ai_drafts, ai_kb_documents, ai_kb_staging_queue, ai_token_ledgers, ocr_jobs, ocr_extractions, ai_prompt_policies.

Permissions: ai.use_inline, ai.approve_draft, ai.agents.configure, ai.agents.kill_switch, ai.kb.approve, ai.ocr.scan, ai.budget.manage (strictly never widens user's underlying ERP RBAC permissions).

APIs: /api/v1/ai/invoke, /api/v1/ai/agents/*, /api/v1/ai/drafts/*, /api/v1/ai/kb/*, /api/v1/ocr/extract, /api/v1/mcp/tools/*.

Events: AiDraftGenerated, AiDraftApproved, AiBudgetCapHit, OcrExtractionCompleted, KbEntryProposed, AgentAnomalyFlagged.

Hooks: beforeAiContextBuildMaskSensitive, afterAiDraftApproveApply, onRagLowConfidenceEscalate.

Commands: InvokeContextualAiCommand, RunAgentCycleCommand, ApproveAiDraftCommand, ExtractDocumentOcrCommand, PromoteKbStagingCommand.

Services: ZeroCostAiRouterService, AgentOrchestratorService, ErpMcpServerService, HybridOcrPipelineService, SelfLearningKbService, PromptInjectionGuardService.

UI Components: <InlineAiTrigger/>, <ContextualAiModal/>, <AiControlTower/>, <OcrSplitReviewDrawer/>, <KbApprovalQueue/>, <VoiceConfirmSheet/>.

Reports: AI Token & Cost Ledger, Agent Accuracy & Approval Rate, OCR Confidence & Manual Correction Rate, KB Self-Learning Growth.

Notifications: Agent Critical Anomaly (Fraud/Cash Variance/Stockout), AI Monthly Budget 80%/100% Cap, KB Staging Items Ready for Review.

Settings: Provider Priority Chain, Per-Agent Autonomy (L0–L4), Per-Agent Model & Schedule, Monthly Token/PKR Caps, RAG Confidence Threshold, Escalation Rules.

Jobs: ScheduledAgentRunJob, IndexVectorKbJob, ProcessHybridOcrJob, DistillResolvedTicketsToKbJob.

Webhooks: ai.anomaly_detected, ai.draft_created, ocr.completed.

Module 14: Reporting (100+ Parameterized Reports, OpenRouter-Style BI, Automated Multi-Channel Delivery)
Responsibilities: 100+ parameterized operational, financial, route, van, inventory, and tax reports (zero hardcoded ALTER VIEW mutations); rollup-backed dashboards (≤250ms p95 at 500k invoices); OpenRouter-inspired stacked BI charts (Top-9 + Others, Absolute/Percentage toggle, accessible D-83 table fallback, "✨ Ask This Chart"); Async OpenSpout streaming exports (>5k rows, O(1) memory, 7-day signed links); Scheduled Auto-Reporting (SCR-REP-AUTO) to WhatsApp, SMS, Email, In-App Messenger, and Google Sheets Auto-Sync; 5-element mandatory report header.

Entities: report_definitions, saved_reports, report_schedules, report_export_jobs, kpi_rollups_daily.

Permissions: reports.view_operational, reports.view_financial, reports.view_profit_margin (Hidden Sensitive Field), reports.builder.create, reports.schedule.manage, reports.export_bulk.

APIs: /api/v1/reports/catalog, /api/v1/reports/{key}/run, /api/v1/reports/exports, /api/v1/reports/schedules, /api/v1/analytics/bi/*.

Events: ReportExportReady, ScheduledReportDispatched, RollupRefreshed.

Hooks: applyReportRoleMasking, formatReportStyledText.

Commands: RunParameterizedReportCommand, QueueAsyncExportCommand, DispatchScheduledReportCommand.

Services: ReportQueryEngineService, StreamingExportService, AutoReportingSchedulerService, BiRollupService.

UI Components: <ReportWorkspace/>, <OpenRouterBiChart/>, <RadialGaugeWidget/>, <SegmentedBarWidget/>, <ScheduleReportModal/>.

Reports: Hosts all 100+ catalog reports across Sales, Inventory, Purchasing, Khata, Field Vans, Warehouse, Tax, AI, and Security.

Notifications: Async Export Download Ready, Scheduled Owner Morning/Closing Brief, Anomaly Alert Attachment.

Settings: Default Export Format, Quiet Hours, Google Sheet Target IDs, Rollup Refresh Cadence.

Jobs: RefreshDailyKpiRollupsJob, RunScheduledReportsJob, StreamLargeExportJob.

Webhooks: report.export_ready, report.scheduled_sent.

Module 15: Localisation (4-Mode Trilingual Engine, RTL, Terminology Dictionary, Country Packs)
Responsibilities: 4-Mode Trilingual rendering (English, Urdu Nastaliq RTL, English + Urdu Bilingual, Roman Urdu), <bdi dir="ltr"> + tabular-nums isolation for SKUs/phones/dates/PKR, Urdu/Roman Urdu search normalization (filter, fltr, فلٹر), Tenant-editable Terminology Dictionary (SCR-CONFIG-TERMS), 9 additive i18n tables, and Country Pack localization hooks.

Entities: locales, translations, tenant_terminology_overrides, search_normalizations, country_packs.

Permissions: localisation.terms.edit, localisation.locales.manage.

APIs: /api/v1/i18n/bundle/{locale}, /api/v1/i18n/terminology.

Events: TerminologyUpdated, LocalePackActivated.

Hooks: normalizeSearchQuery, resolveUiLabel.

Commands: UpdateTenantTerminologyCommand, PublishTranslationBundleCommand.

Services: LocalizationService, RomanUrduNormalizerService, TerminologyDictionaryService.

UI Components: <LanguageModeSwitcher/>, <BdiLtrValue/>, <TerminologyEditorGrid/>.

Reports: Missing Translation Coverage Report.

Notifications: —

Settings: Active Default Language Mode, Branch Language Override, Custom Role/Business Labels.

Jobs: CompileI18nBundlesJob.

Webhooks: i18n.terminology_updated.

2.3 Complete 195-Screen Register (103 Families) + v3.3.5 Additions
All 195 canonical screens from 03-Frontend-PRD plus v3.3.5 / Stage 1 additions are preserved 100% intact:

Core Shell & Dashboards (10): SCR-SHELL, SCR-SEARCH (/search), SCR-CMD, SCR-NOTIF, SCR-LOGIN (/login), SCR-DASH (/app), SCR-DASH-ROLE (/app/home/{role}), SCR-MYWORK (/app/my-work), SCR-SCAN (/scan), SCR-ANALYTICS (/app/analytics).

POS, Counter & Shop Gate (12): SCR-SHOP-GATE, SCR-SHOP-SUMMARY, SCR-POS (/pos), SCR-POS-CHOOSER (/pos/chooser), SCR-POS-CUSTOMER (/pos/customer), SCR-POS-DEMANDS (/pos/demands), SCR-POS-HELD (/pos/held), SCR-POS-PAY (/pos/pay), SCR-POS-RECEIPT (/pos/receipt/{invoiceId}), SCR-CASH (/pos/session), SCR-RETURN (/app/returns, /pos/returns), SCR-FITMENT (/app/fitment).

Sales, Orders, Promotions, Quotes & Warranty (10): SCR-INV-LIST (/app/sales/invoices), SCR-INV-DETAIL (/app/sales/invoices/{id}), SCR-ORDER-NEW (/app/sales/orders/new), SCR-ORDER-LIST (/app/sales/orders), SCR-ORDER-DETAIL (/app/sales/orders/{id}), SCR-QUOTE (/app/sales/quotations), SCR-WARRANTY (/app/sales/warranty), SCR-PRO-LIST (/app/promotions), SCR-PRO-BUILDER (/app/promotions/builder), SCR-PRO-COUPONS (/app/promotions/coupons).

Catalogue, Inventory & Warehouse (19): SCR-PROD-LIST (/app/products), SCR-PROD-DETAIL (/app/products/{id}), SCR-PROD-PRICING (/app/products/{id}/pricing), SCR-PROD-BULK (/app/products/bulk-price), SCR-BARCODE (/app/products/barcodes), SCR-STOCK (/app/inventory/stock), SCR-STOCK-DETAIL (/app/inventory/stock/{productId}), SCR-INV-PRICING (/app/inventory/marketplace-pricing), SCR-MOVEMENTS (/app/inventory/movements), SCR-TRANSFER (/app/inventory/transfers), SCR-ADJUST (/app/inventory/adjustments), SCR-COUNT (/app/inventory/counts), SCR-WH-LOC (/app/inventory/locations), SCR-REPLENISH (/app/inventory/replenishment), SCR-WH-HOME (/wh), SCR-WH-RECEIVE (/wh/receive), SCR-WH-PICK (/wh/pick), SCR-WH-PACK (/wh/pack), SCR-WH-DISPATCH (/wh/dispatch).

Purchasing & Suppliers (13): SCR-PUR-WORKSPACE (/app/purchasing), SCR-PO-LIST (/app/purchasing/orders), SCR-PO-DETAIL (/app/purchasing/orders/{id}), SCR-APPROVALS (/app/approvals), SCR-GRN (/app/purchasing/receipts), SCR-PO-MATCH (/app/purchasing/match), SCR-PUR-RETURN (/app/purchasing/returns), SCR-SUP-COMPARE (/app/purchasing/suppliers/compare), SCR-VENDOR (/vendor), SCR-VND-HOME, SCR-VND-POS, SCR-VND-BILLS, SCR-VND-CATALOG, SCR-VND-MSG.

Customers, Demands, Field Vans, Driver & Storefront (26): SCR-CUS-LIST, SCR-CUS-DETAIL, SCR-CUS-CREDIT, SCR-CUS-STATEMENT, SCR-CUS-REORDER, SCR-DEM-DASH, SCR-DEM-LIST, SCR-DEM-NEW (SCR-DEM-MULTI), SCR-DEM-DETAIL, SCR-DEM-FIND, SCR-DEM-SOURCE, SCR-DEM-ARRIVE, SCR-FIELD-HOME, SCR-ROUTES, SCR-VISIT, SCR-FIELD-ORDER, SCR-COLLECT, SCR-FIELD-CAMPAIGN, SCR-CONSIGN, SCR-CONSIGN-SETTLE, SCR-VAN-EOD, SCR-DRIVER, SCR-SHOP (/store), SCR-SHOP-SCAN, SCR-ACCOUNT (/account), SCR-MEM-CARDS.

Finance, Reports, Design Studios & Documents (23): SCR-PAYMENT, SCR-EXPENSE, SCR-RECV, SCR-FIN-PDC, SCR-COA, SCR-JOURNAL, SCR-LEDGER, SCR-STATEMENTS, SCR-BANKREC, SCR-RPT-CATALOG, SCR-RPT, SCR-RPT-BUILDER, SCR-RPT-SAVED, SCR-REP-AUTO, SCR-REPORT-SALES, SCR-REPORT-TAX, SCR-PRN, SCR-PRN-DESIGN, SCR-STD-CARD, SCR-STD-LABEL, SCR-STD-RECEIPT, SCR-DOCS, SCR-DOC-AI.

Messaging, CRM, Tasks, Growth & AI (18): SCR-INBOX, SCR-CONV, SCR-SUPPORT, SCR-MSG (/msg), SCR-LEADS, SCR-PIPELINE, SCR-LEAD-DETAIL, SCR-DEALS, SCR-TASKS, SCR-TASK-DETAIL, SCR-TIMELINE, SCR-CAMPAIGN, SCR-LOYALTY, SCR-AGENT, SCR-COMMISSION, SCR-AI, SCR-AI-CONTROL, SCR-AI-KB.

Settings, Security, Backup, DB Engine, Sync & Admin (40): SCR-SET, SCR-SET-BIZ, SCR-SET-BRANCH, SCR-SET-CATALOG, SCR-SET-CUSTOMER, SCR-SET-NAV, SCR-SET-TAX, SCR-SET-PAY, SCR-SET-MSG, SCR-SET-NOTIF, SCR-SET-OFFLINE, SCR-SET-WORKFLOW, SCR-SET-CUSTOM, SCR-SET-PREF, SCR-SET-DATA, SCR-SET-STORAGE, SCR-SET-AI, SCR-SET-KB, SCR-CONFIG-TERMS, SCR-USERS, SCR-ROLES, SCR-DEVICES (SCR-SEC-DEVICES), SCR-SEC-THREATS, SCR-SECURITY, SCR-BACKUP (SCR-SYS-BACKUP), SCR-SYNC-SHEETS, SCR-DB-ENGINE, SCR-LOGS, SCR-LOG-DETAIL, SCR-DIAG, SCR-MODULES, SCR-INTEGRATIONS, SCR-MARKET, SCR-API, SCR-WEBHOOK, SCR-FBR, SCR-ONBOARD, SCR-IMPORT (SCR-DATA-IMPORT), SCR-DATA-EXPORT, SCR-SYNC, SCR-CONFLICT.

v3.2 Enterprise & VCE Additions (52): Domains (SCR-DOMAIN-LIST/ADD/DNS/SSL/HEALTH), SLA/Whitelabel/AI-Gov/FX/Lock/Workflows (SCR-SLA-POLICIES/MONITOR, SCR-WHITELABEL, SCR-OEM-PACKAGE, SCR-AI-GOVERNANCE, SCR-AI-AUTONOMY-MATRIX, SCR-CURRENCY-WIDGET-SETTINGS, SCR-SECURITY-LOCK, SCR-DEVICE-TRUST, SCR-WORKFLOW-BUILDER/RULES/MONITOR), VCE 16 screens (SCR-VCE-PORTAL..SCR-VCE-POLICY), Extension (SCR-EXT-CAPTURE/MONITOR/ACTIONS/AI), PWA (SCR-PWA-CONTROL/SYNC/DEVICES/OFFLINE), Mobile (SCR-MOBILE-DASH/ACTIONS/SCAN/INBOX/AI/SECURITY), RMA (SCR-RETURN-RMA/INSPECTION/DISPOSITION/SELF-SERVICE), ACR (SCR-ACR).

2.4 Exhaustive Core Screen Specifications (Full Screen Documentation Rule)
Screen 01: Unified Inventory Workspace (SCR-STOCK)
Screen Name: Unified Inventory Workspace (SCR-STOCK)

Business Purpose: Single-screen operational command center for viewing branch/multi-branch stock health, scanning barcodes, inspecting SKU 360° lineage, performing math-verified stock adjustments/transfers, and evaluating live marketplace profit margins without page reloads.

Module: Inventory + Catalogue

Navigation Path: Left Rail → Inventory → All Inventory (Tabs: All Inventory | Stock Levels | Stock Ledger | Adjustments | Transfers | Count Sheet | Lots / Expiry | Marketplace Pricing)

Route: /app/inventory/stock

Permission Requirements: inventory.view; optional inventory.view_cost_margin (Hidden Sensitive Fields stripped server-side for Cashier/Driver/Customer), inventory.adjust, inventory.transfer.create, inventory.negative_override.

User Roles: Owner, Manager, Warehouse / Storekeeper, Accountant, Cashier / Salesman (read-only, cost/margin hidden).

Widgets: Branch Selector Pill, Toggleable <DedicatedBulkScanner/> inline camera bar, Sticky <DataAwareTable/>, Bottom Actionable Health Bar, 200ms Non-Blocking <Item360Drawer/>.

KPIs: Bottom Health Bar clickable filter pills: Total Catalog, Out of Stock (red pill), Low Stock (amber pill), Total Stock Value (masked if unauthorized).

Buttons: + Add Product, Adjust Stock, Transfer Stock, Bulk Scan, Import / Export, Print Labels, ✨ AI Reorder Suggest, ⚙ Columns & Views.

Menus: WhatsApp-style hover-reveal ⌄ / ⋮ row menu (Item 360°, Adjust, Transfer, Create PO, Print Label, Copy SKU, 💬 Discuss, ✨ AI Price Check); Table Header ⋮ menu (Compact View, Expand Context, Save View, Reset Columns).

Dropdowns: Branch Switcher, Category (searchable multi-select), Brand (searchable multi-select), Supplier (searchable multi-select), Vehicle Fitment (Make/Model/Year), Stock Status (In Stock, Low Stock, Out of Stock, Quarantine).

Actions: Click row → 200ms <Item360Drawer/>; / or barcode gun → instant <50ms offline Dexie filter; click KPI pill → instant filter; click SKU → 1-click Copy with toast.

Bulk Actions: Multi-row checkbox bar: Bulk Adjust, Bulk Transfer, Bulk Print Labels, Bulk Update Marketplace Prices, Bulk Create PO, Export Selected CSV (BOM).

Forms: Inline quick-edit stock reorder point; modal forms for Adjust, Transfer, and Add Product.

Validation Rules: Prevent negative stock unless inventory.negative_override + Manager PIN/QR step-up; Transfer destination branch intentionally blank (mandatory explicit selection); mandatory Reason Code on adjustments.

Filters: Active Branch (preserved across all 8 tabs), Category, Brand, Supplier, Fitment, Status Badge, Price Anomaly (Wholesale > Retail or Cost = 0), Expiring Soon.

Search Behaviour: Instant / or handheld gun capture; live type-to-filter <50ms offline Dexie across SKU, OEM Code, 5 Customer Barcodes, Product Name (EN/UR/Roman Urdu), Brand, and Vehicle Fitment.

Grid Columns: Sticky: Checkbox, Code (SKU) (<bdi dir="ltr">), Item Name / Brand / OEM. Scrollable (all 21 POS columns + 14 marketplace price columns toggleable): Line Item, Category, Sub Category, Fitment, Size, Color, Rack/Bin, Selling Unit, Conv. Factor, Available Qty, Reserved Qty, Incoming Qty, Status Badge, Avg Cost (masked), Wholesale Price, Retail Price, Profit % (masked), Stock Value (masked), Daraz/Shopify/Woo/PakWheels Prices.

Mobile Layout: 360px card list with swipe actions, sticky search + camera bulk-scan toggle at top, bottom KPI summary strip, full-height bottom sheet for Item 360°.

Desktop Layout: Full-width -HBC-Core-OS tab with sticky left identifier columns, horizontal virtualized scroll, 420px right slide-over <Item360Drawer/> keeping grid visible.

Dependencies: Dexie 4 local catalog index, Services/InventoryLedgerService, Services/MarketplaceFeeCalculatorService.

Backend Services: InventoryLedgerService, CatalogueService, PricingEngineService, PolicyEvaluationService.

Database Tables: products, product_barcodes, product_vehicle_fitments, stock_levels, stock_movements, stock_batches, storage_bins, marketplace_fee_schedules.

API Calls: GET /api/v1/inventory/stock, GET /api/v1/products/{id}/360, POST /api/v1/inventory/adjustments, POST /api/v1/inventory/transfers, POST /api/v1/pricing/marketplace-margin.

Events: StockAdjusted, StockTransferred, StockOutDetected.

Notifications: Toast with [View in Ledger] action + 1.5s green row flash; Out-of-stock push alert to Procurement.

Audit Logs: Every adjustment, transfer, negative-stock override, and bulk price edit writes append-only audit_events with before_json, after_json, reason_code, actor_user_id, device_id.

Automation Triggers: stock.available <= reorder_point → triggers Reorder Agent draft PO; competitor_price < internal_price → highlights undercut badge.

Future Improvements: RFID bulk shelf-reader integration; predictive seasonal demand sparklines per row.

Screen 02: Counter POS Terminal (SCR-POS)
Screen Name: Counter POS Terminal (SCR-POS)

Business Purpose: High-speed, offline-first counter billing (≤20s for 5-line cash sale) enforcing Mandatory Shop Open Gate, multi-cart handling, Mechanic Referral QR, Margin-Guarded Promotions, Split Payment, and FBR/PRA fiscalization.

Module: Sales

Navigation Path: Top 9-Dot App Switcher → Counter POS (or dedicated /pos route)

Route: /pos

Permission Requirements: pos.sell, active OPEN shop_session_id (enforced by SCR-SHOP-GATE + HTTP 423/403 API middleware); optional pos.edit_price, pos.edit_discount, pos.override_discount_ceiling, pos.void_invoice.

User Roles: Cashier / Salesman, Manager, Owner.

Widgets: 8-Tab Simultaneous Multi-Cart Strip (Alt+1..8), Continuous <DedicatedBulkScanner/> (toggleable), Product Quick-Keys Grid (F10), Cart Line Table with "Last Sold: Rs X" pill, Customer & Mechanic Referral QR Banner, Totals & Applied Promo Pills, Offline TMP- Queue Badge, Live Manager Help 💬 Drawer.

KPIs: Active Shift Sales Total, Cart Item Count, Subtotal / Tax / Discount / Net Payable (tabular-nums), Offline Queue Pending Count.

Buttons: F2 Qty, F3 Discount, F4 Customer, F5 Price Check, F6 Hold/Park, F7 Recall, F8 Charge / Split Pay, F9 Note, F10 Quick Keys, 1-Click Alternates, Open Demands, Cash Drop, Lock Terminal.

Menus: Cart Line ⋮ (Edit Price, Apply Line Discount, View Alternates, Remove Line [logged to pos_deleted_line_logs]); Header ⋮ (Reprint Last, No-Sale Drawer Open, Dual-Printer Settings, Shift Summary).

Dropdowns: Customer Searchable Select (with ≤15s Quick-Create), Selling Unit (Piece/Set/Box), Salesman/Cashier Selector, Price Tier (Retail/Wholesale/VIP).

Actions: Scan 3*SKU → adds qty 3 instantly; scan Mechanic Referral QR → applies buyer discount + tags mechanic commission; F8 → opens Split Payment modal; offline commit → saves to Dexie with TMP-{BRANCH}-{DEVICE}-{SEQ} and prints provisional non-fiscal receipt.

Bulk Actions: Bulk camera scan staging grid → edit custom quantities → 1-click Add All to Cart; Multi-Customer Batch Invoicing.

Forms: Quick-Create Customer inline form, Split Payment form, Manager Step-Up PIN/QR Override form.

Validation Rules: Reject if shop_session.status !== 'OPEN'; block below-cost sale if product.allow_below_cost == false without Manager step-up; block discount if product.not_for_discount == true; block credit sale exceeding customer credit limit without override; validate sum(split_payments) >= net_total.

Filters: Quick-Keys category filter; Held Bills filter by cashier/customer; Open Demands filter for active customer.

Search Behaviour: Always-focused scan/search bar; supports SKU, OEM, 5 Barcodes, Weigh-Scale PLU prefix, Mechanic QR, Gift Card QR, and Urdu/Roman Urdu product names (<50ms local Dexie).

Grid Columns: #, SKU / Item (with Last Sold pill & Alternates icon), Unit, Qty (click-to-select), Unit Price, Discount, Tax, Line Total, Remove.

Mobile Layout: Touch-optimized tab switcher (Scan/Catalog | Cart (N) | Pay), bottom sticky Charge Rs X button, full-screen continuous camera scanner.

Desktop Layout: Split 60% Cart & Customer Panel / 40% Quick-Keys, Fitment & Totals Panel; 8 cart tabs across top; F-key legend bar at bottom.

Dependencies: Dexie 4 offline store, Local Device Agent (ESC/POS 80mm thermal + cash drawer + pole display), Signed Offline Policy Bundle (O1).

Backend Services: ShopSessionGateService, PosCheckoutService, PromotionsEvaluatorService, MultiAuthorityFiscalService, InventoryLedgerService.

Database Tables: shop_sessions, sales_invoices, sales_invoice_lines, pos_held_carts, pos_deleted_line_logs, drawer_logs, payments, fiscal_queue, referral_commissions, print_audit_logs.

API Calls: POST /api/v1/pos/sales (with Idempotency-Key), POST /api/v1/pos/holds, POST /api/v1/pos/deleted-lines, GET /api/v1/pricing/calculate.

Events: SaleCompleted, CartLineDeleted, HoldBillRemoved, FiscalInvoiceCleared.

Notifications: Print Confirmation Toast + Copy Styled Text for WhatsApp; Real-time alert to Manager on Deleted Cart Line or Discount Override.

Audit Logs: Immutable audit_events + pos_deleted_line_logs + print_audit_logs (with DUPLICATE / REPRINT # watermark tracking).

Automation Triggers: Sale commit → auto-queue FBR/PRA fiscalization → auto-accrue 7-day Mechanic Commission → decrement RETAIL_COUNTER stock.

Future Improvements: NFC tap-to-pay & RFID staff badge instant cashier switch (≤2s).

Screen 03: Connected Demand → Bulk PO → Auto-Load GRN Workspace (SCR-PUR-WORKSPACE)
Screen Name: Unified Purchasing & Auto-Load GRN Workspace (SCR-PUR-WORKSPACE)

Business Purpose: Eliminates disconnected screen-hopping by unifying Multi-Item Customer Demands (#CD), Purchase Requisitions (#PR), Multi-Vendor Purchase Orders (#PO), 8-Stage Physical GRN (#GE -> #GRN), Landed Cost Allocation, and 3-Way Match inside one workspace.

Module: Demand + Purchasing

Navigation Path: Left Rail → Purchasing → Workspace (Tabs: Open Demands | Purchase Orders | Auto-Load GRN | Landed Cost & 3-Way Match | Supplier Ledger & Returns)

Route: /app/purchasing

Permission Requirements: demand.view, purchasing.po.create, purchasing.po.approve, purchasing.grn.receive, purchasing.grn.post, purchasing.landed_cost.

User Roles: Owner, Manager, Warehouse / Storekeeper, Accountant.

Widgets: Demand-to-PO Clustering Banner (✨ AI Group by Preferred Supplier), Continuous Bulk Scanner, Auto-Load GRN Tally Grid (Good / Quarantine-Damaged / Short / Excess), <OcrSplitReviewDrawer/> for Supplier Bills, Landed Cost Split Bar.

KPIs: Open Demands Count, Pending PO Approvals, In-Transit PO Value, GRNs Pending Putaway, 3-Way Match Exceptions.

Buttons: + New Demand, Convert Selected to Bulk PO, + New PO, 📷 OCR Scan Supplier Bill, Auto-Load PO into GRN, Post GRN & Update WAC, Notify Arrived Customers (WhatsApp).

Menus: Row ⋮ (View Lineage #CD→#PO→#GRN, Split PO, Log Gate Entry #GE, Print PO, Share to Supplier Portal, 💬 Discuss).

Dropdowns: Supplier (searchable, showing Main/Sub-Supplier & Credit Limit), Open PO Selector (auto-loads all lines into GRN), Warehouse Receiving Bay, Landed Cost Allocation Method (By Value / By Qty / By Weight).

Actions: Select PO in GRN tab → all ordered lines auto-populate with zero re-typing; enter Good/Damaged/Short quantities inline (e.g., 180 ordered → 170 accepted, 5 quarantine, 10 short → PARTIAL_GRN); click Post GRN → updates MAIN_WAREHOUSE + QUARANTINE_DAMAGED, recalculates WAC, and triggers bilingual WhatsApp arrival alerts for linked #CD demands.

Bulk Actions: Select N open demands → 1-click AI Bulk Multi-Vendor PO generation; bulk print bin putaway labels.

Forms: Multi-Item Demand Form (unlimited catalog + unlisted parts + Bayana), Smart PO Form (with bonus_qty free scheme & price-delta badge), Auto-Load GRN Form, Landed Cost Form (FreightExp, LoadingExp, OtherExp).

Validation Rules: PO exceeding po_approval_limit or po_budget_limits routes to Manager/Owner approval; GRN accepted + damaged + short must reconcile against ordered/excess; damaged qty > 0 requires damage reason & photo for QUARANTINE_DAMAGED.

Filters: Status (DRAFT, PENDING_APPROVAL, SENT, PARTIAL_GRN, COMPLETED), Supplier, Branch, Linked Demand, Price Variance > 5%.

Search Behaviour: Instant search by #CD/#PO/#GE/#GRN number, Supplier Name, SKU, OEM, or Barcode.

Grid Columns: Doc #, Linked #CD, Supplier, Ordered Qty, Bonus Qty, Received (Good), Quarantine (Damaged), Short, Last Cost vs. Current Cost (Δ%), Landed Cost/Unit, Line Total, Status.

Mobile Layout: Storekeeper tablet/mobile receiving mode with inline camera barcode scanner and large + / - tally steppers.

Desktop Layout: Master-detail split workspace with top stage stepper (Demand -> PO -> Gate Entry -> GRN -> Putaway -> 3-Way Match) and right-side OCR bill image overlay.

Dependencies: Hybrid OCR Pipeline (ADR-015), Supplier Portal ASN feed, WhatsApp/SMS Notification Ladder.

Backend Services: ProcurementService, GrnAutoLoadService, LandedCostAllocatorService, ThreeWayMatchService, InventoryLedgerService.

Database Tables: customer_demands, purchase_orders, purchase_order_lines, gate_entries, goods_receipts, goods_receipt_lines, landed_cost_allocations, supplier_bills, stock_movements.

API Calls: POST /api/v1/demands/bulk-convert-po, POST /api/v1/purchase-orders, GET /api/v1/purchase-orders/{id}/grn-preload, POST /api/v1/grns, POST /api/v1/ocr/extract.

Events: PoCreated, PoApproved, GrnPosted, DemandStockArrived.

Notifications: Bilingual Arrival Alert to Customers; Supplier Discrepancy Notice on Short/Damaged GRN; Owner Alert on >5% Cost Hike.

Audit Logs: Full 15-document lineage link (#CD -> #PR -> #PO -> #GE -> #GRN) + actor/timestamp/before-after snapshots.

Automation Triggers: GrnPosted → auto-allocate reserved stock to linked #CD → trigger AutoMatchArrivedGrnToDemandsJob.

Future Improvements: Automated EDI/ASN ingestion from major automotive OEM distributors.

Screen 04: Shop Open/Close Gate & Shift Command Dashboard (SCR-SHOP-SUMMARY)
Screen Name: Shop Open/Close Gate & Shift Command Dashboard (SCR-SHOP-SUMMARY / SCR-SHOP-GATE)

Business Purpose: Enforces constitutional zero-activity gating when closed, guides opening float & hardware/FBR checks, tracks 10 live payment buckets, and executes blind PKR denomination cash closing with Manager/Owner variance approval.

Module: Sales + Finance

Navigation Path: Top Status Pill (Shop: OPEN / CLOSED) → Shift Command Dashboard

Route: /pos/session

Permission Requirements: pos.open_close_shift; variance override requires Manager/Owner step-up (pos.approve_shift_variance).

User Roles: Owner, Manager, Cashier / Salesman, Accountant.

Widgets: Non-Dismissible Closed-Shop Overlay (SCR-SHOP-GATE), 10-Bucket Segmented Payment Bar, Blind PKR Denomination Grid (5, 10, 20, 50, 100, 500, 1000, 5000, Other), Cash Drops/Skimming Log, Offline Queue Drain Verifier, Immutable Shift History Timeline.

KPIs: Opening Float, Total Sales, Cash Collected, Bank/Raast, JazzCash/EasyPaisa/Card, Cheques, Credit/Khata Sales, Old Khata Recoveries, Petty Cash Payouts, Refunds/Voids, Expected vs. Counted Cash Variance.

Buttons: Open Shop & Shift, Request Manager to Open, Record Cash Drop, Start Blind Closing Count, Approve Variance & Close, Print Z-Report (80mm/A4), Share WhatsApp Summary.

Menus: Shift History ⋮ (View Z-Report, View Deleted Lines, View Audit Timeline, Export CSV).

Dropdowns: Branch, Register/Terminal, Shift Cashier, Variance Reason Code.

Actions: Blind count hides expected cash until submitted; if |variance| > policy_tolerance_pkr, blocks close until Manager/Owner enters PIN/QR + mandatory reason.

Bulk Actions: Owner multi-branch closing status export.

Forms: Opening Checklist Form, Blind Denomination Count Form, Cash Drop Form.

Validation Rules: Cannot close shift while un-synced offline queue items remain unresolved (unless emergency policy override); mandatory reason code on any non-zero variance.

Filters: Date Range, Branch, Cashier, Variance Status (Exact, Short, Over).

Search Behaviour: Search by Shift ID, Cashier Name, or Date.

Grid Columns: Shift #, Branch, Cashier, Opened At, Closed At, Opening Float, Net Cash Expected, Physical Counted, Variance, Approved By, Status.

Mobile Layout: Owner mobile approval card for remote variance sign-off and live branch open/close status tiles.

Desktop Layout: Two-column command dashboard (Left: Live 10-Bucket Breakdown & Gauges; Right: Blind Denomination Calculator & Shift Log).

Dependencies: EnsureShopSessionOpen middleware, Local Device Agent (printer/drawer health), FBR queue monitor.

Backend Services: ShopSessionGateService, DoubleEntryLedgerService, AutoReportingSchedulerService.

Database Tables: shop_sessions, shop_session_counts, cash_drops, drawer_logs, audit_events.

API Calls: POST /api/v1/shop-sessions/open, POST /api/v1/shop-sessions/{id}/cash-drop, POST /api/v1/shop-sessions/{id}/close-blind, POST /api/v1/shop-sessions/{id}/approve-variance.

Events: ShopSessionOpened, CashDropRecorded, ShopSessionClosed, ShiftVarianceFlagged.

Notifications: Auto-send Closing Z-Report via WhatsApp/Email/Google Sheets to Owner; instant push alert on variance breach.

Audit Logs: Immutable append-only log of open, pause, handover, cash drop, blind count, variance approval, and Z-report print.

Automation Triggers: ShopSessionClosed → dispatches OwnerClosingDigest & appends row to Owner Google Sheet.

Future Improvements: Smart cash-counting machine serial port auto-fill.

Screen 05: Field Sales & Supply Van End-of-Day Reconciliation (SCR-VAN-EOD)
Screen Name: Field Sales & Supply Van EOD Settlement (SCR-VAN-EOD)

Business Purpose: Executes the 10-step non-silent End-of-Day reconciliation of van stock custody (Expected = Opening + Issued + Received - Sold + Returned - Damaged - Expired ± Transfers) and cash/bank/cheque collections, locking discrepancies into an immutable #DS document.

Module: Field + Inventory + Finance

Navigation Path: Left Rail → Field Sales → Van Sessions → EOD Settlement

Route: /app/field/eod-settlement/{vanSessionId}

Permission Requirements: field.eod.reconcile, field.eod.approve_discrepancy.

User Roles: Field Salesman, Warehouse / Storekeeper, Accountant, Manager, Owner.

Widgets: Van Custody Formula Strip, Two-Column Physical Closing Tally (with Bulk Camera Scanner), Cash & Collections Reconciliation Panel, Route Expenses Approval Panel, Discrepancy Investigation Box.

KPIs: Opening Stock, Issued (#SIV), Sold, Returned, Damaged/Quarantine, Expected Closing, Physical Counted, Discrepancy Units/PKR, Expected Cash Handover, Net Route Profitability.

Buttons: Scan Closing Van Stock, Verify Collections, Approve Route Expenses, Lock Immutable #DS Settlement, Flag Shortage Investigation.

Menus: Line ⋮ (View Original #SIV, Inspect Damage Photo, View Customer Invoice).

Dropdowns: Van/Vehicle, Field Salesman, Route, Discrepancy Disposition (Charge to Salesman, Warehouse Investigation, Approved Write-Off).

Actions: Zero silent overwrites—any mismatch (e.g., Expected 205 vs. Counted 185 = -20 units SHORTAGE_DISCREPANCY) forces explicit disposition and supervisor sign-off before releasing the van for next day's route.

Bulk Actions: Bulk return unsold good stock back to MAIN_WAREHOUSE bin and damaged stock to QUARANTINE_DAMAGED.

Forms: Physical Closing Count Form, Cash Handover Denomination Form, Discrepancy Sign-Off Form.

Validation Rules: All route visits must be closed or marked missed with reason; all offline field drafts must be synced before closing.

Filters: Filter lines by Discrepancy Only, Damaged/Expired, Sold.

Search Behaviour: Scan SKU/Barcode or search product name to tally closing van stock.

Grid Columns: SKU, Item, Opening, Issued (#SIV), Sold, Returned, Damaged, Expected Closing, Physical Count, Variance, Value Impact (PKR).

Mobile Layout: Field Salesman mobile summary preview + digital handover signature.

Desktop Layout: Full-width settlement workbench with sticky financial reconciliation summary footer.

Dependencies: VanCustodyService, InventoryLedgerService, DoubleEntryLedgerService.

Backend Services: VanEodReconciliationService, RouteProfitabilityService, InventoryLedgerService.

Database Tables: van_sessions, van_issues, van_eod_settlements, field_collections, field_damages, route_expenses, stock_movements.

API Calls: GET /api/v1/field/van-sessions/{id}/eod-preview, POST /api/v1/field/eod-settlement/{id}/submit, POST /api/v1/field/eod-settlement/{id}/approve.

Events: VanEodSettled, VanShortageFlagged.

Notifications: Instant Owner/Manager alert if stock or cash shortage exceeds threshold.

Audit Logs: Immutable #DS document linked to #SR -> #SIV -> #DC -> #GP -> #DS.

Automation Triggers: VanEodSettled → transfers remaining good stock VAN_ROUTE_STOCK -> MAIN_WAREHOUSE and damaged stock VAN_ROUTE_STOCK -> QUARANTINE_DAMAGED.

Future Improvements: Automated GPS mileage vs. fuel expense anomaly scoring.

Screen 06: Centralized AI Agent Control Center (SCR-AI-CONTROL)
Screen Name: AI Agent Control Center (SCR-AI-CONTROL)

Business Purpose: Governs all 15 specialized autonomous AI agents, the 4-step zero-cost-first execution chain, per-agent autonomy levels (L0–L4), model bindings, RBAC scopes, PKR/token budgets, and the Governed Self-Learning KB.

Module: AI

Navigation Path: Left Rail → AI & Automation → Agent Control Center

Route: /app/ai/control-center

Permission Requirements: ai.agents.configure, ai.agents.kill_switch, ai.kb.approve.

User Roles: Owner, Manager (read/approve drafts only).

Widgets: Global AI Kill Switch, 15-Agent Matrix Cards (Status, Autonomy Level, Model, Last Run, Pending Drafts), 4-Step Zero-Cost Router Gauge, Pending Drafts Approval Queue, KB Self-Learning Staging Queue.

KPIs: Active Agents (N/15), Zero-Cost Local Resolution %, Monthly Cloud Spend vs. Cap (PKR), Pending Drafts, Approved vs. Rejected Accuracy %.

Buttons: Emergency Kill Switch, Run Agent Now, Configure Model Chain, Review Pending Drafts, Approve KB Staging.

Menus: Agent Card ⋮ (Edit Policy & Schedule, Bind Model, View Run Logs, Pause Agent, Test Dry-Run).

Dropdowns: Autonomy Level (L0 Off, L1 Alert Only, L2 Draft Only, L3 Draft + Notify, L4 Policy-Auto Low-Risk), Provider (Local Vector, WebLLM WASM, Ollama, OpenAI, Claude, Cohere, OpenRouter).

Actions: Clicking any pending draft opens side-by-side Generate -> Preview -> Edit -> Compare -> Approve -> Apply drawer.

Bulk Actions: Bulk approve/reject low-risk KB staging entries or alert dismissals.

Forms: Agent Policy Form, Provider API Key Vault Form (AES-256 encrypted), Token Budget Form.

Validation Rules: Agent RBAC scope cannot exceed Owner-defined allow-list; core financial/stock mutations permanently locked to ≤ L3 (human approval mandatory).

Filters: Agent Category (Operational Monitors | Strategic Intelligence), Status, Autonomy Level.

Search Behaviour: Search agents, run logs, or KB documents.

Grid Columns: Agent ID, Name, Category, Autonomy, Bound Model, Schedule, Runs (30d), Drafts Approved %, Cost (PKR), Toggle.

Mobile Layout: Owner mobile approval feed for high-priority AI drafts & global kill switch.

Desktop Layout: Control Tower grid with tabbed sub-views (15 Agents | Draft Queue | Self-Learning KB | Hybrid OCR | Cost Ledger).

Dependencies: ZeroCostAiRouterService, ErpMcpServerService, SelfLearningKbService.

Backend Services: AgentOrchestratorService, ZeroCostAiRouterService, PromptInjectionGuardService.

Database Tables: ai_agents, ai_agent_runs, ai_drafts, ai_kb_documents, ai_kb_staging_queue, ai_token_ledgers.

API Calls: GET /api/v1/ai/agents, PATCH /api/v1/ai/agents/{id}, POST /api/v1/ai/kill-switch, POST /api/v1/ai/drafts/{id}/approve.

Events: AiDraftGenerated, AiDraftApproved, AiBudgetCapHit, AgentAnomalyFlagged.

Notifications: Push alert on Fraud/Cash Variance detection or 80% token cap.

Audit Logs: Every prompt, cited record ID, model used, draft diff, and human approver logged for 90 days (business actions 7 years).

Automation Triggers: Scheduled cron or domain events (SaleCompleted, GrnPosted, TicketResolved) invoke subscribed agents.

Future Improvements: Multi-agent A2A negotiation transcripts and automated A/B prompt accuracy scoring.

2.5 Exhaustive Modal Specifications (Full Modal Documentation Rule)
Modal Name	Trigger	Purpose	Fields & Default Values	Validation	Permissions	Save / Cancel Behaviour	API Calls & DB Writes	Events & Notifications	Error / Success States & Audit Logging
Stock Adjustment Modal	Header Adjust, Row ⋮, Drawer quick action, or Bulk Bar	Math-verified stock qty correction with live valuation preview	Branch (active), SKU(s) (pre-populated), Adjustment Type (+Add/-Deduct, default -Deduct), Qty (blank, click-to-select), Reason Code (mandatory dropdown), Notes (optional)	Qty > 0; blocks negative resulting stock unless inventory.negative_override + Manager PIN/QR; Reason Code required	inventory.adjust; optional inventory.negative_override	Save (Ctrl+Enter): Inline <ActionButton/> spinner, commits, closes modal, flashes row green 1.5s, recalculates Health Bar. Cancel (Esc/outside-click): Prompts if dirty; auto-drafts in Dexie.	POST /api/v1/inventory/adjustments → writes stock_adjustments, stock_movements, updates stock_levels, posts variance journal_entries	Emits StockAdjusted; toast with [View in Ledger]	Error: Inline field errors, inputs preserved. Success: Toast + 1.5s row highlight. Audit: audit_events with before_json/after_json/reason_code.
Stock Transfer Modal	Header Transfer, Row ⋮, Drawer, or Bulk Bar	Safe 2-sided branch/warehouse stock transfer	Source Branch (active), Destination Branch (intentionally blank), SKU(s) & Qty, Vehicle/Courier Ref, Notes	Destination ≠ Source; Destination required; qty <= available_qty	inventory.transfer.create	Save: Deducts available, increments in_transit, generates Transfer Slip. Cancel: Unsaved guard + Dexie auto-draft.	POST /api/v1/inventory/transfers → writes stock_transfers, stock_movements (transfer_out), updates stock_levels	Emits StockTransferred; notifies destination branch Storekeeper	Error: Insufficient stock inline error. Success: Printable Transfer Slip + toast. Audit: Full transfer lineage logged.
Split Payment Modal	POS F8 Charge / Pay	Combine multiple payment instruments on one bill	Cash (default remaining), Card, Bank/Raast, JazzCash, EasyPaisa, Khata Credit, Gift Card, Reference #, Tendered & Change	sum(methods) >= net_total; Khata credit checked against customer credit limit; non-cash ref required if policy enabled	pos.sell; customers.credit_override if over limit	Save (Enter): Commits invoice (online or offline TMP-), fires opt-in auto-print 80mm receipt, kicks drawer. Cancel: Returns to active cart intact.	POST /api/v1/pos/sales (with Idempotency-Key) → writes sales_invoices, sales_invoice_lines, payments, stock_movements, fiscal_queue, referral_commissions	Emits SaleCompleted; fires FBR/PRA fiscalization + WhatsApp styled-text option	Error: Offline fallback saves cleanly to Dexie O1 queue without blocking counter. Success: Receipt preview + change banner. Audit: Full invoice + print audit log.
Approval Step-Up Modal	High-risk action (Discount override, Negative stock, Void invoice, Shift variance, Credit override)	Inline <5s Manager/Owner authorization without leaving screen	Action Summary & Consequence Preview (read-only), Approver Auth (PIN / Passkey / Manager QR / RFID), Mandatory Reason Code, Note	Approver must hold target override permission; 5 failed PINs → 60s lockout	Approver role must satisfy target policy rule	Save: Returns signed short-lived override_token to parent action. Cancel: Aborts high-risk mutation safely.	POST /api/v1/auth/step-up → writes approval_requests, audit_events	Emits StepUpApproved / StepUpDenied; notifies Owner if above PKR threshold	Error: Invalid PIN/insufficient role inline shake. Success: Parent action proceeds immediately. Audit: Logs actor_user_id, override_user_id, client_ip, reason_code.
Contextual Discuss / Help Modal (💬)	💬 icon on any screen, header, or table row	Context-aware team collaboration & customer ticketing without losing place	Active Record Chip (auto-attached e.g. #PO-1042), Lane Tab (Amber Internal Team Note vs. Blue Customer Reply), Message (supports # record mentions & @ staff mentions), Attachments	Message or attachment required; strict lane guard prevents external send from Amber tab	messaging.internal_note; messaging.reply_external	Save: Appends to record timeline & Messenger inbox in real time. Cancel: Auto-drafts unsent message in Dexie.	POST /api/v1/messaging/messages → writes messages or internal_notes	Emits InternalNoteAdded / MessageSent; pings @mentioned staff	Error: Retry queue if offline. Success: Blue-tick delivery state. Audit: Immutable communication history on entity.
2.6 Exhaustive Form Specifications (Full Form Documentation Rule)
Form 01: Multi-Item Customer Demand Form (SCR-DEM-MULTI)
Field Name	Field Type	Required	Validation	Default Value	Source Table	Destination Table	Dependencies	Permissions	Business Rules
demand_no	Auto/Override Text	Yes	Unique per (business_id, demand_no)	Next #CD-{BRANCH}-{SEQ}	numbering_sequences	customer_demands	Numbering Engine	demand.create	Supports AUTO_WITH_MANUAL_OVERRIDE
customer_id	Searchable Select + Quick-Create	Yes	Exists in customers	Walk-in or active POS customer	customers	customer_demands	Customer 360	demand.create	Displays current Khata balance & phone actions
lines[].entry_mode	Toggle (Catalog / Unlisted Custom)	Yes	Enum	Catalog	—	customer_demand_lines	—	demand.create	Unlimited rows; zero item cap
lines[].product_id	Searchable Multi-Select / Bulk Scan	Conditional	Required if Catalog	Null	products	customer_demand_lines	Dexie 4 Catalog	demand.create	Bulk camera scan appends multiple lines at once
lines[].custom_part_name	Text + Vehicle Fitment + Photo	Conditional	Required if Unlisted	Null	—	customer_demand_lines	File Storage	demand.create	Captures unlisted auto parts + photo for supplier sourcing
lines[].required_qty	Decimal (18,4)	Yes	> 0	1	—	customer_demand_lines	—	demand.create	Demand stays OPEN until delivered_qty >= required_qty
lines[].target_price_minor	Currency (PKR)	No	>= 0	Last sold / Retail	product_prices	customer_demand_lines	Pricing Engine	demand.create	Click-to-select numeric input
bayana_advance_minor	Currency (PKR)	No	>= 0	0	—	payments + customer_demands	Shop Session Open Gate	pos.sell	Non-zero Bayana requires OPEN shop session & posts advance receipt
Form 02: Add / Edit Product & Marketplace Pricing Form (SCR-PROD-DETAIL)
Field Name	Field Type	Required	Validation	Default Value	Source Table	Destination Table	Dependencies	Permissions	Business Rules
product_code	Auto/Override Text	Yes	UNIQUE(business_id, product_code)	Next SKU pattern	numbering_sequences	products	Numbering Engine	catalogue.create	Preserves legacy Candela codes; 1-click Copy
product_name	Trilingual JSON (en, ur, roman_ur)	Yes	en min 2 chars	Blank	—	products	✨ AI Auto-Fill	catalogue.create	Inline ✨ drafts description & image
barcodes[]	Multi-Tag / Camera Scan	No	String-safe (zero sci-notation)	Blank	—	product_barcodes	Bulk Scanner	catalogue.create	Supports 5+ Customer/OEM SKU codes (barcodes.csv)
category_id / sub_category_id	Searchable Select	Yes	Valid FK	Last used	categories	products	—	catalogue.create	—
brand_id / supplier_id	Searchable Select	No	Valid FK	Null	brands, suppliers	products	—	catalogue.create	Links default vendor for AI Bulk PO
vehicle_fitments[]	Multi-Row (Make/Model/Year/Engine)	No	Valid year range	Blank	vehicle_catalog	product_vehicle_fitments	Fitment Finder	catalogue.create	Indexed for My Garage storefront search
cost_price_minor	Currency (PKR)	Yes	>= 0	0	—	products	RBAC Hidden Field	catalogue.view_cost_margin	Completely stripped from unauthorized roles
wholesale_price_minor / retail_price_minor	Currency (PKR)	Yes	Warn if Cost > Wholesale or Wholesale > Retail	Calculated from target margin	—	product_prices	Margin Calculator	catalogue.create	Flags pricing anomalies inline
guardrail_flags	Checkboxes (not_for_discount, allow_price_change, allow_below_cost, blocked_for_sale, blocked_for_po)	No	Boolean	false	—	products	Promotions Engine	catalogue.override_guardrails	Enforced deterministically in POS & Storefront
marketplace_prices[]	Dynamic Channel Grid (Daraz/Shopify/Woo/Amazon/PakWheels/OLX)	No	Net profit preview	Auto-computed	marketplace_fee_schedules	product_prices	Live Fee Engine	catalogue.edit	Deducts Daraz ~35% fees + GST + Sec 6A WHT to show exact Net Profit
hs_code / pct_code	Text	Conditional	8-digit PCT format if FBR active	Category default	tax_codes	products	FBR/PRA Pack	catalogue.edit	Mandatory pre-submission check for Tier-1 FBR
