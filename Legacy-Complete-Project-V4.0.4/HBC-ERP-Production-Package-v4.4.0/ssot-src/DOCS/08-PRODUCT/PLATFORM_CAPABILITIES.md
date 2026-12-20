# Document Metadata
Document ID: DOC-PRD-002
Title: Enterprise Platform Capabilities Catalog
Category: Product Strategy & Roadmap
Owner: Chief Product Officer / ERP Domain Lead
Status: Active
Version: 3.0.0
Created Date: 2026-04-05
Last Updated: 2026-12-04
Related Documents: DOC-PRD-001, DOC-REQ-002, DOC-IMP-003

---

# Enterprise Platform Capabilities Catalog

## 1. Core Capability Pillars Across All Four Surfaces

### 1.1 Wholesale Catalog & Multi-UOM Pricing Engine
- **3-Tier Packaging Hierarchy**: Native conversion between `Base Unit (Piece)`, `Inner Pack`, and `Master Carton` with distinct barcodes, dimensions, and weights per tier.
- **Customer Tier Pricing & Volume Breaks**: Automatic calculation of `Retail`, `Wholesale`, `VIP`, and `Distributor` price tiers plus quantity-break discounts.

### 1.2 FEFO Batch/Lot Inventory & Multi-Warehouse Control
- **FEFO (First-Expired, First-Out) Allocation**: Automatically allocates stock from the earliest-expiring non-quarantined batch during sales order approval and wave picking.
- **Multi-Warehouse & Bin Topology**: Tracks automotive spare-parts stock across Central Distribution Warehouses, Branch Counters, and Bin/Rack locations with inter-warehouse stock transfer orders (`/app/warehouse`, `/m/transfers`).

### 1.3 Omnichannel Order-to-Cash (`/app/sales`, `/pos/*`, `/m/orders`, `/m/shop`)
- **Desktop ERP Sales Desk (`/app/sales`)**: High-density quotation, sales order, credit override, and invoicing workbench.
- **Touch POS Terminal (`/pos/register`, `/pos/shifts`, `/m/pos`)**: Fast barcode/PLU checkout (`QTY*CODE` scan multiplier), **8 independent named simultaneous carts**, `MultiCustomerInvoiceModal`, multi-UOM line switching, split tender, cash drawer drops, and Z-report reconciliation.
- **B2B Trade Customer Portal (`/m/shop`)**: Isolated wholesale spare-parts catalog (`SSB-01..10`), vehicle fitment lookup, collapsible Quick Basket Manager dock (`bottom-[60px]`), 1-tap reorder, promotional bundles, and full-width support chat.
- **Internal Staff Mobile ERP (`/m/*`)**: Dedicated touch-first operational screens for receiving, wave picking, cycle stocktake, credit approvals, invoicing, field sales (`/m/field-sales`), warehouse (`/m/warehouse`), delivery POD (`/m/delivery`), and Khata debt collection—equipped with an **Admin-switchable Expandable Floating Bottom Tab Bar vs Preserved Classic Fixed Bar** (`D-96`, `RAW-23`).

### 1.4 Enterprise Governance, Multi-Tenancy & Print Studio
- **Multi-Tenant Isolation**: Instant tenant context switching (`TENANT-001`..`004`), `business_id` scoping (`D-35`), subscription plan enforcement, and 8-metric quota monitoring.
- **10-Scope Owner Power Panel & Server-Side RBAC/ABAC Masking (`D-93`, `D-95`)**: Schema-driven policy engine (`GLOBAL`..`RECORD`) with Dynamic Custom Field Builder (`6` types; `file`/`image`/`calculated` planned), Draft → Diff → Publish → Rollback, and symmetric server-side masking of `costPrice`, `profitMargin`, and `supplierIban`.
- **Multi-Format Print Studio**: `58mm`/`80mm`/`112mm` thermal receipts, A4 tax invoices, delivery notes, warehouse picklists, and vector SVG Code-128 / QR barcode labels.

### 1.5 `v3.3.5-SOT` Modernization, Experience Themes, BI & Offline Portability
- **3 Independent Experience Themes (`D-94`)**: Frozen `enterprise-classic`, `nextgen-enterprise`, and flagship `hbc-branded-enterprise` (6 single-plane context-aware screens + live `HbcContextDock` + Chrome tab strip + optical prism `--brand-crimson` surfaces) plus the live **Typography & Readability Studio** (`11.5px` floor, Urdu Nastaliq RTL).
- **Marketplace Reverse-Pricing & OpenRouter-Inspired BI**: 10-channel profitability reverse-calculator (`src/core/reversePricing.ts`) and interactive stacked column telemetry (`EnterpriseAnalyticsChart` + `D-83` `<DataAwareTable />` fallback).
- **Context-Aware Staged AI, LIFO Overlays & Audio Studio**: Human-in-the-loop `ContextualAiModal` (`Generate -> Preview -> Edit -> Compare -> Approve -> Apply`), capture-phase LIFO dismissal stack (`src/lib/dismiss.ts`), calibrated WebAudio SFX Studio (`0–100%` gain), `registerType: 'prompt'` PWA Safe-Update Guard, and downloadable offline `file://` Demo ZIP (`/api/demo/download`).

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-05` | ERP Domain Lead | Initial module capability specifications. |
| `2.0.0` | `2026-04-12` | Chief Product Officer | Consolidated into `DOCS/08-PRODUCT/PLATFORM_CAPABILITIES.md`. |
| `3.0.0` | `2026-12-04` | Principal Full-Stack Architect | Removed legacy Cold Storage/Dry Ambient phrasing; added `v3.3.5-SOT` capabilities (Owner Power Panel, 3 Experience Themes, Live Typography Studio, 8-Cart POS, Reverse Pricing, Interactive BI, Configurable Expandable Mobile Bottom Bar, Staged AI, and Offline Demo ZIP). |
