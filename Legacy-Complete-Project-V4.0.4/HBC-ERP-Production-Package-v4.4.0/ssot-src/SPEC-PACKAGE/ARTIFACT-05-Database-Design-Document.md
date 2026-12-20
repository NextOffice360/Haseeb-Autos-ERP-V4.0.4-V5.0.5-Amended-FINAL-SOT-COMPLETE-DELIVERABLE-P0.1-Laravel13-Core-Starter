# ARTIFACT 05 — Database Design Document (DDD)

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 05 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- "Table Count: 193 baseline tables (179 core + 9 i18n + 5 B-01)" is the historical double-count the Stage-4 Freeze §2 corrected → canonical: 179 core; +9 i18n = 188; ~201 with Stage 1 namespaces; 214+ with Country/Industry Packs.
- Full 23-domain schema map + 143 API resource groups extracted from Backend PRD §2.2 → ARTIFACT-05A (generated, zero invention).
- Stage-5 data additions noted: channel_intake_queue (PRD-ISL-001), devices.capability_json/tier_code (PRD-DEV-001).

---

ARTIFACT 05: DATABASE DESIGN DOCUMENT (DDD)
5.1 Global Database Design Standards
Primary Production Engine: MariaDB 10.11.19+ (proven in CI across MySQL 8.4 LTS and PostgreSQL 16; adapter-ready for SQL Server and Replica-Set MongoDB).

Table Count: 193 baseline tables (179 core + 9 i18n + 5 B-01) expanded to 214+ tables covering Stage 1 Additions (Field Vans, AI Control Center, Hybrid OCR, Design Studios, Multi-DB Schema Intelligence, SaaS Control Plane, Candela/MintPOS/myPOS/InstaMsgs parity).

Primary Keys: CHAR(26) ULIDs (lexicographically sortable, offline-safe, zero auto-increment collision across devices).

Money & Quantities: Strict BIGINT minor units (_minor, e.g., paisa) or DECIMAL(18,4)—floating-point (FLOAT/DOUBLE) strictly prohibited.

Timestamps: UTC TIMESTAMP (created_at, updated_at, deleted_at) + 5 standard sync columns (sync_version, sync_cursor, origin_device_id, offline_temp_ref, last_synced_at).

Lookup Tables over Engine ENUMs: All statuses/states use VARCHAR(40) validated against lookup tables or application enums for 100% cross-DB portability.

Tenant Isolation: Every operational table includes business_id CHAR(26) NOT NULL as the leading column of composite indexes and composite unique constraints (UNIQUE(business_id, code)). Foreign keys enforce (business_id, parent_id) integrity.

Soft Delete Strategy: deleted_at TIMESTAMP NULL on master records (products, customers, suppliers, users, branches); hard deletes and soft deletes are strictly forbidden on immutable ledger tables (stock_movements, journal_entries, journal_lines, audit_events, print_audit_logs, pos_deleted_line_logs)—corrections occur exclusively via reversing entries.

Optimistic Locking & Versioning: row_version INT UNSIGNED NOT NULL DEFAULT 1 checked via If-Match ETag header on concurrent edits; policy_versions and schema_versions maintain immutable version history.

5.2 Core Canonical DDL (ANSI-Portable SQL)
SQL
-- 1. LANDLORD TENANCY & HYBRID SAAS CONTROL PLANE (Module #1)
CREATE TABLE businesses (
    id CHAR(26) PRIMARY KEY,
    slug VARCHAR(80) NOT NULL UNIQUE,
    legal_name VARCHAR(180) NOT NULL,
    ntn_number VARCHAR(30) NULL,
    strn_number VARCHAR(30) NULL,
    base_currency CHAR(3) NOT NULL DEFAULT 'PKR',
    db_routing_mode VARCHAR(20) NOT NULL DEFAULT 'SHARED', -- SHARED | DEDICATED
    db_connection_name VARCHAR(64) NULL,
    custom_domain VARCHAR(180) NULL UNIQUE,
    status VARCHAR(24) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subscription_plans (
    id CHAR(26) PRIMARY KEY,
    code VARCHAR(40) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    price_monthly_minor BIGINT NOT NULL DEFAULT 0,
    max_branches INT NOT NULL DEFAULT 1,
    max_users INT NOT NULL DEFAULT 5,
    max_skus INT NOT NULL DEFAULT 5000,
    allow_custom_domain TINYINT(1) NOT NULL DEFAULT 0,
    enabled_modules_json JSON NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. MANDATORY SHOP SESSION GATE & PKR DENOMINATION BLIND CLOSING
CREATE TABLE shop_sessions (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    branch_id CHAR(26) NOT NULL,
    terminal_id CHAR(26) NOT NULL,
    opened_by_user_id CHAR(26) NOT NULL,
    closed_by_user_id CHAR(26) NULL,
    variance_approved_by CHAR(26) NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'OPEN', -- OPEN | CLOSING_COUNT | VARIANCE_REVIEW | RECONCILED_CLOSED
    opening_float_minor BIGINT NOT NULL DEFAULT 0,
    expected_cash_minor BIGINT NOT NULL DEFAULT 0,
    counted_cash_minor BIGINT NULL,
    variance_minor BIGINT NULL,
    variance_reason_code VARCHAR(40) NULL,
    offline_temp_ref VARCHAR(64) NULL,
    opened_at TIMESTAMP NOT NULL,
    closed_at TIMESTAMP NULL,
    CONSTRAINT fk_shop_sess_biz FOREIGN KEY (business_id) REFERENCES businesses(id)
);
CREATE INDEX idx_shop_sess_active ON shop_sessions (business_id, branch_id, status);

CREATE TABLE shop_session_counts (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    shop_session_id CHAR(26) NOT NULL,
    count_type VARCHAR(16) NOT NULL, -- OPENING | CLOSING
    qty_pkr_5 INT NOT NULL DEFAULT 0,
    qty_pkr_10 INT NOT NULL DEFAULT 0,
    qty_pkr_20 INT NOT NULL DEFAULT 0,
    qty_pkr_50 INT NOT NULL DEFAULT 0,
    qty_pkr_100 INT NOT NULL DEFAULT 0,
    qty_pkr_500 INT NOT NULL DEFAULT 0,
    qty_pkr_1000 INT NOT NULL DEFAULT 0,
    qty_pkr_5000 INT NOT NULL DEFAULT 0,
    other_cash_minor BIGINT NOT NULL DEFAULT 0,
    total_counted_minor BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_ssc_sess FOREIGN KEY (shop_session_id) REFERENCES shop_sessions(id)
);

-- 3. HYBRID 3-TIER PRODUCT CATALOGUE + GUARDRAILS + VEHICLE FITMENT
CREATE TABLE products (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    product_code VARCHAR(64) NOT NULL,
    oem_code VARCHAR(64) NULL,
    name_i18n JSON NOT NULL, -- {"en": "...", "ur": "...", "roman_ur": "..."}
    category_id CHAR(26) NOT NULL,
    sub_category_id CHAR(26) NULL,
    brand_id CHAR(26) NULL,
    default_supplier_id CHAR(26) NULL,
    size_label VARCHAR(40) NULL,
    color_label VARCHAR(40) NULL,
    made_in VARCHAR(60) NULL,
    hs_pct_code VARCHAR(20) NULL,
    conversion_factor DECIMAL(18,4) NOT NULL DEFAULT 1.0000,
    cost_price_minor BIGINT NOT NULL DEFAULT 0,
    wholesale_price_minor BIGINT NOT NULL DEFAULT 0,
    retail_price_minor BIGINT NOT NULL DEFAULT 0,
    tax_pct_cash DECIMAL(6,3) NOT NULL DEFAULT 18.000,
    tax_pct_card DECIMAL(6,3) NOT NULL DEFAULT 18.000,
    not_for_discount TINYINT(1) NOT NULL DEFAULT 0,
    allow_price_change TINYINT(1) NOT NULL DEFAULT 1,
    allow_below_cost TINYINT(1) NOT NULL DEFAULT 0,
    blocked_for_sale TINYINT(1) NOT NULL DEFAULT 0,
    blocked_for_po TINYINT(1) NOT NULL DEFAULT 0,
    is_weighted TINYINT(1) NOT NULL DEFAULT 0,
    tare_weight_grams INT NOT NULL DEFAULT 0,
    custom_attributes_json JSON NULL,
    row_version INT NOT NULL DEFAULT 1,
    deleted_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_prod_biz_code UNIQUE (business_id, product_code)
);
CREATE INDEX idx_prod_biz_cat ON products (business_id, category_id, deleted_at);

CREATE TABLE product_vehicle_fitments (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    product_id CHAR(26) NOT NULL,
    vehicle_make VARCHAR(60) NOT NULL,
    vehicle_model VARCHAR(80) NOT NULL,
    year_from SMALLINT NOT NULL,
    year_to SMALLINT NOT NULL,
    engine_spec VARCHAR(60) NULL,
    CONSTRAINT fk_fit_prod FOREIGN KEY (product_id) REFERENCES products(id)
);
CREATE INDEX idx_fit_lookup ON product_vehicle_fitments (business_id, vehicle_make, vehicle_model, year_from, year_to);

-- 4. IMMUTABLE 5-LOCATION INVENTORY LEDGER (Zero Parallel Ledgers)
CREATE TABLE stock_movements (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    branch_id CHAR(26) NOT NULL,
    product_id CHAR(26) NOT NULL,
    location_type VARCHAR(32) NOT NULL, -- MAIN_WAREHOUSE | RETAIL_COUNTER | VAN_ROUTE_STOCK | PACKING_DISPATCH | QUARANTINE_DAMAGED
    bin_id CHAR(26) NULL,
    batch_id CHAR(26) NULL,
    movement_type VARCHAR(32) NOT NULL, -- opening | grn | van_issue | transfer_out | transfer_in | sale | dispatch | return | adjust | scrap
    qty_delta DECIMAL(18,4) NOT NULL,
    unit_cost_minor BIGINT NOT NULL,
    ref_doc_type VARCHAR(32) NOT NULL,
    ref_doc_id CHAR(26) NOT NULL,
    reason_code VARCHAR(40) NULL,
    actor_user_id CHAR(26) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_stk_mov_prod ON stock_movements (business_id, branch_id, product_id, created_at);

-- 5. COUNTER ANTI-THEFT (Candela & MintPOS Parity)
CREATE TABLE pos_deleted_line_logs (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    branch_id CHAR(26) NOT NULL,
    shop_session_id CHAR(26) NOT NULL,
    cart_tab_id VARCHAR(32) NOT NULL,
    product_id CHAR(26) NOT NULL,
    qty DECIMAL(18,4) NOT NULL,
    unit_price_minor BIGINT NOT NULL,
    actor_user_id CHAR(26) NOT NULL,
    client_ip VARCHAR(45) NULL,
    deleted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 6. DOUBLE-ENTRY ACCOUNTING & 4-LEVEL COA WITH BS/P&L NOTES
CREATE TABLE coa_accounts (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    parent_id CHAR(26) NULL,
    level_depth TINYINT NOT NULL, -- 1 Main, 2 Sub, 3 SubSub, 4 SubSubDetail
    account_code VARCHAR(32) NOT NULL,
    account_name VARCHAR(150) NOT NULL,
    account_type VARCHAR(20) NOT NULL, -- ASSET | LIABILITY | EQUITY | REVENUE | EXPENSE
    dr_bs_note_id VARCHAR(20) NULL,
    cr_bs_note_id VARCHAR(20) NULL,
    pl_note_id VARCHAR(20) NULL,
    is_system TINYINT(1) NOT NULL DEFAULT 0,
    CONSTRAINT uq_coa_code UNIQUE (business_id, account_code)
);

CREATE TABLE journal_entries (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    branch_id CHAR(26) NOT NULL,
    voucher_no VARCHAR(64) NOT NULL,
    voucher_date DATE NOT NULL,
    ref_doc_type VARCHAR(32) NULL,
    ref_doc_id CHAR(26) NULL,
    narration VARCHAR(500) NULL,
    total_debit_minor BIGINT NOT NULL,
    total_credit_minor BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'POSTED',
    created_by CHAR(26) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_je_balanced CHECK (total_debit_minor = total_credit_minor),
    CONSTRAINT uq_je_voucher UNIQUE (business_id, voucher_no)
);

-- 7. IMMUTABLE HASH-CHAINED AUDIT LOG & ACTIVITY TRAIL
CREATE TABLE audit_events (
    id CHAR(26) PRIMARY KEY,
    business_id CHAR(26) NOT NULL,
    branch_id CHAR(26) NULL,
    shop_session_id CHAR(26) NULL,
    actor_user_id CHAR(26) NOT NULL,
    override_user_id CHAR(26) NULL,
    actor_role VARCHAR(40) NOT NULL,
    device_id CHAR(26) NULL,
    surface_id VARCHAR(32) NOT NULL,
    entity_type VARCHAR(64) NOT NULL,
    entity_id CHAR(26) NOT NULL,
    action VARCHAR(64) NOT NULL,
    before_json JSON NULL,
    after_json JSON NULL,
    reason_code VARCHAR(40) NULL,
    ip_or_geo VARCHAR(80) NULL,
    offline_epoch BIGINT NULL,
    prev_hash CHAR(64) NOT NULL,
    event_hash CHAR(64) NOT NULL,
    server_timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_audit_entity ON audit_events (business_id, entity_type, entity_id, server_timestamp);
5.3 Views, Triggers, Stored Procedures & Multi-DB Portability Matrix
Views (Parameterized Application Rollups Only): Zero ALTER VIEW mutations. Read-only materialized rollup tables (kpi_rollups_daily, vw_stock_health_summary, vw_khata_aging_summary) always require WHERE business_id = ?.

Triggers: Minimal, portable safety triggers only:

trg_audit_events_no_update_delete: Blocks UPDATE/DELETE on audit_events and stock_movements at DB level.

trg_sync_watermark_guard: Adapted from MintPOS update_modified_column()—prevents infinite sync loops by bumping sync_cursor only when non-sync columns change.

Stored Procedures Policy: Business logic stored procedures (Candela's 291 T-SQL procs) are strictly rejected to preserve 3-engine SQL portability and automated Pest testing. Only atomic row-locked sequence allocation (SELECT last_seq FROM numbering_sequences WHERE ... FOR UPDATE) runs inside Laravel DB transactions.

Multi-DB Engine Type Parity Matrix:

Logical Type	MariaDB 10.11 / MySQL 8.4	PostgreSQL 16	SQL Server 2022	MongoDB 7+ (Replica Set Only)
ULID PK	CHAR(26)	CHAR(26)	NCHAR(26)	string (_id)
Money (Minor)	BIGINT	BIGINT	BIGINT	Int64 (NumberLong)
Quantity	DECIMAL(18,4)	NUMERIC(18,4)	DECIMAL(18,4)	Decimal128
JSON Metadata	JSON (LONGTEXT check)	JSONB (GIN indexed)	NVARCHAR(MAX) + ISJSON	Native BSON Document
ACID Multi-Row Lock	SELECT ... FOR UPDATE	SELECT ... FOR UPDATE	WITH (UPDLOCK, ROWLOCK)	Multi-doc ACID Session (Replica Set mandatory)
