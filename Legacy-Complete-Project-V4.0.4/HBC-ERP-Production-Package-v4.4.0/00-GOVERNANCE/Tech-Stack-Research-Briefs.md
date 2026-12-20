# Document Metadata
Document ID: DOC-GOV-012
Title: Tech Stack Research Briefs (v4.2.0 - Official Documentation Grounding)
Category: 00-GOVERNANCE / Research
Owner: Enterprise Architecture
Status: Active
Version: 4.4.0
Created Date: 2026-12-12
Last Updated: 2026-12-12
Related Documents: DOC-GOV-011 (Audit Verification Register), DOC-GOV-007 (Architecture Amendments)

---

# Tech Stack Research Briefs (v4.2.0)

Purpose: every technical decision in amendment batch 2 (`AM-04..AM-23`) is grounded in the
official documentation of the locked stack, verified 2026-12-12. Each brief lists the
official source, the verified fact, and the spec impact. Where a fact comes from community
practice rather than official docs it is labeled **community**.

## R-01 Laravel 13 runtime currency

- **Sources**: laravel.com/php/docs/releases (13.x); Laravel News "Laravel 13 Released" (2026-03-17, updated 2026-07-28).
- **Verified facts**: Laravel 13 requires **PHP 8.3 minimum**, supports 8.3-8.5; bug fixes to Q3 2027, security fixes to Q1 2028. New first-party capabilities: **Laravel AI SDK** (text, tool-calling agents, embeddings, audio, images, vector stores), **JSON:API resources**, **queue routing** (`Queue::route(Job::class, connection: ..., queue: ...)`), **`Cache::touch()`** (TTL extension without get+put), optional **native PHP attributes** on models/jobs/commands (15+ locations, backward compatible), vector/semantic search helpers (documented against PostgreSQL + pgvector - **not** applicable to the MariaDB shared host).
- **Spec impact**: the locked stack row "Laravel 13, PHP 8.4" is valid (8.4 is inside the supported range; the project pins 8.4 deliberately for its features). AM-22 adopts AI SDK *behind* the existing AI provider port (ports-and-adapters preserved), `Queue::route` for the P0-first sync priority queues, `Cache::touch` where TTL extension was previously get+put.

## R-02 Scramble (OpenAPI 3.1.0 generation) - verified from package source

- **Sources**: github.com/dedoc/scramble (README: "Docs are generated in OpenAPI 3.1.0 format"); package source inspected 2026-12-12 (`src/GeneratorConfig.php`, `src/Console/Commands/*`, `src/Contracts/DocumentTransformer.php`).
- **Verified facts**: `Scramble::configure(): GeneratorConfig` with **`preferPatchMethod()`** ("Force Scramble to use `PATCH` for `PUT|PATCH` routes", GeneratorConfig.php line 331), **`withDocumentTransformers(array|string|callable)`** (line 262) plus the `DocumentTransformer` contract; console commands **`scramble:export`**, **`scramble:cache`**, **`scramble:clear`**, **`scramble:analyze`**; `Scramble::enforceSchema(...)` for schema-rule enforcement; two default routes `/docs/api` + `/docs/api.json` (local-only by default, gate-controllable).
- **Spec impact** (AM-17): the 598-operation contract is generated from routes/FormRequests/Resources, exported to `contract/openapi.yaml` **in CI** (never computed live on shared hosting), `preferPatchMethod()` aligns PUT|PATCH registration with the PATCH-first Endpoint-Catalog, one `DocumentTransformer` per webhook payload family (64 catalogue events), `scramble:cache` on deploy, `enforceSchema` as a CI conformance gate feeding the D-38 black-box conformance suite.

## R-03 Octane / FrankenPHP worker mode and request-scoped state

- **Source**: laravel.com/php/docs/octane (Introduction; "Dependency Injection and Octane - Container Injection"; "Managing Memory Leaks").
- **Verified facts**: Octane "boots your application once, keeps it in memory, and then feeds it requests"; FrankenPHP is a supported server. Official rule: avoid injecting the application service container or HTTP request instance into the constructors of other objects; request injection is resolved per request; configuration-repository injection has its own documented caution.
- **Spec impact** (AM-16): although production P0 runs php-fpm (fresh container per request), the D-12/D-14 roadmap to Octane/FrankenPHP worker mode makes request-scoped resolution a **day-one** constraint: tenant/branch/writer-epoch/locale resolved in middleware and propagated via Laravel `Context`, never held in constructor-injected singletons; Pest arch test enforces it.

## R-04 Queues and scheduler (official options)

- **Sources**: laravel.com/php/docs/queues; laravel.com/php/docs/scheduling.
- **Verified facts**: worker options **`--stop-when-empty`** ("process all jobs and then exit gracefully") and **`--max-time`** ("process jobs for the given number of seconds and then exit"); scheduler needs a single cron entry (docs show every-minute) and provides **`withoutOverlapping`** to prevent parallel runs of the same task (explicitly "not a timeout" - pair with `--max-time`).
- **Spec impact** (AM-15): the shared-hosting cron worker recipe is `php -d register_argc_argv=On artisan queue:work --stop-when-empty --max-time=50` scheduled with `withoutOverlapping()` and a short lease (`--max-time` below the cron interval); queue-drain SLAs are expressed in measured cron intervals, not assumed minutes.

## R-05 Shared-hosting PHP CLI reality

- **Sources**: **community** (repeated independent accounts: `register_argc_argv` disabled in shared-host php.ini breaking `artisan` console entry points until enabled per call; `proc_open`/function disabling breaking workers on some hosts).
- **Verified facts**: real and common; not in official Laravel docs, hence recorded as community-established practice with a deploy-time probe rather than an assumption.
- **Spec impact** (AM-15): the cron-interval probe (X-08) and CLI capability probe (`register_argc_argv`, `proc_open`, `exec` availability) run at deployment and record results in the ops register; the hosting matrix documents per-host capability, not folklore.

## R-06 InnoDB index structure (why the hybrid PK)

- **Sources**: MySQL 8.4 Reference Manual §17.6.2.1 "Clustered and Secondary Indexes"; MySQL team engineering blog (lefred) "InnoDB: Primary Key always included in secondary indexes".
- **Verified facts**: InnoDB uses the PRIMARY KEY as the clustered index; "when you define a secondary index, the secondary index includes the Primary Key as the right-most column". A CHAR(26) ULID PK - up to 104 bytes when indexed under utf8mb4 (26 chars x 4 bytes), 26 bytes under ascii_bin - is carried into **every** secondary index entry; BIGINT UNSIGNED is 8 bytes.
- **Spec impact** (AM-06): internal PKs stay BIGINT UNSIGNED AUTO_INCREMENT (ERD blueprint preserved); the ULID lives in a unique-indexed `ulid` column (ascii_bin) used by the API surface, sync payloads, webhooks and `X-Request-Id`, so "never auto-increment in the API surface" (Backend PRD §2.1 rule 5) remains true while every secondary index stays narrow.

## R-07 JSON across the three engines

- **Sources**: mariadb.com/docs (JSON Data Type: "MariaDB treats JSON as an alias for LONGTEXT" + JSON_VALID CHECK); mariadb.org blog "Making MariaDB understand MySQL JSON" ("In MySQL, the JSON type is a native type, while in MariaDB JSON is just an alias for LONGTEXT"); postgresql.org (PG17 release announcement: "JSON_TABLE is now available in PostgreSQL 17").
- **Verified facts**: MariaDB JSON = LONGTEXT alias with a JSON_VALID check (no binary JSON, no MySQL JSON functions parity); MySQL JSON is native binary; PostgreSQL 16 has **no** `JSON_TABLE` (it arrived core in PG17 - and the locked portability engine is PostgreSQL 16).
- **Spec impact** (AM-23): the existing ban on engine-specific JSON SQL is restated with engine evidence; JSON columns are declared as LONGTEXT + CHECK (json_valid(...)) so the same DDL is valid on MariaDB and MySQL; JSON shredding happens in PHP, never in SQL, until the exit-path review re-opens it per engine.

## R-08 Collation divergence (why the pin)

- **Sources**: mariadb.com/docs (Setting Character Sets and Collations: "From MariaDB 11.6 ... the default collation is utf8mb4_uca1400_ai_ci"); MySQL 8.4 default `utf8mb4_0900_ai_ci` and the documented cross-import failure "unknown collation utf8mb4_0900_ai_ci" on MariaDB; MariaDB 10.11 default `utf8mb4_general_ci`; Implementation PRD §8.4 (pin `utf8mb4_unicode_ci`).
- **Verified facts**: three engines, three different defaults for utf8mb4; a schema migrated with server defaults silently diverges across the CI matrix and can hard-fail in the MySQL→MariaDB direction.
- **Spec impact** (AM-23): every migration pins `charset=utf8mb4, collation=utf8mb4_unicode_ci`; `config/database.php` sets the collation explicitly (Laravel leaves it null and would inherit the server default); the schema-name registry CI check (AM-07) fails any migration that omits the pin.

## R-09 PostgreSQL 16 limits in the CI matrix

- **Source**: postgresql.org (PG17 announcement).
- **Verified facts**: PG16 lacks `JSON_TABLE`; locking PostgreSQL 16 (not 17) as the portability engine means the JSON_TABLE ban is a hard requirement, not a style preference.
- **Spec impact**: recorded in AM-23; the portability matrix may bump to PG17 later without changing the ban.

## R-10 Architecture testing (Pest + Deptrac)

- **Sources**: pestphp.com/docs/arch-testing; Pest v3 "Arch Presets" (including the Laravel preset); Mohamed Said, "Modular Monolith in Laravel: Bounded Contexts" ("Deptrac in CI turns architectural rules into failing builds, not suggestions").
- **Verified facts**: Pest provides `arch()` expectations and curated presets; Deptrac is the established PHP static-layer enforcement tool used in CI for bounded contexts.
- **Spec impact** (AM-19): CI runs Pest arch presets (laravel + php + security as applicable) plus module-boundary tests (no cross-module model imports - existing rule; no cross-module HTTP controllers - AM-20), with Deptrac as the static layer gate.

## R-11 Client stack currency check

- **Sources**: react.dev (React 19 stable Dec 2024; 19.3 Sept 2026); Microsoft TypeScript blog (TS 5.9 announced 2025-08-01); vite.dev ("Vite 8.0 is out!" - Rolldown integrated); npm @tailwindcss/vite (latest 4.3.5); tanstack.com (TanStack Table V9 stable announcement + migration guide); FTR-TBL-01 pins `@tanstack/react-table` 9.3.1; ionic.io (Capacitor 8 announcements; 8.5 "breaking minor" adopting UIScene); dexie.org (v4 line, 4.4.0 with blob/string offloading).
- **Verified facts**: every locked client version is real and current. Watch-item: Vite 8 embeds Rolldown, so plugin peer ranges (notably `@tailwindcss/vite`) must be checked in CI before upgrading the build.
- **Spec impact** (AM-22): stack table unchanged; CI pins the plugin peer ranges; TanStack Table v9 note recorded against the frontend PRD (already correct).

## R-12 Realtime process model (Reverb, SSE)

- **Sources**: laravel.com/php/docs/reverb (Reverb is a long-running first-party WebSocket server run as its own process); laravel.com/php/docs/octane (event-loop serving); Master-PRD PRD-RT-004.
- **Verified facts**: Reverb never runs under PHP-FPM; it is a daemon. SSE must be served by an event-loop runtime or a dedicated hub; each SSE stream on php-fpm pins one `pm.max_children` worker.
- **Spec impact** (AM-09): hosting/deployment docs corrected - shared hosting serves realtime via ETag polling until the P2 Octane/FrankenPHP step; SSE from event-loop runtime or dedicated hub only; Reverb shown as its own daemon node in D-DEPLOY.


## R-13 InnoDB deadlock minimization (MySQL 8.4 manual, 17.7.5.3)

Fetched 2026-12-12: https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks-handling.html

Key quotes: "When modifying multiple tables within a transaction, or different sets of rows
in the same table, do those operations in a consistent order each time. Then transactions
form well-defined queues and do not deadlock." Locking reads (`FOR UPDATE` / `FOR SHARE`):
"use a lower isolation level such as READ COMMITTED"; "Add well-chosen indexes ... so that
your queries scan fewer index records and set fewer locks"; "Keep transactions small and
short"; and on retries: "Deadlocks are not dangerous. Just try again." Diagnostics via
`SHOW ENGINE INNODB STATUS` and `innodb_print_all_deadlocks`.

Grounds AM-26 (canonical ordering service, READ COMMITTED, bounded 1213 retry).

## R-14 HTTP status taxonomy: 409 / 412 / 423 / 425

- RFC 9110 (HTTP semantics, httpwg.org/specs/rfc9110.html): If-Match 13.1.1; 409 Conflict
  15.5.10; 412 Precondition Failed 15.5.13. A client-supplied `If-Match` failing evaluation
  is a 412; a state conflict (including a server-side version check without If-Match) is a
  409. 423 Locked is RFC 4918 (WebDAV).
- RFC 8470 (httpwg.org/specs/rfc8470.html, fetched): 425 Too Early - "indicates that the
  server is unwilling to risk processing a request that might be replayed"; registered for
  TLS 1.3 early-data replay. NOT an idempotency-in-flight status.

Grounds AM-31 (canonical status table; audit's 425 suggestion corrected to
`409 idempotency.in_progress` + Retry-After, Stripe-style contract).

## R-15 Web storage quotas and eviction (MDN Storage API)

Fetched 2026-12-12: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API

The user agent decides the origin quota; values are estimates (obscured for
anti-fingerprinting, compression/de-duplication may apply). Under storage pressure,
eviction is **whole-origin**: "the entire data stored by this origin is cleared" (IndexedDB
+ Cache API together) for best-effort buckets. `navigator.storage.persist()` upgrades to a
persistent bucket (clears only with explicit user action); `navigator.storage.estimate()`
returns `{quota, usage}`.

Grounds AM-24 - and adds the audit-missed law that the outbox itself must survive:
persist() after first sync, estimate() at boot, QuotaExceededError -> forced outbox flush.

## R-16 Partitioning keys and unique keys (MySQL 8.4 manual, 26.6.1)

Fetched 2026-12-12: https://dev.mysql.com/doc/refman/8.4/en/partitioning-limitations-partitioning-keys-unique-keys.html

"All columns used in the partitioning expression for a partitioned table must be part of
every unique key that the table may have" - including the primary key (ERROR 1491/1503 on
violation). Exception: a table with no unique keys may partition on any compatible column.
Practical consequence for the ERP: a date-partitioned `sync_change_feed` needs
`PRIMARY KEY (id, created_at)` (composes with the AM-06 hybrid PK), and any dedup unique
key (e.g. `external_event_id`) must include the partition column or move to the
application/outbox layer.

Grounds AM-29. MariaDB 10.11 supports the same rule; the archive-and-truncate default
avoids the ALTER-privilege assumption on shared hosting entirely.

## R-17 MariaDB instant ADD COLUMN

Fetched 2026-12-12: https://mariadb.com/kb/en/instant-add-column-for-innodb/

Instant `ALTER TABLE ... ADD COLUMN` is "available for both old and new InnoDB tables";
the operation is metadata-only - "an O(1) operation to insert a special hidden record into
the table, and an update of the data dictionary" - and crash-safe. Limitations: not with a
hidden `FTS_DOC_ID` (FULLTEXT tables), not for `ROW_FORMAT=COMPRESSED`, cannot be imported
to older engines without a rebuild, and `NOT NULL` columns need a constant default.

Grounds AM-35: the "expand" half of expand-and-contract is near-zero-downtime on the
locked MariaDB 10.11 engine. Laravel's `->instant()` column modifier exposes this on
MySQL; on MariaDB the equivalent is achieved by the same algorithm where eligible.

## R-18 Laravel migrations (up/down contract, dry-run, isolation)

Fetched 2026-12-12: https://laravel.com/docs/12.x/migrations (13.x docs current per banner)

"The `up` method is used to add new tables, columns, or indexes to your database, while
the `down` method should reverse the operations performed by the `up` method."
`migrate:rollback` reverts the last batch; `migrate --pretend` prints the SQL without
executing it (the dry-run primitive behind AM-37's safety report); destructive commands
prompt in production unless `--force`; `migrate --isolated` takes an atomic cache lock for
multi-server deploys; `schema:dump` squashes migrations. Column modifiers `->instant()` and
`->lock('none')` (MySQL) expose online-DDL controls.

Grounds AM-35 (expand-and-contract law, forward-only destructive steps, --pretent review
gate) and AM-37 (dry-run report).

## R-19 Laravel pessimistic locking

Fetched 2026-12-12: https://laravel.com/docs/12.x/queries (Query Builder - "Pessimistic
Locking")

`sharedLock()` = `SELECT ... FOR SHARE`; `lockForUpdate()` = `SELECT ... FOR UPDATE`
("prevents the selected rows from being modified or selected by other shared locks until
the transaction is committed"). Both require an enclosing transaction.

Cross-engine trap noted in the same docs: MySQL/MariaDB automatically coerce strings to
integers in comparisons (non-numeric strings -> 0), PostgreSQL does not - added to the
portability watchlist beside AM-23's collation pin.

Grounds AM-26 (implementation primitive for the canonical lock ordering).

## R-20 Vector clocks vs the writer-epoch model

Reference: DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP
2007 (allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf). Dynamo uses vector
clocks to capture causality between divergent versions and distinguish concurrent updates
from ordering noise. (Standard literature reference; the PDF is cited by title/venue - the
sandbox fetch could not retrieve application/pdf.)

Scope decision (AM-36): the ERP's sync is single-writer (server-authoritative change feed
+ X-Writer-Epoch fencing), so vector clocks do NOT replace epochs; they attach to
`quarantine_disputes` node claims as causality metadata so the dispute UI can show
"A observed after B on device X" instead of wall-clock guesses.

## R-21 Append-only log sealing (RFC 9162 lineage)

Reference: RFC 9162, "Certificate Transparency Version 2.0" - the Merkle Tree Hash
construction for append-only, publicly verifiable logs (leaf hashes combined pairwise up
to the tree head). Applied per tenant-day: audit rows append with a monotonic `seq`
unsigned; a scheduled job builds/seals the day's tree; verification re-walks and pins the
head.

Grounds AM-27: sealing moves off the OLTP transaction without weakening tamper evidence.


## R-22 InnoDB online DDL: index operations (MySQL 8.4 manual, 17.12.1)

Fetched 2026-12-12: https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html

Table 17.15: creating or adding a secondary index - In Place: yes, Rebuilds Table: no,
Permits Concurrent DML: yes; dropping an index - In Place: yes, "Only Modifies Metadata":
yes. A UNIQUE index is a secondary index (no separate row), so unique-key changes are
online; the extra cost is only the duplicate-value check. Table 17.16 (contrast): ADD
PRIMARY KEY is in-place but "Rebuilds the table in place ... making it an expensive
operation" - "define the primary key when you create the table". Bonus rows: ADD/DROP
COLUMN default to ALGORITHM=INSTANT in 8.4 (matches R-17); DROP PARTITION is INPLACE,
"does not copy data" (reinforces AM-29); PARTITION BY itself is COPY - partitioning is a
create-time decision.

Grounds AM-38 (corrects the audit's "table rebuilds and downtime" framing; the day-1 UK
scoping stands on correctness) and AM-35's expand step.

## R-23 Laravel Sanctum: SPA cookies, device tokens, expiry

Fetched 2026-12-12: https://laravel.com/docs/12.x/sanctum

SPA authentication uses Laravel's session cookie services - "Sanctum does not use tokens of
any kind" for first-party SPAs (HttpOnly, CSRF-protected). API tokens are personal access
tokens, "hashed using SHA-256 hashing before being stored", "typically have a very long
expiration time (years)", "may be manually revoked by the user anytime"; "By default,
Sanctum tokens never expire" with a global `expiration` (minutes) or a per-token expiration
as the `createToken` third argument; revocation is deletion via the `tokens` relationship.
Mobile authentication issues a token from a login endpoint with a device name. Sanctum has
no native refresh-token rotation - the suite's "rotating refresh token" (Backend PRD 5.1)
is a custom layer on top, unchanged by this batch.

Grounds AM-39: the device sync credential maps onto a long-lived (or non-expiring),
revocable personal access token - exactly the 7-day-offline primitive; expiry >=
`max_offline_days` is a configuration rule, not a framework change.

## R-24 Implementation primitives: Argon2id verifiers and largest-remainder allocation

Name-level references (no URL fetched; standard, stable definitions): PHP's
`password_hash()` supports `PASSWORD_ARGON2ID` since PHP 7.3 - used for the offline
`device_operator_verifiers` PIN verifiers (AM-39), verified server-side only on
re-enrollment. The largest-remainder method (Hamilton apportionment) distributes a total
across parts proportionally with a deterministic remainder rule - used for the document
rounding/discount line allocation (AM-42) with a fixed line order so the result is
reproducible: SUM(line net_refundable_total) == invoice grand_total exactly.

Grounds AM-39 (PRD-AUTH-011) and AM-42 (PRD-RND-001).
