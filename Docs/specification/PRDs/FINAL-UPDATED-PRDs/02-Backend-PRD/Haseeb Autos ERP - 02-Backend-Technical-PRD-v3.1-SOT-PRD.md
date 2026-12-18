# Haseeb Autos ERP — Backend Technical PRD

> Version 3.2.1-SOT (Source of Truth)
>
> `v3.2.1` adds `Part 6 §6.10` — configuration-driven business logic at the API layer: the settings resolver, the six configuration gates, configuration versioning and the configuration contract surface. All `v3.2` content is preserved.

---

## Document control

| Field | Value |
| --- | --- |
| Document | Backend Technical PRD |
| Version | 3.2.1-SOT, final source of truth |
| Status | complete and closed: no open decisions, no unresolved recommendations, nothing marked provisional |
| Date of this revision | 27 November 2026 (v3.2.1 amendments) |
| Prepared for | Haseeb Autos ERP, and for the owner who commissions it |
| Audience | a backend engineer, an API or integration engineer, a database reviewer, a security reviewer and a software architect |
| Scope of this document | the server: the ratified stack, the repository and module layout, the architecture atlas, the data model, the contract, the logic, identity, events, sync, failover, integrations, security, performance, background work, testing, deployment, the vendor commerce ecosystem backend and the language backend |
| Stack authority | the **backend stack**, in full. The frontend stack is specified in Document 03 §0.7 and the complete platform in Document 01; nothing from either is restated here except where the two meet at the contract |
| Registers carried | 598 API operations across 476 paths, 64 catalogue events in 13 families, 179 tables holding 1,971 columns, 104 decisions (`D-01`–`D-104`), 40 language requirements |
| Companion documents | the other three files named in the table below; each is self-contained, and where they touch they agree |
| Change rule | a change is made here first, then reflected in the other three, and the gates in the delivery document fail if they diverge |

## The four documents in this set

| Filename | Document | Answers | Stack it specifies | Read it if you are |
| --- | --- | --- | --- | --- |
| `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` | Comprehensive PRD | what the product is, for whom, with which features, workflows, rules and decisions | the complete platform, every layer | the owner, a product person, a designer, a new developer |
| `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` | Backend Technical PRD | how the server is built: architecture, data, contract, logic, security, sync, failover, operations | the backend stack, in full | a backend or API engineer, an architect |
| `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` | Frontend Technical PRD | how the client is built: stack, layout, shell, screens, states, devices, language, budgets | the frontend stack, in full | a frontend engineer or a UI designer |
| `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | Implementation, Integration and Acceptance | how it is delivered, integrated, tested, accepted and handed over | no stack decisions; it consumes them as delivery constraints | a project lead, a tester, the owner signing off a phase |

## The backend stack, in one table

This document is the authority for the **backend stack**: the server, its data, its contract, its jobs, its identity model
and the way it is deployed. It is written for a backend or fullstack developer, a database reviewer and the application
owner, and it is the list a hosting conversation is held against. The frontend is not described here, on purpose: a
frontend developer does not need to choose a database, and a backend developer does not need to choose a chart library.

Two other views exist, and neither replaces this one:

- the **complete platform** — every layer, including the client — is Document 01, "The complete platform stack";
- the **frontend stack** — the browser runtime, the design system, the device store and the build — is Document 03, §0.7.

The table below is the summary. §0.7 gives the reasoning and the rejected alternative for every row, and the last column
names the part in which the row becomes a requirement.

| Group | Component | Version | What the backend does with it | Specified in |
| --- | --- | --- | --- | --- |
| **Runtime** | PHP | 8.4 | executes the API, the queue workers and the scheduled tasks | 0.7 |
| Runtime | Laravel, modular monolith | 13.x, 15 modules | routing, authorisation, ORM, migrations, queues, scheduler, events and validation in one deployable | 0.7, 1.2 |
| Runtime | Composer with a lock file | 2.x | reproducible installs in every environment | 0.10 |
| **Data** | MariaDB | 10.11.19 | the canonical record of every business fact | 0.7, 2.1 |
| Data | MySQL and PostgreSQL, continuous integration only | 8.4 / 16 | proving the schema and the queries are portable | 0.7, 2.1 |
| Data | Eloquent behind repositories, versioned reversible migrations | - | data access that can change engine without a rewrite | 0.8, 2.1 |
| Data | MySQL FULLTEXT; Meilisearch on a private server | - | product, customer and document search, including Urdu normalisation | 0.7 |
| Data | Storage adapter: local, S3-compatible, or one configured cloud provider | - | documents, images, exports and backups, with no default cloud dependency | 0.7, Part 11 |
| **Async** | Database queue drained by the host cron; Redis and Horizon on a private server | - | webhooks, messages, imports, AI drafts and reports | 0.7, Part 13 |
| Async | Framework scheduler over cron | - | nightly tasks, reconciliation, digests and retention | 0.7, Part 13 |
| Async | Database cache; Redis on a private server | - | resolved settings, permissions, language bundles and report fragments | 0.7, Part 12 |
| **Contract** | REST over OpenAPI | 3.1.0, generated from the routes | the one contract every client, device and integration uses | Part 4 |
| Contract | Envelope, cursor pagination, idempotency keys, ETag | - | identical shapes and safe retries across 598 operations | 4.3 to 4.7 |
| Contract | Catalogue events and HMAC-SHA256 signed webhooks | 64 events | telling the owner’s own systems what changed, with retry and replay | Part 7 |
| Contract | Server-sent events where permitted, conditional polling otherwise | - | live updates to a screen or a device | Part 7 |
| Contract | Provider registry and adapters | - | maps, messaging, marketplaces, payments, tax filing and AI | Part 10 |
| **Identity** | Session cookies, personal access tokens, TOTP second factor | - | who a person or a device is | Part 5 |
| Identity | Policies and gates over a permission registry, with branch and warehouse scope | - | who may do what, and where | Part 5 |
| **Language** | Translation tables, releases, coverage and glossary | 9 tables | the authority for every published string in three languages | Part 16 |
| **Quality** | Framework test runner, contract conformance suite, three-engine matrix | - | the definition of a finished backend | Part 14 |
| Quality | Linter and formatter in continuous integration, strict types in new code | - | a codebase the next team can read | Part 14 |
| **Operations** | Signed artefact per environment; shared hosting first, a private server second | - | shipping without a rewrite | Part 15 |
| Operations | In-application metrics, structured logs, external health probes | - | seeing trouble before the owner does | Part 12 |
| Operations | Nightly dump, file snapshot, offsite copy and restore drills; fallback runtime with writer authority | - | durability and continuity, proven rather than assumed | Part 9, Part 12 |

**What the backend owns, and what it does not.** It owns every rule that decides what is true: validation, permissions,
posting, stock movement, ledger entries, idempotency, the contract, the events, the audit trail, and the only write path to
the data. It does not own layout, component behaviour, theme tokens, or the words on a screen. The client decides how
something is shown; the server decides whether it may be done and what the result is. Where the two meet, the contract in
Part 4 is the boundary, and it is generated rather than negotiated.

**What it is not.** Not a microservice estate, not a server-rendered application, and not a second copy of the business
logic in the browser. Each was considered and rejected with its reason in §0.7; a build that drifts toward one of them has
left this specification.

**How the parts talk to each other.** A screen calls the generated contract client, which speaks the one versioned API. The
API validates, authorises, delegates to a module, and commits to MariaDB inside a transaction. A committed change writes an
event; the event reaches the owner’s systems as a signed webhook and reaches other screens through the change feed. Anything
slow leaves through the queue. Anything external goes through an adapter chosen in the admin panel. Anything the owner
changes — a theme, a language, a rule set, a provider — is data, not code. That sentence is the whole architecture.

## How this document is organised

| Part | Title | What it gives you |
| --- | --- | --- |
| 0 | Scope and baselines | what this document specifies, the shared baselines, the backend stack table, the repository layout, naming, environment, setup, the thirteen-picture architecture atlas, the contract summary, and the terms used |
| 1 | Architecture | the request path, the module boundaries and the rules that keep them |
| 2 | Data model | tables, keys, money and quantity handling, the relationship diagram |
| 3 | Where the logic lives | where each rule is implemented: pricing, tax, stock, costing, credit, demand, payments, journals, channels, tracking, AI and quotas |
| 4 | API contract | the base, headers, envelope, errors, pagination, money and units, concurrency and idempotency, and the operation surface |
| 5 | Authentication and authorisation | identity, sessions, tokens, roles, scopes, field rules |
| 6 | Business logic that must not be improvised | pricing, tax, stock, posting and credit rules |
| 7 | Events, webhooks and realtime | the catalogue, signatures, retries, replay and the change feed |
| 8 | Offline and synchronisation | the outbox, the cursors, conflicts and tombstones |
| 9 | Writer authority and failover | epochs, the fallback runtime, replay, reconciliation and the recovery gate |
| 10 | Integrations | the provider registry, adapters and per-provider rules |
| 11 | Security, privacy and audit | threats, controls, personal data, retention, the audit trail |
| 12 | Performance, reliability and observability | budgets, indexes, caching, metrics and probes |
| 13 | Background work | queues, schedules, retries and the jobs that matter |
| 14 | Testing and the definition of a complete backend | the suites, the conformance tests and the three-engine matrix |
| 15 | Deployment and operations | both hosting profiles, the release, the environment and the runbook |
| 16 | Language: storage, delivery and translation management | the nine tables, releases, coverage, glossary and AI drafting |
| 17 | Appendices | the operation surface, the event catalogue and the table inventory |
| A | The complete API operation surface | 598 operations across 476 paths, with method, path, permission and response |
| B | The complete event catalogue | 64 events in 13 families with payloads and triggers |
| C | The complete table inventory | 179 tables holding 1,971 columns |

## Contents

- [Document control](#document-control)
- [The four documents in this set](#the-four-documents-in-this-set)
- [The backend stack, in one table](#the-backend-stack-in-one-table)
- [How this document is organised](#how-this-document-is-organised)
- [Part 0 — Scope and baselines](#part-0--scope-and-baselines)
  - [0.1 What this document specifies](#01-what-this-document-specifies)
  - [0.2 What this document covers](#02-what-this-document-covers)
  - [0.3 Principles](#03-principles)
  - [0.4 Companion documents](#04-companion-documents)
  - [0.5 The baselines the four documents share](#05-the-baselines-the-four-documents-share)
  - [0.6 The platform at a glance](#06-the-platform-at-a-glance)
  - [0.7 The server stack, and why each piece is there](#07-the-server-stack-and-why-each-piece-is-there)
  - [0.8 The repository layout](#08-the-repository-layout)
  - [0.9 Naming conventions](#09-naming-conventions)
  - [0.10 Environment configuration and dependencies](#010-environment-configuration-and-dependencies)
  - [0.11 Local setup and the commands a developer runs](#011-local-setup-and-the-commands-a-developer-runs)
  - [0.12 The architecture atlas: thirteen pictures](#012-the-architecture-atlas-thirteen-pictures)
  - [0.12.14 The preset package contract](#01214-the-preset-package-contract)
  - [0.13 The contract, the webhooks, the SDKs and the integrations, at a glance](#013-the-contract-the-webhooks-the-sdks-and-the-integrations-at-a-glance)
  - [0.14 Terms and abbreviations used in this document](#014-terms-and-abbreviations-used-in-this-document)
- [Part 1 — Architecture](#part-1--architecture)
  - [1.1 Layers](#11-layers)
  - [1.2 Module boundaries](#12-module-boundaries)
  - [1.3 Request lifecycle](#13-request-lifecycle)
  - [1.4 Deployment view](#14-deployment-view)
- [Part 2 — Data model](#part-2--data-model)
  - [2.1 Rules](#21-rules)
  - [2.2 Domains and their tables](#22-domains-and-their-tables)
  - [2.3 The relationship rules that matter](#23-the-relationship-rules-that-matter)
  - [2.4 Tenancy and isolation](#24-tenancy-and-isolation)
  - [2.5 Numbering and documents](#25-numbering-and-documents)
  - [2.6 Retention and archiving](#26-retention-and-archiving)
- [Part 3 — Where the modules' logic lives](#part-3--where-the-modules-logic-lives)
  - [3.1 Pricing resolution](#31-pricing-resolution)
  - [3.2 Tax resolution](#32-tax-resolution)
  - [3.3 Stock](#33-stock)
  - [3.4 Costing](#34-costing)
  - [3.5 Credit control](#35-credit-control)
  - [3.6 Demand reservation](#36-demand-reservation)
  - [3.7 Payments](#37-payments)
  - [3.8 Journals](#38-journals)
  - [3.9 Channels](#39-channels)
  - [3.10 Tracking](#310-tracking)
  - [3.11 AI tool execution](#311-ai-tool-execution)
  - [3.12 Quota and provider governance](#312-quota-and-provider-governance)
  - [3.13 Commission resolution](#313-commission-resolution)
  - [3.14 SLA resolution](#314-sla-resolution)
  - [3.15 Vendor policy resolution](#315-vendor-policy-resolution)
- [Part 4 — API contract](#part-4--api-contract)
  - [4.1 Base, versioning and compatibility](#41-base-versioning-and-compatibility)
  - [4.2 Standard headers](#42-standard-headers)
  - [4.3 Response envelope](#43-response-envelope)
  - [4.4 Error codes](#44-error-codes)
  - [4.5 Pagination, filtering, sorting, search](#45-pagination-filtering-sorting-search)
  - [4.6 Money, units, tax and custom fields](#46-money-units-tax-and-custom-fields)
  - [4.7 Concurrency and idempotency](#47-concurrency-and-idempotency)
  - [4.8 The operation surface](#48-the-operation-surface)
- [Part 5 — Authentication and authorisation](#part-5--authentication-and-authorisation)
  - [5.1 Authentication flows](#51-authentication-flows)
  - [5.2 The principal](#52-the-principal)
  - [5.3 Permission model](#53-permission-model)
  - [5.4 Tenancy, branch and warehouse scope](#54-tenancy-branch-and-warehouse-scope)
  - [5.5 Sensitive operations](#55-sensitive-operations)
  - [5.6 AI permissions (separate layer)](#56-ai-permissions-separate-layer)
  - [5.7 Screen and terminal lock](#57-screen-and-terminal-lock)
- [Part 6 — Business logic that must not be improvised](#part-6--business-logic-that-must-not-be-improvised)
  - [6.1 Document posting](#61-document-posting)
  - [6.2 Returns](#62-returns)
  - [6.3 Transfers and counts](#63-transfers-and-counts)
  - [6.4 Consignment](#64-consignment)
  - [6.5 Commissions and loyalty](#65-commissions-and-loyalty)
  - [6.6 Demand](#66-demand)
  - [6.7 Channel orders](#67-channel-orders)
  - [6.8 Idempotency of offline replay](#68-idempotency-of-offline-replay)
  - [6.9 Validation layers](#69-validation-layers)
- [Part 7 — Events, webhooks and realtime](#part-7--events-webhooks-and-realtime)
  - [7.1 Event architecture](#71-event-architecture)
  - [7.2 Event envelope](#72-event-envelope)
  - [7.3 The catalogue](#73-the-catalogue)
  - [7.4 Webhook subscription](#74-webhook-subscription)
  - [7.5 Signing and verification](#75-signing-and-verification)
  - [7.6 Delivery, retries and replay](#76-delivery-retries-and-replay)
  - [7.7 Realtime to clients](#77-realtime-to-clients)
- [Part 8 — Offline and synchronisation](#part-8--offline-and-synchronisation)
  - [8.1 The policy](#81-the-policy)
  - [8.2 The outbox](#82-the-outbox)
  - [8.3 Change feed and cursors](#83-change-feed-and-cursors)
  - [8.4 Conflicts](#84-conflicts)
  - [8.5 Bootstrap and provisioning](#85-bootstrap-and-provisioning)
- [Part 9 — Writer authority and failover](#part-9--writer-authority-and-failover)
  - [9.1 The four stores](#91-the-four-stores)
  - [9.2 State machine](#92-state-machine)
  - [9.3 Rules](#93-rules)
  - [9.4 What is deliberately not promised](#94-what-is-deliberately-not-promised)
- [Part 10 — Integrations](#part-10--integrations)
  - [10.1 The adapter pattern](#101-the-adapter-pattern)
  - [10.2 Domains and their current state](#102-domains-and-their-current-state)
  - [10.3 Canonical mapping and reconciliation](#103-canonical-mapping-and-reconciliation)
  - [10.4 Quota ledger and exhaustion behaviour](#104-quota-ledger-and-exhaustion-behaviour)
- [Part 11 — Security, privacy and audit](#part-11--security-privacy-and-audit)
  - [11.1 Baseline](#111-baseline)
  - [11.2 Controls, by area](#112-controls-by-area)
  - [11.3 Tenancy isolation, proved](#113-tenancy-isolation-proved)
  - [11.4 Privacy](#114-privacy)
  - [11.5 Audit](#115-audit)
- [Part 12 — Performance, reliability and observability](#part-12--performance-reliability-and-observability)
  - [12.1 Budgets](#121-budgets)
  - [12.2 Reliability](#122-reliability)
  - [12.3 Observability](#123-observability)
  - [12.4 Backup and restore](#124-backup-and-restore)
  - [12.5 SDK roadmap](#125-sdk-roadmap)
- [Part 13 — Background work](#part-13--background-work)
- [Part 14 — Testing and the definition of a complete backend](#part-14--testing-and-the-definition-of-a-complete-backend)
  - [14.1 The conformance suite](#141-the-conformance-suite)
  - [14.2 Test layers](#142-test-layers)
  - [14.3 Definition of done for an endpoint](#143-definition-of-done-for-an-endpoint)
- [Part 15 — Deployment and operations](#part-15--deployment-and-operations)
  - [15.1 The two profiles](#151-the-two-profiles)
  - [15.2 Release](#152-release)
  - [15.3 Environments](#153-environments)
  - [15.4 Operational runbook items](#154-operational-runbook-items)
  - [15.5 Findings carried from the source review](#155-findings-carried-from-the-source-review)
- [Part 16 — Language: storage, delivery and translation management](#part-16--language-storage-delivery-and-translation-management)
  - [16.1 The one rule](#161-the-one-rule)
  - [16.2 Where language data lives](#162-where-language-data-lives)
  - [16.3 The contract](#163-the-contract)
  - [16.4 Resolution, on the server and on the client](#164-resolution-on-the-server-and-on-the-client)
  - [16.5 Publishing a language](#165-publishing-a-language)
  - [16.6 Coverage, and the gate that uses it](#166-coverage-and-the-gate-that-uses-it)
  - [16.7 The owner's terminology, and how it beats the default](#167-the-owners-terminology-and-how-it-beats-the-default)
  - [16.8 Documents, notifications and print](#168-documents-notifications-and-print)
  - [16.9 Search in Urdu and Roman Urdu](#169-search-in-urdu-and-roman-urdu)
  - [16.10 The AI translation pipeline](#1610-the-ai-translation-pipeline)
  - [16.11 Permissions and audit](#1611-permissions-and-audit)
  - [16.12 Events](#1612-events)
  - [16.13 Failure modes, stated plainly](#1613-failure-modes-stated-plainly)
  - [16.14 Performance and limits](#1614-performance-and-limits)
  - [16.15 What the backend must prove before this part is finished](#1615-what-the-backend-must-prove-before-this-part-is-finished)
- [Part 17 — Appendices](#part-17--appendices)
  - [Appendix A - The complete API operation surface](#appendix-a---the-complete-api-operation-surface)
  - [Appendix B - The complete event catalogue](#appendix-b---the-complete-event-catalogue)
  - [Appendix C - The complete table inventory](#appendix-c---the-complete-table-inventory)

---

## Part 0 — Scope and baselines

### 0.1 What this document specifies

The server side of Haseeb Autos ERP: the data model, the API contract, domain logic, authentication and authorisation,
events and webhooks, offline synchronisation, writer authority and failover, integrations, security, performance,
background work, testing and deployment.

It is subordinate to the Comprehensive PRD on **product behaviour** and authoritative on **technical mechanics**. Where
this document and the Comprehensive PRD appear to differ, the Comprehensive PRD decides what the product does and this
document is corrected.

### 0.2 What this document covers

Every server-side responsibility of the product is specified here, and the size of each is fixed so that a build can be
measured against it:

| Area | Scope |
| --- | --- |
| Contract | 598 operations across 476 paths, 95 schemas, one OpenAPI 3.1.0 document generated from the code |
| Data | 179 tables and 1,971 columns across 23 domains (plus 5 unsectioned tables), with typed columns for core records and attributes for extension |
| Logic | pricing, commission, SLA, tax, stock, credit, posting, vendor policy and approval rules, each with a decision trace |
| Security | authentication, authorisation, AI permission separation, screen and terminal lock policies, tenancy isolation, extended audit, secrets, rate limiting and abuse control |
| Continuity | writer authority, the offline outbox protocol, configurable conflict resolution policies, fallback, replay and reconciliation |
| Events | 64 catalogue events in 13 families with a stable envelope, plus signed outbound webhooks with retry |
| Integrations | marketplaces, maps, messaging, payments, domain routing/SSL, FX, storage and AI, each behind a configured provider |
| Quality | performance budgets, reliability targets, test gates and the definition of done for an endpoint |

### 0.3 Principles

1. **One contract.** Every client, including the fallback and third parties, uses the same versioned API contract.
2. **One writer.** Exactly one store accepts writes at any moment, recorded as a writer epoch.
3. **Idempotent writes.** Every mutating request can be retried without duplicating an effect.
4. **Scope at the query.** Tenant, branch and warehouse filtering happen in the query builder, never in the view.
5. **Modules, not services.** A modular monolith with enforced boundaries; no cross-module model access.
6. **Ports and adapters at every edge.** Database, cache, queue, search, storage, payments, tax, messaging, maps,
   marketplaces, AI.
7. **Postgres-shaped SQL, MariaDB today.** No JSON-table tricks, no engine-specific shortcuts without a documented
   migration.
8. **Append-only evidence.** Audit, stock movements, payment events and position records are never edited.

### 0.4 Companion documents

This document is one of four. It is authoritative on server mechanics and subordinate to the Comprehensive PRD on product
behaviour. Read with:

- `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` - the product requirements this server exists to serve.
- `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` - the client that consumes this contract.
- `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` - the phases, gates and acceptance that
  prove this document was implemented.

### 0.5 The baselines the four documents share

These nine numbers are identical in all four documents; a build fails if they diverge.

| Baseline | v3.1 count | v3.2 count | Delta | Where it lives in full |
| --- | --- | --- | --- | --- |
| Registered requirements | 154 | 184 | +30 | Appendix A of the Comprehensive PRD |
| Features | 300 in 33 families | 379 in 45 families | +62, +9 families (DOM, SLA, WFE, VCE, FX, WL, EXT, PWA, ACR) | Appendix B of the Comprehensive PRD |
| Screens | 143 | 195 | +52 | Appendix C of the Comprehensive PRD, with required content in Appendix A of the Frontend PRD |
| API operations | 468 across 379 paths | 598 across 476 paths | +130 across +97 paths | Appendix A of this document |
| Catalogue events | 54 | 64 in 13 families | +10, +3 families (vendor, fulfilment, commission) | Appendix B of this document |
| Database tables | 152, holding 1,691 columns | 179, holding 1,971 columns | +27 tables, +280 columns | Appendix C of this document |
| Decisions | 83, D-01 to D-83 | 104, D-01 to D-104 | +21 | Appendix D of the Comprehensive PRD |
| Surfaces | 9 | 10 | +1 (Browser Extension) | Part 1.2 of the Comprehensive PRD |
| Language requirements | 40, L-01 to L-40 | 40 | no change | Part 18.16 of the Comprehensive PRD, with acceptance in Document 04 Part 7.3 |

### 0.6 The platform at a glance

Haseeb Autos ERP is one web product with a server and several client experiences. This is the shape in the order a new
developer needs it: what runs where, in what language, on what data.

```mermaid
flowchart TB
    subgraph CLIENT[Browser, installed app, or native wrapper]
        UI[React single-page application]
        SW[Service worker: cached shell, cached languages, queued work]
        DB[(IndexedDB: catalogue, drafts, outbox)]
    end
    subgraph SERVER[PHP application on shared hosting now, VPS later]
        API[REST API, OpenAPI 3.1.0, versioned]
        MOD[Domain modules: 15, one per business area]
        JOB[Queue and scheduler, drained by cron]
    end
    subgraph DATA[Storage]
        SQL[(MariaDB 10.11: the source of truth)]
        FILES[(Object storage: local now, S3-compatible later)]
    end
    UI --> API
    SW --> DB
    UI --> DB
    API --> MOD --> SQL
    API --> JOB --> SQL
    API --> FILES
    MOD --> EXT[Provider registry: maps, messaging, marketplaces, payments, tax, AI]
```

| Question | Answer |
| --- | --- |
| What language is the server written in? | PHP 8.4, on the framework version 13.x |
| What database holds the business records? | MariaDB 10.11 in production; MySQL 8.4 and PostgreSQL are tested for portability |
| What does the browser run? | React 19 with TypeScript, built by Vite 8 — the client document specifies it |
| How do the two talk? | one versioned REST contract, OpenAPI 3.1.0, generated from the server's own routes |
| Where does offline work live? | in the browser's IndexedDB, in a durable outbox that replays exactly once |
| What runs in the background? | a database queue, drained by the host's cron on shared hosting and by a worker on a VPS |
| What is optional? | Redis, Meilisearch, a VPS, every external provider, and the fallback mirror |

### 0.7 The server stack, and why each piece is there

Every line is final. The last column records what was rejected, because a decision without its alternative is a preference.

| Layer | Version | What it is for | Why this, and what was rejected |
| --- | --- | --- | --- |
| **PHP** | 8.4 | the runtime | the host offers 8.3 to 8.5 and the framework requires 8.3 or later; 8.4 is the stable line. Rejected: 8.2 and below (unsupported by the framework), 8.5 (barely released, not needed) |
| **Laravel** | 13.x | framework: routing, container, authorisation, ORM, migrations, queues, scheduler, events, mail, validation | mature queues and migrations, first-party AI client, and a monolith that keeps a sale in one transaction. Rejected: Symfony assembled by hand (more work, no gain), Next.js or NestJS (would move the server to a second runtime) |
| **Architecture** | modular monolith, 15 domain modules | the server is one deployable with hard internal boundaries | separation without distributed transactions. Rejected: microservices (operational cost with no benefit at this scale), a single flat app (module boundaries rot) |
| **MariaDB** | 10.11.19 | the source of truth for every business record | it is what the owner's host runs today, and it is the engine the framework tests against in its own CI. Rejected: requiring MySQL 8.4 on day one (the host cannot), PostgreSQL as the base (not available on the host) |
| **Portability engines** | MySQL 8.4, PostgreSQL 16 | continuous integration only | portability is proven by test, not promised. Rejected: engine-specific SQL (locks the owner in) |
| **ORM** | the framework's Eloquent, behind repositories | typed models and relationships, with a repository boundary where an engine-specific feature is used | the escape hatch is explicit and documented. Rejected: raw SQL everywhere (unportable, unsafe), a second ORM |
| **Migrations** | versioned, reversible | schema change without a manual step | every migration is reversible and reviewed; destructive changes require a backup gate |
| **Queue** | database driver; Redis with Horizon on a VPS | webhooks, notifications, extraction, imports, translation drafts, reports | no daemon exists on shared hosting. Rejected: Redis-only (breaks the initial host), synchronous work (a slow customer-facing request) |
| **Scheduler** | the framework's scheduler over the host's cron | nightly tasks, reconciliation, digests, retention | cron is the only scheduling primitive the host guarantees |
| **Cache** | database cache; Redis on a VPS | resolved settings, permissions, language bundles, report fragments | one interface, two drivers; a cache miss is never a correctness bug |
| **Search** | MySQL FULLTEXT; Meilisearch on a VPS | product, customer and document search, including Urdu normalisation | two drivers from day one so the VPS is an upgrade. Rejected: Elasticsearch (cannot run on the host), a search SaaS (data leaves the tenant without consent) |
| **Realtime** | server-sent events where permitted; conditional polling as the declared primary | change delivery to the client | measured, not assumed: compression and buffering on the shared host prevent reliable streaming |
| **API contract** | OpenAPI 3.1.0, generated from route definitions | the single contract for every client and integration | generated, so it cannot drift. Rejected: a hand-maintained document (drifts within a month), 3.2.x (tooling not yet end to end) |
| **Authentication** | session cookies for the web client, personal access tokens for devices and integrations, TOTP second factor | identity | secure defaults for a browser app, and a token path for hardware |
| **Authorisation** | policies and gates over a permission registry, with field-level rules | who may do what, where | permissions are data, so the owner can change them without code |
| **Validation** | form requests and domain validators, generated into the contract | reject bad input before it touches a table | validation lives once and reaches the client through the contract |
| **File storage** | a storage adapter: local driver, S3-compatible, one configured cloud provider | documents, product images, exports, backups | no cloud dependency by default. Rejected: Google Drive as the storage layer |
| **Email and messaging** | one notification layer over pluggable channels | customer and staff messages | the channel is configuration, the template is a key |
| **Localisation** | the tables and operations of Part 16 | strings, locales, modes, releases, coverage | described in that part; the server is the authority for published values |
| **AI** | one provider-agnostic client with a provider registry | assistant, document extraction, translation drafting | no vendor lock-in; a tenant can run without AI |
| **Observability** | in-application metrics, structured logs, external health probes | seeing trouble before the owner does | the host cannot run a heavier stack, so probes live outside it |
| **Testing** | the framework's test runner, a generated contract conformance suite, a three-engine matrix | proving behaviour, including portability | the conformance suite is the definition of a finished backend |
| **Static analysis and style** | a linter and a formatter in continuous integration, strict types in new code | keeping the codebase readable by the next team | a gate, not a preference |
| **Deployment** | a signed build artefact per environment; shared hosting first, a VPS second | shipping without a rewrite | the same code and the same contract on both profiles |

### 0.8 The repository layout

One repository, one dependency graph. The API and the clients live together so a contract change and its consumer change
in the same commit.

```
haseeb-autos-erp/
|-- app/                          the Laravel application
|   |-- Console/                  scheduled commands and one-off commands
|   |-- Exceptions/               the error taxonomy and the API exception renderer
|   |-- Http/
|   |   |-- Controllers/          thin: validate, delegate, respond
|   |   |-- Middleware/           tenant scope, locale, idempotency, rate limit, audit
|   |   |-- Requests/             form requests, one per write operation
|   |   `-- Resources/            response transformers, one per exposed record
|   |-- Modules/                  the 15 domain modules, each self-contained
|   |   |-- Catalogue/
|   |   |   |-- Actions/          one class per use case
|   |   |   |-- Data/             DTOs, typed and immutable
|   |   |   |-- Models/
|   |   |   |-- Policies/
|   |   |   |-- Repositories/     interfaces plus engine-backed implementations
|   |   |   |-- Rules/            domain validators
|   |   |   |-- Services/         pricing, stock, posting, credit
|   |   |   |-- Events/           domain events
|   |   |   |-- Listeners/
|   |   |   |-- Jobs/
|   |   |   |-- routes.php        the module's own routes, included by the router
|   |   |   `-- Tests/
|   |   |-- Sales/  Inventory/  Purchasing/  Customers/  Demand/  Field/  Delivery/
|   |   |-- Finance/  Messaging/  AI/  Vendor/  Platform/  Localisation/  Reporting/
|   |-- Providers/                service providers, one per module plus platform
|   `-- Support/                  shared primitives: money, quantity, trace, clock, ids
|-- bootstrap/  config/  database/
|   |-- database/migrations/      versioned and reversible
|   |-- database/seeders/         presets, demo data, reference data
|   `-- database/factories/
|-- routes/                       api.php, web.php, console.php, channels.php
|-- resources/                    server-rendered print templates, mail, lang sources
|-- storage/                      runtime files; never committed except .gitignore
|-- public/                       the only web-exposed directory
|-- tests/                        contract, integration, isolation, portability
|-- contract/                       the generated openapi.yaml, committed
|-- deploy/                       environment templates, release script, cron entries
`-- tools/                        repository scripts: manifest, validators, generators
```

**Module rule.** A module may depend on `Support` and on another module's **public service interface** only. It may not
reach into another module's models, tables or repositories. This is what lets a module be removed for a tenant without a
domino effect, and it is enforced by a test that fails on a cross-module model reference.

**Layering rule inside a module.** `Controller → Action → Service → Repository → Model`. A controller never calls a
repository, a service never calls a controller, and a model never sends a notification. Anything that crosses that line
is a review failure, not a style preference.

### 0.9 Naming conventions

Consistent names are how a new developer finds things without asking, and how the contract generation stays predictable.

| Thing | Convention | Example |
| --- | --- | --- |
| Database table | plural snake_case, domain-prefixed where ambiguous | `sales_documents`, `stock_movements`, `translation_values` |
| Column | singular snake_case; foreign key is `<singular>_id` | `customer_id`, `posted_at` |
| Money column | integer minor units, suffixed `_minor` | `total_minor`, `rate_minor` |
| Quantity column | decimal with an explicit scale, suffixed `_qty` | `ordered_qty`, `received_qty` |
| Timestamp column | `_at` suffix, stored in UTC | `created_at`, `posted_at`, `expires_at` |
| Boolean column | `is_` or `has_` prefix | `is_active`, `has_expiry` |
| Enum column | `_status` or `_state` suffix, values in code and in a lookup table | `document_status` |
| Model | singular PascalCase | `SalesDocument`, `StockMovement` |
| Action class | verb plus noun, imperative | `PostSalesDocument`, `ReserveStockForDemand` |
| Service | noun plus responsibility | `PricingService`, `StockLedger`, `PostingMap` |
| Repository interface | noun plus `Repository` | `SalesDocumentRepository` |
| Event | past tense, dotted | `sales.document_posted` |
| Job | verb plus noun plus `Job` | `DeliverWebhookJob` |
| API route | plural resource, kebab where multi-word, version prefix | `/v1/sales-documents/{id}/post` |
| Config key | dotted, lowercase, module first | `sales.rounding.mode` |
| Permission | `resource.action`, with a sub-scope where needed | `pos.return`, `pos.refund.override`, `i18n.publish` |
| Translation key | namespace, area, concept | `pos.cart.complete_sale` |
| Feature flag and capability | dotted, lowercase | `channels.shopify`, `pharmacy.register` |
| Test | mirrors the class under test | `PostSalesDocumentTest` |
| Migration | timestamp then verb plus noun | `2026_11_07_000100_create_sales_documents_table` |

### 0.10 Environment configuration and dependencies

| Item | Rule |
| --- | --- |
| Configuration files | `config/*.php` read from environment; no secret ever committed |
| Environment variables | documented in `.env.example` with a comment per key, grouped by concern |
| Required keys | application key, database, mail, queue, storage, session, tenancy mode, default locale, provider credentials where enabled |
| Optional keys | Redis, Meilisearch, maps, marketplaces, messaging, payments, tax authority, AI — each absent-safe |
| Secrets | never in the repository, never in logs, never in an error page; rotated on a documented schedule |
| Dependency manager | Composer, with `composer.lock` committed; production installs from the lock file with `--no-dev` |
| Version policy | framework minor pinned, patch automatic; a major upgrade is a phase, not a Tuesday |
| Update cadence | a monthly dependency review; a security advisory is patched out of band, with a test |
| Adding a dependency | must justify itself against the standard library, be actively maintained, carry a licence compatible with the product, and be recorded with its purpose |
| Environment parity | local, staging and production run the same PHP minor and the same database engine version |

**The `.env` shape, without secrets:**

```
APP_NAME  APP_ENV  APP_KEY  APP_URL  APP_TIMEZONE=UTC
DB_CONNECTION  DB_HOST  DB_PORT  DB_DATABASE  DB_USERNAME  DB_PASSWORD
QUEUE_CONNECTION  CACHE_STORE  SESSION_DRIVER  SESSION_SECURE_COOKIE
FILESYSTEM_DISK  STORAGE_LOCAL_PATH
TENANCY_MODE  DEFAULT_LOCALE  ENABLED_LOCALES
MAIL_MAILER  MAIL_FROM_ADDRESS
# optional, each absent-safe
REDIS_HOST  MEILISEARCH_HOST  MAPS_PROVIDER  MAPS_KEY
AI_PROVIDER  AI_KEY  MESSAGING_PROVIDER  FBR_ADAPTER
```

### 0.11 Local setup and the commands a developer runs

```bash
composer install                 # server dependencies from the lock file
cp .env.example .env && php artisan key:generate
php artisan migrate --seed       # schema plus presets and reference data
php artisan serve                # local server
php artisan test                 # the suite, including contract conformance
php artisan openapi:generate     # regenerate the contract after a route change
php artisan i18n:coverage        # the language coverage report
php artisan queue:work           # a local worker; production uses cron on shared hosting
php artisan schedule:test        # verify the schedule before deploying
```

A developer needs PHP 8.4, Composer, MariaDB 10.11 (or the container image), and Node for the client build. Nothing else.
If a step needs a service the developer must install, it belongs behind a driver that has a working default, or it is
documented here as required — there is no third case.

### 0.12 The architecture atlas: thirteen pictures

A developer should not have to assemble the architecture from prose. This section is the whole server in thirteen
diagrams, each with a plain explanation and, where it earns one, a table. Read it in order once; after that, use it as a
map when a part of the document refers to a flow.

All diagrams are Mermaid, so they render in any Markdown editor and stay in the repository next to the code they describe.

#### 0.12.1 The whole system, one picture

The first diagram is the one to show anybody who asks what we are building. Nothing here is a service we must run: the
boxes are code we own, and the dashed boxes are providers the owner switches on or off.

```mermaid
flowchart TB
    subgraph DEVICES[Where the software runs]
        BROWSER["Browser: Main ERP, POS, Warehouse, Field, Admin"]
        PHONE["Installed app: Customer, Driver, Field, POS"]
        STORE["Public storefront"]
        FALLBACK["Fallback mirror: independent runtime"]
    end
    subgraph EDGE[The edge]
        TLS["TLS and the web server"]
        STATIC["Static client artefacts, one folder per surface"]
    end
    subgraph APP[The PHP application, one deployable]
        API["Versioned REST API, OpenAPI 3.1.0"]
        MW["Middleware: tenant, session, locale, idempotency, audit"]
        MODULES["15 domain modules"]
        JOBS["Queue and scheduler"]
        EVENTS["Domain events and the change feed"]
    end
    subgraph DATA[Where the truth lives]
        DB[("MariaDB 10.11")]
        FILES[("Files: documents, images, exports")]
        SEARCH[("Search index")]
    end
    subgraph EXTERNAL[Providers, each optional, each behind an adapter]
        MAPS["Maps and geocoding"]
        MSG["SMS, WhatsApp, email"]
        MARKET["Marketplaces"]
        PAY["Payments"]
        TAX["Tax and fiscal filing"]
        AI["AI provider"]
        HOOKS["Customer and partner webhooks"]
    end
    BROWSER --> TLS
    PHONE --> TLS
    STORE --> TLS
    TLS --> STATIC
    TLS --> API
    API --> MW --> MODULES
    MODULES --> DB
    MODULES --> FILES
    MODULES --> SEARCH
    MODULES --> EVENTS --> JOBS
    JOBS --> HOOKS
    MODULES --> EXTERNAL
    DB -.->|"replicated snapshot, periodic"| FALLBACK
    PHONE -.->|"when the primary is unreachable"| FALLBACK
```

**How to read it.** The left column is what a person touches. The middle is one program, not a cluster of services: that
is a deliberate decision, and it is why a sale, its stock movement and its ledger entry commit together. The right is
optional and removable — switch a provider off and the product still runs, with that one capability degraded and clearly
labelled. The dashed bottom line is the fallback, which is a separate runtime that can accept writes when the primary
cannot; it is never the primary in disguise.

#### 0.12.2 The layers inside the server

Every request walks the same corridor. Knowing the corridor by heart is what stops logic leaking into controllers and SQL
leaking into views.

```mermaid
flowchart LR
    REQ["Request"] --> ROUTE["Route: declared, versioned"]
    ROUTE --> MW["Middleware: tenant, session or token, locale, idempotency, rate limit"]
    MW --> POLICY["Policy: may this actor do this here"]
    POLICY --> FORM["Form request: shape and validation"]
    FORM --> CTRL["Controller: delegate only"]
    CTRL --> ACTION["Action: one use case, transactional"]
    ACTION --> SVC["Service: pricing, stock, posting, credit"]
    SVC --> REPO["Repository: interface, engine behind it"]
    REPO --> MODEL["Model: relations and casts"]
    MODEL --> DB[("Database")]
    ACTION --> EVT["Domain event"]
    EVT --> LSN["Listener: in-process reaction"]
    EVT --> JOB["Queued job: slow or external work"]
    CTRL --> RES["Resource: the response shape"]
    RES --> CLIENT["Response"]
```

**How to read it.** Anything that can fail must fail before the database: that is why validation is at the door. Anything
that touches money or stock is inside a transaction in the action. Anything slow — a message, a webhook, an AI call — is
handed to the queue so the person at the counter is not waiting for it.

| Layer | May NOT do | A reviewer rejects |
| --- | --- | --- |
| Middleware | business rules | tenant filtering written as a query inside middleware |
| Controller | query the database, contain an `if` about business policy | a controller over 40 lines, or one that imports a model it does not delegate with |
| Action | be called by another action (compose instead) | an action that wraps three unrelated use cases |
| Service | know about HTTP | a service returning a response object |
| Repository | contain business rules | a repository with an `if` about document status |
| Model | send a notification, call a provider | a model that fires an external call on save |

#### 0.12.3 The module hierarchy

Fifteen modules, four clusters. A cluster is a dependency direction, not a team: commercial modules may call operations
modules, both may call platform, and nothing may call upward into commercial.

```mermaid
flowchart TB
    subgraph PLATFORM[Platform cluster]
        P1["Platform: tenants, users, roles, settings, audit"]
        P2["Localisation: locales, keys, values, releases"]
        P3["Reporting: dashboards, statements, exports"]
    end
    subgraph COMMERCIAL[Selling cluster]
        C1["Catalogue and pricing"]
        C2["Sales and the counter"]
        C3["Customers and credit"]
        C4["Vendor commerce ecosystem"]
    end
    subgraph SUPPLY[Supply cluster]
        S1["Purchasing"]
        S2["Inventory"]
        S3["Demand and supply requests"]
    end
    subgraph OPS[Operations cluster]
        O1["Field operations"]
        O2["Delivery and fulfilment"]
        O3["Finance"]
        O4["Messaging"]
        O5["AI assistance"]
    end
    C2 --> C1
    C2 --> C3
    C4 --> C1
    C4 --> S2
    C4 --> C2
    S2 --> C1
    S1 --> S2
    O3 --> C2
    O1 --> C2
    O2 --> C2
    O3 --> S1
    O4 --> C3
    O5 --> C1
    PLATFORM --> COMMERCIAL
    PLATFORM --> SUPPLY
    PLATFORM --> OPS
```

**How to read it.** Arrows are the allowed call direction. A module exposes an interface, and only that interface may be
called from outside it. The practical outcome: an owner who does not sell in the field can switch field operations off
without touching sales, and a tenant that never takes deliveries loses no invoices.

#### 0.12.4 Authentication: how a person or a device proves who it is

```mermaid
sequenceDiagram
    autonumber
    participant U as Person or device
    participant A as API
    participant S as Session store
    participant D as Database
    U->>A: credentials, or a personal access token
    A->>D: find the account, check the hash or the token digest
    alt second factor enabled for this role
        A-->>U: challenge accepted, factor required
        U->>A: one-time code
    end
    A->>S: create the session, record device, time and address
    A->>D: load roles, permissions, branch scope
    A-->>U: session cookie for the browser, or the token stays with the device
    U->>A: later requests carry the cookie or the token
    A->>S: validate, slide the idle window
    A-->>U: 401 when idle, revoked or the device is unknown
```

**How to read it.** The browser gets an `HttpOnly`, `Secure`, `SameSite` cookie so no script can steal it. A phone or an
integration gets a personal access token, hashed at rest, with an expiry and a scope. A second factor is per role, not per
person, so the owner can require it for finance and not for a counter operator. Every sign-in records the device; a
sign-in from a new device can be made to require confirmation, and any session can be revoked centrally.

| Situation | Behaviour | What the developer implements |
| --- | --- | --- |
| Wrong password, repeated | exponential delay per account and per address | the delay, never a permanent lockout |
| Idle | session expires after the configured idle window | sliding expiry, a visible warning before it |
| Password change | every other session for that account is revoked | revocation on credential write |
| Device lost | one screen revokes the session or the token | revocation plus an audit row |
| Service integration | a named token with a scope and a rate limit | scope checks, not role checks |

#### 0.12.5 Authorisation: what that actor may do, and where

Authentication answers *who*. Authorisation answers *may this person do this, to this record, in this branch*. The chain
is deliberately boring, because boring is auditable.

```mermaid
flowchart TB
    REQ["Request with a resolved actor"] --> Q1{"Permission granted to a role the actor holds"}
    Q1 -->|"no"| DENY["403 with the missing permission named"]
    Q1 -->|"yes"| Q2{"Tenant match"}
    Q2 -->|"no"| DENY
    Q2 -->|"yes"| Q3{"Scope: branch or warehouse or own records or team"}
    Q3 -->|"no"| DENY
    Q3 -->|"yes"| Q4{"Record state allows the action"}
    Q4 -->|"no"| CONF["409 with the reason code"]
    Q4 -->|"yes"| Q5{"Field-level rule hides a field"}
    Q5 -->|"yes"| MASK["Allowed, with the field redacted"]
    Q5 -->|"no"| ALLOW["Allowed, and audited"]
```

**How to read it.** A refusal is never a blank screen: the API names the permission that was missing, so the client can say
which role would be needed. Where the record exists but its state forbids the action — a posted invoice cannot be edited —
the answer is a conflict with a reason code, not a permission error, because the fix is different.

#### 0.12.6 One API operation, end to end, and how the contract cannot drift

```mermaid
flowchart LR
    CODE["Route declaration and form request in code"] --> GEN["openapi.yaml generated in the build"]
    GEN --> TYPES["Client types and validators generated"]
    TYPES --> APP["Client application"]
    GEN --> CONF["Contract conformance suite"]
    APP -->|"the same operation"| CONF
    CONF --> RESULT{"Every operation, every response shape, every error code matched"}
    RESULT -->|"yes"| SHIP["Release may proceed"]
    RESULT -->|"no"| STOP["Release blocked"]
```

**How to read it.** The contract is not written by hand and cannot be edited to fit the client: it is produced from the
server's own declarations, the client's types are generated from it, and a test suite calls every operation and compares
the real response with the declared one. That is why the answer to "which endpoints exist" is always the generated file,
never a wiki.

#### 0.12.7 Webhooks we send: signature, retry, replay

```mermaid
flowchart LR
    E["Domain event committed in the same transaction"] --> OB[("Outbox row")]
    OB --> JOB["Delivery job picks it up"]
    JOB --> SIGN["Sign timestamp and raw body, HMAC-SHA256"]
    SIGN --> POST["POST to the subscriber"]
    POST --> R{"2xx within the timeout"}
    R -->|"yes"| DONE["Marked delivered, attempt logged"]
    R -->|"no"| BACKOFF["Backoff with jitter, recorded attempt"]
    BACKOFF --> CAP{"Attempts left"}
    CAP -->|"yes"| JOB
    CAP -->|"no"| DEAD["Dead letter, alert, visible in the admin panel"]
    DEAD --> REPLAY["Operator replays individually or in bulk"]
    REPLAY --> JOB
```

**How to read it.** The event leaves the database only if it was committed, because the outbox row is written in the same
transaction as the business change. Delivery is at least once, so the receiver must deduplicate on the delivery
identifier; that is stated in every payload and in the subscriber documentation. A dead letter is not a silent loss: it is
a row somebody can see and replay, and the replay is audited.

| Concern | Decision |
| --- | --- |
| Signature | HMAC-SHA256 over the timestamp and the raw body, with the subscriber's secret |
| Replay protection on the receiver | reject a timestamp outside the tolerance window; deduplicate on the delivery identifier |
| Retry | exponential backoff with jitter, a configured attempt ceiling, every attempt recorded |
| Ordering | no global ordering promise; ordering per aggregate is preserved where a subscriber requires it |
| Payload | the event identifier, type, version, timestamp, tenant, aggregate reference and body |
| What is never sent | secrets, other tenants' identifiers, raw personal data beyond what the event requires |

#### 0.12.8 Real time to the client: the change feed

```mermaid
flowchart LR
    CH["Business change"] --> EV["Domain event"]
    EV --> FD[("Change feed: monotonic position per tenant")]
    FD --> SSE{"Streaming permitted on this host"}
    SSE -->|"yes"| STREAM["Server-sent events, resume from last position"]
    SSE -->|"no"| POLL["Conditional polling with ETag and 304"]
    STREAM --> CLIENT["Client applies the change, invalidates the right cache entries"]
    POLL --> CLIENT
    CLIENT --> ACK["Acknowledges its position"]
    ACK --> FD
```

**How to read it.** One mechanism, two transports. A client always holds a position, not a subscription, so a dropped stream
resumes without replaying the world. On shared hosting, where compression and buffering make streaming unreliable, polling
with an `ETag` is the declared primary — not a degraded mode, and not something the developer discovers in production.

#### 0.12.9 An inbound integration, drawn as a sequence

Marketplace orders are the hardest inbound case, so it is the one drawn. Every other provider follows the same shape with
different verbs.

```mermaid
sequenceDiagram
    autonumber
    participant P as Provider
    participant R as Webhook receiver or scheduled pull
    participant Q as Queue
    participant M as Channel module
    participant D as Database
    participant C as Counter and admin screens
    P->>R: order created, or a pull returns new orders
    R->>D: store the raw payload, keyed by provider and external id
    R-->>P: 200 immediately, never after processing
    R->>Q: enqueue import job
    Q->>M: map the payload to a sales document
    M->>D: match items by SKU and barcode, or raise a mapping exception
    M->>D: create the document in a draft state, with the channel trace
    M->>D: reserve stock, compute price and fees from the channel rule set
    M->>C: notify the operator that a channel order needs attention
    Note over M,D: a duplicate delivery is absorbed by the external id, never imported twice
```

**How to read it.** The provider is answered before any work happens, because providers retry aggressively and a slow
receiver turns into duplicate orders. The raw payload is kept so a mapping bug can be replayed without asking the provider
again. An unmapped product is an exception a human resolves, not an order silently half-created.

#### 0.12.10 Data flow: one sale, across the modules

The relationships are drawn earlier in this document; this is the flow, which is what a developer traces when a number is
wrong.

```mermaid
flowchart LR
    SCAN["Scan or search an item"] --> PRICE["Price and tax resolved, with a trace"]
    PRICE --> LINE["Line built: quantity, discount, tax share"]
    LINE --> TENDER["Tender: cash, card, credit, split"]
    TENDER --> POST["Post the document"]
    POST --> STOCK["Stock ledger: negative movement per line"]
    POST --> LEDGER["Ledger: receivable or cash, tax, revenue"]
    POST --> EVENT["Events: document posted, stock moved, commission accrued"]
    STOCK --> REPORTS["Stock report, ageing, reorder"]
    LEDGER --> FIN["Day close, reconciliation, tax return"]
    EVENT --> HOOKS["Webhooks and change feed"]
    POST --> RETURN{"Later: a return"}
    RETURN --> REV["Reversal: stock back, ledger reversed, refund at the original amount and tax share"]
```

**How to read it.** Posting is the hinge. Before posting, everything is a draft and nothing has financial meaning. After
posting, the stock ledger and the general ledger both moved in the same transaction, and a return reverses both rather
than editing history. A price is never retyped on a refund: it is read from the trace stored on the original line.

#### 0.12.11 Failover, backup and recovery

```mermaid
flowchart TB
    HEALTH["Health checks: application, database, queue depth, provider reachability"]
    HEALTH --> OK{"Primary healthy"}
    OK -->|"yes"| PRIMARY["Primary accepts writes"]
    OK -->|"no, threshold breached"| DECLARE["Incident declared by the owner or the operator"]
    DECLARE --> FALLBACK["Fallback runtime becomes the accepted writer"]
    FALLBACK --> LOCAL["Devices keep working from the outbox and their local cache"]
    PRIMARY --> BACKUP["Nightly database dump, file snapshot, offsite copy"]
    FALLBACK --> BACKUP
    BACKUP --> DRILL["Restore drill on a schedule, into a clean environment"]
    DRILL --> PROOF{"Rows and files match the manifest"}
    PROOF -->|"yes"| GATE["Recovery gate cleared"]
    PROOF -->|"no"| FIX["Restore repeated, incident recorded"]
    FALLBACK --> BACK["Replay fallback operations into the primary, idempotent, in dependency order"]
    BACK --> RECON["Reconcile counts and conflicts, acknowledge cursors"]
    RECON --> GATE
    GATE --> PRIMARY
```

**How to read it.** Two separate promises. The first is availability: when the primary cannot take writes, one named
fallback does, and the devices are already built for it because they queue their own work. The second is durability: a
backup is unproven until it has been restored, so a drill runs on a schedule and compares against a manifest. Writing does
not resume on the primary until the replay is finished, the conflicts are resolved and the cursors are acknowledged —
resuming early is how double-counted stock happens.

| State | Who accepts writes | What the user sees | What must be true before leaving |
| --- | --- | --- | --- |
| `PRIMARY` | the primary | nothing unusual | — |
| `FAILOVER` | the fallback runtime | a labelled banner, and the same screens | every device operation acknowledged by a writer |
| `RECOVERY_REPLAY` | nobody, briefly | a progress state, never a blank page | every replay applied exactly once |
| `RECONCILING` | the primary, read-only for affected documents | the reconciliation summary | conflicts resolved, cursors acknowledged, counts compared |
| `PRIMARY` again | the primary | the banner is dismissed | the recovery gate is cleared and recorded |

#### 0.12.12 Deployment and infrastructure, both profiles

```mermaid
flowchart TB
    subgraph SHARED[Shared hosting profile, the initial target]
        S1["Document root points at public/"]
        S2["Cron runs the scheduler every minute"]
        S3["One PHP version, fixed per environment"]
        S4["Database queue and database cache"]
        S5["No Redis, no search daemon"]
    end
    subgraph VPS[Private server profile, the later target]
        V1["Web server and TLS termination"]
        V2["Queue worker and scheduler under a supervisor"]
        V3["Redis for cache, queue and sessions"]
        V4["Meilisearch for search"]
        V5["Nightly snapshots, offsite copy"]
    end
    CODE["The same code, the same contract, the same migrations"] --> SHARED
    CODE --> VPS
    SHARED -->|"rehearsed move, no rewrite"| VPS
```

**How to read it.** There is one codebase and one contract; only the drivers change. The move between profiles is a
rehearsal with a checklist, not a migration project, and it is tested before it is promised. The shared profile names its
limits honestly: no daemon, so the queue is drained by cron; no streaming, so polling is primary.

#### 0.12.13 Apps, extensions, plugins and themes

This is the diagram that answers the question every owner asks: *can I extend it, and who can break it.*

```mermaid
flowchart TB
    subgraph SURFACES[Apps, meaning experiences the owner installs or opens]
        A1["Main ERP and administration"]
        A2["POS, Field, Warehouse, Driver"]
        A3["Customer app and storefront"]
        A4["Supplier portal and Messaging"]
    end
    subgraph DECLARATIVE[Extensions the owner configures through the interface]
        X1["Capabilities and bundles"]
        X2["Industry presets: versioned, reversible"]
        X3["Themes: one named folder, values only"]
        X4["Language packs: locales and translation sets"]
        X5["Rule sets: tax, pricing, rounding, approval, jurisdiction"]
        X6["Providers: maps, messaging, marketplaces, payments, tax, AI"]
        X7["Webhook subscriptions"]
        X8["Custom fields and document types"]
    end
    subgraph CODEONLY[What requires code, review and a release]
        C1["A new module"]
        C2["A new adapter for a provider we do not support"]
        C3["A new screen inside a surface"]
    end
    RULE["No arbitrary code ever runs from an ordinary admin setting"]
    A1 --> X1
    A2 --> X1
    X1 --> X2
    X1 --> X3
    X1 --> X4
    X1 --> X5
    X1 --> X6
    X1 --> X7
    X1 --> X8
    RULE --> CODEONLY
```

**How to read it.** Three tiers, and the boundary between them is a security control, not a preference. Tier one is the
surfaces. Tier two is everything the owner can change without a developer: capabilities, presets, themes, language packs,
rule sets, providers, webhook subscriptions and custom fields — all data, all versioned, all reversible. Tier three is
code: a new module, a new adapter, a new screen. Nothing in tier two can execute arbitrary code, because a tenant setting
that could run PHP is a back door into every other tenant's data.

| Extension | Where it lives | Versioned | Rollback | Who may change it |
| --- | --- | --- | --- | --- |
| Capability switch | settings tables, per tenant | yes, with an effective date | yes, one action | tenant administrator |
| Industry preset | preset package plus seeded reference data | yes, by version | yes, and it never deletes data | tenant administrator |
| Theme | its own named folder plus token values in the database | yes | yes, switch back instantly | tenant administrator |
| Language pack | the localisation tables, published as a release | yes, by release | yes, to the previous release | owner or translator with `i18n.publish` |
| Rule set | versioned and effective-dated rows | yes, by version | yes, the previous version applies again | owner, with an audit entry |
| Provider | registry row plus credentials | yes | yes, switch to another provider or off | owner, with `settings.providers` |
| Webhook subscription | a subscription row with a secret | yes | yes, disabled and re-enabled | owner or integrator |
| Custom field | a definition row plus values | yes, with migration of values | yes, if no data depends on it | tenant administrator |
| New module, adapter or screen | code, reviewed, released | with the release | with the release | nobody, without a deployment |

#### 0.12.14 The preset package contract

A **preset** is how a new industry becomes a product line instead of a fork. The glossary defined the word and pointed at Part 10 (Integrations), which contains no preset specification — so until `v3.2.1` the concept had no contract. This is the contract.

**A preset contains settings only.** Never code, never a schema change, never data rows the owner did not ask for. A preset that could run code would be a back door into every tenant, which is the same rule as `§0.12.13`'s tier boundary.

```json
{
  "presetId": "preset.auto-parts.wholesale",
  "version": "2.1.0",
  "name": { "en": "Auto Parts Wholesale", "ur": "..." },
  "industry": "AUTO_PARTS",
  "settings": {
    "catalog.uom.tiers": "PIECE,PACK,CARTON",
    "catalog.fitment.enabled": true,
    "stock.valuation.method": "FEFO",
    "credit.default.limit": "0",
    "approval.salesOrder.threshold": "50000"
  },
  "capabilities": { "fitment": "suggested", "workshop": "optional" },
  "recommendedThemeId": "theme-auto-parts",
  "recommendedAffordanceProfile": "guided",
  "recommendedSkinId": "hbc-atlas",
  "requires": ["preset.core.retail"],
  "conflicts": ["preset.pharmacy.dispensing"],
  "signature": "…"
}
```

| Field | Rule |
| --- | --- |
| `presetId` | stable identifier; never reused for different content |
| `version` | semver; installing a newer version is an **upgrade**, not a replacement |
| `settings` | keys must exist in the settings catalogue. **An undeclared key fails installation** — a preset cannot smuggle in behaviour the platform does not know about |
| `capabilities` | `enabled` · `suggested` · `optional` only. A preset may never force a capability on |
| `recommendedThemeId` / `RecommendedAffordanceProfile` / `recommendedSkinId` | **advisory**; they seed a new tenant and never override a saved choice (`ADR-010` §5.1) |
| `requires` / `conflicts` | validated before install; a conflict is refused with both package names |
| `signature` | unsigned presets cannot be installed |

**The five rules that make owner customisation survive a preset.**

1. **Install is not overwrite.** A preset writes **precedence level 3** only. Anything the owner set at levels 5–8 is untouched and continues to win (`PRD 01 §7.26`).
2. **Upgrade is additive and reversible.** A newer version writes new level-3 defaults, leaves owner overrides alone, and rollback reinstates the previous level-3 set as a new version.
3. **Composition is explicit.** Two presets combine only if `requires`/`conflicts` permit; on collision the higher level wins and the studio names the losing source.
4. **Every preset value is visible and overridable**, with the preset and version that wrote it and a one-click override that creates a level-6 or level-7 entry.
5. **A preset never deletes data.** Removing it reverts settings to platform default and leaves every record intact.

**API.** `GET /presets` (library), `POST /presets/{id}/preview` (the full effect before installing), `POST /presets/{id}/install`, `POST /presets/{id}/upgrade`, `POST /presets/{id}/rollback`. Each returns the affected setting count and the owner-override count that will survive.

**Screen.** `SCR-CONFIG-PRESET` (`PRD 03 §7.6`).

**Why this matters commercially.** The owner's SaaS future is the same platform sold to other wholesalers. Without this contract every new industry is a fork; with it, an install.

### 0.13 The contract, the webhooks, the SDKs and the integrations, at a glance

The backend stack table says what the server is built with. This table says what the server **exposes and consumes**, because that
is what an integrator or a frontend developer actually asks for on day one.

| Surface | What it is | Size and shape | Where it is specified in full |
| --- | --- | --- | --- |
| REST API | the one contract every client and integration uses | 598 operations across 476 paths, under a version prefix, generated as OpenAPI 3.1.0 | Appendix A |
| Response envelope | `data`, `meta`, `errors`, `trace_id`, `pagination` | identical for every operation, success or failure | Part 3 |
| Errors | a taxonomy of codes, one per distinct fix | each code maps to a message key in three languages | Part 3 |
| Pagination | cursor-based on every list | opaque cursor encoding the sort key and the scope | Part 3 |
| Filtering and sorting | declared per operation, allow-listed | an unknown filter is a 422, never silently ignored | Part 3 |
| Idempotency | every creating and every money-moving operation | client-supplied key, stored response replayed, mismatch is a 409 | Part 4.7 |
| Concurrency | optimistic, by version or updated-at on mutating writes | a stale write is a 409 with the current version | Part 4 |
| Rate limits | per account, per token, per address | declared in the response headers, with a retry hint | Part 3 |
| Caching | `ETag` and `If-None-Match` on reads | 304 when nothing changed; language bundles and reference data cached longest | Part 3 |
| Realtime | server-sent events where the host permits, conditional polling otherwise | a change feed with a cursor, not a subscription | 0.12.8 and Part 8 |
| Outbound webhooks | 64 catalogue events, subscribed per tenant | signed, retried with backoff, dead-lettered, replayable | Appendix B |
| Inbound webhooks | one receiver per marketplace or provider | answered immediately, stored raw, processed on the queue | Part 12 of the product document |
| SDK we ship | the generated TypeScript client, plus the mobile wrappers built from the same code | no hand-written SDK to maintain | 0.8 and the frontend document |
| SDKs we consume | provider libraries only where the provider requires its own signing scheme | wrapped in our adapter, never called from a module | Part 9 |
| Storage | a driver behind one interface: local, S3-compatible, one cloud | signed, expiring links for private files | Part 11 |
| AI | one provider-agnostic client, a registry of models, a per-tenant switch | every call logged with its cost and its prompt version | Part 12 |
| Tenant isolation | a scope on every query, enforced centrally and tested | a cross-tenant read is a release blocker | Part 10 |

**The four rules that make this list trustworthy.** Every operation in the first row is callable and tested by the
conformance suite, so a documented endpoint that does not work cannot survive a build. Every event in the webhook row has a
payload example, a signature, and a retry rule. Every integration in the last rows is behind an adapter, so removing a
provider is a configuration change and not a code change. And nothing on this page is decided per project: a developer
joining later is told what to use, not asked what they would like.

**Example — the same contract through the generated client.** A frontend or integration developer does not hand-write
HTTP calls; the generated TypeScript client is typed from the same OpenAPI document the backend validates against.

```ts
const erp = createErpClient({
  baseUrl: config.apiBaseUrl,
  auth: authAdapter,
  onUnauthorized: () => session.refresh(),
  onRequestId: (id) => diagnostics.trackRequest(id),
});

const products = await erp.products.search({
  q: "lower ball joint",
  branchId: activeBranch.id,
  limit: 25,
});

const quote = await erp.carts.quote(cartId);

const order = await erp.orders.create(
  orderDraft,
  { idempotencyKey: crypto.randomUUID() }
);
```

The client's behaviour is part of the contract, not an implementation detail: it never embeds a server secret in a browser
or mobile bundle; authentication is pluggable rather than tied to one provider; request, response and error models are
typed; request identifiers and retry hints are exposed to the caller; safe reads are retried with bounded backoff, and
writes are retried only where idempotency is supported; validation, permission and state-transition errors are never
retried automatically; long searches accept an abort signal; tokens, customer personal data and sensitive payloads are
never logged; a self-hosted customer can point the client at its own base URL; and tenant or branch context comes only from
the validated session, never from a value the caller invents.

### 0.14 Terms and abbreviations used in this document

A developer new to business software should not have to infer a vocabulary. Every term below is used in exactly this sense
everywhere in this document, and where a term is a decision it names the decision.

| Term | Meaning here | Where it is decided or specified |
| --- | --- | --- |
| Tenant | one business on the platform, with its own data, settings, users and billing | Part 1 and Part 10 |
| Branch, warehouse | the operating sub-unit that scopes data and permissions | Part 2 |
| Aggregate | a record and the records that may only change with it, such as a document and its lines | Part 2 |
| Posting | the moment a document stops being a draft and moves stock and money, in one transaction | Part 2 and Part 5 |
| Trace | the recorded explanation of how a price, a tax or a rule outcome was produced | Part 5 |
| Capability | the smallest switchable unit of product function, enabled per tenant | Part 1 and Part 10 |
| Preset | a signed, versioned configuration package that shapes capabilities and settings into an industry product; contains settings only, never code or schema. Full contract in **§0.12.14** | §0.12.14 |
| Obligation | a legal requirement resolved from a jurisdiction rule set, classed M, MFC, C, O or P | Part 6 |
| Rule set | versioned, effective-dated rows that decide tax, pricing, rounding, approval or a legal obligation | Part 6 |
| Idempotency key | a client-supplied value that makes a repeated write return the first outcome instead of acting twice | Part 4.7 |
| Optimistic concurrency | a write carries the version it read, and a stale write is refused with a conflict | Part 4 |
| Envelope | the fixed response shape: `data`, `meta`, `errors`, `trace_id`, `pagination` | Part 3 |
| Cursor | an opaque position in a sorted list, used for pagination and for the change feed | Part 3 and Part 8 |
| Change feed | an append-only, per-tenant, monotonically positioned log of committed changes | Part 8 |
| Outbox | a queue of client operations that must be replayed to the server exactly once | Part 8 |
| Writer authority | which store may currently accept writes: Primary, fallback, or device-local | Part 9 |
| Epoch | a monotonic counter that names which writer is current, so a stale writer is refused | Part 9 |
| Tombstone | a marker that a record was deleted, so a device can discard it without guessing | Part 8 |
| Dead letter | a webhook or job delivery that exhausted its attempts and waits for an operator | Part 9 and Appendix B |
| Adapter | our code that speaks one provider's protocol, so a module never speaks it directly | Part 9 |
| Provider registry | the table that decides which adapter and credentials a tenant uses for a capability | Part 9 |
| Fallback runtime | the independent system that may accept writes when the primary cannot | Part 9 |
| Reconciliation | comparing counts and states after a replay and resolving every difference | Part 9 |
| Contract | the generated OpenAPI 3.1.0 document, and the behaviour behind it | Part 3 |
| Conformance suite | the tests that call every operation and compare the answer with the contract | Part 3 |
| Module boundary | the rule that a module is reachable only through its published interface | Part 1 and 0.8 |
| Repository | the interface through which a module reaches storage, so the engine is swappable | Part 2 and 0.8 |
| Locale | a language tag: `en`, `ur`, `ur-Latn`; Roman Urdu is its own locale, not a variant | Part 16 |
| Release, in the language sense | a published, immutable set of translation values a client can fetch | Part 16 |
| Coverage | the share of keys that have a reviewed value in a locale | Part 16 |
| Minor units | money stored as an integer in the smallest unit, never as a float | Part 2 |
| PII | personal data that must be minimised, masked, retained on a schedule and exportable | Part 10 |

| Abbreviation | Expansion | Note |
| --- | --- | --- |
| API | application programming interface | here, the versioned REST surface |
| CRUD | create, read, update, delete | never a whole workflow; a document is posted, not updated |
| DTO | data transfer object | a typed, immutable carrier between layers |
| ER | entity relationship | as in the relationship diagram |
| FK | foreign key | named `<singular>_id` |
| HMAC | hash-based message authentication code | used to sign outbound webhooks, SHA-256 |
| ORM | object-relational mapper | the framework's models, behind repositories |
| POS | point of sale | the counter surface |
| PWA | progressive web application | the installable browser application |
| REST | representational state transfer | the contract style |
| RTL, LTR | right-to-left, left-to-right | Urdu, and English with Roman Urdu |
| SDK | software development kit | here, the generated client and the wrappers |
| SSE | server-sent events | one of the two change-feed transports |
| TLS | transport layer security | enforced on every environment, no exception |
| UTC | coordinated universal time | every stored timestamp |
| ETag | entity tag | used for conditional reads and 304 answers |

---
## Part 1 — Architecture

### 1.1 Layers

```
Client surfaces (10 experiences, React SPA + PWA + extension + wrappers)
    |  HTTPS, JSON, OpenAPI 3.1.0, bearer token, idempotency key
API layer: routing, versioning, authn, authz, validation, rate limiting, envelope
    |
Domain modules (15): trading, catalogue, inventory, purchasing, customers, field,
    delivery, finance, growth, messaging, ai, vendor, platform, integrations, reporting
    |  in-process calls only through published module interfaces
Repository layer: query scopes, transactions, outbox, change feed
    |
Adapters: database, cache, queue, search, storage, mail, SMS, payments, tax, maps,
          marketplaces, AI providers, notifications
```

### 1.2 Module boundaries

| Module | Owns | May call | Must not |
| --- | --- | --- | --- |
| Identity | businesses, branches, users, roles, permissions, sessions, devices | notifications | read sales tables directly |
| Catalogue | products, codes, fitment, attributes, media | pricing | post stock |
| Pricing | price lists, rules, promotions, traces | catalogue (read interface) | post documents |
| Inventory | locations, stock, movements, transfers, counts, batches | catalogue, documents | change a posted movement |
| Purchasing | suppliers, purchase orders, GRN, landed cost | inventory, pricing, documents | post journals directly |
| Sales | carts, sales, returns, quotations, orders | pricing, inventory, customers | edit a posted invoice |
| Customers | customers, credit, CRM, deals, tasks | sales (read) | post payments |
| Field | routes, visits, consignment, collections | sales, customers, inventory | bypass credit rules |
| Finance | payments, cash, journals, ledger, tax | documents from every module | create a journal without a source document |
| Growth | campaigns, loyalty, referral, commission | sales, messaging | bypass consent |
| Messaging | templates, messages, notifications, cases | customers, providers | send without a consent check |
| AI | providers, prompts, tools, knowledge, usage | every module through registered tools | write without human confirmation |
| Platform | settings, jurisdiction, audit, backups, modules, themes | all (read) | alter posted business documents |
| Integrations | providers, quotas, channels, webhooks | modules through interfaces | call a module's internals |
| Vendor (new) | vendors, vendor products, vendor listings, vendor settlements, vendor performance, vendor compliance, vendor policies | Catalogue (read), Inventory (read), Sales (read), Finance (read), Messaging | post journals directly; change a posted document |

The boundary is enforced by an architecture test that fails the build if a module imports another module's model class.
A published interface is the only door.

**New areas added in revision 3.1** fit existing modules rather than creating new ones: `channels` belongs to
Integrations, `pricing` rules extend Pricing, `tracking` and `maps` belong to Field and Integrations, quota governance
belongs to Integrations. This is deliberate: a new capability should not create a new module unless it owns data that
nothing else owns.

The lifecycle in one picture, because every rule in this part is a step in it:

```mermaid
flowchart LR
    R[Request] --> TLS[TLS termination and WAF rules]
    TLS --> AUTH[Authenticate: token or session]
    AUTH --> TEN[Resolve tenant, branch and warehouse scope]
    TEN --> ENT[Entitlement and quota check]
    ENT --> AUTHZ[Policy check on the operation]
    AUTHZ --> VAL[Validation: schema, then domain rules]
    VAL --> IDEM{Idempotency key seen?}
    IDEM -- yes --> REPLAY[Return the stored response]
    IDEM -- no --> TX[Begin transaction]
    TX --> DOM[Domain service: pricing, stock, posting]
    DOM --> EVT[Write domain change and event row]
    EVT --> OUT[Enqueue outbox: webhooks, notifications, search]
    OUT --> COMMIT[Commit]
    COMMIT --> RESP[Response envelope with trace id]
```

### 1.3 Request lifecycle

1. **Route resolution and API version** check; an unsupported version fails with a specific code.
2. **Authentication**: bearer token, API key or device token; the resolved principal carries tenant, branch scope, role
   set and device identity.
3. **Authorisation**: permission check for the operation, then field-level policy for the payload.
4. **Validation**: schema from the contract, then business validation in the domain service.
5. **Idempotency**: if the request carries an idempotency key, a stored response for that key is returned rather than
   re-executing.
6. **Transaction**: the domain service runs inside one transaction, writing the business rows, the change-feed row and
   the outbox row together.
7. **Post-commit**: events are dispatched, queue jobs enqueued, cache invalidated, targeted updates pushed to devices.
8. **Envelope**: a single response shape with data, meta and error, and a correlation identifier that appears in the log
   and the audit record.

Latency budgets per step are in Part 12. No step may perform an unbounded external call inside the transaction; every
external call has a timeout, a retry policy and a circuit breaker.

### 1.4 Deployment view

| Element | Shared profile (now) | VPS profile (later) |
| --- | --- | --- |
| Web server | Apache with php-fpm | nginx with php-fpm |
| Queue | database queue, drained by cron | Redis plus Horizon |
| Cache | database cache | Redis |
| Search | MySQL FULLTEXT | Meilisearch |
| Realtime | adaptive polling with ETags | SSE, optionally WebSockets behind the same contract |
| Scheduler | Panel cron every minute | systemd timer |
| Files | local disk plus optional object storage | object storage |
| Backups | panel backup plus an application-generated dump to a second location | scheduled dumps plus object storage versioning |

The capability registry reports which of these are available, and the product adapts. Nothing in application code may
branch on "shared hosting"; it branches on **capability**, which is a setting.

---

## Part 2 — Data model

### 2.1 Rules

1. **Three tiers**: typed core tables, indexed attribute tables, display-only JSON. A field that is filtered, priced,
   reported or reconciled must be a column; the promotion rule and its test are specified with the pricing engine.
2. **Five sync columns** on every business table: `id` (ULID), `version`, `updated_at`, `deleted_at`, `origin_node`.
3. **Tenant scope** on every tenant-owned row, plus branch and warehouse scope where the record is scoped.
4. **Money** is `DECIMAL(18,4)`; rates are `DECIMAL(9,6)`; quantities `DECIMAL(18,4)`. No floats. Rounding happens once,
   at document level, and the rounded value is stored.
5. **Identifiers** are ULIDs in `CHAR(26)`, sortable and portable, never auto-increment in the API surface.
6. **Soft delete** where the record participates in history, hard delete only for genuinely transient rows, and a
   tombstone in the change feed either way.
7. **Append-only** for stock movements, audit, payment events, positions, and posted documents.
8. **Snapshots**: a line stores the values it was posted with (price, tax, description), so a later master-data change
   never rewrites history.
9. **No `JSON_TABLE`, no `JSON_SCHEMA_VALID`, no generated-column dependencies, no collation-dependent comparisons.**
   These are MariaDB or version-specific and would break portability.
10. **Index discipline**: every foreign key indexed, every scope column indexed, every status and date filter covered by
    a composite where the query is hot.

### 2.2 Domains and their tables

179 tables across 23 classified domains in the data dictionary, plus five sync/setup tables that the dictionary leaves
unsectioned (see Part 15, finding B-01).

| Domain | Tables | What it owns |
| --- | --- | --- |
| Tenancy and identity | 12 | businesses, branches, users, roles, permissions, sessions, devices |
| Catalogue and pricing | 12 | categories, brands, units, tax codes, products, barcodes, alternate codes, price lists, rules |
| Customers and suppliers | 3 | customers, customer vehicles, suppliers |
| Inventory and warehouse | 12 | locations, stock levels, movements, adjustments, transfers, counts, batches |
| Purchasing | 6 | purchase orders and lines, goods receipts and lines, supplier invoices and lines |
| Sales, returns and orders | 16 | carts and lines, sales invoices and lines, quotations and lines, returns, orders, deliveries |
| Payments, cash and finance | 15 | payment intents, payments, cheques, cash sessions, expenses, journals, ledger, tax |
| Documents, messaging, support | 12 | files, upload sessions, documents, templates, print jobs, notifications, messages, cases |
| CRM, tasks and growth | 6 | leads, deals, activities, tasks, campaigns, loyalty ledger |
| Reporting, data and operations | 17 | saved views, dashboards, report schedules and exports, imports and errors |
| Point of sale hardware | 3 | counters, counter seats, print profiles |
| Themes | 2 | themes and theme revisions |
| Channels, integrations and AI | 31 | channels, channel sync runs, channel orders, integrations, webhooks, deliveries, AI providers, prompts, tools, knowledge, usage |
| Sync and continuity (unsectioned in the dictionary) | 5 | change feed, tombstones, shared keys, product alternate codes, setup runs |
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

The core of the model, drawn once, because almost every defect in an ERP is a wrong relationship:

```mermaid
erDiagram
    TENANT ||--o{ BRANCH : has
    BRANCH ||--o{ WAREHOUSE : has
    PRODUCT ||--o{ PRODUCT_CODE : "has barcodes and vendor codes"
    PRODUCT ||--o{ STOCK_MOVEMENT : "moves through"
    PRODUCT ||--o{ PRICE_RULE : "priced by"
    PRODUCT ||--o{ DEMAND_LINE : "requested in"
    SUPPLIER ||--o{ PURCHASE_ORDER : receives
    PURCHASE_ORDER ||--|{ PURCHASE_LINE : contains
    PURCHASE_ORDER ||--o{ GOODS_RECEIPT : "received by"
    CUSTOMER ||--o{ SALES_DOCUMENT : buys
    SALES_DOCUMENT ||--|{ SALES_LINE : contains
    SALES_DOCUMENT ||--o{ PAYMENT : "settled by"
    SALES_DOCUMENT ||--o{ LEDGER_ENTRY : posts
    DEMAND ||--o{ DEMAND_LINE : contains
    DEMAND_LINE }o--|| PRODUCT : "refers to"
    DEMAND ||--o{ PURCHASE_ORDER : "may raise"
    GOODS_RECEIPT }o--|| PURCHASE_ORDER : "closes"
    LEDGER_ENTRY }o--|| ACCOUNT : "posts to"
    USER }o--o{ ROLE : "granted"
    ROLE ||--o{ PERMISSION : holds
```

Read the cardinalities as rules, not as decoration: a purchase order cannot exist without a supplier, a sales document
cannot post without a customer even when the customer is a walk-in, and a stock movement always points at the document
that caused it.

### 2.3 The relationship rules that matter

| Rule | Why it exists |
| --- | --- |
| A document line points at a product **and** stores a snapshot of the values posted | history survives a price or description change |
| Stock movements point at a document, never at a user | every unit is traceable to a business event |
| A payment points at an invoice allocation, not only at a customer | partial payments and settlements are exact |
| A journal line points at a source document or a source module event | the accountant can drill through |
| A demand points at the product, the customer and the promise, and links to the PO, GRN and sale that resolved it | the full demand workflow is only possible with these links |
| A channel order points at a sale, one to one | idempotency of import is a data constraint, not a code habit |
| A tracking position points at a session, never at a user alone | positions outside a shift are refused by design |
| A permission grant points at a role, a scope and optionally a field set | field-level access is data, not code |

**Example — one counter sale, row by row.** A cashier at branch 2 sells two brake pads and one oil filter to a walk-in
customer, paid in cash, while the counter is online. In one database transaction:

1. one row in the sales document table, status posted, branch 2, warehouse 1, the open cash session, document currency
   equal to the base currency at a rate of 1;
2. three rows in the sales line table, each carrying the resolved unit price, **the price trace** (which rules applied,
   in order), the tax code and the tax amount, and the stock location that will be relieved;
3. two rows in stock movements, one per product with a non-zero quantity, each referencing the document line that caused
   it and the valuation layer it consumed;
4. one payment row and one cash-session entry, so the drawer reconciles;
5. four ledger entries produced by the posting map: cash, sales revenue, tax payable, and cost of goods sold against
   inventory;
6. one audit row for the document, plus one for every mutation that changed money;
7. one row recording the client's operation identifier, which is what makes a replay safe.

Seven table families, one transaction, no partially posted document. That is the shape every financial document in the
product follows, and the reason posting is a single server-side operation rather than a sequence of client calls.

### 2.4 Tenancy and isolation

- Every query is scoped by `business_id`. The scope is applied by the repository base class, and a query that bypasses
  it fails a static check.
- Cache keys are prefixed with the tenant and the writer epoch, so a stale cache from a previous epoch cannot be served.
- Queue payloads carry the tenant and are re-validated on execution.
- File paths are tenant-prefixed, and a signed URL is scoped and expiring.
- Exports run through the same scope and field-level policy, because an export is the classic leak path.
- Isolation is proven by a test suite that attempts cross-tenant reads, writes, exports, file fetches and cache hits.

### 2.5 Numbering and documents

Numbers are per branch, per document type, with a configurable prefix and a gap policy. A posted number is never reused.
Number generation is transactional and lock-safe: a gapless series is available where the jurisdiction requires it, at a
cost in concurrency, and the setting states that cost.

### 2.6 Retention and archiving

Retention is a policy per document type, bounded by the jurisdiction rule set's floor. Archiving moves closed periods to
an archive table or archive database with the same schema, keeping reports available and the hot set small. Legal hold
overrides deletion and is itself audited. Anonymisation replaces identifying fields while preserving financial totals and
document integrity.

---

## Part 3 — Where the modules' logic lives

This part states the non-obvious rules that a backend implementer must not improvise.

### 3.1 Pricing resolution

Fixed order: base list, contract price, tier, volume, promotion, channel, manual, tax, rounding. Deterministic and
trace-recorded. Evaluation is a single indexed load of the applicable rules for the context plus in-memory evaluation, so
a 40-line cart resolves in one batch, not 40 round trips. Cache keys include the rule-set version, so any rule change
invalidates by version bump.

### 3.2 Tax resolution

Tax is resolved per line from the product's tax code and the jurisdiction rule set for the supply, with the union rule
when two jurisdictions apply. The rate and the rule-set version are snapshotted on the line. Inclusive versus exclusive
is a price-list property, resolved before rounding.

### 3.3 Stock

Availability is derived, not stored as a single number: on hand, reserved, in transit, committed to demand,
available-to-promise. Posting a movement is the only way stock changes, and it happens inside the document's transaction.
Negative stock is refused unless the warehouse setting permits it with a reason and a permission. Batch and expiry
selection is FEFO with an override path that requires a reason.

### 3.4 Costing

Weighted moving average per warehouse by default, with cost layers for traceable items. Landed cost allocation writes
into the layer, not into the item master. A valuation report must reconcile to the inventory ledger account; a difference
raises an incident rather than being absorbed.

### 3.5 Credit control

The credit position is computed from open invoices, unapplied credits and unposted payments. Over-limit sales are refused
or escalated per customer setting and role permission. Offline sales use a locally cached credit limit and are marked
provisional until the server confirms; a provisional over-limit sale is queued into an approval queue, never silently
accepted.

### 3.6 Demand reservation

A reservation holds stock against a demand with an expiry. It is a stock state, not a sale. Expiry releases the stock and
notifies the customer. Two demands for the same unit are resolved by first-promise order, with an override permission and
a recorded reason.

### 3.7 Payments

A payment intent has a state machine; settlement requires a provider confirmation or an explicit manual override with a
reason and a permission. Allocation across invoices is explicit and reversible only by a reversing entry. Cash sessions
compute expected cash from movements and compare to the count, recording the variance and the reviewer.

### 3.8 Journals

Journals are generated by a posting map from document types to accounts. The map is configurable but validated: a missing
mapping blocks posting with a clear error rather than posting to a suspense account silently. Period closing is explicit;
posting into a closed period is refused.

### 3.9 Channels

Push and pull are separate job types with their own cursors. Import is idempotent on the channel's order identifier. Stock
push uses a buffer and is throttled to the channel's limits. Price push reads the pricing engine per channel. Every job
records per-item outcomes and dead-letters what failed.

### 3.10 Tracking

Position ingest is a batch endpoint that accepts only positions inside an open session, assigns a server sequence, and
appends. The latest-position cache is derived. Geofence evaluation happens on ingest for enter and exit, and by a scheduled
sweep for dwell. Retention is a scheduled job bounded by the jurisdiction rule set.

### 3.11 AI tool execution

Every tool is a registered class with a permission, a risk class, a JSON schema and a confirmation policy. Read tools may
execute after the permission check. Write tools return a proposal, which the UI shows as an explicit confirmation; the
execution path records the proposal, the confirmation, the actor and the result. No tool may be invoked from an
unauthenticated context; no prompt can grant a permission.

### 3.12 Quota and provider governance

Every external call passes through a provider client that records usage against a ledger, checks the configured allowance,
applies the configured exhaustion behaviour, and emits health signals. A provider failure opens a circuit breaker; the
calling feature degrades per its own policy and states the degradation.

### 3.13 Commission resolution

Commission is resolved by the configurable rule engine (named, priority-ordered, effective-dated rules evaluated with typed inputs) in a fixed evaluation order:

1. Product-specific commission.
2. Brand-specific commission.
3. Category-specific commission.
4. Vendor-specific commission.
5. Marketplace-specific commission.
6. Tier-based commission.
7. Auction/bidding commission.
8. Hybrid formula commission.
9. Default commission.

The first matching rule wins unless stacking is configured. The resolution is recorded on every commission-bearing line, with the rule that fired and the rules that were considered and rejected.

**Custom formula engine.** Commission formulas are built from typed inputs only (product price, cost, quantity, category, vendor tier, marketplace). There is no free-text expression evaluation. The formula is validated at save time and evaluated at transaction time.

### 3.14 SLA resolution

SLA is resolved by the rule engine with a fixed evaluation order:

1. Document-specific SLA.
2. Customer-tier SLA.
3. Channel-specific SLA.
4. Branch-specific SLA.
5. Default SLA.

The first matching rule wins. The SLA engine starts a timer on the triggering event, pauses it according to the configured calendar, and fires escalation events at configured thresholds.

### 3.15 Vendor policy resolution

Vendor policies are resolved by the policy engine (evaluating typed yes/no rules against the request and vendor context with a configured default and audit trace). The engine evaluates:

- Vendor permissions.
- Vendor product governance.
- Vendor customer access.
- Vendor pricing rules.
- Vendor commission rules.
- Vendor fulfilment routing.
- Vendor compliance rules.

Every policy decision is recorded in the audit trail with the policy that fired and the context.

---

## Part 4 — API contract

### 4.1 Base, versioning and compatibility

- Base path `/api/v1`. The version is in the path, and a major version is supported for at least twelve months after its
  successor ships, with a published deprecation notice and a usage report that names the clients still calling it.
- The contract is OpenAPI 3.1.0, generated from the code, and the generated client is what the frontend consumes. A
  contract that is hand-maintained will drift; this one cannot, and the validator fails when it does.
- Additive changes are allowed within a version: a new optional field, a new endpoint, a new enum member that clients are
  told to tolerate. Removing a field or changing a type requires a new version.
- Every response carries the contract version it was built against where the client sent an expectation, so a mismatch is
  detectable rather than mysterious.

**What a contract fragment looks like.** The complete contract is machine-valid YAML or JSON, generated and validated in
CI. This abbreviated excerpt shows the shape a developer will meet; it is illustrative and is never copied as the whole
specification:

```yaml
openapi: 3.1.0
info:
  title: Haseeb Autos ERP API
  version: 1.0.0
servers:
  - url: https://api.example.com/v1
security:
  - bearerAuth: []
paths:
  /orders:
    post:
      operationId: createOrder
      summary: Submit a reviewed customer order
      parameters:
        - in: header
          name: Idempotency-Key
          required: true
          schema: { type: string }
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/CreateOrderRequest' }
      responses:
        '201':
          description: Order created
          content:
            application/json:
              schema: { $ref: '#/components/schemas/OrderResponse' }
        '409': { description: Duplicate or state conflict }
        '422': { description: Validation or business-rule error }
```

The excerpt demonstrates the three conventions a caller must rely on: the version is in the path, the idempotency key is a
required header on a creating operation, and the documented failure responses are part of the contract rather than an
afterthought.

### 4.2 Standard headers

| Header | Direction | Purpose |
| --- | --- | --- |
| `Authorization` | request | bearer token, API key or device token |
| `X-Request-Id` | request and response | correlation across logs, audit, queue and webhook deliveries |
| `Idempotency-Key` | request | required on every mutating operation that creates money, stock or a document |
| `If-Match` | request | optimistic concurrency by version for updates |
| `If-None-Match` | request | conditional GET for polling, returning 304 when nothing changed |
| `X-Business-Id`, `X-Branch-Id` | request | explicit scope, used by admin and multi-branch clients |
| `X-Client`, `X-Client-Version` | request | client identification for rate limits, deprecation reports and diagnostics |
| `X-Writer-Epoch` | response | which writer authority produced the response |
| `Retry-After` | response | on 429 and 503, so a client backs off rather than hammering |

### 4.3 Response envelope

Every response uses one shape:

```
{
  "data": ...,
  "meta": { "request_id": "...", "contract_version": "v1", "writer_epoch": 7,
            "pagination": { "cursor": "...", "has_more": true } },
  "error": null
}
```

On failure `data` is null and `error` carries a stable machine code, a human message, a field map for validation errors,
and a documentation link. The machine code is what clients branch on; the message is what a user reads, and it is
translatable.

### 4.4 Error codes

| HTTP | Code family | Meaning |
| --- | --- | --- |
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

Two rules: an error never leaks a stack trace or a SQL fragment, and an error that a user can act on says what to do.

### 4.5 Pagination, filtering, sorting, search

- Cursor pagination on every list, with an opaque cursor that encodes the sort key and the scope. Offset pagination
  exists only for report exports and is bounded.
- Filters are a declared whitelist per endpoint; an unknown filter is a validation error, not a silent ignore.
- Sorting is a declared whitelist; every sortable column is indexed, or the endpoint refuses it.
- Search uses the configured search driver behind one interface, so the same query works on FULLTEXT and on Meilisearch.
- Response size is bounded; a client that asks for more than the maximum gets the maximum and a `has_more` cursor.

### 4.6 Money, units, tax and custom fields

Money is sent as a decimal string with the currency, never as a float. Quantities carry their unit. A rate is sent with
its basis. Custom fields are sent in a declared map with a schema the tenant defined, and an unknown key is rejected
rather than stored.

### 4.7 Concurrency and idempotency

- Every update carries the version it started from; a mismatch returns `concurrency.stale_version` with the current
  record, so the client can show a merge.
- Every creating operation accepts an idempotency key; the stored response is returned for a repeat, and a repeat with a
  different payload is an error, not a silent replacement. Keys expire after a configured window and are stored per tenant.
- Where a client genuinely needs last-write-wins (a preference toggle), that is declared per field, not assumed per
  endpoint.

**Example — an offline sale replayed twice.** A counter completes invoice 0417 while offline. The device writes it to its
outbox with a generated operation identifier and a device sequence number, and shows the cashier a receipt immediately.

The connection returns and the device posts the operation. The response is lost in transit, so the device retries. The
server has already committed the document, so on the retry it:

1. finds the operation identifier in its processed-operations record;
2. returns the **original** response body, unchanged, with a flag marking it a replay;
3. writes no second document, no second stock movement and no second ledger entry.

If the same operation identifier arrives with a different body — which means a client bug — the server refuses with
`409 IDEMPOTENCY_MISMATCH` and records the incident rather than guessing which body was intended. A retry is always safe;
a silently different retry is never accepted.

### 4.8 The operation surface

598 operations across 476 paths, grouped into 143 areas. The complete list is Appendix A; the core and v3.2 areas are:

| Area | Paths | Notes |
| --- | --- | --- |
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

New capability areas carried forward from revision 3.1 (tracking sessions and position ingest, geofences, provider registry beyond AI, quota ledger, promotions, channel price matrix, channel reconciliation and dead letters, price trace, and the channel webhook receiver) remain scheduled per phase as recorded in Finding B-02.

---

## Part 5 — Authentication and authorisation

### 5.1 Authentication flows

| Client | Flow | Token |
| --- | --- | --- |
| First-party web and PWA | password or passkey, then a session token, MFA optional but configurable as mandatory | short-lived access token plus rotating refresh token, bound to the device |
| Native wrappers | the same, with a secure keychain for storage | as above |
| Third-party client | OAuth-style authorisation code or API key issued to a named integration | scoped, with an expiry and a rate limit |
| Service to service | signed request with a shared secret and a timestamp window | short-lived, non-interactive |
| Customer app | phone plus one-time code, with consent capture | scoped to the customer's own records |
| Supplier portal | email plus one-time code or an invited password | scoped to that supplier's documents |
| Device | activation code, then a device token bound to the device and the assigned scope | revocable from the device registry |

Rules: a refresh token rotates on use and is revoked on reuse; a password change revokes every other session; a device
revocation takes effect on the next request, not on the next login; every authentication event is audited; and a failed
attempt is rate limited per account and per IP with an exponential delay, never a lockout that a legitimate user cannot
escape.

### 5.2 The principal

An authenticated request resolves to a principal carrying: user, tenant, permitted branch set, permitted warehouse set,
role set, resolved permission set, field-level deny list, device identity and locale. The principal is cached per request,
never across requests.

### 5.3 Permission model

- Permissions are named `<module>.<object>.<action>` (for example `sales.invoice.post`), and the catalogue is data.
- Roles are named sets of permissions; a user may hold several roles; the effective set is the union minus explicit
  denials.
- Scope permissions narrow a permission to a branch or warehouse: "post invoices in Branch A only".
- Field-level policy hides or masks a field per role; it applies to reads, to exports, to aggregates and to API responses.
- A permission simulator answers "what can this person do and see", and is used by support before a user complains.
- The API is the authority. The UI mirrors it for helpfulness, and a disabled control explains which permission is
  missing rather than failing silently.

### 5.4 Tenancy, branch and warehouse scope

Scope is enforced in three places: the query, the write validation and the export. A request that names a branch outside
the principal's scope is refused with `auth.scope_denied`, and the refusal is logged as a security event, because a valid
token asking for another branch is worth knowing about.

### 5.5 Sensitive operations

| Operation | Additional requirement |
| --- | --- |
| Void a posted invoice | permission, reason code, and a supervisor confirmation above a value threshold |
| Reopen a closed period | separate permission, reason, and an audit entry that names the approver |
| View a masked field | a reason prompt, and the access is audited individually |
| Export customer data | permission, reason, field-level policy, and a watermarked export |
| Impersonate a user | explicit permission, a time limit, a visible banner in the UI, and full audit of every action taken |
| Change a permission | permission, and the change is reversible with a visible diff |

### 5.6 AI permissions (separate layer)

AI permissions are a separate layer from user permissions. The AI permission matrix is:

- `ai.read.<module>` — AI may read data from this module (filtered by the user's permissions).
- `ai.suggest.<module>` — AI may suggest actions in this module.
- `ai.draft.<module>` — AI may create drafts in this module.
- `ai.execute.<workflow>` — AI may execute this workflow (with approval).
- `ai.autonomous.<workflow>` — AI may execute this workflow without approval.

**Rule.** No AI permission may grant a user permission the user does not have. The AI cannot see cost data for a cashier who cannot see cost data, even if the AI's own permission allows it.

### 5.7 Screen and terminal lock

The platform supports configurable lock policies:

- PIN (4–6 digits).
- Face unlock (WebAuthn).
- Fingerprint (WebAuthn).
- Passkey (WebAuthn).
- Authenticator (TOTP).
- OTP (SMS, email, WhatsApp).
- 2FA (any combination).

Lock events:

- Idle timeout (global or per-surface).
- Drawer close (POS).
- Sale complete (POS).
- Tab hidden / blur (15s grace).
- Offline grace expiry.

Every lock, unlock, failed attempt, lockout and session revocation is recorded in the audit trail.

---

## Part 6 — Business logic that must not be improvised

Part 3 stated where the logic lives; this part states the rules that a reviewer will test.

### 6.1 Document posting

A posting operation is one transaction: validate state, resolve prices and tax, write the document and lines with
snapshots, write stock movements, write the journal, write the change feed and outbox, then commit. If any step fails,
nothing is posted and the caller gets a specific error. There is no partially posted document.

### 6.2 Returns

A return references the original line. The quantity returned may not exceed the quantity sold minus prior returns. The
refund method defaults to the original tender and may differ only with a permission and a reason. Restocking returns the
unit to a stated location and, where batches are tracked, to the original batch or to quarantine.

### 6.3 Transfers and counts

A transfer is two-sided: dispatch removes from the source and creates in-transit; receipt adds at the destination and
clears in-transit. A variance at receipt requires a reason. A count is blind by default; posting a count writes an
adjustment document and a reason, and the adjustment is reversible only by another adjustment.

### 6.4 Consignment

Consignment stock sits in a location owned by the salesman or the customer site. A sale from consignment writes the sale
and the movement together. Day-end reconciliation compares issued, sold and returned, and any variance requires a reason
before the day closes.

### 6.5 Commissions and loyalty

Commission accrual is post-document, idempotent per line, and reversible on return. Settlement creates a payable, never a
silent cash adjustment. Loyalty points are a ledger with earn, redeem, expire and adjust entries; the balance is derived,
never stored as a mutable number.

### 6.6 Demand

Demand states and transitions are enforced by the API, not the UI. A demand can link to many sourcing attempts and at most
one resolving sale per line. Notifying the customer is part of the transition, not an optional extra: "arrived" without a
notification is an incomplete transition and the operation says so.

### 6.7 Channel orders

Import creates a sale in a pending-allocation state; acceptance converts it; fulfilment writes stock movements; rejection
and cancellation release stock. A repeated import of the same channel order is a no-op that returns the existing sale.

### 6.8 Idempotency of offline replay

A replayed operation carries its original request identifier and its idempotency key. The server returns the stored
outcome if the key is known, and applies the operation if not. A replay whose payload differs from the stored key is
refused and queued as a conflict, because a silent overwrite is how offline systems corrupt data.

### 6.9 Validation layers

| Layer | Checks | Failure behaviour |
| --- | --- | --- |
| Schema | types, required fields, enums, lengths | 400 with a field map |
| Referential | the referenced record exists in scope | 422 with the missing reference |
| Business | credit, stock, state, period, permission, policy | 422 or 451 with a code and a citation where legal |
| Cross-document | allocation not exceeding balance, return not exceeding sale | 422 with the specific limit |
| Jurisdiction | obligations for this supply | 451 with the obligation and its citation |

### 6.10 Configuration-driven business logic (the backend side of the Configuration Principle)

Part 0 §0.3.1 of the Product PRD requires that business behaviour is configuration, not code. That requirement is only real if the **server** is the authority for it. This section states how the backend honours it.

**The API is the single resolver of business behaviour.** The client never evaluates a business rule. A client that decides "this discount is allowed" or "this supplier is overdue" is a defect, because two clients will decide differently and the offline client will decide differently again.

| Concern | Where it resolves | What the client receives |
| --- | --- | --- |
| Price | Pricing engine, `§6.2` of Part 0 and PRD 01 §7.22 | the price **and** its trace |
| Tax | Jurisdiction rule sets, PRD 01 §7.33 | the amounts **and** the rule-set version that produced them |
| Credit decision | Policy engine, PRD 01 §7.34.2 | allowed or refused, the limit in force, and the one-sentence reason |
| Approval requirement | Workflow engine + thresholds, PRD 01 §7.25 | required or not, and who may approve |
| Stock availability | inventory service with reservations | honest three-state availability (`IN_STOCK` / `ON_ORDER` / `NOT_AVAILABLE`) |
| AI autonomy | autonomy matrix per agent, role and task class | the autonomy level in force for this call |
| Field visibility | permission layer | the field is **absent from the payload**, never present-and-blanked |
| Terminology | tenant terminology set | localised labels, so no client hardcodes a noun |

**The settings resolver.** Every business setting is read through one service with a fixed contract: `resolve(setting_key, context)` returns `{ value, source_level, default_value, version }`. `context` carries `business_id`, `branch_id`, `user_id`, `role`, `capability` and `as_of`. The eight-level precedence ladder of PRD 01 §7.26 — above a non-configurable floor — is implemented there and nowhere else; `source_level` returns `floor` or `1`–`8`. A query that reads a settings row directly, bypassing the resolver, is a defect caught in review.

**Four automated gates prove it** (extending the four gates of PRD 01 §0.3.1):

1. **No business literal in application code.** The hardcode linter fails the build on a province, country, currency, rate, provider name, marketplace name, commission formula, SLA duration, credit threshold, discount cap, approval limit or domain appearing in a module — unless it is a *default* declared in the settings catalogue with a definition and a precedence level.
2. **No undefined setting write.** Writing a setting with no catalogue definition is a 422, not a silent row.
3. **No unresolved setting read.** Reading a setting outside the resolver is a static-analysis failure.
4. **Precedence test.** A value set at each of the seven levels resolves in the documented order, and the response names the level that won.
5. **Preview-equals-publish test.** The impact preview a configuration change shows in the Configuration Studio (`PRD 01 §6.7`) matches the effect observed after publishing, on screens, documents, reports and API responses.
6. **Tenant isolation of configuration.** A setting written by tenant A can never resolve for tenant B, proven by a test that attempts the read across the tenant boundary.

**Versioning, scheduling and rollback.** A configuration change is a versioned record with actor, timestamp, before and after, an optional `effective_from`, and a rollback that writes a **new** version. Documents store the configuration versions that produced them, so a document printed last quarter can be re-explained with the rules that applied then (the same principle as jurisdiction rule sets, `§7.26` of PRD 01).

**The invariants are not settings.** Eight invariants remain outside configuration and are enforced below the resolver: append-only audit, immutable posted documents, idempotency of every operation, tenant scoping, retention floors, mandatory jurisdiction obligations, balanced double-entry, and the rule that a permission the user lacks is never returned. A configuration payload attempting any of these is refused at publish with the invariant named.

**Contract surface.** Configuration is exposed as first-class resources rather than an undifferentiated key-value store: `GET /api/v1/config/{section}`, `POST /api/v1/config/{section}/draft`, `POST /api/v1/config/{section}/preview`, `POST /api/v1/config/{section}/publish`, `GET /api/v1/config/{section}/versions`, `POST /api/v1/config/{section}/rollback`. Every response carries the `source_level` and `version` for each setting in the section.

**Identifiers.** FR-CFG-15 to FR-CFG-24; decisions D-98, D-99, D-100, D-102.

**Example — one credit policy, three surfaces, no client rule.** The owner sets *approval required above PKR 50,000* in the studio. The resolver returns `source_level = tenant_override`, `version = 7`. The next counter sale above that value receives `credit.decision = require_approval` with the approver role and the sentence *"This sale needs manager approval because it is above your branch limit of PKR 50,000."* The customer profile shows the same limit; the dashboard's exception list shows the same threshold; the printed invoice does not mention it, because it is not a document fact. Nothing in the client was rebuilt, and the change is reversible by rolling back to version 6.

---

## Part 7 — Events, webhooks and realtime

### 7.1 Event architecture

Business events are emitted from the domain service after the transaction commits, never before, so a rolled-back
document never produces an event. Each event has a type, a version, a tenant, an aggregate identity, an actor, a
timestamp and a payload. Events drive: the change feed for devices, webhook delivery to subscribers, notification triggers,
and internal listeners (for example, demand arrival triggers a customer message).

### 7.2 Event envelope

```
{ "id": "...", "type": "sales.invoice.posted", "version": 1,
  "occurred_at": "...", "business_id": "...", "branch_id": "...",
  "actor": { "type": "user", "id": "..." },
  "aggregate": { "type": "sales_invoice", "id": "...", "version": 3 },
  "data": { ... }, "trace": { "request_id": "..." } }
```

### 7.3 The catalogue

64 event types in 13 families, named in the past tense and grouped by domain: identity and access, catalogue, inventory, purchasing,
sales, finance, customers, field, growth, messaging, documents, AI, platform, channels, vendor, fulfilment and commission. The complete list is generated into
Appendix B. The catalogue is a contract: a subscriber may depend on it, so a type is never renamed within a version.

### 7.4 Webhook subscription

A subscriber registers a URL, a secret, the event types it wants, and a version. Registration returns the secret once.
Subscriptions are per tenant, with a cap and a rate limit. A subscription can be paused, inspected and replayed from the
delivery log.

### 7.5 Signing and verification

Every delivery carries a signature over the timestamp and the raw body using the subscriber's secret (HMAC-SHA256), a
timestamp header, a delivery identifier and an attempt counter. A receiver must reject a timestamp outside a window and a
signature that does not match, and must deduplicate on the delivery identifier. The algorithm, the header names and a
worked example are published, because a receiver that has to guess will get it wrong.

### 7.6 Delivery, retries and replay

Deliveries are queued, attempted with exponential backoff and jitter, and dead-lettered after a configured number of
attempts. Every attempt is recorded with the response code, the latency and a truncated body. A dead-lettered event can be
replayed from the log, individually or in bulk, with an audit record. Replay is idempotent from the receiver's point of
view because the delivery identifier is stable.

### 7.7 Realtime to clients

| Transport | When | Contract |
| --- | --- | --- |
| Adaptive conditional polling | default on shared hosting | `ETag` plus `If-None-Match`, 304 when nothing changed, cursor-based change feed for data |
| SSE | where the host allows streaming | same events, same payloads, one-way |
| WebSocket | VPS profile only | same events, bidirectional acknowledgements |
| Push | for notifications outside an open session | provider-driven, opt-in |

The client-facing rule: the transport is a capability, the payload is the contract, and a client that loses the stream
falls back to polling without losing position, because it holds a cursor rather than a subscription.

---

## Part 8 — Offline and synchronisation

### 8.1 The policy

Every module declares its offline class, and the product honours it:

| Class | Meaning | Examples |
| --- | --- | --- |
| FULL | capture and complete offline, replay later | POS sale, field order, visit, collection, stock count capture |
| CAPTURE | capture offline, finalise online | purchase receipt, expense approval, journal |
| READ | read from cache, refuse writes | reports, ledger, settings |
| ONLINE | unavailable offline, with a clear statement | payments to a provider, channel sync, backup restore |

A module that cannot safely finalise offline says so in the UI rather than pretending and producing a conflict later.

The replay path, end to end, because it is the promise the counter relies on:

```mermaid
sequenceDiagram
    participant D as Device
    participant O as Outbox on device
    participant S as Server
    participant DB as Primary database
    D->>O: sale completed offline, stored with operation id
    O->>D: receipt printed from the stored document
    Note over O: retry with backoff, keeping order per device
    O->>S: POST /v1/sales with operation id and device sequence
    alt first arrival
        S->>DB: insert document, lines, movements, entries, processed operation
        DB-->>S: committed
        S-->>O: 201 with the document
    else duplicate arrival
        S->>DB: look up the operation id
        DB-->>S: stored response
        S-->>O: 200 with replayed flag, no new writes
    else same id, different body
        S-->>O: 409 idempotency mismatch, incident recorded
    end
    O->>D: mark operation acknowledged, clear from queue
```

### 8.2 The outbox

On the device, every mutating action becomes an outbox record with an identifier, a type, a payload, a local version, a
dependency set and an idempotency key. The action is acknowledged to the user only after it is durably stored. Replay
order respects dependencies (a sale before its payment). A record that fails permanently is surfaced, never dropped.
The outbox survives a reload, an update and a browser restart, which is why the PWA update flow is part of the sync design
rather than a deployment detail.

### 8.3 Change feed and cursors

The server exposes an ordered change feed per tenant and scope, with a sequence number and a payload snapshot. A device
holds a cursor, pulls changes since that cursor, applies them in order, and acknowledges. The acknowledgment is what
allows tombstones and stale caches to be collected. A device whose cursor is older than the retention window is asked to
re-bootstrap rather than to receive an unbounded history.

### 8.4 Conflicts

| Class | Detection | Resolution |
| --- | --- | --- |
| Same field, two writers | version mismatch on apply | automatic if policy declares a winner; otherwise a conflict record with both values |
| Business-rule conflict | server validation on replay (credit, stock, period) | refused with a code and routed to an approval queue |
| Duplicate | idempotency key match | return the stored outcome; never create twice |
| Ordering | dependency violation | held until the dependency applies, then replayed |
| Deleted-then-edited | tombstone then update | refused, surfaced as a conflict with the tombstone's reason |

**Conflict resolution policies.** The owner may configure the resolution policy per entity and per field:

- **Last Write Wins** — the most recent write wins.
- **Highest Role Wins** — the write from the highest-privileged actor wins.
- **Approval Wins** — the conflict is routed to an approval queue.
- **Manual Review** — the conflict is surfaced to a human with both values.
- **Field-by-Field Merge** — the human picks the winning value per field.

The policy is evaluated by the policy engine and recorded in the audit trail.

A conflict queue drains to empty in every drill; a conflict that cannot be resolved automatically is visible to a human with a plain-language explanation and both values.

### 8.5 Bootstrap and provisioning

A new device activates with a code, receives its scope, and pulls a bootstrap set: reference data, catalogue page by page,
open documents relevant to its role, and settings. Bootstrap is resumable and bounded in size, so a phone on a slow link
completes and a tablet on a fast link is not throttled by a fixed page size.

---

## Part 9 — Writer authority and failover

This is the mechanism the supplied architecture diagram calls "one data ecosystem, controlled writer authority". It is
specified here because it is where an offline ERP most often gets data wrong.

### 9.1 The four stores

| Store | Normal role | Failover role |
| --- | --- | --- |
| Primary (Laravel and MySQL) | the writer; canonical records | unavailable, then recovering |
| Google fallback (Apps Script and Sheets) | mirror; read-only | temporary writer for a restricted operation set |
| Device-local store | capture, drafts, outbox | capture and queue, with the same restrictions as the fallback |
| Sync and failover controller | health, epochs, cursors, idempotency, reconciliation, conflict queue | the decision maker |

### 9.2 State machine

```
PRIMARY_ACTIVE
   |  health signals fail (two independent signals, sustained)
   v
FAILOVER_PENDING  -- operator confirms or automatic promotion after the threshold
   |
   v
FALLBACK_ACTIVE     (restricted operation set, every write tagged with the fallback epoch)
   |  primary returns, connectivity verified, schema and clock checks pass
   v
RECOVERY_REPLAY     (fallback operations replayed to primary, idempotent, in dependency order)
   |
   v
RECONCILING         (conflicts resolved, cursors acknowledged, counts compared, gate evaluated)
   |
   v
PRIMARY_ACTIVE      (epoch incremented; the fallback returns to mirroring)
```

### 9.3 Rules

1. **Confirmed loss, not a single failure.** Promotion requires sustained failures across at least two independent signals
   (application health probe and database connectivity, for example). A single 500 is not an outage.
2. **One writer.** The epoch is stored in both places and checked on write. A write tagged with a stale epoch is refused
   and diverted to the conflict queue. This is the fencing that prevents two writers from both being right.
3. **Restricted operation set.** The fallback accepts only operations it can do correctly: sales capture, customer
   creation, payment recording, expense capture, demand creation and visit logging. It does not attempt stock
   reconciliation, journal posting or pricing-rule authoring. The list is data, and the UI shows what is available.
4. **Quota awareness.** Apps Script and Sheets have quotas and execution limits. The fallback batches, backs off on
   throttling, and reports its remaining headroom; the controller refuses to promote when headroom is insufficient.
5. **Recovery gate.** Primary does not resume writing until: every operation replayed, every conflict resolved, cursors
   acknowledged, document counts compared per type, and a sample reconciliation of balances passes.
6. **Failback is explicit.** No automatic failback, ever. Automatic failback is how duplicate financial documents are
   created.
7. **The user always knows.** The shell shows the current writer, the epoch, the queue depth and the last reconciliation.

### 9.4 What is deliberately not promised

The fallback is not a relational database and is not presented as one. It cannot serve reports at primary fidelity, it
cannot run the pricing engine's full rule set, and it cannot host the AI features. Those limits are stated in the UI when
the fallback is active, because a user who believes the fallback is the whole system will make decisions the data cannot
support.

---

## Part 10 — Integrations

Every external service is reached the same way, which is why a provider can be replaced without touching a module:

```mermaid
flowchart TB
    M[Domain module] --> P[Port: an interface the module owns]
    P --> R[Provider registry - per tenant and per environment]
    R --> A1[Marketplace adapter]
    R --> A2[Payment adapter]
    R --> A3[Messaging adapter]
    R --> A4[Maps adapter]
    R --> A5[Storage adapter]
    R --> A6[AI adapter]
    R --> A7[Tax authority adapter]
    A1 --> Q[Quota ledger and circuit breaker]
    A2 --> Q
    A3 --> Q
    A4 --> Q
    A5 --> Q
    A6 --> Q
    A7 --> Q
    Q --> L[Usage record, cost, health]
```

The module never names a vendor. The registry decides which adapter answers, the quota ledger decides whether it may
answer now, and the circuit breaker decides when to stop asking.

### 10.1 The adapter pattern

Every integration implements one interface per capability: a connect and test, a health check, a capability descriptor, a
credential shape, an operation set and an error mapping from the provider's errors to our codes. A provider that cannot be
described this way is not integrated.

### 10.2 Domains and their current state

| Domain | Providers | Verified | Notes |
| --- | --- | --- | --- |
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

### 10.3 Canonical mapping and reconciliation

An external system's objects are mapped to ours through an explicit mapping table with an external identifier, never by
matching names. Reconciliation is a scheduled job that compares the outside world to ours and reports differences rather
than silently correcting them. Every reconciliation run is audited with its counts.

### 10.4 Quota ledger and exhaustion behaviour

Every external call records usage against a provider ledger with a period, an allowance, a threshold alert and a behaviour
on exhaustion: degrade, queue, pause, or overage with explicit consent. The ledger is queryable per tenant and per feature,
so cost can be attributed to a module and a customer. This is what makes "free tier first, paid on demand" honest rather
than hopeful.

---

## Part 11 — Security, privacy and audit

### 11.1 Baseline

OWASP ASVS 5.0.0 level 2 is the verification target, with the mapping recorded per control area in
The baseline is not a checklist to admire; each control maps to a test in the release gate.

### 11.2 Controls, by area

| Area | Requirement |
| --- | --- |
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

### 11.3 Tenancy isolation, proved

Isolation tests attempt, for every resource type: a read from another tenant, a write to another tenant, an export, a file
fetch, a cache hit and a queue payload inspection. Any success is a release blocker. The test suite is part of the
conformance suite, not a manual habit.

### 11.4 Privacy

Personal data is inventoried by table and field, with a purpose and a retention period. A data-subject request has a
workflow: identify, export, or erase, with legal-hold exceptions explained. Location data has its own rules (consent
versioned, working-state only, retention bounded by the jurisdiction floor). Analytics are aggregated and never
individualised for a tenant's staff without consent.

### 11.5 Audit

The audit log is append-only, hash-chained per tenant per day so tampering is detectable, and queryable by actor, resource, date range and action. Every write, post, void, delete, permission change, setting change, impersonation, export and break-glass access is recorded. Purging requires a break-glass permission that itself is audited, and the log's retention is a jurisdiction-bounded setting.

**Extended audit fields (v3.2).** Every audit entry carries:

- Actor (user, device, AI, integration).
- Time (UTC).
- IP address.
- Location (where available and consented).
- Previous value (for updates).
- New value (for updates).
- AI-generated flag (where applicable).
- Session ID.
- Browser fingerprint.
- Approval flow (where applicable).
- Before/after snapshots (for destructive actions).
- Sync source (primary, fallback, device).
- API source (web, mobile, extension, integration).
- Integration source (where applicable).
- Reason code (where required).

---

## Part 12 — Performance, reliability and observability

### 12.1 Budgets

| Operation | Budget | Measured by |
| --- | --- | --- |
| POS sale post | 250 ms p95 server time | APM histogram plus load test |
| Product search | 300 ms p95 for 50,000 products | benchmark on a seeded dataset |
| List of 100,000 rows, first page | 500 ms | pagination benchmark |
| Pricing a 40-line cart | one indexed batch, under 150 ms | budget test |
| Change feed pull, 500 changes | under 400 ms | sync benchmark |
| Webhook delivery latency | under 5 s p95 from event commit | delivery log |
| Position batch ingest, 200 positions | under 300 ms | ingest benchmark |
| Report run, standard catalogue | under 3 s p95 | report instrumentation |

A budget that is exceeded is a defect with the same weight as a wrong number.

### 12.2 Reliability

- Every external call has a timeout, a retry policy with jitter, and a circuit breaker.
- A queue job is idempotent and safe to retry; a job that fails permanently is dead-lettered with the payload preserved.
- Long operations are jobs with progress, cancellation and partial results, never a request that times out.
- The system degrades per feature rather than failing wholly: a dead map provider does not stop a sale.

### 12.3 Observability

| Signal | What is captured | Where |
| --- | --- | --- |
| Request metrics | rate, latency by route, error rate, slowest queries | Pulse plus the external probe |
| Queue | depth, throughput, failures, oldest job | dashboard |
| Scheduled jobs | last run, duration, outcome | dashboard |
| Sync | backlog, conflicts, last acknowledged cursor per device | dashboard |
| Providers | availability, error rate, quota consumption, auth age | integration centre |
| Business health | sales per hour against expectation, failed postings | owner dashboard |
| Errors | grouped by fingerprint with the request identifier | log aggregation |

Alerts are configured on: primary health, queue backlog over a threshold, sync conflict growth, provider auth expiry,
backup failure and restore-drill overdue. An alert that fires constantly is reconfigured, not ignored.

**Example — one event, two subscribers, one of which is down.** A purchase receipt is posted. The server writes the
domain change and the event row in the same transaction, so the event exists exactly when the change exists.

The in-application handler runs immediately. A webhook subscriber — the tenant's own stock dashboard, running outside the
product — is down. The delivery worker retries with backoff for the configured window, each attempt signed so the
subscriber can verify it. The subscriber comes back 40 minutes later, receives the event, verifies the signature and
rejects the stale timestamp as too old, then asks for a replay of the window it missed and receives it in order.

Nothing was lost, nothing was sent twice without the subscriber being able to tell, and the receipt was never held up by
a subscriber's outage. That is the whole contract in one flow.

### 12.4 Backup and restore

Nightly full dump plus binary-log shipping where the host permits it; files backed up separately; both encrypted and
copied off the primary host. A restore drill runs at least quarterly and records the time to working state; the drill
report is the evidence that RTO is real. A backup that has never been restored is treated as no backup at all.

### 12.5 SDK roadmap

| Phase | Deliverables |
| --- | --- |
| Phase 1 (launch) | OpenAPI documentation, Postman collection, API Explorer |
| Phase 2 | JavaScript SDK, PHP SDK |
| Phase 3 | Python SDK, Flutter SDK, .NET SDK |

Each SDK is generated from the contract where possible and hand-written only where the contract cannot express the ergonomics of the target language.

---

## Part 13 — Background work

| Type | Mechanism on shared hosting | Mechanism on VPS | Rules |
| --- | --- | --- | --- |
| Queued jobs | database queue drained by a cron-run worker | Redis queue with Horizon | jobs are idempotent, bounded, and log per-item outcomes |
| Scheduled tasks | cron calling the scheduler every minute | systemd timer | each task declares a lock so two runs cannot overlap |
| Long jobs | chunked, checkpointed jobs | same | progress readable, cancellable, resumable |
| Reconciliation polls | scheduled per channel with a per-channel lock | same | mandatory, not optional |
| Backups | scheduled dump job | same | verified by a separate restore drill |
| Report schedules | scheduled job with delivery | same | delivery failures recorded |
| Retention and archiving | nightly job bounded by policy | same | legal hold respected |
| Quota rollover | period boundary job | same | alerts computed after rollover |

Cron granularity on the shared host is not yet measured (X-08). Until it is, queue latency is documented as a range in
the settings rather than promised as a number.

---

## Part 14 — Testing and the definition of a complete backend

### 14.1 The conformance suite

The definition of a complete backend is a black-box suite generated from the contract: every operation, every error code,
every permission, every scope rule, every idempotency rule and every pagination contract. Any implementation — Laravel
today, something else later — passes or it is not complete. This is what makes the portability promise testable.

### 14.2 Test layers

| Layer | Tool | What it proves |
| --- | --- | --- |
| Unit | PHPUnit | domain rules, pricing, tax, rounding, state machines |
| Feature and contract | PHPUnit plus the generated suite | envelope, errors, permissions, scopes, idempotency |
| Integration | sandbox providers and a mock server | adapter behaviour, retries, circuit breaking |
| Database portability | three engines in CI (MariaDB 10.11, MySQL 8.4, PostgreSQL) | no engine-specific dependency |
| Sync and offline | scripted device simulation | outbox replay, conflicts, cursors, no duplicates |
| Failover | drill script | promotion, restricted operations, replay, gate, failback |
| Security | ASVS mapping plus automated scans | no OWASP top-ten class defect, no cross-tenant leak |
| Performance | load and budget tests | the Part 12 budgets |
| Restore | drill | RTO and data integrity |

### 14.3 Definition of done for an endpoint

An endpoint is done when: it is in the contract; it validates; it authorises on operation, scope and field; it is
idempotent where it mutates; it emits the right events; it is covered by unit and contract tests; it has a documented error
set; it is in the OpenAPI document; it appears in the permission catalogue; and it has a performance budget entry. Ten
conditions, all checkable.

**The wider readiness checklist.** Beyond a single endpoint, the backend is ready for a phase only when the following
are true and evidenced, not asserted: the contract builds and the generated client compiles; the conformance suite passes
against a clean database; every mutating operation has been exercised twice with the same idempotency key and produced one
result; every list has been paginated past its first page; every permission has a positive and a negative test; a
cross-tenant read has been attempted and refused; the offline replay test has produced exactly one document; the failover
drill has run end to end with the recovery gate refusing an early failback; the security scan has no open high finding;
the performance budgets have been measured on the target host profile; a backup has been restored into a working
environment; the operational runbook names who does what when a queue stops, a provider fails or a disk fills; and the
OpenAPI documentation portal renders the current contract rather than a remembered one. A phase that cannot show these is
not complete, whatever its demo looks like.

---

## Part 15 — Deployment and operations

### 15.1 The two profiles

Shared hosting is the initial production target: Apache with php-fpm, no Redis, no worker daemon, cron at panel
granularity. Three panel settings are mandatory before deployment — `display_errors` off, `zlib.output_compression` off,
`short_open_tag` off — and because PHP-FPM ignores `php_value` in `.htaccess`, they are set in `.user.ini` or the panel.
The VPS profile adds Redis, Horizon, Meilisearch and native scheduling, and changes nothing in the application contract.

### 15.2 Release

| Step | Mechanism |
| --- | --- |
| Build | CI builds, runs the gates, produces an artefact |
| Migrate | forward-only migrations, each reversible or explicitly declared irreversible, run before code switch |
| Switch | symlink or atomic directory swap where the host permits; a maintenance window where it does not |
| Rollback | the previous release directory plus a compensating migration, tested in staging |
| Cache | warmed for the catalogue and the settings after switch |
| Verification | smoke tests against the deployed environment, then the health probe |

### 15.3 Environments

Development, staging (a copy with anonymised data), production, plus a drill environment for restore and failover
rehearsals. A rehearsal that has never run is not a plan.

### 15.4 Operational runbook items

Each has a written procedure: promotion failed, queue backed up, provider auth expired, backup failed, restore drill,
failover, failback, certificate expiry, disk full, and a security incident. The runbook is part of the handover package,
because the owner's independence is the point of the whole project.

### 15.5 Findings carried from the source review

| ID | Finding | Status |
| --- | --- | --- |
| B-01 | The generated data dictionary leaves five tables unsectioned: `sync_change_feed`, `sync_tombstones`, `sync_shared_keys`, `product_alt_codes`, `setup_runs` | recorded; they belong to the sync and continuity domain and to catalogue and platform respectively. The fix is one mapping in the dictionary generator, scheduled rather than done here, because this phase does not modify existing repository artefacts |
| B-02 | The v3.1 OpenAPI contract had 468 operations and lacked operations for tracking, geofences, provider registry beyond AI, quota ledger, promotions or channelling price matrix | updated in v3.2 to 598 operations across 476 paths (adding VCE, domains, SLA, workflows, FX, white-label, extension, PWA, abandoned-carts and returns-rma); tracking, geofences, provider registry and channel matrix operations remain scheduled in the phase that implements each capability |
| B-03 | `sync_shared_keys` and `setup_runs` have no documented purpose in the dictionary | recorded; to be documented when the sync and setup modules are specified in detail |

---

## Part 16 — Language: storage, delivery and translation management

The product requirement is Part 18 of the Comprehensive PRD. This part is how the server makes it true: where strings
live, how a client gets them, how coverage is computed, how a translation is published, and what happens when a value is
missing.

### 16.1 The one rule

**No user-facing string is stored in application code, a template or a migration.** Every visible string is a row of
translation values behind a key. A build check fails if a literal string reaches a render path, so the rule cannot rot
silently.

### 16.2 Where language data lives

Nine tables, proposed for the localisation module. They are **additive** to the 179 tables of the data dictionary: they
are specified here and created in the phase that builds the language system, and the count of 179 remains the count of
the existing domain model.

| Table | Purpose | Key columns |
| --- | --- | --- |
| `locales` | one row per language: code, script, direction, digit style, formatting rules, enabled flag | `code` (`en`, `ur`, `ur-Latn`), `script`, `direction`, `digits`, `date_format`, `number_format`, `is_enabled` |
| `translation_namespaces` | module and screen groups, so a module can be translated and released on its own | `code` (`pos`, `purchase`, `settings`), `owner_module`, `description` |
| `translation_keys` | the key register: namespace, key, context note, placeholders, plural flag, owner, lifecycle state | `key` (`pos.cart.complete_sale`), `namespace`, `context`, `placeholders`, `is_plural`, `state`, `module` |
| `translation_values` | one row per key per locale, with its review state | `key_id`, `locale`, `value`, `state` (`draft`, `reviewed`, `published`, `rejected`), `reviewed_by`, `reviewed_at` |
| `translation_releases` | a published, versioned snapshot per locale | `locale`, `version`, `published_by`, `published_at`, `checksum`, `coverage` |
| `language_settings` | per tenant: enabled locales, display mode, default locale, fallback order, digit style, policy flags | `tenant_id`, `mode`, `default_locale`, `fallback_order`, `allow_user_choice`, `urdu_digits` |
| `user_language_preferences` | per user: chosen locale, second-language preference, only inside the tenant policy | `user_id`, `locale`, `second_locale`, `updated_at` |
| `business_terms` | the owner's terminology overrides, per term, per locale | `term_key`, `locale`, `value`, `locked` |
| `translation_jobs` | draft, import, export and AI-draft jobs with their audit trail | `type`, `namespace`, `locale`, `status`, `requested_by`, `cost_units` |

Three design points that matter more than the rest:

1. **Value state is per row, not per release.** A reviewer approves individual values; a release publishes the set.
2. **Every value is attributable.** AI-drafted, human-reviewed and owner-overridden values are distinguishable forever.
3. **Keys are retired, never deleted.** A printed document from last year must still resolve.

### 16.3 The contract

Sixteen operations, all permissioned and all under the same versioned envelope as the rest of the API.

| Method and path | Purpose | Permission |
| --- | --- | --- |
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
| `GET /v1/me/workspaces` | the roles, workspaces and branch scopes the caller may enter **after** authentication, resolved server-side; one entry means land directly, several means the user chooses (`FR-AUTH-01`–`04`). The client never computes this list | authenticated |

**Example — the bundle request and its answer.** The client asks once per session, then conditionally.

```
GET /v1/i18n/bundle
If-None-Match: "ur:14:8f3ac1"

200 OK
ETag: "ur:14:8f3ac1"
{
  "mode": "en_ur",
  "default_locale": "en",
  "locales": [
    {"code": "en",     "direction": "ltr", "digits": "latin"},
    {"code": "ur",     "direction": "rtl", "digits": "urdu"}
  ],
  "fallback": ["ur", "en"],
  "namespaces": {"pos": 412, "purchase": 268, "settings": 903},
  "values": {"ur": {"pos.cart.complete_sale": "فروخت مکمل کریں"}},
  "version": 14
}
```

A second load with the same `ETag` returns `304 Not Modified` and no body: the client renders from its cache, which is
what keeps a shared-hosting install fast and every device cost-free to refresh.

### 16.4 Resolution, on the server and on the client

The same order is applied in both, so a printed document and a screen can never disagree.

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant S as Server
    participant T as Translation store
    U->>C: opens a screen
    C->>C: does the cached bundle match locale and mode?
    alt cached and fresh
        C->>C: render from cache
    else stale or first load
        C->>S: GET /v1/i18n/bundle with If-None-Match
        S->>T: resolve published values for the locales
        T-->>S: values plus coverage
        S-->>C: 200 bundle or 304 unchanged
        C->>C: cache and render
    end
    C->>C: apply formatting per locale - number, money, date, digits
    C->>C: isolate direction of codes and amounts
    C->>U: screen in the chosen mode
```

| Step | Rule |
| --- | --- |
| 1 Locale | the user's choice, else the tenant default, else `en` |
| 2 Mode | English only, Urdu only, English with Urdu, English with Roman Urdu |
| 3 Key to value | exact locale, then the next in the fallback chain, then a neutral placeholder |
| 4 Formatting | placeholders formatted with the locale's number, money and date rules |
| 5 Direction | text direction per locale; codes and amounts isolated |
| 6 Gap | recorded with key, module and tenant, and surfaced to administrators only |

### 16.5 Publishing a language

| State | Who moves it | What is allowed |
| --- | --- | --- |
| `draft` | anyone with `i18n.manage`; AI drafts land here | editing, not visible to end users |
| `reviewed` | a named reviewer with `i18n.review` | ready to publish, still not visible |
| `published` | `i18n.publish`, in a release | visible to end users |
| `rejected` | reviewer, with a reason | returns to draft, reason kept against the key and the glossary |
| `retired` | `i18n.manage` | no longer shown, still resolvable for history |

A release is **atomic per namespace set**. Publishing `pos` never exposes half of `purchase`, and a rollback restores the
previous version of exactly what was published, with the checksum to prove it.

### 16.6 Coverage, and the gate that uses it

Coverage is computed, never claimed: for each locale and namespace, published values that are non-empty, pass placeholder
validation and have a state of `published`.

| Gate | Rule |
| --- | --- |
| Release gate | a namespace with a missing **transactional** key cannot be released. Transactional means buttons, field labels, validation, errors, totals and receipt phrases |
| Placeholder gate | a value whose placeholders differ from the key's declared placeholders is a failure, not a warning |
| Plural gate | a locale that declares plural forms must supply them all |
| Length gate | a value beyond the configured length for its control is flagged for review |
| Direction gate | a right-to-left locale cannot publish with mirroring tests failing |
| Report | the same numbers appear in the admin panel, the CI log and the release record |

### 16.7 The owner's terminology, and how it beats the default

`business_terms` overrides a default value for one key, per locale, for one tenant. Precedence is: tenant term override,
then the published value, then the fallback chain. A locked term cannot be overridden by an AI draft, and a term change
is audited like any other setting change.

**Example.** The default key `pos.cart.customer` has English `Customer` and Urdu `گاہک`. The owner prefers "Party" in both
languages. The override rows are written once; every screen, printed document, report and export resolves through them; and
the change is visible in the audit log with actor and time.

### 16.8 Documents, notifications and print

Server-side rendering resolves language with the **recipient's** preference, not the actor's:

| Artifact | Resolution |
| --- | --- |
| Invoice, receipt, quotation | the customer's language, then the tenant default |
| Statement of account | the customer's language, with an explicit option to print both |
| SMS, WhatsApp, email | the customer's language, with a per-channel length limit and a one-segment version where the channel needs it |
| Staff slip, picking list, transfer note | the branch's language setting |
| Statutory document | the language the jurisdiction requires, regardless of preference |
| Template storage | templates hold keys and layout, never literal sentences; the values come from the release in force at render time |

Every rendered artifact stores the locale and release version it used, so a document printed last year can be explained
today.

### 16.9 Search in Urdu and Roman Urdu

Three input forms must find the same product: Urdu script, Roman Urdu and English, plus codes that are always exact.

| Requirement | Mechanism |
| --- | --- |
| Spelling variants | a normalisation step applied at index and query time: diacritics removed, common letter variants folded, Roman Urdu double letters collapsed |
| Roman Urdu and English | both indexed as searchable text against the same product |
| Codes | exact match first, then prefix, never fuzzy — a part number is never guessed |
| Collation | locale-aware collation for names, deterministic collation for codes |
| Index portability | the same normalisation runs over MySQL FULLTEXT on shared hosting and over Meilisearch on a VPS, so a profile change does not change results |

### 16.10 The AI translation pipeline

| Step | Mechanism | Guard |
| --- | --- | --- |
| Draft | a job per namespace and target locale, using the glossary, the owner's terms and approved values as reference | the job is capped by a budget and can be stopped |
| Mark | every drafted value is stored with state `draft` and a machine marker | drafts count as missing for coverage |
| Review | reviewer accepts, edits or rejects, per value, with a reason | the reviewer is named and audited |
| Learn | rejections and edits update the glossary | a locked term cannot be re-translated |
| Publish | the release step, unchanged from a human translation | a draft cannot be published directly |
| Cost | cost units recorded per job, against the tenant's quota | an exceeded quota stops drafting, never the product |

The pipeline never writes to a published release, never bypasses the review state, and never sends tenant business data
beyond what a key, its context and the glossary require.

### 16.11 Permissions and audit

| Permission | Grants |
| --- | --- |
| `i18n.view` | see coverage and keys |
| `i18n.manage` | create and edit keys and values, run drafts, import and export |
| `i18n.review` | accept or reject values |
| `i18n.publish` | publish and roll back a release |
| `settings.language` | change the tenant language policy |

Every change writes an audit row: actor, action, key, locale, before, after, and the request identifier. Language changes
are settings changes, so they are held to the same audit standard as a price change or a permission change.

### 16.12 Events

| Event | Fires when | Consumers |
| --- | --- | --- |
| `i18n.locale_enabled` | a locale is turned on for a tenant | client cache invalidation, admin dashboard |
| `i18n.release_published` | a language release goes live | client cache invalidation, coverage reporting |
| `i18n.coverage_changed` | coverage crosses a threshold | release gate, administrator alerts |
| `i18n.key_added` | a new key is registered | translation queue, coverage |
| `i18n.term_overridden` | the owner changes a business term | client cache invalidation, audit views |

These follow the standard envelope of Part 7.3, including `schema_version`, and a release event invalidates the client
bundle by version rather than by polling.

### 16.13 Failure modes, stated plainly

| Failure | Behaviour |
| --- | --- |
| Bundle request fails offline | the cached bundle renders; the screen works, and the language badge is unchanged because nothing changed |
| A locale is disabled while a user has it selected | the user falls back to the tenant default on the next load, with a one-line notice |
| A publish fails midway | nothing is published; the release is atomic |
| A key is missing from the client's cached version | the placeholder renders and the gap is reported once, not per render |
| The glossary conflicts with an owner override | the owner's override wins, and the conflict is recorded |
| A right-to-left test fails on one screen | that screen cannot ship; the rest of the release may |

### 16.14 Performance and limits

| Budget | Target |
| --- | --- |
| Bundle size, transactional strings, one locale | under 90 KB gzipped; two locales under 150 KB |
| Bundle request, cached | one conditional request per session, `304` when unchanged |
| Language switch | under 500 ms perceived, no full reload |
| Coverage computation | under 2 s for the whole key register |
| Translation job | batched, resumable, quota-capped |
| Storage | values indexed by key and locale; release snapshots compressed |

### 16.15 What the backend must prove before this part is finished

1. No literal user-facing string reaches a render path; the check runs in CI.
2. A bundle is served with an `ETag` and returns `304` unchanged.
3. Publishing one namespace cannot expose another.
4. Coverage numbers from CI, the panel and the release record are identical.
5. A draft cannot be published; a published release can be rolled back to its checksum.
6. A customer's document prints in the customer's language from the same stored values.
7. Urdu search returns the same product as Roman Urdu and English search for the same item.
8. Every language action appears in the audit log with actor and before/after.

---

## Part 17 — Appendices

Three appendices follow: every API operation, the event and webhook catalogue, and the complete data dictionary.
They are generated from the contract and the dictionary themselves, so they cannot describe a different product from the
one specified above.

### Appendix A - The complete API operation surface

**598 operations across 476 paths.** The contract is generated from the code and verified on every build, so this appendix cannot describe a different product from the one specified in this document.

Grouped into **143** areas.

#### abandoned-carts (3)

`GET /abandoned-carts`, `GET /abandoned-carts/{cartId}`, `POST /abandoned-carts/{cartId}/recover`

#### accounts (5)

`GET /accounts`, `POST /accounts`, `GET /accounts/{accountId}`, `PATCH /accounts/{accountId}`, `POST /accounts/{accountId}/deactivate`

#### agent-approvals (3)

`GET /agent-approvals`, `POST /agent-approvals/{approvalId}/confirm`, `POST /agent-approvals/{approvalId}/reject`

#### agents (11)

`GET /agents`, `POST /agents`, `GET /agents/audit`, `GET /agents/runs/{runId}`, `POST /agents/runs/{runId}/cancel`, `GET /agents/runs/{runId}/stream`, `GET /agents/usage`, `PATCH /agents/{agentId}`, `POST /agents/{agentId}/runs`, `POST /agents/{agentId}/test`, `GET /agents/{agentId}/tools`

#### ai (13)

`POST /ai/actions/{actionId}/confirm`, `POST /ai/actions/{actionId}/reject`, `GET /ai/activity`, `GET /ai/assistant/conversations`, `POST /ai/assistant/messages`, `POST /ai/drafts/orders`, `POST /ai/drafts/purchase-orders`, `POST /ai/drafts/reports`, `GET /ai/providers`, `PUT /ai/providers/{providerId}`, `POST /ai/providers/{providerId}/test`, `POST /ai/suggestions/reorder`, `GET /ai/usage`

#### api-clients (4)

`GET /api-clients`, `POST /api-clients`, `POST /api-clients/{clientId}/revoke`, `POST /api-clients/{clientId}/rotate-secret`

#### assistant (2)

`POST /assistant/ask`, `GET /assistant/context`

#### audit-events (1)

`GET /audit-events`

#### auth (9)

`POST /auth/login`, `POST /auth/logout`, `POST /auth/otp/request`, `POST /auth/otp/verify`, `POST /auth/passkey/challenge`, `POST /auth/passkey/verify`, `POST /auth/password-reset`, `POST /auth/password-reset/confirm`, `POST /auth/refresh`

#### backups (5)

`GET /backups`, `POST /backups`, `POST /backups/{backupId}/restore`, `POST /backups/{backupId}/restore-preview`, `POST /backups/{backupId}/verify`

#### barcodes (2)

`GET /barcodes/resolve`, `GET /barcodes/resolve?value=...`

#### brands (2)

`GET /brands`, `POST /brands`

#### broadcasts (5)

`GET /broadcasts`, `POST /broadcasts`, `POST /broadcasts/{broadcastId}/preview-audience`, `GET /broadcasts/{broadcastId}/results`, `POST /broadcasts/{broadcastId}/send`

#### business-templates (1)

`GET /business-templates`

#### businesses (5)

`GET /businesses/{businessId}`, `PATCH /businesses/{businessId}`, `POST /businesses/{businessId}/apply-template`, `GET /businesses/{businessId}/branches`, `POST /businesses/{businessId}/branches`

#### campaigns (6)

`GET /campaigns`, `POST /campaigns`, `GET /campaigns/{campaignId}`, `PATCH /campaigns/{campaignId}`, `POST /campaigns/{campaignId}/pause`, `POST /campaigns/{campaignId}/publish`

#### capabilities (1)

`GET /capabilities`

#### carts (8)

`GET /carts`, `POST /carts`, `GET /carts/{cartId}`, `PATCH /carts/{cartId}`, `POST /carts/{cartId}/items`, `DELETE /carts/{cartId}/items/{lineId}`, `PATCH /carts/{cartId}/items/{lineId}`, `POST /carts/{cartId}/quote`

#### catalogue (4)

`GET /catalogue/customers`, `GET /catalogue/products`, `GET /catalogue/scan`, `GET /catalogue/suppliers`

#### categories (2)

`GET /categories`, `POST /categories`

#### channel-orders (2)

`POST /channel-orders/{channelOrderId}/accept`, `POST /channel-orders/{channelOrderId}/reject`

#### channels (6)

`GET /channels`, `POST /channels`, `PATCH /channels/{channelId}`, `GET /channels/{channelId}/orders`, `POST /channels/{channelId}/sync`, `POST /channels/{channelId}/test`

#### commission-settlements (1)

`POST /commission-settlements`

#### commissions (2)

`GET /commissions`, `POST /commissions/{commissionId}/approve`

#### consignment (3)

`GET /consignment/issues`, `POST /consignment/issues`, `POST /consignment/{issueId}/settle`

#### conversations (19)

`GET /conversations`, `POST /conversations`, `GET /conversations/search`, `GET /conversations/{conversationId}`, `PATCH /conversations/{conversationId}`, `POST /conversations/{conversationId}/archive`, `POST /conversations/{conversationId}/assign`, `POST /conversations/{conversationId}/attachments`, `POST /conversations/{conversationId}/handoff`, `GET /conversations/{conversationId}/messages`, `POST /conversations/{conversationId}/messages`, `DELETE /conversations/{conversationId}/messages/{messageId}`, `PATCH /conversations/{conversationId}/messages/{messageId}`, `GET /conversations/{conversationId}/notes`, `POST /conversations/{conversationId}/notes`, `POST /conversations/{conversationId}/read`, `POST /conversations/{conversationId}/resolve`, `GET /conversations/{conversationId}/stream`, `POST /conversations/{conversationId}/typing`

#### crm (12)

`GET /crm/activities`, `GET /crm/deals`, `POST /crm/deals`, `GET /crm/deals/{dealId}`, `PATCH /crm/deals/{dealId}`, `POST /crm/deals/{dealId}/close`, `GET /crm/leads`, `POST /crm/leads`, `GET /crm/leads/{leadId}`, `PATCH /crm/leads/{leadId}`, `POST /crm/leads/{leadId}/convert`, `POST /crm/leads/{leadId}/stage`

#### custom-fields (2)

`GET /custom-fields`, `POST /custom-fields`

#### customer-demands (5)

`GET /customer-demands`, `POST /customer-demands`, `GET /customer-demands/{demandId}`, `PATCH /customer-demands/{demandId}`, `POST /customer-demands/{demandId}/resolve`

#### customers (12)

`GET /customers`, `POST /customers`, `GET /customers/duplicates`, `POST /customers/merge`, `GET /customers/{customerId}`, `PATCH /customers/{customerId}`, `GET /customers/{customerId}/exposure`, `GET /customers/{customerId}/open-demands`, `POST /customers/{customerId}/order-drafts`, `GET /customers/{customerId}/orders`, `GET /customers/{customerId}/reorder-suggestions`, `GET /customers/{customerId}/rewards`

#### dashboards (2)

`GET /dashboards`, `POST /dashboards/{dashboardId}/run`

#### data-quality (1)

`GET /data-quality/summary`

#### deliveries (5)

`GET /deliveries`, `GET /deliveries/{deliveryId}`, `PATCH /deliveries/{deliveryId}`, `POST /deliveries/{deliveryId}/fail`, `POST /deliveries/{deliveryId}/proof`

#### devices (12)

`GET /devices`, `POST /devices`, `POST /devices/enrollments`, `POST /devices/enrollments/{enrollmentId}/activate`, `POST /devices/{deviceId}/data-packages`, `GET /devices/{deviceId}/data-packages/{packageId}`, `POST /devices/{deviceId}/heartbeat`, `GET /devices/{deviceId}/offline-policy`, `GET /devices/{deviceId}/policy`, `POST /devices/{deviceId}/revalidate`, `POST /devices/{deviceId}/revoke`, `POST /devices/{deviceId}/suspend`

#### document-templates (2)

`GET /document-templates`, `POST /document-templates`

#### documents (3)

`GET /documents`, `POST /documents`, `GET /documents/{documentId}/download`

#### domains (6)

`GET /domains`, `POST /domains`, `GET /domains/{domainId}`, `POST /domains/{domainId}/verify`, `POST /domains/{domainId}/ssl`, `GET /domains/{domainId}/health`

#### events (1)

`GET /events/catalogue`

#### expenses (3)

`GET /expenses`, `POST /expenses`, `POST /expenses/{expenseId}/approve`

#### extension (4)

`POST /extension/capture`, `GET /extension/monitor`, `POST /extension/actions`, `POST /extension/ai`

#### files (5)

`POST /files/upload-sessions`, `POST /files/upload-sessions/{sessionId}/abort`, `DELETE /files/{fileId}`, `GET /files/{fileId}`, `POST /files/{fileId}/complete`

#### finance (5)

`GET /finance/ageing`, `POST /finance/dunning/{invoiceId}/remind`, `GET /finance/ledgers/{accountId}`, `GET /finance/statements`, `GET /finance/tax-register`

#### fiscal (7)

`GET /fiscal/health`, `GET /fiscal/submissions`, `POST /fiscal/submissions`, `GET /fiscal/submissions/{submissionId}`, `POST /fiscal/submissions/{submissionId}/amend`, `POST /fiscal/submissions/{submissionId}/cancel`, `POST /fiscal/submissions/{submissionId}/retry`

#### fx (3)

`GET /fx/rates`, `GET /fx/settings`, `PATCH /fx/settings`

#### goods-receipts (4)

`GET /goods-receipts`, `POST /goods-receipts`, `GET /goods-receipts/from-purchase-order/{poId}`, `POST /goods-receipts/{grnId}/complete`

#### health (1)

`GET /health`

#### imports (6)

`POST /imports`, `GET /imports/templates`, `GET /imports/{importId}`, `POST /imports/{importId}/commit`, `POST /imports/{importId}/rollback`, `POST /imports/{importId}/validate`

#### integrations (5)

`GET /integrations`, `POST /integrations`, `POST /integrations/{integrationId}/connect`, `POST /integrations/{integrationId}/disconnect`, `GET /integrations/{integrationId}/health`

#### inventory (17)

`POST /inventory/adjustments`, `GET /inventory/bin-locations`, `GET /inventory/counts`, `POST /inventory/counts`, `POST /inventory/counts/{countId}/approve`, `POST /inventory/counts/{countId}/submit`, `GET /inventory/expiry`, `GET /inventory/movements`, `POST /inventory/put-away`, `POST /inventory/reservations`, `DELETE /inventory/reservations/{reservationId}`, `GET /inventory/stock`, `GET /inventory/stock/{productId}`, `GET /inventory/summary`, `POST /inventory/transfers`, `POST /inventory/transfers/{transferId}/dispatch`, `POST /inventory/transfers/{transferId}/receive`

#### invoices (2)

`GET /invoices`, `GET /invoices/{invoiceId}`

#### journals (4)

`GET /journals`, `POST /journals`, `POST /journals/{journalId}/post`, `POST /journals/{journalId}/reverse`

#### knowledge (1)

`POST /knowledge/search`

#### knowledge-sources (6)

`GET /knowledge-sources`, `POST /knowledge-sources`, `GET /knowledge-sources/{sourceId}/chunks`, `POST /knowledge-sources/{sourceId}/ingest`, `POST /knowledge-sources/{sourceId}/reindex`, `GET /knowledge-sources/{sourceId}/status`

#### loyalty-ledger (1)

`GET /loyalty-ledger`

#### me (4)

`GET /me`, `GET /me/permissions`, `GET /me/sessions`, `DELETE /me/sessions/{sessionId}`

#### message-channels (2)

`GET /message-channels`, `PATCH /message-channels/{channelId}`

#### message-templates (2)

`GET /message-templates`, `POST /message-templates`

#### messages (1)

`POST /messages/{messageId}/read`

#### messaging (10)

`GET /messaging/channels`, `POST /messaging/channels`, `GET /messaging/opt-outs`, `POST /messaging/opt-outs`, `POST /messaging/provider-events`, `GET /messaging/templates`, `POST /messaging/templates`, `DELETE /messaging/templates/{templateId}`, `PATCH /messaging/templates/{templateId}`, `POST /messaging/templates/{templateId}/preview`

#### modules (6)

`GET /modules`, `POST /modules/{moduleId}/disable`, `POST /modules/{moduleId}/enable`, `GET /modules/{moduleId}/health`, `POST /modules/{moduleId}/uninstall`, `POST /modules/{moduleId}/upgrade`

#### notification-preferences (2)

`GET /notification-preferences`, `PATCH /notification-preferences`

#### notification-rules (4)

`GET /notification-rules`, `POST /notification-rules`, `POST /notification-rules/preview`, `PATCH /notification-rules/{ruleId}`

#### notifications (3)

`GET /notifications`, `POST /notifications/read-all`, `POST /notifications/{notificationId}/read`

#### oem (2)

`GET /oem`, `PATCH /oem`

#### orders (10)

`GET /orders`, `POST /orders`, `GET /orders/{orderId}`, `PATCH /orders/{orderId}`, `POST /orders/{orderId}/cancel`, `POST /orders/{orderId}/confirm`, `POST /orders/{orderId}/fulfill`, `POST /orders/{orderId}/hold`, `POST /orders/{orderId}/release`, `GET /orders/{orderId}/timeline`

#### payments (4)

`POST /payments/intents`, `GET /payments/{paymentId}`, `POST /payments/{paymentId}/confirm`, `POST /payments/{paymentId}/refunds`

#### permissions (2)

`GET /permissions`, `GET /permissions/audit-events`

#### pos (11)

`POST /pos/checkout`, `POST /pos/checkout/quote`, `GET /pos/counters`, `POST /pos/counters`, `PATCH /pos/counters/{counterId}`, `POST /pos/counters/{counterId}/release`, `POST /pos/counters/{counterId}/seat`, `GET /pos/counters/{counterId}/seats`, `POST /pos/sessions/open`, `POST /pos/sessions/{sessionId}/close`, `GET /pos/sessions/{sessionId}/summary`

#### price-authority (1)

`POST /price-authority/resolve`

#### price-levels (1)

`GET /price-levels`

#### print-profiles (5)

`GET /print-profiles`, `POST /print-profiles`, `PATCH /print-profiles/{profileId}`, `POST /print-profiles/{profileId}/set-default`, `POST /print-profiles/{profileId}/test-print`

#### products (17)

`GET /products`, `POST /products`, `POST /products/bulk-price-update`, `GET /products/duplicates`, `POST /products/import/commit`, `POST /products/import/preview`, `POST /products/merge`, `GET /products/search`, `GET /products/{productId}`, `PATCH /products/{productId}`, `GET /products/{productId}/availability`, `POST /products/{productId}/barcodes`, `POST /products/{productId}/cross-references`, `POST /products/{productId}/fitment`, `GET /products/{productId}/price`, `GET /products/{productId}/price-history`, `POST /products/{productId}/suppliers`

#### public (2)

`GET /public/storefront/catalogue`, `POST /public/storefront/orders`

#### purchase-orders (9)

`GET /purchase-orders`, `POST /purchase-orders`, `POST /purchase-orders/drafts/from-demands`, `POST /purchase-orders/drafts/replenishment`, `GET /purchase-orders/{poId}`, `PATCH /purchase-orders/{poId}`, `POST /purchase-orders/{poId}/approve`, `POST /purchase-orders/{poId}/cancel`, `POST /purchase-orders/{poId}/send`

#### purchasing (1)

`GET /purchasing/suggestions`

#### pwa (4)

`GET /pwa/status`, `GET /pwa/sync`, `GET /pwa/capabilities`, `GET /pwa/offline`

#### quotations (10)

`GET /quotations`, `POST /quotations`, `GET /quotations/{quotationId}`, `PATCH /quotations/{quotationId}`, `POST /quotations/{quotationId}/accept`, `POST /quotations/{quotationId}/convert-to-order`, `POST /quotations/{quotationId}/reject`, `POST /quotations/{quotationId}/revise`, `GET /quotations/{quotationId}/revisions`, `POST /quotations/{quotationId}/send`

#### reconciliation (5)

`GET /reconciliation/sessions`, `POST /reconciliation/sessions`, `POST /reconciliation/sessions/{sessionId}/finalise`, `POST /reconciliation/sessions/{sessionId}/import-statement`, `POST /reconciliation/sessions/{sessionId}/match`

#### referral-agents (3)

`GET /referral-agents`, `POST /referral-agents`, `GET /referral-agents/{agentId}/ledger`

#### referrals (2)

`POST /referrals/attribute`, `POST /referrals/resolve`

#### report-schedules (2)

`GET /report-schedules`, `POST /report-schedules`

#### reports (7)

`GET /reports/catalog`, `GET /reports/exports`, `POST /reports/exports`, `GET /reports/exports/{exportId}`, `GET /reports/fields`, `GET /reports/{reportId}`, `POST /reports/{reportId}/run`

#### returns (3)

`POST /returns`, `POST /returns/{returnId}/approve`, `POST /returns/{returnId}/complete`

#### returns-rma (5)

`GET /returns/rma`, `POST /returns/rma`, `GET /returns/{returnId}/inspection`, `POST /returns/{returnId}/inspection`, `POST /returns/{returnId}/disposition`

#### rewards (1)

`POST /rewards/redemptions`

#### roles (5)

`GET /roles`, `POST /roles`, `GET /roles/{roleId}`, `PATCH /roles/{roleId}`, `GET /roles/{roleId}/access-preview`

#### routes (4)

`GET /routes`, `POST /routes`, `GET /routes/{routeId}`, `PATCH /routes/{routeId}`

#### sales (2)

`POST /sales/invoices`, `GET /sales/invoices/{invoiceId}`

#### sales-visits (3)

`GET /sales-visits`, `POST /sales-visits`, `POST /sales-visits/{visitId}/check-out`

#### saved-views (3)

`GET /saved-views`, `POST /saved-views`, `POST /saved-views/{viewId}/run`

#### settings (3)

`GET /settings/offline-selling-policy`, `PUT /settings/offline-selling-policy`, `GET /settings/offline-selling-policy/history`

#### sla-monitor (1)

`GET /sla-monitor`

#### sla-policies (5)

`GET /sla-policies`, `POST /sla-policies`, `GET /sla-policies/{policyId}`, `PATCH /sla-policies/{policyId}`, `POST /sla-policies/{policyId}/escalate`

#### stream (1)

`GET /stream`

#### supplier-invoices (6)

`GET /supplier-invoices`, `POST /supplier-invoices`, `GET /supplier-invoices/{supplierInvoiceId}`, `PATCH /supplier-invoices/{supplierInvoiceId}`, `POST /supplier-invoices/{supplierInvoiceId}/match`, `POST /supplier-invoices/{supplierInvoiceId}/post`

#### suppliers (4)

`GET /suppliers`, `POST /suppliers`, `GET /suppliers/{supplierId}/performance`, `GET /suppliers/{supplierId}/price-history`

#### support-cases (2)

`GET /support-cases`, `POST /support-cases`

#### sync (7)

`GET /sync/bootstrap`, `GET /sync/changes`, `GET /sync/conflicts`, `POST /sync/conflicts/{conflictId}/resolve`, `POST /sync/operations`, `GET /sync/operations/{operationId}`, `POST /sync/reconcile`

#### system (3)

`POST /system/failed-jobs/{failedJobId}/retry`, `GET /system/health/deep`, `GET /system/queues`

#### system-logs (1)

`GET /system-logs`

#### tasks (7)

`GET /tasks`, `POST /tasks`, `GET /tasks/{taskId}`, `PATCH /tasks/{taskId}`, `POST /tasks/{taskId}/complete`, `POST /tasks/{taskId}/reassign`, `POST /tasks/{taskId}/snooze`

#### tax (1)

`GET /tax/periods/{period}/summary`

#### tax-codes (2)

`GET /tax-codes`, `POST /tax-codes`

#### themes (9)

`GET /themes`, `POST /themes`, `GET /themes/active`, `DELETE /themes/{themeId}`, `GET /themes/{themeId}`, `PATCH /themes/{themeId}`, `POST /themes/{themeId}/activate`, `POST /themes/{themeId}/preview`, `POST /themes/{themeId}/rollback`

#### units (1)

`GET /units`

#### users (6)

`GET /users`, `POST /users`, `GET /users/{userId}`, `PATCH /users/{userId}`, `POST /users/{userId}/deactivate`, `POST /users/{userId}/reset-credentials`

#### vehicles (2)

`GET /vehicles`, `POST /vehicles`

#### vendor (3)

`GET /vendor/orders`, `GET /vendor/orders/{poId}`, `POST /vendor/orders/{poId}/respond`

#### vendor-ads (3)

`GET /vendor-ads`, `POST /vendor-ads`, `PATCH /vendor-ads/{adId}`

#### vendor-ai (3)

`POST /vendor-ai/assist`, `POST /vendor-ai/insights`, `GET /vendor-ai/usage`

#### vendor-analytics (2)

`GET /vendor-analytics`, `GET /vendor-analytics/{vendorId}`

#### vendor-api-keys (4)

`GET /vendor-api-keys`, `POST /vendor-api-keys`, `POST /vendor-api-keys/{keyId}/revoke`, `POST /vendor-api-keys/{keyId}/rotate`

#### vendor-app (2)

`GET /vendor-app`, `PATCH /vendor-app`

#### vendor-commissions (4)

`GET /vendor-commissions`, `POST /vendor-commissions`, `GET /vendor-commissions/{ruleId}`, `PATCH /vendor-commissions/{ruleId}`

#### vendor-comms (4)

`GET /vendor-comms`, `POST /vendor-comms`, `GET /vendor-comms/{conversationId}`, `POST /vendor-comms/{conversationId}/messages`

#### vendor-compliance (4)

`GET /vendor-compliance`, `POST /vendor-compliance`, `GET /vendor-compliance/{vendorId}`, `POST /vendor-compliance/{vendorId}/verify`

#### vendor-customer-access (2)

`GET /vendor-customer-access`, `PATCH /vendor-customer-access`

#### vendor-disputes (3)

`GET /vendor-disputes`, `POST /vendor-disputes`, `POST /vendor-disputes/{disputeId}/resolve`

#### vendor-documents (3)

`GET /vendor-documents`, `POST /vendor-documents`, `GET /vendor-documents/{documentId}/download`

#### vendor-fulfilment (3)

`POST /vendor-fulfilment/route`, `GET /vendor-fulfilment/{orderId}`, `PATCH /vendor-fulfilment/{orderId}`

#### vendor-inventory (3)

`GET /vendor-inventory`, `GET /vendor-inventory/{vendorId}`, `GET /vendor-inventory/{vendorId}/ownership`

#### vendor-listings (4)

`GET /vendor-listings`, `POST /vendor-listings`, `GET /vendor-listings/{listingId}`, `PATCH /vendor-listings/{listingId}`

#### vendor-notifications (3)

`GET /vendor-notifications`, `POST /vendor-notifications`, `POST /vendor-notifications/{notificationId}/read`

#### vendor-onboarding (1)

`POST /vendor-onboarding`

#### vendor-orders (3)

`GET /vendor-orders`, `POST /vendor-orders/route`, `GET /vendor-orders/{orderId}`

#### vendor-payouts (4)

`GET /vendor-payouts`, `POST /vendor-payouts`, `GET /vendor-payouts/{payoutId}`, `POST /vendor-payouts/{payoutId}/release`

#### vendor-performance (2)

`GET /vendor-performance`, `GET /vendor-performance/{vendorId}`

#### vendor-permissions (3)

`GET /vendor-permissions`, `PATCH /vendor-permissions`, `GET /vendor-permissions/{vendorId}`

#### vendor-policies (4)

`GET /vendor-policies`, `POST /vendor-policies`, `GET /vendor-policies/{policyId}`, `PATCH /vendor-policies/{policyId}`

#### vendor-portal (3)

`GET /vendor-portal`, `PATCH /vendor-portal`, `GET /vendor-portal/sections`

#### vendor-pricing (3)

`GET /vendor-pricing`, `PATCH /vendor-pricing`, `GET /vendor-pricing/{vendorId}`

#### vendor-product-governance (2)

`GET /vendor-product-governance`, `PATCH /vendor-product-governance`

#### vendor-products (5)

`GET /vendor-products`, `POST /vendor-products`, `GET /vendor-products/{productId}`, `PATCH /vendor-products/{productId}`, `POST /vendor-products/{productId}/approve`

#### vendor-reviews (2)

`GET /vendor-reviews`, `GET /vendor-reviews/{vendorId}`

#### vendor-settlements (5)

`GET /vendor-settlements`, `POST /vendor-settlements`, `GET /vendor-settlements/{settlementId}`, `POST /vendor-settlements/{settlementId}/approve`, `POST /vendor-settlements/{settlementId}/pay`

#### vendor-tower (2)

`GET /vendor-tower`, `GET /vendor-tower/metrics`

#### vendor-warehouse (1)

`GET /vendor-warehouse/{vendorId}`

#### warehouses (2)

`GET /warehouses`, `POST /warehouses`

#### webhook-deliveries (2)

`POST /webhook-deliveries/{deliveryId}/replay`, `POST /webhook-deliveries/{deliveryId}/retry`

#### webhook-events (1)

`GET /webhook-events`

#### webhooks (8)

`GET /webhooks`, `POST /webhooks`, `GET /webhooks/{webhookId}`, `PATCH /webhooks/{webhookId}`, `GET /webhooks/{webhookId}/deliveries`, `POST /webhooks/{webhookId}/pause`, `POST /webhooks/{webhookId}/rotate-secret`, `POST /webhooks/{webhookId}/test`

#### whitelabel (4)

`GET /whitelabel`, `PATCH /whitelabel`, `POST /whitelabel/branding`, `POST /whitelabel/email-domain`

#### workflows (10)

`GET /workflows`, `POST /workflows`, `GET /workflows/{workflowId}`, `PATCH /workflows/{workflowId}`, `GET /workflows/{workflowId}/rules`, `POST /workflows/{workflowId}/rules`, `POST /workflows/{workflowId}/execute`, `POST /workflows/{workflowId}/escalate`, `POST /workflows/{workflowId}/delegate`, `GET /workflows/monitor`


### Appendix B - The complete event catalogue

**64 event types** in **13** families. The catalogue is a contract: a subscriber may depend on it, so a type is never renamed within an API version, and adding a field never forces a new version.

#### agent (3)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| agent.run.completed | A run finishes and produces its result | run_id`, `agent_id`, `state`, `tokens`, `cost_pkr | no |
| agent.approval.requested | An agent proposes a write that needs a person | approval_id`, `run_id`, `action_kind`, `expires_at | no |
| agent.approval.decided | A person confirms or rejects a proposal | approval_id`, `decision`, `decided_by | no |

#### catalog (4)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| catalog.product.created | A product is created | product_id`, `sku`, `name`, `category_id | yes |
| catalog.product.updated | A product's descriptive fields change | product_id`, `changed_fields | yes |
| catalog.price.changed | A price row changes for a level or a customer class | product_id`, `price_level_id`, `old_value`, `new_value`, `effective_at | yes |
| catalog.barcode.added | A barcode is bound to a product or a pack | product_id`, `barcode`, `pack_size | yes |

#### crm (4)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| crm.customer.created | A customer record is created | customer_id`, `name`, `customer_class | yes |
| crm.customer.updated | Contact, credit or class changes | customer_id`, `changed_fields | yes |
| crm.lead.converted | A lead becomes a customer or a demand | lead_id`, `customer_id`, `source | yes |
| crm.deal.won | A deal closes | deal_id`, `value`, `owner_user_id | yes |

#### fiscal (4)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| fiscal.submitted | An invoice enters the fiscal submission queue | invoice_id`, `provider`, `attempt | yes |
| fiscal.cleared | The authority clears the invoice, returning a reference | invoice_id`, `reference`, `qr_payload_hash | yes |
| fiscal.rejected | The authority rejects it, with a code | invoice_id`, `error_code`, `error_message | yes |
| fiscal.amended | An amendment is accepted | invoice_id`, `amendment_id`, `reference | yes |

#### inventory (7)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| inventory.stock.moved | Any movement posts: sale, return, adjustment, transfer | product_id`, `location_id`, `delta`, `unit`, `reason_code`, `movement_id | yes |
| inventory.stock.adjusted | An adjustment is approved and posted | adjustment_id`, `product_id`, `delta`, `approved_by`, `cost_effect | yes |
| inventory.level.changed | A level crosses a reorder point or a zero boundary | product_id`, `location_id`, `level`, `threshold_kind | yes |
| inventory.count.posted | A stock count is posted with its variance | count_id`, `variance_value`, `lines_counted | yes |
| inventory.transfer.dispatched | Stock leaves one location for another | transfer_id`, `from_location`, `to_location`, `lines | yes |
| inventory.transfer.received | Stock arrives at its destination | transfer_id`, `received_lines`, `short_lines | yes |
| inventory.reservation.expired | A reservation expires and releases its quantity | reservation_id`, `order_id`, `quantity | yes |

#### messaging (4)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| messaging.message.received | An inbound message arrives on any channel | conversation_id`, `message_id`, `channel_type | yes |
| messaging.message.delivered | The provider confirms delivery | message_id`, `conversation_id`, `delivered_at | no |
| messaging.message.failed | A send fails after the ladder | message_id`, `failure_code`, `attempts | no |
| messaging.opt_out.recorded | A customer refuses to be messaged | address_hash`, `channel_type`, `source | yes |

#### money (7)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| money.payment.received | A payment is applied to a document | payment_id`, `document_type`, `document_id`, `amount`, `method | yes |
| money.payment.refunded | Money goes back to a customer | payment_id`, `amount`, `reason_code | yes |
| money.cheque.cleared | A cheque is marked cleared by the bank | cheque_id`, `cleared_on | yes |
| money.cheque.bounced | A cheque bounces, reversing its allocation | cheque_id`, `reason_code`, `reversal_id | yes |
| money.credit.limit_reached | A customer crosses the credit limit or the overdue rule | customer_id`, `outstanding`, `limit`, `rule_key | yes |
| money.expense.posted | An expense posts to a category and a branch | expense_id`, `category_id`, `amount | yes |
| money.journal.posted | A manual journal posts | journal_id`, `lines`, `narration | yes |

#### platform (6)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| platform.sync.conflict.created | A pushed operation conflicts with the server | conflict_id`, `entity_type`, `device_id | yes |
| platform.device.revoked | A device is revoked and must stop trading | device_id`, `reason_code`, `revoked_by | yes |
| platform.backup.completed | A backup finished and was checksummed | backup_id`, `size_bytes`, `location_kind | no |
| platform.import.completed | A bulk import finished with its error count | import_id`, `rows`, `errors | no |
| platform.report.export.ready | A queued export is downloadable | export_id`, `rows`, `expires_at | no |
| platform.job.dead_lettered | A queued job exhausted its attempts | queue`, `job_class`, `failed_job_id | no |

#### purchasing (5)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| purchasing.po.issued | A purchase order is issued to a supplier | po_number`, `supplier_id`, `total`, `expected_at | yes |
| purchasing.po.approved | A purchase order passes its approval threshold | po_number`, `approved_by`, `threshold_kind | yes |
| purchasing.receipt.posted | Goods are received, with or without a supplier invoice | grn_number`, `po_id`, `lines_received`, `landed_cost_effect | yes |
| purchasing.supplier_invoice.captured | A supplier invoice is captured against a receipt | supplier_invoice_id`, `supplier_id`, `total`, `due_date | yes |
| purchasing.supplier_invoice.matched | A three-way match completes or fails | supplier_invoice_id`, `match_state`, `variance_value | yes |

#### sales (10)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| sales.invoice.posted | An invoice commits inside its transaction | invoice_number`, `total`, `currency`, `customer_id`, `payment_state`, `fiscal_required | yes |
| sales.invoice.voided | An invoice is voided with a reason and an approver | invoice_number`, `reason_code`, `approved_by | yes |
| sales.return.posted | A customer return is accepted | return_number`, `invoice_id`, `total`, `restock | yes |
| sales.quotation.sent | A quotation is issued to a customer | quotation_number`, `customer_id`, `expires_at`, `total | yes |
| sales.quotation.accepted | A customer accepts, creating a demand or an order | quotation_number`, `order_id | yes |
| sales.order.confirmed | An order is confirmed and reserves stock | order_number`, `reserved_total`, `expected_at | yes |
| sales.order.held | An order is held with a label | order_number`, `label`, `held_by | yes |
| sales.order.released | A held order is released | order_number | yes |
| sales.order.fulfilled | An order is fully or partly delivered | order_number`, `fulfilled_lines`, `delivery_id | yes |
| sales.order.cancelled | An order is cancelled and its reservations released | order_number`, `reason_code | yes |

#### vendor (7)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| vendor.created | A vendor is created | `vendor_id`, `vendor_type`, `plan_id` | yes |
| vendor.approved | A vendor is approved | `vendor_id`, `approved_by` | yes |
| vendor.suspended | A vendor is suspended | `vendor_id`, `reason_code`, `suspended_by` | yes |
| vendor.listing.published | A vendor listing is published | `listing_id`, `vendor_id`, `product_id` | yes |
| vendor.listing.suspended | A vendor listing is suspended | `listing_id`, `reason_code` | yes |
| vendor.settlement.created | A vendor settlement is created | `settlement_id`, `vendor_id`, `total` | yes |
| vendor.settlement.paid | A vendor settlement is paid | `settlement_id`, `paid_at` | yes |

#### fulfilment (2)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| fulfilment.assigned | A fulfilment is assigned | `order_id`, `fulfilment_model`, `assignee` | yes |
| fulfilment.completed | A fulfilment is completed | `order_id`, `completed_at` | yes |

#### commission (1)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| commission.accrued | A commission is accrued | `line_id`, `vendor_id`, `amount`, `rule_id` | yes |


### Appendix C - The complete table inventory

**179 tables, 1,971 columns**, grouped by domain. Column-level detail, types, nullability, foreign keys and naming conventions appear with each table.

#### Tenancy and identity (12 tables)

| Table | Columns |
| --- | --- |
| businesses | 13 |
| branches | 11 |
| users | 16 |
| roles | 7 |
| permissions | 4 |
| role_permissions | 2 |
| user_roles | 3 |
| user_branch_access | 2 |
| sessions | 10 |
| device_enrollments | 10 |
| devices | 18 |
| api_clients | 10 |

#### Catalogue and pricing (12 tables)

| Table | Columns |
| --- | --- |
| categories | 7 |
| brands | 4 |
| units | 6 |
| tax_codes | 11 |
| products | 29 |
| product_barcodes | 6 |
| product_fitments | 8 |
| product_suppliers | 7 |
| price_levels | 5 |
| prices | 10 |
| price_history | 8 |
| product_costs | 7 |

#### Customers and suppliers (3 tables)

| Table | Columns |
| --- | --- |
| customers | 21 |
| customer_vehicles | 8 |
| suppliers | 18 |

#### Inventory and warehouse (12 tables)

| Table | Columns |
| --- | --- |
| locations | 7 |
| stock_levels | 8 |
| stock_movements | 12 |
| stock_adjustments | 11 |
| stock_adjustment_lines | 5 |
| stock_transfers | 10 |
| stock_transfer_lines | 4 |
| stock_counts | 8 |
| stock_count_lines | 7 |
| lots | 5 |
| serials | 7 |
| reservations | 10 |

#### Purchasing (6 tables)

| Table | Columns |
| --- | --- |
| purchase_orders | 22 |
| purchase_order_lines | 12 |
| goods_receipts | 10 |
| goods_receipt_lines | 9 |
| supplier_invoices | 19 |
| supplier_invoice_lines | 12 |

#### Sales, returns, orders (16 tables)

| Table | Columns |
| --- | --- |
| carts | 12 |
| cart_lines | 12 |
| sales_invoices | 31 |
| sales_invoice_lines | 15 |
| quotations | 15 |
| quotation_lines | 8 |
| orders | 20 |
| order_lines | 10 |
| order_timeline | 6 |
| returns | 15 |
| return_lines | 9 |
| deliveries | 16 |
| delivery_routes | 8 |
| customer_demands | 13 |
| sales_visits | 10 |
| consignments | 7 |

#### Payments, cash, finance (15 tables)

| Table | Columns |
| --- | --- |
| payment_intents | 13 |
| payments | 15 |
| cheques | 13 |
| cash_sessions | 13 |
| expenses | 15 |
| expense_categories | 5 |
| accounts | 8 |
| journals | 14 |
| journal_lines | 6 |
| ledger_entries | 10 |
| reconciliation_sessions | 12 |
| bank_statement_lines | 7 |
| tax_periods | 7 |
| fiscal_submissions | 15 |
| message_channels | 10 |

#### Documents, messaging, support (12 tables)

| Table | Columns |
| --- | --- |
| files | 14 |
| upload_sessions | 13 |
| documents | 12 |
| document_templates | 10 |
| print_jobs | 11 |
| notifications | 10 |
| notification_rules | 13 |
| message_templates | 9 |
| messages | 21 |
| conversations | 17 |
| conversation_messages | 17 |
| support_cases | 12 |

#### CRM, tasks, growth (6 tables)

| Table | Columns |
| --- | --- |
| leads | 18 |
| deals | 15 |
| activities | 9 |
| tasks | 17 |
| campaigns | 9 |
| loyalty_ledger | 9 |

#### Reporting, data, operations (17 tables)

| Table | Columns |
| --- | --- |
| saved_views | 12 |
| dashboards | 8 |
| report_schedules | 12 |
| report_exports | 13 |
| imports | 16 |
| import_errors | 6 |
| merges | 11 |
| settings | 10 |
| offline_selling_policy | 12 |
| audit_log | 10 |
| outbox | 10 |
| idempotency_keys | 8 |
| sync_operations | 14 |
| sync_conflicts | 11 |
| sync_cursors | 6 |
| device_data_packages | 10 |
| backups | 11 |

#### Point of sale hardware (3 tables)

| Table | Columns |
| --- | --- |
| pos_counters | 15 |
| pos_counter_seats | 9 |
| print_profiles | 15 |

#### Themes (2 tables)

| Table | Columns |
| --- | --- |
| themes | 23 |
| theme_revisions | 8 |

#### Channels, integrations, AI (31 tables)

| Table | Columns |
| --- | --- |
| channels | 18 |
| channel_sync_runs | 8 |
| channel_orders | 10 |
| integrations | 10 |
| webhooks | 21 |
| webhook_deliveries | 16 |
| ai_providers | 14 |
| ai_usage | 11 |
| ai_actions | 10 |
| knowledge_sources | 14 |
| modules | 8 |
| custom_fields | 9 |
| custom_field_values | 7 |
| conversation_participants | 12 |
| message_attachments | 11 |
| message_receipts | 11 |
| conversation_labels | 6 |
| conversation_label_links | 6 |
| conversation_notes | 7 |
| conversation_handoffs | 9 |
| broadcasts | 16 |
| broadcast_recipients | 10 |
| messaging_opt_outs | 9 |
| messaging_provider_events | 10 |
| agents | 15 |
| agent_tools | 11 |
| agent_runs | 19 |
| agent_tool_calls | 13 |
| agent_approvals | 15 |
| agent_memory | 11 |
| knowledge_chunks | 11 |

#### Domain & tenant routing (4 tables)

| Table | Columns |
| --- | --- |
| domains | 11 |
| domain_dns_records | 7 |
| domain_ssl_certificates | 9 |
| domain_health_checks | 6 |

#### SLA (2 tables)

| Table | Columns |
| --- | --- |
| sla_policies | 12 |
| sla_timers | 8 |

#### Workflow engine (2 tables)

| Table | Columns |
| --- | --- |
| workflow_definitions | 14 |
| workflow_instances | 11 |

#### Vendor Commerce Ecosystem (12 tables)

| Table | Columns |
| --- | --- |
| vendors | 18 |
| vendor_plans | 9 |
| vendor_commission_rules | 12 |
| vendor_products | 14 |
| vendor_listings | 11 |
| vendor_settlements | 13 |
| vendor_settlement_lines | 8 |
| vendor_performance_metrics | 10 |
| vendor_compliance_documents | 9 |
| fulfilment_models | 7 |
| fulfilment_rules | 10 |
| inventory_ownership_records | 11 |

#### FX (1 table)

| Table | Columns |
| --- | --- |
| fx_rates | 6 |

#### White label (1 table)

| Table | Columns |
| --- | --- |
| whitelabel_settings | 14 |

#### Browser extension (1 table)

| Table | Columns |
| --- | --- |
| extension_sessions | 8 |

#### PWA ecosystem (1 table)

| Table | Columns |
| --- | --- |
| pwa_installations | 10 |

#### Abandoned cart (1 table)

| Table | Columns |
| --- | --- |
| abandoned_carts | 12 |

#### Returns RMA (2 tables)

| Table | Columns |
| --- | --- |
| return_inspections | 11 |
| return_dispositions | 9 |

#### Unsectioned (5 tables)

| Table | Columns |
| --- | --- |
| sync_change_feed | 8 |
| sync_tombstones | 6 |
| sync_shared_keys | 6 |
| product_alt_codes | 10 |
| setup_runs | 8 |

**Finding B-01.** The five tables above are unsectioned by the generator: `sync_change_feed`, `sync_tombstones` and `sync_shared_keys` belong to sync and continuity, `product_alt_codes` to catalogue and `setup_runs` to platform setup. The fix is one domain mapping in the dictionary generator, scheduled rather than applied here, because this phase does not modify existing repository artefacts.
