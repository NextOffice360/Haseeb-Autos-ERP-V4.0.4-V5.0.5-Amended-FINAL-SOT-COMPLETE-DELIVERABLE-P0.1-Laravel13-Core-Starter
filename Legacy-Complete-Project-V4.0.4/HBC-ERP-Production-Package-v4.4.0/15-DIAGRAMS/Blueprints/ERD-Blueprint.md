# ERD Blueprint Pack

4 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-ERD-CORE` | Core Kernel ERD - Tenancy, Catalogue, Inventory, Sales, Finance | `Mermaid/ERD/D-ERD-CORE.mmd` | `Drawio/XML-Files/D-ERD-CORE.drawio` | /05-DATABASE/ERD.md |
| `D-ERD-PROC` | Procurement + GRN ERD | `Mermaid/ERD/D-ERD-PROC.mmd` | `Drawio/XML-Files/D-ERD-PROC.drawio` | /05-DATABASE/ERD.md |
| `D-ERD-SYNC` | Sync, Quarantine + Webhooks ERD | `Mermaid/ERD/D-ERD-SYNC.mmd` | `Drawio/XML-Files/D-ERD-SYNC.drawio` | /05-DATABASE/ERD.md |
| `D-ERD-DOMAINMAP` | 24-Domain Ownership Map (179 tables) | `Mermaid/ERD/D-ERD-DOMAINMAP.mmd` | `Drawio/XML-Files/D-ERD-DOMAINMAP.drawio` | /05-DATABASE/Master-DDD.md |

## D-ERD-CORE - Core Kernel ERD - Tenancy, Catalogue, Inventory, Sales, Finance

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
    device_operator_verifiers {
        bigint verifier_id PK
        bigint business_id FK
        bigint device_id FK
        bigint user_id FK
        varchar pin_verifier_hash
        timestamp expires_at
    }
    lots {
        bigint lot_id PK
        bigint business_id FK
        bigint product_id FK
        varchar lot_no
    }
    devices ||--o{ device_operator_verifiers : enrolls
    products ||--o{ lots : traces
```

**Note**: Business rules wired in: line snapshots survive price changes; movements point at documents, never users; a journal posts only when balanced; every qty change lands in stock_movements.

## D-ERD-PROC - Procurement + GRN ERD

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

**Note**: PO != GRN != Inventory != Supplier Invoice (D-101); damaged units route to QUARANTINE_DAMAGED, shortfalls keep the PO in PARTIAL_GRN.

## D-ERD-SYNC - Sync, Quarantine + Webhooks ERD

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
        bigint id PK
        char ulid UK
        bigint business_id FK
        varchar idempotency_key
        char request_hash
        varchar status
        varchar issuer_type
        bigint issuer_id
        json stored_response
        timestamp created_at
        timestamp expires_at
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
    sync_outbox_quarantine {
        bigint quarantine_id PK
        bigint business_id FK
        bigint device_id FK
        char op_ulid UK
        varchar aggregate_key
        char depends_on_ulid
        varchar status
    }
    devices ||--o{ sync_outbox_quarantine : holds
```

**Note**: HTTP 423 + quarantine is a data structure, not a code habit: disputes carry both node claims verbatim for the managerial dashboard (ADOPT-02).

## AM-25/AM-28 notes (batch 3)

**AM-25 - idempotency contract.** `idempotency_keys` is keyed by
`UNIQUE (business_id, idempotency_key)` with `request_hash`, a
`status` of `in_progress | completed`, and an issuer that may be a device,
an `api_client` or a web session (the original `device_id NOT NULL` design is
preserved in the archive). The writer atomically INSERTs the in_progress row
first; on duplicate key: `completed` replays the stored response,
`in_progress` answers `409 idempotency.in_progress` + Retry-After, and a
`request_hash` mismatch answers `409 idempotency.key_reused_with_different_payload`.

**AM-28 - tenant scope.** Every business entity in this diagram carries
`business_id` as the leading scoping column (canonical column lists in
Data-Dictionary); the entity boxes above show the original attribute sets and
are superseded by the dictionary rows on the tenancy point.

## D-ERD-DOMAINMAP - 24-Domain Ownership Map (179 tables)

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

**Note**: Generated from ARTIFACT-05A Part A. Heading says 23 domains, the table lists 24 rows - logged in the alignment register as DRIFT-DOM-01.

## AM-38..AM-45 notes (batch 4)

**AM-38.** All tenant-owned unique keys become composite with `business_id` leading
(registry in Data-Dictionary section 5); `customer_demands`, `purchase_requisitions`,
`gate_entries`, `supplier_invoices` gain `business_id` (four tables the earlier
tenant-scope pass had not listed).

**AM-39.** `devices` gains the device credential columns (public key, token hash,
max_offline_days, revoked_at); `device_operator_verifiers` holds offline PIN
verifiers per (business, device, user). The sync path authenticates the device
credential, never the operator's browser session; every outbox row carries
`operator_user_id` for attribution.

**AM-40.** `sync_outbox_quarantine` holds ops parked by 423/422; only their
dependents pause - unrelated operations continue; client ULIDs resolve to server IDs
inside the replay batch.

**AM-41/42.** `sales_invoice_lines` gains provisional/settled unit costs and the
largest-remainder allocation columns; `stock_movements` gains `unit_cost` and
`cost_variance_posted`.

**AM-45.** `stock_levels.lot_no` free text is normalized to `lot_id` FK; the `lots`
table is registered; mutations only via guarded atomic updates inside the movements'
transaction; nightly levels-vs-ledger reconciliation alerts on drift.
