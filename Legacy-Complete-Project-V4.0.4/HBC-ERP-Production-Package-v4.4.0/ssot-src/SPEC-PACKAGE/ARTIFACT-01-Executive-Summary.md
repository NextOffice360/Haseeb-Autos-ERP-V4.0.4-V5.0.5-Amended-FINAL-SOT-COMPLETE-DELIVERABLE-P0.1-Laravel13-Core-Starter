# ARTIFACT 01 — Executive Summary

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 01 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- Superseded ADR range statement "ADRs 001–019" → canonical registry is ADR-001…025 (ADR_INDEX v9.0.0; ADR-010…021 filed Stage 4, ADR-022…025 filed Stage 5).
- "AccessPolicyConfig (ADR-012/013)" → ADR-012 is a RESERVED slot; the governing decision is ADR-013 (DB policy_versions + Redis, Stage 4 Freeze FRZ-05).
- Stage-5 additions adopted: device tiers T0–T3 + Resource Governor (ADR-022/FRZ-25/26), Integration Safety Layer (ADR-023/FRZ-27–29), Voice-First Urdu (ADR-024/FRZ-30), Plugin Security Tiers (ADR-025/FRZ-31).

---

ARTIFACT 01: EXECUTIVE SUMMARY
1.1 Strategic Vision & Platform Identity
Haseeb Autos ERP (Hbc-ERP-ENT-V3.3.5-SOT) is a Technology-Independent, Database-Agnostic, Framework-Independent, Device-Adaptive, Offline-First, Multi-Tenant Modular Monolith ERP Operating System engineered first for high-velocity Pakistani automotive parts retail, wholesale, warehouse distribution, field van sales, and omnichannel e-commerce, while cleanly isolating vertical and regional rules into installable Industry Packs and Country Packs so the Core Engine remains universally reusable across retail and enterprise verticals.

The platform resolves three chronic industry failures:

Fragmented Legacy Desktop ERPs (Candela RMS, myPOS RetailPro, MintPOS): Rigid WinForms/MDI screens, zero foreign keys (e.g., only 26 FKs across 542 Candela tables), SQL Server 2008 CLR/stored-procedure coupling, plaintext DB credentials, and screen-hopping workflows.

Bloatware Monoliths & Heavy Microservices (Bagisto full-EAV, InstaMsgs Kong/Keycloak/ClickHouse stack): Unsuitable for low-spec local shop hardware and shared/VPS Pakistani hosting, causing sync drift and operational overhead.

Disconnected Workflows & Staff Friction: Ten-click screen-hopping between Customer Demand, Purchase Order, GRN, Warehouse Picking, POS Billing, and Khata Reconciliation—replaced by a Zero-Context-Loss Connected Workspace (-HBC-Core-OS) with 200ms slide-over drawers, 10-window contextual panels, continuous bulk camera scanning, and embedded inline AI across 17 touchpoints.

1.2 Canonical Source-of-Truth Consolidation Matrix
Every discovered capability from all 7 benchmarked systems and internal audits is preserved, reconciled, and classified below without deletion:

Canonical Source	Verified Capabilities Preserved & Expanded	Anti-Patterns Explicitly Banned
Haseeb Autos ERP v3.3.5-SOT (AiStudio + Arena)	15-module Laravel 13.x + MariaDB 10.11.19 Modular Monolith; 195 screens (103 families); 362 features (42 families); 184 core + 12 v3.3.5 additive requirements; 10-Scope Owner Power Panel (GLOBAL..RECORD); 4 Structural Themes × 8 Flagship Skins (17 total); 4-Mode Trilingual (EN, UR RTL, EN+UR, Roman Urdu) + <bdi dir="ltr"> + tabular-nums; 8-tab multi-cart POS; 423-SKU + 445-barcode real dataset; 15-document lineage (#CD → #GP); 5 logical stock locations; 4 isolated order categories (#CD, #PO, #SO, #MP); 10-channel Marketplace Reverse Pricing; 12-output AI Design Studios; 15-Agent AI Ecosystem; 3-Tier Hybrid OCR; 3-Mode Contextual Messenger.	Double-defined requirement IDs; 11.5px legacy typography floor (upgraded to ≥16px mobile / ≥14px desktop); client-side-only RBAC; mock-coupled UI components.
Candela RMS (542 Tables, SQL & 10 REA Docs)	Granular TblSecurityUser flags (isCostUser, AllowPOSDiscountEditing, AllowPOSPriceEditing, Po_Approval_Limit, data_view_days_limit, line-item scoping); counter anti-theft (pos_deleted_line_logs, mid-shift cash drops/skimming, override_user_id + client_ip); PKR denomination blind cash closing (5, 10, 20, 50, 100, 500, 1000, 5000, other); product guardrails (not_for_discount, allow_price_change, allow_below_cost, blocked_for_sale, blocked_for_po); happy hours, quantity slabs, periodic member purchase/qty abuse caps, earn-points-on-sale toggle; salesperson tiered commission slabs; landed cost (Freight, Loading, Other), supplier free schemes, sub-supplier rollup, PO budget limits, in-transit stock, supplier WHT %; 4-level COA with BS/P&L Note IDs; Bank Recon (LedgerBalance + UnPresented - UnCredited); GMROI; Dual-Printer config (80mm Thermal + A4/Challan); Customer stock holds & missed sales.	Zero FKs on Sales/GL (26 FKs across 542 tables); hardcoded ALTER VIEW reports mutating schema per run; SQL Server 2008 .NET CLR DLLs (CreateFile, FTPFunc, sp_OACreate); cursor-based pricing (ufnGetDiscountedPrice); 15+ tblDataLog* SQL-replay sync tables; 30 hardcoded Attribute1ID..30ID columns; Restaurant/Tourism/Pharmacy bloat.
myPOS.pk / RetailPro (Web Research + Phases A–E)	Multi-authority Pakistan tax adapters (FBR Digital Invoicing & POS, PRA, KPRA, SRB) + PCT/HSN codes + 9-step real-time fiscal clearing with offline fiscal queue & verifiable QR (Tax Asaan App); Compliance & Expiry Alerts (PDC cheques, product expiry, business CR/licenses, staff ID/driving licenses); Hold Bill Removal & Line Item Removal alerts; Customer Pole Display; Weigh Scale barcode parsing; Multi-company/Multi-location consolidated HQ dashboards; 30+ vertical add-on packaging model.	WinForms/DevExpress desktop lock-in; plaintext sa/12345678 DB passwords; default admin/admin credentials; unsigned binaries.
InstaMsgs (Guide + DeepAudit 10 Docs)	Official Meta WhatsApp Cloud API & Instagram Messaging API integrations; "Ask Your Data" AI query quota tracking; declarative plugin.json manifest & UI slots; Visual Automation Canvas & stateful run engine; RAG confidence scoring + 5 escalation triggers + source citations; WhatsApp Templates approval workflow; Broadcast campaigns with opt-in consent & 24-hour window enforcement; HMAC-SHA256 webhooks with exponential backoff & DLQ; scoped API tokens; strict Internal vs. Public chat lane isolation.	Heavy microservices stack (Kong + Keycloak + ClickHouse + Go + Node + PostgreSQL) incompatible with low-spec shop/VPS hosting.
MintPOS v1.0.0 (42 Tables, 30 Triggers)	Multi-authority Pakistan + GCC tax readiness (FBR, PRA, KPRA, SRB, UAE FTA); differential Cash vs. Card tax rates (tax_percentage_cash / tax_percentage_card); drawer_log (no-sale drawer opens), cash_drops, voided_items, reprint_log_json; purchase_items.bonus_qty ("12+1 free"); party auto-discount & tax exemption; RFID staff login (rfid_uid); weigh-scale PLU/tare (is_weighted, tare_weight); update_modified_column() sync watermark loop guard.	Plaintext mintpos123 DB credentials; floating-point money columns; missing FKs; Windows-only PowerShell print workers; is_fake_tax_tx tax-evasion flags.
POS Pro v6.1 (Laravel SaaS 5 Docs)	Clean Laravel SaaS Control Plane (Business -> Plan -> PlanSubscribe -> BranchScope); custom domain/subdomain plan limits; affiliate & withdrawal system; manual + local payment gateways; Rack/Shelf/Warehouse hierarchy; rounding & change math; optional Modular HRM (Attendance, Leave, Payroll).	Client-side-only permission & subscription expiry checks; nulled license code; hardcoded API URLs; zero automated test suite.
Bagisto v2.5 (Selective Commerce Patterns)	Modular Laravel package layout; hybrid 3-tier catalog (relational core + indexed product_vehicle_fitments + schema-validated custom_attributes_json); stateless guest-to-auth cart (X-Cart-Token + atomic /store/cart/merge) + deterministic collectTotals() pipeline; concurrency-safe JSON condition-tree promotions (SELECT ... FOR UPDATE + idempotency_key); event-driven cache invalidation; tenant XML sitemaps; Medusa v2 compensating-step workflow reference.	Full EAV + product_flat sync drift; prettus/l5-repository; konekt/concord; Blade/Vue coupled storefront; cloud-only MagicAI.
1.3 Official Pakistan-First Terminology Standard (D-96)
Cryptic internal role codes (OW, MG, CA, AC, WH, SP, DRV, SUP, CUS) are database/code keys only and are strictly prohibited in UI labels, tooltips, exports, prints, and notifications. All terms resolve via the tenant-editable terminology dictionary (SCR-CONFIG-TERMS) across English, Urdu Nastaliq RTL, English+Urdu, and Roman Urdu:

Code Key	Approved UI Label (EN)	Urdu / Roman Urdu Default	Micro-Tooltip Clarification
OW	Owner	مالک / Malik	Full business control, configuration, and approvals
MG	Manager	مینیجر / Manager	Runs branch operations, approvals, and staff
CA	Cashier / Salesman	کیشیئر / سیلز مین	Counter billing, returns, and cash register
AC	Accountant	اکاؤنٹنٹ / Accountant	Ledgers, Khata, expenses, tax, and reconciliation
SP	Field Salesman	فیلڈ سیلز مین	Van sales, shop visits, and field collections
WH	Warehouse / Storekeeper	گودام / اسٹور کیپر	Receiving, rack put-away, picking, and stock counts
DRV	Delivery Driver	ڈلیوری ڈرائیور	Route stops, delivery proof (POD), and COD handover
SUP	Support Agent	سپورٹ ایجنٹ	Customer queries, tickets, and live chat
VENDOR	Supplier / Marketplace Vendor	سپلائر / وینڈر	Parts supplier or marketplace selling partner
CUS	Wholesale Customer / Dealer	ہول سیل گاہک / ڈیلر	Regular shopkeeper, mechanic, or dealer on trade rates
MECH	Referral Agent / Mechanic	ریفرل ایجنٹ / مکینک	Registered mechanic earning referral commission via QR card
GRN	GRN (Goods Receipt Note)	جی آر این (مال وصولی)	Confirms physical stock received against a PO
RMA	Return & Inspection	واپسی اور معائنہ	Inspect, grade, and restock/refund/claim returned parts
MASK	Hidden Sensitive Fields	خفیہ مالی کالم	Hides Cost, Margin, and Supplier Bank from unauthorized staff
RBAC	RBAC / Staff Permissions	عملے کے اختیارات	Controls screens, actions, and hidden fields per role
SLA	SLA (Response Time)	جوابی وقت (SLA)	Target reply/resolution time before escalation
MKT	FBA / FBM / FBD	FBA / FBM / FBD	Fulfilled by Amazon / Merchant / Fulfilled by Daraz
WMS_FLOW	Receive & Store → Pick & Collect → Verify, Pack & Label → Dispatch & Ship	وصولی → چنائی → پیکنگ → ترسیل	Simplified 4-stage warehouse execution terminology
1.4 Constitutional Architectural Rules
Zero-Code Configuration, Not Zero-Code Software Engineering: Owners configure supported DB connections/switching, modules, workflows, custom fields, layouts, roles, and AI policies via versioned GUI metadata (Draft -> Preview -> Validate -> Publish -> Rollback)—never editing source code or executing arbitrary PHP/JS.

Mandatory Strict Shop / Branch / Shift Gate (D-105 / D-120): Both UI (SCR-SHOP-GATE) and Backend Middleware (EnsureShopSessionOpen, returning HTTP 423 Locked / 403 SHOP_SESSION_CLOSED) block all operational and financial writes (POS sales, returns, cash payouts, Khata cash collections, dispatch/invoicing, stock movements) until the branch session and shift are officially OPEN.

One Unified Inventory Engine & One Unified Accounting Engine: Zero parallel stock balances or customer ledgers for Field Vans, E-Commerce, or Marketplaces; every movement writes to the append-only stock_movements ledger and double-entry journal_entries.

Day-1 Tenant Isolation (business_id) + Module #1 Hybrid SaaS Control Plane: Every operational table enforces business_id from Migration #1 with composite uniques (UNIQUE(business_id, sku)), supporting Single-Business (business_id = 1), Shared-DB Multi-Tenant SaaS, and Dedicated-DB Enterprise Routing (db_connection_name).

Strictly One-Way AI Intelligence Law: All 15 AI agents read via RBAC-filtered tools and generate editable amber drafts or escalation alerts (Generate -> Preview -> Edit -> Compare -> Approve -> Apply)—zero rogue core writes.

Permanent Anti-Pattern Ban List: Zero plaintext credentials/tax tokens; zero floating-point money (strict DECIMAL(18,4) or _minor integer minor units); zero missing FKs; zero client-only RBAC; zero bypassable terminal locks; zero Windows-only PowerShell print workers; zero fake tax flags; zero ALTER VIEW report mutations.
