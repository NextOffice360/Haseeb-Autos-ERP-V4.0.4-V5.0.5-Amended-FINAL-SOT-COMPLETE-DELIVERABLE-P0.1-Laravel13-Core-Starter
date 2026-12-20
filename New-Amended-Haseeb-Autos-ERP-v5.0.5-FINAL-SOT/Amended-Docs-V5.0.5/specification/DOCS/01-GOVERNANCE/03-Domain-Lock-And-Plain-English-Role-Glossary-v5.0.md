# 03 — Official Domain Lock, Naming Conventions & Plain-English Role Glossary

---

## 1. Official Domain & URL Standardization (`haseebautos.com` — Strictly NO `haseebautos.pk`)

| Surface / Service | Canonical Production URL | Tenant / Custom Domain Pattern |
| :--- | :--- | :--- |
| **Public Storefront (`WEB-STORE`)** | `https://haseebautos.com` | `https://{tenant_slug}.haseebautos.com` or verified custom domain |
| **Main ERP & Delegated Admin (`WEB-ERP`)** | `https://app.haseebautos.com` | `https://{tenant_slug}.app.haseebautos.com` |
| **Core API Gateway (`core-api`)** | `https://api.haseebautos.com/v1/` | Tenant resolved via RS256 JWT / OAuth 2.1 claim (never spoofable header) |
| **Operational MCP Gateway** | `https://api.haseebautos.com/mcp/{domain}` | Scoped virtual endpoints `/mcp/client/{client_id}` |
| **Commercial AI Agent Studio (`APP-AGENT-STUDIO`)** | `https://agents.haseebautos.com` | Embedded inside ERP at `/app/ai/studio` + Standalone SaaS |
| **Super Ghost Owner Control Plane** | *(Owner-only private masked origin/path — NEVER documented in public bundles)* | Strict `404` zero-enumeration masking + FIDO2 Passkey + mTLS/VPN |

---

## 2. Standardized App & Surface Naming (Self-Descriptive, Zero Jargon)

| Old Legacy Code | Official v5.0 Name | Primary Route | Description |
| :--- | :--- | :--- | :--- |
| `SURF-MAIN` | **`WEB-ERP`** | `/app/*` | Main Desktop/Web ERP Workspace & Delegated Admin |
| `SURF-POS` | **`WEB-POS`** | `/pos/*` | Fast Offline-First Counter Point-of-Sale Terminal |
| `SURF-STORE` | **`WEB-STORE`** | `/` (Storefront) | Public E-Commerce Storefront (Hybrid Modes A–D Pricing) |
| `SURF-WH` | **`APP-WMS`** | `/m/wms/*` | Mobile Warehouse App (Receive, Pick, Pack, Label, Dispatch) |
| `SURF-FIELD` | **`APP-FIELD`** | `/m/field/*` | Mobile Field Sales & Supply Van Management App |
| `SURF-DRIVER` | **`APP-DELIVERY`** | `/m/delivery/*` | Mobile Delivery Driver & Proof-of-Delivery App |
| `SURF-MSG` | **`APP-CHAT`** | `/m/chat/*` | 3-Mode Contextual Messenger & HITL Support Shared Inbox |
| *(New)* | **`APP-AGENT-STUDIO`** | `/app/ai/studio` | Visual + Conversational Node-Based AI Agent Builder (Embedded & Commercial SaaS) |
| `SURF-CUSTOMER` | **`PORTAL-CUSTOMER`** | `/account/*` | Authenticated Shopkeeper / Wholesale Dealer Portal |
| `SURF-SUPPLIER` | **`PORTAL-VENDOR`** | `/vendor/*` | B2B Supplier & Multi-Vendor Marketplace Portal |
| `SURF-EXT` | **`EXT-PRICE`** | Browser Side-Panel | Chrome/Edge/Brave/Opera/Firefox Competitor Price & Quick-Action Extension |
| *(New)* | **`SUPER-GHOST`** | *(Isolated Origin)* | Owner-Only Cryptographically Stealth Platform Control Plane |

---

## 3. Plain-English Role Glossary (Mandatory in UI — Never Show Cryptic 2-Letter Codes)

| Internal Policy Code | Mandatory UI Display Name (EN) | Urdu Label (UR) | Default Cost/Margin Visibility |
| :--- | :--- | :--- | :--- |
| `super_ghost` | *(Hidden from all tenant UIs)* | *(Hidden)* | Full Platform Supreme Access |
| `owner` | **Owner** | مالک (Owner) | Visible |
| `tenant_admin` | **Administrator** | ایڈمنسٹریٹر | Delegated by Owner/Super Ghost |
| `manager` | **Branch Manager** | برانچ منیجر | Configurable (Default Visible) |
| `accountant` | **Accountant** | اکاؤنٹنٹ | Visible |
| `cashier` | **Cashier** | کیشیئر | **STRICTLY HIDDEN (Server-Masked)** |
| `warehouse_keeper` | **Storekeeper (Warehouse)** | اسٹور کیپر | **STRICTLY HIDDEN** |
| `field_salesman` | **Field Salesman (Van)** | فیلڈ سیلز مین | **STRICTLY HIDDEN** |
| `delivery_driver` | **Delivery Driver** | ڈیلیوری ڈرائیور | **STRICTLY HIDDEN** |
| `support_agent` | **Support Agent** | سپورٹ ایجنٹ | **STRICTLY HIDDEN** |
| `vendor_partner` | **Supplier / Vendor** | سپلائر / وینڈر | Own Products Only |
| `customer_b2b` | **Wholesale / Shop Customer** | ہول سیل کسٹمر | **STRICTLY HIDDEN** |
| `referral_mechanic` | **Referral Agent / Mechanic** | ریفرل ایجنٹ / مکینک | **STRICTLY HIDDEN** |

---

## 4. Canonical Document Prefixes & Lineage Chain

| Prefix | Document Type | Order Category Isolation |
| :--- | :--- | :--- |
| `#CD` | Customer Demand (Listed or Unlisted Part) | Isolated Category 1 (`#CD`) |
| `#PR` | Purchase Requisition | Isolated Category 2 (`#PO` chain) |
| `#PO` | Purchase Order | Isolated Category 2 (`#PO` chain) |
| `#GE` | Gate Entry | Receiving Lineage |
| `#GRN` | Goods Receipt Note (8-Stage) | Receiving Lineage |
| `#SI` | Supplier Invoice (3-Way Matched) | Payables Lineage |
| `#QT` | Sales Quotation / Estimate | Pre-Sales Lineage |
| `#SO` | Sales Order | Isolated Category 3 (`#SO`) |
| `#MP` | Marketplace Order (Daraz/Shopify/etc.) | Isolated Category 4 (`#MP` — Zero Auto-PO) |
| `#INV` | Sales Invoice (POS / B2B / Online) | Revenue & FBR Lineage |
| `#TMP` | Offline Provisional Transaction (Auto-Reconciled) | Offline Outbox Lineage |
| `#DC` / `#GP` | Delivery Challan / Gate Pass | Dispatch Lineage |
| `#VAN` | Van Stock Issuance / EOD Settlement | Field Distribution Lineage |
| `#RMA` / `#CN` | Return Inspection / Fiscal Credit Note | Returns Lineage |
| `#JE` | Double-Entry Accounting Journal | General Ledger Lineage |
