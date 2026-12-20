# ARTIFACT 05B ✚ — Backend Logic Plan (Per-Module Execution, Transactions, Queues)

> Stage-5 expansion required by the Owner directive ("full backend logics plan"). Derived **only** from canonical sources:
> RAW-28 Art. 02 module specs + Backend PRD v3.2-SOT (§0.12 sequences, §2.2 dictionary, §2.3 relationship rules) + Stage-4 Freeze baselines (FRZ-01…31) + Stage-5 ADR-022…025. No new business rules invented; every pattern cites its baseline.
> Status: Proposed — pending Owner ratification alongside the SPEC-PACKAGE.

---

## 0. Universal execution envelope (every module, every mutation)

| Invariant | Implementation | Baseline |
| --- | --- | --- |
| Transaction boundary | One DB transaction per use-case Action; no partial posts (§2.3 "one counter sale" shape) | Backend PRD §2.3 |
| Tenant scope | `ResolveTenantContext` + `BelongsToTenant` global scope; `business_id` leading column of every index/unique | FRZ-24 |
| Shop gate | `EnsureShopSessionOpen` → HTTP 423 `SHOP_SESSION_CLOSED` / 403 RBAC | FRZ-01 |
| Idempotency | `Idempotency-Key` persisted with payload hash; replay returns original response, never re-executes | Art. 06 §6.1 |
| Optimistic locking | `row_version` + `If-Match` ETag on concurrent edits | Art. 05 §5.1 |
| Ledger immutability | No UPDATE/DELETE on `stock_movements`, `journal_entries(+lines)`, `audit_events`, `pos_deleted_line_logs` — corrections are reversing entries; DB triggers enforce | Art. 05 §5.3 |
| Audit | Hash-chained `audit_events` row for every money/stock mutation (+ every doc) | Art. 05 §5.2 §7 |
| Events | Transactional outbox `outbox_events` written in the same transaction; post-commit dispatcher → listeners, Reverb hints, signed webhooks (backoff + DLQ) | Art. 04 §4.1 Event Bus |
| AI isolation | Agents write drafts only; apply happens through the same user-permission Action path | FRZ-23 / One-Way Law |
| Sync intake | Third-party webhooks → `channel_intake_queue` (dedup, 200-ACK <200 ms) → apply pipeline under row locks | FRZ-27/28 (Stage 5) |

## 1. Module logic plans (15 modules + SaaS/Studio engines)

**M01 Platform** — `PolicyEvaluationService` loads `t:{business_id}:policy:{rev}` from Redis, falls back to `policy_versions` (ADR-013); publish = new immutable revision + cache invalidate + `PolicyPublished` outbox row. `NumberingEngineService` allocates via `SELECT last_seq … FOR UPDATE` per (business_id, doc_type) inside the caller's transaction (no stored procedures — Art. 05 §5.3). Jobs: ScheduledBackupJob, AuditHashChainSealJob, DeviceSessionPruneJob, AsyncExportStreamJob.

**M02 Catalogue** — `PricingEngineService` is pure/in-memory: resolves tier → promo tree → guardrails (`not_for_discount`, `allow_below_cost`) → tax (cash/card differential) → returns price + **price trace** (§2.3 rule: every line stores which rules applied). Guardrail bypass only with `override_token` from step-up. Jobs: ProcessCsvImportJob (OpenSpout O(1)), RecalculateChannelMarginsJob.

**M03 Inventory** — every mutation = one append-only `stock_movements` row + one `stock_levels` upsert **in the same transaction**, location-typed (5 locations), cost from `CostingEngineService` (WAC default; FIFO/FEFO lot layers). Reservations expire via `ExpireStockReservationsJob` (default 168 h). Transfers are 2-sided: `transfer_out` at dispatch, `transfer_in` on receive with short-receipt variance row. Negative resulting stock requires `inventory.negative_override` + step-up token; blocked otherwise.

**M04 Sales / POS** — `PosCheckoutService.commit()` sequence: gate check → customer/credit check (`CreditControlService`) → line pricing via PricingEngine → promotion evaluation with `SELECT … FOR UPDATE` on coupon rows (concurrency-safe) → invoice+lines+payments+stock movements+cash-session entry+fiscal_queue+referral accrual (7-day maturity) → outbox `SaleCompleted`. Offline replay: Dexie outbox worker posts with original `Idempotency-Key` + `offline_temp_ref`; server treats replays as idempotent (5× replay = 1 effect). Anti-theft: cart-line deletion writes `pos_deleted_line_logs`; drawer/no-sale writes `drawer_log`; cash drops `cash_drops`.

**M05 Demand** — zero stock moves at creation; `AutoMatchArrivedGrnToDemandsJob` listens to `GrnPosted`, matches open demand lines FIFO, allocates reservations, prepares bilingual arrival notifications.

**M06/M07 Purchasing/Vendor** — `ProcurementService.approve()` enforces `po_approval_limit` tier + budget check; `GrnAutoLoadService` preloads PO lines; `PostPhysicalGrnCommand` posts Good→MAIN_WAREHOUSE, Damaged→QUARANTINE_DAMAGED, allocates landed cost (value/qty/weight basis), recomputes WAC, fires `GrnPosted`. `ThreeWayMatchService` diffs PO/GRN/supplier-bill OCR extraction (ADR-015 tiers).

**M08 Customers** — `CreditControlService.check()` on KHATA legs (limit + overdue auto-block threshold); aging evaluated nightly (`EvaluateCustomerAgingJob`); statements are parameterized reads from ledger tables (no views mutated).

**M09/M10 Field/Delivery** — van issue = custody transfer only (wh → van-01, 0 revenue, #SIV+#GP); `VanEodReconciliationService.submit()` computes Expected = Opening + Issued + Received − Sold + Returned − Damaged − Expired ± Transfers; any mismatch → mandatory disposition + supervisor token → immutable #DS; settlement posts return/damage movements. GPS breadcrumbs batched via `ProcessGpsBreadcrumbsJob`; route deviations by geo-fence radius setting.

**M11 Finance** — `DoubleEntryLedgerService.post()` validates `SUM(debit)==SUM(credit)` (DB CHECK + service check) and writes journal via posting map (cash/revenue/tax-payable/COGS — §2.3 example). PDC lifecycle: maturity alerts → clear or bounce; bounce auto-reopens the Khata balance (`onPdcBounceReopenKhata`). Fiscal queue: `DrainFiscalQueueJob` per authority adapter (FBR/PRA/KPRA/SRB), 24 h offline buffer, 72 h amendment lock → HTTP 451 (FRZ-02).

**M12 Messaging** — `LaneIsolationSerializer` strips Amber (internal) payloads at the API boundary before any external send (FRZ-17); cheapest-channel ladder with budget caps and quiet hours; automation runs are stateful with retries + compensating steps.

**M13 AI** — `ZeroCostAiRouterService` executes the 4-step chain (local vector → WebLLM WASM → Ollama → cloud) behind the Stage-5 device tiers (ADR-022: below-tier → silent cloud route, quota-ledger metering); `PromptInjectionGuardService` wraps external text in `<untrusted_data>`; `PolicyFieldStripper` masks cost/margin from context unless RBAC allows; drafts apply through user's own permissions only. OCR pipeline ADR-015 tiers with ≥90/70–89/<70 confidence routing.

**M14 Reporting** — dashboards read only from `kpi_rollups_daily` (FRZ-20); heavy exports stream via OpenSpout (>5k rows, O(1)); scheduled delivery walks the notification ladder; `ALTER VIEW` banned by CI.

**M15 Localisation** — bundles compiled per locale (`CompileI18nBundlesJob`); search normalization applies Urdu/Roman-Urdu phonetic maps before Meilisearch/FULLTEXT.

**SaaS-Control (Module #1)** — SHARED→DEDICATED routing resolves `db_connection_name` at tenant resolve; the 9-Step Migration Studio never switches connections without explicit Owner approval + rollback snapshot (Art. 04 §4.2).

## 2. Stage-5 additions to the logic plan (Proposed)

| Module | New logic | Baseline |
| --- | --- | --- |
| Integrations | `channel_intake_queue` transactional inbox: verify sig → persist raw → 200-ACK → async apply (schema → tenant → replay → row-locked stock check → apply/quarantine/duplicate); backpressure pauses P3 intake while offline replay pending; `OUT_OF_STOCK_CONFLICT` → decision card; anomalies → `needs_review`, never auto-fix | ADR-023 / FRZ-27–29 / PRD-ISL-001 |
| Device governor | Startup probe → tier cache; AI router consults tier; battery <20% / power-saver suspends background job classes (never POS); memory-pressure cache purge order | ADR-022 / FRZ-25–26 / PRD-DEV-001 |
| Voice capture | Android native ASR (ur-PK offline pack) → Web Speech → whisper.cpp WASM (T2/T3) → VPS; rule-first slot parser; confirmation-gated draft creation | ADR-024 / FRZ-30 / PRD-UXV-001 |
| Plugin security | Dual-layer scope enforcement (token + resource layer), no-execute CI lint, sandboxed slot renderer, boot-time revocation check | ADR-025 / FRZ-31 / PRD-PLS-001 |

## 3. Queue/job inventory (canonical names, from RAW-28 Art. 02 job tables + §0.12 sequences)

Profile 1 runs all jobs on the DB queue via cron; Profile 2 on Redis/Horizon. Long-listed jobs per module are already enumerated in ARTIFACT-02 §2.2 (`Jobs:` rows) — this plan adds only scheduling classes: **critical** (fiscal drain, sync replay, reservation expiry — every minute), **standard** (aging, scorecards, rollups — hourly/daily), **heavy** (OCR batches, exports, vector indexing — off-peak, governor-suspendable).
