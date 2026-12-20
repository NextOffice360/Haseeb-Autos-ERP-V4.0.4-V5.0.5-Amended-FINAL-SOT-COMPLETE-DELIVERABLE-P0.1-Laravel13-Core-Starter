# Document Metadata
Document ID: DOC-DB-004
Title: Entity Relationship Diagrams
Category: 05-DATABASE / ERD
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-DB-001, DOC-DB-002

---
# Entity Relationship Diagrams

## 1. ERD set

Four ERDs cover the platform: core kernel, procurement/GRN, sync + quarantine + webhooks, and
the domain ownership map. Each is generated as mermaid `erDiagram`, drawio, svg and png from
one model - the draw.io twin is guaranteed.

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

### D-ERD-PROC - Procurement + GRN ERD

Source document: `/05-DATABASE/ERD.md`

```mermaid
erDiagram
    suppliers purchase_orders ||--o{ : "receives"
    purchase_requisitions purchase_orders ||--o{ : "converted to"
    purchase_orders purchase_order_lines ||--o{ : "has"
    purchase_orders goods_receipts ||--o{ : "fulfilled by"
    gate_entries goods_receipts ||--o{ : "stages into"
    goods_receipts goods_receipt_lines ||--o{ : "has"
    goods_receipts supplier_invoices ||--o{ : "matched by"
    suppliers {
        bigint supplier_id PK
        bigint business_id FK
        varchar name
        varchar phone UK
        json payment_terms
    }
    purchase_requisitions {
        bigint req_id PK
        varchar doc_no UK
        bigint demand_id FK
        varchar state
    }
    purchase_orders {
        bigint po_id PK
        varchar doc_no UK
        bigint supplier_id FK
        varchar state
        varchar request_ulid
    }
    purchase_order_lines {
        bigint line_id PK
        bigint po_id FK
        bigint product_id FK
        decimal qty_ordered
        decimal qty_received
    }
    gate_entries {
        bigint ge_id PK
        varchar doc_no UK
        bigint po_id FK
        timestamp entered_at
    }
    goods_receipts {
        bigint grn_id PK
        varchar doc_no UK
        bigint po_id FK
        varchar stage
        varchar state
    }
    goods_receipt_lines {
        bigint grn_line_id PK
        bigint grn_id FK
        bigint product_id FK
        decimal qty_accepted
        decimal qty_damaged
        decimal qty_short
    }
    supplier_invoices {
        bigint si_id PK
        varchar doc_no UK
        bigint grn_id FK
        decimal total
        varchar match_state
    }
    landed_costs {
        bigint lc_id PK
        bigint grn_id FK
        varchar component
        decimal amount
    }
```

### D-ERD-SYNC - Sync, Quarantine + Webhooks ERD

Source document: `/05-DATABASE/ERD.md`

```mermaid
erDiagram
    devices idempotency_keys ||--o{ : "guards replays"
    devices sync_change_feed ||--o{ : "pulls"
    sync_change_feed sync_tombstones ||--o{ : "retires into"
    webhook_endpoints webhook_deliveries ||--o{ : "produces"
    devices {
        bigint device_id PK
        varchar device_code UK
        varchar tier
        bigint user_id FK
        bigint writer_epoch
    }
    idempotency_keys {
        varchar key PK
        bigint device_id FK
        json stored_response
        timestamp created_at
    }
    sync_change_feed {
        bigint change_id PK
        bigint business_id FK
        varchar entity
        bigint entity_id
        bigint epoch
        json payload
    }
    sync_tombstones {
        bigint tombstone_id PK
        varchar entity
        bigint entity_id
        timestamp deleted_at
    }
    sync_shared_keys {
        bigint key_id PK
        varchar scope
        json secret_blob
    }
    quarantine_disputes {
        bigint dispute_id PK
        varchar entity_class
        json node_a_claim
        json node_b_claim
        varchar state
        bigint resolved_by FK
    }
    webhook_endpoints {
        bigint endpoint_id PK
        bigint business_id FK
        varchar url
        json event_types
        varchar secret
    }
    webhook_deliveries {
        bigint delivery_id PK
        bigint endpoint_id FK
        varchar event_type
        varchar state
        int attempts
    }
```

### D-ERD-DOMAINMAP - 24-Domain Ownership Map (179 tables)

Source document: `/05-DATABASE/Master-DDD.md`

```mermaid
graph LR;
    dm0(Tenancy and identity)
    dm1(Catalogue and pricing)
    dm2(Customers and suppliers)
    dm3(Inventory and warehouse)
    dm4(Purchasing)
    dm5(Sales, returns and orders)
    dm6(Payments, cash and finance)
    dm7(Documents, messaging, support)
    dm8(CRM, tasks and growth)
    dm9(Reporting, data and operations)
    dm10(Point of sale hardware)
    dm11(Themes)
    dm12(Channels, integrations and AI)
    dm13(Sync and continuity)
    dm14(Domain & tenant routing)
    dm15(SLA)
    dm16(Workflow engine)
    dm17(Vendor Commerce Ecosystem)
    dm18(FX)
    dm19(White label)
    dm20(Browser extension)
    dm21(PWA ecosystem)
    dm22(Abandoned cart)
    dm23(Returns RMA)
    dm0 -- "brand / category FKs" --> dm1
    dm1 -- "price resolution" --> dm2
    dm2 -- "cart pricing" --> dm5
    dm4 -- "GRN posts movements" --> dm3
    dm5 -- "sales post movements" --> dm3
    dm5 -- "credit exposure" --> dm6
    dm6 -- "messaging consent" --> dm7
    dm5 -- "payment events" --> dm7
    dm12 -- "channel orders in" --> dm5
    dm16 -- "workflow instances" --> dm5
    dm11 -- "AI reorder suggestions" --> dm3
    dm13 -- "change feed mirrors" --> dm3
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
