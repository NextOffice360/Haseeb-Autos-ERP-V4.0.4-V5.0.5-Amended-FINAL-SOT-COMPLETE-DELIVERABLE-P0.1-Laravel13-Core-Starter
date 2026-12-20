# Rule: Schema & Migrations (load before any migration, model or schema edit)

- **Hybrid keys (AM-06):** `id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY` + `ulid
  CHAR(26)` (public/sync/trace key, indexed, UNIQUE per business where client-created).
  FKs use the BIGINT PKs; every external reference, export and sync payload uses the ulid.
- **Tenant scoping (AM-28/38):** every business table carries `business_id BIGINT
  UNSIGNED NOT NULL`. The canonical **UK registry** is Data-Dictionary section 5:
  `branches/locations(code)`, `roles(role_code)`, `products(sku)`, `barcodes(barcode)`,
  `customers/suppliers(phone)`, `devices(device_code)`, and documents
  `(business_id, doc_no)` / `journals (business_id, je_no)`. Document-number series carry a
  **fiscal-year token in the prefix** where numbering resets per year - there are **no
  `fiscal_year_id` columns**; do not invent them without an amendment.
- **Migration lint (AM-38):** any `->unique()` on a tenant-owned table must have
  `business_id` as its leading column. CI fails otherwise.
- **Migration discipline:** additive expand-first, contract later (AM-35); every migration
  reviewed with `migrate --pretend` (AM-37); the initial P0 set applies the full UK registry
  (T4-01). Enum values are vocabulary-controlled (Data-Dictionary section 2) - e.g.
  `goods_receipts.state` includes `PENDING_SYNC` (AM-02); never free-text a state.
- **Money/decimal:** DECIMAL(18,4) for unit costs and allocations; per-line allocation
  columns on `sales_invoice_lines`: `provisional_unit_cost`, `settled_unit_cost` (AM-41),
  `allocated_discount`, `allocated_rounding`, `net_refundable_total` (AM-42).
- **Stock:** `stock_movements` carries `unit_cost`, `cost_variance_posted` (AM-41).
  `stock_levels` has `lot_id` FK (AM-45) - free-text `lot_no` on levels is retired; lot
  identity lives in the `lots` table `UNIQUE (business_id, product_id, lot_no)`.
- **New tables this batch (registered in Data-Dictionary section 5):**
  `device_operator_verifiers` (offline PIN verifiers, Argon2id/PBKDF2 hashes,
  `UNIQUE (business_id, device_id, user_id)`, expires_at), `sync_outbox_quarantine`
  (parked ops: op_ulid, aggregate_key, depends_on_ulid, status
  quarantined/held_credit/resolved), `lots`.
- **Device credential columns (AM-39):** `devices.device_public_key`, `sync_token_hash`,
  `max_offline_days` (default 7), `revoked_at`.
- **Idempotency (AM-25 + AM-44):** `idempotency_keys` = request_hash, status
  (in_progress/completed), issuer_type/id, `contract_version`, `client_schema_version`,
  stored_response; `UNIQUE (business_id, idempotency_key)`.
- **Index changes are online** (MySQL 8.4 17.12.1: secondary/unique add/drop = INPLACE,
  concurrent DML, no rebuild) - but PK and PARTITION BY are create-time decisions (R-22).
- **Zero-loss:** when you amend a schema doc, annotate `[AM-xx]` in place; never delete the
  prior definition (it survives in `99-SOURCE-ARCHIVE` + backups).
