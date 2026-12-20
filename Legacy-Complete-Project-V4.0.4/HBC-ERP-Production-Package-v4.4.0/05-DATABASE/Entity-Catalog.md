# Document Metadata
Document ID: DOC-DB-002
Title: Entity Catalog
Category: 05-DATABASE / Entities
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-DB-001, DOC-DB-003

---
# Entity Catalog

## 1. Catalog rule

This catalog lists every domain with its owned entities (from the authoritative schema
inventory) and cites the ERD that draws the relationships. The full column-level DDL lives
with the schema inventory in `/99-SOURCE-ARCHIVE/` (ARTIFACT-05A Part C) and the key
entities' columns are specified in the Data Dictionary.

## 2. Domains and entities

- **Tenancy and identity** (12 tables): businesses, branches, users, roles, permissions, sessions, devices
- **Catalogue and pricing** (13 tables): categories, brands, units, tax codes, products, barcodes, alternate codes (product_alt_codes), price lists, rules
- **Customers and suppliers** (3 tables): customers, customer vehicles, suppliers
- **Inventory and warehouse** (12 tables): locations, stock levels, movements, adjustments, transfers, counts, batches
- **Purchasing** (6 tables): purchase orders and lines, goods receipts and lines, supplier invoices and lines
- **Sales, returns and orders** (16 tables): carts and lines, sales invoices and lines, quotations and lines, returns, orders, deliveries
- **Payments, cash and finance** (15 tables): payment intents, payments, cheques, cash sessions, expenses, journals, ledger, tax
- **Documents, messaging, support** (12 tables): files, upload sessions, documents, templates, print jobs, notifications, messages, cases
- **CRM, tasks and growth** (6 tables): leads, deals, activities, tasks, campaigns, loyalty ledger
- **Reporting, data and operations** (18 tables): saved views, dashboards, report schedules and exports, imports and errors, setup runs (setup_runs - AM-14 purpose: guided first-run setup run registry, PRD-TRN-001 skip/resume; proposed, owner to confirm)
- **Point of sale hardware** (3 tables): counters, counter seats, print profiles
- **Themes** (2 tables): themes and theme revisions
- **Channels, integrations and AI** (31 tables): channels, channel sync runs, channel orders, integrations, webhooks, deliveries, AI providers, prompts, tools, knowledge, usage
- **Sync and continuity** (3 tables): change feed (sync_change_feed), tombstones (sync_tombstones), shared keys (sync_shared_keys)
- **Domain & tenant routing** (4 tables): domains, DNS records, SSL certificates, domain health checks
- **SLA** (2 tables): SLA policies and SLA timers
- **Workflow engine** (2 tables): workflow definitions and workflow instances
- **Vendor Commerce Ecosystem** (12 tables): vendors, plans, commission rules, vendor products, listings, settlements, lines, performance, compliance, fulfilment models/rules, three-way inventory ownership
- **FX** (1 tables): FX rates
- **White label** (1 tables): white-label branding and domain settings
- **Browser extension** (1 tables): browser extension sessions
- **PWA ecosystem** (1 tables): PWA installations
- **Abandoned cart** (1 tables): abandoned carts and recovery state
- **Returns RMA** (2 tables): return inspections and return dispositions

## 3. Relationship ERDs

Four ERDs carry the relationship load: core kernel (tenancy, catalogue, inventory, sales,
finance), procurement/GRN, sync/quarantine/webhooks, and the domain ownership map. Each exists
as mermaid `erDiagram` + drawio + svg + png.


### D-ERD-CORE - Core Kernel ERD - Tenancy, Catalogue, Inventory, Sales, Finance

Source document: `/05-DATABASE/ERD.md`

```mermaid
erDiagram
    businesses branches ||--o{ : "hosts"
    businesses users ||--o{ : "employs"
    branches locations ||--o{ : "stock locations"
    users sessions ||--o{ : "opens"
    users devices ||--o{ : "registers"
    roles permissions ||--o{ : "field-level grants"
    products barcodes ||--o{ : "identifies"
    products stock_levels ||--o{ : "stocked at"
    products sales_invoice_lines ||--o{ : "sold as"
    stock_levels stock_movements ||--o{ : "journals"
    customers customer_demands ||--o{ : "raises"
    customers sales_invoices ||--o{ : "buys"
    sales_invoices sales_invoice_lines ||--o{ : "has"
    sales_invoices payments ||--o{ : "settled by"
    journals journal_lines ||--o{ : "has"
    businesses {
        bigint business_id PK
        varchar legal_name
        varchar slug UK
        varchar fiscal_ids_json
        boolean is_active
    }
    branches {
        bigint branch_id PK
        bigint business_id FK
        varchar code UK
        varchar kind
    }
    users {
        bigint user_id PK
        varchar identifier UK
        varchar password_hash
        boolean is_active
    }
    roles {
        bigint role_id PK
        bigint business_id FK
        varchar role_code UK
        json permission_map
    }
    permissions {
        bigint permission_id PK
        bigint role_id FK
        varchar scope
        varchar field_set_json
    }
    products {
        bigint product_id PK
        bigint business_id FK
        varchar sku UK
        varchar part_no
        bigint category_id FK
        bigint brand_id FK
        bigint base_unit_id FK
        boolean is_active
    }
    barcodes {
        bigint barcode_id PK
        bigint product_id FK
        varchar barcode UK
        int pack_size
    }
    price_lists {
        bigint price_id PK
        bigint product_id FK
        varchar level
        decimal unit_price
        date effective_from
    }
    stock_levels {
        bigint stock_id PK
        bigint product_id FK
        bigint location_id FK
        decimal qty_on_hand
        decimal qty_reserved
        varchar lot_no
    }
    stock_movements {
        bigint movement_id PK
        bigint stock_id FK
        varchar move_type
        decimal delta
        varchar ref_doc_type
        bigint ref_doc_id FK
        varchar request_ulid UK
    }
    locations {
        bigint location_id PK
        varchar code UK
        varchar logical_kind
    }
    customers {
        bigint customer_id PK
        bigint business_id FK
        varchar name
        varchar phone UK
        varchar price_level
        decimal credit_limit
    }
    sessions {
        bigint session_id PK
        bigint user_id FK
        varchar kind
        timestamp expires_at
    }
    devices {
        bigint device_id PK
        bigint user_id FK
        varchar device_code UK
        varchar platform
    }
    customer_demands {
        bigint demand_id PK
        varchar doc_no UK
        bigint customer_id FK
        bigint product_id FK
        decimal qty_required
        decimal qty_delivered
        varchar state
    }
    sales_invoices {
        bigint invoice_id PK
        varchar doc_no UK
        bigint session_id FK
        bigint customer_id FK
        decimal total
        varchar payment_state
        varchar fiscal_state
        varchar request_ulid
    }
    sales_invoice_lines {
        bigint line_id PK
        bigint invoice_id FK
        bigint product_id FK
        decimal qty
        decimal unit_price
        json posted_snapshot
    }
    cash_sessions {
        bigint session_id PK
        bigint branch_id FK
        bigint user_id FK
        decimal opening_cash
        decimal closing_cash
        varchar state
    }
    payments {
        bigint payment_id PK
        bigint invoice_id FK
        varchar method
        decimal amount
        varchar reference
    }
    journals {
        bigint journal_id PK
        varchar je_no UK
        varchar source_type
        bigint source_id FK
        boolean balanced
        boolean posted
    }
    journal_lines {
        bigint line_id PK
        bigint journal_id FK
        bigint account_id FK
        decimal debit
        decimal credit
    }
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
