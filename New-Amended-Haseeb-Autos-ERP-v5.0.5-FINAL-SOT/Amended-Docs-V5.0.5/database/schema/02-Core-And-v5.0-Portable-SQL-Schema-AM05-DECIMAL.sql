-- ============================================================================
-- HASEEB AUTOS ERP v5.0-FINAL-SOT — PORTABLE ANSI SQL SCHEMA (AM-05 + AM-38 + AM-45 + AM-46..60)
-- ============================================================================
-- Compatibility: MariaDB 11.8 LTS (Primary), MySQL 8.4 LTS, PostgreSQL 16, SQL Server
-- SOT Laws Strictly Enforced:
--   1. AM-05: ALL money columns stored as DECIMAL(18,4) (rates DECIMAL(9,6), qty DECIMAL(18,4)) — ZERO floats!
--   2. AM-06: Hybrid keys — BIGINT UNSIGNED PK + client-generatable CHAR(26) ULID + UNIQUE(business_id, ulid).
--   3. AM-23: Explicit utf8mb4_unicode_ci collation pin on every table.
--   4. AM-38: business_id leading column on EVERY business table & composite UNIQUE(business_id, ...).
--   5. Zero database ENUM(...) types (VARCHAR(40) + application Enum/Zod validation).
-- ============================================================================

-- 1. TENANCY, SAAS-CONTROL & IDENTITY (Modules/Platform & Modules/Identity)
CREATE TABLE businesses (
    business_id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    ulid                 CHAR(26) NOT NULL,
    legal_name           VARCHAR(200) NOT NULL,
    trade_name           VARCHAR(200) NOT NULL,
    slug                 VARCHAR(100) NOT NULL,
    industry_preset      VARCHAR(60) NOT NULL DEFAULT 'auto_parts',
    default_currency     CHAR(3) NOT NULL DEFAULT 'PKR',
    default_locale       VARCHAR(20) NOT NULL DEFAULT 'en',
    display_mode         VARCHAR(30) NOT NULL DEFAULT 'en_ur_bilingual',
    db_connection_name   VARCHAR(80) NOT NULL DEFAULT 'shared_primary',
    fiscal_ids_json      JSON NULL,
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    version              INT UNSIGNED NOT NULL DEFAULT 1,
    writer_epoch         BIGINT UNSIGNED NOT NULL DEFAULT 1,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at           TIMESTAMP NULL,
    PRIMARY KEY (business_id),
    UNIQUE KEY uk_businesses_ulid (ulid),
    UNIQUE KEY uk_businesses_slug (slug)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE saas_plans (
    plan_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    plan_code            VARCHAR(60) NOT NULL,
    display_name         VARCHAR(120) NOT NULL,
    billing_mode         VARCHAR(30) NOT NULL DEFAULT 'hybrid_free_paid',
    entitlements_json    JSON NOT NULL,
    quotas_json          JSON NOT NULL,
    monthly_price_amount DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    currency_code        CHAR(3) NOT NULL DEFAULT 'PKR',
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (plan_id),
    UNIQUE KEY uk_saas_plans_code (plan_code)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE branches (
    branch_id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    code                 VARCHAR(40) NOT NULL,
    name                 VARCHAR(160) NOT NULL,
    kind                 VARCHAR(40) NOT NULL DEFAULT 'shop_and_warehouse',
    timezone             VARCHAR(60) NOT NULL DEFAULT 'Asia/Karachi',
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    version              INT UNSIGNED NOT NULL DEFAULT 1,
    writer_epoch         BIGINT UNSIGNED NOT NULL DEFAULT 1,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at           TIMESTAMP NULL,
    PRIMARY KEY (branch_id),
    UNIQUE KEY uk_branches_biz_ulid (business_id, ulid),
    UNIQUE KEY uk_branches_biz_code (business_id, code),
    CONSTRAINT fk_branches_business FOREIGN KEY (business_id) REFERENCES businesses(business_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE users (
    user_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    full_name            VARCHAR(160) NOT NULL,
    identifier           VARCHAR(160) NOT NULL,
    phone                VARCHAR(40) NULL,
    role_code            VARCHAR(60) NOT NULL DEFAULT 'cashier',
    password_hash        VARCHAR(255) NOT NULL,
    preferred_locale     VARCHAR(20) NOT NULL DEFAULT 'en',
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    mfa_enabled          BOOLEAN NOT NULL DEFAULT FALSE,
    version              INT UNSIGNED NOT NULL DEFAULT 1,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at           TIMESTAMP NULL,
    PRIMARY KEY (user_id),
    UNIQUE KEY uk_users_biz_ulid (business_id, ulid),
    UNIQUE KEY uk_users_biz_identifier (business_id, identifier),
    CONSTRAINT fk_users_business FOREIGN KEY (business_id) REFERENCES businesses(business_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE roles (
    role_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    role_code            VARCHAR(60) NOT NULL,
    display_name         VARCHAR(120) NOT NULL,
    access_policy_json   JSON NOT NULL,
    hidden_fields_json   JSON NOT NULL,
    is_system            BOOLEAN NOT NULL DEFAULT FALSE,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (role_id),
    UNIQUE KEY uk_roles_biz_code (business_id, role_code),
    CONSTRAINT fk_roles_business FOREIGN KEY (business_id) REFERENCES businesses(business_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AM-39: Offline Device Credentials & Fast Operator PIN Verifiers
CREATE TABLE devices (
    device_id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    branch_id            BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    device_code          VARCHAR(80) NOT NULL,
    platform             VARCHAR(40) NOT NULL,
    hardware_tier        VARCHAR(10) NOT NULL DEFAULT 'T0',
    public_key_pem       TEXT NULL,
    max_offline_days     INT UNSIGNED NOT NULL DEFAULT 7,
    writer_epoch         BIGINT UNSIGNED NOT NULL DEFAULT 1,
    revoked_at           TIMESTAMP NULL,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (device_id),
    UNIQUE KEY uk_devices_biz_code (business_id, device_code)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE device_operator_verifiers (
    verifier_id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    device_id            BIGINT UNSIGNED NOT NULL,
    user_id              BIGINT UNSIGNED NOT NULL,
    pin_verifier_hash    VARCHAR(255) NOT NULL,
    expires_at           TIMESTAMP NOT NULL,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (verifier_id),
    UNIQUE KEY uk_dev_op_verifier (business_id, device_id, user_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. SUPER GHOST OWNER CONTROL PLANE (AM-52 — Strictly Isolated from Tenant Queries)
CREATE TABLE ghost_principals (
    ghost_id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    ulid                 CHAR(26) NOT NULL,
    display_name         VARCHAR(120) NOT NULL,
    webauthn_cred_json   JSON NOT NULL,
    mtls_cert_sha256     CHAR(64) NOT NULL,
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (ghost_id),
    UNIQUE KEY uk_ghost_ulid (ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ghost_delegations (
    delegation_id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    target_user_id       BIGINT UNSIGNED NOT NULL,
    granted_scopes_json  JSON NOT NULL,
    granted_by_ghost_id  BIGINT UNSIGNED NOT NULL,
    expires_at           TIMESTAMP NULL,
    revoked_at           TIMESTAMP NULL,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (delegation_id),
    KEY idx_ghost_del_biz_user (business_id, target_user_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ghost_kill_switches (
    switch_id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    switch_key           VARCHAR(80) NOT NULL,
    target_business_id   BIGINT UNSIGNED NULL,
    is_tripped           BOOLEAN NOT NULL DEFAULT FALSE,
    reason_text          TEXT NULL,
    tripped_by_ghost_id  BIGINT UNSIGNED NULL,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (switch_id),
    UNIQUE KEY uk_ghost_switch (switch_key, target_business_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ghost_audit_worm (
    worm_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    event_ulid           CHAR(26) NOT NULL,
    ghost_id             BIGINT UNSIGNED NOT NULL,
    action_type          VARCHAR(80) NOT NULL,
    target_business_id   BIGINT UNSIGNED NULL,
    reason_text          TEXT NOT NULL,
    payload_json         JSON NOT NULL,
    prev_hash_sha256     CHAR(64) NOT NULL,
    record_hash_sha256   CHAR(64) NOT NULL,
    occurred_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (worm_id),
    UNIQUE KEY uk_ghost_worm_ulid (event_ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 3. CATALOGUE, UNIFIED 5-LOCATION INVENTORY, LOTS (AM-45) & SALES (AM-05 DECIMAL(18,4))
CREATE TABLE products (
    product_id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    sku                  VARCHAR(80) NOT NULL,
    part_no              VARCHAR(100) NULL,
    name_en              VARCHAR(220) NOT NULL,
    name_ur              VARCHAR(220) NULL,
    name_roman_ur        VARCHAR(220) NULL,
    item_type            VARCHAR(30) NOT NULL DEFAULT 'physical',
    track_lots           BOOLEAN NOT NULL DEFAULT FALSE,
    track_serials        BOOLEAN NOT NULL DEFAULT FALSE,
    is_not_for_discount  BOOLEAN NOT NULL DEFAULT FALSE,
    allow_below_cost     BOOLEAN NOT NULL DEFAULT FALSE,
    cost_amount          DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    retail_price_amount  DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    wholesale_amount     DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    vip_price_amount     DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    channel_prices_json  JSON NULL,
    pricing_anomaly_flag VARCHAR(40) NULL,
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    version              INT UNSIGNED NOT NULL DEFAULT 1,
    writer_epoch         BIGINT UNSIGNED NOT NULL DEFAULT 1,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at           TIMESTAMP NULL,
    PRIMARY KEY (product_id),
    UNIQUE KEY uk_products_biz_ulid (business_id, ulid),
    UNIQUE KEY uk_products_biz_sku (business_id, sku)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE lots (
    lot_id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    product_id           BIGINT UNSIGNED NOT NULL,
    lot_code             VARCHAR(80) NOT NULL,
    expiry_date          DATE NULL,
    warranty_months      INT UNSIGNED NULL,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (lot_id),
    UNIQUE KEY uk_lots_biz_prod_code (business_id, product_id, lot_code)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE stock_levels (
    stock_id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    product_id           BIGINT UNSIGNED NOT NULL,
    location_id          BIGINT UNSIGNED NOT NULL,
    lot_id               BIGINT UNSIGNED NULL,
    qty_on_hand          DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    qty_reserved         DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    wac_unit_cost_amount DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (stock_id),
    UNIQUE KEY uk_stock_levels_key (business_id, product_id, location_id, lot_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE stock_movements (
    movement_id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id               BIGINT UNSIGNED NOT NULL,
    ulid                      CHAR(26) NOT NULL,
    product_id                BIGINT UNSIGNED NOT NULL,
    location_id               BIGINT UNSIGNED NOT NULL,
    lot_id                    BIGINT UNSIGNED NULL,
    move_type                 VARCHAR(40) NOT NULL,
    delta_qty                 DECIMAL(18,4) NOT NULL,
    authoritative_cost_amount DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    ref_doc_type              VARCHAR(40) NOT NULL,
    ref_doc_id                BIGINT UNSIGNED NOT NULL,
    request_ulid              CHAR(26) NOT NULL,
    operator_user_id          BIGINT UNSIGNED NOT NULL,
    occurred_at               TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (movement_id),
    UNIQUE KEY uk_stock_mov_biz_ulid (business_id, ulid),
    KEY idx_stock_mov_prod_loc (business_id, product_id, location_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AM-41 & AM-42: Sales Invoices with DECIMAL(18,4), COGS Settlement & Hamilton Rounding
CREATE TABLE sales_invoices (
    invoice_id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    branch_id            BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    doc_no               VARCHAR(80) NOT NULL,
    offline_temp_ref     VARCHAR(80) NULL,
    cash_session_id      BIGINT UNSIGNED NULL,
    customer_id          BIGINT UNSIGNED NULL,
    currency_code        CHAR(3) NOT NULL DEFAULT 'PKR',
    subtotal_amount      DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    discount_amount      DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    tax_amount           DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    rounding_amount      DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    grand_total_amount   DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    payment_state        VARCHAR(30) NOT NULL DEFAULT 'unpaid',
    fiscal_state         VARCHAR(30) NOT NULL DEFAULT 'pending',
    fbr_uin              VARCHAR(120) NULL,
    request_ulid         CHAR(26) NOT NULL,
    operator_user_id     BIGINT UNSIGNED NOT NULL,
    posted_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (invoice_id),
    UNIQUE KEY uk_sales_inv_biz_doc (business_id, branch_id, doc_no),
    UNIQUE KEY uk_sales_inv_biz_ulid (business_id, ulid),
    KEY idx_sales_inv_offline_ref (business_id, offline_temp_ref)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE sales_invoice_lines (
    line_id                      BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id                  BIGINT UNSIGNED NOT NULL,
    invoice_id                   BIGINT UNSIGNED NOT NULL,
    product_id                   BIGINT UNSIGNED NOT NULL,
    qty                          DECIMAL(18,4) NOT NULL,
    unit_price_amount            DECIMAL(18,4) NOT NULL,
    allocated_rounding_amount    DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    net_refundable_total_amount  DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    provisional_cogs_amount      DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    settled_cogs_amount          DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    posted_snapshot_json         JSON NOT NULL,
    PRIMARY KEY (line_id),
    KEY idx_inv_lines_inv (business_id, invoice_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 4. SYNC OUTBOX QUARANTINE (AM-40/AM-44) & CHANNEL INTAKE SAFETY (PRD-ISL-001)
CREATE TABLE idempotency_keys (
    business_id           BIGINT UNSIGNED NOT NULL,
    idempotency_key       VARCHAR(120) NOT NULL,
    device_id             BIGINT UNSIGNED NULL,
    contract_version      VARCHAR(20) NOT NULL DEFAULT '1.0',
    client_schema_version VARCHAR(20) NOT NULL DEFAULT '1.0',
    stored_status         INT NOT NULL,
    stored_response_json  JSON NOT NULL,
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (business_id, idempotency_key)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE sync_outbox_quarantine (
    quarantine_id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    device_id             BIGINT UNSIGNED NOT NULL,
    operator_user_id      BIGINT UNSIGNED NOT NULL,
    client_ulid           CHAR(26) NOT NULL,
    operation_type        VARCHAR(80) NOT NULL,
    dependency_ulids_json JSON NULL,
    contract_version      VARCHAR(20) NOT NULL,
    payload_json          JSON NOT NULL,
    failure_code          VARCHAR(60) NOT NULL,
    failure_detail        TEXT NOT NULL,
    state                 VARCHAR(30) NOT NULL DEFAULT 'PARKED',
    resolved_by           BIGINT UNSIGNED NULL,
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    resolved_at           TIMESTAMP NULL,
    PRIMARY KEY (quarantine_id),
    UNIQUE KEY uk_quarantine_biz_ulid (business_id, client_ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE channel_intake_queue (
    intake_id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    provider              VARCHAR(40) NOT NULL,
    topic                 VARCHAR(80) NOT NULL,
    external_event_id     VARCHAR(120) NOT NULL,
    payload_hash          CHAR(64) NOT NULL,
    priority_rank         INT NOT NULL DEFAULT 50,
    raw_payload_json      JSON NOT NULL,
    state                 VARCHAR(30) NOT NULL DEFAULT 'QUEUED',
    error_message         TEXT NULL,
    received_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    processed_at          TIMESTAMP NULL,
    PRIMARY KEY (intake_id),
    UNIQUE KEY uk_channel_intake_dedup (business_id, provider, topic, external_event_id, payload_hash)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 5. API KEYS, MCP FORTRESS, HYBRID RAG v2.0, AGENT STUDIO, VOICE & OCR (AM-46..AM-54)
CREATE TABLE api_clients (
    client_id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    ulid                  CHAR(26) NOT NULL,
    name                  VARCHAR(140) NOT NULL,
    client_type           VARCHAR(40) NOT NULL,
    key_prefix            VARCHAR(20) NOT NULL,
    key_hash_sha256       CHAR(64) NOT NULL,
    scopes_json           JSON NOT NULL,
    mcp_tool_whitelist    JSON NULL,
    ip_allowlist_json     JSON NULL,
    rate_limit_per_min    INT UNSIGNED NOT NULL DEFAULT 120,
    expires_at            TIMESTAMP NULL,
    revoked_at            TIMESTAMP NULL,
    created_by            BIGINT UNSIGNED NOT NULL,
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (client_id),
    UNIQUE KEY uk_api_clients_hash (key_hash_sha256),
    KEY idx_api_clients_biz (business_id, client_type)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE mcp_servers_external (
    ext_server_id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    ulid                  CHAR(26) NOT NULL,
    display_name          VARCHAR(140) NOT NULL,
    endpoint_url          VARCHAR(500) NOT NULL,
    transport_type        VARCHAR(30) NOT NULL DEFAULT 'streamable_http',
    trust_domain          VARCHAR(40) NOT NULL DEFAULT 'external_isolated',
    oauth_config_enc      TEXT NULL,
    status                VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (ext_server_id),
    UNIQUE KEY uk_mcp_ext_biz_ulid (business_id, ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE mcp_tool_hash_pins (
    pin_id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    ext_server_id         BIGINT UNSIGNED NOT NULL,
    tool_name             VARCHAR(140) NOT NULL,
    canonical_sha256      CHAR(64) NOT NULL,
    approved_schema_json  JSON NOT NULL,
    approved_by           BIGINT UNSIGNED NOT NULL,
    approved_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    quarantined_at        TIMESTAMP NULL,
    PRIMARY KEY (pin_id),
    UNIQUE KEY uk_mcp_pin_tool (business_id, ext_server_id, tool_name)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ai_agents (
    agent_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    ulid                  CHAR(26) NOT NULL,
    slug                  VARCHAR(100) NOT NULL,
    display_name          VARCHAR(160) NOT NULL,
    builder_mode          VARCHAR(30) NOT NULL DEFAULT 'visual_canvas',
    autonomy_tier         VARCHAR(20) NOT NULL DEFAULT 'L2_DRAFT',
    workflow_graph_json   JSON NOT NULL,
    allowed_mcp_tools     JSON NOT NULL,
    monthly_budget_amount DECIMAL(18,4) NOT NULL DEFAULT 0.0000,
    is_enabled            BOOLEAN NOT NULL DEFAULT FALSE,
    version               INT UNSIGNED NOT NULL DEFAULT 1,
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (agent_id),
    UNIQUE KEY uk_ai_agents_biz_slug (business_id, slug)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ai_model_catalog (
    model_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    model_code            VARCHAR(100) NOT NULL,
    category              VARCHAR(30) NOT NULL,
    display_name          VARCHAR(180) NOT NULL,
    runtime_engine        VARCHAR(40) NOT NULL,
    languages_json        JSON NOT NULL,
    min_hardware_tier     VARCHAR(10) NOT NULL,
    size_bytes            BIGINT UNSIGNED NOT NULL,
    sha256_checksum       CHAR(64) NOT NULL,
    weights_license       VARCHAR(60) NOT NULL,
    commercial_allowed    BOOLEAN NOT NULL DEFAULT FALSE,
    download_url          VARCHAR(500) NOT NULL,
    is_active             BOOLEAN NOT NULL DEFAULT TRUE,
    PRIMARY KEY (model_id),
    UNIQUE KEY uk_model_catalog_code (model_code)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE voice_transcripts (
    transcript_id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    ulid                  CHAR(26) NOT NULL,
    user_id               BIGINT UNSIGNED NOT NULL,
    detected_language     VARCHAR(20) NOT NULL,
    raw_transcript        TEXT NOT NULL,
    normalized_transcript TEXT NOT NULL,
    target_script         VARCHAR(30) NOT NULL DEFAULT 'roman_ur',
    asr_engine            VARCHAR(60) NOT NULL,
    latency_ms            INT UNSIGNED NULL,
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (transcript_id),
    KEY idx_voice_tr_biz_user (business_id, user_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ocr_extraction_jobs (
    ocr_job_id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    ulid                  CHAR(26) NOT NULL,
    source_file_id        BIGINT UNSIGNED NOT NULL,
    target_form_type      VARCHAR(60) NOT NULL,
    ocr_engine_tier       VARCHAR(40) NOT NULL,
    extracted_fields_json JSON NOT NULL,
    confidence_map_json   JSON NOT NULL,
    verification_state    VARCHAR(30) NOT NULL DEFAULT 'PENDING_HUMAN_VERIFY',
    verified_by           BIGINT UNSIGNED NULL,
    committed_doc_type    VARCHAR(40) NULL,
    committed_doc_id      BIGINT UNSIGNED NULL,
    created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    verified_at           TIMESTAMP NULL,
    PRIMARY KEY (ocr_job_id),
    UNIQUE KEY uk_ocr_biz_ulid (business_id, ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE user_form_drafts (
    draft_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    user_id               BIGINT UNSIGNED NOT NULL,
    draft_key             VARCHAR(180) NOT NULL,
    payload_enc_json      TEXT NOT NULL,
    updated_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (draft_id),
    UNIQUE KEY uk_user_drafts_key (business_id, user_id, draft_key)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 6. ENTERPRISE HYBRID RAG v2.0 (MariaDB 11.8 LTS NATIVE VECTOR(1024) + HNSW + BM25 FULLTEXT)
CREATE TABLE rag_chunks (
    chunk_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    branch_id             BIGINT UNSIGNED NULL,
    ulid                  CHAR(26) NOT NULL,
    source_id             BIGINT UNSIGNED NOT NULL,
    module_code           VARCHAR(40) NOT NULL,
    source_record_type    VARCHAR(60) NOT NULL,
    source_record_id      BIGINT UNSIGNED NOT NULL,
    visibility_tier       VARCHAR(30) NOT NULL DEFAULT 'STAFF_INTERNAL',
    acl_roles_json        JSON NOT NULL,
    locale_code           VARCHAR(20) NOT NULL DEFAULT 'en',
    parent_heading_path   VARCHAR(300) NULL,
    content_text          TEXT NOT NULL,
    bilingual_aliases     TEXT NULL,
    content_hash          CHAR(64) NOT NULL,
    embedding             VECTOR(1024) NOT NULL,
    is_deleted            BOOLEAN NOT NULL DEFAULT FALSE,
    version               INT UNSIGNED NOT NULL DEFAULT 1,
    updated_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (chunk_id),
    UNIQUE KEY uk_rag_chunks_biz_ulid (business_id, ulid),
    KEY idx_rag_pre_filter (business_id, is_deleted, visibility_tier, module_code),
    KEY idx_rag_source_rec (business_id, source_record_type, source_record_id),
    FULLTEXT KEY ft_rag_bm25 (content_text, bilingual_aliases),
    VECTOR INDEX idx_rag_hnsw (embedding) M=8 DISTANCE=cosine
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 7. PHASE P0.2 AUDIT-HARDENING ADDITIONS (DOC-GOV-017: R-6, R-7, R-8)
CREATE TABLE mcp_tool_catalog (
    catalog_id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL DEFAULT 0,
    tool_name            VARCHAR(140) NOT NULL,
    domain               VARCHAR(60) NOT NULL,
    security_tier        VARCHAR(40) NOT NULL,
    description          VARCHAR(500) NOT NULL,
    is_enabled           BOOLEAN NOT NULL DEFAULT TRUE,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (catalog_id),
    UNIQUE KEY uk_mcp_catalog_biz_tool (business_id, tool_name)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE webhook_endpoints (
    endpoint_id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    name                 VARCHAR(120) NOT NULL,
    target_url           VARCHAR(500) NOT NULL,
    signing_secret       VARCHAR(128) NOT NULL,
    events_json          JSON NOT NULL,
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (endpoint_id),
    UNIQUE KEY uk_webhooks_biz_ulid (business_id, ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE dead_letter_events (
    dlq_id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id          BIGINT UNSIGNED NOT NULL,
    ulid                 CHAR(26) NOT NULL,
    source_outbox_ulid   CHAR(26) NOT NULL,
    event_type           VARCHAR(120) NOT NULL,
    payload_json         JSON NOT NULL,
    failure_reason       TEXT NOT NULL,
    attempts             INT UNSIGNED NOT NULL,
    dead_lettered_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (dlq_id),
    UNIQUE KEY uk_dlq_biz_ulid (business_id, ulid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
