# ARTIFACT 05A ✚ — Full Schema & API Surface Inventory (generated, zero invention)

> Extracted verbatim from Backend PRD §2.2 (`Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md`):
> Part A = the canonical **179-table / 23-domain** data-dictionary map; Part B = all **143 API resource groups / 598 operations**;
> Part C = column-level DDL already specified in `ARTIFACT-05-DDD.md` + Stage-5 additions.

---

## Part A — Canonical 23-Domain Data Dictionary Map (179 tables)

| Domain | Tables | What it owns |
| --- | --- | --- |
| Tenancy and identity | 12 | businesses, branches, users, roles, permissions, sessions, devices |
| Catalogue and pricing | 13 | categories, brands, units, tax codes, products, barcodes, alternate codes (`product_alt_codes`), price lists, rules |
| Customers and suppliers | 3 | customers, customer vehicles, suppliers |
| Inventory and warehouse | 12 | locations, stock levels, movements, adjustments, transfers, counts, batches |
| Purchasing | 6 | purchase orders and lines, goods receipts and lines, supplier invoices and lines |
| Sales, returns and orders | 16 | carts and lines, sales invoices and lines, quotations and lines, returns, orders, deliveries |
| Payments, cash and finance | 15 | payment intents, payments, cheques, cash sessions, expenses, journals, ledger, tax |
| Documents, messaging, support | 12 | files, upload sessions, documents, templates, print jobs, notifications, messages, cases |
| CRM, tasks and growth | 6 | leads, deals, activities, tasks, campaigns, loyalty ledger |
| Reporting, data and operations | 18 | saved views, dashboards, report schedules and exports, imports and errors, setup runs (`setup_runs`) |
| Point of sale hardware | 3 | counters, counter seats, print profiles |
| Themes | 2 | themes and theme revisions |
| Channels, integrations and AI | 31 | channels, channel sync runs, channel orders, integrations, webhooks, deliveries, AI providers, prompts, tools, knowledge, usage |
| Sync and continuity | 3 | change feed (`sync_change_feed`), tombstones (`sync_tombstones`), shared keys (`sync_shared_keys`) |
| Domain & tenant routing | 4 | domains, DNS records, SSL certificates, domain health checks |
| SLA | 2 | SLA policies and SLA timers |
| Workflow engine | 2 | workflow definitions and workflow instances |
| Vendor Commerce Ecosystem | 12 | vendors, plans, commission rules, vendor products, listings, settlements, lines, performance, compliance, fulfilment models/rules, three-way inventory ownership |
| FX | 1 | FX rates |
| White label | 1 | white-label branding and domain settings |
| Browser extension | 1 | browser extension sessions |
| PWA ecosystem | 1 | PWA installations |
| Abandoned cart | 1 | abandoned carts and recovery state |
| Returns RMA | 2 | return inspections and return dispositions |
| Rule | Why it exists |
| A document line points at a product **and** stores a snapshot of the values posted | history survives a price or description change |
| Stock movements point at a document, never at a user | every unit is traceable to a business event |
| A payment points at an invoice allocation, not only at a customer | partial payments and settlements are exact |
| A journal line points at a source document or a source module event | the accountant can drill through |
| A demand points at the product, the customer and the promise, and links to the PO, GRN and sale that resolved it | the full demand workflow is only possible with these links |
| A channel order points at a sale, one to one | idempotency of import is a data constraint, not a code habit |
| A tracking position points at a session, never at a user alone | positions outside a shift are refused by design |
| A permission grant points at a role, a scope and optionally a field set | field-level access is data, not code |
| Header | Direction | Purpose |
| `Authorization` | request | bearer token, API key or device token |
| `X-Request-Id` | request and response | correlation across logs, audit, queue and webhook deliveries |
| `Idempotency-Key` | request | required on every mutating operation that creates money, stock or a document |
| `If-Match` | request | optimistic concurrency by version for updates |
| `If-None-Match` | request | conditional GET for polling, returning 304 when nothing changed |
| `X-Business-Id`, `X-Branch-Id` | request | explicit scope, used by admin and multi-branch clients |
| `X-Client`, `X-Client-Version` | request | client identification for rate limits, deprecation reports and diagnostics |
| `X-Writer-Epoch` | response | which writer authority produced the response |
| `Retry-After` | response | on 429 and 503, so a client backs off rather than hammering |
| HTTP | Code family | Meaning |
| 400 | `validation.failed` | the payload is structurally valid but violates a rule, with a field map |
| 401 | `auth.unauthenticated`, `auth.token_expired` | no or invalid credentials |
| 403 | `auth.forbidden`, `auth.scope_denied`, `auth.field_denied` | authenticated but not permitted, or the field is denied |
| 404 | `resource.not_found` | absent, or not visible in the caller's scope — the two are deliberately indistinguishable |
| 409 | `state.conflict`, `state.invalid_transition`, `concurrency.stale_version` | the record is not in a state that allows this |
| 409 | `idempotency.key_reused_with_different_payload` | a client bug that must be surfaced, not absorbed |
| 422 | `business.rule_violation` | a business rule refused, for example credit limit or negative stock |
| 423 | `record.locked` | period closed or record locked by approval |
| 429 | `rate.limited` | with `Retry-After` and the limit that was hit |
| 451 | `compliance.blocked` | a jurisdiction obligation refused the operation, with the citation |
| 500 | `server.error` | unexpected; correlation id is the way in |
| 503 | `service.degraded`, `provider.unavailable` | a dependency is down and the degraded path is in use |
| Area | Paths | Notes |
| Authentication and session | 9 | login, refresh, passkeys, device registration, scope |
| Catalogue and products | 15 | CRUD, codes, fitment, media, import, bulk |
| Inventory | 16 | stock, movements, transfers, counts, batches, replenishment |
| POS and carts | 10 | cart lifecycle, quote-free counter flow, hold, pay |
| Sales, returns, orders | 20 | invoices, returns, quotations, orders, deliveries |
| Purchasing | 11 | purchase orders, GRN, supplier invoices, landed cost |
| Customers, suppliers, CRM, tasks | 18 | plus credit and statements |
| Payments and finance | 13 | intents, allocations, cash sessions, expenses, journals, ledger |
| Reports and exports | 10 | saved reports, schedules, exports |
| Documents, files, printing | 12 | hub, uploads, templates, print jobs |
| Messaging, notifications, support | 15 | templates, sends, cases, broadcasts |
| AI and knowledge | 13 | providers, prompts, tools, sources, usage |
| Sync and continuity | 7 | bootstrap, changes, operations, conflicts, reconcile |
| Modules, themes, settings, jurisdiction | 12 | configuration and compliance administration |
| Channels and integrations | 9 | channel CRUD, test, sync, orders, providers, webhooks |
| Platform operations | 8 | backups, imports, monitoring, audit |
| Domains, SLA and workflows (v3.2) | 18 | custom domain routing/SSL/health, SLA policies and monitor, workflow rules/execution/monitor |
| Vendor Commerce Ecosystem (v3.2) | 67 | vendor portal, permissions, ownership, fulfilment, governance, pricing, settlements, compliance, tower, policies |
| FX, white-label, OEM, extension, PWA, RMA, ACR (v3.2) | 22 | currency widget, branding/OEM, browser extension, PWA centers, RMA inspections/disposition, abandoned carts |
| Client | Flow | Token |
| First-party web and PWA | password or passkey, then a session token, MFA optional but configurable as mandatory | short-lived access token plus rotating refresh token, bound to the device |
| Native wrappers | the same, with a secure keychain for storage | as above |
| Third-party client | OAuth-style authorisation code or API key issued to a named integration | scoped, with an expiry and a rate limit |
| Service to service | signed request with a shared secret and a timestamp window | short-lived, non-interactive |
| Customer app | phone plus one-time code, with consent capture | scoped to the customer's own records |
| Supplier portal | email plus one-time code or an invited password | scoped to that supplier's documents |
| Device | activation code, then a device token bound to the device and the assigned scope | revocable from the device registry |
| Operation | Additional requirement |
| Void a posted invoice | permission, reason code, and a supervisor confirmation above a value threshold |
| Reopen a closed period | separate permission, reason, and an audit entry that names the approver |
| View a masked field | a reason prompt, and the access is audited individually |
| Export customer data | permission, reason, field-level policy, and a watermarked export |
| Impersonate a user | explicit permission, a time limit, a visible banner in the UI, and full audit of every action taken |
| Change a permission | permission, and the change is reversible with a visible diff |
| Layer | Checks | Failure behaviour |
| Schema | types, required fields, enums, lengths | 400 with a field map |
| Referential | the referenced record exists in scope | 422 with the missing reference |
| Business | credit, stock, state, period, permission, policy | 422 or 451 with a code and a citation where legal |
| Cross-document | allocation not exceeding balance, return not exceeding sale | 422 with the specific limit |
| Jurisdiction | obligations for this supply | 451 with the obligation and its citation |
| Transport | When | Contract |
| Adaptive conditional polling | default on shared hosting | `ETag` plus `If-None-Match`, 304 when nothing changed, cursor-based change feed for data |
| SSE | where the host allows streaming | same events, same payloads, one-way |
| WebSocket | VPS profile only | same events, bidirectional acknowledgements |
| Push | for notifications outside an open session | provider-driven, opt-in |
| Class | Meaning | Examples |
| FULL | capture and complete offline, replay later | POS sale, field order, visit, collection, stock count capture |
| CAPTURE | capture offline, finalise online | purchase receipt, expense approval, journal |
| READ | read from cache, refuse writes | reports, ledger, settings |
| ONLINE | unavailable offline, with a clear statement | payments to a provider, channel sync, backup restore |
| Class | Detection | Resolution |
| Same field, two writers | version mismatch on apply | automatic if policy declares a winner; otherwise a conflict record with both values |
| Business-rule conflict | server validation on replay (credit, stock, period) | refused with a code and routed to an approval queue |
| Duplicate | idempotency key match | return the stored outcome; never create twice |
| Ordering | dependency violation | held until the dependency applies, then replayed |
| Deleted-then-edited | tombstone then update | refused, surfaced as a conflict with the tombstone's reason |
| Store | Normal role | Failover role |
| Primary (Laravel and MySQL) | the writer; canonical records | unavailable, then recovering |
| Google fallback (Apps Script and Sheets) | mirror; read-only | temporary writer for a restricted operation set |
| Device-local store | capture, drafts, outbox | capture and queue, with the same restrictions as the fallback |
| Sync and failover controller | health, epochs, cursors, idempotency, reconciliation, conflict queue | the decision maker |
| Payments | manual, card gateway, wallet, bank transfer | adapter with sandbox and mock | settlement reconciliation is a first-class operation |
| Tax authority | Pakistan FBR digital invoicing | sandbox, transmission off | no compliance claim anywhere (D-31) |
| Messaging | in-app, SMS, WhatsApp-style, email, push, **webhooks, Microsoft Teams, Slack, Telegram, custom providers** | adapter per provider | consent enforced before send; Teams, Slack, Telegram added in v3.2 |
| Marketplaces | WooCommerce, Shopify, eBay, Daraz, **TikTok Shop**, Meta catalogue, OLX assisted, **PakWheels**, own store | verified 2026-11-14 | WooCommerce webhooks unreliable, so poll; Shopify GraphQL pinned; Daraz signed gateway; Meta catalogue only; OLX approval-gated; TikTok Shop and PakWheels added in v3.2 |
| Maps | MapLibre with free or self-hosted tiles; Google | verified | free by default, per-SKU free tiers on Google |
| Geocoding and routing | open services self-hosted or fair use; Google Geocoding and Routes | verified | separate provider per function |
| Storage | local disk, object storage, external drive adapter | adapter | signed, expiring URLs |
| AI | multiple providers through one SDK, plus a local option | adapter | provider registry, cost per unit, caps |
| Search | MySQL FULLTEXT, Meilisearch | both implemented behind one interface | capability-selected |
| FX | exchangerate.host (free), openexchangerates (free tier), custom | adapter | added in v3.2 |
| Domains | Let's Encrypt (SSL), DNS verification | adapter | added in v3.2 |
| Area | Requirement |
| Transport | TLS only; HSTS; no mixed content; secure and http-only cookies where cookies are used |
| Authentication | password hashing with the framework default (argon2id), passkey support, MFA configurable as mandatory per role, device binding |
| Session | rotating refresh tokens, revocation on reuse, absolute and idle timeouts, a session list the user can revoke |
| Authorisation | permission check on every operation; scope check on every query; field-level policy on every payload |
| Input | schema validation from the contract; no raw SQL interpolation; output encoding; upload type and size limits |
| Files | private storage outside the web root, signed expiring URLs, tenant-prefixed paths, virus scan where available |
| Secrets | encrypted at rest per tenant, masked in the UI, redacted in logs, rotatable without downtime, never in the repository |
| Plugins | no arbitrary code execution path from an admin screen; signed packages; permission manifests; rollback |
| AI | no tenant data to a provider without disclosure; a per-tenant kill switch; prompt injection treated as untrusted input; tools permission-gated |
| Logging | no secrets, tokens, card data or personal data beyond what is necessary; correlation identifiers everywhere |
| Errors | no stack traces, no SQL fragments, no internal paths to a client |
| Rate limiting | per principal and per IP, tighter on authentication and expensive operations |
| Export | permissioned, reason-coded, watermarked, field-filtered, audited |
| Backups | encrypted, access-controlled, restore-tested |
| Dependency risk | automated audit, signed updates, a documented patch window (D-14) |
| Operation | Budget | Measured by |
| POS sale post | 250 ms p95 server time | APM histogram plus load test |
| Product search | 300 ms p95 for 50,000 products | benchmark on a seeded dataset |
| List of 100,000 rows, first page | 500 ms | pagination benchmark |
| Pricing a 40-line cart | one indexed batch, under 150 ms | budget test |
| Change feed pull, 500 changes | under 400 ms | sync benchmark |
| Webhook delivery latency | under 5 s p95 from event commit | delivery log |
| Position batch ingest, 200 positions | under 300 ms | ingest benchmark |
| Report run, standard catalogue | under 3 s p95 | report instrumentation |
| Signal | What is captured | Where |
| Request metrics | rate, latency by route, error rate, slowest queries | Pulse plus the external probe |
| Queue | depth, throughput, failures, oldest job | dashboard |
| Scheduled jobs | last run, duration, outcome | dashboard |
| Sync | backlog, conflicts, last acknowledged cursor per device | dashboard |
| Providers | availability, error rate, quota consumption, auth age | integration centre |
| Business health | sales per hour against expectation, failed postings | owner dashboard |
| Errors | grouped by fingerprint with the request identifier | log aggregation |
| Phase | Deliverables |
| Phase 1 (launch) | OpenAPI documentation, Postman collection, API Explorer |
| Phase 2 | JavaScript SDK, PHP SDK |
| Phase 3 | Python SDK, Flutter SDK, .NET SDK |
| Type | Mechanism on shared hosting | Mechanism on VPS | Rules |
| Queued jobs | database queue drained by a cron-run worker | Redis queue with Horizon | jobs are idempotent, bounded, and log per-item outcomes |
| Scheduled tasks | cron calling the scheduler every minute | systemd timer | each task declares a lock so two runs cannot overlap |
| Long jobs | chunked, checkpointed jobs | same | progress readable, cancellable, resumable |
| Reconciliation polls | scheduled per channel with a per-channel lock | same | mandatory, not optional |
| Backups | scheduled dump job | same | verified by a separate restore drill |
| Report schedules | scheduled job with delivery | same | delivery failures recorded |
| Retention and archiving | nightly job bounded by policy | same | legal hold respected |
| Quota rollover | period boundary job | same | alerts computed after rollover |
| Layer | Tool | What it proves |
| Unit | PHPUnit | domain rules, pricing, tax, rounding, state machines |
| Feature and contract | PHPUnit plus the generated suite | envelope, errors, permissions, scopes, idempotency |
| Integration | sandbox providers and a mock server | adapter behaviour, retries, circuit breaking |
| Database portability | three engines in CI (MariaDB 10.11, MySQL 8.4, PostgreSQL) | no engine-specific dependency |
| Sync and offline | scripted device simulation | outbox replay, conflicts, cursors, no duplicates |
| Failover | drill script | promotion, restricted operations, replay, gate, failback |
| Security | ASVS mapping plus automated scans | no OWASP top-ten class defect, no cross-tenant leak |
| Performance | load and budget tests | the Part 12 budgets |
| Restore | drill | RTO and data integrity |
| Step | Mechanism |
| Build | CI builds, runs the gates, produces an artefact |
| Migrate | forward-only migrations, each reversible or explicitly declared irreversible, run before code switch |
| Switch | symlink or atomic directory swap where the host permits; a maintenance window where it does not |
| Rollback | the previous release directory plus a compensating migration, tested in staging |
| Cache | warmed for the catalogue and the settings after switch |
| Verification | smoke tests against the deployed environment, then the health probe |
| ID | Finding | Status |
| B-01 | The generated data dictionary leaves five tables unsectioned: `sync_change_feed`, `sync_tombstones`, `sync_shared_keys`, `product_alt_codes`, `setup_runs` | **RESOLVED — applied 2026-12-11 (Stage 4 SOT Freeze, Part 2.2):** `sync_change_feed`, `sync_tombstones`, `sync_shared_keys` → Sync and continuity; `product_alt_codes` → Catalogue and pricing; `setup_runs` → Reporting, data and operations. Domain table total unchanged at 179 |
| B-02 | The v3.1 OpenAPI contract had 468 operations and lacked operations for tracking, geofences, provider registry beyond AI, quota ledger, promotions or channelling price matrix | updated in v3.2 to 598 operations across 476 paths (adding VCE, domains, SLA, workflows, FX, white-label, extension, PWA, abandoned-carts and returns-rma); tracking, geofences, provider registry and channel matrix operations remain scheduled in the phase that implements each capability |
| B-03 | `sync_shared_keys` and `setup_runs` have no documented purpose in the dictionary | recorded; to be documented when the sync and setup modules are specified in detail |
| Table | Purpose | Key columns |
| `locales` | one row per language: code, script, direction, digit style, formatting rules, enabled flag | `code` (`en`, `ur`, `ur-Latn`), `script`, `direction`, `digits`, `date_format`, `number_format`, `is_enabled` |
| `translation_namespaces` | module and screen groups, so a module can be translated and released on its own | `code` (`pos`, `purchase`, `settings`), `owner_module`, `description` |
| `translation_keys` | the key register: namespace, key, context note, placeholders, plural flag, owner, lifecycle state | `key` (`pos.cart.complete_sale`), `namespace`, `context`, `placeholders`, `is_plural`, `state`, `module` |
| `translation_values` | one row per key per locale, with its review state | `key_id`, `locale`, `value`, `state` (`draft`, `reviewed`, `published`, `rejected`), `reviewed_by`, `reviewed_at` |
| `translation_releases` | a published, versioned snapshot per locale | `locale`, `version`, `published_by`, `published_at`, `checksum`, `coverage` |
| `language_settings` | per tenant: enabled locales, display mode, default locale, fallback order, digit style, policy flags | `tenant_id`, `mode`, `default_locale`, `fallback_order`, `allow_user_choice`, `urdu_digits` |
| `user_language_preferences` | per user: chosen locale, second-language preference, only inside the tenant policy | `user_id`, `locale`, `second_locale`, `updated_at` |
| `business_terms` | the owner's terminology overrides, per term, per locale | `term_key`, `locale`, `value`, `locked` |
| `translation_jobs` | draft, import, export and AI-draft jobs with their audit trail | `type`, `namespace`, `locale`, `status`, `requested_by`, `cost_units` |
| Method and path | Purpose | Permission |
| `GET /v1/i18n/bundle` | the translation bundle for the caller: enabled locales, display mode, values, version, checksum | authenticated |
| `GET /v1/i18n/bundle/{locale}` | a specific locale's bundle, for preview and print | `i18n.preview` |
| `GET /v1/i18n/coverage` | coverage per locale per namespace, with the missing keys | `i18n.manage` |
| `GET /v1/i18n/keys` | the key register, filtered by namespace and state | `i18n.manage` |
| `POST /v1/i18n/keys` | create a key with context | `i18n.manage` |
| `PATCH /v1/i18n/keys/{key}` | edit context, placeholders or lifecycle state | `i18n.manage` |
| `GET /v1/i18n/values` | values for a key set and locale set | `i18n.manage` |
| `PUT /v1/i18n/values` | upsert values, including bulk paste from a spreadsheet | `i18n.manage` |
| `POST /v1/i18n/values/{id}/review` | accept, edit-and-accept or reject a value with a reason | `i18n.review` |
| `POST /v1/i18n/releases` | publish a locale version for a namespace set | `i18n.publish` |
| `GET /v1/i18n/releases` | release history with checksums and coverage | `i18n.manage` |
| `POST /v1/i18n/releases/{id}/rollback` | restore a previous release | `i18n.publish` |
| `POST /v1/i18n/import` | import a spreadsheet or a JSON pack, validated and dry-run first | `i18n.manage` |
| `GET /v1/i18n/export` | export a namespace and locale as a spreadsheet or JSON pack | `i18n.manage` |
| `GET/PATCH /v1/settings/languages` | the tenant language policy: enabled locales, mode, default, fallback, digit style | `settings.language` |
| `GET/PATCH /v1/me/language` | the caller's own preference, within what the policy allows | authenticated |
| Step | Rule |
| 1 Locale | the user's choice, else the tenant default, else `en` |
| 2 Mode | English only, Urdu only, English with Urdu, English with Roman Urdu |
| 3 Key to value | exact locale, then the next in the fallback chain, then a neutral placeholder |
| 4 Formatting | placeholders formatted with the locale's number, money and date rules |
| 5 Direction | text direction per locale; codes and amounts isolated |
| 6 Gap | recorded with key, module and tenant, and surfaced to administrators only |
| State | Who moves it | What is allowed |
| `draft` | anyone with `i18n.manage`; AI drafts land here | editing, not visible to end users |
| `reviewed` | a named reviewer with `i18n.review` | ready to publish, still not visible |
| `published` | `i18n.publish`, in a release | visible to end users |
| `rejected` | reviewer, with a reason | returns to draft, reason kept against the key and the glossary |
| `retired` | `i18n.manage` | no longer shown, still resolvable for history |
| Gate | Rule |
| Release gate | a namespace with a missing **transactional** key cannot be released. Transactional means buttons, field labels, validation, errors, totals and receipt phrases |
| Placeholder gate | a value whose placeholders differ from the key's declared placeholders is a failure, not a warning |
| Plural gate | a locale that declares plural forms must supply them all |
| Length gate | a value beyond the configured length for its control is flagged for review |
| Direction gate | a right-to-left locale cannot publish with mirroring tests failing |
| Report | the same numbers appear in the admin panel, the CI log and the release record |
| Artifact | Resolution |
| Invoice, receipt, quotation | the customer's language, then the tenant default |
| Statement of account | the customer's language, with an explicit option to print both |
| SMS, WhatsApp, email | the customer's language, with a per-channel length limit and a one-segment version where the channel needs it |
| Staff slip, picking list, transfer note | the branch's language setting |
| Statutory document | the language the jurisdiction requires, regardless of preference |
| Template storage | templates hold keys and layout, never literal sentences; the values come from the release in force at render time |
| Requirement | Mechanism |
| Spelling variants | a normalisation step applied at index and query time: diacritics removed, common letter variants folded, Roman Urdu double letters collapsed |
| Roman Urdu and English | both indexed as searchable text against the same product |
| Codes | exact match first, then prefix, never fuzzy — a part number is never guessed |
| Collation | locale-aware collation for names, deterministic collation for codes |
| Index portability | the same normalisation runs over MySQL FULLTEXT on shared hosting and over Meilisearch on a VPS, so a profile change does not change results |
| Step | Mechanism | Guard |
| Draft | a job per namespace and target locale, using the glossary, the owner's terms and approved values as reference | the job is capped by a budget and can be stopped |
| Mark | every drafted value is stored with state `draft` and a machine marker | drafts count as missing for coverage |
| Review | reviewer accepts, edits or rejects, per value, with a reason | the reviewer is named and audited |
| Learn | rejections and edits update the glossary | a locked term cannot be re-translated |
| Publish | the release step, unchanged from a human translation | a draft cannot be published directly |
| Cost | cost units recorded per job, against the tenant's quota | an exceeded quota stops drafting, never the product |
| Permission | Grants |
| `i18n.view` | see coverage and keys |
| `i18n.manage` | create and edit keys and values, run drafts, import and export |
| `i18n.review` | accept or reject values |
| `i18n.publish` | publish and roll back a release |
| `settings.language` | change the tenant language policy |
| Event | Fires when | Consumers |
| `i18n.locale_enabled` | a locale is turned on for a tenant | client cache invalidation, admin dashboard |
| `i18n.release_published` | a language release goes live | client cache invalidation, coverage reporting |
| `i18n.coverage_changed` | coverage crosses a threshold | release gate, administrator alerts |
| `i18n.key_added` | a new key is registered | translation queue, coverage |
| `i18n.term_overridden` | the owner changes a business term | client cache invalidation, audit views |
| Failure | Behaviour |
| Bundle request fails offline | the cached bundle renders; the screen works, and the language badge is unchanged because nothing changed |
| A locale is disabled while a user has it selected | the user falls back to the tenant default on the next load, with a one-line notice |
| A publish fails midway | nothing is published; the release is atomic |
| A key is missing from the client's cached version | the placeholder renders and the gap is reported once, not per render |
| The glossary conflicts with an owner override | the owner's override wins, and the conflict is recorded |
| A right-to-left test fails on one screen | that screen cannot ship; the rest of the release may |
| Budget | Target |
| Bundle size, transactional strings, one locale | under 90 KB gzipped; two locales under 150 KB |
| Bundle request, cached | one conditional request per session, `304` when unchanged |
| Language switch | under 500 ms perceived, no full reload |
| Coverage computation | under 2 s for the whole key register |
| Translation job | batched, resumable, quota-capped |
| Storage | values indexed by key and locale; release snapshots compressed |

**Canonical ladder (Stage-4 Freeze §2):** 179 core → 188 (+9 i18n) → ~201 (Stage-1 namespaces) → 214+ (Country/Industry Packs). The historical "193" is a corrected double-count.

---

## Part B — Complete API Resource-Group Register (143 groups · 598 operations)

| # | Resource group | Ops | Endpoints |
| --- | --- | --- | --- |
| 1 | `abandoned-carts` | 3 | GET /abandoned-carts`, `GET /abandoned-carts/{cartId}`, `POST /abandoned-carts/{cartId}/recover |
| 2 | `accounts` | 5 | GET /accounts`, `POST /accounts`, `GET /accounts/{accountId}`, `PATCH /accounts/{accountId}`, `POST /accounts/{accountId}/deactivate |
| 3 | `agent-approvals` | 3 | GET /agent-approvals`, `POST /agent-approvals/{approvalId}/confirm`, `POST /agent-approvals/{approvalId}/reject |
| 4 | `agents` | 11 | GET /agents`, `POST /agents`, `GET /agents/audit`, `GET /agents/runs/{runId}`, `POST /agents/runs/{runId}/cancel`, `GET /agents/runs/{runId}/stream`, `GET /agents/usage`, `PATCH /agents/{agentId}`, `POST /agents/{agentId}/runs`, `POST /agents/{agentId}/test`, `GET /agents/{agentId}/tools |
| 5 | `ai` | 13 | POST /ai/actions/{actionId}/confirm`, `POST /ai/actions/{actionId}/reject`, `GET /ai/activity`, `GET /ai/assistant/conversations`, `POST /ai/assistant/messages`, `POST /ai/drafts/orders`, `POST /ai/drafts/purchase-orders`, `POST /ai/drafts/reports`, `GET /ai/providers`, `PUT /ai/providers/{providerId}`, `POST /ai/providers/{providerId}/test`, `POST /ai/suggestions/reorder`, `GET /ai/usage |
| 6 | `api-clients` | 4 | GET /api-clients`, `POST /api-clients`, `POST /api-clients/{clientId}/revoke`, `POST /api-clients/{clientId}/rotate-secret |
| 7 | `assistant` | 2 | POST /assistant/ask`, `GET /assistant/context |
| 8 | `audit-events` | 1 | GET /audit-events |
| 9 | `auth` | 9 | POST /auth/login`, `POST /auth/logout`, `POST /auth/otp/request`, `POST /auth/otp/verify`, `POST /auth/passkey/challenge`, `POST /auth/passkey/verify`, `POST /auth/password-reset`, `POST /auth/password-reset/confirm`, `POST /auth/refresh |
| 10 | `backups` | 5 | GET /backups`, `POST /backups`, `POST /backups/{backupId}/restore`, `POST /backups/{backupId}/restore-preview`, `POST /backups/{backupId}/verify |
| 11 | `barcodes` | 2 | GET /barcodes/resolve`, `GET /barcodes/resolve?value=... |
| 12 | `brands` | 2 | GET /brands`, `POST /brands |
| 13 | `broadcasts` | 5 | GET /broadcasts`, `POST /broadcasts`, `POST /broadcasts/{broadcastId}/preview-audience`, `GET /broadcasts/{broadcastId}/results`, `POST /broadcasts/{broadcastId}/send |
| 14 | `business-templates` | 1 | GET /business-templates |
| 15 | `businesses` | 5 | GET /businesses/{businessId}`, `PATCH /businesses/{businessId}`, `POST /businesses/{businessId}/apply-template`, `GET /businesses/{businessId}/branches`, `POST /businesses/{businessId}/branches |
| 16 | `campaigns` | 6 | GET /campaigns`, `POST /campaigns`, `GET /campaigns/{campaignId}`, `PATCH /campaigns/{campaignId}`, `POST /campaigns/{campaignId}/pause`, `POST /campaigns/{campaignId}/publish |
| 17 | `capabilities` | 1 | GET /capabilities |
| 18 | `carts` | 8 | GET /carts`, `POST /carts`, `GET /carts/{cartId}`, `PATCH /carts/{cartId}`, `POST /carts/{cartId}/items`, `DELETE /carts/{cartId}/items/{lineId}`, `PATCH /carts/{cartId}/items/{lineId}`, `POST /carts/{cartId}/quote |
| 19 | `catalogue` | 4 | GET /catalogue/customers`, `GET /catalogue/products`, `GET /catalogue/scan`, `GET /catalogue/suppliers |
| 20 | `categories` | 2 | GET /categories`, `POST /categories |
| 21 | `channel-orders` | 2 | POST /channel-orders/{channelOrderId}/accept`, `POST /channel-orders/{channelOrderId}/reject |
| 22 | `channels` | 6 | GET /channels`, `POST /channels`, `PATCH /channels/{channelId}`, `GET /channels/{channelId}/orders`, `POST /channels/{channelId}/sync`, `POST /channels/{channelId}/test |
| 23 | `commission-settlements` | 1 | POST /commission-settlements |
| 24 | `commissions` | 2 | GET /commissions`, `POST /commissions/{commissionId}/approve |
| 25 | `consignment` | 3 | GET /consignment/issues`, `POST /consignment/issues`, `POST /consignment/{issueId}/settle |
| 26 | `conversations` | 19 | GET /conversations`, `POST /conversations`, `GET /conversations/search`, `GET /conversations/{conversationId}`, `PATCH /conversations/{conversationId}`, `POST /conversations/{conversationId}/archive`, `POST /conversations/{conversationId}/assign`, `POST /conversations/{conversationId}/attachments`, `POST /conversations/{conversationId}/handoff`, `GET /conversations/{conversationId}/messages`, `POST /conversations/{conversationId}/messages`, `DELETE /conversations/{conversationId}/messages/{messageId}`, `PATCH /conversations/{conversationId}/messages/{messageId}`, `GET /conversations/{conversationId}/notes`, `POST /conversations/{conversationId}/notes`, `POST /conversations/{conversationId}/read`, `POST /conversations/{conversationId}/resolve`, `GET /conversations/{conversationId}/stream`, `POST /conversations/{conversationId}/typing |
| 27 | `crm` | 12 | GET /crm/activities`, `GET /crm/deals`, `POST /crm/deals`, `GET /crm/deals/{dealId}`, `PATCH /crm/deals/{dealId}`, `POST /crm/deals/{dealId}/close`, `GET /crm/leads`, `POST /crm/leads`, `GET /crm/leads/{leadId}`, `PATCH /crm/leads/{leadId}`, `POST /crm/leads/{leadId}/convert`, `POST /crm/leads/{leadId}/stage |
| 28 | `custom-fields` | 2 | GET /custom-fields`, `POST /custom-fields |
| 29 | `customer-demands` | 5 | GET /customer-demands`, `POST /customer-demands`, `GET /customer-demands/{demandId}`, `PATCH /customer-demands/{demandId}`, `POST /customer-demands/{demandId}/resolve |
| 30 | `customers` | 12 | GET /customers`, `POST /customers`, `GET /customers/duplicates`, `POST /customers/merge`, `GET /customers/{customerId}`, `PATCH /customers/{customerId}`, `GET /customers/{customerId}/exposure`, `GET /customers/{customerId}/open-demands`, `POST /customers/{customerId}/order-drafts`, `GET /customers/{customerId}/orders`, `GET /customers/{customerId}/reorder-suggestions`, `GET /customers/{customerId}/rewards |
| 31 | `dashboards` | 2 | GET /dashboards`, `POST /dashboards/{dashboardId}/run |
| 32 | `data-quality` | 1 | GET /data-quality/summary |
| 33 | `deliveries` | 5 | GET /deliveries`, `GET /deliveries/{deliveryId}`, `PATCH /deliveries/{deliveryId}`, `POST /deliveries/{deliveryId}/fail`, `POST /deliveries/{deliveryId}/proof |
| 34 | `devices` | 12 | GET /devices`, `POST /devices`, `POST /devices/enrollments`, `POST /devices/enrollments/{enrollmentId}/activate`, `POST /devices/{deviceId}/data-packages`, `GET /devices/{deviceId}/data-packages/{packageId}`, `POST /devices/{deviceId}/heartbeat`, `GET /devices/{deviceId}/offline-policy`, `GET /devices/{deviceId}/policy`, `POST /devices/{deviceId}/revalidate`, `POST /devices/{deviceId}/revoke`, `POST /devices/{deviceId}/suspend |
| 35 | `document-templates` | 2 | GET /document-templates`, `POST /document-templates |
| 36 | `documents` | 3 | GET /documents`, `POST /documents`, `GET /documents/{documentId}/download |
| 37 | `domains` | 6 | GET /domains`, `POST /domains`, `GET /domains/{domainId}`, `POST /domains/{domainId}/verify`, `POST /domains/{domainId}/ssl`, `GET /domains/{domainId}/health |
| 38 | `events` | 1 | GET /events/catalogue |
| 39 | `expenses` | 3 | GET /expenses`, `POST /expenses`, `POST /expenses/{expenseId}/approve |
| 40 | `extension` | 4 | POST /extension/capture`, `GET /extension/monitor`, `POST /extension/actions`, `POST /extension/ai |
| 41 | `files` | 5 | POST /files/upload-sessions`, `POST /files/upload-sessions/{sessionId}/abort`, `DELETE /files/{fileId}`, `GET /files/{fileId}`, `POST /files/{fileId}/complete |
| 42 | `finance` | 5 | GET /finance/ageing`, `POST /finance/dunning/{invoiceId}/remind`, `GET /finance/ledgers/{accountId}`, `GET /finance/statements`, `GET /finance/tax-register |
| 43 | `fiscal` | 7 | GET /fiscal/health`, `GET /fiscal/submissions`, `POST /fiscal/submissions`, `GET /fiscal/submissions/{submissionId}`, `POST /fiscal/submissions/{submissionId}/amend`, `POST /fiscal/submissions/{submissionId}/cancel`, `POST /fiscal/submissions/{submissionId}/retry |
| 44 | `fx` | 3 | GET /fx/rates`, `GET /fx/settings`, `PATCH /fx/settings |
| 45 | `goods-receipts` | 4 | GET /goods-receipts`, `POST /goods-receipts`, `GET /goods-receipts/from-purchase-order/{poId}`, `POST /goods-receipts/{grnId}/complete |
| 46 | `health` | 1 | GET /health |
| 47 | `imports` | 6 | POST /imports`, `GET /imports/templates`, `GET /imports/{importId}`, `POST /imports/{importId}/commit`, `POST /imports/{importId}/rollback`, `POST /imports/{importId}/validate |
| 48 | `integrations` | 5 | GET /integrations`, `POST /integrations`, `POST /integrations/{integrationId}/connect`, `POST /integrations/{integrationId}/disconnect`, `GET /integrations/{integrationId}/health |
| 49 | `inventory` | 17 | POST /inventory/adjustments`, `GET /inventory/bin-locations`, `GET /inventory/counts`, `POST /inventory/counts`, `POST /inventory/counts/{countId}/approve`, `POST /inventory/counts/{countId}/submit`, `GET /inventory/expiry`, `GET /inventory/movements`, `POST /inventory/put-away`, `POST /inventory/reservations`, `DELETE /inventory/reservations/{reservationId}`, `GET /inventory/stock`, `GET /inventory/stock/{productId}`, `GET /inventory/summary`, `POST /inventory/transfers`, `POST /inventory/transfers/{transferId}/dispatch`, `POST /inventory/transfers/{transferId}/receive |
| 50 | `invoices` | 2 | GET /invoices`, `GET /invoices/{invoiceId} |
| 51 | `journals` | 4 | GET /journals`, `POST /journals`, `POST /journals/{journalId}/post`, `POST /journals/{journalId}/reverse |
| 52 | `knowledge` | 1 | POST /knowledge/search |
| 53 | `knowledge-sources` | 6 | GET /knowledge-sources`, `POST /knowledge-sources`, `GET /knowledge-sources/{sourceId}/chunks`, `POST /knowledge-sources/{sourceId}/ingest`, `POST /knowledge-sources/{sourceId}/reindex`, `GET /knowledge-sources/{sourceId}/status |
| 54 | `loyalty-ledger` | 1 | GET /loyalty-ledger |
| 55 | `me` | 4 | GET /me`, `GET /me/permissions`, `GET /me/sessions`, `DELETE /me/sessions/{sessionId} |
| 56 | `message-channels` | 2 | GET /message-channels`, `PATCH /message-channels/{channelId} |
| 57 | `message-templates` | 2 | GET /message-templates`, `POST /message-templates |
| 58 | `messages` | 1 | POST /messages/{messageId}/read |
| 59 | `messaging` | 10 | GET /messaging/channels`, `POST /messaging/channels`, `GET /messaging/opt-outs`, `POST /messaging/opt-outs`, `POST /messaging/provider-events`, `GET /messaging/templates`, `POST /messaging/templates`, `DELETE /messaging/templates/{templateId}`, `PATCH /messaging/templates/{templateId}`, `POST /messaging/templates/{templateId}/preview |
| 60 | `modules` | 6 | GET /modules`, `POST /modules/{moduleId}/disable`, `POST /modules/{moduleId}/enable`, `GET /modules/{moduleId}/health`, `POST /modules/{moduleId}/uninstall`, `POST /modules/{moduleId}/upgrade |
| 61 | `notification-preferences` | 2 | GET /notification-preferences`, `PATCH /notification-preferences |
| 62 | `notification-rules` | 4 | GET /notification-rules`, `POST /notification-rules`, `POST /notification-rules/preview`, `PATCH /notification-rules/{ruleId} |
| 63 | `notifications` | 3 | GET /notifications`, `POST /notifications/read-all`, `POST /notifications/{notificationId}/read |
| 64 | `oem` | 2 | GET /oem`, `PATCH /oem |
| 65 | `orders` | 10 | GET /orders`, `POST /orders`, `GET /orders/{orderId}`, `PATCH /orders/{orderId}`, `POST /orders/{orderId}/cancel`, `POST /orders/{orderId}/confirm`, `POST /orders/{orderId}/fulfill`, `POST /orders/{orderId}/hold`, `POST /orders/{orderId}/release`, `GET /orders/{orderId}/timeline |
| 66 | `payments` | 4 | POST /payments/intents`, `GET /payments/{paymentId}`, `POST /payments/{paymentId}/confirm`, `POST /payments/{paymentId}/refunds |
| 67 | `permissions` | 2 | GET /permissions`, `GET /permissions/audit-events |
| 68 | `pos` | 11 | POST /pos/checkout`, `POST /pos/checkout/quote`, `GET /pos/counters`, `POST /pos/counters`, `PATCH /pos/counters/{counterId}`, `POST /pos/counters/{counterId}/release`, `POST /pos/counters/{counterId}/seat`, `GET /pos/counters/{counterId}/seats`, `POST /pos/sessions/open`, `POST /pos/sessions/{sessionId}/close`, `GET /pos/sessions/{sessionId}/summary |
| 69 | `price-authority` | 1 | POST /price-authority/resolve |
| 70 | `price-levels` | 1 | GET /price-levels |
| 71 | `print-profiles` | 5 | GET /print-profiles`, `POST /print-profiles`, `PATCH /print-profiles/{profileId}`, `POST /print-profiles/{profileId}/set-default`, `POST /print-profiles/{profileId}/test-print |
| 72 | `products` | 17 | GET /products`, `POST /products`, `POST /products/bulk-price-update`, `GET /products/duplicates`, `POST /products/import/commit`, `POST /products/import/preview`, `POST /products/merge`, `GET /products/search`, `GET /products/{productId}`, `PATCH /products/{productId}`, `GET /products/{productId}/availability`, `POST /products/{productId}/barcodes`, `POST /products/{productId}/cross-references`, `POST /products/{productId}/fitment`, `GET /products/{productId}/price`, `GET /products/{productId}/price-history`, `POST /products/{productId}/suppliers |
| 73 | `public` | 2 | GET /public/storefront/catalogue`, `POST /public/storefront/orders |
| 74 | `purchase-orders` | 9 | GET /purchase-orders`, `POST /purchase-orders`, `POST /purchase-orders/drafts/from-demands`, `POST /purchase-orders/drafts/replenishment`, `GET /purchase-orders/{poId}`, `PATCH /purchase-orders/{poId}`, `POST /purchase-orders/{poId}/approve`, `POST /purchase-orders/{poId}/cancel`, `POST /purchase-orders/{poId}/send |
| 75 | `purchasing` | 1 | GET /purchasing/suggestions |
| 76 | `pwa` | 4 | GET /pwa/status`, `GET /pwa/sync`, `GET /pwa/capabilities`, `GET /pwa/offline |
| 77 | `quotations` | 10 | GET /quotations`, `POST /quotations`, `GET /quotations/{quotationId}`, `PATCH /quotations/{quotationId}`, `POST /quotations/{quotationId}/accept`, `POST /quotations/{quotationId}/convert-to-order`, `POST /quotations/{quotationId}/reject`, `POST /quotations/{quotationId}/revise`, `GET /quotations/{quotationId}/revisions`, `POST /quotations/{quotationId}/send |
| 78 | `reconciliation` | 5 | GET /reconciliation/sessions`, `POST /reconciliation/sessions`, `POST /reconciliation/sessions/{sessionId}/finalise`, `POST /reconciliation/sessions/{sessionId}/import-statement`, `POST /reconciliation/sessions/{sessionId}/match |
| 79 | `referral-agents` | 3 | GET /referral-agents`, `POST /referral-agents`, `GET /referral-agents/{agentId}/ledger |
| 80 | `referrals` | 2 | POST /referrals/attribute`, `POST /referrals/resolve |
| 81 | `report-schedules` | 2 | GET /report-schedules`, `POST /report-schedules |
| 82 | `reports` | 7 | GET /reports/catalog`, `GET /reports/exports`, `POST /reports/exports`, `GET /reports/exports/{exportId}`, `GET /reports/fields`, `GET /reports/{reportId}`, `POST /reports/{reportId}/run |
| 83 | `returns` | 3 | POST /returns`, `POST /returns/{returnId}/approve`, `POST /returns/{returnId}/complete |
| 84 | `returns-rma` | 5 | GET /returns/rma`, `POST /returns/rma`, `GET /returns/{returnId}/inspection`, `POST /returns/{returnId}/inspection`, `POST /returns/{returnId}/disposition |
| 85 | `rewards` | 1 | POST /rewards/redemptions |
| 86 | `roles` | 5 | GET /roles`, `POST /roles`, `GET /roles/{roleId}`, `PATCH /roles/{roleId}`, `GET /roles/{roleId}/access-preview |
| 87 | `routes` | 4 | GET /routes`, `POST /routes`, `GET /routes/{routeId}`, `PATCH /routes/{routeId} |
| 88 | `sales` | 2 | POST /sales/invoices`, `GET /sales/invoices/{invoiceId} |
| 89 | `sales-visits` | 3 | GET /sales-visits`, `POST /sales-visits`, `POST /sales-visits/{visitId}/check-out |
| 90 | `saved-views` | 3 | GET /saved-views`, `POST /saved-views`, `POST /saved-views/{viewId}/run |
| 91 | `settings` | 3 | GET /settings/offline-selling-policy`, `PUT /settings/offline-selling-policy`, `GET /settings/offline-selling-policy/history |
| 92 | `sla-monitor` | 1 | GET /sla-monitor |
| 93 | `sla-policies` | 5 | GET /sla-policies`, `POST /sla-policies`, `GET /sla-policies/{policyId}`, `PATCH /sla-policies/{policyId}`, `POST /sla-policies/{policyId}/escalate |
| 94 | `stream` | 1 | GET /stream |
| 95 | `supplier-invoices` | 6 | GET /supplier-invoices`, `POST /supplier-invoices`, `GET /supplier-invoices/{supplierInvoiceId}`, `PATCH /supplier-invoices/{supplierInvoiceId}`, `POST /supplier-invoices/{supplierInvoiceId}/match`, `POST /supplier-invoices/{supplierInvoiceId}/post |
| 96 | `suppliers` | 4 | GET /suppliers`, `POST /suppliers`, `GET /suppliers/{supplierId}/performance`, `GET /suppliers/{supplierId}/price-history |
| 97 | `support-cases` | 2 | GET /support-cases`, `POST /support-cases |
| 98 | `sync` | 7 | GET /sync/bootstrap`, `GET /sync/changes`, `GET /sync/conflicts`, `POST /sync/conflicts/{conflictId}/resolve`, `POST /sync/operations`, `GET /sync/operations/{operationId}`, `POST /sync/reconcile |
| 99 | `system` | 3 | POST /system/failed-jobs/{failedJobId}/retry`, `GET /system/health/deep`, `GET /system/queues |
| 100 | `system-logs` | 1 | GET /system-logs |
| 101 | `tasks` | 7 | GET /tasks`, `POST /tasks`, `GET /tasks/{taskId}`, `PATCH /tasks/{taskId}`, `POST /tasks/{taskId}/complete`, `POST /tasks/{taskId}/reassign`, `POST /tasks/{taskId}/snooze |
| 102 | `tax` | 1 | GET /tax/periods/{period}/summary |
| 103 | `tax-codes` | 2 | GET /tax-codes`, `POST /tax-codes |
| 104 | `themes` | 9 | GET /themes`, `POST /themes`, `GET /themes/active`, `DELETE /themes/{themeId}`, `GET /themes/{themeId}`, `PATCH /themes/{themeId}`, `POST /themes/{themeId}/activate`, `POST /themes/{themeId}/preview`, `POST /themes/{themeId}/rollback |
| 105 | `units` | 1 | GET /units |
| 106 | `users` | 6 | GET /users`, `POST /users`, `GET /users/{userId}`, `PATCH /users/{userId}`, `POST /users/{userId}/deactivate`, `POST /users/{userId}/reset-credentials |
| 107 | `vehicles` | 2 | GET /vehicles`, `POST /vehicles |
| 108 | `vendor` | 3 | GET /vendor/orders`, `GET /vendor/orders/{poId}`, `POST /vendor/orders/{poId}/respond |
| 109 | `vendor-ads` | 3 | GET /vendor-ads`, `POST /vendor-ads`, `PATCH /vendor-ads/{adId} |
| 110 | `vendor-ai` | 3 | POST /vendor-ai/assist`, `POST /vendor-ai/insights`, `GET /vendor-ai/usage |
| 111 | `vendor-analytics` | 2 | GET /vendor-analytics`, `GET /vendor-analytics/{vendorId} |
| 112 | `vendor-api-keys` | 4 | GET /vendor-api-keys`, `POST /vendor-api-keys`, `POST /vendor-api-keys/{keyId}/revoke`, `POST /vendor-api-keys/{keyId}/rotate |
| 113 | `vendor-app` | 2 | GET /vendor-app`, `PATCH /vendor-app |
| 114 | `vendor-commissions` | 4 | GET /vendor-commissions`, `POST /vendor-commissions`, `GET /vendor-commissions/{ruleId}`, `PATCH /vendor-commissions/{ruleId} |
| 115 | `vendor-comms` | 4 | GET /vendor-comms`, `POST /vendor-comms`, `GET /vendor-comms/{conversationId}`, `POST /vendor-comms/{conversationId}/messages |
| 116 | `vendor-compliance` | 4 | GET /vendor-compliance`, `POST /vendor-compliance`, `GET /vendor-compliance/{vendorId}`, `POST /vendor-compliance/{vendorId}/verify |
| 117 | `vendor-customer-access` | 2 | GET /vendor-customer-access`, `PATCH /vendor-customer-access |
| 118 | `vendor-disputes` | 3 | GET /vendor-disputes`, `POST /vendor-disputes`, `POST /vendor-disputes/{disputeId}/resolve |
| 119 | `vendor-documents` | 3 | GET /vendor-documents`, `POST /vendor-documents`, `GET /vendor-documents/{documentId}/download |
| 120 | `vendor-fulfilment` | 3 | POST /vendor-fulfilment/route`, `GET /vendor-fulfilment/{orderId}`, `PATCH /vendor-fulfilment/{orderId} |
| 121 | `vendor-inventory` | 3 | GET /vendor-inventory`, `GET /vendor-inventory/{vendorId}`, `GET /vendor-inventory/{vendorId}/ownership |
| 122 | `vendor-listings` | 4 | GET /vendor-listings`, `POST /vendor-listings`, `GET /vendor-listings/{listingId}`, `PATCH /vendor-listings/{listingId} |
| 123 | `vendor-notifications` | 3 | GET /vendor-notifications`, `POST /vendor-notifications`, `POST /vendor-notifications/{notificationId}/read |
| 124 | `vendor-onboarding` | 1 | POST /vendor-onboarding |
| 125 | `vendor-orders` | 3 | GET /vendor-orders`, `POST /vendor-orders/route`, `GET /vendor-orders/{orderId} |
| 126 | `vendor-payouts` | 4 | GET /vendor-payouts`, `POST /vendor-payouts`, `GET /vendor-payouts/{payoutId}`, `POST /vendor-payouts/{payoutId}/release |
| 127 | `vendor-performance` | 2 | GET /vendor-performance`, `GET /vendor-performance/{vendorId} |
| 128 | `vendor-permissions` | 3 | GET /vendor-permissions`, `PATCH /vendor-permissions`, `GET /vendor-permissions/{vendorId} |
| 129 | `vendor-policies` | 4 | GET /vendor-policies`, `POST /vendor-policies`, `GET /vendor-policies/{policyId}`, `PATCH /vendor-policies/{policyId} |
| 130 | `vendor-portal` | 3 | GET /vendor-portal`, `PATCH /vendor-portal`, `GET /vendor-portal/sections |
| 131 | `vendor-pricing` | 3 | GET /vendor-pricing`, `PATCH /vendor-pricing`, `GET /vendor-pricing/{vendorId} |
| 132 | `vendor-product-governance` | 2 | GET /vendor-product-governance`, `PATCH /vendor-product-governance |
| 133 | `vendor-products` | 5 | GET /vendor-products`, `POST /vendor-products`, `GET /vendor-products/{productId}`, `PATCH /vendor-products/{productId}`, `POST /vendor-products/{productId}/approve |
| 134 | `vendor-reviews` | 2 | GET /vendor-reviews`, `GET /vendor-reviews/{vendorId} |
| 135 | `vendor-settlements` | 5 | GET /vendor-settlements`, `POST /vendor-settlements`, `GET /vendor-settlements/{settlementId}`, `POST /vendor-settlements/{settlementId}/approve`, `POST /vendor-settlements/{settlementId}/pay |
| 136 | `vendor-tower` | 2 | GET /vendor-tower`, `GET /vendor-tower/metrics |
| 137 | `vendor-warehouse` | 1 | GET /vendor-warehouse/{vendorId} |
| 138 | `warehouses` | 2 | GET /warehouses`, `POST /warehouses |
| 139 | `webhook-deliveries` | 2 | POST /webhook-deliveries/{deliveryId}/replay`, `POST /webhook-deliveries/{deliveryId}/retry |
| 140 | `webhook-events` | 1 | GET /webhook-events |
| 141 | `webhooks` | 8 | GET /webhooks`, `POST /webhooks`, `GET /webhooks/{webhookId}`, `PATCH /webhooks/{webhookId}`, `GET /webhooks/{webhookId}/deliveries`, `POST /webhooks/{webhookId}/pause`, `POST /webhooks/{webhookId}/rotate-secret`, `POST /webhooks/{webhookId}/test |
| 142 | `whitelabel` | 4 | GET /whitelabel`, `PATCH /whitelabel`, `POST /whitelabel/branding`, `POST /whitelabel/email-domain |
| 143 | `workflows` | 10 | GET /workflows`, `POST /workflows`, `GET /workflows/{workflowId}`, `PATCH /workflows/{workflowId}`, `GET /workflows/{workflowId}/rules`, `POST /workflows/{workflowId}/rules`, `POST /workflows/{workflowId}/execute`, `POST /workflows/{workflowId}/escalate`, `POST /workflows/{workflowId}/delegate`, `GET /workflows/monitor |

**Total operations: 598** — matches the canonical "598 API operations" figure in `SOT_PACK_MANIFEST.md`.

---

## Part C — Column-level DDL & Stage-5 additions

- Column-level DDL for the 12 core tables (businesses, subscription_plans, shop_sessions, shop_session_counts, products,
  product_vehicle_fitments, stock_movements, pos_deleted_line_logs, coa_accounts, journal_entries, audit_events) is in
  `ARTIFACT-05-DDD.md` §5.2 verbatim.
- Stage-5 additions (Proposed): `channel_intake_queue` + quarantine/`needs_review` columns (PRD-ISL-001/ADR-023);
  `devices.capability_json`, `devices.tier_code`, `devices.power_saver_until` (PRD-DEV-001/ADR-022).
