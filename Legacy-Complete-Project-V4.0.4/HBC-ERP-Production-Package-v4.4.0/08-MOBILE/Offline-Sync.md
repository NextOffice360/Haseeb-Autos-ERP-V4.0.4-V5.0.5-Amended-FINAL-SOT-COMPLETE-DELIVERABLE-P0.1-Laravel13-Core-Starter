# Document Metadata
Document ID: DOC-MOB-003
Title: Offline Sync
Category: 08-MOBILE / Sync
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001, DOC-API-001

---
# Offline Sync

## 1. Law

Local capture is truth until sync; the device is authoritative for its own writes, the server
for projections. The outbox queues every mutation with an `Idempotency-Key`; upload batches
run **local-sales-first**; the server validates, fences writers by epoch, posts through the
domain services, and returns change-feed deltas. Writers advance only with `X-Writer-Epoch`;
a stale device re-syncs before writing.

## 2. Context-aware conflict resolution (ADOPT-02)

Blanket last-write-wins is banned. Entity classes are classified: **low-risk metadata**
(contact fields, notes, preferences) resolves LWW; **critical entity classes** (stock
quantities, pricing, financial amounts, document state) never auto-resolve - the server
answers HTTP 423, parks both node claims verbatim in `quarantine_disputes`, and the
Managerial Dispute Dashboard shows the field-side vs counter-side evidence for a human
decision (honour A, honour B, split, or back-order). Every decision lands in the audit trail
and the devices converge through the change feed.

## 3. MariaDB-native locking on reconciliation paths (ADOPT-04, PRD-LOCK-001..003)

Conflict resolution logic **must leverage MariaDB native locking primitives** to guarantee
ACID compliance during offline-to-online reconciliation. Concretely: quarantine inbox
processing and dispute application run under `SELECT ... FOR UPDATE` on the dispute row and
every affected stock row; idempotency-key registration and replay run under row locks so two
concurrent replays of the same key produce exactly one posting; stock movement and journal
posting take row locks inside the enclosing transaction; saga compensation application takes
the same locks (AM-02). The schema stays portable - the **transactional behavior** is
MariaDB-optimized in production. `sync.locking.strategy` = `native_mariadb` (production
default) | `portable_fallback` (CI-only, degraded guarantee, forbidden in production; the
health check asserts the production value). Engine-specific primitives beyond ANSI row locks
(e.g. `GET_LOCK()` for cross-instance scheduler guards) live in a documented locking adapter.

## 4. Operational contract

Battery <20% suspends OCR/bulk sync but never the POS core; background sync is opportunistic
(WorkManager/BGTask) with jittered backoff; the Sync Centre (SCR-SYNC) exposes queue depth,
last epoch, and conflict state per device; conflicts never block new local capture - they wait
in quarantine with money untouched.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.

## 5. Local store capacity and eviction law (AM-24, PRD-OFF-014..016)

Browser storage is quota-based and evicted **whole-origin** under storage pressure (MDN
Storage API): under the default best-effort mode the user agent may wipe the entire origin
bucket - outbox included - without warning. The laws:

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-OFF-014 | The local store is two-tier: a non-evictable slim POS index (product id/barcode -> name, price tuple, stock flag; customer id -> credit limit, balance, price level) and an LRU-evictable detail tier (fitment, alt codes, notes, images). Eviction MUST never remove a POS-critical tuple while offline mode is enabled | Forced-eviction simulation on a quota-capped origin still completes a cash sale and an within-limit credit sale |
| PRD-OFF-015 | The web/PWA client MUST call `navigator.storage.persist()` after first sync and surface `navigator.storage.persisted()` on the sync screen; `navigator.storage.estimate()` runs at boot and before bulk capture; `QuotaExceededError` triggers an immediate outbox flush and blocks non-critical detail caching | Persisted state visible; artificially reduced quota test flushes the outbox before any eviction |
| PRD-OFF-016 | Capacity sizing: the slim index is budgeted per branch scope (max products x ~250 bytes + max customers x ~200 bytes) and MUST fit the per-surface storage budget (50 MB web budget unchanged; Capacitor/Tauri SQLite budgets sized in the device PRDs) | Sizing table for the NFR-CAP-01/02 maxima documented; web budget respected at the 50k/100k maxima |

## 6. Canonical lock ordering and deadlock discipline (AM-26, PRD-LOCK-004..005)

The MySQL 8.4 manual's deadlock guidance: transactions that lock rows in a consistent order
"form well-defined queues and do not deadlock". Every multi-row locking path follows one
service and one order:

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-LOCK-004 | All stock-row locking flows through one `StockLockService`; it deduplicates and sorts `(business_id, product_id, location_id)` pairs deterministically before any `lockForUpdate()`; locking reads always hit an index | Architecture test asserts call sites; a 10-line invoice and a reverse-order concurrent transfer complete with zero deadlocks in a 200-iteration race test |
| PRD-LOCK-005 | Reconciliation and intake workers run `READ COMMITTED` isolation on locking-read paths, keep transactions short, and retry on deadlock (SQLSTATE 40001 / error 1213) with bounded backoff; deadlock counters are logged and alerted | An injected deadlock in a race test is retried and committed exactly once |

## 7. Sync retention floor and numbering on replay (AM-30, PRD-SYN-001..002)

A device whose cursor is older than the retention window re-bootstraps (Backend PRD 8.3),
while offline grace is configurable up to 30 days (SCR-SET-OFFLINE). The window must never
be shorter than the grace it has to cover, and final numbers are a server-side act:

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-SYN-001 | `sync_change_feed` + `sync_tombstones` retention MUST be >= the tenant's maximum configured offline grace + a 7-day margin; the retention setting is invariant-class (D-57 discipline) and cannot be set below the floor | Setting a 30-day grace with a 14-day retention is refused, naming the conflict |
| PRD-SYN-002 | Final document numbers are assigned by the server at replay commit, in commit order, under the sequence row's transactional lock (2.5); device-issued TMP numbers (PRD-OFF-013) never enter fiscal fields; gapless series stay available where the jurisdiction requires, at their stated concurrency cost | Two devices replaying overlapping offline sales receive strictly increasing numbers (gapless where configured); TMP strings absent from fiscal fields |

## 8. Offline credit exposure control (AM-33, PRD-CRD-001..002)

Multiple offline terminals can each approve credit against a stale cached balance; the sum
can exceed the limit until sync. The server is the authority:

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-CRD-001 | The server recomputes total credit exposure at replay; a summed offline-credit breach parks a credit-hold quarantine (like ADOPT-02 disputes) with an admin decision card (approve via approval flow / downgrade to cash / reject) - never silent acceptance, never auto-cancel | A simulated two-device breach parks exactly one hold; the ledger stays balanced; the decision is audited |
| PRD-CRD-002 | Owners MAY allocate per-device offline credit envelopes (sub-limits) enforced device-side; envelopes are a policy setting with provenance in the Configuration Trace Tool | An envelope is respected device-side; exceeding it requires an online re-check or fails offline |

## 9. Dependency-aware replay made operational (AM-40, PRD-SYN-003..005)

Backend PRD 8.2 already defines the outbox record's dependency set and dependency-respecting
replay. This section makes the mid-queue failure semantics explicit:

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-SYN-003 | An op parked by `423 sync.conflict.quarantined` or `422 business.hold` pauses ONLY operations whose dependency sets chain to it (directly or transitively); unrelated operations continue immediately; parked ops land in `sync_outbox_quarantine` with their aggregate key | 50-op replay with op #3 quarantined: ops #4..#50 complete; #3's dependents held and released on resolution |
| PRD-SYN-004 | Every offline-creatable entity carries a client-generated ULID (AM-06 public key); the server resolves client_ulid -> server_id inside the replay batch, and child rows (payments on invoices, lines on documents) reference the client ULID until the parent resolves | Offline chain customer -> credit sale -> partial payment replays in one batch with correct FK resolution |
| PRD-SYN-005 | Dependency edges are declared per record type (payment -> its invoice; line -> its document; GRN -> its PO); an op with no unresolved dependency never waits | Cycle/dangling-dependency test surfaces the exact undeclared edge |

## 10. Offline identity and operator attribution (AM-39, PRD-AUTH-010..012)

The device-credential architecture already exists (PRD-AUTH-001 device-bound tokens;
PRD-AUTH-008 enrolled keypairs, revocation). This section closes the offline-expiry and
shift-switch gaps:

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-AUTH-010 | The device sync credential (token or keypair) is revocable from the device registry and its expiry is >= the device's `max_offline_days` (default 7) or unset; `/api/v1/sync/operations` authenticates the device credential + `X-Writer-Epoch`, never an operator browser session | 7-day offline terminal replays its outbox on reconnect with zero 401s; revocation still blocks sync with 403 |
| PRD-AUTH-011 | Offline operator switching uses per-device cached verifiers (`device_operator_verifiers`, Argon2id/PBKDF2, expires_at, UNIQUE (business_id, device_id, user_id)); PWA keeps secrets in WebCrypto non-extractable keys, wrappers in Keychain/Keystore | Switch <= 3 s fully offline; expired verifier forces online re-enrollment; 5 failures lock out per policy |
| PRD-AUTH-012 | Every outbox row carries `operator_user_id` (+ shift reference where applicable) resolved at capture time; server-side attribution uses the row's operator, not the authenticating device | Replayed sales attribute to the acting cashier after a mid-day switch |

## 11. Envelope versioning and upcasters (AM-44, PRD-OFF-017..018)

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-OFF-017 | Every outbox item carries `contract_version` + `client_schema_version` from day one (mirrored on the idempotency row); the server supports N-1 payload upcasters so a backend deploy never 400-rejects queued v1 work | v1-recorded sale replays cleanly after a v2 contract deploy |
| PRD-OFF-018 | A local schema bump migrates or upcasts the outbox - it never discards unsynced work (PRD-OFF-003); app updates that alter local storage gate on outbox flush (8.4 security-update rule extended to schema-breaking updates) | Simulated destructive local migration retains and upcasts 30 queued sales |

## 12. Authoritative costing at commit (AM-41, PRD-COG-001..003)

| # | Requirement | Acceptance |
| --- | --- | --- |
| PRD-COG-001 | The server computes authoritative COGS at replay commit from the warehouse's current weighted moving average (3.4); the device's provisional cost is retained on the line (`provisional_unit_cost` -> `settled_unit_cost`) | Monday offline sale replayed Wednesday posts the Tuesday-average COGS with a variance line |
| PRD-COG-002 | Any provisional-vs-settled delta posts as a COGS variance journal; posted sales_invoices and past journals are never mutated (immutable-journals law) | Variance journal balances; original invoice unchanged |
| PRD-COG-003 | Landed costs allocated to a partially/fully consumed layer: the remaining on-hand portion adjusts inventory asset; the consumed portion posts to a COGS landed-cost variance journal; the valuation-vs-ledger incident rule (3.4) stays | Friday freight on Monday-received, Tuesday-sold stock reconciles ledger to valuation exactly |
