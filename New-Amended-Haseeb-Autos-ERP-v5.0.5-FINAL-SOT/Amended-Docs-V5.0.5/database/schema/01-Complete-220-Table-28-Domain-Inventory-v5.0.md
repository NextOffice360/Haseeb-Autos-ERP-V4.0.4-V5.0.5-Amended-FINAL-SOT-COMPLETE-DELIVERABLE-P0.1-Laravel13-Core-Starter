# 01 — Complete Database Architecture & 220-Table Domain Ownership Inventory (`v5.0-FINAL-SOT`)

**Evolution Summary:** Preserves all **179 canonical tables** from `v4.0-SOT` + adds **41 new tables** from Batch 4 (`AM-38..AM-45`), `PRD-ISL-001`, Multi-Tenant `SaaS-Control`, Hybrid RAG v2.0 (MariaDB 11.8 `VECTOR`), Dual-Role MCP & API Key Vault, Commercial `APP-AGENT-STUDIO`, Hardware/Voice Model Catalog, OCR Auto-Fill Provenance, and Super Ghost Control Plane = **220 Authoritative Tables across 28 Isolated Domains**.

---

## 1. Universal Table Engineering Standards (Mandatory Across All 220 Tables)

1. **Tenant Scoping (`AM-38`):** Every business-owned table MUST carry `business_id BIGINT UNSIGNED NOT NULL` as the leading column of every business unique index (`UNIQUE(business_id, ...)`). Raw standalone `UNIQUE` constraints on tenant fields are banned by CI lint.
2. **Hybrid Identifier Keys (`D-ULID`):** Surrogate `BIGINT UNSIGNED` PK for fast relational joins + `ulid CHAR(26) NOT NULL` (client-generatable offline) with `UNIQUE(business_id, ulid)` for global correlation, offline resolution (`AM-40`), and tenant logical restore (`AM-43`).
3. **Sync & Optimistic Concurrency Columns:** `version INT UNSIGNED NOT NULL DEFAULT 1`, `writer_epoch BIGINT UNSIGNED NOT NULL DEFAULT 1`, `created_at TIMESTAMP`, `updated_at TIMESTAMP`, `deleted_at TIMESTAMP NULL`.
4. **ANSI-Portable Column Types (Zero Lock-In):** `BIGINT`, `INT`, `DECIMAL(18,4)` in SQL storage (`AM-05`; minor-unit integer conversion strictly at payment-gateway transport adapters), `VARCHAR(n)` for enums/states (NEVER database `ENUM(...)`), `TEXT`, `JSON` (or `JSONB` via adapter on PostgreSQL), `BOOLEAN`, `TIMESTAMP` (UTC).

---

## 2. Complete 28-Domain Ownership Map (All 220 Tables)

| # | Domain / Module Owner | Table Count | Authoritative Tables |
| :--- | :--- | :---: | :--- |
| **01** | **Tenancy, Identity & Access** | 14 | `businesses`, `branches`, `users`, `roles`, `permissions`, `user_roles`, `sessions`, `devices`, `device_operator_verifiers` *(AM-39)*, `passkey_credentials`, `break_glass_grants`, `security_policies`, `access_policy_snapshots`, `user_preferences` |
| **02** | **Super Ghost Owner Control Plane** *(Isolated)* | 5 | `ghost_principals`, `ghost_sessions`, `ghost_delegations`, `ghost_audit_worm`, `ghost_kill_switches` |
| **03** | **SaaS Control, Plans & Multi-DB Router** | 8 | `saas_plans`, `saas_entitlements`, `tenant_subscriptions`, `tenant_usage_quotas`, `tenant_db_connections`, `db_schema_snapshots`, `db_migration_jobs`, `db_migration_verifications` |
| **04** | **Configuration, Numbering & Plugins** | 9 | `settings_registry`, `settings_values`, `settings_revisions`, `numbering_sequences`, `numbering_counters`, `plugins_registry`, `plugin_installations`, `custom_field_definitions`, `custom_field_values` |
| **05** | **Database-Driven Localization (Part 16)** | 9 | `locales`, `translation_keys`, `translation_values`, `translation_drafts`, `translation_releases`, `tenant_glossaries`, `translation_coverage_snapshots`, `translation_missing_logs`, `locale_formatting_rules` |
| **06** | **Catalogue, Fitment & Pricing** | 16 | `categories`, `brands`, `units`, `unit_conversions`, `tax_codes`, `products`, `product_variants`, `barcodes`, `product_alt_codes`, `vehicle_makes`, `vehicle_models`, `product_fitments`, `price_lists`, `price_rules`, `price_history`, `serialization_templates` |
| **07** | **Customers, Vehicles & Suppliers** | 4 | `customers`, `customer_vehicles`, `customer_credit_holds`, `suppliers` |
| **08** | **Unified Inventory & Warehousing** | 14 | `locations`, `storage_bins`, `lots` *(AM-45)*, `serial_numbers`, `stock_levels`, `stock_movements`, `stock_reservations`, `stock_adjustments`, `stock_transfers`, `stock_transfer_lines`, `stock_counts`, `stock_count_lines`, `stock_reconciliation_runs`, `replenishment_rules` |
| **09** | **Purchasing, Demands & 8-Stage GRN** | 11 | `customer_demands` *(AM-38 patched)*, `customer_demand_events`, `purchase_requisitions` *(AM-38)*, `purchase_orders`, `purchase_order_lines`, `gate_entries` *(AM-38)*, `goods_receipts`, `goods_receipt_lines`, `landed_costs`, `supplier_invoices` *(AM-38)*, `supplier_invoice_lines` |
| **10** | **POS Hardware, Shifts & Sales/Orders** | 19 | `counters`, `counter_seats`, `print_profiles`, `cash_sessions`, `cash_denominations`, `cash_skimming_logs`, `deleted_cart_line_audits`, `carts`, `cart_lines`, `quotations`, `quotation_lines`, `sales_orders`, `sales_order_lines`, `sales_invoices`, `sales_invoice_lines` *(AM-41/42)*, `returns`, `return_lines`, `deliveries`, `delivery_proofs` |
| **11** | **Field Sales & 14-Step Van Distribution** | 7 | `routes`, `route_customers`, `sales_visits`, `van_issuances`, `van_issuance_lines`, `van_eod_settlements`, `van_route_expenses` |
| **12** | **Payments, Finance, PDC & Tax** | 16 | `payment_intents`, `payments`, `payment_allocations`, `cheques_pdc`, `expenses`, `staff_advances`, `accounts_coa`, `journals`, `journal_lines`, `fiscal_periods`, `bank_reconciliation_sessions`, `bank_reconciliation_lines`, `tax_jurisdictions`, `tax_rule_sets`, `fiscal_submissions`, `fiscal_credit_notes` |
| **13** | **Documents, Visual Studios & Messaging** | 13 | `files`, `upload_sessions`, `documents`, `studio_templates`, `print_jobs`, `notifications`, `notification_rules`, `message_channels`, `message_templates`, `conversations`, `messages`, `internal_notes`, `support_cases` |
| **14** | **CRM, Tasks, Growth & Workshop** | 9 | `crm_leads`, `crm_deals`, `crm_activities`, `tasks`, `campaigns`, `loyalty_ledger`, `gift_cards`, `referral_agents`, `workshop_job_cards` |
| **15** | **Reporting, Data Quality & Imports** | 12 | `saved_views`, `dashboards`, `report_definitions`, `report_schedules`, `report_exports`, `import_jobs`, `import_rows`, `import_decision_queue`, `setup_runs`, `data_quality_checks`, `backup_runs`, `tenant_restore_jobs` |
| **16** | **Themes, UX Drafts & White-Label** | 6 | `themes`, `theme_revisions`, `whitelabel_configs`, `user_form_drafts`, `user_workspace_tabs`, `right_click_policies` |
| **17** | **Domain Routing, SLA & Workflow Engine** | 8 | `domains`, `domain_dns_records`, `ssl_certificates`, `domain_health_checks`, `sla_policies`, `sla_timers`, `workflow_definitions`, `workflow_instances` |
| **18** | **Channels, Webhooks & Safety Queue** | 9 | `channels`, `channel_sync_runs`, `channel_orders`, `channel_intake_queue` *(PRD-ISL-001)*, `integrations`, `webhook_endpoints`, `webhook_deliveries`, `domain_outbox_events`, `dead_letter_events` *(P0.2 R-7)* |
| **19** | **Offline Sync, Quarantine & Failover** | 6 | `idempotency_keys` *(AM-44)*, `sync_change_feed`, `sync_tombstones`, `sync_shared_keys`, `sync_outbox_quarantine` *(AM-40)*, `quarantine_disputes` |
| **20** | **Vendor Commerce Ecosystem (VCE)** | 12 | `vendors`, `vendor_plans`, `vendor_commission_rules`, `vendor_products`, `vendor_listings`, `vendor_settlements`, `vendor_settlement_lines`, `vendor_performance`, `vendor_compliance`, `vendor_fulfilment_rules`, `vendor_inventory_ownership`, `vendor_disputes` |
| **21** | **FX, Extension, PWA, ACR & RMA** | 6 | `fx_rates`, `extension_sessions`, `pwa_installations`, `abandoned_carts`, `rma_inspections`, `rma_dispositions` |
| **22** | **API Keys, OAuth 2.1/2.0 & MCP Fortress** *(NEW)* | 8 | `api_clients`, `api_client_logs`, `mcp_tool_catalog` *(P0.2 R-8)*, `mcp_servers_external`, `mcp_tool_hash_pins`, `mcp_invocation_audits`, `mcp_resource_subscriptions`, `mcp_apps_registry` |
| **23** | **Enterprise Hybrid RAG v2.0** *(NEW)* | 5 | `rag_knowledge_sources`, `rag_chunks` *(MariaDB 11.8 `VECTOR(1024)` + `FULLTEXT`)*, `rag_ingestion_jobs`, `rag_eval_runs`, `rag_feedback_queue` |
| **24** | **Commercial AI Agent Studio** *(NEW)* | 7 | `agent_studio_workspaces`, `ai_agents`, `agent_workflow_graphs`, `agent_node_executions`, `agent_eval_suites`, `agent_eval_results`, `webchat_embeds` |
| **25** | **Voice AI, Hardware Profiles & OCR Auto-Fill** *(NEW)* | 7 | `ai_model_catalog` *(`LICENSE_AUDIT_GATE`)*, `device_hardware_profiles`, `device_installed_models`, `voice_sessions`, `voice_transcripts` *(raw + normalized)*, `custom_voice_dictionaries`, `ocr_extraction_jobs` |
| **26** | **Immutable Audit & System Telemetry** | 2 | `audit_events` *(hash-chained ULID)*, `system_logs` |

*(Total = **222 Authoritative Tables** — adds `dead_letter_events` & `mcp_tool_catalog` from Phase P0.2 audit hardening; Note: `audit_events` now carries `chain_seq` + `prev_hash_sha256` per `R-6`)* *(Legacy ref: **220 Tables** — Every table owns a single authoritative module; zero cross-module direct writes.)*
