# Document Metadata
Document ID: DOC-DB-003
Title: Data Dictionary + Database Mapping Catalog
Category: 05-DATABASE / Dictionary
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-DB-001, DOC-API-002

---
# Data Dictionary + Database Mapping Catalog

## 1. Key entities (column-level)

The columns below are the contract for the entities the ERDs draw; the remaining
179 tables follow the same conventions (snake_case, `business_id` scope, snapshots as JSON,
stable lowercase enum strings) and their full DDL is preserved verbatim in the archive.

| Entity | ERD | Columns (type name key) |
| --- | --- | --- |
| `businesses` | D-ERD-CORE | business_id (bigint PK); legal_name (varchar); slug (varchar UK); fiscal_ids_json (varchar); is_active (boolean) |
| `branches` | D-ERD-CORE | branch_id (bigint PK); business_id (bigint FK); code (varchar UK); kind (varchar) |
| `users` | D-ERD-CORE | user_id (bigint PK); identifier (varchar UK); password_hash (varchar); is_active (boolean) |
| `roles` | D-ERD-CORE | role_id (bigint PK); business_id (bigint FK); role_code (varchar UK); permission_map (json) |
| `permissions` | D-ERD-CORE | permission_id (bigint PK); role_id (bigint FK); scope (varchar); field_set_json (varchar) |
| `products` | D-ERD-CORE | product_id (bigint PK); business_id (bigint FK); sku (varchar UK); part_no (varchar); category_id (bigint FK); brand_id (bigint FK) ... |
| `barcodes` | D-ERD-CORE | barcode_id (bigint PK); business_id (bigint FK) [AM-28]; product_id (bigint FK); barcode (varchar UK); pack_size (int) |
| `price_lists` | D-ERD-CORE | price_id (bigint PK); business_id (bigint FK) [AM-28]; product_id (bigint FK); level (varchar); unit_price (decimal); effective_from (date) |
| `stock_levels` | D-ERD-CORE | stock_id (bigint PK); business_id (bigint FK) [AM-28]; product_id (bigint FK); location_id (bigint FK); qty_on_hand (decimal); qty_reserved (decimal); lot_id (bigint FK nullable) [AM-45] - free-text lot_no normalized away by AM-45, original preserved in the archive |
| `stock_movements` | D-ERD-CORE | movement_id (bigint PK); business_id (bigint FK) [AM-28]; stock_id (bigint FK); move_type (varchar); delta (decimal); ref_doc_type (varchar); ref_doc_id (bigint FK); unit_cost (decimal 18,4) [AM-41]; cost_variance_posted (boolean) [AM-41] ... |
| `locations` | D-ERD-CORE | location_id (bigint PK); business_id (bigint FK) [AM-28]; code (varchar UK); logical_kind (varchar) |
| `customers` | D-ERD-CORE | customer_id (bigint PK); business_id (bigint FK); name (varchar); phone (varchar UK); price_level (varchar); credit_limit (decimal) |
| `sessions` | D-ERD-CORE | session_id (bigint PK); business_id (bigint FK) [AM-28]; user_id (bigint FK); kind (varchar); expires_at (timestamp) |
| `devices` | D-ERD-CORE | device_id (bigint PK); business_id (bigint FK) [AM-28]; user_id (bigint FK); device_code (varchar UK); platform (varchar); device_public_key (varchar 512) [AM-39]; sync_token_hash (char 64) [AM-39]; max_offline_days (smallint, default 7) [AM-39]; revoked_at (timestamp null) [AM-39] |
| `customer_demands` | D-ERD-CORE | demand_id (bigint PK); business_id (bigint FK) [AM-38]; doc_no (varchar UK); customer_id (bigint FK); product_id (bigint FK); qty_required (decimal); qty_delivered (decimal) ... |
| `sales_invoices` | D-ERD-CORE | invoice_id (bigint PK); business_id (bigint FK) [AM-28]; doc_no (varchar UK); session_id (bigint FK); customer_id (bigint FK); total (decimal); payment_state (varchar) ... |
| `sales_invoice_lines` | D-ERD-CORE | line_id (bigint PK); business_id (bigint FK) [AM-28]; invoice_id (bigint FK); product_id (bigint FK); qty (decimal); unit_price (decimal); posted_snapshot (json); provisional_unit_cost (decimal) [AM-41]; settled_unit_cost (decimal) [AM-41]; allocated_discount (decimal) [AM-42]; allocated_rounding (decimal) [AM-42]; net_refundable_total (decimal) [AM-42] |
| `cash_sessions` | D-ERD-CORE | session_id (bigint PK); branch_id (bigint FK); user_id (bigint FK); opening_cash (decimal); closing_cash (decimal); state (varchar) |
| `payments` | D-ERD-CORE | payment_id (bigint PK); business_id (bigint FK) [AM-28]; invoice_id (bigint FK); method (varchar); amount (decimal); reference (varchar) |
| `journals` | D-ERD-CORE | journal_id (bigint PK); business_id (bigint FK) [AM-28]; je_no (varchar UK); source_type (varchar); source_id (bigint FK); balanced (boolean); posted (boolean) |
| `journal_lines` | D-ERD-CORE | line_id (bigint PK); business_id (bigint FK) [AM-28]; journal_id (bigint FK); account_id (bigint FK); debit (decimal); credit (decimal) |
| `suppliers` | D-ERD-PROC | supplier_id (bigint PK); business_id (bigint FK); name (varchar); phone (varchar UK); payment_terms (json) |
| `purchase_requisitions` | D-ERD-PROC | req_id (bigint PK); business_id (bigint FK) [AM-38]; doc_no (varchar UK); demand_id (bigint FK); state (varchar) |
| `purchase_orders` | D-ERD-PROC | po_id (bigint PK); business_id (bigint FK) [AM-28]; doc_no (varchar UK); supplier_id (bigint FK); state (varchar); request_ulid (varchar) |
| `purchase_order_lines` | D-ERD-PROC | line_id (bigint PK); po_id (bigint FK); product_id (bigint FK); qty_ordered (decimal); qty_received (decimal) |
| `gate_entries` | D-ERD-PROC | ge_id (bigint PK); business_id (bigint FK) [AM-38]; doc_no (varchar UK); po_id (bigint FK); entered_at (timestamp) |
| `goods_receipts` | D-ERD-PROC | grn_id (bigint PK); business_id (bigint FK) [AM-28]; doc_no (varchar UK); po_id (bigint FK); stage (varchar); state (varchar) |
| `goods_receipt_lines` | D-ERD-PROC | grn_line_id (bigint PK); grn_id (bigint FK); product_id (bigint FK); qty_accepted (decimal); qty_damaged (decimal); qty_short (decimal) |
| `supplier_invoices` | D-ERD-PROC | si_id (bigint PK); business_id (bigint FK) [AM-38]; doc_no (varchar UK); grn_id (bigint FK); total (decimal); match_state (varchar) |
| `landed_costs` | D-ERD-PROC | lc_id (bigint PK); grn_id (bigint FK); component (varchar); amount (decimal) |
| `devices` | D-ERD-SYNC | device_id (bigint PK); business_id (bigint FK) [AM-28]; device_code (varchar UK); tier (varchar); user_id (bigint FK); writer_epoch (bigint); device_public_key (varchar 512) [AM-39]; sync_token_hash (char 64) [AM-39]; max_offline_days (smallint, default 7) [AM-39]; revoked_at (timestamp null) [AM-39] |
| `idempotency_keys` | D-ERD-SYNC | id (bigint PK); ulid (char(26) UK); business_id (bigint FK); idempotency_key (varchar); request_hash (char(64)); status (varchar: in_progress/completed); issuer_type (varchar: device/api_client/session); issuer_id (bigint nullable); contract_version (varchar 16) [AM-44]; client_schema_version (varchar 16) [AM-44]; stored_response (json); created_at (timestamp); expires_at (timestamp); UNIQUE (business_id, idempotency_key) - extended by AM-25 (batch 3); the original (key PK; device_id FK; stored_response; created_at) is preserved in the archive |
| `sync_change_feed` | D-ERD-SYNC | change_id (bigint PK); business_id (bigint FK); entity (varchar); entity_id (bigint); epoch (bigint); payload (json) |
| `sync_tombstones` | D-ERD-SYNC | tombstone_id (bigint PK); business_id (bigint FK) [AM-28]; entity (varchar); entity_id (bigint); deleted_at (timestamp) |
| `sync_shared_keys` | D-ERD-SYNC | key_id (bigint PK); scope (varchar); secret_blob (json) - purpose (AM-14, proposed, owner to confirm): per-scope shared key registry used by the sync/failover controller for fallback pairing and writer-epoch signing |
| `setup_runs` | Reporting, data and operations | setup_run_id (bigint PK); state (varchar); resumed_at (datetime) - purpose (AM-14, proposed, owner to confirm): one row per guided first-run setup execution (start/resume/complete), the persistence of PRD-TRN-001 skip/resume |
| `quarantine_disputes` | D-ERD-SYNC | dispute_id (bigint PK); business_id (bigint FK) [AM-28]; entity_class (varchar); node_a_claim (json); node_b_claim (json); state (varchar); resolved_by (bigint FK) |
| `webhook_endpoints` | D-ERD-SYNC | endpoint_id (bigint PK); business_id (bigint FK); url (varchar); event_types (json); secret (varchar) |
| `webhook_deliveries` | D-ERD-SYNC | delivery_id (bigint PK); business_id (bigint FK) [AM-28]; endpoint_id (bigint FK); event_type (varchar); state (varchar); attempts (int) |

## 2. Enum states (stable vocabulary)

`sales_invoices.payment_state`: `unpaid / partial / paid / overpaid / void`; `fiscal_state`:
`pending / submitted / cleared / rejected / amended`; `goods_receipts.stage`: gate entry,
receiving bay, PO matching, physical counting, discrepancy recording, GRN draft, supervisor
approval, bin putaway; `purchase_orders.state` includes `PARTIAL_GRN`; logical stock
locations: `MAIN_WAREHOUSE`, `RETAIL_COUNTER`, `VAN_ROUTE_STOCK`, `PACKING_DISPATCH`,
`QUARANTINE_DAMAGED`; document prefixes per `00-GOVERNANCE/Naming-Conventions.md`.

## 3. Screen-to-database mapping (mandated catalog)

Per-screen database mappings live in the Screen Catalog (`Database mapping` line of every
block); they resolve to the domains above. The mapping is generated from the family table in
the catalog generator, so a screen can never claim a domain that does not exist.

## 4. Amendment tables (v4.1.0 - AM-01/AM-02, additive)

Two saga tables join the **Sync and continuity** domain for ADOPT-05 (PRD-SAGA-001); the
reconciliation columns below carry ADOPT-04's locking contract. Schema remains portable; the
locking behavior (not the schema) is MariaDB-optimized in production.

| Entity | ERD | Columns (type name key) |
| --- | --- | --- |
| `saga_instances` | D-ERD-SYNC | saga_id (bigint PK), request_ulid (varchar UK), saga_type (varchar), source_doc_type (varchar), source_doc_id (bigint FK), state (`running/compensating/held/completed/compensated/failed`), current_step (int), business_id (bigint FK), created_at (timestamp), updated_at (timestamp) |
| `saga_steps` | D-ERD-SYNC | step_id (bigint PK), saga_id (bigint FK), step_no (int), module (varchar), action (varchar), state (`pending/running/done/failed/compensating/compensated`), attempts (int), last_error_code (varchar), request_ulid (varchar UK), compensated_by_step_id (bigint FK) |

Amendment columns on existing tables: `quarantine_disputes.resolution_lock_token` (varchar,
row-lock guard token for ADOPT-04), `goods_receipts.state` gains value `PENDING_SYNC` (held
by compensation, AM-02), config rows gain `reason_text` + `set_by` + `set_at` + `config_version`
(already versioned; surfaced by the trace tool, AM-03).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.

> **AM-28 (batch 3) tenant-scope amendment** (PRD-TEN-001..003): every business table
> carries `business_id (bigint FK)` as the leading scoping column - rows above are updated
> in place; the original column lists are preserved in `99-SOURCE-ARCHIVE/` and in this
> register's evidence. Table-level unique keys that did not include the tenant become
> composite with `business_id` leading (e.g. `locations.code` UK -> `(business_id, code)`;
> `devices.device_code`, `sales_invoices.doc_no`, `journals.je_no` likewise). `devices` and
> `sessions` are tenant-scoped for revocation. Hot composite indexes lead with
> `business_id` (e.g. `(business_id, product_id, location_id)` on `stock_levels`), and the
> repository base-class scope (Backend PRD 2.4/3) applies uniformly - a query without the
> scope fails the tenant-scope test.


## 5. Amendment tables (v4.4.0 - batch 4, additive; AM-38/39/40/45)

| Entity | ERD | Columns (type name key) |
| --- | --- | --- |
| `device_operator_verifiers` | D-ERD-CORE | verifier_id (bigint PK); business_id (bigint FK); device_id (bigint FK); user_id (bigint FK); pin_verifier_hash (varchar - Argon2id/PBKDF2, offline unlock only); expires_at (timestamp); UNIQUE (business_id, device_id, user_id) [AM-39] |
| `sync_outbox_quarantine` | D-ERD-SYNC | quarantine_id (bigint PK); business_id (bigint FK); device_id (bigint FK); op_ulid (char 26); aggregate_key (varchar); depends_on_ulid (char 26 nullable); status (`quarantined/held_credit/resolved`); UNIQUE (business_id, op_ulid) [AM-40] |
| `lots` | D-ERD-CORE | lot_id (bigint PK); business_id (bigint FK); product_id (bigint FK); lot_no (varchar); UNIQUE (business_id, product_id, lot_no) [AM-45] - the audit assumed this table existed; it is registered here properly |

### Tenant-scoped unique-key registry (AM-38, replaces standalone UKs)

Every business-owned unique key is composite with `business_id` leading; the standalone UKs
below are superseded in the P0 migration set (originals preserved in the archive). Document
numbers stay unique per business; where numbering resets per fiscal year, the series prefix
carries the fiscal-year token so `(business_id, doc_no)` remains unique (2.5 numbering).

| Table | Superseded UK | Canonical UK |
| --- | --- | --- |
| branches | code | (business_id, code) |
| locations | code | (business_id, code) |
| roles | role_code | (business_id, role_code) |
| products | sku | (business_id, sku) |
| barcodes | barcode | (business_id, barcode) |
| customers | phone | (business_id, phone) |
| suppliers | phone | (business_id, phone) |
| devices | device_code | (business_id, device_code) |
| customer_demands | doc_no | (business_id, doc_no) |
| sales_invoices | doc_no | (business_id, doc_no) |
| purchase_requisitions | doc_no | (business_id, doc_no) |
| purchase_orders | doc_no | (business_id, doc_no) |
| gate_entries | doc_no | (business_id, doc_no) |
| goods_receipts | doc_no | (business_id, doc_no) |
| supplier_invoices | doc_no | (business_id, doc_no) |
| journals | je_no | (business_id, je_no) |

> **AM-38 DDL-timing correction:** MySQL 8.4 17.12.1 - adding/dropping a secondary or
> unique index is INPLACE with concurrent DML and NO table rebuild (only ADD PRIMARY KEY
> rebuilds). The day-1 requirement stands on correctness (cross-tenant collisions block
> inserts), not on DDL mechanics.
