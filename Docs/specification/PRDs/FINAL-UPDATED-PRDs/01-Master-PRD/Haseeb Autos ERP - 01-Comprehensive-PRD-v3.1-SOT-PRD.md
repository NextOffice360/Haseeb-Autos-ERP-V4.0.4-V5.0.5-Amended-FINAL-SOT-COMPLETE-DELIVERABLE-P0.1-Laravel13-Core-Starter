# Haseeb Autos ERP — Comprehensive Product Requirements Document

> Version 3.2.1-SOT · Final Source of Truth
>
> `v3.2.1` adds the Platform Adaptability, Adaptive Experience, Configuration Studio and AI Control Centre amendments (`Part 0 §0.3.2–§0.3.3`, `Part 6 §6.6–§6.8`, `Part 7 §7.18.5–§7.18.6`, `§7.39–§7.40`, `Part 14 §14.4`). It preserves 100% of the `v3.2` content.

---

## Document control

| Field | Value |
| --- | --- |
| Document | Comprehensive PRD |
| Version | 3.2.1-SOT, final source of truth |
| Status | complete and closed: no open decisions, no unresolved recommendations, nothing marked provisional |
| Date of this revision | 27 November 2026 (v3.2.1 amendments) |
| Prepared for | Haseeb Autos ERP, and for the owner who commissions it |
| Audience | the owner, a product manager, a designer, an AI design or build agent, and any developer who needs the business truth |
| Scope of this document | the whole product: business context, scope, every functional requirement, every workflow, the experience standards, the architecture summary, the integrations, the audit, the decisions, the language system, the vendor commerce ecosystem and the registers |
| Stack authority | the **complete platform stack**, all layers. This document is the only place they appear together; the backend stack is specified in full in Document 02 §0.7 and the frontend stack in Document 03 §0.7 |
| Registers carried | 184 requirements, 379 features in 45 families, 195 screens + 29 configuration, experience, AI-control and routing screens, 104 decisions, D-01 to D-104, 40 language requirements L-01 to L-40 |
| Companion documents | the other three files named in the table below; each is self-contained, and where they touch they agree |
| Change rule | a change is made here first, then reflected in the other three, and the gates in the delivery document fail if they diverge |

## The four documents in this set

| Filename | Document | Answers | Stack it specifies | Read it if you are |
| --- | --- | --- | --- | --- |
| `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` | Comprehensive PRD | what the product is, for whom, with which features, workflows, rules and decisions | the complete platform, every layer | the owner, a product person, a designer, a new developer |
| `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` | Backend Technical PRD | how the server is built: architecture, data, contract, logic, security, sync, failover, operations | the backend stack, in full | a backend or API engineer, an architect |
| `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` | Frontend Technical PRD | how the client is built: stack, layout, shell, screens, states, devices, language, budgets | the frontend stack, in full | a frontend engineer or a UI designer |
| `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | Implementation, Integration and Acceptance | how it is delivered, integrated, tested, accepted and handed over | no stack decisions; it consumes them as delivery constraints | a project lead, a tester, the owner signing off a phase |

## The complete platform stack, in one table

This is the whole platform on one page: every layer, from the browser to the backup, in the order a request travels. It is
the only place all layers appear together, and it is written for the owner and for anyone who needs to see how the parts
fit before choosing a person to build one of them. Two groups of rows are also stated on their own, in full, where the
people who build them work:

- the **backend stack** is specified in Document 02, §0.7;
- the **frontend stack** is specified in Document 03, §0.7.

Those two tables are strict subsets of this one. Where a row appears in more than one document it says the same thing, and
the delivery gates in Document 04 fail if they diverge. Nothing here is a preference: every row is a ratified decision, and
the last column says where that decision is specified in full.

Each row belongs to exactly one half of the platform, and the tables below are split along that line so a reader
never has to guess. **Frontend** rows run in the browser. **Backend** rows run on the server. **Shared** rows are the
seam where the two meet, and they are the only things both halves depend on.

| Layer | Component | Version | What it does in this product | Why this, and what was rejected | Detail in |
| --- | --- | --- | --- | --- | --- |
| **Client** | React | 19 | the interface of all twelve surfaces, from the counter to the public storefront and browser extension | the deepest ecosystem for data-dense workspaces: tables, panels, forms, docks. Rejected: Vue 3, Svelte 5, Angular, Solid | Frontend 0.7 |
| Client | TypeScript, strict mode | 5.9 | types from the database to the last component | a contract change becomes a compile error instead of a production bug. Rejected: plain JavaScript | Frontend 0.7 |
| Client | Vite | 8 | development server and ten separate production builds | static output a shared host serves from a subdirectory, with no server runtime. Rejected: server-side rendering frameworks | Frontend 0.7 |
| Client | TanStack Router | 1.x | typed routes, search parameters, deep links that survive a permission change | typed params and layout composition. Rejected: untyped routing, hand-rolled navigation | Frontend 0.7 |
| Client | TanStack Query | 5 | one cache for all server data: fetching, invalidation, optimistic writes | one cache means no second, divergent copy of the truth. Rejected: a global store holding server data | Frontend 0.7 |
| Client | TanStack Table | v9 | sorting, filtering, grouping, pinning and virtualised rows on every list screen | headless, so the design stays ours. Rejected: commercial grids (licence, weight, design lock-in) | Frontend 0.7 |
| Client | Tailwind with runtime tokens | 4.3 | styling driven by named tokens rather than literal values | a theme switch needs no rebuild. Rejected: runtime CSS-in-JS, hand-written global CSS | Frontend 0.7 |
| Client | Zod schema-driven forms | 4 | one validation rule set, generated from the contract | the client cannot disagree with the server about what is valid | Frontend 0.7 |
| Client | i18next, typed keys, plus the platform Intl API | 25 | every visible string, date, number and currency | a missing translation key fails the build. Rejected: hand-rolled string maps, per-screen dictionaries | Frontend 0.7 and Part 21 |
| Client | Dexie over IndexedDB | 4 | the device store: catalogue cache, drafts, outbox | browser-native, transactional, sized within a 50 MB budget. Rejected: localStorage, in-browser SQL | Frontend 0.7 and Part 8 |
| Client | vite-plugin-pwa | 2.0 | installation, precaching and the update lifecycle | we control the update prompt, which the counter needs. Rejected: an uncontrolled auto-update | Frontend 0.7 |
| Client | Capacitor and Tauri | 8.6 / 2.12 | store apps for Android and iOS, desktop apps for Windows and macOS, later | the same build and the same contract, no second codebase | Frontend 0.7 |
| Client | Own SVG icon sprite | - | every icon any screen needs | no dependency, no licence question, per-icon direction flags. Decided as D-82 | Frontend 0.7 |
| Client | Own declarative SVG chart layer | - | dashboards and reports, always with a table fallback | accessible, keyboard reachable, no charting dependency. Decided as D-83 | Frontend 0.7 |
| **Client data** | Service worker plus outbox | - | offline shell, offline languages, and writes that replay exactly once | the counter keeps selling when the internet dies | Frontend Part 8 |
| Client data | Change feed with cursors | - | live updates without polling the world | a client holds a position, not a subscription, so a dropped stream resumes | Backend Part 8 |
| **Server** | PHP | 8.4 | the server runtime | the widest business-software talent pool and the lowest hosting cost. Rejected: 8.2 and below, an unreleased 8.5 | Backend 0.7 |
| Server | Laravel | 13.x | routing, container, authorisation, ORM, migrations, queues, scheduler, events, validation | mature queues and migrations, a first-party AI client, one deployable. Rejected: Symfony assembled by hand, a Node server | Backend 0.7 |
| Server | Modular monolith | 15 modules | one deployable with hard internal module boundaries | a sale, its stock movement, vendor settlement and ledger entry commit together. Rejected: microservices | Backend 0.7 and 0.8 |
| Server | Composer with a lock file | 2.x | server dependencies | reproducible installs, no drift between environments | Backend 0.10 |
| **Server data** | MariaDB | 10.11.19 | the source of truth for every business record | what the owner's hosting runs, and the engine the framework tests in its own CI. Rejected: requiring MySQL 8.4 on day one | Backend 0.7 |
| Server data | MySQL and PostgreSQL, continuous integration only | 8.4 / 16 | proving the product is portable | portability is tested, never promised. Rejected: engine-specific SQL | Backend 0.7 |
| Server data | Eloquent behind repositories, versioned reversible migrations | - | data access that can change engine without a rewrite | one documented escape hatch instead of SQL scattered through the code | Backend 0.8 |
| Server data | MySQL FULLTEXT, Meilisearch on a private server | - | product, customer and document search, including Urdu normalisation | two drivers from day one, so the upgrade is a switch | Backend 0.7 |
| Server data | Storage adapter: local, S3-compatible, or one cloud provider | - | documents, images, exports, backups | no cloud dependency by default. Rejected: a drive folder as the storage layer | Backend 0.7 and Part 11 |
| **Async** | Database queue drained by the host cron | - | webhooks, messages, imports, AI drafts, reports | no daemon exists on shared hosting | Backend 0.7 |
| Async | Redis with Horizon, on a private server | - | the same queue, faster, once the owner outgrows shared hosting | one interface, two drivers | Backend 0.7 |
| Async | Database cache, Redis on a private server | - | settings, permissions, language bundles, report fragments | a cache miss is never a correctness bug | Backend 0.7 |
| Async | Framework scheduler over cron | - | nightly tasks, reconciliation, digests, retention | cron is the only scheduling primitive the host guarantees | Backend 0.7 |
| **Contract** | REST with OpenAPI | 3.1.0, generated from the routes | the one contract every client, device and integration uses | generated, so it cannot drift from the code. Rejected: a hand-maintained document | Backend 0.7 and 0.13 |
| Contract | Response envelope, cursor pagination, idempotency keys, ETag | - | identical shapes and safe retries everywhere | 598 operations behave the same way, so one client pattern covers all of them | Backend 0.13 |
| Contract | Outbound webhooks, HMAC-SHA256 signed | 64 catalogue events | telling the owner's own systems what happened | signed, retried with backoff, dead-lettered, replayable | Backend 0.12.7 |
| Contract | Server-sent events where permitted, conditional polling otherwise | - | live updates to a screen or a device | measured on the real host, and the fallback is declared primary | Backend 0.12.8 |
| Contract | Provider registry and adapters | - | maps, messaging, marketplaces, payments, tax filing, AI | no vendor lock-in: a provider is a row, not a code change | Backend Part 10 |
| **Identity** | Session cookies, personal access tokens, TOTP second factor | - | who a person or a device is | secure defaults in a browser, a token path for hardware | Backend Part 5 |
| Identity | Policies and gates over a permission registry, with branch and warehouse scope | - | who may do what, and where | permissions are data, so the owner changes them without code | Backend Part 5 |
| **Design system** | Named theme folders with token values in the database | 3 shipped: the current theme, and two further named themes | the look of every screen, switchable by the owner | a theme is a folder of values, never a forked screen | Frontend 0.14.11 |
| Design system | In-house component library over accessible primitives, WCAG 2.2 AA | - | buttons, dialogs, tables, pickers, toasts, docks | behaviour and accessibility are ours; no component vendor | Frontend Parts 3 to 6 |
| **Language** | Locales en, ur and ur-Latn, with four admin-selected display modes | - | English, Urdu, Roman Urdu, and the combination the business chooses | no hardcoded bilingual text anywhere in the client | Frontend Parts 20 to 24 and Backend Part 16 |
| Language | Translation tables, releases, coverage and glossary | 9 tables | the owner manages words without touching the source | the server is the authority for published values | Backend Part 16 |
| **Quality** | Framework test runner, contract conformance suite, three-engine matrix | - | proving the server, including portability | the conformance suite is the definition of a finished backend | Backend Part 14 |
| Quality | Vitest, Playwright, Testing Library, axe-core | 4 / 1.62 / current / 4 | unit, journey, offline, visual and accessibility tests | every gate runs in continuous integration, not on a laptop | Frontend Part 13 |
| Quality | ESLint and Prettier with custom rules, strict types | 9 / 3 | consistency, and a rule against literal text and hardcoded colour | the no-literal rule is a lint failure, not a review opinion | Frontend 0.12 |
| Quality | pnpm workspaces | 10 | one lock file across ten apps and the shared packages | one dependency graph, no version drift between apps | Frontend 0.8 |
| **Delivery** | Shared hosting first, a private server second, no rewrite between | - | where the product runs today, and where it runs later | the owner starts cheap and moves up without a migration project | Backend Part 15 and Delivery 8 |
| Delivery | Signed build artefact per environment, checksummed, with a rollback | - | a release that can be undone in one action | one artefact built once and promoted unchanged | Delivery 8.3 |
| Delivery | Nightly database dump, file snapshot, offsite copy, restore drills | - | durability, proven rather than assumed | a backup is unproven until it has been restored | Delivery 8 and Backend Part 9 |
| Delivery | In-application metrics, structured logs, external health probes | - | seeing trouble before the owner does | the shared host cannot run a heavier monitoring stack | Backend Part 12 |
| Delivery | Independent fallback runtime with writer authority, replay and reconciliation | - | a second way to run the whole product when the primary cannot | a bad day for the host is not a lost day for the business | Backend Part 9 |

**How the parts talk to each other.** A screen calls the generated contract client, which speaks the one versioned API. The
API validates, authorises, delegates to a module, and commits to MariaDB inside a transaction. A committed change writes an
event; the event reaches the owner's systems as a signed webhook and reaches other screens through the change feed. Anything
slow leaves through the queue. Anything external goes through an adapter chosen in the admin panel. Anything the owner
changes — a theme, a language, a rule set, a provider — is data, not code. That sentence is the whole architecture.

**Who builds which layer.** The table above says what the platform is made of. This one says who is competent to build and
maintain each part, which is what an owner needs when hiring and what an agency needs when being scoped. Read down your
own row and stop; nobody needs the whole set.

| Layer group | Built and maintained by | What that person needs from the four documents |
| --- | --- | --- |
| Design: flows, screens, states, tokens, bilingual layout | a UI/UX designer or a design agency, with no access to code | Document 03, "For designers, design agencies and frontend developers", Parts 3 to 9 and 17 to 24, and the screen register |
| Client: screens, components, themes, language files | a frontend developer, working from the designer's screen set | Document 03 in full; Document 01 Parts 6, 7, 9 and 18 |
| Server: modules, contract, data, jobs, events | a backend or fullstack developer | Document 02 in full; Document 01 Parts 7, 10, 11 and 14 |
| Database: schema, migration, backup, portability | the same backend developer, or a database reviewer | Document 02 Parts 2, 12 and 15 |
| Deployment: host, release, fallback, monitoring | an operations engineer, or the backend developer who deploys | Document 04 Parts 8 and 9; Document 02 Part 15 |
| Configuration: providers, tax, prices, roles, languages | the owner and the business's own staff, in the admin panel | Document 01 Parts 7.22 to 7.33; no code access, no developer |

A designer never needs the database. A backend developer never needs the theme tokens. The owner needs neither, and can
still see the whole platform on this page — that is the reason the platform view exists at all.

## How this document is organised

| Part | Title | What it gives you |
| --- | --- | --- |
| 0 | How to use this specification | what the document is, the four files, the rules, terminology, identifiers, the baselines, the stack, the platform map |
| 1 | Executive summary | what the product is in ten minutes, and what it is not |
| 2 | Business context and requirements | the market, the buyer, the measurable success criteria |
| 3 | Conflicts resolved and proposals superseded | every disagreement found, and how it was settled |
| 4 | Product scope | capabilities, bundles, presets, industries, tenancy, phases of scope |
| 5 | Research basis and technology decisions | what was researched from live sources, and what it decided |
| 6 | Experience standards | the interface, literacy, language, accessibility and speed standards |
| 7 | Functional requirements by module | every requirement, with acceptance, permissions and decisions |
| 8 | Workflows and record lifecycles | the journeys and the life of each document, state by state |
| 9 | Screen inventory | every screen, its route, its roles and its priority |
| 10 | Non-functional requirements | performance, reliability, security, portability, capacity |
| 11 | Architecture summary | the shape of the platform, the sale in one picture, the extension tiers, writer authority |
| 12 | Integrations catalogue | every external system, what it does and how it is configured |
| 13 | Requirements audit: findings and resolutions | the completeness audit, finding by finding |
| 14 | Decisions | every decision, the chosen option, the rejected ones and the reversibility |
| 15 | Verification tasks, assumptions and what is not yet proven | what is honestly unverified, and how it will be proven |
| 16 | What this specification defines, and what a build must deliver | the handover without ambiguity |
| 17 | Vendor Commerce Ecosystem (VCE) | business models, portal builder, permissions, three-way inventory ownership, fulfilment, pricing, settlements, compliance and policy engine |
| 18 | Language: plain words, and English, Urdu and Roman Urdu | the language system, the four display modes, the per-screen register |
| 19 | Registers | the indexes of requirements, features, screens and decisions |
| A | The complete requirement register | 184 requirements, each with priority and acceptance |
| B | The complete feature inventory | 379 features in 45 families, with their screens and API |
| C | Every screen, with its route, roles and priority | 195 screens |
| D | The complete decision register | 104 decisions, D-01 to D-104, with alternatives |

## Contents

- [Document control](#document-control)
- [The four documents in this set](#the-four-documents-in-this-set)
- [The complete platform stack, in one table](#the-complete-platform-stack-in-one-table)
- [How this document is organised](#how-this-document-is-organised)
- [Part 0 — How to use this specification](#part-0--how-to-use-this-specification)
  - [0.1 What this document is](#01-what-this-document-is)
  - [0.2 The four documents, by filename](#02-the-four-documents-by-filename)
  - [0.3 The rules this specification follows](#03-the-rules-this-specification-follows)
    - [0.3.1 The Configuration-Over-Hardcoding Principle](#031-the-configuration-over-hardcoding-principle)
  - [0.3.2 The Platform Mutation Principle — two layers, one product](#032-the-platform-mutation-principle--two-layers-one-product)
  - [0.3.3 The Adaptive Experience Principle — role-aware by default, owner-configurable](#033-the-adaptive-experience-principle--role-aware-by-default-owner-configurable)
  - [0.4 Terminology](#04-terminology)
  - [0.5 Identifier scheme](#05-identifier-scheme)
  - [0.6 The baselines the four documents share](#06-the-baselines-the-four-documents-share)
  - [0.7 What your platform is built with, in plain words](#07-what-your-platform-is-built-with-in-plain-words)
  - [0.8 How the platform is laid out](#08-how-the-platform-is-laid-out)
  - [0.9 Example — reading a requirement](#09-example--reading-a-requirement)
  - [0.10 How the product baseline reached this version](#010-how-the-product-baseline-reached-this-version)
- [Part 1 — Executive summary](#part-1--executive-summary)
  - [1.1 The product in one paragraph](#11-the-product-in-one-paragraph)
  - [1.2 The twelve surfaces](#12-the-twelve-surfaces)
    - [1.2.1 The public experience and the authenticated experience are two different things](#121-the-public-experience-and-the-authenticated-experience-are-two-different-things)
  - [1.3 What the business gets, measurably](#13-what-the-business-gets-measurably)
  - [1.4 What makes this specification different from a wish list](#14-what-makes-this-specification-different-from-a-wish-list)
  - [1.5 What this specification does not contain](#15-what-this-specification-does-not-contain)
- [Part 2 — Business context and requirements](#part-2--business-context-and-requirements)
  - [2.1 The business as it actually is](#21-the-business-as-it-actually-is)
  - [2.2 Stakeholders and role families](#22-stakeholders-and-role-families)
    - [2.2.1 Commerce Actor Definitions](#221-commerce-actor-definitions)
  - [2.3 Success criteria](#23-success-criteria)
  - [2.4 Commercial model](#24-commercial-model)
  - [2.5 Constraints](#25-constraints)
  - [2.6 Example — the business problem in one transaction](#26-example--the-business-problem-in-one-transaction)
- [Part 3 — Conflicts resolved and proposals superseded](#part-3--conflicts-resolved-and-proposals-superseded)
  - [3.1 Proposals rejected outright](#31-proposals-rejected-outright)
  - [3.2 Where a requirement was restated in several places](#32-where-a-requirement-was-restated-in-several-places)
- [Part 4 — Product scope](#part-4--product-scope)
  - [4.1 Surfaces and the app family](#41-surfaces-and-the-app-family)
  - [4.2 The capability model](#42-the-capability-model)
  - [4.3 Vertical support](#43-vertical-support)
  - [4.4 Jurisdictions and compliance posture](#44-jurisdictions-and-compliance-posture)
  - [4.5 Explicit non-goals](#45-explicit-non-goals)
- [Part 5 — Research basis and technology decisions](#part-5--research-basis-and-technology-decisions)
  - [5.1 How the research was done](#51-how-the-research-was-done)
  - [5.2 The final stack, by side](#52-the-final-stack-by-side)
  - [5.3 Production host reality](#53-production-host-reality)
- [Part 6 — Experience standards](#part-6--experience-standards)
  - [6.1 Core experience rules](#61-core-experience-rules)
  - [6.2 Visual and interaction standard](#62-visual-and-interaction-standard)
  - [6.3 Accessibility, literacy and language](#63-accessibility-literacy-and-language)
  - [6.4 Offline UX standard](#64-offline-ux-standard)
  - [6.5 Workspace model](#65-workspace-model)
  - [6.6 The configuration test (a release gate)](#66-the-configuration-test-a-release-gate)
  - [6.7 The Business Configuration Studio](#67-the-business-configuration-studio)
  - [6.8 One shell, two workspace modes](#68-one-shell-two-workspace-modes)
    - [6.8.1 What a mode is, operationally (ADR-010)](#681-what-a-mode-is-operationally-adr-010)
  - [6.9 Themes, Skins and Affordance Profiles are three different things](#69-themes-skins-and-affordance-profiles-are-three-different-things-adr-009-44-45-adr-010-4)
- [Part 7 — Functional requirements by module](#part-7--functional-requirements-by-module)
  - [7.1 Shell, navigation, search and command palette](#71-shell-navigation-search-and-command-palette)
  - [7.2 Dashboards and analytics](#72-dashboards-and-analytics)
  - [7.3 POS and counter](#73-pos-and-counter)
  - [7.4 Sales, invoices, returns and quotations](#74-sales-invoices-returns-and-quotations)
  - [7.5 Catalogue, products, barcodes and fitment](#75-catalogue-products-barcodes-and-fitment)
  - [7.6 Inventory, warehouses and stock control](#76-inventory-warehouses-and-stock-control)
  - [7.7 Purchasing, suppliers and goods receiving](#77-purchasing-suppliers-and-goods-receiving)
  - [7.8 Customers, CRM, quotations and tasks](#78-customers-crm-quotations-and-tasks)
  - [7.9 Customer demand — the complete operational workflow](#79-customer-demand--the-complete-operational-workflow)
  - [7.10 Field sales, routes, visits and collections](#710-field-sales-routes-visits-and-collections)
  - [7.11 Delivery and drivers](#711-delivery-and-drivers)
  - [7.12 Payments, expenses, cash sessions and wallets](#712-payments-expenses-cash-sessions-and-wallets)
  - [7.13 Accounting and financial control](#713-accounting-and-financial-control)
  - [7.14 Reports and the report builder](#714-reports-and-the-report-builder)
  - [7.15 Printing, labels, barcodes and the document designer](#715-printing-labels-barcodes-and-the-document-designer)
  - [7.16 Documents, attachments and document intelligence](#716-documents-attachments-and-document-intelligence)
  - [7.17 Messaging, notifications and customer support](#717-messaging-notifications-and-customer-support)
  - [7.17a Contextual collaboration](#717a-contextual-collaboration-the-same-capabilities-on-the-record)
  - [7.18 The AI assistant, agents and their governance](#718-the-ai-assistant-agents-and-their-governance)
    - [7.18.5 The nine domain agents and where each lives in the work](#7185-the-nine-domain-agents-and-where-each-lives-in-the-work)
    - [7.18.6 The AI Control Centre](#7186-the-ai-control-centre)
  - [7.19 Growth: campaigns, loyalty, referrals and commissions](#719-growth-campaigns-loyalty-referrals-and-commissions)
  - [7.20 Customer commerce: storefront, customer app, scan-to-order and reorder](#720-customer-commerce-storefront-customer-app-scan-to-order-and-reorder)
  - [7.21 Marketplace and sales channels](#721-marketplace-and-sales-channels)
  - [7.22 The configurable pricing engine](#722-the-configurable-pricing-engine)
  - [7.23 Live location, tracking and maps](#723-live-location-tracking-and-maps)
  - [7.24 External integrations and quota governance](#724-external-integrations-and-quota-governance)
  - [7.25 Settings, users, permissions and customisation](#725-settings-users-permissions-and-customisation)
  - [7.26 Configuration architecture and jurisdiction administration](#726-configuration-architecture-and-jurisdiction-administration)
  - [7.27 Plugins, modules, themes and extensions](#727-plugins-modules-themes-and-extensions)
  - [7.28 Audit, logs, monitoring and security administration](#728-audit-logs-monitoring-and-security-administration)
  - [7.29 Backup, restore, data management and demo data](#729-backup-restore-data-management-and-demo-data)
  - [7.30 Continuity: primary, fallback and local offline](#730-continuity-primary-fallback-and-local-offline)
  - [7.31 Language, localisation and voice](#731-language-localisation-and-voice)
  - [7.32 Devices: PWA, mobile, desktop and native wrappers](#732-devices-pwa-mobile-desktop-and-native-wrappers)
  - [7.33 Tax: Pakistan FBR and configurable multi-jurisdiction](#733-tax-pakistan-fbr-and-configurable-multi-jurisdiction)
  - [7.34 Cross-cutting engines: rules, policies and workflows](#734-cross-cutting-engines-rules-policies-and-workflows)
  - [7.35 Domain & tenant routing](#735-domain--tenant-routing)
  - [7.36 SLA engine](#736-sla-engine)
  - [7.37 White-label & OEM](#737-white-label--oem)
  - [7.38 Currency & FX widget](#738-currency--fx-widget)
  - [7.39 The role-aware adaptive experience](#739-the-role-aware-adaptive-experience)
  - [7.40 Canonical terminology and contextual labels](#740-canonical-terminology-and-contextual-labels)
- [Part 8 — Workflows and record lifecycles](#part-8--workflows-and-record-lifecycles)
  - [8.1 Master lifecycle table](#81-master-lifecycle-table)
  - [8.2 End-to-end journeys](#82-end-to-end-journeys)
  - [8.3 Cross-module consistency rules](#83-cross-module-consistency-rules)
- [Part 9 — Screen inventory](#part-9--screen-inventory)
  - [9.1 The inventory and how it is maintained](#91-the-inventory-and-how-it-is-maintained)
  - [9.2 Screen families](#92-screen-families)
  - [9.3 Screen rules that apply everywhere](#93-screen-rules-that-apply-everywhere)
- [Part 10 — Non-functional requirements](#part-10--non-functional-requirements)
  - [10.1 Performance](#101-performance)
  - [10.2 Availability, offline and recovery](#102-availability-offline-and-recovery)
  - [10.3 Capacity](#103-capacity)
  - [10.4 Security and privacy](#104-security-and-privacy)
  - [10.5 Accessibility, language and retention](#105-accessibility-language-and-retention)
  - [10.6 The gates that enforce these](#106-the-gates-that-enforce-these)
  - [10.7 Product-level acceptance gates](#107-product-level-acceptance-gates)
- [Part 11 — Architecture summary](#part-11--architecture-summary)
  - [11.1 The shape, as the supplied diagram draws it](#111-the-shape-as-the-supplied-diagram-draws-it)
  - [11.2 Layers](#112-layers)
  - [11.3 Writer authority](#113-writer-authority)
  - [11.4 Tenancy and entitlements](#114-tenancy-and-entitlements)
  - [11.5 Data model in one page](#115-data-model-in-one-page)
  - [11.6 Portability and exit](#116-portability-and-exit)
  - [11.6a The sale in one picture, for a business reader](#116a-the-sale-in-one-picture-for-a-business-reader)
  - [11.6b Apps, extensions, plugins and themes: what you can change, and what needs a programmer](#116b-apps-extensions-plugins-and-themes-what-you-can-change-and-what-needs-a-programmer)
  - [11.7 Deployment profiles](#117-deployment-profiles)
- [Part 12 — Integrations catalogue](#part-12--integrations-catalogue)
- [Part 13 — Requirements audit: findings and resolutions](#part-13--requirements-audit-findings-and-resolutions)
  - [13.1 The five-class vocabulary](#131-the-five-class-vocabulary)
  - [13.2 The complete finding register](#132-the-complete-finding-register)
  - [13.3 Requirements retained as commitments](#133-requirements-retained-as-commitments)
  - [13.4 Research-informed clarifications](#134-research-informed-clarifications)
  - [13.5 The ten items that must never be guessed](#135-the-ten-items-that-must-never-be-guessed)
  - [13.6 Recommended enterprise capabilities, and how they are labelled](#136-recommended-enterprise-capabilities-and-how-they-are-labelled)
  - [13.7 The audit conclusion](#137-the-audit-conclusion)
- [Part 14 — Decisions](#part-14--decisions)
  - [14.1 The register](#141-the-register)
  - [14.2 The twelve decisions that most shape the product](#142-the-twelve-decisions-that-most-shape-the-product)
  - [14.3 Rejected alternatives](#143-rejected-alternatives)
  - [14.4 Decisions D-93 to D-104 — platform adaptability, experience and governance](#144-decisions-d-93-to-d-104--platform-adaptability-experience-and-governance)
- [Part 15 — Verification tasks, assumptions and what is not yet proven](#part-15--verification-tasks-assumptions-and-what-is-not-yet-proven)
  - [15.1 Verification tasks](#151-verification-tasks)
  - [15.2 Assumptions](#152-assumptions)
  - [15.3 What "unverified" means in this specification](#153-what-unverified-means-in-this-specification)
  - [15.4 Preset backlog, recorded rather than dropped](#154-preset-backlog-recorded-rather-than-dropped)
- [Part 16 — What this specification defines, and what a build must deliver](#part-16--what-this-specification-defines-and-what-a-build-must-deliver)
  - [16.1 The four documents as one deliverable](#161-the-four-documents-as-one-deliverable)
  - [16.2 What a build must produce](#162-what-a-build-must-produce)
  - [16.3 Definition of done for the documentation phase](#163-definition-of-done-for-the-documentation-phase)
  - [16.4 What this phase does not deliver](#164-what-this-phase-does-not-deliver)
- [Part 17 — Vendor Commerce Ecosystem (VCE)](#part-17--vendor-commerce-ecosystem-vce)
  - [17.1 Purpose](#171-purpose)
  - [17.2 Core principle: configuration over restriction](#172-core-principle-configuration-over-restriction)
  - [17.3 Vendor business models](#173-vendor-business-models)
  - [17.4 Vendor portal builder](#174-vendor-portal-builder)
  - [17.5 Vendor permissions matrix](#175-vendor-permissions-matrix)
  - [17.6 Vendor inventory ownership framework](#176-vendor-inventory-ownership-framework)
  - [17.7 Fulfilment engine](#177-fulfilment-engine)
  - [17.8 Vendor warehouse visibility](#178-vendor-warehouse-visibility)
  - [17.9 Vendor product governance](#179-vendor-product-governance)
  - [17.10 Vendor pricing control](#1710-vendor-pricing-control)
  - [17.11 Vendor customer access control](#1711-vendor-customer-access-control)
  - [17.12 Vendor communications hub](#1712-vendor-communications-hub)
  - [17.13 Vendor settlement engine](#1713-vendor-settlement-engine)
  - [17.14 Vendor performance center](#1714-vendor-performance-center)
  - [17.15 Vendor AI copilot](#1715-vendor-ai-copilot)
  - [17.16 Vendor app builder](#1716-vendor-app-builder)
  - [17.17 Vendor compliance center](#1717-vendor-compliance-center)
  - [17.18 Vendor marketplace control tower](#1718-vendor-marketplace-control-tower)
  - [17.19 Vendor policy engine](#1719-vendor-policy-engine)
  - [17.20 Final PRD statement for VCE](#1720-final-prd-statement-for-vce)
- [Part 18 — Language: plain words, and English, Urdu and Roman Urdu](#part-18--language-plain-words-and-english-urdu-and-roman-urdu)
  - [18.1 Who the product is written for](#181-who-the-product-is-written-for)
  - [18.2 The plain-language standard](#182-the-plain-language-standard)
  - [18.3 What is never simplified away](#183-what-is-never-simplified-away)
  - [18.4 The languages the product supports](#184-the-languages-the-product-supports)
  - [18.5 The four display modes](#185-the-four-display-modes)
  - [18.6 No text in the code: how a string is stored](#186-no-text-in-the-code-how-a-string-is-stored)
  - [18.7 Coverage, fallback and missing text](#187-coverage-fallback-and-missing-text)
  - [18.8 Formatting: dates, numbers, money and digits](#188-formatting-dates-numbers-money-and-digits)
  - [18.9 Mixed direction, and why codes are sacred](#189-mixed-direction-and-why-codes-are-sacred)
  - [18.10 Documents, print and the customer's language](#1810-documents-print-and-the-customers-language)
  - [18.11 Messages, notifications and the assistant](#1811-messages-notifications-and-the-assistant)
  - [18.12 Search and input in three languages](#1812-search-and-input-in-three-languages)
  - [18.13 The owner's control of words](#1813-the-owners-control-of-words)
  - [18.14 Adding a language later, and how AI helps](#1814-adding-a-language-later-and-how-ai-helps)
  - [18.15 What the language system must never do](#1815-what-the-language-system-must-never-do)
  - [18.16 The language requirements, in full](#1816-the-language-requirements-in-full)
  - [18.17 Worked examples](#1817-worked-examples)
  - [18.18 How the language is resolved, end to end](#1818-how-the-language-is-resolved-end-to-end)
  - [18.19 What must be true before this part is called finished](#1819-what-must-be-true-before-this-part-is-called-finished)
- [Part 19 — Registers](#part-19--registers)
  - [Appendix A - The complete requirement register](#appendix-a---the-complete-requirement-register)
  - [Appendix B - The complete feature inventory](#appendix-b---the-complete-feature-inventory)
  - [Appendix C - Every screen, with its route, roles and priority](#appendix-c---every-screen-with-its-route-roles-and-priority)
  - [Appendix D - The complete decision register](#appendix-d---the-complete-decision-register)

---

## Part 0 — How to use this specification

### 0.1 What this document is

This is the complete product specification for Haseeb Autos ERP. It stands alone: everything needed to understand, plan,
build, test and run the product is inside it. Nothing in it requires another document to make sense, and no statement in
it is provisional.

### 0.2 The four documents, by filename

| Filename | Document | Answers |
| --- | --- | --- |
| `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` | Comprehensive PRD | what the product is, for whom, with which features, workflows, rules and decisions |
| `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` | Backend Technical PRD | how the server is built: data, contract, logic, security, sync, failover, operations |
| `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` | Frontend Technical PRD | how the client is built: surfaces, shell, screens, components, states, budgets |
| `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | Implementation, Integration and Acceptance | how it is delivered, integrated, tested, accepted and handed over |

Each is one of four independent-but-agreeing documents: read one and you have what it covers; read two and they agree.
Each can be read alone. Where they touch, they agree, and the agreement is deliberate: the product document decides
behaviour, the technical documents decide mechanics, and the delivery document decides how each requirement is proven.

### 0.3 The rules this specification follows

1. **Self-contained.** No requirement is satisfied by pointing at another file. If something matters, it is stated here.
2. **Complete.** Every requirement, feature, workflow and rule of the product is present, including the small ones:
   the ten particulars of a pharmacy register, the reason codes on a void, the behaviour of a stale map marker.
3. **Decided.** Where two plausible approaches existed, one is chosen and the reason is given. There are no unresolved
   recommendations and no "to be confirmed" technology choices.
4. **Honest.** Anything not yet measurable is labelled unverified at the point of use. Nothing is described as built.
5. **Configurable.** Nothing is hardcoded that an owner may reasonably want to change: not a province, a tax rate, a
   provider, a marketplace, a currency, a workflow step or a tracking interval.
6. **One product.** One ERP with role-focused app experiences, not several applications. New industries arrive as
   configuration, not as forks.

### 0.3.1 The Configuration-Over-Hardcoding Principle

This is a first-class architectural principle, not a preference. It governs every module, every screen and every rule in the product.

**The rule.** The platform MUST NOT hardcode any of the following:

- Pricing models
- Commission models
- SaaS plans and entitlements
- Approval workflows
- AI permissions and autonomy levels
- Branding, themes and white-label packaging
- Currency lists and FX sources
- Notification channels and providers
- Marketplace connectors
- Return policies and SLA definitions
- Device security policies
- Sync conflict resolution policies
- Vendor fulfilment models
- Inventory ownership rules
- Domain routing and DNS behaviour

**What "configurable" means here.** Every item above must be:

- **Configurable** through the admin panel, without code changes.
- **Rule-based**, driven by a named rule engine with a testable evaluation order.
- **Tenant-specific**, scoped to the tenant that owns the configuration.
- **Environment-specific**, capable of different values per deployment profile.
- **Permission-aware**, gated by the permission registry.
- **Extensible**, so a new rule or a new model can be added by configuration.
- **Auditable**, with every change recorded with actor, time, before and after.

**Enforcement.** Four automated gates prove this principle:

1. **Hardcode linter** — fails the build if any province, country, currency, rate, provider name, marketplace name, commission formula, SLA duration or domain appears in application code.
2. **Undefined-setting test** — writing a setting that has no definition is an error.
3. **Precedence test** — a value set at each of the eight levels resolves in the documented order.
4. **Fourth-industry test** — a new industry, a new commerce model or a new commission formula is added in configuration only.

**What this does not mean.** The principle does not apply to the technologies themselves (PHP, Laravel, MariaDB, React, the contract). Those are decided once and defended. It applies only to business behaviour.

### 0.3.2 The Platform Mutation Principle — two layers, one product

`§0.3.1` states *what* must be configurable. This section states *who owns what*, because a configuration layer without a protected core is not a platform, it is an unbounded scripting environment.

**Layer 1 — Core Platform (developer-controlled, non-configurable).** The engine: database schema and migrations, the accounting posting map and double-entry integrity, authentication and session handling, permission *enforcement* (not the roles themselves), tenant isolation, transaction idempotency, the stock and financial ledgers, the audit trail, the API contract, cryptographic and fiscal signing. Tenants cannot alter these. Eight invariants are permanently non-configurable (`§7.26`).

**Layer 2 — Business Configuration (owner-controlled).** Everything that describes *how this business trades*: layouts, navigation, dashboards, roles and access, forms and fields, tables and columns, terminology, workflows, approval chains, credit and stock policies, notification and escalation rules, document templates, branding, language packs, AI activation and autonomy, module availability. All of it is a business setting, resolved through the eight-level precedence ladder (`§7.26`), versioned, previewable and reversible.

**The boundary rule.** A setting may never weaken Layer 1. There is no configuration that disables audit, permits an unbalanced journal, allows a negative stock figure to be posted silently, bypasses tenant scoping, or reveals a field the permission layer denies. Any proposed setting that would do so is rejected at the definition stage, not at runtime.

**The test for every feature.** Ask *"can the owner change this behaviour from the admin panel, without a developer and without a deploy?"* If no, the feature must record which of three reasons applies: **(a)** accounting or fiscal integrity, **(b)** security or tenant isolation, **(c)** a technical constraint with a named owner and a dated review. "It was easier to hardcode" is not an acceptable reason and fails release (`§6.6`, `§10.7`).

### 0.3.3 The Adaptive Experience Principle — role-aware by default, owner-configurable

The product must not have a single fixed interface that every user is forced to learn, and it must not fragment into separate applications per role. It resolves through an **experience profile**.

**What an experience profile is.** One named, tenant-owned package of: the surfaces and modules visible, the default landing route, the dashboard widget set and arrangement, default table columns and saved views, the affordance profile (guided, hybrid or power), the terminology set, density and typography, permitted shortcuts, and the AI agents present with their autonomy levels. A profile is assigned to a role and may be overridden per user (`§7.25`).

**The five inputs that shape a session, in priority order.** (1) The tenant and its business configuration. (2) The user's role and permission set. (3) The user's branch and warehouse scope. (4) The user's own saved preferences. (5) The current working context — what the user is doing right now, which record is open and which task is in progress. The interface adapts to all five; it never adapts in a way that hides something the user is entitled to see, and it never adapts silently in a way the user cannot explain (a small, honest "why am I seeing this" affordance accompanies any context-driven change).

**What is fixed regardless of profile.** The five-second rule, data honesty, the consequence rule, the nothing-lost rule, permissions, audit, and language parity. Adaptation changes *composition and emphasis*, never *integrity*.

**One shell, three affordance profiles.** There is exactly one workspace architecture and one Theme/Skin system (`§6.9`). Over that workspace sits an independent **affordance profile** — `Guided` (explicit guidance, beginner disclosure, relaxed interaction density), `Hybrid` (explicit guidance, beginner disclosure, tight density) or `Power` (terse guidance, expert disclosure, tight density). A profile changes how the same workspace is *operated*; it never changes layout, feature availability, permissions or appearance. Which profiles a role may use is a configuration setting, and `Guided` is the tenant default (`ADR-010`).

**The default set of seven experience profiles.** Owner/executive, branch manager, salesperson, cashier, warehouse staff, purchasing officer, and accountant. Driver, field-sales, supplier and customer profiles follow the same model (PRD 03 Part 15). The seven are a starting preset, not a hard list — a tenant may create more.

### 0.4 Terminology

| Term | Meaning |
| --- | --- |
| Surface | One installable or reachable client experience: Main ERP, POS, Field Sales, Warehouse, Customer app, Storefront, Supplier portal, Driver, Messaging, Browser extension |
| Capability | The smallest switchable unit of product function, enabled per tenant |
| Bundle | A named group of capabilities enabled or sold together |
| Preset | A versioned configuration package that shapes capabilities into an industry product (Auto Parts, Department Store, Pharmacy) |
| Tenant | One business on the platform with its own data, settings, users and billing |
| Branch / Warehouse | Operating sub-units inside a tenant; the scope for data and permissions |
| Obligation | A legal requirement resolved from a jurisdiction rule set, classified M / MFC / C / O / P |
| Writer authority | Which store may currently accept writes: Primary, Google fallback, or device-local |
| Outbox | The durable device queue of operations awaiting replay to the server |
| Trace | The recorded explanation of how a price, a tax or a rule outcome was produced |
| Register | A numbered inventory of requirements, features, screens or decisions, in Part 19 of this document |

### 0.5 Identifier scheme

Every requirement in this specification carries an identifier so it can be referenced in a design, a test or a bug:

| Prefix | Meaning | Register |
| --- | --- | --- |
| `FR-<FAMILY>-nn` | a functional feature | Appendix B |
| `PRD-<AREA>-nn` | a numbered product requirement | Appendix A |
| `SUC-nn` | a measurable business success criterion | Appendix A |
| `NFR-<CLASS>-nn` | a non-functional target | Appendix A and Part 10 |
| `D-nn` | a decision, with its alternatives | Appendix D |
| `XC-nn` | a resolved conflict between a requirement and a proposal | Part 3 |
| `RA-nn` | a requirements-audit finding | Part 13 |
| `V-nn` | a fact still to be verified | Part 15 |
| `SCR-<NAME>` | a screen | Appendix C |
| `J-nn` | an end-to-end journey | Part 8.2 |
| `P<n>` | an implementation phase | Document 04, Part 2 |

An identifier is a contract: `FR-POS-03` means the same thing in this document, in a test plan and in a pull request.

### 0.6 The baselines the four documents share

These nine numbers are the same in all four documents, and a build fails if they ever diverge.

| Baseline | v3.1 count | v3.2 count | Delta | Where it lives in full |
| --- | --- | --- | --- | --- |
| Registered requirements | 154 | 184 | +30 | Appendix A of this document |
| Features | 300 in 33 families | 379 in 45 families | +62, +9 families (DOM, SLA, WFE, VCE, FX, WL, EXT, PWA, ACR) | Appendix B of the product document |
| Screens | 143 | 195 | +52 | Appendix C of the product document, with required content in Appendix A of the frontend document |
| API operations | 468 across 379 paths | 598 across 476 paths | +130 across +97 paths | Appendix A of the backend document |
| Catalogue events | 54 | 64 in 13 families | +10, +3 families (vendor, fulfilment, commission) | Appendix B of the backend document |
| Database tables | 152, holding 1,691 columns | 179, holding 1,971 columns | +27 tables, +280 columns | Appendix C of the backend document |
| Decisions | 83, D-01 to D-83 | 104, D-01 to D-104 | +21 | Appendix D of the product document |
| Surfaces | 9 | 10 | +1 (Browser Extension) | Part 1.2 of the product document |
| Language requirements | 40, L-01 to L-40 | 40 | no change | Part 18.16 |

### 0.7 What your platform is built with, in plain words

You do not choose frameworks, and you do not need to. But you should know what you are buying, because it decides what
your platform can do, what it costs to run, who can maintain it, and what you can change yourself without a programmer.
This section is the stack, written for the owner.

| Part of your platform | What it is | Why it matters to you |
| --- | --- | --- |
| The engine room | a **PHP 8.4** server on the **Laravel 13** framework | it is the most widely available business-software stack in Pakistan: a replacement developer can be found, and your hosting bill stays small |
| The client | a **React** application in the browser, installable on phones and desktops | one product, twelve surfaces: counter, main office, mobile, field sales, order taking, warehouse, signed-in customer, public storefront, supplier, driver, messaging, browser extension — not twelve separate apps to pay for |
| The database | **MariaDB**, the database your hosting already runs | your records live in the same kind of database every accountant and every backup tool understands; you are not locked to a proprietary service |
| The hosting ladder | shared hosting now, a private server later, no rewrite in between | you start cheap; when you outgrow it you move up without a migration project |
| The phone apps | the same application installed to the home screen; native store apps later from the same code | you do not pay twice for a web version and a phone version |
| The offline engine | a queue on the device that survives a dead battery | the counter keeps selling when the internet dies |
| The language system | **English, Urdu and Roman Urdu**, with four display modes you choose from the admin panel | your staff read their own language without you editing a single screen |
| The themes | named theme packages you switch in the admin panel | you change the look without a redesign project, and without breaking screens |
| The external connections | marketplaces, maps, messaging, payments, tax filing and AI — each one **configured in the admin panel, never coded in** | you choose your providers and your budget; nothing is hardwired to one vendor |
| The fallback | a second, independent way to run the whole system if the main server is down | a bad day for your host is not a lost day for your business |

**What this means in money and people.** The stack is deliberately ordinary and deliberately free of licence fees: the
framework, the database, the client library and the design system are all open source, so your recurring cost is hosting,
your domain, your message credits and whatever external services you switch on. A local developer who knows PHP and
JavaScript can maintain it; you are not dependent on one agency that knows one exotic platform.

**What you can change yourself, from the admin panel.** Languages and display modes. Themes. Business rules, tax rates,
jurisdictions, number sequences, approval limits. Which providers are used for maps, messages, marketplaces, payments and
AI. Which capabilities each business and each role has. Users, branches, warehouses. Price lists, promotions and rounding.
None of this needs a developer, and none of it needs the frontend source code — that is the rule the whole product is
built on.

**What you cannot change, and why that is a feature.** The technologies themselves. If a framework, a database engine or
a client library could be swapped by a setting, every screen would have to defend against every combination, and the
product would be slower, buggier and impossible to support. The choices are made once, recorded with their alternatives in
Part 14, and defended.

### 0.8 How the platform is laid out

You will never open the source code, but the layout explains what you own, what you can add, and where a new industry or
a new look goes. Read it as a map of the building.

```
Your platform
|-- The twelve surfaces                  one screen set each (eleven built, one specified)
|   |-- Main ERP and administration      the owner's and back office's home
|   |-- POS                              the counter
|   |-- Mobile ERP                       the same desktop work, in a pocket
|   |-- Field sales                      the rep on a bike
|   |-- Order taker                      a second field role, different day
|   |-- Warehouse                        receiving, picking, counting
|   |-- Customer app (signed in)         the buyer's phone, their own data
|   |-- Storefront (public)              the public shop, no account needed
|   |-- Supplier portal                  the supplier's view
|   |-- Driver                           delivery runs
|   |-- Messaging                        conversations, one inbox
|   `-- Browser extension                product capture, price monitoring, quick actions, AI
|-- The business modules (15)            one per area of your business
|   |-- Catalogue and pricing            items, variants, price lists, promotions
|   |-- Sales and the counter            quotes, orders, invoices, returns
|   |-- Inventory                        stock, movements, counts, batches
|   |-- Purchasing                       suppliers, purchase orders, landed cost
|   |-- Customers                        accounts, credit, loyalty, history
|   |-- Demand and supply requests       what the market asks for
|   |-- Field operations                 routes, visits, coverage
|   |-- Delivery and fulfilment          runs, proof, tracking
|   |-- Finance                          ledgers, payments, tax, reconciliation
|   |-- Messaging                        templates, campaigns, threads
|   |-- AI assistance                    extraction, drafting, questions
|   |-- Vendor commerce ecosystem        multi-vendor portal, fulfilment, settlements, policies
|   |-- Platform                         tenants, users, roles, settings, audit
|   |-- Language                         locales, keys, releases, coverage
|   `-- Reporting                        dashboards, statements, exports
|-- Your content, which you own
|   |-- Business settings                tax, numbering, rounding, policies
|   |-- Capabilities and presets         what is switched on, per industry
|   |-- Users, roles and permissions     who may do what, where
|   |-- Languages and translation sets   words, in three languages
|   |-- Themes                           one named folder per look
|   `-- Provider credentials             maps, messaging, marketplaces, payments, AI
`-- The delivery machinery
    |-- Backups, exports and audit trail every change, who made it, when
    |-- Health and monitoring            is it up, is it fast
    `-- The fallback system              a second way to run, when needed
```

**How to read it.** The twelve surfaces are the experiences your people and your customers touch — and the storefront is public, so a customer who has never heard of you can browse and buy without an account (`§1.2.1`). The fifteen modules are the work they do.
Your content is what makes the product *yours* — and every item in it is editable in the admin panel. The delivery
machinery is what keeps it alive.

**Where a new industry goes.** Nowhere new. An industry is a **preset**: a versioned package that switches capabilities
on or off, seeds the right document types, tax treatment and registers, and changes defaults. Switching an industry never
deletes data, and switching back restores the previous shape. That is why the phrase for this product is *one ERP with
presets*, not *one ERP per industry*.

**Where a new look goes.** A new theme is one new named folder, registered in the admin panel, holding values only — no
screen is rewritten. You can keep the current look while a new one is prepared, and switch back instantly.

**Where a new language goes.** A language is a row in a table plus a translation set, not a code change. Urdu and Roman
Urdu ship with the product; a third language is added by importing a set and pressing publish. No frontend edit.

### 0.9 Example — reading a requirement

A requirement in this specification looks like this, and means exactly this:

> **FR-POS-11** — The counter must accept a return against the original invoice, with a reason code, a restocking
> decision and a refund through a method the policy allows.
> **Acceptance:** a return of two of five units leaves three sold, restocks two to the chosen location, refunds exactly
> the amount paid for those two units including their tax share, and appears in the day's cash variance if it was cash.
> **Permissions:** `pos.return`, plus `pos.refund.override` to refund to a different tender than the original.
> **Decisions:** D-66 (price trace on the line so the refund amount is derived, not typed).

### 0.10 How the product baseline reached this version

Each revision added capability; none removed a requirement.

| Revision | What it added |
| --- | --- |
| v1.0 | a short requirements sketch, 441 lines — never treated as complete |
| v2.4 | the frontend and user-experience baseline: 135 sections covering the counter, catalogue, workspace and reports |
| v3.0 | the consolidated 179-section baseline: v2.4 plus the workspace model, cross-module workflows, wholesale, growth, AI, security, offline and traceability |
| 3.1 | marketplace channels, the configurable pricing engine, live location and maps, and provider quota governance |
| 3.1-SOT | every open product question closed or scheduled as a verification task, every conflict between an earlier proposal and a requirement resolved explicitly and recorded in Part 3, and every requirement given an identifier, an acceptance statement and a test route |
| **3.2-SOT** | this version: adds the Configuration-Over-Hardcoding principle, Commerce Actor definitions, data-driven SaaS plans, cross-cutting Rule/Policy/Workflow engines, Shopify-style domain routing, SLA engine, white-label & OEM, AI governance with four autonomy levels, live currency & FX widget, comprehensive screen & terminal lock policies, browser extension as the 10th surface, PWA control centers, mobile screens, Amazon-style RMA returns, AI abandoned cart recovery, TikTok Shop and PakWheels connectors, configurable conflict resolution, VS Code-style tabs, extended audit fields, and the complete Vendor Commerce Ecosystem (Part 17) |

---

## Part 1 — Executive summary

### 1.1 The product in one paragraph

Haseeb Autos ERP is a single modular business platform for an auto-parts and general-trading business that sells at a
counter, in a field, from a warehouse and online, in a market where the internet fails and most staff are more comfortable
in Urdu than in English. It runs as one product with several role-focused app experiences. It works fully offline and
reconciles exactly once when it reconnects. It can be transformed by its owner into a department store or a pharmacy
without a developer, and configured for another country's tax, licensing and invoicing rules without touching code.

### 1.2 The twelve surfaces

**Offline classes, in one line:** `O1` completes its primary transaction with no network · `O2` captures the physical event offline and posts it when connected · `O3` reads cached data with a visible age and disables writes with a stated reason · `O4` needs the network and says so before you begin. **No surface is left without a class**, and none may be moved to a weaker class to close a defect.

| Code | Surface | Primary users | The job it exists for | Offline class (`UX-017`) | Primary device |
| --- | --- | --- | --- | --- | --- |
| SURF-MAIN | Main ERP and Admin | owner, managers, finance, admin | control the business, see the truth, configure everything | **`O2`** — reads cached and dated, writes captured and queued (`UX-017`) | desktop, tablet |
| SURF-POS | POS and Counter | cashier, counter staff | take money fast, online or offline, without errors | **`O1`** — full offline selling (`UX-017`) | desktop, tablet |
| SURF-FIELD-SALES | Field Salesman | salesman on route | sell, take orders, collect, prove visits | **`O1`** — full offline (`UX-017`) | phone, tablet |
| SURF-FIELD-ORDER | Field Order Taking | order taker | take orders at a shop without selling | **`O1`** — full offline (`UX-017`) | phone |
| SURF-MOBILE | Dedicated internal Mobile ERP | every staff role, on a phone | run the whole business from a phone with native behaviour | **`O2`** — capture offline, queued sync (`UX-017`) | phone, tablet |
| SURF-WH | Warehouse | storekeeper, warehouse manager | receive, store, move, count, dispatch | **`O2`** — capture offline, post online (`UX-017`) | tablet, phone with scanner |
| SURF-STORE | **Public storefront** | anyone, including people who are not yet customers | find the business, browse the catalogue, read content, buy as a guest | **`O3`** — cached catalogue, clearly dated | phone, desktop |
| SURF-CUSTOMER | **Authenticated customer portal** | signed-in customers | their prices, their orders, reorder, balances, statements, complaints | **`O3`** — own data cached and dated; writes queue | phone |
| SURF-SUPPLIER | Supplier portal | suppliers | supply, confirm, invoice | **`O3`** — reads cached and dated, writes disabled with the reason (`UX-017`) | desktop |
| SURF-DRIVER | Driver | delivery drivers | stop list, navigate, prove delivery, collect | **`O1`** — full offline capture, sync later (`UX-017`) | phone |
| SURF-MSG | Messaging and support console | support staff, owner | reach customers, resolve complaints, assist staff live | **`O3`** — cached conversations and dated reads; sends queue and replay once (`UX-017`) | any |
| SURF-EXT | Browser Extension | owner, buyers, merchandisers, staff | product capture, price monitoring, quick ERP actions, AI assistant across Chrome, Edge, Brave, Opera and Firefox (D-92) | **`O3`** — capture drafts queue offline and replay once (`UX-017`) | desktop browser |

All twelve share one API contract, one set of business records and one permission model. **Six rules** apply to every one:

1. One account reaches every experience it is permitted, and switching does not lose work in progress.
2. An unavailable experience is shown **disabled with the reason** (no permission, not installed, not subscribed) rather
   than hidden, because a hidden capability cannot be bought, granted or explained.
3. The header always states which experience is current, and which branch and warehouse the user is acting in.
4. Every experience works at 360 px wide without horizontal scrolling, and at 1440 px and above without wasted space.
5. **Every surface declares one offline class** (`O1` full trade, `O2` capture-then-post, `O3` read-cache, `O4` online-only
   and stated) and passes that class's test. The "offline expectation" column above is a summary; `UX-017` is the contract,
   and it now governs the five surfaces previously described as online-only — they are `O3`, which means they cache, date
   their data and disable writes with a stated reason rather than failing silently.
6. **Every surface obeys the shared presentation contract** in `PRD 03 Part 5a`: collapsible blocks with the seven
   protected exceptions, the responsive transformation table at six widths, and labelled values (`SKU #123456789`).

### 1.2.1 The public experience and the authenticated experience are two different things

This distinction is a requirement, not a preference. Treating "the customer surface" as one thing produces a storefront that cannot be used by anyone who is not already a customer, which is the exact defect recorded in `AUD-009` §2.4.

**Two experiences, one business:**

| | `SURF-STORE` — public storefront | `SURF-CUSTOMER` — authenticated portal |
| --- | --- | --- |
| Who may enter | **anyone.** No account, no session, no role | signed-in customers only |
| What it shows | public catalogue, public prices or "sign in for your price", content, marketing, the business's information | that customer's tier prices, credit position, orders, invoices, statements, saved lists, complaints |
| Data it may not show | any customer's identity, balances, orders or statements; the business's private operational data | another customer's anything |
| Cache and offline | catalogue cached and clearly dated | the customer's own data, cached and dated |
| Entry | `/` and `/shop/*` | `/m/shop`, `/portal/*` |
| Indexable by search engines | **yes** | **no** |

**The seven rules that govern the transition between them.**

1. **Public access is never gated by an account.** A visitor who has never bought anything can browse the full public catalogue, read content, and start an order.
2. **An authenticated user browses the public experience normally.** Signing in must not replace the public site with a portal. The portal is an *additional* destination, reachable when the user chooses it, not a redirect they are pushed into.
3. **Sign-in is an upgrade, never a wall.** Basket, search, filters and scroll position survive the transition from public to authenticated. A guest basket becomes an order on the customer's account without being re-entered.
4. **The portal is entered deliberately or contextually, never automatically.** It is entered by choosing it, or when a task requires the customer's own data (their price, their order, their balance). "You have an account" is not a reason to move anyone.
5. **A signed-in customer who returns to the public experience stays signed in** and continues browsing; the header offers their portal as a link, not as the only destination.
6. **After sign-in the user is checked, then routed — never assumed.** The step the journey diagram calls the "role and permission check" is a real step with a real screen (`SCR-AUTH-WORKSPACE`): the user's roles, the workspaces they may enter and the branches they may act in are resolved **after** authentication, and a user entitled to exactly one workspace lands in it directly. A user entitled to several — an owner who is also a customer of their own shop, a garage that both buys parts and supplies them, a member of staff who is also a wholesale account — **chooses**, and the choice is remembered but always changeable from the header. Being signed in never decides for someone which business they are transacting.
7. **The public site remains reachable from every workspace.** One action returns to the storefront from any portal, in any role, without signing out and without losing the workspace session. A customer who is in their portal to pay an invoice can step back to browse, and return to the portal exactly where they left it.

**Guest buying.** A first-time buyer may place an order as a guest; the account is offered after the order, not demanded before the catalogue. Converting a browsing visitor into an account is the job of the checkout, not of the front door.

**Identifiers.** `FR-STORE-01` to `FR-STORE-08`; `FR-AUTH-01` to `FR-AUTH-04`; `GOV-005` (`SHOP_SURFACE_BOUNDARIES`) §2a; `AUD-009` §5.1, §5.4; `AUD-010` §4. Screens: `SCR-STORE-*` (public), `SCR-CUST-*` (authenticated) and `SCR-AUTH-WORKSPACE` (the post-sign-in choice), registered per `AUD-009` §6.

### 1.3 What the business gets, measurably

| Outcome | Measure | Identifier |
| --- | --- | --- |
| A counter that never stops | 100 percent of policy-permitted sales completed during a four-hour outage, zero duplicates | SUC-02 |
| Fast billing | five-line cash sale billed to receipt in 20 seconds median, 35 seconds at the 90th percentile | SUC-01 |
| Stock that can be trusted | every movement attributable to a document; batch and expiry traceable in seconds | PRD-INV |
| No lost customer demand | every "we will arrange it" request ends in fulfilment or a recorded refusal, and the customer is told | PRD-DEM |
| Prices that can be explained | every line shows the rules that produced its price | D-66 |
| Selling everywhere | one catalogue on the counter, the owner's site and marketplaces, one stock figure | FR families for channels |
| Knowing where the work is | live position of drivers and salesmen, with visit proof | D-69 |
| No vendor trap | every external dependency replaceable through configuration | D-72 |

### 1.4 What makes this specification different from a wish list

Three commitments are unusual and are the reason the product is buildable:

1. **Offline is not a feature, it is the operating model.** A sale is acknowledged only after it is durably stored on the
   device. The server is the source of truth for history; the device is the source of truth for what the cashier was told
   had happened. Both are true at once because every write is idempotent and every store has a writer epoch.
2. **Nothing is hardcoded, and this is tested.** A build fails if a province, a tax rate, a provider name, a currency or
   marketplace name appears in application code. Configuration is a product surface, not a file.
3. **The product evidences compliance; it never certifies it.** The software can prove an invoice carried the fields a
   jurisdiction requires. It will never tell a customer that a tenant is compliant, because that is a statement only an
   authority can make.

### 1.5 What this specification does not contain

No application code, no schema SQL, no colour values, no type scale, no spacing tokens. Design lands in the code; the
specification states behaviour and constraints. It also does not claim the product is built: implementation has not
started.

---

## Part 2 — Business context and requirements

### 2.1 The business as it actually is

The requirements rest on the real business, not on an imagined one:

| Fact | How it is known | Consequence for the product |
| --- | --- | --- |
| The catalogue holds hundreds of real auto parts, each with a barcode, alternative SKU codes and one or more vendors | the owner's two live product data files, 536 and 445 records | a product supports many codes and per-vendor codes from day one; scanning any of them must find the part |
| Auto parts are bought by vehicle, not by name | how counter staff actually sell, as the owner describes it | fitment (make, model, year, engine, position) and cross-reference are catalogue features, not add-ons |
| The same part has equivalents and substitutes | vendor cross-reference practice in the trade | a substitution graph with confidence and an explicit customer-accepted flag at the point of sale |
| Trade is counter-heavy and fast | the working pattern of the business; the existing counter prototype | POS is the most-used screen in the product and must be keyboard-driven and instant |
| Customers routinely ask for parts that are not in stock | the most common counter conversation | customer demand is a first-class record with its own lifecycle, not a note |
| Salesmen visit shops, take orders and collect money | the existing field sales operation | routes, visits, consignment stock and recovery workflows are core, not optional |
| Connectivity is unreliable | the owner's operating environment | offline-first is a product rule; a sale must never wait for the internet |
| Staff literacy in English varies | the staff the product is for | bilingual labels, product-language mode, icons and voice as first-class input |
| The owner runs it himself | the owner's stated operating model | every routine setting, provider switch and workflow change is owner-configurable |
| A working prototype already exists and the owner wants it matched or exceeded | the existing counter and catalogue screens and service worker | the visual and interaction standard in Part 6.2 is a floor, not a target |

### 2.2 Stakeholders and role families

| Role family | Representative roles | What they may not do |
| --- | --- | --- |
| Ownership and governance | owner, super admin, tenant admin | nothing inside their tenant, except the platform invariants |
| Counter | cashier, senior cashier, counter supervisor | change cost, post journals, approve their own discount beyond limit |
| Field | salesman, order taker, recovery officer, driver | see another salesperson's routes; change prices beyond policy |
| Warehouse | storekeeper, warehouse manager, receiving clerk | sell, approve purchases, alter a posted receipt |
| Commercial | purchasing officer, category manager, marketing | post financial documents |
| Finance | accountant, auditor | change product master data; delete a posted document |
| Customers | retail, wholesale, credit, walk-in | see another customer's prices or balance |
| Partners | supplier, driver, external agent | see internal margins or another partner's records |
| Platform | the software vendor's operator | read tenant business data without a recorded, scoped authorisation |

These are the **default** roles of the presets. Every role is editable per tenant, and field-level access lets the owner
hide a single field from a single role.

### 2.2.1 Commerce Actor Definitions

The product serves six distinct actor classes. Each has its own surface, its own permission set and its own data scope. They are not interchangeable.

| Actor | Definition | Owns | May not |
| --- | --- | --- | --- |
| **Platform Owner (Tenant Owner)** | The organisation operating the ERP. Top-level authority inside a tenant. | Products, warehouses, stores, rules, workflows, permissions, pricing, AI permissions, integrations, vendors, suppliers. | Nothing inside their own tenant, except the platform invariants. |
| **Supplier** | A party that supplies products to the Platform Owner. Flow: Supplier → Platform Owner → Customer. | Receives POs, confirms deliveries, uploads invoices, manages catalog feeds (optional), views payment status. | Sell directly to customers. See another supplier's records. |
| **Vendor (Marketplace Seller)** | A party that sells through the Platform Owner's marketplace. Flow: Vendor → Platform Marketplace → Customer. | Products (per policy), inventory (per model), orders (per model), settlement statements. | See another vendor's data. Change platform rules. |
| **Customer** | A party that purchases products and services. | Own orders, invoices, statements, demands, preferences. | See another customer's prices or balance. |
| **Fulfilment Partner** | A party responsible for logistics and deliveries. | Assigned deliveries, proof of delivery, route data. | See unrelated orders or customer financial data. |
| **Warehouse Partner** | A party that stores inventory. | Stock movements within assigned locations, counts, put-away. | Sell, approve purchases, alter a posted receipt. |

**Inventory ownership.** Every stock record tracks three distinct ownership dimensions, because a single physical unit may be held, owned and fulfilled by three different parties:

- **Physical holder** — where the stock physically exists (our warehouse, vendor warehouse, 3PL, in transit, dark store).
- **Financial owner** — who legally owns the inventory (Platform Owner, Vendor, Consignor).
- **Fulfilment owner** — who fulfils and ships the inventory (Platform, Vendor, 3PL).

These three dimensions are independent. A consignment unit is physically held by us, financially owned by the vendor, and fulfilled by us. A dropship unit is physically held by the vendor, financially owned by the vendor until sale, and fulfilled by the vendor. The data model records all three, and the screens show the one that matters to the viewer.

### 2.3 Success criteria

| ID | Criterion | Acceptance |
| --- | --- | --- |
| SUC-01 | Bill-to-receipt time, five-line cash sale | 20 s median, 35 s at p90 |
| SUC-02 | Sales completed during a four-hour outage | 100 percent where policy permits, zero duplicates |
| SUC-03 | Duplicate financial documents after any failover and failback cycle | zero |
| SUC-04 | Time to find a product by any known code | under 3 seconds, one keystroke path |
| SUC-05 | Customer demand requests ending without a recorded outcome | zero |
| SUC-06 | Routine configuration changes requiring a developer | zero |
| SUC-07 | Restore from backup to a working system | inside the RTO in Part 10.2 |

### 2.4 Commercial model

One product, three ways to run it, no forks:

1. **Single business**, self-hosted by the owner, subscription logic invisible.
2. **Multi-tenant SaaS**, with plans, entitlements and enforced quotas.
3. **Hybrid**, the owner's business running on the same deployment as paying tenants.

The switch is a setting (D-35). Entitlements are enforced atomically at the API boundary, never only in the interface. A payment provider is never the source of truth for what a tenant may use, because a provider outage must not lock an owner out of his own data.

**Plans are data, not code.** The plan catalogue is a set of rows in the database, each defining:

- A plan code and display name.
- Feature toggles (which capabilities are enabled).
- Usage limits (users, branches, storage, API calls, transactions per month).
- Marketplace access (which channels are enabled).
- AI limits (tokens per month, models permitted).
- Price, billing cycle and trial terms.

**Initial plans.** Four plans ship with the product:

| Plan | Target | Key gates |
| --- | --- | --- |
| Starter | single-branch micro-business | 2 users, 1 branch, 5k SKUs, no marketplaces |
| Business | growing multi-branch | 10 users, 5 branches, 25k SKUs, 3 marketplaces |
| Professional | established distributor | 50 users, unlimited branches, 50k SKUs, all marketplaces, AI |
| Enterprise | platform-grade tenant | unlimited everything, white-label, OEM, custom SLA |

**Unlimited custom plans.** The owner may create any plan without code: Gold, Silver, Agency, Reseller, Education, Government, Custom Enterprise. Each is a row with the same schema.

**Entitlement enforcement.** A quota is checked at the API on every operation. A tenant that exceeds a quota receives a specific error code (`quota.exceeded`) with the limit named; the UI shows the limit, the usage and the path to upgrade. A quota is never enforced only in the interface.

**Graceful downgrade.** Non-payment moves a tenant to a read-only state after a configured grace period. Data is never deleted. The tenant can export everything. The downgrade is reversible by paying.

### 2.5 Constraints

| Constraint | What it means |
| --- | --- |
| Initial production host is shared hosting: PHP 8.4, MariaDB 10.11, no Redis, cron at panel granularity | the product functions without Redis, WebSockets or a daemon; the queue drains by cron |
| A VPS is the future target | nothing may depend on shared-hosting behaviour, so the VPS is an upgrade, not a rewrite |
| No mandatory external cloud dependency | every cloud service is optional and replaceable |
| No polling storms | adaptive conditional polling and change feeds instead of timers |
| No vendor lock-in | ports and adapters at every boundary, with portability tested |
| Limited-English users | bilingual labels, voice, large targets, plain-language mode |
| Statutory record-keeping in pharmacy | retention, registers and inspection exports are mandatory obligations, not settings |
| No credentials inside documentation | access is supplied only at deployment verification |

### 2.6 Example — the business problem in one transaction

A walk-in customer asks for a brake pad for a 2016 Suzuki Cultus. The part is not on the shelf.

Without an ERP that understands the business, the counter says "come back tomorrow" and the request disappears. With this
product the same moment produces: a vehicle-first lookup, a fitment match, a substitute offered with the customer's
acceptance recorded, a customer demand created with a promise date, a purchase draft sent to the vendor who historically
supplies that part, an arrival notification that reaches the customer on the channel they read, a reservation that expires
if they never come back, and a sale that links back to the original request so the owner can see, at month end, how many
"we will arrange it" promises were kept. That chain is the reason the demand module exists.

---

## Part 3 — Conflicts resolved and proposals superseded

While the product was specified, eighteen genuine conflicts appeared between a business requirement and a technical
proposal. Each is resolved here, once, with both sides stated, so that a future reader can tell why the product works the
way it does. The pattern throughout: **the business requirement is kept intact and the mechanism changes**. Nothing was
resolved by deleting a side.

| ID | Requirement protected | Competing proposal | Resolution, and why |
| --- | --- | --- | --- |
| XC-01 | A counter that sells offline, a field app that queues work, and one build for web, phone and desktop | a server-rendered bridge (Inertia.js) with React, and elsewhere Vue 3 with Pinia | **React 19 + TypeScript + Vite, no server-rendered bridge** (D-01). A bridge cannot carry a durable offline outbox, and the table, workspace and panel behaviours this product needs are deepest in the React ecosystem. The state-management need survives as TanStack Query plus a Dexie store |
| XC-02 | One product, not two ERPs | an older reading that described a Laravel application and an independent Google Apps Script application as separate products | **One product, several surfaces, one contract** (D-41). The Apps Script application remains a full standalone fallback, not a second product (D-33) |
| XC-03 | A documented, tool-verified API contract | adopting the newest published OpenAPI version because it is newest | **OpenAPI 3.1.0**, because generator and client tools support it end to end today, with a recorded review trigger if a newer version becomes fully supported (D-21) |
| XC-04 | Screens that update without the user refreshing | WebSockets or push as the base transport | **SSE where the host permits streaming; adaptive conditional polling as the declared primary on the shared profile** (D-16). The payload contract is identical either way, so the transport is a capability, not an architecture |
| XC-05 | The owner's real database, running now | MySQL 8.0+ as a minimum requirement | **MariaDB 10.11 now; MySQL 8.4 and PostgreSQL proven in CI** (D-11, D-37). Portability is tested, not promised |
| XC-06 | No duplicate documents when two stores can write | "bidirectional sync", read naively as two concurrent writers | **writer authority with epochs and fencing tokens**: exactly one writer at a time, and the fallback writes only after confirmed primary loss (D-08, Part 11.3) |
| XC-07 | A server that runs on the owner's host | PHP 8.2 as an acceptable minimum | **PHP 8.4**, the version the host offers and the framework supports (D-10) |
| XC-08 | A screen inventory that can be built and tested | a claim that the number of screens is arbitrary or open | **195 screens** (143 original plus 52 added in v3.2), each with a route, roles, required content and endpoints. New capabilities add screens rather than renumbering existing ones |
| XC-09 | Exactly-once replay of offline work | an off-the-shelf sync library | **an authored outbox, change feed and fencing design** (D-08). The mature engines need PostgreSQL or ship beta MySQL connectors; the authored design is smaller than the workarounds |
| XC-10 | The owner's freedom to walk away from Google | treating the Google fallback as a platform dependency | **optional module behind a fallback-provider interface** (D-33). A tenant may run with no fallback at all |
| XC-11 | Auditable money | per-line rounding, and currency-rich documents with revaluation | **rounding once, at document level, with a visible rounding line; one base currency plus an optional document currency with a stored rate** (Part 7.13) |
| XC-12 | A product that works in any tax jurisdiction | building for one authority and one country | **jurisdiction as versioned, effective-dated rule sets** (D-52). A national submission channel such as FBR is one adapter, GST is one rule set, and neither is hardcoded |
| XC-13 | Selling on marketplaces | assuming every marketplace allows listing automation | **real connectors where a public API exists, a catalogue feed for Meta, assisted posting for OLX, and no scraping ever** (D-60, D-65, Part 7.21) |
| XC-14 | Storing files without a cloud lock-in | Google Drive as the storage layer | **a storage adapter with a local driver, object storage, and Drive as one configured provider** (D-29) |
| XC-15 | A specification a developer can act on | embedding palettes, type scales and spacing in the documents | **design tokens live in code and in the demo, never in the specification.** Nothing was lost: the values moved into the theme packages, and Part 6 states the requirements they must satisfy |
| XC-16 | AI that answers from the tenant's own data | semantic retrieval assumed on every deployment | **retrieval is a capability of the larger deployment profile; on shared hosting AI runs without it and says so** (D-20) |
| XC-17 | Offline everywhere it is safe | offline as one product-wide on/off rule | **four offline classes per module — full, capture, read, online** (Part 7.30). A module that cannot finalise offline declares that instead of pretending |
| XC-18 | A pharmacy that works in any province | early drafting that assumed one province's rules | **no province is hardcoded; the tenant selects country, province and locality, and an unverified rule set refuses the capability rather than guessing** (D-49, D-54) |

### 3.1 Proposals rejected outright

A decision recorded without its alternative is a preference. These were evaluated and not adopted.

| Rejected | Reason |
| --- | --- |
| Next.js or another meta-framework | server rendering buys nothing for an authenticated offline-first ERP and complicates the PWA and native wrappers |
| A server-rendered bridge such as Inertia.js or Livewire | fine for simple CRUD, but the cart, held bills, resizable workspace, streaming assistant and offline outbox all become hand-built |
| Vue or Svelte instead of React | the table, panel and component ecosystem the workspace requirements need is deepest in React, and switching later costs more than adopting it now |
| WebSockets as the base transport | unsupported on the target host; conditional polling with ETags and change feeds reaches the same perceived latency |
| Microservices | operational cost with no benefit at this scale; enforced module boundaries give separation without distributed transactions |
| Event sourcing as the base | audit is achieved with an append-only log and immutable posted documents, without rebuilding every read model |
| Entity-attribute-value tables for core records | prohibited by the data model rule; typed columns for core, attributes for extension (D-44) |
| WebAssembly plugins on shared hosting | not viable without process isolation guarantees; extension points are declarative instead (D-39) |
| A payment provider's subscription records as the entitlement source | a provider outage must never lock an owner out of his own data (D-35) |
| Google Sheets as the primary database with the SQL database as a mirror | inverts the reliability hierarchy; the mirror cannot be the master |
| A universal install prompt for the PWA | it does not exist on iOS; the product detects support and offers a manual install path (Part 7.32) |
| Scraping any marketplace | terms-of-service and reliability; not negotiable |

### 3.2 Where a requirement was restated in several places

Consolidation found requirements written more than once in different words. They were merged, not picked over:

| Area | What happened |
| --- | --- |
| Core experience rules | stated in three places with different wording; merged into Part 6, with no rule lost and duplicates collapsed only where the meaning was identical |
| Screen inventory | five separate lists of screens; unioned into 143 in v3.0/v3.1 and extended additively to 195 in v3.2, with no screen dropped or renumbered |
| Acceptance items | six separate lists; unioned into the acceptance register in Document 04 |
| An area marked "partial" and also "retained" | recorded as the state of the earlier work, not as a contradiction about the product; Part 13 gives each finding one treatment |

---

## Part 4 — Product scope

### 4.1 Surfaces and the app family

The product is one system with ten role-focused experiences, listed with their codes and offline expectations in
Part 1.2. Every experience shares authentication, permissions, records and the API contract; none is a fork, and none is
a separate deployment.

The surface family groups as five delivery surfaces for planning purposes: main ERP, counter and POS, field operations,
warehouse operations, and customer and partner commerce. Messaging and support is available from inside the main ERP
rather than as a separate product.

### 4.2 The capability model

```
CAPABILITY  ->  BUNDLE  ->  PRESET  ->  TENANT
```

- A **capability** is the smallest switchable unit (for example `pos.returns`, `pharmacy.register`, `channels.shopify`).
- A **bundle** groups capabilities that belong together (`trading.core`, `channels`, `pricing`, `tracking`, `maps`,
  `integrations`, `pharmacy`).
- A **preset** is a versioned configuration package: capability selection plus defaults, screens, terminology, report
  pack, tax profile and jurisdiction starter.
- A **tenant** composes any set, may combine presets, and may override any setting inside the precedence ladder.

Three proof tests are mandatory and are release gates: a **fourth industry** added in configuration only, **two presets
combined** on one tenant, and a **capability removed and restored** with no data loss.

### 4.3 Vertical support

Three presets ship on the same core. Auto Parts is first because it is the owner's business; Department Store is second
because the owner wants the same product to serve a general store; Pharmacy follows the core because it is the most
regulated.

| Preset | Ships | What makes it distinct |
| --- | --- | --- |
| Auto Parts | first | fitment, cross-reference, substitutes, vehicle hierarchy, core-return handling |
| Department Store / General Store | second | fast barcode merchandising, weighed items, promotions, many counters |
| Pharmacy / Medical Store | after the core | batch and expiry with FEFO, prescription capture, statutory register, recall, licence records |

A fourth industry needs a preset, not a code change. Four further presets are already known to be wanted and are recorded
so they are not forgotten: **transport and logistics, petroleum and fuel retail, liquid-measured goods, and service
businesses**. Each needs requirements at preset depth; each is expected to need configuration only, which is exactly what
the fourth-industry test exists to prove.

### 4.4 Jurisdictions and compliance posture

- Geography is **variable depth**: country, then one or more administrative levels, then locality. Nothing assumes three
  levels.
- A **jurisdiction** attaches at any level and carries **immutable, versioned, effective-dated rule sets** with citations
  and a named verifier.
- Five obligation classes: **M** mandatory, **MFC** mandatory with configurable form, **C** conditional, **O** optional,
  **P** prohibited. Enforcement is BLOCK, REQUIRE_FIELD, REQUIRE_RECORD, REQUIRE_REPORT or LABEL_ONLY.
- Obligations **union** across applicable jurisdictions; parameters **override** by precedence. A sale in one province
  taxed by one authority and delivered in another must satisfy both.
- An incomplete rule set **refuses** the capability instead of guessing. This is why a province can be listed as
  unverified without blocking the rest of the product.
- Documents record the rule-set versions and parameters that produced them, so an invoice can be explained years later.
- Pakistan is the initial market, with all its provinces researched. The United Kingdom and the United States are
  modelled as well, to prove the framework is not shaped around one country. The product never claims a tenant is
  compliant: it evidences obligations and never certifies them.

**Example — the union rule in practice.** A pharmacy in Punjab sells to a customer whose delivery address is in Sindh.
Punjab's rule set requires a schedule-restricted register entry at the time of supply; Sindh's requires the same class of
record with a different label and one extra field. The sale must satisfy both, so the register entry is written once,
both citations are stored on the document, and the printed invoice carries the fields both rule sets require. If Sindh's
rule set were still marked unverified, the sale of that item would be **refused with the missing citation named** rather
than silently allowed.

### 4.5 Explicit non-goals

| Not building | Why, and what happens instead |
| --- | --- |
| A manufacturing MRP or BOM explosion engine | outside the owner's business; a module can be added later without core change |
| A payroll or HR system | adjacent, not required; the staff register and permissions cover access control only |
| A custom accounting engine that replaces double entry | never: journals are generated from documents through a fixed, validated posting map |
| A general-purpose integration platform with user-written code | forbidden by design (D-39): extensions are declarative or sandboxed packages |
| A Facebook Marketplace listing tool | Meta publishes no public listing API; a catalogue feed is provided instead (D-60) |
| Scraping any marketplace | never, on terms-of-service and reliability grounds |
| Blockchain, microservices or event sourcing as a base | rejected in Part 3.1; a modular monolith with an event catalogue gives the same benefits at this scale |
| Multi-currency accounting with revaluation | one base currency plus document currency; revaluation is a future module |

---

## Part 5 — Research basis and technology decisions

Every choice in this part is final. The reason is given so a later reader can judge whether a new fact changes it.

### 5.1 How the research was done

Every version claim was checked against a live source: vendor documentation first, a blog only as corroboration and never
as proof of an API contract. 61 distinct sources were consulted, and anything that could not be confirmed is labelled
unverified at the point of use (Part 15) and never used as a load-bearing assumption. Two findings changed the design
materially:

- **Maps billing.** Google Maps has no pooled monthly credit; each API carries its own free monthly tier and a billing
  account is required even inside it. A cost model built on the older understanding would be wrong by an order of
  magnitude, so the default basemap is not Google (D-58, D-63).
- **Marketplace reality.** There is no public Facebook Marketplace listing API, and OLX's partner interface is
  approval-gated with unverified behaviour in Pakistan. Channels are therefore built only where a real API exists
  (D-60, D-65).

### 5.2 The final stack, by side

Every choice is final. The split matters because the two sides are built by different people and released differently: a
client release is a set of static artefacts, a server release is a deployable. Each row here is the same decision stated in
Document 02 §0.7 or Document 03 §0.7, and the reasoning is there.

**Server and data.**

| Decision | Version discipline |
| --- | --- |
| Server language: PHP | 8.4; host offers 8.3 to 8.5, 8.4 selected |
| Framework: Laravel, modular monolith | 13.x, minor pinned, patch automatic |
| Database: MariaDB in production | 10.11.19; MySQL 8.4 and PostgreSQL 16 tested for portability |
| Queue: database queue drained by cron on shared hosting; Redis and Horizon on a VPS | one interface, two drivers |
| Cache: database cache on shared hosting; Redis on a VPS | capability-selected |
| Search: MySQL FULLTEXT on shared hosting; Meilisearch on a VPS | two drivers from day one |
| Realtime: SSE where allowed; adaptive conditional polling as primary on shared hosting | measured, not assumed |
| API contract: OpenAPI | 3.1.0, generated from code, versioned and conformance-tested |
| AI: one provider-agnostic SDK with a provider registry | providers configured, never hardcoded |
| Server testing: framework runner, conformance suite, three-engine matrix | release gate |
| Observability: in-application dashboard plus external health probes | host-independent |

**Client and device.**

| Decision | Version discipline |
| --- | --- |
| Client: React with TypeScript, built by Vite | React 19, TypeScript 5.9, Vite 8; major cadence tracked |
| Client state: TanStack Router, Query, Table | Router 1.x, Query 5, Table v9; pinned |
| Styling: Tailwind with runtime tokens | 4.3; tokens live in the database and code, never in this document |
| Local store: Dexie over IndexedDB | 4; one adapter interface |
| Offline sync: authored outbox, change feed, fencing | one contract pattern, not an off-the-shelf engine |
| PWA: vite-plugin-pwa | 2.0; installable, update-aware |
| Native wrappers: Capacitor for Android and iOS; Tauri for Windows and macOS | 8.6 / 2.12; PWA first, wrappers after |
| Client testing: Vitest, Playwright, Testing Library, axe-core | 4 / 1.62 / current / 4; release gate |

### 5.3 Production host reality

The initial production host is shared reseller hosting with a control panel, offering PHP 8.4 and reporting
`10.11.19-MariaDB-log` for the database, phpMyAdmin 5.2.3, and ionCube disabled.

Three settings must be applied before deployment, and each is a checklist item rather than a suggestion: `display_errors`
off, so an error page never reveals a path, query or stack trace; `zlib.output_compression` off, because a compressing
buffer prevents server-sent events from streaming and so settles the realtime question; and `short_open_tag` off.

Because PHP-FPM **ignores** `php_value` and `php_flag` in `.htaccess`, these belong in `.user.ini` or the control panel.
This is the most common cause of "worked locally, wrong in production" on this class of host.

Not proven until the host probe runs, and therefore never assumed: memory limit, maximum execution time, post and upload
sizes, maximum input variables, the extension set, cron granularity, database connection cap, outbound HTTP and disk
quota. The probe writes nothing and is non-blocking. Every fact it would report is listed as unverified in Part 15 with
how it will be measured.

---

## Part 6 — Experience standards

These are product requirements that constrain every screen. They are stated as behaviour, not as visual design.

### 6.1 Core experience rules

| Rule | Requirement |
| --- | --- |
| Speed first | the counter path must never wait on an external call, a marketing page, or a permission round trip |
| One obvious next action | every screen states what to do next, not only what exists |
| No dead ends | every empty, error, offline and permission state offers a route forward |
| Reversibility | a destructive action names its consequence and offers a recovery path where one is possible |
| Context preserved | leaving a screen and returning restores filters, scroll, selection and open tabs |
| Explanation on demand | any computed number (price, tax, stock, balance) explains itself in one click |
| Never lie to the user | stale data is labelled with its age; a failing sync is shown failing, not hidden |
| Keyboard parity | every action reachable by keyboard, with visible focus and shortcut hints |
| Touch parity | every action reachable by touch, 44 px minimum targets, no hover-only affordance |
| Language parity | Urdu and English at the same depth, including validation messages and error codes |
| Permission honesty | an action a user cannot perform is shown disabled with the reason, or hidden where showing it would leak data |

**How these rules look in practice.** A form responds to what has already been chosen: selecting a country shows its
regions and then its cities; selecting a customer type fills the price level, discount and credit limit; selecting a
category shows its subcategories, brands and category-specific fields; selecting a unit such as BOX shows the pack size and
calculates the equivalent quantity in pieces; selecting a payment method shows only that method's fields; selecting an AI
provider shows that provider's models, connection details, options and help. Values already entered are kept where a
related choice changes.

A screen shows only what applies. Expiry information is hidden when expiry is not tracked for that product, serial fields
when serial tracking is off, bundle details only for bundles, service details only for services. Empty or irrelevant
columns are hidden by default but can be added by an authorised user from a column chooser. A dashboard section with no
data shows a useful empty state and a next action, not a blank card.

Records lead to other records. A customer name on an invoice opens the customer. A purchase order opens its goods receipt,
stock movement, supplier statement and invoice. A product on a sale line opens its current stock and history. A customer
opens from an order, a demand, a payment or a support message. The pattern is list, then detail drawer or page, then
related records, with enough context kept visible that the user never feels lost.

Actions match status. A draft purchase order can be edited or approved; an approved one can be received; a partly received
one can be received again; a completed one can be viewed or returned against where allowed; a posted sale can be printed,
shared, returned or voided only when permitted. When an action is unavailable the screen explains why — "Receive is
unavailable because this purchase order has not been approved" — and a confirmation before posting, reversing, deleting,
voiding or closing states the consequence in plain words.

**Saving without losing the place, and the states that take time.** When a user saves, edits, approves or updates a
record, they stay on the same page and tab unless the task clearly requires navigation; search text, filters, the selected
branch, an open panel and the scroll position survive. Every action that takes time shows which action is running rather
than freezing the page, prevents an accidental second click, shows progress where progress is known, confirms success,
explains a failure and offers a retry where retry is safe, states what is missing when information is required, and gives a
first action when a list is empty.

**Tables and search.** Tables support the work: search, sorting, filters, date ranges and sensible loading of more rows;
show and hide columns; resizable columns with remembered widths; expandable rows for lines and detail; multi-select and
bulk actions where useful; sticky headings; clear totals; export of the current filtered view with the visible columns; and
saved personal or shared views such as "Low stock at Main Branch" or "My overdue customers". On a small screen a wide
table becomes readable cards or focused row details rather than a horizontal scroll. Search responds as the user types,
accepts codes, names, barcodes, phone numbers and other identifiers, shows recent and pinned results, and accepts a scanner
that types a code as keyboard input.

### 6.2 Visual and interaction standard

The bar is a professional ERP that also feels modern and pleasant: aligned, calm, dense where density helps, generous
where reading matters. The owner's words: playful and colourful but advanced, a sidebar grouped under bold headings,
settings organised in sections and tabs.

Concretely required:

- A persistent left navigation with grouped bold headings, a collapse behaviour that reflows the shell rather than
  overlaying content, and a persistent active-state trail.
- A right contextual dock and a bottom operational dock, both resizable, collapsible and remembered per user.
- Tables with column separators, sticky headers, pinned columns and a consistent row-action pattern.
- Settings always organised as sections containing tabs, never one long scroll of unrelated toggles.
- Charts that answer a question, with a click-through to the source records behind every number.
- Light theme first, dark theme available, both bound as first-class packages, each in its own named folder.

### 6.3 Accessibility, literacy and language

| Requirement | Standard or rule |
| --- | --- |
| Contrast | WCAG 2.2 AA for text and non-text contrast; every theme package is checked for contrast pairs at build time |
| Focus | visible and never obscured, including inside movable panels |
| Targets | minimum 44 by 44 px on touch surfaces |
| Motion | reduced-motion honoured; no meaning carried by animation alone |
| Screen reader | meaningful names, landmarks per region, live-region announcements for asynchronous results |
| Low literacy | icon plus short label plus optional voice; numerals and currency always formatted; no sentence longer than it needs to be on a transactional path |
| Bilingual | every label, message and validation string resolvable in both languages; no concatenated strings |
| RTL | layout mirrors per locale, not per screen |
| Voice | dictated search and quantity entry as an assistive input, with confirmation before commit |

**Example — the low-literacy standard applied.** At the counter, the discount action is not the word "discount". It is an
icon of a price tag, the word in the user's language, and the amount in the user's numerals. The confirmation states what
will change in one short line and offers two large buttons. A cashier who reads slowly can still complete it correctly; a
cashier who cannot read at all can still recognise it. That is the test: not "is there a translation", but "can this be
done by the person who actually does it".

### 6.4 Offline UX standard

| State | Required presentation |
| --- | --- |
| Online, synced | no badge beyond a quiet confirmation |
| Online, pending work | count of queued operations, with a way to see them |
| Offline | explicit offline badge, what still works and what is deferred |
| Offline with a permission-dependent action | available if it can be validated locally, otherwise queued as a draft in the pending-validation state — never a dead button |
| Reconnecting | progress, with the number of operations replayed |
| Conflict | a plain-language explanation of both values and a choice, with the default resolution stated |
| Stale | age shown, and the last known synchronisation time |
| Failed permanently | surfaced with a retry and an escalation path, never silently dropped |

### 6.5 Workspace model

The workbench is a first-class product feature, not a layout choice:

- Regions: main work area, left navigation, right contextual dock, bottom operational dock.
- Tabs with dirty-state protection, split views, saved workspaces per user, and restoration after reload.
- A command palette over actions, navigation and recent records, with disabled commands explaining why.
- Deep links that carry entity context and survive a permission change by degrading to a safe view.
- Dashboard widgets that are movable and resizable, with the arrangement stored per user.

### 6.6 The configuration test (a release gate)

Every feature, on every surface, is judged against one question before it is accepted:

> **Can the owner configure this behaviour from the admin panel, without a developer and without a deploy?**

The three lawful exceptions are stated in `§0.3.2`: accounting/fiscal integrity, security/tenant isolation, and a technical constraint with a named owner and a dated review. A feature that cannot pass the test and cannot name its exception **fails acceptance** (`§10.7`). This gate exists because the promise of "no developer needed for ordinary configuration" (`SUC-06`) is otherwise unverifiable in practice.

Two supporting rules:

- **Configuration must be provable, not merely present.** For each configurable behaviour there is a test that changes the setting and observes the change in the running product — screens, printed document, report and API response, together. A setting that changes a screen but not a document is a defect.
- **A configuration change must never be able to damage Layer 1** (`§0.3.2`). The validation step of any configuration publish checks the invariants of `§7.26` and refuses with a plain-language reason.

### 6.7 The Business Configuration Studio

The admin panel is a **first-class product surface**, not a settings page. It is the surface through which the owner performs the changes `§0.3.2` allows, and its quality decides whether the platform can be sold to other businesses without maintaining forks of the software.

**The studio is organised in six sections**, each a section with tabs, never one long scroll (`§6.2`):

| Section | What the owner controls |
| --- | --- |
| **Business Identity** | Legal and trading name in three languages, logo, branding, colours, document watermarks, custom domain, locale defaults |
| **Experience** | Experience profiles per role (`§0.3.3`): landing route, navigation, widgets, default columns, density, guidance mode, terminology set |
| **Processes** | Workflows, approval chains and thresholds, credit and stock policies, SLA targets, escalation rules, document numbering |
| **People & Access** | Users, roles, permission matrix, field-level visibility, device policy, session and lock policy, the permission simulator |
| **AI** | Agent activation, autonomy level per role and task class, AI permissions, budget and limits, activity log, recommendation outcomes |
| **Platform** | Modules and capabilities enabled, jurisdictions and obligation rule sets, integrations and providers, print templates, language packs, currency, backup and continuity |

**Every setting in the studio obeys six rules**, and a setting that breaks one is not published until it does:

1. **It shows its value in force, its source level in the precedence ladder, and the default it overrides.** A user never has to guess why a number is what it is.
2. **It explains itself in plain words**, in the language the reader is using, with a one-line consequence statement.
3. **It is typed and validated.** An undefined setting cannot be written; a wrong type is refused with the expected type named.
4. **It can be previewed.** Before publishing, the owner sees what changes: which screens, which documents, which roles, which records are affected, and an estimated impact count.
5. **It is versioned and reversible.** A change creates a version with actor and timestamp; rollback is a new version, never a rewrite; a change can be scheduled to take effect on a future date.
6. **It is auditable.** Before and after values are recorded, and the record is visible in the same audit history as any business transaction.

**What the studio is not.** It is not a code editor, it is not a rule-expression language (`§7.34.1`), and it is not a place where a mistaken click can damage accounting or expose another tenant's data. Every publish runs the invariant check and refuses, naming the reason.

**Screens.** `SCR-CONFIG-STUDIO`, `SCR-CONFIG-IDENTITY`, `SCR-CONFIG-EXPERIENCE`, `SCR-CONFIG-PROCESS`, `SCR-CONFIG-PEOPLE`, `SCR-CONFIG-AI`, `SCR-CONFIG-PLATFORM`, `SCR-CONFIG-PREVIEW`, `SCR-CONFIG-VERSIONS`, `SCR-CONFIG-PRECEDENCE`.

**Identifiers.** FR-CFG-01 to FR-CFG-14; decisions D-93, D-94, D-96, D-98, D-99.

### 6.8 One shell, two workspace modes

There is one workspace architecture. It presents in two modes, and both modes share the same regions, the same routes, the same permissions and the same data. A mode is a *presentation preset of one shell*, never a second application.

| Capability | Guided mode | Power mode |
| --- | --- | --- |
| Navigation | grouped rail with plain-language labels and a "you are here" trail | full rail, collapsible to an icon rail |
| Tabs | one working set at a time, with a recent list | unlimited tabs with pin, group and auto-archive |
| Split view | not offered | two panes, remembered per user |
| Docks | right dock only, simplified | right and bottom docks, resizable and collapsible |
| Actions | one primary action plus a short secondary group | full toolbar plus keyboard shortcuts |
| Information | essential fields first, detail behind progressive disclosure | full density, column chooser, saved views |
| Guidance | explanatory copy, step-by-step walkthroughs, next-step prompts | command palette and shortcut hints |
| Customisation | the owner's choices | the owner's choices plus user arrangement |

**Rules.**

- A user's mode comes from their experience profile (`§0.3.3`); the owner sets which modes a role may use, and whether a user may switch for themselves.
- **Switching modes never loses work.** Open records, open tabs, filters, unsaved drafts and scroll position survive a mode switch, because both modes render the same state.
- **A capability available in one mode is discoverable in the other.** Guided mode does not hide a capability; it presents it later, behind a clear next step. Hiding a capability is a permission decision, not a mode decision.
- **Neither mode is a "beginner version" of the other.** Guided mode is the correct mode for a busy counter; power mode is the correct mode for a manager reconciling a month. Both are complete.

**Identifiers.** FR-SHELL-01 to FR-SHELL-08; decisions D-94.

#### 6.8.1 What a mode is, operationally (`ADR-010`)

Above, Guided and Power read as two things. Operationally they are **three of three presets over three properties**, and this subsection is binding because a build cannot be accepted against a table of adjectives.

**The layer sits above themes, and replaces nothing.** Guided / Hybrid / Power is an independent UX layer composed over the installed Theme and under the Skin:

```text
Theme / Template (structure & experience) → Affordance Profile (Guided / Hybrid / Power) → Skin (colours, typography, spacing, visual style)
```

| Property | Values | What it changes |
| --- | --- | --- |
| **Guidance** | `explicit` · `terse` | how much the interface explains — never how many steps it requires |
| **Disclosure** | `beginner` · `expert` | whether advanced panels and columns show **by default** — never whether they are reachable |
| **Interaction density** | `relaxed` · `standard` · `tight` | target size, grouping, inline-vs-expanded editing. Not the spacing scale — that is the Skin's |

| Preset | Guidance | Disclosure | Interaction density |
| --- | --- | --- | --- |
| **Guided** (tenant default) | `explicit` | `beginner` | `relaxed` |
| **Hybrid** | `explicit` | `beginner` | `tight` |
| **Power** | `terse` | `expert` | `tight` |

- **Guided is the tenant-wide default.** Power is granted per role, never assumed: Owner and Accountant → Power; Branch Manager → Hybrid; every other role → Guided. `/pos/*`, `/m/*`, `/field/*` and `/wh/*` are Guided regardless of role.
- **Guided is not slow.** `explicit` guidance may never add a required interaction. A counter sale must complete in the same keystrokes in both profiles.
- **Resolution ladder, highest first:** hard surface/safety constraint → temporary rule overlay → role profile → tenant default → user preference (one step, inside the role's window). A rule may add assistance; it may never remove a control.
- **Mode-invariant:** permissions, data visibility, business rules, validation strictness, audit behaviour, tenant isolation, **theme structure** and **skin identity** are identical in every preset. The save/dirty indicator is always fully present. The Next Best Action is always present — a card in `explicit`, a chip in `terse`.
- **A preset change never applies mid-task**; it takes effect at the next session or navigation boundary.

Full specification: `ADR-010` §§4–9 and `ERP_UX_GOVERNANCE` §1a.9–§1a.10. Defect `DS-01` closes only against `ADR-010` §9.1.

**Identifiers.** FR-SHELL-08a to FR-SHELL-08f; decisions `D-94` (extended), `ADR-010`.

### 6.9 Themes, Skins and Affordance Profiles are three different things (`ADR-009` §4.4–§4.5, `ADR-010` §4)

These three layers are frequently confused, and the confusion has architectural consequences. They are defined here once, and a proposal that uses any of these words must declare which layer it belongs to (`ADR-009` §4.5a consequence 4).

| Layer | What it is | What it may change | What it may never change | Examples |
| --- | --- | --- | --- | --- |
| **Theme / Template** | an installable **structure and experience package**, comparable to a WordPress or Shopify theme | layouts, navigation topology, page composition, widget placement, KPI hierarchy, workflow and feature presence, business-specific experience, module presence | the database, business rules, permissions, API contracts, audit | `nextgen-enterprise`, `enterprise-classic`, `theme-executive-erp`, `theme-operations`, `theme-retail`, `theme-auto-parts`, `theme-manufacturing`, `theme-service-center`, `theme-marketplace`, `theme-franchise` |
| **Affordance Profile** | a **UX operation layer** over the theme: how the same workspace is operated by a novice and an expert | guidance verbosity, default disclosure, interaction density | layout, feature availability, appearance, permissions | `Guided`, `Hybrid`, `Power` |
| **Skin** | a **presentation-only token layer** | colour, typography, spacing scale, radius, elevation, icons, brand assets, light/dark | layout, navigation, features, widgets, workflows, information architecture | `hbc-atlas`, `hbc-classic-pro`, `hbc-bazaar`, `hbc-aurora` |

**Rules.**

- **A theme is not a colour palette.** A package that only swaps colours is a Skin and must be declared as one. A Skin may never carry structure.
- **The three layers are independently selectable.** Any of `10 themes × 3 profiles × 4 skins` is a valid combination, and the theme's structure and the skin's colours are identical across all three profiles.
- **All ten theme packages are retained.** No theme is retired, collapsed or rewritten by this principle. Each remains installable, activatable, deactivatable, duplicable, importable, exportable, upgradable and removable through the marketplace lifecycle (`ADR-009` §4.4).
- **A theme may carry one advisory hint:** `recommendedAffordanceProfile?`. It seeds a new tenant's defaults and never overrides a tenant's saved configuration. Absent means inherit the tenant default. This is the only addition to the theme contract, and it is additive and reversible.
- **Templates** (invoice, quotation, receipt, POS slip, label, purchase order print layouts) are document output packages and are unaffected by the affordance layer: a printed invoice has no guidance level.
- **No release may remove a theme, template, plugin, module, browser extension or feature flag that a live tenant has installed.** Deprecation requires a published replacement, a migration path, passing compatibility tests and one full release cycle of notice (`GOV-009` §6a.1b).

**Migration is incremental and reversible.** Six stages, each independently revertible, with the compatibility matrix of `ADR-010` §11.1 passing before any theme-loading change: additive field → unused resolver → resolver with current-behaviour defaults → role profiles → advisory hints → single-shell theme loading.

**Identifiers.** FR-SHELL-09 to FR-SHELL-14; `ADR-009` §4.4–§4.6, `ADR-010` §4–§5, §11.

---

## Part 7 — Functional requirements by module

Every module section states: what it is for, what it must do, the states it moves through, the permissions it needs,
the screens it owns and the sources it rests on. Requirement identifiers follow the repository register
(`PRD-<AREA>-nn`), so each statement is traceable to the build brief and the acceptance register.

### 7.1 Shell, navigation, search and command palette

**Purpose.** One frame that reaches every permitted capability without hunting, and that tells the user where they are
and what state the system is in.

**Requirements**

- FR-SHELL-01 App switcher across the family; switching never loses work in progress; unavailable apps show the reason.
- FR-SHELL-02 Branch and warehouse selectors that change the data scope of everything below them, with the scope shown
  persistently — a user must never wonder which branch they just sold from.
- FR-SHELL-03 Global search across products, codes, customers, suppliers, invoices, orders, purchase orders, documents
  and demands, grouped by type, permission-filtered, keyboard navigable.
- FR-SHELL-04 Command palette for actions and navigation, with recent commands and disabled entries explaining the
  missing permission.
- FR-SHELL-05 Quick-create driven by permissions, so the fastest path to a sale, a customer or a product is always one
  keystroke from anywhere.
- FR-SHELL-06 Notification entry with an unread count, priority filtering and deep navigation to the record.
- FR-SHELL-07 Online, offline and sync badge with queued-operation count and a route to the sync detail.
- FR-SHELL-08 Help, shortcut guide and contextual help per screen, reachable without leaving the task.
- FR-SHELL-09 Identifier scanning from anywhere: a scanned barcode or QR opens the right record for the current context
  rather than a generic search result.
- FR-SHELL-10 Saved views and workspaces per user, restored on login and after reload.

**States.** Online, offline, pending sync, stale, syncing, sync-failed, read-only-because-licence, read-only-because-
period-closed, impersonating (an admin viewing as another user, always visibly labelled).

**Permissions.** `shell.view`, plus each destination's own permission. Nothing in the shell is a security boundary; the
API enforces.

**Screens.** SCR-SHELL, SCR-SEARCH, SCR-CMD, SCR-NOTIF, SCR-WORKSPACE.

**Identifiers.** FR-SHELL-01 to FR-SHELL-22.

**What the frame contains, item by item.** The header carries, left to right: the business name and logo; the app switcher,
which names the enabled apps and explains why a disabled app is disabled; the current branch, shop, warehouse or location,
always visible rather than buried in a menu; global search; a permission-driven quick-create control; the AI entry point;
notifications with an unread count; the online, offline and sync badge; help and the keyboard-shortcut guide; and the user
menu with preferences, language and sign-out. Nothing in the header is decorative: each element answers a question the
user would otherwise have to leave the task to ask.

Navigation is a persistent left rail with grouped bold headings. On desktop it can be expanded with labels or reduced to
icons only, and the choice is remembered when the user returns. On mobile it becomes an off-canvas drawer with a bottom bar
for the four or five actions that matter most to that role. Active-page and parent-section states remain visible at every
width, so a user deep inside Purchasing can always see that they are inside Purchasing.

The workspace is a resizable arrangement, not a single column. A product list can sit beside a product detail panel; a
purchase order can sit beside that supplier's history; the POS cart can be widened or narrowed; a support conversation can
sit beside the customer, order and invoice it concerns. Panels open, close, resize and restore, and restoring them never
discards the work in the main area.

Keyboard work is a first-class path. The command palette opens on a single shortcut, lists recent commands first, and
explains a disabled command rather than hiding it. The POS keeps the conventional counter keys — F1 help, F2 customer,
F3 discount, F4 hold, F9 pay, F12 clear — subject to the user's settings and the device's keyboard, and the same actions
are always reachable by touch.

**Example — one search, three destinations.** A customer telephones quoting an invoice number. The cashier presses the
search shortcut, types the first four characters, and sees results grouped into invoices, customers and products. The
invoice result opens the invoice; the customer result opens the customer with the invoice history already filtered; the
product result opens stock at the current branch. The cashier never visits a module menu, and the branch scope in the
header confirms which location's stock and prices are being shown.

### 7.2 Dashboards and analytics

**Purpose.** Answer the owner's daily questions in one view and let every number be traced to the records behind it.

**Requirements**

- FR-DASH-01 Role-shaped dashboards: owner, counter, warehouse, field, finance, purchasing. A cashier does not see
  margin; an owner does.
- FR-DASH-02 Date filters that mean what they say: today, yesterday, this week, this month, this quarter, this year,
  custom range, and comparisons against the previous period.
- FR-DASH-03 KPI tiles with a stated formula, the period, the comparison and a click-through to the underlying list.
- FR-DASH-04 Charts: sales trend, top products, top customers, category mix, stock value, dead stock, receivables aging,
  collections, demand fulfilment, channel performance, staff performance.
- FR-DASH-05 Widget arrangement, visibility and size per user, with a saved default per role.
- FR-DASH-06 Every analytic respects the user's branch and warehouse scope and their field-level permissions; a hidden
  cost column cannot leak through an aggregate.
- FR-DASH-07 Report builder: choose a source, columns, filters, groupings, aggregates and sorting, then save, share and
  schedule the result.
- FR-DASH-08 Export of any dashboard or report to CSV, XLSX and PDF, honouring permissions, with the export recorded in
  the audit log.

**Screens.** SCR-DASH, SCR-DASH-OWNER, SCR-DASH-COUNTER, SCR-DASH-WH, SCR-DASH-FIELD, SCR-REPORT-BUILDER.

**Identifiers.** FR-DASH-01 to FR-DASH-12.

**What the owner's dashboard shows.** Where the data exists and the viewer is permitted to see it: today's sales and the
number of transactions; sales for the week and the month; a profit overview; low-stock and out-of-stock counts; total
products and customers; outstanding customer and supplier payments; cash position and recent cash activity; top-selling
products and categories; a seven-day and thirty-day sales trend; pending purchase orders, goods receipts, customer orders
and demands; overdue follow-ups and visits; branch and salesperson comparison for authorised viewers; and the day's cash
need or sales target where the owner has configured one.

**How the dashboard behaves.** Every figure is a door, not a poster. Clicking "Low stock: 12" opens exactly those twelve
products at the selected branch. Clicking a profit figure opens the sales and cost lines that produced it. The date range
and branch selector at the top apply to the whole page, and the page states the comparison period it is using. Widgets can
be added, removed, moved, resized and configured, with a saved default per role: the owner sees margin and cash, the
cashier sees today's sales and held bills, the warehouse sees receipts and counts due, the accountant sees ageing and
reconciliation. A widget that a role may not see is absent rather than blank, because a blank card invites a support call.

**Empty and alert states.** A new business with no products sees "No products have been added yet" and an Add Product
action, not a zeroed chart. A branch with no sales today says so and offers the POS. A failed data refresh says the data
is stale and when it was last refreshed; it never presents yesterday's numbers as today's.

**Example — the question behind the number.** The owner sees that profit fell this month while sales rose. The profit
tile states its formula and the period, and one click opens the contributing invoices; a second click groups them by
category and shows that one category was sold at a discount. The dashboard has answered "why", not merely "what".

### 7.3 POS and counter

**Purpose.** The most-used screen in the product. It must be faster than the old system on the first day, and it must
keep selling when the internet does not.

**Requirements**

- PRD-POS Item entry by barcode scan, product search, alias or alternative code, category browse, favourite grid and
  recent items.
- A cart that handles quantity, unit, price override with permission, line discount, bill discount, tax treatment, notes
  and serial or batch selection.
- Customer attachment by search, phone, card or walk-in; on selection, the customer's outstanding demands and credit
  position are shown, with a one-click path to add a demanded item to the cart.
- Payment by cash, card, wallet, bank transfer, credit, split tender and partial payment, with change calculation and
  a held-bill facility for interrupted sales.
- Returns and exchanges against the original invoice, with reason codes, restocking decisions and refund method.
- Offline selling with local stock, local pricing, local tax and a durable outbox; the sale is acknowledged only after
  it is safely in the outbox.
- Held bills, parked sales and resumed sales that survive a reload and an outage.
- Receipt printing, reprint, email or message delivery, and a digital copy on the customer's record.
- Shift and cash session control: opening float, cash in and out, expected versus counted, variance recorded with a
  reason.
- Customer display and scanner support where the hardware exists.
- Price, stock and permission checks that are complete offline or explicitly deferred, never silently skipped.

**States.** Idle, scanning, cart-open, awaiting-payment, part-paid, held, parked, offline-queued, posted, voided,
returned, refunded.

**Business rules.** Negative stock is a per-warehouse setting: block by default, allow with a reason and a permission.
Below-cost selling is blocked or escalated per policy. Prices resolve through the pricing engine (Part 7.22), never
by editing the cart total.

**Permissions.** `pos.sell`, `pos.discount.line`, `pos.discount.bill`, `pos.price.override`, `pos.void`,
`pos.return`, `pos.cash.open`, `pos.cash.close`, `pos.session.variance`.

**Screens.** SCR-POS, SCR-POS-PAY, SCR-POS-RETURN, SCR-POS-HELD, SCR-POS-CASH, SCR-POS-DISPLAY.

**Identifiers.** FR-POS-01 to FR-POS-17.

**What the counter screen shows.** A search field that accepts a name, a code, an alternative code or a barcode scan;
a product grid or list showing image or placeholder, name, code, category, price, stock status and favourite marker;
category filters and a grid-or-list choice; and a cart whose every line states product, quantity, unit, rate, discount, tax
and line total. Above the cart sit customer selection and quick customer creation, salesperson selection where the
business uses one, and the active branch with its cash-session status. Below it sit subtotal, discount, tax, total, amount
paid, change and remaining due. Low stock, unavailable stock, a pending offline sale and a permission limit are each shown
as a labelled state, never as a colour alone.

**Selection, in the order the cashier works.** Scan a barcode, or search by name or code, and add the item without losing
the cart. Change quantity with a number pad or a simple stepper. Stock shown is stock at the active location, not company
stock. Selecting a customer applies that customer's price level and quantity prices automatically and reveals balance,
credit limit, price level, loyalty points, recent invoices and outstanding demands. Product quick-view shows the supplier,
stock by branch, pricing and recent sales where the user is permitted. Nothing on this path requires a page reload.

**Discounts and cart actions.** Bill-level and line-level discounts are separate permissions. A discount inside the user's
limit passes; a discount above it asks for a reason and, where configured, an approver, and the reason is stored against
the line. Free-of-charge lines are permitted only where the role allows them. A cart can be held and resumed. Stock is
checked before payment, with a warning that names the item and the shortfall. Clearing a non-empty cart requires
confirmation, because the commonest counter accident is a cleared cart at the moment of payment.

**Payment methods and their fields.** Cash; bank card; bank transfer; cheque; Easypaisa and JazzCash; RAAST and other
enabled wallet services; loyalty credit or points where configured. The form shows only the fields the chosen method
needs: for a cheque, the bank, cheque number, cheque date, clearing date and bounce charges; for a wallet, the provider,
mobile number, transaction reference, fees and status; for a card, the last four digits and the approval reference; for a
transfer, the bank and account reference and transaction details; for RAAST, the payment reference. Split tender is a
first-class case, not a workaround: part cash and part card, or part wallet and part credit, each recorded against its own
method, with fees, change and remaining due calculated across the whole tender.

**The related counter screens.** Held bills, with customer, item count, amount, date and Resume. Invoice search with
detail, print, share and return. Customer quick-view with balance, credit limit, loyalty and recent invoices. Product
quick-view with price and stock. Receipt view with print and share. A return against an existing invoice, or a separate
return with a required reason.

**Example — the bill that must not be lost.** The internet drops at 6 p.m. on a Saturday. The cashier keeps scanning;
each sale is written to the device outbox and labelled "Saved on this device — waiting to sync", with a queue count in the
header. The customer receives a receipt whose number is marked provisional. At 6:40 the connection returns; the queue
replays in order, each sale receives its final invoice number, and the header badge changes from pending to synced. If one
sale conflicts with a stock count taken in the meantime, it does not vanish: it enters the conflict queue with both values
and a plain-language choice. At no point is the cashier asked to guess whether a bill was saved.

### 7.4 Sales, invoices, returns and quotations

**Purpose.** The financial record of a sale, and the paper the customer takes away.

**Requirements**

- Numbering per branch with configurable prefixes and gaps policy; a posted invoice number is never reused.
- Invoice content: customer, lines, quantities, units, prices, discounts with reason, tax per line, totals, rounding
  line, payment terms, salesperson, branch, warehouse, and the jurisdiction and rule-set versions applied.
- Posting is atomic and irreversible; corrections are credit notes or returns, never edits.
- Credit sales respect the customer's credit limit, with an approval path when exceeded.
- Returns with reason codes, restock or quarantine decisions and a refund method that matches the original tender.
- Quotations: draft, send, revise, accept, reject, expire and convert to a sale or an order; every revision kept.
- Delivery notes, packing lists and invoices are separate documents derived from the same order.
- Reprints are labelled as copies with the print count recorded.

**Lifecycles.** Quotation: draft, sent, revised, accepted, rejected, expired, converted. Sale: draft, posted, partly
returned, returned, voided with permission. See Part 8.1.

**Permissions.** `sales.create`, `sales.post`, `sales.void`, `sales.return`, `quotation.manage`, `quotation.approve`.

**Screens.** SCR-SALES, SCR-SALE-DETAIL, SCR-SALE-NEW, SCR-RETURN, SCR-QUOTE, SCR-QUOTE-DETAIL, SCR-DELIVERY-NOTE.

**Identifiers.** FR-SAL-01 to FR-SAL-09.

**What the list and the record contain.** The invoice list shows invoice number, date, customer, salesperson, location,
item count, total, paid, due and status, and filters by date, customer, product, salesperson, branch and status. The
invoice detail shows the item lines with quantity, unit, rate, discount and tax; the payment breakdown by method; the
notes; and links to the customer profile, ledger, payments, returns and delivery note. Print, download, share and copy-
reference sit on the record itself. Cost and margin columns appear only for roles permitted to see them.

**Returns, voiding and correction.** A return selects full or partial quantities against the original invoice, requires a
reason code, asks whether each line is restocked or quarantined, and refunds by a method that matches the original tender
unless a supervisor authorises otherwise. A separate return with no original invoice is possible where the business rules
and the user's permission allow it, and it is marked as such. The return history shows its effect on stock and on the
customer's balance. Voiding or reversing a posted sale is a permissioned act with a written reason and an audit record; the
document is not deleted and its number is not reused.

**Quotations in practice.** A quotation is created for a customer or a deal, priced through the pricing engine, and sent
as a PDF or a message. A revision does not overwrite its predecessor: the customer's second request produces revision 2,
and revision 1 remains readable so that a disputed price can be explained. Accepting a quotation converts it to an order or
a sale with the accepted revision recorded on the resulting document; expiring it closes it with a reason.

**Example — the customer changes their mind.** A workshop accepts a quotation for ten brake pads, then telephones to
reduce the quantity to six after the quotation was sent. The salesperson revises the quotation, which keeps revision 1
visible and marks revision 2 as the current offer. When the customer accepts, the sale records revision 2, the price trace
shows which tier produced the rate, and the two unused pads never enter stock because they were never invoiced.

### 7.5 Catalogue, products, barcodes and fitment

**Purpose.** A catalogue that can carry an auto-parts business without extra software: multiple codes, fitment,
substitutes, images and units.

**Requirements**

- PRD-CAT Product identity: name, description, category hierarchy, brand, manufacturer, part number, unit of measure,
  tax class, images, documents.
- Multiple codes per product: primary barcode, additional barcodes, vendor SKU, alternative SKU, OE number, internal
  code, and a scan path that resolves any of them.
- Variable-priced and measured items: per-unit pricing, weight or volume pricing, and unit conversion with a per-product
  factor table.
- Batches and expiry as **per-item flags**, not a tenant mode (D-43), so a pharmacy line and a retail line coexist.
- Fitment: vehicle make, model, year range, engine, variant, position; a fitment grid on the product; a vehicle-first
  browse path at the counter.
- Cross-reference: interchangeable and equivalent parts with a confidence and a source, and substitutes offered at the
  point of sale with an explicit customer-accepted flag.
- Attributes: typed additional fields per category, searchable, with the promotion rule that a field used for filtering
  or pricing must become a first-class column (Part 11.5).
- Pricing: base price lists, tiers, channel prices and promotions all resolve through the pricing engine.
- Media: multiple images with ordering, alt text and a variant-to-image map.
- Bulk operations: update price, tax class, category, status or attributes across a selection, as a previewed,
  rollbackable job.
- Import and export with a column mapper, duplicate detection, dry-run preview and a per-row error report.
- Variant model: a product may have variants (size, grade, colour), each with its own codes and price.

**Screens.** SCR-CAT-LIST, SCR-PRODUCT-NEW, SCR-PRODUCT-DETAIL, SCR-PRODUCT-PRICES, SCR-PRODUCT-FITMENT,
SCR-PRODUCT-MEDIA, SCR-CAT-IMPORT, SCR-SUBSTITUTES.

**Identifiers.** FR-CAT-01 to FR-CAT-12.

**What a product record carries.** Code and name, including an Urdu name where the business uses one; category,
subcategory, brand, part type, make, model, year range, engine and chassis information; unit, pack size and conversion;
the primary barcode and any additional barcodes; retail, wholesale, minimum and customer-specific prices; tax information;
minimum stock and reorder level; main supplier and purchase-price history; rack, shelf, bin and default location; an image
and gallery; serial-number or expiry tracking flags; warranty, country of origin, weight and notes where they apply;
bundle or service type; discount permission, favourite marker and custom fields. Fields that do not apply to the item are
hidden rather than shown empty, and the form's sections follow the way a counter assistant or a buyer actually describes a
part: what it is, what it fits, what it costs, where it sits, and what it is linked to.

**Price levels and price history.** A product can carry multiple price levels for retail, wholesale, customer type and
quantity; quantity breaks such as a different rate from ten units; valid-from and valid-to dates for temporary prices; a
price history that shows earlier values and who changed them; and, for permitted users, a comparison with the latest
purchase rate. The product screen does not compute a price of its own. It displays what the pricing engine resolves and
links to the calculation trace that explains it (Part 7.22).

**Management tools, stated plainly.** Product import begins with a sample spreadsheet, previews the file, and then reports
which rows will be created, updated, skipped or rejected, with a plain-language reason per rejected row. Duplicate
detection compares candidate products on code, name, brand and fitment side by side before a merge, and a merge preserves
both histories rather than discarding one. A product code can be changed safely: the old code remains resolvable as a
former code and related records remain connected. Labels can be printed from a selection. Bulk edits to price, status or
allowed fields run as a previewed job. Custom fields can be placed on the form, the list, the POS or their own tab.

**Example — one part, four ways to find it.** A customer asks for a front brake pad for a 2016 Toyota Corolla. The
counter assistant can search by the part number, scan the old box's barcode, browse vehicle make, model and year, or open
the product and choose an approved substitute because the exact grade is out of stock. All four paths lead to the same
product record; the substitute is offered with its confidence and source, and the sale records that the customer accepted
the substitute rather than the original part.

### 7.6 Inventory, warehouses and stock control

**Purpose.** Stock that can be trusted, at a location, with a history that explains every unit.

**Requirements**

- PRD-INV Multi-warehouse and multi-bin: locations, bins, quotas by location, and a per-item default location.
- Stock movements from documents only: receipt, sale, return, transfer, adjustment, count, consumption, production-style
  conversion where configured. No free-text stock editing.
- Transfers: request, approve, dispatch, in-transit, receive, with variance handling.
- Stock counts: full or cycle, by category, location or item; blind count option; review; posting with an adjustment
  document and a reason.
- Availability that distinguishes on-hand, reserved, in-transit, committed to a demand, and available-to-promise.
- Replenishment: minimum and maximum per item per location, reorder point by velocity, suggested purchase quantity,
  and a one-click path to a draft purchase order.
- Batch and expiry with FEFO selection, near-expiry alerting, quarantine and destruction records.
- Valuation per the approved method (weighted moving average), with cost layers for traceable items, and a valuation
  report reconciled to the ledger.
- Dead stock, slow movers, ageing and a stock health report.
- Consignment stock at a salesman or a customer site, tracked as a location, not as a loan note.
- Negative stock policy enforced at the point of posting, with a permissioned exception and a reason.

**Screens.** SCR-INV, SCR-INV-STOCK, SCR-INV-MOVES, SCR-TRANSFER, SCR-COUNT, SCR-COUNT-ENTRY, SCR-BATCH,
SCR-EXPIRY, SCR-REPLENISH.

**Identifiers.** FR-INV-01 to FR-INV-12; gap findings G-01, G-05.

**What the stock screens show.** The stock overview lists each product at each location with available quantity, low or
out-of-stock status, average cost where permitted, reorder level, rack and bin, and last count date, filterable by branch,
warehouse, category, low-stock-only, zero-stock and product. The movement history shows date, product, location, quantity
in, quantity out, running balance, reference, user and notes; the reference opens the sale, goods receipt, transfer or
adjustment that caused it. No movement exists without a document, and no screen offers a free-text quantity field that
silently changes stock.

**Transfers, adjustments and counts.** A transfer names its source and destination, moves through draft, approved,
in-transit, received and cancelled, and lets the receiving user confirm what actually arrived, including a partial
difference and a note. An adjustment states its reason, compares system quantity with counted quantity, shows the value
difference before posting, and can be reversed only by an authorised user. A count sheet can cover a whole warehouse,
selected bins, a category or selected products; it can be assigned to a staff member; it can be blind, so the counter does
not see the expected figure; and a manager reviews variances before anything is posted.

**Bins, lots, expiry and put-away.** Warehouses contain racks, shelves and bins with capacity and current contents, and
stock can be moved between bins without changing its owner or its value. Where an item is batch-, lot- or serial-tracked,
receipts capture the batch, manufacturing and expiry dates, the system warns before expiry and names the affected stock,
and selecting stock for a sale follows first-expired-first-out unless a supervisor overrides it. After goods are received,
a put-away workflow says where each line should go.

**The warehouse app.** It is deliberately narrow: receive goods, put stock away, count stock, transfer between bins, view
purchase orders and perform audits, all by scanning. A warehouse user should not have to learn the full ERP to do a
receipt.

**Example — the count that finds a problem.** A cycle count covers the brake-pad bins. The counter scans each bin and
enters the quantity without seeing the expected figure. The system then shows six counted against eight expected, a
shortfall of two, and the value of the difference where the reviewer is permitted to see cost. The manager checks the
movement history, finds no matching sale or transfer, and posts an adjustment with the reason "count variance — investigation
opened". Stock becomes six, the ledger receives the adjustment entry, and the count retains the reviewer's name.

### 7.7 Purchasing, suppliers and goods receiving

**Purpose.** Buy the right quantity at the right cost, receive it accurately, and know when a supplier failed.

**Requirements**

- Purchase requisition, purchase order, approval by value threshold, and a send-to-supplier step.
- Supplier records with terms, lead time, minimum order, currency, payment terms, tax details and performance history.
- PO lines may be created manually, from a customer demand, from a replenishment suggestion, or from an AI-suggested
  draft that a human must approve (Part 7.18).
- The PO screen shows the supplier's related customer demands, so a buyer sees committed demand while ordering.
- GRN loaded from the PO: receive all, some or over, with a discrepancy path for short delivery, damage, wrong item and
  wrong price.
- Partial receipts accumulate against the PO; the PO closes only when the buyer accepts the shortfall.
- Landed cost: freight, duty, clearing and other charges allocated by value, quantity or weight, feeding item cost.
- Supplier returns and debit notes.
- Supplier shortage intelligence: which supplier usually has this item, at what price and lead time, based on recorded
  history — presented as a suggestion with its confidence and its source, never as a fact.
- Supplier portal: the supplier confirms, updates and invoices against a PO in their own restricted view.

**Screens.** SCR-PUR, SCR-PO-NEW, SCR-PO-DETAIL, SCR-GRN, SCR-GRN-DISCREPANCY, SCR-SUPPLIER, SCR-SUPPLIER-PORTAL,
SCR-LANDED-COST.

**Identifiers.** FR-PUR-01 to FR-PUR-12.

**What the buyer sees.** The purchase order list shows PO number, date, supplier, branch, expected date, status, total,
item count and received quantity. The PO itself carries multiple products with quantity, unit, rate, tax, discount and the
expected retail or wholesale price; the last purchase rate and the change since it; the supplier's payment terms,
outstanding balance and any budget limit; and ordered, received and remaining quantities per line. Creating, editing,
duplicating, approving, printing and sharing are separate permissions, and the screen explains a refused action rather than
disabling it silently.

**Receiving, in detail.** A goods receipt is created from an approved PO, or as a separate receipt where the business
permits it. It loads the PO lines, then records the supplier's invoice number and date, received quantities, rates, tax,
discount, freight, and expiry or serial information where the item requires it. Ordered against received is visible on
every line. Freight can be distributed across the received goods by value, quantity or weight, and the resulting landed
cost is shown before posting. An authorised user decides whether the received rate updates the product's cost price. Labels
can be printed immediately after receiving.

**When the delivery is wrong.** A short delivery, a damaged item, a wrong item or a wrong price each has its own
discrepancy path, so the receipt records what happened instead of forcing a false full receipt. The PO remains partly
received until the buyer accepts the shortfall or the supplier delivers the balance. A purchase return is created against
the receipt or the PO, and states the products, quantities, reason, value, stock effect and supplier-account effect.

**Supplier comparison and assistance.** For a given product the buyer can compare suppliers on last rate, average rate,
recorded availability, delivery history and pending orders, and see the price movement over time. Where the business has
enabled it, the assistant may suggest a supplier and a draft purchase order, with its reasons and the records behind them;
a human reviews and approves the draft before it is sent or posted.

**Example — the tyre order that splits.** A supplier confirms forty tyres but delivers twenty-five. The GRN records
twenty-five received and the discrepancy "short delivery — balance promised Friday". The PO stays partly received, the
customer demands linked to those tyres remain visible on the PO screen, and the buyer can see which waiting customers are
affected. On Friday the second receipt closes the PO; the freight from both deliveries is allocated across the tyres, and
the landed cost per tyre is the figure used when the tyre is sold.

### 7.8 Customers, CRM, quotations and tasks

**Purpose.** Know who buys, what they owe, what they asked for, and what was promised.

**Requirements**

- Customer master: type (retail, wholesale, credit, walk-in), contacts, addresses with geocoding, credit limit and terms,
  price list assignment, tax details, and a per-customer statement.
- Credit control: limit, current balance, ageing, blocked status, over-limit approval, and a visible reason on the POS.
- Customer hierarchy for chain accounts, and a route assignment for field customers.
- CRM: leads, contacts, deals with stages and values, activity history, and conversion to a customer.
- Quotations attached to a deal or a customer.
- Tasks and reminders: assignee, due date, priority, linked record, reminder channel, and completion notes.
- Duplicate detection at creation by phone, name and address, with a merge path that preserves both histories.
- Customer portal view of their own orders, invoices, statements, demands and support cases.

**Screens.** SCR-CUS-LIST, SCR-CUS-DETAIL, SCR-CUS-NEW, SCR-CRM, SCR-DEAL, SCR-TASK, SCR-STATEMENT, SCR-CREDIT.

**Identifiers.** FR-CUS-01 to FR-CUS-10, FR-CRM-01 to FR-CRM-07, FR-TSK-01 to FR-TSK-05.

**The customer list and profile.** The list shows code, name, phone, address, customer type, assigned salesperson,
balance, credit limit, credit days, price level, membership and points, and status — each according to permission. The
profile is organised into tabs rather than one long form: basic details and contacts; balance and credit; ledger with a
running balance; sales and invoices; payments and returns; demands and orders; visits and follow-ups; loyalty and
membership; and notes, attachments and activity history. Every row that names a document opens that document, and every
document opens the customer again.

**Types, pricing and credit.** Customer types — retail, wholesale, dealer, credit, walk-in, or any group the business
defines — can set the price level, the default discount and the credit limit. An individual customer may override those
defaults where the user is authorised. Credit is stated rather than discovered: the limit, the current balance and the
available credit are visible before a sale is started, an order or sale that would exceed the limit warns before posting,
overdue balances are aged by credit days, and a supervisor can approve an exception with a reason that remains on the
record. A blocked customer can still be served for cash where policy allows, and the POS says why the account is blocked.

**Import, duplicates and merging.** Customer and supplier import follows the same discipline as product import: a sample
file, a preview, matching by phone or code, an explicit choice between insert and update, duplicate warnings, row-level
errors in plain language, and a completion report. Duplicate detection at manual creation compares phone, name and address;
a merge keeps both histories, both ledgers and both sets of documents under one surviving record.

**CRM, deals and tasks.** A lead has a source, a contact, an owner, a stage and a next action. The pipeline shows leads by
stage with their value and age, and a stage change can require a note. A deal carries a value, an expected close date, a
probability, linked quotations and an activity history, and converts to a customer without re-keying. A task has an
assignee, a due date, a priority, a linked record and a reminder channel; completing it records a note, and an overdue task
appears in the owner's "what needs attention" view rather than only in the task list.

**Example — the credit sale that was almost a bad debt.** A workshop with a 50,000 limit and 44,000 outstanding asks for
a 9,000 part on credit. The POS shows the balance, the limit and the resulting 53,000 exposure, and warns before the sale
is completed. The cashier cannot approve the excess; the supervisor can, with a reason. The approval, the reason and the
supervisor's name are attached to the invoice, and the customer's ageing now shows the exposure honestly.

### 7.9 Customer demand — the complete operational workflow

**Purpose.** A customer asks for something that is not in stock. Today that request dies in a notebook and the customer
is never told. This module exists so that every request has an owner, a state and an outcome.

The original specification is 173 lines and thirteen sub-workflows. All thirteen are retained:

| Sub-workflow | Requirement |
| --- | --- |
| 46.1 Demand dashboard | counts by state, ageing, promises due today, overdue arrivals, unassigned |
| 46.2 Demand list | filters by customer, product, salesman, state, age, supplier; saved views |
| 46.3 Demand detail | the request, the customer, the conversation, linked quotations, POs, GRNs, sales, and the full history |
| 46.4 Suggested states | open, assigned, sourcing, ordered, partially arrived, arrived, fulfilled, cannot arrange, cancelled, expired |
| 46.5 State-aware actions | only the actions valid for the current state are offered, with the reason others are not |
| 46.6 Contextual action contract | every action states what it needs, what it will do, and what it will notify |
| 46.7 Find it workflow | search own stock, other branches, substitutes, and supplier availability, recording each attempt |
| 46.8 Order it workflow | create a purchase draft or PO from the demand, with the expected date and the customer promise |
| 46.9 Arrival workflow | receive, reserve for the demand, notify the customer, hold for a period, then release |
| 46.10 Cannot arrange workflow | record why, offer alternatives, notify the customer, close with dignity and a reason |
| 46.11 Customer communication | promise date, arrival alert, expiry warning, refusal notice, all through the message centre with a template |
| 46.12 Sold and fulfilment | convert to a sale at the counter or on the route, with the demand linked to the invoice |
| 46.13 What to do today | a work queue per user: promises due, awaiting customer decision, expiring holds |

Additional rules: a demand never blocks a sale to another customer but is shown, with the ability to override and record
who took the stock and why; reserved stock is visible as reserved everywhere; and the reservation expires by policy so
stock is not held forever.

**Screens.** SCR-DEM-DASH, SCR-DEM-LIST, SCR-DEM-DETAIL, SCR-DEM-NEW, SCR-DEM-FIND, SCR-DEM-ARRIVE,
SCR-DEM-CANNOT, SCR-DEM-TODAY.

**Identifiers.** FR-DEM-01 to FR-DEM-15.

### 7.10 Field sales, routes, visits and collections

**Purpose.** A salesman's day executed and evidenced: which shops, in what order, what was sold, what was collected,
what was promised.

**Requirements**

- Routes and route plans per day, with an ordered visit list and an optimised option.
- Visit check-in and check-out with position, time and a proof record; the visit cannot be completed without the
  required fields.
- Order taking offline with the customer's price list, credit position and outstanding demands visible.
- Consignment stock issued to the salesman, sold from the van, reconciled at day end with a variance and a reason.
- Collections against invoices, with cash, cheque, wallet and transfer, a receipt, and a same-day deposit record.
- Recovery workflow for overdue accounts: promise-to-pay, partial payment, escalation, and a visit trail.
- Day-end reconciliation: stock returned, cash remitted, orders taken, visits completed, and a summary the supervisor
  signs off.
- Route performance reporting: strike rate, average order, collections, new customers, coverage.

**Screens.** SCR-FLD-TODAY, SCR-FLD-ROUTE, SCR-FLD-VISIT, SCR-FLD-ORDER, SCR-FLD-COLLECT, SCR-FLD-CONSIGN,
SCR-FLD-DAYEND.

**Identifiers.** FR-FLD-01 to FR-FLD-09.

**The salesman's home.** The field home answers four questions before the first call: which shops today, in what order,
what each shop owes, and what each shop asked for last time. It shows the route plan, the customer list with the last
visit and the outstanding balance, assigned stock, orders taken, collections due, targets and personal performance. It
works from the local data package, because the areas where these visits happen are exactly where the signal is weakest.

**Routes and visits, as recorded.** A route groups customers by area, day, target and salesperson. A visit records its
purpose, outcome, order value, collection amount, follow-up date and notes, and keeps a check-in and check-out with
position and time where tracking is enabled. Completed and missed visits are both visible, because a missed visit is
information. Maps assist the route; they never make a visit impossible when the map is unavailable.

**Consignment and day-end.** Stock issued to a salesman is a location he carries, not a loan note: a consignment issue,
sales from it, returns of unsold stock and a settlement are all recorded against him. At day end the system compares stock
and cash expected with stock and cash counted, shows shortages and excesses, and links each difference to the issue, sale,
return or payment that explains it. The supervisor signs off the day.

**Example — the van that ends short.** A salesman starts with 40 units and 12,000 rupees of collections expected. At
day end he returns 6 units and remits 11,400. The system shows two units unaccounted for and 600 rupees short, links the
600 to an unpaid invoice he recorded, and opens a variance with a reason. The supervisor can accept the explanation or
escalate it; either way the day closes with a record rather than a verbal agreement.

### 7.11 Delivery and drivers

**Purpose.** Get the goods there, prove it, and tell the customer when.

**Requirements**

- Delivery assignment from a sale or an order, with a manifest and a sequence.
- Driver view: today's stops, address, contact, contents, notes, a navigate action, and an arrival confirmation with
  position, signature or photo.
- Status flow: assigned, picked up, in transit, delivered, partially delivered, failed with reason, returned.
- Proof of delivery: signature, photo, OTP or a geofenced confirmation, per policy.
- Live position on the dispatch map (Part 7.23), with ETA that states whether it is traffic-aware.
- Failed delivery handling: reschedule, return to warehouse, customer contact, and the effect on the invoice or order.
- Cash on delivery collection integrated with the cash session of the driver.

**Screens.** SCR-DELIVERY-BOARD, SCR-DELIVERY-DETAIL, SCR-DRIVER-TODAY, SCR-DRIVER-STOP, SCR-DRIVER-POD.

**Identifiers.** FR-FLD-09; FR-OFF-01 to FR-OFF-15 where delivery runs offline.

**What the board and the driver see.** The delivery board groups the day's work by route, driver and status, and shows
what is late, what is unassigned and what failed. Each delivery carries its source sale or order, the customer's address
and contact, the contents, any handling note, the promised window and the assigned driver. The driver's view is a
sequence of stops rather than a list of records: address, contact, contents, note, a navigate action, and a large
confirmation control. It works offline and queues the confirmation until the device reconnects.

**Proof, failure and cash.** Proof of delivery is a signature, a photograph, an OTP or a geofenced confirmation, according
to the business's policy; the proof is attached to the delivery and visible from the invoice. A failed delivery is a
recorded outcome with a reason — customer absent, refused, wrong address, damaged — and leads to a reschedule, a return to
the warehouse, a customer contact, or a credit note, not to an invoice that quietly stays "in transit". Cash collected on
delivery joins the driver's cash session and is reconciled at day end like any other tender.

**Example — the stop that moves.** A customer calls at 10 a.m. to say the shop will close at noon. Dispatch reorders the
driver's remaining stops, and the board shows the affected customers and their revised windows. The driver's device
receives the new sequence, the customer receives a message with the new estimate, and the ETA states whether it accounts
for live traffic or is a simple distance estimate. When the delivery is signed for, the proof appears on the invoice before
the driver has left the street.

### 7.12 Payments, expenses, cash sessions and wallets

**Purpose.** Every rupee in and out accounted for, with a document behind it.

**Requirements**

- Payment methods configured per tenant, each with a provider adapter or a manual mode.
- Payment intents for card and wallet providers, with a state machine and a reconciliation step; a payment is never
  marked settled without a provider confirmation or an explicit manual override with a reason.
- Cash sessions per till and per user: open with a float, cash in and out, count, variance, close, and a supervisor
  review above a threshold.
- Expenses with category, receipt attachment, approval flow and payment method.
- Customer wallets and advance payments, with a ledger and a spend-down path.
- Supplier payments, partial payments and payment allocation across invoices.
- Cheque management: received, deposited, cleared, bounced, with the accounting consequences of each.
- Reconciliation workspace: provider settlement file against recorded payments, with unmatched items queued.

**Screens.** SCR-PAY, SCR-PAY-INTENT, SCR-CASH, SCR-CASH-COUNT, SCR-EXPENSE, SCR-WALLET, SCR-RECON.

**Identifiers.** FR-PAY-01 to FR-PAY-10.

**What a payment record states.** Voucher number, date, party, amount, method, reference, branch, cash session, status,
fees, settlement date, and the sale or purchase it settles. A receipt and a payment use the same shape, because a customer
paying the business and the business paying a supplier are the same accounting event in opposite directions. The amount is
allocated across one or more invoices, and the allocation is visible on every invoice it touches.

**Method-specific fields, never a generic form.** Cheque: bank, cheque number, cheque date, clearing date and bounce
charges. Wallet: provider, mobile number, transaction reference, fees and status. Card: last four digits and the approval
or reference code. Bank transfer: bank, account reference and transaction details. RAAST: the payment reference. The form
shows only the fields the chosen method requires, and it changes when the method changes without losing what has already
been entered.

**Status, follow-up and the cash session.** A payment is pending, cleared, bounced or failed, and pending cheques and
transactions awaiting confirmation have their own list and their own follow-up. Clear, bounce, approve and void are
separate permissions. A cash session opens with a float, includes sales, receipts and expenses, closes with a counted
amount, shows the difference, and asks for an explanation when the difference exceeds the configured threshold. The day
report states opening cash, sales, expenses, the payment-method summary, the closing amount and the variance.

**Provider screens and reconciliation.** Each enabled payment provider has setup, connection status, a test action,
transaction history, fees, settlement details and error information, covering Easypaisa, JazzCash, RAAST and available
bank or card services, plus optional international providers where the business may lawfully use them. The reconciliation
workspace compares the provider's settlement file with recorded payments and queues unmatched items for a human, because a
provider's total and the ERP's total disagreeing is a fact to investigate, not a rounding difference to absorb.

**Example — the cheque that bounces.** A customer pays a 120,000 invoice by cheque. The payment is recorded as pending
with the bank and cheque number, and the invoice shows the amount as received but not cleared. Three days later the bank
returns it. The bounce is recorded against the same payment, with the bank's charge, the invoice returns to due, the
customer's ageing updates, and the accounting entries reverse automatically. The customer's statement shows the sequence
honestly rather than pretending the cheque never happened.

### 7.13 Accounting and financial control

**Purpose.** The ERP must produce books an accountant accepts, without becoming an accounting package.

**Requirements**

- Chart of accounts configurable per tenant, with a locked default mapping from document types to accounts.
- Automatic journals from sales, purchases, returns, payments, expenses, stock adjustments and production conversions,
  each with a drill-through to the source document.
- Period control: a period can be closed; posting into a closed period is refused, and reopening requires a permission
  and an audit record.
- Bank and cash accounts with a reconciliation statement.
- Receivables and payables ageing by customer and supplier, with statements.
- Tax ledger with input and output tax per rate, and a return-ready summary per jurisdiction.
- Trial balance, profit and loss, balance sheet and cash flow — each reconciling to the sub-ledgers.
- Cost centres and projects as an optional dimension.
- Multi-branch consolidation.
- No free-form journal editing of a posted document; corrections are reversing entries.

**Rules.** Rounding is applied once, at invoice level, with a visible rounding line (G-03). One base currency, optional
document currency with a stored rate (G-04). Inventory valuation must agree with the accounting value at every period
end; a difference is an incident, not a rounding noise.

**Screens.** SCR-ACC-COA, SCR-JOURNAL, SCR-LEDGER, SCR-AGEING, SCR-TAX-LEDGER, SCR-PERIOD, SCR-FIN-REPORTS.

**Identifiers.** FR-ACC-01 to FR-ACC-08; gap findings G-01, G-06.

**The chart of accounts.** Every account states its code, name, group, type, parent, opening balance, current balance and
active status. Cash, bank, asset, liability, income, expense and equity accounts are all supported, and an account's detail
shows its ledger and its child accounts. The chart is configurable, but the mapping from document type to account is
locked by default so that a sale cannot quietly post to a different revenue account because someone edited a dropdown.

**Journals and books.** A journal voucher carries date, type, reference, branch, narration and lines; debit and credit
totals are shown together, and an imbalance is stated plainly rather than allowing a save. Draft, posted and
void-or-reversed are distinct states. Where a journal came from a sale, purchase, payment or expense, it links back to that
document. The books include the account ledger, party ledger, cash book, bank book and day book, each showing date,
reference, description, debit, credit and running balance.

**Statements and reconciliation.** The trial balance, profit and loss, balance sheet, cash and bank summary, stock
valuation and branch-wise views all drill from a total into the accounts and transactions that make it. Bank reconciliation
imports a statement where the bank supports it, compares statement lines with recorded receipts and payments, suggests
matches with a confidence, allows manual matching, marks cleared items, and shows unmatched lines and progress. Nothing is
forced to reconcile: an unexplained difference stays visible.

**Example — the total that did not agree.** The stock valuation report and the inventory control account differ by 4,320.
The accountant drills from the balance-sheet figure to the account ledger, then to the stock adjustment that created it,
and finds an adjustment posted after the period-end valuation was run. The period is still open, so the valuation is rerun
and the difference disappears; had the period been closed, the correction would be a new entry in the open period with the
reason recorded. The system never adjusts the reconciliation total to make it agree.

### 7.14 Reports and the report builder

**Purpose.** Answer questions without a developer.

**Requirements**

- A report catalogue organised by domain: sales, purchases, stock, customers, suppliers, finance, tax, field, channels,
  staff, audit.
- Each report declares its parameters, its permissions, its source tables and its export formats.
- The report builder supports joining a declared set of sources, choosing columns, filters, groupings, aggregates,
  sorting, and a chart or table presentation.
- Saved reports, shared reports, scheduled delivery by email or message, and a subscription list.
- Drill-through from every aggregate to the records behind it, subject to permission.
- Report runs are recorded: who ran what, with which filters, and how long it took, so a heavy report can be found and
  fixed rather than tolerated.

**Screens.** SCR-RPT, SCR-RPT-RUN, SCR-REPORT-BUILDER, SCR-RPT-SCHEDULE.

**Identifiers.** FR-RPT-01 to FR-RPT-06.

**The report catalogue.** Reports are grouped the way the business thinks: sales; sales by product and category; profit;
returns; stock movement; stock valuation; low stock; purchases; supplier performance; customer balances; receivables;
payables; payments; expenses; cash book; salesperson performance; visits; demands; and accounting. A report states its
parameters, the permission required, the sources it reads and the formats it exports, so a user knows before running it
whether it will answer the question.

**Controls that are the same everywhere.** A report has a date range and branch filter, the relevant product, category,
customer, supplier, salesperson and status filters, and the actions Run, Clear, Save View, Export CSV or PDF, Print and
Share. Results can show or hide columns, save a layout, and expand grouped sections — category, then products, then the
transactions that make the number. Charts and totals drill through to the records behind them, subject to permission.

**Flexible reports without a second product.** Authorised users can choose columns, groupings, filters, sorting and summary
values from a declared set of sources, and reset to the default view when an experiment goes wrong. The builder does not
permit arbitrary SQL, and a saved report does not silently change meaning when a column is renamed; the definition is
versioned and the change is shown.

**Example — the question asked on a Monday.** The owner wants to know why receivables rose last month. The ageing report
shows the total and the movement; drilling into the increase opens the customers responsible; drilling into one customer
opens the invoices and the payment history; the last column shows the days since the last payment. The answer is three
invoices from two workshops, and the report can be saved as "Receivables over 30 days — Main Branch" for the next Monday.

### 7.15 Printing, labels, barcodes and the document designer

**Purpose.** The paper a customer, a supplier or an inspector takes away must be right the first time.

**Requirements**

- A template designer for invoices, receipts, quotations, delivery notes, purchase orders, GRNs, statements and labels,
  with a configurable header, footer, logo, terms, signature blocks and language.
- Multiple templates per document type, with a default per branch and per channel, and a per-customer override.
- Label printing: product label, shelf label, batch label, barcode and QR generation, with size and content presets.
- Barcode symbologies required: Code 128, EAN-13, UPC-A, QR, and DataMatrix for regulated goods.
- Print preview that matches the paper, including the printer's margins and a test page.
- Reprints labelled as copies with a counter; a duplicate original is never silently printed.
- A document can be printed in Urdu, English or both.
- The template designer is declarative: no arbitrary code, no scripting, no admin-reachable execution (D-39).

**Screens.** SCR-PRN-DESIGNER, SCR-PRN-TEMPLATES, SCR-PRN-LABEL, SCR-PRN-PREVIEW.

**Identifiers.** FR-PRN-01 to FR-PRN-06.

**Templates that match the paper.** Ready-made templates cover A4 invoices and reports, thermal receipts at the common
shop widths, barcode-printer labels, and product stickers and QR labels. A custom template starts from one of these. The
designer exposes the fields that may appear — business details, customer details, invoice number, product lines, price,
discount, tax, totals, payment details, signature, barcode and QR — and the preview updates as the title, logo, paper size,
font size, margins, tax display, footer or terms change. The preview shows the printer's margins and offers a test page,
because the commonest printing failure is a layout that looks correct on screen and clips on the device.

**Printing, copies and sharing.** Print, PDF download and share sit beside the preview, so the user sees the result before
committing paper. A reprint is marked as a copy and increments a counter; a duplicate original is never printed silently.
A document can be produced in Urdu, English or both, and the reader's language governs the printed copy rather than the
operator's interface language.

**Example — the receipt that fits the printer.** A shop buys a 58 mm thermal printer. The cashier selects the thermal
template, sees the preview reflow to the narrower paper, notices that the item name column is truncating, shortens the
printed product name field rather than the product record, prints a test page, and only then prints a real receipt. The
product record is unchanged; the template is versioned and can be rolled back.

### 7.16 Documents, attachments and document intelligence

**Purpose.** One place for every file the business touches, with a lifecycle, and the ability to turn a photographed
invoice into data.

**Requirements**

- A document hub with folders, tags, links to records, versioning, preview, and permission per folder.
- Upload from device, camera, scanner or the messaging channel; automatic OCR text extraction where enabled.
- Document intelligence: extract supplier, date, number, lines and totals from a purchase invoice or a prescription,
  present the extraction with confidence per field, and require human confirmation before it becomes data.
- Every extraction keeps the original file, the extracted text, the model or provider used, and the confirmation record.
- Retention and legal hold per document type, aligned with the jurisdiction rule set.
- Storage provider is configurable: local, object storage, or an external drive adapter, with a per-tenant quota.
- Virus scanning on upload where the host permits it; otherwise a documented accepted risk with an approval step.

**Screens.** SCR-DOC-HUB, SCR-DOC-DETAIL, SCR-DOC-UPLOAD, SCR-OCR-REVIEW, SCR-DOC-STORAGE.

**Identifiers.** FR-DOC-01 to FR-DOC-08; FR-COLLAB-01 to FR-COLLAB-08 for the contextual entry points.

**Documents are capabilities, not a destination.** `§7.16` specifies the hub, and a hub alone fails the way the operator actually works: the bill is in the hand, the invoice is on the screen, and the question is about that row. Three rules therefore apply beyond the hub.

- **Capture from anywhere a document is relevant.** A camera or file capture is available from the AI chat, from any record, from a conversation, and from the counter — not only from the document hub. A document captured in context is automatically linked to that context (the record, the conversation, the supplier) before it is filed.
- **AI chat accepts a document.** A user can attach or photograph a document **inside a conversation with the assistant** and ask about it: "what does this bill total?", "does this match PO-0912?", "extract the lines". The extraction follows `§7.18.4` — a table, confidence per field, and a draft, never a silent write.
- **Every extraction states what produced it**, and that record travels with the document wherever it is later viewed.

**The document centre.** A searchable place for invoices, receipts, labels, exports, uploaded files and other business
documents, showing document type, reference, the customer, product or order it relates to, date, creator and available
actions. Open, preview, upload, download, print, copy link and share are permissioned separately. Files can be organised
into business folders, tagged, versioned and linked to records, and each folder can carry its own access rule.

**Upload, read and confirm.** A user can upload a supplier bill, a photograph, a spreadsheet or a supported document from
a device, a camera, a scanner or a messaging channel. Where OCR or document intelligence is enabled, the system proposes
the supplier, date, number, lines and totals, shows a confidence per field, and prepares a draft form. The user reviews and
corrects every field before it becomes data. The original file, the extracted text, the model or provider used and the
confirmation record are all retained, so a disputed extraction can be explained later.

**Codes that resolve, not just scan.** Barcodes and QR codes can be generated for products, invoices, customers, suppliers
and documents. Scanning with a camera or a hardware scanner opens the matching record and the correct screen for the
current context; a manual code-entry fallback exists where a camera is unavailable; and a label shows a readable value and
a preview before printing. Scanning an invoice QR opens that invoice; scanning a product label opens the product detail or
the stock action the user is permitted to take.

**Example — the supplier bill that becomes a purchase invoice.** A pile of twenty supplier bills arrives. The clerk
photographs each one. The system extracts the supplier, invoice number, date and total, matches the supplier to an existing
record, and flags one bill whose total does not match the sum of its lines. The clerk corrects that line, confirms the
rest, and the bills become draft supplier invoices with the images attached. The one that could not be matched stays in a
review queue with its reason, rather than being posted with a guessed supplier.

### 7.17 Messaging, notifications and customer support

**Purpose.** Reach the customer on the channel they actually read, and never lose a complaint.

**Requirements**

- Channels: in-app notification, SMS, WhatsApp-style message provider, email, and push. Each is a configured provider,
  not a hardcoded integration.
- Templates with variables, language variants, approval state and a test send.
- Triggered messages: invoice copy, payment receipt, demand promise, arrival alert, delivery on the way, statement,
  reminder, campaign, support reply.
- Consent and opt-out per customer and per channel, honoured by every send, enforced server-side.
- Notification preferences per user: types, priority floor, quiet hours, digest versus immediate, channel.
- A single notification record with delivery status per channel and a retry path.
- Deduplication so a repeated event does not spam a customer.
- Support cases: new, assigned, in progress, resolved, closed; with SLA timers, escalation, internal notes, customer-
  visible replies and a satisfaction capture.
- Live assistant for staff: a supervisor can join a counter session or a call to help, with the session recorded.
- Quotas and a usage ledger per provider, with cost visibility (Part 7.24).

**Screens.** SCR-MSG-CENTRE, SCR-MSG-COMPOSE, SCR-MSG-TEMPLATES, SCR-MSG-PREFS, SCR-CASE, SCR-CASE-DETAIL,
SCR-LIVE-HELP.

**Identifiers.** FR-MSG-01 to FR-MSG-08, FR-NOT-01 to FR-NOT-06, FR-COLLAB-01 to FR-COLLAB-08.

**One connected inbox.** The messaging centre holds customer conversations and internal team conversations, one-to-one
and group where permitted, with attachments, images, document sharing, mentions, unread counts and conversation search.
A conversation links to the customer, order, invoice, demand or complaint it concerns, so the reply is written with the
facts in view. Role-based access and conversation ownership decide who may see and answer.

**The support workspace.** Support staff get a focused inbox for complaints, order questions, delivery questions and
product demands, with the conversation beside the customer and order information. Assignment, priority, internal notes,
status changes and follow-up reminders are part of the record. An SLA timer states when a case is due and when it has
breached, and escalation is a rule rather than a memory. The assistant may suggest a reply, summarise a long conversation
or find the relevant order; a human reviews the draft before it is sent, and an automatic reply is permitted only within
owner-defined rules.

**Notifications that mean something.** In-app notifications cover new orders and demands, low stock and purchase
suggestions, approval requests, payments received or overdue, cheque status changes, complaints and new messages,
delivery and goods-receipt updates, and sync problems or failed actions. The notification centre has read and unread
state, filters and a link to the record; each user can choose which types they receive, subject to business rules that
cannot be switched off, such as a failed financial posting.

**Example — one complaint, three records.** A customer messages that a part is wrong. The support agent opens the
conversation, sees the order, the invoice and the customer's last three purchases beside it, and creates a return against
the invoice without leaving the conversation. The return reserves the replacement, the customer receives an acknowledgement
in their own language, the case gets an SLA timer, and the conversation, the return and the invoice all point at each
other.

#### 7.17.1 Additional notification channels

The platform supports:

- In-app.
- Push (web and native).
- Email.
- SMS.
- WhatsApp.
- **Webhooks** (for tenant systems).
- **Microsoft Teams** (as a configured provider).
- **Slack** (as a configured provider).
- **Telegram** (as a configured provider).
- **Custom providers** (via the provider registry).

Each is a configured provider, never hardcoded.

### 7.17a Contextual collaboration: the same capabilities, on the record

`§7.17` specifies the messaging centre. Specified only as a destination, it fails the way collaboration always fails in an ERP: the operator sees the problem on the invoice, and reaching a colleague means leaving the invoice, finding the conversation, describing the invoice, and losing the place. **The capability must be present where the work is.**

**The contextual action cluster.** Wherever a record, row, form or section is the subject of work, a single, consistent cluster offers the same set, permissioned individually, and every action opens **in place** — a dock, a sheet or a panel — never a navigation away that loses the operator's position (`Part 6` unsaved-changes rule applies).

| Action | What it does | Permission |
| :--- | :--- | :--- |
| **Ask AI about this** | opens the assistant with the row/record context bound (`§7.18.4b`) | the user's AI permission |
| **Discuss with team** | opens or starts a conversation **linked to this record**, with its facts in view | messaging participation |
| **Mention a colleague** | `@name` insert with notification, seen and unseen state, and a reply prompt | same as discuss |
| **Attach a document** | capture or upload, auto-linked to the record (`§7.16`) | document upload |
| **Create a ticket** | raises a support case pre-filled with this record and its context | case create |
| **Contact the customer** | opens the channel the customer actually reads, with the record's facts available as variables | messaging send |
| **Reference this record** | inserts a stable link that renders as a titled, permission-aware chip in any conversation | messaging send; **the recipient's permission is checked at render time** |

**The six rules.**

1. **One cluster, one position.** The set is identical across surfaces and sits in the same place relative to the record; a screen does not invent a seventh action.
2. **Everything is linked to what it was raised from.** A conversation, ticket, document or message created from a record carries that record's reference, and the record shows what was raised from it — a two-way link, not a one-way note.
3. **A reference never leaks.** A chip resolving to a record the reader may not open renders as "a record you cannot access", never its title or values.
4. **Discussions are permissioned like the record.** A conversation about a cost-margin record is visible only to those who could open that record; the rule is inherited, not separately granted.
5. **In-place, not navigation.** Leaving the record to collaborate is the defect this section exists to prevent.
6. **Unread and unresolved state is visible on the record itself** — a record with an unanswered question shows it, so a question cannot rot unseen.

**Why this is a platform requirement and not a messaging feature.** The owner's list — OCR, upload in chat, mentions, attachments, references, threads, tickets, customer communication — is not a set of destinations. It is the set of things a person needs **while looking at the problem**, and the value disappears if they have to leave the problem to use them.

**Identifiers.** FR-COLLAB-01 to FR-COLLAB-08.

### 7.18 The AI assistant, agents and their governance

**Purpose.** Make the system easier to use and faster to decide with — while never letting a model move money or stock
without a human.

**Requirements**

- An assistant available in every surface, with the current record as context, and with a visible statement of what it
  can see.
- Modes: local, hybrid and cloud, chosen per tenant and per task class, because cost, privacy and latency differ.
- Provider and model registry: multiple providers configured with keys, model lists, cost per unit, and a health check;
  the default is a setting, never a hardcoded vendor.
- Capabilities: search and explain data, draft a quotation or a purchase draft, summarise a customer's history, suggest
  reorder quantities and repeat purchases, extract a document, answer a policy question from the knowledge base, and
  explain a calculated number.
- **Tool governance**: every action the assistant may take is a registered tool with a permission, a risk class, an
  argument schema, and a confirmation requirement. Read tools may run after permission check; write tools require an
  explicit human confirmation showing the exact change.
- Nothing the assistant produces is committed automatically. A draft is a draft, visibly labelled, with the model and
  the prompt recorded.
- Result provenance: which model, which data, which tools, which prompt version, and the cost of the call.
- Knowledge base: uploaded documents chunked, indexed and cited; an answer without a citation in a regulated area is
  refused, not guessed.
- Memory and privacy: conversation retention configurable; a tenant can disable memory entirely; no tenant data trains a
  provider model, stated in the contract and shown in the settings.
- Budget control: a monthly allowance per tenant and per tool, with a hard stop behaviour configured (degrade or block)
  and a warning at a threshold.
- Fallback: if the provider fails, the assistant degrades to search and states that it is degraded.

**Screens.** SCR-AI, SCR-AI-SIDEBAR, SCR-AI-PROVIDERS, SCR-AI-KB, SCR-AI-TOOLS, SCR-AI-USAGE, SCR-AI-REVIEW, SCR-AI-GOVERNANCE, SCR-AI-AUTONOMY-MATRIX.

**Identifiers.** FR-AI-01 to FR-AI-11 (expanded), PRD-AI-008, PRD-AI-009; decisions D-19, D-20.

**The chat workspace.** A conversation list with the ability to start a new conversation; a message area that distinguishes
the user, the assistant and the result of a tool or action; a context panel naming the record or page the assistant is
helping with; suggested questions and actions relevant to that screen; and the actions copy, open linked record and
continue. Voice input and optional spoken responses are available where the device supports them. The assistant is also
present as a sidebar on every screen, so a question about the record in front of the user does not require leaving it.

**Screen-aware help, by example.** At the POS it explains a customer's balance or suggests a discount the user is actually
permitted to give. On a product it highlights low stock, a recent price change or a possible duplicate. On a purchase order
it compares the supplier's rate with previous rates. On the dashboard it explains why sales or profit moved, citing the
records. On a customer it summarises recent purchases, payments, demands and follow-ups. Every answer states which records
it read, and a number it quotes opens the record behind it.

**Business suggestions.** Low-stock and reorder suggestions; demand and fast-selling analysis; supplier and purchase-price
comparison; purchase-order drafts; customer balance and collection reminders; sales and profit explanations; expense and
cash-flow summaries; support-reply drafts; data entry from uploaded documents; and identification of missing or unusual
information. Each suggestion carries its reason and the data behind it, and the user can review, edit, accept or dismiss
it. Accepting a suggestion creates a draft; it never posts a document.

**Modes, providers and safety.** The owner chooses local only, cloud only, local-first-then-cloud, or local business
answers with cloud research when enabled, and the interface states when a feature needs the internet. Provider settings
cover the provider, model, connection details, fallback order, free or paid preference, enabled tools, tool permissions,
connection testing, model discovery, usage and help links, with short descriptions for advanced options. The assistant
obeys the same role and field permissions as the user: it cannot reveal a hidden cost, a margin, a salary, a private
contact or a record the user could not open. Reading, suggesting and preparing a change are visibly different states, an
important change needs explicit confirmation unless the owner has enabled a narrowly defined safe automatic rule, and every
AI-made change appears in the same audit history as a human one.

**Memory and privacy.** Conversation retention is configurable, memory can be disabled entirely, and the settings state
plainly that tenant data is not used to train a provider's model. The provider disclosure names what leaves the building
and for which task class.

**Example — the question a buyer actually asks.** The buyer types: "What did we pay for this oil filter last time, and who
had it?" The assistant identifies the product from the open purchase-order line, returns the last three purchase rates with
supplier names and dates, cites the receipts, and offers a draft purchase order at the best recorded rate. The buyer opens
the receipt behind the rate, corrects the quantity, and approves the draft. The assistant has saved the search; it has not
placed the order.

#### 7.18.1 AI autonomy levels

Every AI capability operates at one of four autonomy levels, configurable per role and per task class:

| Level | Name | What the AI may do |
| --- | --- | --- |
| 0 | View Only | Read data and answer questions. No writes, no drafts. |
| 1 | Suggest | Suggest actions, highlight data, recommend next steps. No drafts saved. |
| 2 | Suggest + Draft | Create draft records (products, listings, messages, reports, POs) that a human must review. |
| 3 | Execute With Approval | Execute approved workflows automatically, with a human confirmation step. |
| 4 | Autonomous On Approved Workflows | Execute pre-approved workflows without human confirmation, within configured limits. |

**Default.** All roles start at Level 1. Level 4 is available only to the owner and only for explicitly approved workflows.

**Per-role configuration.** The owner may set a different level per role and per task class. A cashier may be at Level 1 for pricing but Level 2 for customer messages.

#### 7.18.2 AI permissions (separate from user permissions)

AI permissions are a **separate layer** from user permissions. A user may have `sales.invoice.post` but the AI may not; a user may not have `products.create` but the AI may draft products for the user to approve.

The AI permission matrix is:

- `ai.read.<module>` — the AI may read data from this module (filtered by the user's permissions).
- `ai.suggest.<module>` — the AI may suggest actions in this module.
- `ai.draft.<module>` — the AI may create drafts in this module.
- `ai.execute.<workflow>` — the AI may execute this workflow (with approval).
- `ai.autonomous.<workflow>` — the AI may execute this workflow without approval.

**No AI permission may grant a user permission the user does not have.** The AI cannot see cost data for a cashier who cannot see cost data, even if the AI's own permission allows it.

#### 7.18.3 AI capabilities catalogue

The AI may perform the following capabilities, each governed by the autonomy level and the permission matrix:

- Open drawers and modals (navigation assistance).
- Open screens (deep-link assistance).
- Highlight data (anomaly detection).
- Create draft records (products, listings, marketing content, POs, reports).
- Create images (product images, marketing images, with disclosure).
- Document analysis (OCR, extraction, classification).
- Supplier research (price comparison, availability).
- Price research (market comparison).
- Competitor discovery (catalogue comparison, with terms-of-service compliance).
- Catalog enrichment (descriptions, keywords, attributes).
- Product classification (category, fitment, brand).
- Branding assistance (taglines, marketing copy).
- Workflow recommendations (next steps, approvals due).

Each capability is a registered tool with its own permission, risk class and confirmation policy.

#### 7.18.4 AI response design

AI responses are structured, not free-form:

- Tables with separators and headers for data.
- Icons for status and actions.
- Action buttons for next steps.
- Deep links to specific records.
- Quick-drawer openers for related data.
- Draft messages (WhatsApp, email) with send/copy/print/share buttons.
- Next-question suggestions based on context.
- Citations for every number.

#### 7.18.4a The escalation chain: four steps, an order, and a stop condition

The modes (`§7.18`) say *which* engines exist. They do not say in what order an answer is attempted, what evidence step gathers, or when the chain **stops** rather than escalating. Without that, "local-first-then-cloud" degrades into "cloud, late" and the privacy promise becomes unverifiable.

**The order is fixed and is a setting only in its opt-out, never in its sequence.**

| Step | Name | What it does | What it may not do | Stop condition |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Local offline AI** | answers from the on-device package: cached policy, cached catalogue, cached records, the local knowledge index | reach the network; answer a question about data it does not hold | **stops and answers** when the question is fully answerable from cache, and states the data's age |
| **2** | **ERP database and knowledge base** | queries the live records — document, transaction, stock, credit — and the indexed knowledge sources (`FR-DOC`, `D-20`) | guess a value it did not read; answer without a citation in a regulated area | **stops and answers** when the records themselves answer, with citations per number |
| **3** | **Hybrid search and reasoning** | searches across records, documents, conversations, POs and notes together; ranks, joins and reasons over what it found | invent a record that the search did not return | **stops and answers** when reasoning over retrieved evidence is sufficient, and shows what it read |
| **4** | **Cloud LLM fallback** | only when steps 1–3 cannot answer, or when the task genuinely needs general language ability (drafting, translation, summarising free text) | receive data the tenant's disclosure setting forbids; run when the tenant has set local-only | **the last resort, and it says so** |

**Why this order and not another.** Each step is cheaper, faster, more private and more accurate than the one after it, in that order. Local cache cannot hallucinate a record. A database query returns a fact. Search returns evidence. A cloud model returns language — which is the only one of the four that can be confidently wrong, so it goes last.

**The five rules.**

1. **A step that can answer must answer.** Escalating past a step that could have answered is a defect: it costs money, adds latency and leaks data.
2. **Every escalation is recorded** with the reason the previous step could not answer, and is visible in `SCR-AI-USAGE`.
3. **The interface states which step answered** — "answered from this device, data as of 09:14" versus "answered from your records" versus "general AI". A user can always tell how much to trust the answer (`D-102`).
4. **A tenant may disable steps 3 and 4 entirely**, but may never reorder 1–2.
5. **A step never fabricates what the next step would have supplied.** If step 2 cannot find the supplier's rate, the answer says so — it does not estimate (`TRU-03`).

**The worked example.** *"Why is Inventory Item A delayed?"* — step 1 checks the cached stock position and shows it with its age; step 2 finds no open GRN and no receipt against the PO; step 3 searches the supplier's PO, the last three emails and the delivery note, and finds a documented short-shipment; the answer is that the supplier short-shipped and a balance is outstanding, with the PO, the note and the email as citations. **No cloud call happened**, because step 3 could answer. If the buyer then asks "write a firm but polite follow-up", that is step 4, because drafting language is what a cloud model is for.

#### 7.18.4b The context ladder: what the assistant knows about where you are

The owner requires the assistant to be aware of the screen, the module, the window, the record and **the row**. A record-level assistant answers the wrong line item. The ladder is resolved from narrowest to widest, and the assistant states which rung it used.

| Rung | What it contributes | Example |
| :-: | :--- | :--- |
| **Row** | the line the cursor or focus sits on, and its values | "this line: 4 units of part A, promised 12 Nov" |
| **Record** | the open document and its total context | "PO-0912, 14 lines, supplier Atlas" |
| **Window** | the multi-record workspace in view — a split view, a compare view, two open records side by side | "you are comparing two supplier quotes" |
| **Screen** | the screen and the task it supports | "you are on payment allocation" |
| **Module** | the domain and its rules | "in inventory, valuation is FEFO" |
| **Tenant, role, permissions, surface** | what may be seen and said at all | "this role cannot see cost" |

**Rules.** The narrowest rung that gives a complete answer is the one used, and the answer names it. **A row-level question never receives a record-level answer** — if the assistant cannot identify the row, it asks which one rather than answering about a different one. The permission rung is checked **before** any other rung contributes, so context can never widen what a user may see.

#### 7.18.5 The nine domain agents and where each lives in the work

The product ships **nine named domain agents**. Their presence is not a settings screen: each one must surface inside the module where its decision is made, and each must be independently switchable, explainable and auditable. An agent that exists only in a governance tab does not meet this requirement.

| Agent | Domain | Priority | Where the person meets it | Must never do |
| --- | --- | --- | --- | --- |
| Catalogue & Product Intelligence | Product | High | Product create/edit, catalogue list, fitment tools | Invent a fitment or an OEM cross-reference |
| Inventory & Replenishment | Inventory | High | Stock screens, branch balances, replenishment, transfers | Propose a quantity without stating cover and velocity |
| Procurement & Demand-to-PO | Purchasing | High | Demand centre, low-stock review, PO drafting | Place or submit an order |
| Vendor Performance | Vendor | Medium | Supplier master, supplier bills, PO chase | Score a supplier on insufficient history |
| Marketplace & Portal Readiness | Marketplace | Medium | Catalogue publishing, storefront admin | Publish a listing |
| Order Routing & Fulfilment | Fulfilment | High | Dispatch, order fulfilment, partial-delivery planning | Dispatch without confirmation |
| Credit, Margin & Cashflow Guard | Finance | High | Counter credit check, customer profile, collections | Override its own block; only a human may override |
| Decision Narrative & Executive BI | Reporting | High | Dashboard, report builder | State a cause it cannot cite |
| Policy, RBAC & Data Hygiene | Governance | High | Approvals, master data, permission changes | Change a permission or an approval rule |

**Rules that apply to all nine.** Each agent: (1) works inside its module, not in a separate destination; (2) reads only what the signed-in user is permitted to read, and never sees what that user cannot; (3) explains every recommendation in one sentence citing the records used; (4) shows the data behind a suggestion on request; (5) operates within the autonomy level set for that role and task class (`§7.18.1`); (6) requires human confirmation before any write; (7) records its activity and its outcome in the audit history; (8) is bound by configurable business rules rather than hardcoded thresholds (`§0.3.1`); (9) can be enabled or disabled per tenant without affecting any other agent.

**Presentation rule.** An agent's insight appears as a decision-support element inside the screen — as a recommendation, an exception, or an explanation of a number — never as an unsolicited interruption, and never as a number without its derivation. Where an agent has insufficient data it says so; it never fills the gap with a plausible figure (`§6.1`, "never lie to the user").

#### 7.18.6 The AI Control Centre

The owner governs all nine agents from one surface, which is part of the product and not a demonstration screen. It is a section of the Business Configuration Studio (`§6.7`, section **AI**) and is also reachable directly.

| Control | What the owner sets | Enforcement |
| --- | --- | --- |
| **Activation** | Which of the nine agents are on for this tenant | An inactive agent is absent from every screen and its tools are unavailable to the assistant |
| **Autonomy** | The level per agent, per role, per task class (`§7.18.1`) | Evaluated server-side on every AI call; the client only displays the outcome |
| **Approval requirements** | Which agent outputs need a second approver before a human can act on them | Recorded on the draft; the draft cannot be committed until approved |
| **Operational limits** | Quantity, value and frequency ceilings per agent (for example a maximum draft PO value) | A draft exceeding a limit is refused with the limit named |
| **Permissions** | The `ai.read / suggest / draft / execute / autonomous` matrix (`§7.18.2`) | Never widens a user's own permissions |
| **Budget and models** | Monthly allowance, providers per task class, degradation behaviour at the limit (`§7.18`) | Hard stop or degrade, as configured, with a visible notice |
| **Notifications** | Which agent events notify whom, and through which channel | Uses the notification registry, not a hardcoded recipient |
| **Activity and outcomes** | Every recommendation, its reasoning, who acted on it, and whether it helped | Append-only; exportable; never editable |

**The outcome loop is mandatory.** For each agent the Control Centre reports how many recommendations were made, how many were accepted, how many were rejected, and what changed as a result. An agent whose recommendations are consistently rejected is a configuration problem or a product problem, and the owner must be able to see that rather than guess.

**Screens.** `SCR-AI-CONTROL`, `SCR-AI-AGENTS`, `SCR-AI-AUTONOMY-MATRIX`, `SCR-AI-ACTIVITY`, `SCR-AI-OUTCOMES`, `SCR-AI-LIMITS`.

**Identifiers.** FR-AI-12 to FR-AI-22; decisions D-95, D-97.

### 7.19 Growth: campaigns, loyalty, referrals and commissions

**Purpose.** Turn a one-time buyer into a regular, and a mechanic into a channel.

**Requirements**

- Campaigns with a target segment, a channel, a message, a schedule, a budget and an attribution rule.
- Promotions through the pricing engine: percentage, fixed price, buy-X-get-Y, multibuy, bundle, coupon code, with
  budget caps and per-customer limits (Part 7.22).
- Banners and storefront merchandising with scheduling.
- Test sends, a seed list, and a preview per channel.
- Attribution: campaign to order, with a first-touch and last-touch view and an honest statement of what cannot be
  attributed.
- Loyalty: points or value, earn rules, redemption rules, expiry, tiers, and a statement to the customer.
- Referral agents, mechanics and shopkeepers with a code, a recorded referral, a reward and a statement.
- Commissions: rules by product, category, salesperson, referrer or amount; accrual, approval, settlement and clawback.
- Membership IDs and customer cards that work at the counter by scan.
- Every growth feature respects consent, and a campaign to a customer who opted out is refused.

**Screens.** SCR-GRW-CAMPAIGNS, SCR-GRW-CAMPAIGN-NEW, SCR-GRW-BANNERS, SCR-GRW-LOYALTY, SCR-GRW-REFERRAL,
SCR-GRW-COMMISSION, SCR-GRW-SETTLE.

**Identifiers.** FR-GRW-01 to FR-GRW-09.

**Building a campaign.** The builder asks for a target segment, a channel, a message, a schedule, a budget and an
attribution rule, and shows the estimated audience before anything is sent. Segments come from real data — customers who
bought a category in the last ninety days, customers whose vehicles are due for a service, customers who have not bought
since Ramadan — and a segment that would include a customer who opted out is refused rather than trimmed silently. A test
send to a seed list and a preview per channel are part of the builder, not an afterthought.

**Customer campaigns and visit-time offers.** The customer receives an offer in their own language, on the channel they
consented to, with the terms and the expiry stated. A salesperson can carry a visit-time offer that is valid for that
visit only, so a shopkeeper is not comparing a price that was never meant for him. Campaign measurement reports what was
sent, delivered, opened where the channel supports it, ordered and attributed, and states honestly what cannot be
attributed.

**Referral agents and membership.** Mechanics, shopkeepers and other agents can register, receive a printable or digital
membership card with a scannable code, and have referrals attributed at the customer record or at the POS. The agent sees
their own referrals, rewards and statements in a restricted portal or mobile view. The owner sets reward terms, approves
settlements and can reverse a reward if an order is returned, and the terms are written in plain language so an agent
knows what he is owed and why.

**Example — the mechanic who sends a customer.** A mechanic refers a customer who buys four tyres. The referral is
recorded at the POS against the mechanic's code, and the reward rule — a fixed amount per tyre or a percentage of the
invoice — is applied and shown on the invoice as information, not as a discount to the customer. The mechanic's statement
shows the referral, the invoice, the reward, its approval state and its settlement date. When one tyre is returned a week
later, the reward is clawed back by the rule and the statement explains the adjustment.

### 7.20 Customer commerce: storefront, customer app, scan-to-order and reorder

**Purpose.** Let the customer buy without a phone call, at the price they are entitled to.

**Requirements**

- Storefront and customer app sharing one catalogue and one stock figure with the counter.
- Customer login by phone with OTP, or by invitation, with consent captured.
- Per-customer pricing: the customer sees their tier price, their credit position and their statement.
- Scan-to-order from the customer's own stock or shelf label, with the customer's last-purchase context.
- Reorder: one-click repeat of a previous order, an AI-suggested basket based on purchase rhythm, and a reminder.
- Order placement with availability that distinguishes "in stock", "on order for you", and "not available" — never a
  false promise.
- Payment on the storefront through a configured provider, or credit if the account allows it.
- Order tracking: placed, confirmed, ready, dispatched, delivered, with the same delivery states as the operations side.
- Customer support and complaint entry from the app.
- Offline browsing with a cached catalogue, clearly labelled with the age of the cache.

**Screens.** SCR-STORE-HOME, SCR-STORE-CAT, SCR-STORE-PRODUCT, SCR-STORE-CART, SCR-STORE-CHECKOUT,
SCR-CUST-APP, SCR-CUST-ORDERS, SCR-CUST-REORDER, SCR-CUST-SCAN.

**Identifiers.** FR-SURF-01; FR-ORD-01 to FR-ORD-07 for order placement and tracking.

**Browsing and the customer account.** The customer browses categories, searches by name or code, sees images,
availability and the details that matter for the part, and — after signing in — sees their own price rather than a public
price. The account holds sign-in, profile, addresses, order history, invoices, payment information, balance where
applicable, and saved or favourite products. Offers and announcements are customer-relevant; another customer's details
and the business's private information are never visible.

**Ordering, from the customer's side.** Add to cart; choose quantity and delivery or pickup; see price, discount, tax,
delivery cost and total; submit; then follow the status and the expected date. Availability is stated in three honest
terms — in stock, on order for you, or not available — because a storefront that promises stock it does not have creates a
complaint at the counter. The customer can contact support about an order from the order itself.

**Scan-to-order and reorder.** A customer can scan a product's barcode or the label on their own shelf to order it again,
with their last purchase context attached. Reorder repeats a previous order in one action, and the AI-suggested basket is
based on the customer's own purchase rhythm and is presented as a suggestion with its reasoning, not as a decision. A
reminder can be sent when a consumable is likely to be due.

**Example — the workshop that orders at night.** A workshop owner scans the empty oil-filter box at 9 p.m. The app
recognises the part from the code, shows his wholesale price and the stock position, and offers the quantity he bought last
time. He orders twelve for pickup tomorrow. The order reaches the branch as an order, not as a demand, because the stock
exists; the counter sees it in the morning, picks it, and the customer receives the ready-for-pickup message. If the stock
had been zero, the same scan would have created a demand with a promise date instead of a false order.

### 7.21 Marketplace and sales channels

**Purpose.** Sell the same catalogue on the owner's site and on marketplaces, with one stock figure and one order book.

**Channels and their honest status**

| Channel | Support | What the owner is told in the admin panel |
| --- | --- | --- |
| WooCommerce / WordPress | full connector on the REST API | the merchant's own store; webhooks are unreliable, so the poll runs always |
| Shopify | full connector on the pinned GraphQL version | version reviewed quarterly |
| eBay | full connector on OAuth 2.0 sell APIs | token refresh is monitored and shown |
| Daraz | connector where the seller application is approved | the authorisation code expires in 30 minutes; approval is external |
| Meta / Facebook and Instagram | **catalogue feed only** | Marketplace listing automation is not available, because Meta publishes no API for it |
| OLX | assisted posting; Partner API where access exists | no scraping, ever |
| Own storefront | reference implementation of the channel contract | n/a |
| Manual / offline | first-class channel | shops, exhibitions, phone orders |

#### Additional channels in v3.2

| Channel | Support | What the owner is told |
| --- | --- | --- |
| TikTok Shop | full connector where the seller application is approved | approval is external; region-specific hosts |
| PakWheels | assisted posting; Partner API where access exists | no scraping, ever |

**Launch priority (Phase 1).** Shopify, WooCommerce, Daraz, TikTok Shop, Facebook Shop, Instagram Shop, OLX, PakWheels.

**Future backlog.** Amazon, Etsy, eBay, Noon, Alibaba, Walmart. Each is recorded as a connector backlog item and is not promised.

**Requirements**

- Four separable capabilities: catalogue push, order import, stock sync, price sync. A tenant may use one.
- Channel account per store, with credentials write-only, a connection test that reports the channel's own error, and a
  live or sandbox mode.
- Category and attribute mapping to the channel's taxonomy, with an unmapped-item queue.
- Listing-level content: title, description, images, condition, brand, and channel-specific fields while the master stays
  single-source.
- Stock push with a safety buffer per channel and per warehouse, and oversell protection.
- Order import with a deterministic deduplication key, status flow-back, cancellation, return and refund handling.
- **A reconciliation poll is mandatory for every channel**, at a configurable interval, because webhook delivery is not
  guaranteed on any of them.
- Jobs are idempotent, resumable, rate-limit aware, and report per-item outcomes; failures land in a dead-letter queue
  with replay.
- Channel health screen: last push, last pull, item errors, token age, rate-limit headroom, next reconciliation.
- Disabling a channel stops sync without deleting listings, history or orders.
- Per-channel prices through the pricing engine, visible on the product as a matrix.

**Screens.** SCR-CHANNEL-LIST, SCR-CHANNEL-EDIT, SCR-CHANNEL-MAPPING, SCR-CHANNEL-LISTINGS, SCR-CHANNEL-ORDERS,
SCR-CHANNEL-HEALTH, SCR-CHANNEL-DEADLETTERS, SCR-PRODUCT-CHANNEL-PRICES.

**Identifiers.** decisions D-59, D-65.

**Connecting a channel.** The channel account is created per store with credentials stored write-only, a connection test
that reports the channel's own error text rather than a generic failure, and a live or sandbox mode. Category and attribute
mapping maps the master catalogue to the channel's taxonomy and leaves unmapped items in a queue with the reason. Listing
content — title, description, images, condition, brand and channel-specific fields — is edited at the listing level while
the master product stays single-source.

**Keeping stock and orders honest.** Stock pushes to each channel through a safety buffer per channel and per warehouse,
so a marketplace cannot sell the last unit that a walk-in customer is about to buy. Order import uses a deterministic
deduplication key, so a re-delivered webhook does not create a second order, and status flows back to the channel when the
order is packed, shipped, cancelled or refunded. A reconciliation poll runs on every channel at a configurable interval
because none of them guarantees webhook delivery; the poll is the safety net, not the primary mechanism.

**The channel health screen.** Last push, last pull, item errors, token age, rate-limit headroom and next reconciliation,
per channel. A token that is about to expire is shown before it expires. Failed jobs land in a dead-letter queue with a
replay action and a per-item outcome, and disabling a channel stops sync without deleting listings, history or orders.

**Example — the order that arrives twice.** Shopify delivers the same order webhook twice within a minute. The second
arrival is deduplicated by the channel order key, so the warehouse sees one order. The channel later reports the order as
fulfilled; a return is created in the ERP when the customer sends the item back, and the refund is pushed to the channel.
The stock buffer prevented the storefront from selling a unit that had already been picked for this order.

### 7.22 The configurable pricing engine

**Purpose.** Every price the system charges is produced by a rule the owner configured, and explained on the line that
charged it.

**Requirements**

- Price lists: multiple, effective-dated, per currency, branch, channel and customer group, with a priority.
- Tier pricing by customer group or tier, per category or per item.
- Customer-specific negotiated prices with an expiry and an approver.
- Volume pricing by quantity or value, per line or per basket, tiered or graduated.
- Promotions: percentage, fixed price, buy-X-get-Y, multibuy, mix-and-match, bundle, coupon or campaign code, with
  budget caps, per-customer limits and time windows.
- Channel pricing: an explicit channel price list or a derivation rule per marketplace, with a minimum-margin floor.
- Manual discounts: permissioned, reason-coded, and approval above a configurable threshold.
- A cost guard that blocks or escalates a price below cost by more than a configured percentage.
- **A fixed resolution order**: base, contract, tier, volume, promotion, channel, manual, tax, rounding.
- **An explicit stacking policy per tenant**: exclusive, priority-stacked with a cap, category-exclusive, or
  no-stacking-with-manual. Never emergent behaviour.
- **A calculation trace on every line**, listing the rules that fired, what each contributed, and which candidates were
  rejected.
- Bulk repricing is a previewable, rollbackable job; a fee change shows the affected items and the margin impact before
  it is applied.
- Effective-dated changes never alter a posted document.
- Formulas use named typed inputs only; no free-text expression evaluation.

**Screens.** SCR-PRICE-LISTS, SCR-PRICE-TIERS, SCR-PRICE-CONTRACT, SCR-PROMOTIONS, SCR-PROMO-PREVIEW, SCR-PRICE-TRACE,
SCR-REPRICE-JOB, SCR-PRICING-SETTINGS, SCR-PRODUCT-CHANNEL-PRICES.

**Identifiers.** decisions D-66, D-68.

**How a price is reached, step by step.** The engine resolves in a fixed order: base price list, contract price, tier
price, volume price, promotion, channel price, manual discount, then tax and rounding. At each step it records what was
considered, what matched and what was rejected, so the line can explain itself. The owner chooses the stacking policy —
exclusive, priority-stacked with a cap, category-exclusive, or no stacking with manual — once, for the tenant, rather than
letting the combination emerge from whichever rule happened to run last.

**What the owner can configure.** Price lists that are effective-dated and scoped by currency, branch, channel and
customer group, with a priority; tier pricing by customer group or tier per category or item; customer-specific negotiated
prices with an expiry and an approver; volume pricing by quantity or value, per line or per basket, tiered or graduated;
and promotions of every common shape with budget caps, per-customer limits and time windows. Channel prices are either an
explicit list or a derivation rule with a minimum-margin floor. A cost guard blocks or escalates a price below cost by more
than the configured percentage.

**Changing prices safely.** Bulk repricing is a previewable job: the owner sees the affected items, the old and new price
and the margin impact before applying it, and the job can be rolled back. Effective dates never rewrite a posted document;
an old invoice continues to show the price and tax it was posted with, and the price trace remains available from the
invoice line.

**Example — the promotion that must not stack.** A promotion gives ten percent off brake pads, and the customer also has a
negotiated contract price. The tenant's policy says promotions do not stack with contract prices. At the counter the
contract price wins, the promotion is recorded as considered and rejected with the reason, and the invoice line shows the
contract price and its trace. Nobody has to argue about it afterwards, and the same answer is given on every terminal.

### 7.23 Live location, tracking and maps

**Purpose.** Know where the work is, prove a visit happened, and tell a customer when — without committing to a paid map
provider before the business needs one.

**Requirements**

- Configurable subject types: driver, salesman, parcel, vehicle, service engineer, custom.
- Configurable capture policy per subject type: distance-based, time-based or event-based, so battery and data cost are
  the owner's choice.
- Positions carry latitude, longitude, accuracy, speed, heading, device time, source and battery.
- Positions are **append-only**; a correction is a new record with a source flag.
- The device clock is never trusted for ordering; a server sequence determines the trail.
- Offline buffering with idempotent batch upload on reconnect.
- Positions are accepted **only inside an open tracking session**; outside a shift they are refused with a specific code.
- Map provider is a setting: MapLibre with free vector tiles, a self-hosted tile source, Google, or a customer-supplied
  provider. Switching requires no deploy and no migration.
- Geocoding and routing providers are separate settings from the renderer, so a free basemap can pair with paid routing.
- Free-tier-first with a configurable allowance, an alert threshold and a configured behaviour on exhaustion:
  degrade to static, pause live map, or permit overage with explicit consent and the price shown.
- Geofences drawn on the map, scoped to a branch, producing enter, exit and dwell events with configurable thresholds.
- Visit proof: arrival, dwell, departure, the forms completed and the invoices issued at that location.
- Delivery ETA that states its basis, traffic-aware or not.
- Consent captured per user, versioned, with the notice text stored; a consent register that is auditable.
- Tracking is limited to working state and an assigned task, enforced server-side.
- Retention as policy, bounded by the jurisdiction's data-protection rule set.
- Role scoping enforced by the API: a salesman sees his own route, a supervisor their team.
- The UI states the refresh interval rather than implying real-time streaming.
- A stale position is labelled stale with its age, not drawn as a live dot.
- OSM-derived attribution is always rendered and is not configurable.

**Screens.** SCR-TRACKING-LIVE, SCR-TRACKING-TRAIL, SCR-TRACKING-ROUTE, SCR-GEOFENCE-EDITOR, SCR-VISIT-PROOF,
SCR-DELIVERY-BOARD, SCR-TRACKING-SETTINGS, SCR-MAP-PROVIDERS, SCR-QUOTA-LEDGER, SCR-CONSENT-REGISTER.

**Identifiers.** decisions D-69, D-71.

**What is tracked, and how often.** Subject types are configurable: driver, salesman, parcel, vehicle, service engineer or a
custom type. Capture policy is per subject type — distance-based, time-based or event-based — so the owner trades accuracy
against battery and data cost deliberately. Each position carries latitude, longitude, accuracy, speed, heading, device
time, source and battery; positions are append-only, and a correction is a new record with a source flag. The device clock
never orders the trail; a server sequence does. Offline positions buffer on the device and upload idempotently on reconnect.

**Sessions, geofences and proof.** A position is accepted only inside an open tracking session. Outside a shift it is
refused with a specific code, which is the difference between tracking work and surveilling a person. Geofences are drawn
on the map and scoped to a branch, producing enter, exit and dwell events with thresholds the owner sets. Visit proof
combines arrival, dwell, departure, the forms completed and the invoices issued at that location. Delivery ETAs state
whether they account for traffic or are distance estimates.

**Providers, cost and privacy.** The map renderer, the tile source, geocoding and routing are separate settings, so a free
basemap can pair with paid routing and switching provider needs no deploy and no migration. The platform starts free-tier
first, with a configurable allowance, an alert threshold and a defined behaviour on exhaustion: degrade to a static map,
pause the live view, or permit overage with explicit consent and the price shown. Consent is captured per user and
versioned, with the notice text stored in an auditable register. Tracking is limited to working state and an assigned task,
enforced server-side, and a salesman sees his own route while a supervisor sees the team. A stale position is labelled with
its age and is not drawn as a live dot.

**Example — the visit that is proved.** A salesman checks in at a shop. The geofence records arrival, the visit form
records the purpose and outcome, and the invoice issued during the visit is linked to it. At the end of the day the
supervisor sees the visit, its duration, the order value and the position trail, without asking the salesman to account for
his day from memory. If the phone loses signal for an hour, the positions buffer and upload later; the trail shows the gap
rather than inventing a straight line through it.

### 7.24 External integrations and quota governance

**Purpose.** Every outside service is a registered provider with a meter, so a free tier is a setting and a bill is never
a surprise.

**Requirements**

- A provider registry covering maps, geocoding, routing, static images, SMS, WhatsApp-style messaging, email, payments,
  tax authority submission, storage, marketplaces and AI.
- No provider hardcoded: the default per service type is a setting, overridable per tenant.
- A quota ledger per provider per period, with an alert at a configurable percentage.
- Exhaustion behaviour per service: degrade, queue, pause, or overage with consent.
- Provider health: last success, error rate, authentication age.
- Key rotation without downtime: add, verify, switch, remove.
- Cost attribution per feature and per tenant, so spend can be reported per module.
- A provider can be disabled entirely, and the platform continues with reduced capability, stating what is reduced.
- The integration centre shows, for each provider: what it powers, its state, its quota, its cost basis and its owner.

**Screens.** SCR-INTEGRATIONS, SCR-PROVIDERS, SCR-PROVIDER-KEYS, SCR-QUOTA-LEDGER, SCR-QUOTA-SETTINGS.

**Identifiers.** decisions D-71, D-72.

**The integration directory.** Every outside service appears as a card that states what it powers, whether it is connected,
its current state, its quota for the period, its cost basis and who owns it. The directory covers payments and wallets,
messaging channels, email, AI providers, storage and document services, maps, geocoding, routing and static images,
marketplaces, tax-authority submission, and anything else the tenant has enabled. A service the tenant does not use is
absent rather than broken.

**Setup, testing and fallback.** Selecting a provider reveals only the fields that provider needs — key, secret, account
identifier, region, webhook secret, sandbox or live mode — and a test action that reports the provider's own response. The
default provider per service type is a setting, with a configurable fallback order. Keys can be added, verified, switched
and removed without downtime, and a key is never displayed again after it is saved. Only the fields relevant to the chosen
provider are shown, with short help text beside the ones that usually confuse people.

**Quotas and honest degradation.** Each provider has a quota ledger per period, an alert at a configurable percentage, and
an exhaustion behaviour: degrade, queue, pause, or overage with consent. When a provider is unavailable, the affected
feature says what is reduced rather than failing silently. Cost can be attributed per feature and per tenant, so a bill can
be explained by module.

**Example — the SMS allowance runs out.** The tenant's SMS quota reaches ninety percent, and the owner receives an alert
naming the provider, the period and the projected exhaustion date. The configured behaviour is to queue non-urgent
messages and send only transactional ones; the messaging centre shows which messages are queued and why. Nothing is lost,
nothing is sent twice, and the owner can raise the allowance or switch provider without a deployment.

### 7.25 Settings, users, permissions and customisation

**Purpose.** The owner runs the product without a developer, and every setting explains itself.

**Requirements**

- A settings centre organised in sections with tabs, searchable across every setting, each showing its current value, its
  source in the precedence ladder and the default it overrides.
- Users: invite, deactivate, reset, assign roles, assign branches and warehouses, force logout, and see last activity.
- Roles and permissions: a permission catalogue, role templates, per-role field-level access, and a permission simulator
  that answers "what can this person do".
- Approval workflows configurable per document type and value threshold, with an approval inbox.
- Document numbering, prefixes, terms and defaults per document type per branch.
- Custom fields per entity, typed, with searchable and required flags.
- Terminology overrides, so "customer" can be "party" and "invoice" can be "bill" for a tenant.
- Theme selection from installed theme packages, each in its own named folder, with dark mode and per-user preference.
- Every change to a setting is versioned, attributed and reversible, with a visible diff.

**Screens.** SCR-SETTINGS, SCR-SET-SECTIONS, SCR-USERS, SCR-USER-EDIT, SCR-ROLES, SCR-ROLE-PERMS, SCR-APPROVALS,
SCR-CUSTOM-FIELDS, SCR-TERMINOLOGY, SCR-THEMES.

**Identifiers.** FR-SET-01 to FR-SET-12; decisions D-49, D-51.

**The settings categories.** Business details and identity; branches and locations; invoice and document preferences;
shop and cash sessions; taxes; loyalty; finance; dates, time and numbers; language; AI; notifications; payment methods;
enabled apps and modules; offline policy and devices; users, roles and permissions; custom fields; and diagnostics. Each
category is a section with tabs, not one long scroll, and the search finds a setting by the words a user would use rather
than only by its technical name.

**People and permissions, made understandable.** A user is invited, assigned roles, branches and warehouses, given a
default location, and can be deactivated or forced to sign out; the last login and account status are visible to those
permitted to see them. The permission matrix shows roles against actions and modules, including view, create, edit, delete,
approve, post, export and sensitive-field access, and a role can be copied or reset. Field visibility controls who may see
cost price, margin, customer contact details, salary, supplier bank details and internal notes, but hiding a field is never
the security boundary: the API does not send what the user may not see. A permission simulator answers the practical
question — "what can this person actually do, and where?" — before the role is saved.

**Custom fields, terminology and the first run.** The owner can add a custom field to a supported record type, choosing its
label, type, options, default, required status, and whether it appears on the form, the list, the POS or its own tab.
Menu entries can be organised or hidden for a role, and user preferences such as default branch, dashboard, saved views and
navigation state are remembered. The first-time wizard covers business name, contact details, branch, basic preferences,
the demo-data choice and essential configuration, shows progress, and allows optional steps to be skipped and resumed
later. Diagnostics names missing setup, data warnings and connection problems in plain language.

**Example — a new cashier, safely.** The owner creates a role "Cashier — Main Branch", grants POS selling, held bills and
cash sessions, denies cost visibility and discount above five percent, and assigns the user to one branch. The permission
simulator shows that the cashier cannot see margin, cannot approve an over-limit credit sale and cannot close a session
with a variance without a supervisor. The cashier signs in and sees a shell with only the destinations that role can use.

### 7.26 Configuration architecture and jurisdiction administration

**Purpose.** One configuration model, and a compliance framework that is data rather than code.

**Requirements**

- Three configuration systems that never mix: deployment settings (environment), business settings (database), server
  settings (panel and `.user.ini`). Secrets live only in the deployment layer.
- An **eight-level precedence ladder**, above a **non-configurable floor**: platform default, capability default, preset default, jurisdiction rule set, **role profile**, tenant override, branch override, user preference — with provenance shown in the UI. The floor (append-only audit, immutable posted documents, idempotency, tenant scoping, retention floors, mandatory obligations) is checked **before** resolution and refuses the publish; it is not a level a higher setting can win against. Temporary rule overlays are applied **after** the ladder resolves and may only add assistance.
- **Role profile is level five.** An earlier version of this ladder had seven levels and no role level, which made every role-based setting — `D-93`, `§0.3.3`, and the whole experience-profile model — unrepresentable. The ladder now has eight (`REQ-006` §7.1).
- Typed settings with definitions: an undefined setting cannot be written.
- Versioned settings with rollback as a new version, and future-dated schedules.
- Eight non-configurable invariants, including append-only audit, immutable posted documents, idempotency, tenant
  scoping, retention floors and mandatory obligations.
- Jurisdiction administration: geography tree of variable depth, jurisdictions at any level, rule sets with versions,
  effective dates, citations, verifier and status; obligation classes M/MFC/C/O/P with enforcement modes.
- A tenant selects country, province or state and locality at onboarding; the applicable rule sets resolve per branch and
  per supply.
- Incomplete rule sets refuse the capability, with the verification task shown.
- Documents store the rule-set versions and parameters that produced them.

**Screens.** SCR-SET-CONFIG, SCR-SET-PRECEDENCE, SCR-JURISDICTIONS, SCR-RULESET-EDIT, SCR-OBLIGATIONS,
SCR-COMPLIANCE-STATUS.

**Identifiers.** decisions D-49, D-58.

**Why three configuration systems.** Deployment settings live in the environment and hold secrets. Business settings live
in the database and belong to the tenant. Server settings live in the hosting panel and in `.user.ini`. Mixing them is how
a business setting ends up requiring a redeploy, or a secret ends up in a database backup. The precedence ladder is
platform default, capability default, preset default, jurisdiction rule set, **role profile**, tenant override, branch override and user
preference, above a non-configurable floor, and the interface shows which level supplied the value in force.
Temporary rule overlays apply after resolution and may only add assistance, never remove a control.

**Settings as data, with a history.** Settings are typed: an undefined setting cannot be written, and a value of the wrong
type is refused with the expected type named. A change creates a version; rollback is a new version rather than a
rewrite, and a change can be scheduled for a future date. Eight invariants are not configurable, including append-only
audit, immutable posted documents, idempotency, tenant scoping, retention floors and mandatory legal obligations, because a
setting that can switch off an audit trail is not a setting.

**Jurisdictions and obligations.** The geography tree has variable depth; a jurisdiction can sit at any level, with rule
sets that carry versions, effective dates, citations, a verifier and a status. Obligation classes — mandatory, mandatory
with conditions, conditional, optional, prohibited — each have an enforcement mode. A tenant selects country, province or
state and locality at onboarding, and the applicable rule sets resolve per branch and per supply. An incomplete rule set
refuses the capability and shows the verification task, rather than guessing. Documents store the rule-set versions and
parameters that produced them.

**Example — a rule changes.** A provincial sales-tax rate changes on the first of the month. The rule-set version is
created with its effective date and citation, verified by the named reviewer, and scheduled. Invoices posted before the
date keep the old rate and the old rule-set version; invoices posted after it use the new rate. Nobody edits an old
invoice, and an auditor can see exactly which rule applied to which document.

### 7.27 Plugins, modules, themes and extensions

**Purpose.** Add capability without forking the product and without letting an admin screen execute arbitrary code.

**Requirements**

- Four extension layers: configuration, declarative extensions, signed packages, and external adapters.
- A plugin declares its identity, version, permissions, dependencies, migrations, settings and rollback path.
- Installing, enabling, disabling, updating and uninstalling are distinct operations; uninstall states exactly what will
  be removed and what will be retained.
- Signature verification and a compatibility check against the platform version before any install.
- Modules can be enabled per tenant, and disabling a module preserves its data (D-46 principle).
- Themes are packages in their own named folders, with tokens, contrast checks and a preview before activation; the
  existing prototype theme is bound, not discarded, and a second theme is a separate package.
- No plugin may execute arbitrary code through an admin setting; the prohibition is architectural, not a policy note.
- An extension marketplace concept with catalogue, permissions summary, ratings and an install audit.

**Screens.** SCR-PLG-DIR, SCR-PLG-DETAIL, SCR-PLG-INSTALL, SCR-PLG-PERMISSIONS, SCR-THEMES, SCR-MODULES.

**Identifiers.** decisions D-39, D-40, D-47.

**The module and plugin manager.** The owner browses available modules and extensions, sees what each one does, which apps
and screens it adds, and any requirements it has, then installs, enables, disables, updates or uninstalls it. The list
distinguishes installed, available, disabled and update-needed, and it is written for a non-technical owner: "adds barcode
label printing to the product and print screens", not a dependency graph. Disabling a module never deletes its data; the
screen says what will stop working and what will remain.

**Themes and layout.** A theme is a package in its own folder, with tokens, contrast checks and a preview before
activation. The running prototype's visual system is bound as a package rather than discarded, and a second theme is a
separate package, so switching does not rewrite business records or break another module. Per-user dark mode is a
preference inside the active theme, not a second theme.

**The integration centre, in the owner's words.** Every external service is listed with its connection status, the fields
the selected provider needs, a test action, the permissions it requires and a help link. Only the fields relevant to that
provider appear. The owner can see, without calling a developer, whether the SMS provider is connected, whether the payment
gateway is in sandbox, and what will stop if a provider is disabled.

**Example — adding a module without a fork.** The business adds pharmacy batch and expiry support. The module is enabled
for that tenant only; its screens appear for the pharmacy branch, its fields appear on the products used there, and the
retail branch is unchanged. Six months later the owner disables it. The batch records are retained and readable, the
screens disappear, and nothing in the sales history is rewritten.

### 7.28 Audit, logs, monitoring and security administration

**Purpose.** Answer "who did what, when, from where" for every record, and see the system's health before a user
complains.

**Requirements**

- An append-only audit log for every create, update, delete, post, void, login, permission change, setting change and
  export, with actor, time, IP, device, before and after values and the request identifier.
- Activity centre for users: their own recent actions and sessions.
- System monitoring: queue depth and failures, scheduled job results, slow queries, error rates, storage use, provider
  health, sync backlog and conflict counts.
- Security administration: session list with revocation, device list, failed-login policy, password policy, MFA and
  passkey enrolment, IP allow-lists where configured, and a security event feed.
- Export of audit data for an auditor, filtered and signed, with the export itself audited.
- Data-subject request handling: export and erasure with legal-hold exceptions that are explained.

**Screens.** SCR-LOG-AUDIT, SCR-LOG-ACTIVITY, SCR-MONITOR, SCR-SEC-SESSIONS, SCR-SEC-POLICY, SCR-SEC-EVENTS.

**Identifiers.** FR-LOG-01 to FR-LOG-06.

**What is logged, and what a log entry contains.** Every create, update, delete, post, void, login, permission change,
setting change and export, with the actor, the time, the IP, the device, the before and after values and the request
identifier. Log categories separate security events, data changes, financial postings, integration traffic, background
jobs, synchronisation and system health, so an investigator can start in the right place. The list filters by date, user,
record type, record, action, branch and outcome; the detail shows the before and after difference in the same shape as the
record, not as a raw JSON blob.

**Monitoring before a complaint.** The monitoring dashboard shows queue depth and failures, scheduled-job results, slow
queries, error rates, storage use, provider health, sync backlog and conflict counts. Alerts can be configured for a
threshold on any of them, and a failed nightly job is visible to the administrator before a user reports missing reports.
The security administration area lists active sessions with revocation, devices, failed-login policy, password policy, MFA
and passkey enrolment, IP allow-lists where configured, and a security event feed.

**Audit export and data-subject requests.** An auditor can receive a filtered, signed export of the audit data, and the
export is itself audited. A data-subject request for export or erasure is handled with legal-hold exceptions that are
explained, so a request is neither silently refused nor allowed to destroy a record the law requires.

**Example — the discount nobody admits to.** A customer disputes a bill and the margin looks wrong. The manager opens the
invoice's audit history: the line was posted at list price, then edited before posting, and the edit records the user, the
time and the old and new rate, with the discount reason "goodwill — approved by supervisor". The dispute is resolved with
evidence, and no one has to accuse anyone.

#### 7.28.1 Screen & terminal lock system

A comprehensive lock system with configurable policies.

**Lock methods.** The platform supports:

- PIN (4–6 digits).
- Face unlock (WebAuthn).
- Fingerprint (WebAuthn).
- Passkey (WebAuthn).
- Authenticator (TOTP).
- OTP (SMS, email, WhatsApp).
- 2FA (any combination).

**Security policy engine.** The owner may configure:

- PIN length (4, 5, 6 digits).
- Lock timeout (off, 30s, 60s, 120s, 300s, 600s, custom).
- Biometric requirement (optional, required for high-risk actions, required always).
- Session duration (sliding, absolute).
- Device trust rules (known device, new device challenge).

**Event-based locks.** The platform may lock on:

- Drawer close (POS).
- Sale complete (POS).
- Tab hidden / blur (15s grace).
- Offline grace expiry.
- Idle timeout (global or per-surface).

**Custom lock rules.** The owner may build custom rules combining any trigger with any timeout and any surface.

**Active terminal sessions.** The owner may see every active session, with device, surface, state, and may revoke any session.

**Audit log.** Every lock, unlock, failed attempt, lockout and session revocation is recorded.

**Screens.** SCR-SECURITY-LOCK, SCR-DEVICE-TRUST (added to the existing security screens).

**Identifiers.** FR-SEC-04, FR-SEC-05, PRD-SEC-009, PRD-SEC-010.

### 7.29 Backup, restore, data management and demo data

**Purpose.** Recover from anything, and start clean when needed.

**Requirements**

- Scheduled backups of database and files, with retention, encryption, off-site copy and a verified restore.
- Restore to a new environment, with the opportunity to inspect before switching.
- A restore drill at least quarterly, with the report kept; an untested backup is not a backup.
- Data management: purge demo data, archive closed periods, anonymise a customer, and export everything a tenant owns.
- Import tools for products, customers, suppliers, opening stock, opening balances and price lists, each with a dry run.
- Demo data generator that produces a believable business for training, always clearly marked and removable in one
  action.

**Screens.** SCR-BACKUP, SCR-RESTORE, SCR-ARCHIVE, SCR-DATATOOLS, SCR-IMPORT, SCR-DEMODATA.

**Identifiers.** FR-DAT-01 to FR-DAT-05, FR-DR-01.

**Backup, restore and the drill.** Backups cover the database and the files, with retention, encryption, an off-site copy
and a verified restore. The status screen states the last successful backup, its size, its location class and the last
verified restore; a backup that has never been restored is labelled unverified rather than assumed good. A restore is
performed into a new environment first, so the owner can inspect the restored business before switching production, and a
restore drill is run at least quarterly with the report kept.

**Data management and imports.** The owner can purge demo data, archive closed periods, anonymise a customer who asks for
erasure, and export everything the tenant owns in a portable form. Import tools exist for products, customers, suppliers,
opening stock, opening balances and price lists, each with a sample file, a preview, row-level errors and a downloadable
result report. Opening balances are imported against the chart of accounts and reconciled before they are posted.

**Demo data.** The demo generator produces a believable business — products, customers, suppliers, purchases, sales,
demands, visits and a few months of history — for training and demonstration. It is always clearly marked, never mixed
silently with real records, and removable in one action.

**Example — the restore that was tested.** A release corrupts a price list. The team restores last night's backup into a
staging environment, verifies the price list and the day's invoices, then restores production from the same backup and
replays the day's outbox from the terminals. The drill report records the time taken and the checks performed, and the
next drill is scheduled.

### 7.30 Continuity: primary, fallback and local offline

**Purpose.** The product rule that a sale never waits for the internet, and that the business keeps working when the
server does not.

**Requirements**

- Three stores and exactly one active writer at a time: Primary, optional Google fallback, device-local.
- The fallback mirrors Primary during normal operation, so a failover starts from current data rather than a stale copy.
- Failover requires a **confirmed** primary loss, using independent signals, not a single failed request.
- While the fallback is writing, it accepts only the operation classes it can perform safely, and the UI states which
  those are.
- On recovery, fallback-created operations replay with stable identifiers and idempotency keys, are reconciled, and are
  mirrored back; the recovery gate must pass before Primary resumes writing.
- A writer epoch and fencing token prevent two writers from accepting conflicting writes.
- Device outboxes replay in order with acknowledgements and cursors; conflicts enter a queue with a resolution path.
- The user always sees which store is authoritative, and what is queued.

**Screens.** SCR-CONTINUITY, SCR-SYNC-DETAIL, SCR-CONFLICT, SCR-FAILOVER-STATUS; plus a persistent shell badge.

**Identifiers.** decisions D-08, D-16, D-33.

**Normal operation, step by step.** The client checks service health and receives the current writer epoch. While Primary
is healthy and the user is authorised, reads and writes go to the Primary API. Primary stores the canonical record and
emits a change-feed entry. The sync service sends only changed records to the fallback adapter, which upserts them by stable
record ID — a retry must never append a duplicate row — and records its last applied cursor and reports freshness. A user
who opens the fallback web app during normal operation reads the mirrored view; direct sheet editing is disabled or
restricted, and writes go through the fallback API with the same validation and audit rules.

**Failover, step by step.** Health checks use configured thresholds, timeouts, retries and circuit-breaker behaviour to
distinguish a real outage from a short fluctuation. The system confirms that the fallback is available and that this user
and client may use it. A new writer epoch fences off the unavailable Primary writer so both systems cannot accept competing
writes for the same scope. The client switches without changing the user's workflow. Each fallback write carries a stable
globally unique record ID, an operation and idempotency key, the source client and device, the source epoch, the actor, the
timestamp, the schema version and a sync state. The UI labels the record as accepted by the fallback and not yet reconciled.
If a workflow cannot safely run in the fallback — a high-contention financial posting, for example — the app explains the
limit and offers a safe queued or manual-review path instead of pretending success.

**Failback and the recovery gate.** Primary must stay healthy for a configurable window before failback starts. Every
fallback operation after the last acknowledged checkpoint is fetched, validated and applied to Primary using stable IDs and
idempotency keys. Primary returns per-operation results: accepted, already applied, rejected, or review required. Accepted
operations join the canonical change feed, the mirror is refreshed from Primary so both stores converge, and unresolved
conflicts remain in a visible queue. Writer authority returns to Primary only after the reconciliation gate passes.

**Safe synchronisation and honest limits.** Stable IDs are created before transmission and survive retries and devices;
every mutation has an idempotency key; change feeds use per-entity or global cursors with acknowledgement; revisions
detect stale edits; deletes use tombstones. Conflict policy is defined by entity and field: master data may use approved
field-level rules, while financial, stock, order and payment conflicts require deterministic rules or human review. A
dead-letter queue keeps failed operations with readable reasons. Sync is incremental, never a full download. Google Sheets
is an independent fallback and a durable copy, but it is not a relational transaction database: Apps Script limits,
quotas, concurrency and API rate limits can interrupt work, so the adapter batches, caches, backs off, monitors quota and
publishes a capability matrix, and high-volume workflows are limited, queued or routed to local pending work until Primary
returns. Quota figures are checked in Google's current documentation at deployment, never hard-coded forever.

**The admin source and sync controls.** An Admin > Data Sources & Failover workspace registers Primary and fallback
endpoints and tests them; shows the current writer authority, writer epoch and health; sets read-source preference by app
and data type; sets allowed write operations per source; sets the mirror and recovery policies; configures schedules,
retry and backoff, the recovery window and queue warnings; shows per-entity checkpoints, last success, pending and failure
counts and freshness; lists fallback capability limits and protected operations; and keeps failover and failback history,
conflict review, replay and audit. Routine changes are owner-configurable but protected by elevated permission, validated,
testable, versioned and reversible, and the interface explains the risk of changing an active writer.

**Example — the two-hour outage.** At 11:05 the Primary host stops responding. By 11:07 the health checks have confirmed
loss rather than a blip, the fallback is promoted, and terminals switch without a reload. Sales, receipts and demand
capture continue; a complex month-end posting is refused with an explanation and queued for review. At 13:10 Primary is
healthy again, but failback waits through the recovery window. The fallback's operations replay idempotently, two stock
conflicts enter the review queue, and the writer returns to Primary only when the queue is clear. No invoice exists twice,
and no sale exists only in a screenshot.

### 7.31 Language, localisation and voice

**Purpose.** A product a counter assistant in Mian Channun can use as easily as an accountant.

**Requirements**

- Plain words everywhere: short labels, the vocabulary the staff actually use, no technical terms in the interface, and
  errors that say what happened and what to do next. The full standard, with the word guidance and the four message
  patterns, is Part 18.2.
- Three languages ship complete: English, Urdu in Nastaliq script and full right-to-left, and Roman Urdu as a separate
  authored locale. A fourth language is configuration and translation, never code.
- Four administrator-selected display modes: English only, Urdu only, English with Urdu, English with Roman Urdu. The
  mode is a business setting with a personal preference inside it, and bilingual modes show two resolutions of one key
  rather than two hand-typed strings.
- No user-facing string lives in code: every label, message and document phrase resolves through a namespaced key with
  context, placeholders, plural forms and a fallback chain.
- A missing translation never reaches a user as a raw key, a blank or an unexplained English sentence; gaps are recorded
  and transactional coverage gates a release.
- Urdu right-to-left integrity, including mixed content: part numbers, phone numbers and amounts keep their own direction
  and are never reshaped.
- Dates, numbers, money, units and digit script format per locale from one stored value.
- Per-user language for the interface; per-customer language for printed documents, messages and the customer app.
- A terminology glossary the owner can override per tenant, applied to screens, print and reports at once.
- Voice input for search and quantity in Urdu and Roman Urdu where the device supports it, with a confirmation step.
- AI-drafted translations are marked as drafts and cannot be published without a named human reviewer.

**Screens.** SCR-LAN-01 to SCR-LAN-06 (language settings, translation manager, locale list, coverage report, import and
export, preview and right-to-left check), plus every screen's string resolution.

**Identifiers.** FR-LNG-01 to FR-LNG-06; L-01 to L-40 in Part 18.16; decisions D-74 to D-79.

**Who this is really for.** A counter assistant who reads slowly, a workshop owner who reads English but thinks in Urdu, a
customer who uses a phone keyboard in Roman Urdu, and an accountant who needs the English term to match the tax form. The
standard is not "a translation exists"; it is "the person who actually does this job can complete it without asking for
help". That is why the product uses the words the staff already use, why every label has an icon or a shape as well as
text, and why a transactional screen never carries a sentence longer than it needs.

**Plain words and recognition before reading.** Prefer "money received" to "remittance", "items" to "SKUs", "amount owed"
to "outstanding receivable". A destructive action names its consequence. An error says what happened and what to do next,
in that order. Status is never carried by colour alone: the icon and the words say "paid" or "overdue" as well. A new user
can recognise the POS, the customer, the payment and the return by shape and position before reading the labels, and voice
input is available for search and quantity entry where the device supports it, with a confirmation before anything is
committed.

**The four display modes in practice.** English only; Urdu only in Nastaliq with full right-to-left layout; English with a
second Urdu line; English with a second Roman Urdu line. The mode is a business setting with a personal preference inside
it. Bilingual modes show two resolutions of one key rather than two hand-typed strings, so correcting a label corrects it
in both lines. The second line is not a caption in a smaller font that becomes unreadable on a cheap phone; it is a
first-class line with its own wrapping rule.

**Right-to-left, and the part number that must not move.** The layout mirrors per locale rather than per screen. Part
numbers, phone numbers, invoice numbers and amounts keep their own direction inside an Urdu sentence and are never reshaped
or reordered; a part number that renders backwards is a returned part. Dates, numbers, money, units and digit script format
from one stored value according to the reader's locale, and a printed document follows the customer's language, not the
operator's interface.

**Example — the customer order flow in plain words.** A customer opens the app and sees four large choices: "Order
again", "Scan a product", "See my bills", "Ask for a part". There is no menu called "Catalogue" and no word "SKU". If the
part is unavailable, the app says "We do not have this today. We can order it. It usually takes 3 days. Should we order
it?" The customer taps one large button. The confirmation says what will happen next and when, in the same words the
shopkeeper would use on the phone.

### 7.32 Devices: PWA, mobile, desktop and native wrappers

**Purpose.** One product on every device the business actually uses, installed rather than bookmarked.

**Requirements**

- Full PWA: installable, offline-capable, update-aware, with a manual install path where the browser does not offer one
  (iOS), and no universal prompt assumption.
- Update lifecycle that protects unsaved drafts and queued outbox work: update now, update later, and a forced update only
  where a security fix requires it, with data preserved.
- Responsive from 360 px to 4K, with a mobile-native feel: bottom navigation, sheet patterns, swipe where it does not
  conflict with system gestures, and haptics where supported.
- Scanner support through camera, Bluetooth scanners and device keyboards.
- Print and share integration at platform level.
- Capacitor wrappers for Android and iOS; Tauri for Windows and macOS. Both consume the same build; neither changes the
  contract.
- Five delivery surfaces per the owner's direction, with the native wrappers as later-phase work and the PWA now.
- Device provisioning: activation code, local database provisioning, sync of the assigned scope, and a device registry
  the owner can revoke from.

**Screens.** SCR-PWA-INSTALL, SCR-PWA-UPDATE, SCR-DEVICE-REG, SCR-DEVICE-ACTIVATE, SCR-OFFLINE-CFG.

**Identifiers.** FR-OFF-01 to FR-OFF-15; decisions D-22, D-23, D-24.

**What the owner configures.** Offline mode — disabled, connected-only, limited offline, or full permitted offline;
authorised devices with enrolment, approval, device name and client type, assigned user and branch, last seen, credential
status and suspend or revoke; offline validity with a grace duration of two days, seven days, thirty days or a custom
period, its warning thresholds and the required revalidation; the allowed offline modules and operations by role, branch,
record scope, sensitive field and financial or stock permission; the data package with categories, date range, locations,
fields, package version, last download and a storage estimate; synchronisation rules for auto-on-reconnect, background
sync, manual sync permission, battery and network friendliness, retries and priority; the conflict policy for safe
auto-merge, owner review, server-authoritative fields and finance, inventory and order rules; recovery for a lost device, a
revoked licence, a corrupted local store, a failed schema update and re-enrolment; and health and audit information covering
last sync, queued and rejected operations, conflicts, versions, expiry and diagnostics. Offline expiry is a policy gate, not
silent deletion: queued work is preserved and the recovery or export path is defined.

**Activation, step by step.** The client scans or enters an owner-issued activation code, then proves possession of its
device identity. The server validates the licence, tenant, module entitlements, device and user limits and policy, and
returns a short-lived setup authorisation and signed configuration — never a permanent master API key. The client downloads
only the authorised app assets, modules, schema and migrations, and scoped initial data; the local store is created or
migrated, integrity-checked and marked ready; the device displays its effective policy, local data scope, last sync and
grace expiry; and it works offline within policy and synchronises when connectivity returns. The PWA's storage is described
accurately as browser-managed storage such as IndexedDB: a normal browser does not install MariaDB, and the product does not
pretend otherwise. A separately installed desktop service may provision local SQL only where that client and installer
explicitly support it.

**Every offline state has words.** Ready with current local data, which may be stale; saved locally and waiting to sync;
sync in progress; sync complete and accepted by the server; sync rejected with a user action needed; conflict, with a
comparison and a resolution; sync failed with a retry; online revalidation required; grace expired; device authorisation
revoked; local storage unavailable or nearly full; app or schema update required; and an operation retained but not
submittable under the current permission. On reconnect, only affected entities, counters, tables, cards and open details
update; the whole application is not reloaded.

**Example — the tablet that comes back.** A branch tablet is lost. The owner revokes it, and the device can no longer
obtain or push authorised sync. The owner is told plainly that revocation cannot guarantee remote erasure while the device
is offline, which is why local encryption and device management exist. A replacement tablet is enrolled with a new
activation code, receives the scoped package, and shows the same branch and policy. Queued work from the lost device that
had already reached the server is intact; work that never left the device is not invented.

#### 7.32.1 Store distribution

Phase 1: PWA first.

Phase 2: Capacitor wrappers deployed to:

- Google Play Store.
- Apple App Store.
- Amazon AppStore.
- Huawei AppGallery.

**Single codebase.** One UI, one backend, multiple deployment targets. The same build produces every artefact (D-22, D-23, D-92).

### 7.33 Tax: Pakistan FBR and configurable multi-jurisdiction

**Purpose.** Charge the right tax, print the right document, and submit to an authority when the tenant chooses to.

**Requirements**

- Tax rates, classes and treatment per jurisdiction rule set, effective-dated, with inclusive or exclusive pricing per
  price list (G-02).
- Federal and provincial sales tax handled as separate obligations, with the union rule for goods sold in one province
  and delivered in another.
- Withholding and further tax where the rule set requires them, with the calculation recorded on the line.
- Exemption and zero-rating with a reason code and a certificate reference.
- FBR digital invoicing adapter: sandbox first, transmission **off** until the tenant's registration is complete, and no
  compliance claim anywhere in the UI (D-31).
- An invoice format that carries the fields a jurisdiction requires, generated from the rule set rather than a fixed
  template.
- A tax ledger and a return-ready summary per authority.
- India GST and other regimes supported as rule sets, not as code branches.

**Screens.** SCR-TAX-PROFILES, SCR-TAX-RATES, SCR-TAX-LEDGER, SCR-FBR, SCR-TAX-RETURN.

**Identifiers.** FR-TAX-01 to FR-TAX-05; decisions D-31, D-52.

**Tax setup, in the owner's hands.** The business country and jurisdiction, the tax registration identifiers, the
applicable tax types and rates, product and service tax categories, inclusive or exclusive price behaviour, effective
dates, invoice display and branch rules. Tax is never hard-coded into a screen: every calculation comes from a configured
rule set with a version and an effective date. A rate change creates a new version; it does not edit history. A business in
one province selling into another sees the union rule applied, with the reason on the line.

**Pakistan FBR, honestly.** Where the business is eligible and the official service is available, the FBR connector shows
its provider and connection status, the required registration details, test or production mode, a connection verification,
the submission or reporting status of each invoice, the authority's reference and response where returned, the list of
failed or rejected submissions with a retry or correction workflow, and the reconciliation and audit history. Two rules
govern the screen: transmission stays off until the tenant's registration is complete, and the product never claims that an
invoice was reported, verified or accepted unless the connected service confirmed it. FBR API fields and compliance
behaviour are confirmed from official documentation at implementation, never invented.

**India GST, and the rule about not showing what does not apply.** Where the jurisdiction is India and GST is enabled, the
invoice can carry GSTIN, place of supply, HSN or SAC, taxable value, CGST, SGST, IGST, the tax total and amount in words
where the template requires them. A Pakistan business never sees India-only fields, and an Indian business does not see FBR
fields. An invoice produced by the frontend does not by itself complete a GST filing, and the product does not imply that
it does.

**Example — the inter-province sale.** A Lahore branch sells goods to a customer in Peshawar and delivers them there. The
rule set resolves the supply as inter-province, applies the correct treatment, records the rule-set version on the invoice,
and prints the tax breakdown the jurisdiction requires. The salesperson did not choose a tax rate; the rule set and the
delivery address did. A later rate change does not alter that invoice, and the tax ledger shows the transaction under the
version that produced it.

### 7.34 Cross-cutting engines: rules, policies and workflows

Three engines cut across every module. They are specified once here; every module that needs one calls the same engine.

#### 7.34.1 The Rule Engine

A rule engine evaluates named, ordered, testable rules against a context. It is used for:

- Pricing resolution (§7.22).
- Commission calculation (§7.19).
- Tax resolution (§7.33).
- SLA evaluation (§7.36).
- Vendor policy evaluation (Part 17).
- Offline conflict resolution (§7.30).
- Any other configurable business decision.

**Rule shape.** Every rule has:

- A unique code.
- A priority (evaluation order).
- A condition (typed inputs, no free-text expressions).
- An action (typed outputs).
- An effective date and an expiry date.
- A scope (tenant, branch, role, customer group, category, channel).
- An audit trail.

**Evaluation.** Rules evaluate in priority order. The first matching rule wins unless the engine is configured for stacking (as in pricing). The engine records every rule considered, every rule matched, and every rule rejected with the reason.

**No free-text expressions.** A rule condition is built from typed inputs through a visual builder. There is no expression language that a user can type into. This is a security and auditability rule, not a convenience.

#### 7.34.2 The Policy Engine

A policy engine answers yes/no questions against a context. It is used for:

- Vendor permissions (Part 17).
- AI autonomy levels (§7.18).
- Security and lock policies (§7.28).
- Offline conflict resolution (§7.30).
- Any other configurable gate.

**Policy shape.** A policy is a named decision with:

- A context (the inputs it evaluates).
- A set of rules that produce the decision.
- A default when no rule matches.
- An audit trail.

#### 7.34.3 The Workflow Engine

A workflow engine orchestrates multi-step processes. It is used for:

- Document approval (§7.25).
- Demand fulfilment (§7.9).
- Return processing (§7.4).
- Vendor onboarding (Part 17).
- Any other multi-step process.

**Workflow shape.** A workflow has:

- Named steps, each with a responsible role or user.
- Transitions with conditions.
- SLA timers per step.
- Escalation rules.
- Delegation rules.
- Auto-approval rules.
- Multi-level approval support.
- Dynamic approvers (resolved at runtime from the context).
- Conditional routing.
- A full audit trail.

**Sequential, parallel and conditional.** A workflow may run steps sequentially, in parallel, or conditionally. The engine supports all three patterns and any combination.

### 7.35 Domain & tenant routing

The platform supports Shopify-style custom domain assignment without acting as a registrar.

#### 7.35.1 The model

Every tenant has:

- A **primary domain** assigned at onboarding (e.g. `haseebautos.ourplatform.com`).
- Zero or more **custom domains** (e.g. `shop.haseebautos.pk`, `pos.haseebautos.pk`).
- Auto-assigned **subdomains** for each surface (e.g. `shop.*`, `pos.*`, `api.*`, `admin.*`).

The platform is **not a registrar**. It does not sell domains, transfer domains or manage upstream DNS for domains it does not own. It accepts domain connections and verifies them.

#### 7.35.2 Connection flow

1. The tenant adds a custom domain in the admin panel.
2. The platform generates the required DNS records (A, CNAME, TXT) and shows them.
3. The tenant points their DNS at the platform.
4. The platform verifies ownership via the TXT record.
5. The platform auto-provisions an SSL certificate via Let's Encrypt.
6. The domain enters `active` state and begins routing.

#### 7.35.3 Routing

Every request is routed by host:

- `shop.<domain>` → Storefront surface.
- `pos.<domain>` → POS surface.
- `api.<domain>` → API contract.
- `admin.<domain>` or apex → Main ERP.
- Unrecognised host → 404 with a tenant-aware message.

#### 7.35.4 Health monitoring

Each domain has a health state:

- `pending` — added, not yet verified.
- `verifying` — DNS check in progress.
- `active` — verified, SSL issued, routing.
- `ssl-expiring` — certificate renewal due within 14 days.
- `dns-broken` — DNS no longer resolves correctly.
- `expired` — tenant plan does not permit custom domains.

The admin panel shows the health of every domain and alerts on degradation.

#### 7.35.5 What is deliberately not promised

- We do not guarantee DNS propagation time.
- We do not act as registrar.
- We do not manage upstream DNS for third-party domains.
- A tenant who loses control of their domain loses the connection; the platform cannot restore it.

**Screens.** SCR-DOMAIN-LIST, SCR-DOMAIN-ADD, SCR-DOMAIN-DNS, SCR-DOMAIN-SSL, SCR-DOMAIN-HEALTH.

**Identifiers.** FR-DOM-01 to FR-DOM-05; decision D-84.

### 7.36 SLA engine

Every time-bound promise in the product is governed by a configurable SLA engine.

#### 7.36.1 Scope

The engine governs:

- Support case response and resolution times.
- Return request acknowledgement and processing times.
- Demand promise dates.
- Delivery ETAs.
- Vendor onboarding steps.
- Any other configurable time-bound promise.

#### 7.36.2 SLA policy shape

An SLA policy has:

- A name (e.g. "Standard Returns", "Priority Support").
- A scope (tenant, branch, customer tier, channel, document type).
- A duration (hours, business hours, business days, calendar days, custom).
- A calendar (24×7, business hours only, custom calendar).
- Escalation rules (what happens at 50%, 80%, 100% of the SLA).
- A priority (when multiple policies match).

#### 7.36.3 Default templates

Three templates ship:

| Template | Duration | Calendar |
| --- | --- | --- |
| Standard | 48 hours | 24×7 |
| Priority | 24 hours | 24×7 |
| Enterprise | custom | custom |

The owner may create any SLA policy: 2 hours, 6 hours, 12 hours, 7 days, business days only, working hours only, custom calendar.

#### 7.36.4 Enforcement

The SLA engine:

- Starts a timer when the triggering event occurs.
- Pauses the timer according to the calendar (e.g. outside business hours).
- Fires escalation events at configured thresholds.
- Records every state change in the audit trail.
- Exposes SLA status on every affected record.

**Screens.** SCR-SLA-POLICIES, SCR-SLA-MONITOR.

**Identifiers.** FR-SLA-01 to FR-SLA-04, PRD-SLA-001.

### 7.37 White-label & OEM

Enterprise-plan tenants may fully rebrand the platform.

#### 7.37.1 What is configurable

- Custom logo (shell, login, PWA icon, splash screen).
- Custom favicon.
- Custom brand colours (extending the theme, not replacing tokens).
- Custom email sender domain.
- Custom PWA name and short name.
- Custom login screen (background, tagline).
- Custom theme (as a named theme package).
- Custom plugins (as signed packages).
- Custom payment gateways (as configured providers).
- Custom SMS providers (as configured providers).
- Custom AI providers (as configured providers).
- Custom integrations (as configured providers).

#### 7.37.2 Platform branding

By default, the platform shows "Powered by Haseeb Platform" in the footer and the login screen. Enterprise tenants may remove this.

#### 7.37.3 OEM mode (future)

A future OEM mode will allow a tenant to fork the platform's identity entirely, including the domain, the support contact and the legal entity shown to end users. This is recorded as preset backlog (§15.4) and is not shipped in v3.2.

**Screens.** SCR-WHITELABEL, SCR-OEM-PACKAGE (future).

**Identifiers.** FR-WL-01 to FR-WL-04, PRD-WL-001.

### 7.38 Currency & FX widget

A live currency widget in the shell header, configurable by the owner.

#### 7.38.1 Default currencies

Seven currencies ship enabled:

- PKR (base)
- USD
- AED
- CNY
- EUR
- GBP
- SAR

#### 7.38.2 Configuration

The owner may:

- Enable or disable any currency.
- Reorder the display order.
- Set favourites (pinned at the start).
- Set the base currency.
- Set the FX source (free API, paid API, manual rate).

#### 7.38.3 FX source

The platform uses a provider-agnostic FX adapter. The default is a free open-source API (e.g. exchangerate.host). The owner may switch to a paid provider or to manual rates.

#### 7.38.4 Display

The widget shows:

- The base currency amount.
- The converted amount in each enabled currency.
- The last-updated timestamp.
- A click-through to a full converter with history chart.

#### 7.38.5 Use in the product

The widget is informational. It does not affect pricing, accounting or tax. Multi-currency accounting is a future module (§4.5).

**Screens.** SCR-CURRENCY-WIDGET-SETTINGS.

**Identifiers.** FR-FX-01 to FR-FX-03, PRD-FX-001.

### 7.39 The role-aware adaptive experience

**Purpose.** Every user meets an interface shaped for their job, their permissions and their current task — without the product fragmenting into separate applications.

**Requirements**

- An **experience profile** model (`§0.3.3`): a named, tenant-owned package of visible surfaces and modules, landing route, dashboard widget set and arrangement, default columns and saved views, guidance level, terminology set, density, permitted shortcuts, and the AI agents present with their autonomy.
- A profile is assigned to a role and may be overridden per user; the resolution order is tenant → role profile → branch/warehouse scope → user preference → working context (`§0.3.3`).
- **Guidance level is a property of the profile, not of the theme**: *Guided* exposes fewer controls with explanatory copy and step-by-step flow; *Power* exposes tabs, splits, docks, shortcuts and density. Both are modes of the one shell (`§6.8`).
- **The owner configures profiles in the studio** (`§6.7`, section *Experience*), including which modes a role may use, what the role lands on, and which widgets and columns appear by default.
- **Context adaptation is explainable**: when the interface changes because of the current working context, a short, plain-language affordance says why ("Showing receiving screens because you opened a goods receipt").
- **Adaptation never removes a permission** and never hides a capability the user is entitled to; it changes emphasis and composition only. Hiding a capability is a permission decision, made in the permission layer.
- **Role-driven entry** (PRD 03 §2.2): a cashier lands on the counter, a storekeeper on the warehouse, a salesman on field sales, the owner on the dashboard. A surface the user may not use is shown disabled with the reason, not hidden (`§6.1`, permission honesty).

**Screens.** `SCR-SET-EXPERIENCE`, `SCR-SET-EXPERIENCE-PROFILE`, `SCR-SET-EXPERIENCE-PREVIEW`, `SCR-SET-EXPERIENCE-ASSIGN`.

**Identifiers.** FR-EXP-01 to FR-EXP-10; decisions D-93, D-94.

### 7.40 Canonical terminology and contextual labels

**Purpose.** One word per thing, so that a user new to the product, a new employee and a printed invoice all use the same language.

**Requirements**

- **Five canonical nouns**, used in navigation, page titles, forms, tables, printed documents, reports, API resources, error messages and documentation: **Supplier**, **Stock**, **Customer**, **Purchase Order (PO)**, **Warehouse**.
- **Two lawful variations**, and no others: (a) **length variants** for the same noun — *Purchase Order* in a page heading, *PO* in a compact tab, *Create PO* on a small button, *Purchase Order* in a report; (b) **configured synonyms** — a tenant may rename any canonical noun (for example *Supplier* → *Vendor*, *Stock* → *Inventory*) from the studio (`§7.25` terminology overrides), and the rename reaches screens, documents, reports and exports at once.
- **Technical contexts may use the precise term** where the canonical noun would be misleading (*inventory valuation*, *supplier statement*), but the navigation and page title always use the canonical noun.
- **Route aliases are declared, never invented.** One table of source → canonical route, with a deprecation note, is the only permitted alias mechanism (PRD 03 §2.3). Undeclared aliases are a defect.
- **Domain module names are not user-facing.** The backend module called `Vendor` and the module called `Inventory` are internal names; users see *Supplier* and *Stock*. No screen may render a module name.
- **Forbidden-term rules apply to internal jargon**, not to the business's own words: *finalise transaction*, *entity*, *record instance*, *CRUD*, *payload* and similar never appear in the interface (`Part 18`, `Part 20` of PRD 03).

**Identifiers.** FR-TRM-01 to FR-TRM-06; decisions D-96.

**Example — the rule in one screen.** The sidebar group reads **Catalogue & Stock**; the page title reads **Stock**; the compact tab reads **Stock**; the primary button reads **Adjust Stock**; the printed report reads **Stock Movement Report**. A tenant that renames *Stock* to *Inventory* sees all five change together, in all three languages, in one publish.

---

## Part 8 — Workflows and record lifecycles

### 8.1 Master lifecycle table

Every record in the product has a declared lifecycle, and no lifecycle was
altered; the additions are marked new.

| Record | Lifecycle |
| --- | --- |
| Purchase order | Draft -> Approved -> Partly received -> Received / Cancelled |
| Goods receipt | Draft -> Posted -> Returned or Cancelled where allowed |
| Sale | Draft -> Posted -> Returned / Voided where allowed |
| Customer order | Pending -> Confirmed -> Packed -> Shipped -> Delivered / Cancelled |
| Customer demand | Open -> Assigned -> Arrived -> Fulfilled / Cancelled, with the richer state set in Part 7.9 |
| Stock transfer | Draft -> Approved -> In transit -> Received / Cancelled |
| Stock count | Draft -> Counted -> Reviewed -> Posted |
| Payment | Pending -> Cleared / Bounced / Failed |
| Expense | Draft -> Pending approval -> Approved / Rejected |
| Journal | Draft -> Posted -> Voided or reversed where allowed |
| Support case | New -> Assigned -> In progress -> Resolved / Closed |
| Delivery | Assigned -> Picked up -> In transit -> Delivered / Failed |
| Quotation | Draft -> Sent -> Revised -> Accepted / Rejected / Expired -> Converted |
| Demand reservation (new) | Held for demand -> Customer notified -> Sold / Released on expiry |
| Channel listing (new) | Draft -> Pending push -> Live -> Paused -> Error -> Archived |
| Channel order (new) | Imported -> Accepted -> Fulfilled -> Cancelled / Returned / Refunded |
| Sync job (new) | Queued -> Running -> Partially succeeded -> Succeeded / Dead letter -> Replayed |
| Tracking session (new) | Open -> Active -> Closed -> Anonymised on retention |
| Promotion (new) | Draft -> Scheduled -> Active -> Exhausted / Paused -> Expired |
| Price change job (new) | Previewed -> Approved -> Applied / Rolled back |
| Consent record (new) | Captured -> Versioned -> Withdrawn -> Erased on request |

Rules that apply to every lifecycle:

1. Only the transitions declared for a state are offered; anything else is refused by the API with a specific code.
2. A transition that a user may not perform is shown disabled with the reason.
3. Posted financial documents do not transition back to draft. Correction is a new document.
4. Every transition is audited with actor, time, reason where required, and the request identifier.
5. A transition that triggers a message, a stock movement or a journal does so atomically with the state change.

### 8.2 End-to-end journeys

Each journey is a requirement, not an illustration: the acceptance register tests them.

| ID | Journey | Must work offline | Key sections |
| --- | --- | --- | --- |
| J-01 | Walk-in customer buys three parts, pays cash, gets a receipt, stock reduces, ledger posts | yes | 7.3, 7.4, 7.13 |
| J-02 | Customer asks for an unavailable part; it is found at another branch, ordered, received, reserved, the customer is told, and it is sold | capture yes | 7.9, 7.6, 7.7 |
| J-03 | Credit customer orders on the route; the salesman takes the order offline; the warehouse picks and the driver delivers with proof | yes | 7.10, 7.11 |
| J-04 | Counter sells during a four-hour outage, the sale is in the outbox, the connection returns, the sale posts once | yes | 7.3, 7.30 |
| J-05 | A pharmacist sells a Schedule B item; the register records the ten particulars and the expiry is validated | capture yes | 7.25, 7.26 |
| J-06 | A wholesale customer receives their tier price and volume break automatically, and the line explains the price | yes | 7.22 |
| J-07 | The owner reprices a category for a marketplace channel, previews the margin impact, applies it, then rolls it back | no | 7.21, 7.22 |
| J-08 | An order arrives from Shopify, is accepted, allocated, delivered, and the status flows back once | no | 7.21 |
| J-09 | A salesman's day: route, visit proof, orders, collections, consignment reconciliation | yes | 7.10, 7.23 |
| J-10 | Month end: periods close, stock valuation reconciles to the ledger, tax summary is produced and filed | no | 7.13, 7.33 |
| J-11 | A supplier delivers short; the discrepancy is recorded, the PO stays open, the supplier sees it in the portal | no | 7.7 |
| J-12 | An invoice is photographed, extracted, reviewed, and becomes a GRN with human confirmation | no | 7.16 |
| J-13 | A campaign goes to a consenting segment, an order is attributed, the customer gets a receipt | no | 7.19, 7.17 |
| J-14 | The AI drafts a purchase order for a demand; the buyer reviews and approves; nothing is ordered without the approval | no | 7.18 |
| J-15 | Primary fails; the fallback becomes the writer for supported operations; Primary returns; replay and reconciliation produce exactly one of each document | yes | 7.30 |
| J-16 | A new tenant onboards, picks country and province, and the pharmacy preset refuses the compliance capability because that rule set is unverified | no | 7.26 |
| J-17 | The owner switches the industry preset from auto parts to department store with a preview, a backup and a rollback | no | 4.2, 7.27 |
| J-18 | A customer app user scans a shelf label, sees their price, orders on credit, and tracks delivery | no | 7.20 |

**How a journey is read.** Each row above is tested end to end, with its offline column deciding whether the test is run
with the network disconnected. Three of them, written out, show the intended feel.

*J-01, the ordinary sale.* A walk-in customer puts three parts on the counter. The cashier scans each one; the cart shows
the price, tax and stock at this branch. The customer pays cash. The receipt prints, stock falls by three, the sale posts
to the ledger, and the customer record — if there is one — shows the invoice. If the internet is down the sale still
completes, is labelled as waiting to sync, and receives its final number when the connection returns. The test passes only
if exactly one invoice exists afterwards, not two.

*J-02, the part nobody has.* A customer asks for a part the branch does not stock. The cashier records a demand in under a
minute, with the customer, the vehicle and the quantity. The system searches other branches, approved substitutes and
supplier availability, and records each attempt. The part is ordered against the demand, received with a promise date, and
reserved for that customer. The customer is told through the channel they consented to. When they return, the counter
opens the demand, converts it to a sale, and the demand closes as fulfilled with the invoice linked.

*J-04, the outage.* The counter keeps selling through a four-hour outage. Each sale is saved locally and shown as pending.
When the connection returns, the outbox replays in order, the sales post once each, and the header badge returns to
synced. A conflict — say a stock count taken during the outage — is not swallowed; it enters the conflict queue with both
values and a plain choice. The test passes only if the day's takings and the stock ledger agree afterwards.

**A lifecycle is a promise, not a label.** The state shown on a record tells the user what has happened, what may happen
next, and what the system will refuse. A purchase order that says "partly received" must have a receipt behind it and a
remaining quantity that can still arrive. A sale that says "voided" must have an audit entry, a reason and a reversal, not
a missing row. A delivery that says "failed" must carry the reason and the next attempt. That is why the transitions are
declared, permissioned, audited and atomic with their side effects: a status that can be set without the work behind it is
worse than no status at all.

### 8.3 Cross-module consistency rules

| Rule | Consequence if broken |
| --- | --- |
| One product master, one price source, one stock source | the counter and the storefront disagree and trust collapses |
| A document's totals are computed once and stored | re-derivation on read produces totals that drift from what was printed |
| Every stock movement has a document; every document has an actor | stock audits become impossible |
| Every financial posting traces to a document and back | an accountant cannot sign the books |
| A module may read another module's data only through its published interface | the modular monolith becomes a ball of mud |
| Terminology comes from the terminology setting, never from hardcoded strings | a tenant cannot rename "customer" and half the UI stays wrong |
| Permission checks are enforced in the API, and mirrored in the UI for helpfulness | hiding a button is not security |
| Every list is scope-filtered by tenant, branch and warehouse at the query, not after it | data leaks across branches |

---

## Part 9 — Screen inventory

### 9.1 The inventory and how it is maintained

The product has **195 screens** in the build brief (143 in the original inventory plus 52 added in v3.2), each with a prompt, a spec section, a route, a role assignment, a required-content list and the API operations it uses. Revision 3.1 added the channel, pricing, tracking, map, provider and quota screens listed in Sections 7.21 to 7.24, and Revision 3.2 adds domain routing, SLA, white-label, AI governance, currency widget, lock/device-trust, workflow, Vendor Commerce Ecosystem (Part 17), browser extension, PWA, mobile, RMA returns and abandoned cart recovery screens; all additions are additive and do not renumber the original 143.

The inventory is generated into Appendix C from the screen register, so the document cannot drift from the build
brief. Every screen in the appendix is a row with its identifier, name, route, roles and priority.

### 9.2 Screen families

| Family | Count in the original 143 | What it covers |
| --- | --- | --- |
| Shell, auth and onboarding | 9 | login, MFA, install, business setup, jurisdiction selection |
| Counter and POS | 12 | sell, pay, hold, return, cash session, display |
| Catalogue | 14 | list, create, detail, prices, fitment, media, import |
| Inventory and warehouse | 13 | stock, movements, transfers, counts, batches, replenishment |
| Purchasing | 11 | supplier, PO, GRN, discrepancy, landed cost, portal |
| Customers, orders and demand | 16 | customers, credit, CRM, deals, tasks, the eight demand screens |
| Sales, payments and finance | 15 | sales, returns, quotes, payments, cash, expenses, journals, ageing |
| Reports, print and documents | 12 | reports, builder, print designer, labels, document hub, OCR review |
| Growth, messaging and AI | 14 | campaigns, loyalty, referrals, commissions, message centre, AI, knowledge base |
| Settings, users, security and platform | 27 | settings sections, users, roles, permissions, audit, monitoring, backup, devices, integrations, plugins, themes |

### 9.3 Screen rules that apply everywhere

1. Every screen has a loading, empty, error, offline, stale and permission-denied state designed, not defaulted.
2. Every screen declares its roles and its field-level visibility.
3. Every destructive action names the consequence and records a reason where the audit requires one.
4. Every list is scope-filtered, paginated server-side and virtualised for large sets.
5. Every number that is computed can explain itself.
6. Every screen works at 360 px, 768 px, 1024 px, 1280 px, 1440 px and 1920 px wide.
7. Every screen is keyboard operable, focus-visible and screen-reader labelled.

---

## Part 10 — Non-functional requirements

### 10.1 Performance

| ID | Target | Proof |
| --- | --- | --- |
| NFR-PERF-01 | POS sale completion under 250 ms server time at p95, single line, warm cache | load test plus APM histogram |
| NFR-PERF-02 | Catalogue query with filters under 300 ms at p95 for 50,000 SKUs | seeded dataset benchmark |
| NFR-PERF-03 | First load of an authenticated screen under 2.5 s on a mid-range Android over 4G, under 1.2 s warm | Lighthouse CI |
| NFR-PERF-04 | Table of 100,000 rows: first page under 500 ms, scroll above 55 fps | virtualisation test |
| NFR-PERF-05 | Live update delivered within 2 s of the originating write at p99 | end-to-end write-and-wait test |
| NFR-PERF-06 | Offline sale recorded on the device in under 150 ms | browser harness with network disabled |
| NFR-PERF-07 | Server memory per request under 64 MB, no request above 512 MB | enforced and monitored |
| NFR-PERF-08 | Pricing resolution adds at most one indexed query per line batch | performance budget test |
| NFR-PERF-09 | A live map renders 200 subjects with clustering | render benchmark |
| NFR-PERF-10 | A channel sync job never blocks the counter path | queue isolation test |

### 10.2 Availability, offline and recovery

| ID | Target |
| --- | --- |
| NFR-AVL-01 | Primary available 99.5 percent per month during business hours |
| NFR-AVL-02 | POS fully operational for at least 7 consecutive days without reaching Primary |
| NFR-DR-01 | RPO zero for sales captured on a device; five minutes for everything else |
| NFR-DR-02 | RTO four hours to restore Primary into a working state |
| NFR-DR-03 | Failover promotion decision within 90 seconds of confirmed loss; failback only by explicit operator action |
| NFR-DR-04 | Zero duplicate financial documents after any failover and failback cycle |
| NFR-DR-05 | Conflict queue drains to empty after a drill with every conflict accounted for |

### 10.3 Capacity

| ID | Dimension | Design capacity |
| --- | --- | --- |
| NFR-CAP-01 | Products per tenant | 50,000 |
| NFR-CAP-02 | Customers per tenant | 100,000 |
| NFR-CAP-03 | Sales documents per tenant per year | 500,000 |
| NFR-CAP-04 | Concurrent POS terminals | 25 per tenant |
| NFR-CAP-05 | Tenants per deployment | 1 for the owner's business; architecture must allow 100 without redesign |
| NFR-CAP-06 | Positions per subject per day | 5,000, with 90-day raw retention |

### 10.4 Security and privacy

| ID | Requirement |
| --- | --- |
| NFR-SEC-01 | OWASP ASVS 5.0.0 level 2 as the verification baseline, with the mapping recorded |
| NFR-SEC-02 | Tenant isolation proved by test at every layer: query scope, cache keys, file paths, queue payloads, exports |
| NFR-SEC-03 | Secrets encrypted at rest, masked in the UI, redacted from logs and audit, and rotatable |
| NFR-SEC-04 | No credential in any document; access supplied only at deployment verification |
| NFR-SEC-05 | Every write idempotent under retry, and every conflict surfaced rather than silently resolved |
| NFR-SEC-06 | Field-level permissions enforced in the API, including inside exports and aggregates |
| NFR-SEC-07 | Plugin code cannot be executed through an admin screen; extension points are declarative or sandboxed |
| NFR-SEC-08 | Audit log is append-only, and a purge requires a break-glass permission that itself is audited |

### 10.5 Accessibility, language and retention

| ID | Requirement |
| --- | --- |
| NFR-A11Y-01 | WCAG 2.2 AA across every screen, with an automated and a manual audit in the release gate |
| NFR-I18N-01 | Urdu and English complete at every depth, RTL correct, no concatenated strings |
| NFR-RET-01 | Retention per document and per jurisdiction, with legal hold that overrides deletion |
| NFR-RET-02 | Pharmacy records retained at least three years from the last entry, per the provincial rules |
| NFR-RET-03 | Tax records retained per the jurisdiction rule set, six years for the UK model |
| NFR-DEV-01 | Every destructive or irreversible action is confirmed, reason-coded and recoverable where technically possible |

### 10.6 The gates that enforce these

Four gates fail the build, not the review:

1. **Hardcode linter** — no province, country, currency, rate, provider name or marketplace name in application code.
2. **Undefined-setting test** — writing a setting that has no definition is an error.
3. **Precedence test** — a value set at each of the eight levels resolves in the documented order.
4. **Fourth-industry test** — a new industry is added in configuration only, and the test fails if code changes are
   needed.

### 10.7 Product-level acceptance gates

| Gate | Question it answers |
| --- | --- |
| Offline drill | can the counter trade for a day with no network and reconcile exactly once |
| Failover drill | does the fallback take over, and does recovery produce no duplicates |
| Restore drill | can the business be recovered inside the RTO from an actual backup |
| Combination test | can two presets be enabled on one tenant without breaking either |
| Removal test | can a capability be disabled and re-enabled with no data loss |
| Contract conformance | does the backend pass the generated contract suite |
| Three-engine portability | does the system run on MariaDB, MySQL and PostgreSQL |
| **Configuration test** | can the owner change this behaviour from the admin panel with no developer and no deploy, or does it name one of the three lawful exceptions (`§0.3.2`, `§6.6`) |
| **Data-honesty test** | does any screen, drawer, report or AI response render a business value that is not derived from a live record — including placeholder names, default limits, implied statuses and synthetic process chains |
| **Adaptive-experience test** | does the signed-in user see the interface their experience profile defines, and does switching mode preserve open work |
| **Terminology test** | does one configured rename reach screens, documents, reports and exports together, in all three languages |
| **AI control test** | can the owner disable one agent, change its autonomy, set a value limit, and prove all three are enforced server-side |

---

## Part 11 — Architecture summary

This part is a summary for product readers. The authoritative technical statement is the Backend and Frontend Technical
PRDs; this part exists so the product document can be read alone.

### 11.1 The shape, as the supplied diagram draws it

| Band | Content |
| --- | --- |
| 1 | Role-focused app experiences over one shared product: Owner/Admin + POS, Field operations, Customer and commerce, Operations and partners |
| 2 | A central API contract and a reusable SDK: authentication, tenant and branch permissions, app registration, versioning, idempotency, backend adapters |
| 3 | Shared business domains enabled per app and role: trading, supply and inventory, customer and field, growth and distribution, intelligence and control, plugins and events and webhooks and realtime |
| 4 | One data ecosystem with controlled writer authority: Primary (Laravel and MySQL) as the normal writer; Google fallback mirroring normally and writing only during a controlled failover; a device-local private store; and a sync and failover controller with health, writer epoch, cursors, idempotency, reconciliation and a conflict queue |



The same shape as a diagram a reader can follow:

```mermaid
flowchart TB
    subgraph S1[Surfaces - one build, twelve surfaces]
      A1[Main ERP and Admin]:::surf
      A2[POS and Counter]:::surf
      A3[Field Sales and Order Taking]:::surf
      A4[Warehouse]:::surf
      A5[Customer app and Storefront]:::surf
      A6[Supplier and Driver]:::surf
      A7[Browser Extension]:::surf
    end
    subgraph S2[API contract and SDK]
      B1[OpenAPI 3.1.0 - versioned, idempotent, permissioned]:::api
      B2[Auth and tenancy - roles, branches, warehouses]:::api
    end
    subgraph S3[Domain modules - enabled per tenant]
      C1[Trading: catalogue, sales, POS, returns]:::dom
      C2[Supply: purchasing, receiving, stock, transfers]:::dom
      C3[Customer and field: CRM, demand, routes, delivery]:::dom
      C4[Growth: campaigns, loyalty, referrals, commissions]:::dom
      C5[Control: finance, reports, audit, settings]:::dom
      C6[Intelligence: pricing, pricing trace, AI, documents]:::dom
      C7[Platform: plugins, events, webhooks, providers, i18n]:::dom
      C8[Vendor Commerce Ecosystem: VCE portal, fulfilment, settlements, policies]:::dom
    end
    subgraph S4[Data and writer authority]
      D1[(Primary database - MariaDB 10.11)]:::data
      D2[(Optional fallback mirror)]:::data
      D3[(Device store - IndexedDB)]:::data
      D4[Sync and failover controller - epoch, cursors, replay, conflicts]:::ctl
    end
    S1 --> S2 --> S3 --> S4
    D4 --- D1
    D4 --- D2
    D4 --- D3
    classDef surf fill:#eef,stroke:#557
    classDef api fill:#efe,stroke:#575
    classDef dom fill:#ffe,stroke:#775
    classDef data fill:#fee,stroke:#755
    classDef ctl fill:#eee,stroke:#555
```

One product, one contract, one set of records and one authority for writing at a time. Nothing in the diagram may bypass
the contract, including the fallback application and the AI assistant.

### 11.2 Layers

```
Surfaces (10 experiences, one build)
        |
API contract (OpenAPI 3.1.0, versioned, idempotent, permissioned)
        |
Modular monolith: 15 domain modules, no cross-module model access
        |
Ports and adapters: storage, search, cache, queue, payments, tax, messaging,
                    maps, marketplaces, AI providers, notifications
        |
Data: MariaDB 10.11 now, MySQL 8.4 and PostgreSQL tested; Redis and Meilisearch on VPS
```

### 11.3 Writer authority

Exactly one store accepts writes at a time, recorded as a writer epoch.

```mermaid
stateDiagram-v2
    [*] --> PrimaryHealthy
    PrimaryHealthy --> SuspectedOutage: health signals fail
    SuspectedOutage --> PrimaryHealthy: signals recover within the decision window
    SuspectedOutage --> FallbackWriter: confirmed primary loss - 90 second rule
    FallbackWriter --> FallbackWriter: allowed operation classes only
    FallbackWriter --> Recovering: primary returns
    Recovering --> PrimaryHealthy: replays done, conflicts resolved, cursors acknowledged
    note right of SuspectedOutage
      Fencing token issued so a stale
      writer cannot silently commit
    end note
    note right of Recovering
      Completion gate: nothing returns
      to normal with queued work open
    end note
```

The fallback is promoted only after a confirmed
primary loss using independent signals. During failover it accepts only the operation classes it can do safely.
Recovery requires a completion gate: every fallback operation replayed, every conflict resolved, every cursor
acknowledged. Fencing tokens make a stale writer's writes rejectable rather than silently merged.

### 11.4 Tenancy and entitlements

Tenant, branch and warehouse scoping is applied at the query layer, not in the view. Entitlements are enforced atomically
at the API boundary with a metered quota; the UI reflects them but is not the authority. A provider outage never locks a
tenant out of its own data.

### 11.5 Data model in one page

Three tiers: **typed core tables** for anything financial, inventory or relational; **indexed attribute tables** for
per-category custom fields that must be searched or priced on; **display-only JSON** for presentational extras. The
promotion rule: an attribute that becomes load-bearing is promoted to a column, with a migration and a test. Every table
carries the five sync columns and tenant scope. Core records never become an entity-attribute-value soup.

### 11.6 Portability and exit

Every dependency has an exit: database by repository boundaries with engine-specific features documented; search by two
drivers; queue and cache by driver; storage by adapter; AI by provider registry; maps by provider setting; marketplaces by
channel abstraction; frontend by a generated contract client. The conformance suite defines a complete backend, so a
future rewrite (for example to a different runtime) is verified rather than hoped for.

### 11.6a The sale in one picture, for a business reader

Architecture diagrams usually describe machinery. This one describes money, because that is what the owner is buying: what
happens to a single sale after the barcode is scanned.

```mermaid
flowchart LR
    SCAN["Item scanned at the counter"] --> PRICE["The price and tax are worked out and the reason is recorded"]
    PRICE --> BILL["The bill is built and tendered"]
    BILL --> POST["The sale is posted, which is the moment it becomes real"]
    POST --> STOCK["Stock goes down, in the same instant"]
    POST --> MONEY["Cash or receivable, tax and revenue are recorded, in the same instant"]
    POST --> TRACE["An audit entry is written: who, when, where, from which device"]
    STOCK --> REORDER["Reorder points and stock reports see it at once"]
    MONEY --> CLOSE["The day close and the tax return include it automatically"]
    POST --> RETURN{"Later, a customer returns two units"}
    RETURN --> REV["Stock comes back, the ledger is reversed, the refund is the price actually paid"]
```

**How to read it.** The hinge is the word *posted*. Before posting, a bill can be changed or abandoned. After posting, the
stock and the accounts have already moved together, and the only correct way to undo part of it is a return — which
reverses both, keeps the original document intact and records the reason. That is why no report in this product has to
"recalculate" anything: the record was written correctly the first time.

### 11.6b Apps, extensions, plugins and themes: what you can change, and what needs a programmer

Every owner asks two questions: *can it be extended to my business*, and *what happens if a supplier sells me a plugin*.
This diagram answers both, and it is a security boundary before it is a feature list.

```mermaid
flowchart TB
    subgraph T1["Tier one: apps you open or install"]
        A1["Main ERP and administration"]
        A2["Counter, field, warehouse, driver"]
        A3["Customer app, storefront"]
        A4["Supplier portal, messaging"]
    end
    subgraph T2["Tier two: what you change yourself, no programmer"]
        B1["Capabilities and bundles you switch on"]
        B2["Industry presets, switched without losing data"]
        B3["Themes, each a named folder you select"]
        B4["Languages and the four display modes"]
        B5["Rules: tax, pricing, rounding, approval, jurisdiction"]
        B6["Providers: maps, messages, marketplaces, payments, tax, AI"]
        B7["Webhook subscriptions for your own systems"]
        B8["Custom fields and your own document types"]
    end
    subgraph T3["Tier three: what needs code, review and a release"]
        C1["A new module"]
        C2["A connection to a provider nobody has built yet"]
        C3["A new screen"]
    end
    T1 --> T2
    T2 --> T3
    RULE["No plugin, extension or uploaded file ever runs its own code on your server"]
    RULE --- T2
    RULE --- T3
```

**How to read it.** Tier two is where you live as an owner: everything in it is data, versioned, and reversible, so you can
change your business rules on a Monday and go back on Tuesday. Tier three is software, and software ships with tests, a
release and a rollback. The sentence at the bottom is the important one: you will never be offered "just upload this plugin
and it will work", because a file that can execute code on the server can read every other business's records — and this
product hosts more than one business.

| Your question | The answer |
| --- | --- |
| Can I change the look? | yes, choose a theme; a new theme is a folder, not a project |
| Can I add a language? | yes, import a translation set and publish it; Urdu and Roman Urdu ship already |
| Can I change tax or which law applies? | yes, versioned and effective-dated rule sets, per jurisdiction |
| Can I add my own fields? | yes, custom fields and document types, with the values migrated |
| Can I connect my own system? | yes, through webhooks you subscribe to, and the API |
| Can I install someone else's plugin? | no, and that is deliberate: an extension that runs arbitrary code would expose every tenant |
| Can I switch industry later? | yes, a preset switch that never deletes data and can be switched back |
| Who owns the records? | you do, and the exit path exports them in an open format |

### 11.7 Deployment profiles

| Profile | Now | Later |
| --- | --- | --- |
| Shared hosting (20i, StackCP, PHP 8.4, MariaDB 10.11) | production target | supported |
| VPS (Linux) | staging and drill target | production target, Redis, Horizon, Meilisearch |
| Local development | same code, same contract | same |

Capabilities are registered, not assumed: a feature that needs a capability absent from the profile is shown unavailable
with the reason rather than failing mysteriously.

---

## Part 12 — Integrations catalogue

Every integration is a provider with a type, credentials, a plan, an allowance, a health state and an exit.

| Domain | Providers in scope | Free-tier-first behaviour |
| --- | --- | --- |
| Payments | manual, card gateway, wallet, bank transfer, cash | manual always available offline |
| Tax authority | Pakistan FBR digital invoicing; other authorities by rule set | sandbox with transmission off |
| Messaging | in-app, SMS, WhatsApp-style, email, push | in-app always free |
| Maps and location | MapLibre with free tiles or self-hosted; Google Maps as an option | free by default, Google on demand |
| Geocoding and routing | self-hosted or fair-use open services; Google Geocoding and Routes | free by default, paid on demand |
| Marketplaces | WooCommerce, Shopify, eBay, Daraz, Meta catalogue, OLX assisted, own store | rate-limit aware, poll-backed |
| Storage | local disk, object storage, external drive adapter | local by default |
| AI | multiple providers through one SDK, plus local | local or cheapest first, monthly cap |
| Notification and push | web push, native push via the wrapper | web push free |
| Search | MySQL FULLTEXT, Meilisearch | capability-selected |
| Accounting export | CSV and XLSX; accountant-specific formats as adapters | always available |

Rules for all integrations: no provider hardcoded; credentials write-only; a connection test that echoes the provider's
own message; a quota ledger with a configured exhaustion behaviour; a health screen; key rotation without downtime; and a
documented manual fallback so the business never stops because a provider is down.

**How to read this catalogue.** Each domain answers four questions for the owner. What does it power in the product, and
what stops if it is not configured? What does it cost at the start, and what does it cost at volume? What happens when the
allowance runs out or the provider fails? And how does the business leave — replacing one provider with another without a
deployment, a data migration or a lost record? A domain whose answer to the last question is "you cannot" is not finished.

**Free-tier first is a policy, not a preference.** The platform starts on free or self-hosted options wherever they can do
the job: in-app messaging before SMS, a free basemap before a paid one, local disk before object storage, a local model or
a capped cloud model before an uncapped one, the database's own search before a separate search service. Paid providers are
switched on deliberately, with the price shown at the moment of the decision, because a business that discovers a monthly
bill it did not choose learns to distrust the product.

**The exit, stated per domain.** Payments: a manual method always exists, so a gateway outage never stops a sale. Messaging:
in-app messages and a printed document remain. Maps: an address is text, so navigation degrading to an address is
acceptable, while tracking pauses and says so. Marketplaces: listings stop syncing but orders already imported stay, and
disabling a channel never deletes them. AI: every assistant feature has a manual path, because none of them is permitted to
be the only way to complete a transactional task. Storage: files remain readable from wherever they already are. Tax
submission: transmission can be switched off while invoicing continues, and the submission queue is retained.

**Example — changing the maps provider without a project.** A tenant's free tile allowance is nearly exhausted and the owner
wants to move to a paid basemap while keeping the open routing service. The new provider is selected, its key is entered and
tested, and the configuration is saved as a version. Live views begin using the new tiles on the next load; stored positions,
geofences and historic trails are unchanged because a coordinate is a coordinate, not a provider's artefact. If the new
provider disappoints, the previous version is restored and the map returns to how it was — no data conversion, no lost
tracking history, no invoice to correct.

---

## Part 13 — Requirements audit: findings and resolutions

This part is the audit of the requirements themselves. While the product was being specified, every area was tested
against a single question: **could a competent team build this area from the requirements alone, without asking a
question?** Areas that failed were recorded as findings and resolved. The findings are reproduced here with their
resolution, because a requirement that was once ambiguous is a requirement a future maintainer will re-introduce.

### 13.1 The five-class vocabulary

Every area was classified on the same five-point scale, and the scale is used throughout this specification so that a
reader can compare any two claims:

| Class | Meaning |
| --- | --- |
| **Covered** | specified adequately: behaviour, screens, permissions, failure behaviour and acceptance are all present |
| **Partial** | named, but lacking screens, states, permissions or failure behaviour |
| **Missing** | not specified at all |
| **Clarified** | intent was present but the rule was not testable; it now is |
| **Recommended** | a proposed capability, never presented as an owner requirement |

`Recommended` matters as a category of its own: it keeps an honest line between what the business asked for and what
technical evaluation proposed.

### 13.2 The complete finding register

Twenty-eight findings across the whole product. Each is closed by the resolution named, and the resolution lives in the
part of this specification cited.

| ID | Area | Finding | Class | Resolution | Where it now lives |
| --- | --- | --- | --- | --- | --- |
| G-01 | Global app family | one shared platform with explicit role-focused clients was not specified | Partial | twelve surfaces over one contract, with disabled-with-reason switching | 1.2, 7.1, 4.1 |
| G-02 | Universal industry support | auto-parts context could be mistaken for a product limitation | Missing | capability, bundle, preset, tenant; three presets and a fourth-industry test | 4.2, 4.3 |
| G-03 | Primary, fallback and local | "bidirectional" could permit two concurrent writers, and the failover gate was undefined | Partial | writer epoch and fencing, confirmed-loss rule, explicit failback, recovery gate | 8.4, 7.30, Backend Part 9 |
| G-04 | Workspace docks, tabs, splits | resize and collapse existed, but no full lifecycle and no accessibility | Missing | regions, tabs, splits, saved workspaces, keyboard parity | 6.5, 7.1, Frontend Part 4 |
| G-05 | Screen context and deep linking | context payload, history and state preservation incomplete | Partial | deep links carrying entity context, degrading safely on a permission change | 7.1 |
| G-06 | Advanced tables | column, cell, bulk, import, export and scale behaviour undefined | Partial | pinning, resizing, grouping, saved views, virtualisation, clipboard, export | Frontend Part 8 |
| G-07 | Dynamic forms | conditions, schema versioning, auto-save and dependent validation undefined | Partial | conditional schema, dependent choices, repeatable groups, draft recovery | Frontend Part 9 |
| G-08 | Notifications | preferences, history, actions, de-duplication and delivery accuracy undefined | Partial | channel per user, quiet hours, de-duplication, delivery status, retry | 7.17 |
| G-09 | Colour and interaction semantics | state meanings, motion preference, feedback and accessibility undefined | Partial | meanings fixed, reduced motion honoured, contrast pairs checked per theme | 6.2, 6.3 |
| G-10 | PWA installation | an unsupported universal install prompt was assumed | Partial | support detection, manual install path on iOS, no universal prompt | 7.32 |
| G-11 | PWA update lifecycle | drafts and a pending outbox could be lost during an update | Partial | update now or later, drafts and outbox protected, forced only for a security fix | 7.32 |
| G-12 | Customer, field, warehouse and vendor apps | no complete screen inventory and no role boundaries | Partial | screen inventory with roles per screen | 1.2, 9, Appendix C |
| G-13 | Wholesale and distribution | deterministic pricing, bulk order and delivery states undefined | Partial | fixed resolution order, price trace, bulk order, delivery states | 7.22, 8.1 |
| G-14 | Campaigns across channels | consent, channel restrictions, test sends, attribution and performance undefined | Partial | consent enforcement, per-channel restrictions, test sends, honest attribution | 7.19 |
| G-15 | AI local, hybrid and cloud | execution chain, tool governance, provenance and approvals undefined | Partial | modes, registry, tool risk classes, human confirmation, provenance, budget caps | 7.18 |
| G-16 | Customer barcode, QR and reorder | duplicate-line behaviour, the unknown-item path and the stock caveat undefined | Partial | duplicate-line merge prompt, unknown-code capture, availability honesty | 7.20, 7.3 |
| G-17 | Demand to purchase to receipt | separate demand, order and purchase records, vendor sourcing, discrepancies and notify-and-fill undefined | Partial | all thirteen sub-workflows of the demand lifecycle | 7.9, 7.7 |
| G-18 | Finance and accounting | full lifecycle and offline finality constraints undefined | Partial | journals generated from documents, period control, reconciliation to sub-ledgers | 7.13 |
| G-19 | Documents, printing and extraction | one document lifecycle with permissions, versioning and review undefined | Partial | designer, versions, extraction review with confidence | 7.15, 7.16 |
| G-20 | Data model and relationships | entities named, with no consolidated relationship map | Missing | domain map, relationship rules, three-tier model | Backend Part 3 |
| G-21 | API, SDK and webhooks | front-end impact and feature discovery consistency undefined | Partial | contract, generated client, webhook signing and retry | Backend Parts 4 and 7, Frontend Part 13 |
| G-22 | Plugin marketplace and lifecycle | signature, dependency, migration, safe disable and rollback undefined | Partial | identity, signature, compatibility, distinct lifecycle operations, no code execution | 7.27 |
| G-23 | Security and privacy | enforcement across interface, API, AI, export, logs and local storage undefined | Partial | ASVS mapping, isolation by test, field-level access, redaction | 10.4, Backend Part 11 |
| G-24 | Performance and operations | observability, restore, migration and measurable targets undefined | Missing | measured targets, drills, monitoring, budgets | 10.2, Backend Part 12 |
| G-25 | Screen inventory and tests | no screen list and no explicit acceptance coverage | Partial | the 195-screen inventory (143 original + 52 in v3.2) and a per-requirement acceptance entry | 9, Appendix C, Document 04 Appendix A |
| G-26 | Requirement traceability | no consolidated link from requirement to feature to screen to endpoint | Missing | identifiers on every requirement, feature, screen and endpoint, with a build gate | 0.4, Appendices A to C |
| G-27 | Data portability and engine independence | the data layer was described in terms of one database engine | Clarified | repository boundaries, engine-specific features documented with a migration path, three engines in CI | Backend Part 2.1 |
| G-28 | Offline finality per module | offline was a product-wide rule with no per-module policy | Clarified | four offline classes per module, declared in the module specification | 7.30 |

Two of the findings remain open as **product** work rather than documentation work, and both are stated as such: the
plugin marketplace is fully specified but not built, and universal industry switching is specified with safeguards but is
proven only when the fourth-industry test runs during implementation. Part 15 records both with their proof.

### 13.3 Requirements retained as commitments

The audit also listed the requirements that must survive consolidation. Each is a commitment here, with the part that
carries it:

| Requirement | Carried by |
| --- | --- |
| Native Android, PWA, desktop for Windows and macOS, shared application logic, local data, app registration | 7.32 |
| API-first and SDK-driven architecture, documented contracts, webhooks, external SQL clients, vendor-neutral adapters | 11, Backend Parts 4 and 6 |
| A Laravel and MySQL primary, an independent Google Apps Script and Sheets fallback, local offline, automatic switching and recovery | 7.30, Backend Part 9 |
| Modular core, plugin install and uninstall, optional paid or open-source integrations, per-module permissions, owner configuration | 7.25 to 7.27 |
| Full ERP and POS, inventory, multi-warehouse, purchasing, suppliers, vendors, customer demands, customer portal and ecommerce, field routes and tours, recoveries, delivery, support | 7.3 to 7.20 |
| Universal business templates: auto parts, grocery and general store, transport, petroleum and fuel, pharmacy and medical store, liquid measured goods, service, general trading | 4.2, 4.3. **Three presets ship**; the other four are recognised templates that need configuration only, recorded as preset backlog in 15.4 rather than dropped |
| AI local, hybrid and cloud modes, product retrieval drafts, purchase and vendor suggestions, financial insights, document extraction, permission-gated tools, approval | 7.18 |
| Central messaging, live supervisor help during a sale, support and complaints, alerts, notification settings, document hub, print designer, QR and barcodes, payment adapters, localisation and RTL, voice, reports | 7.15 to 7.19, 7.31 |
| Customer reorder estimates, scan-to-order, time and visit campaigns, wholesale pricing tiers, referral and membership identifiers, rewards, commissions, settlement | 7.19, 7.20, 7.22 |

### 13.4 Research-informed clarifications

Technical research changed several requirements from vague to testable. Each clarification is stated with what it
changed:

| Finding | Effect on the specification |
| --- | --- |
| A professional editor's movable panels, split groups and state restoration were studied as a model | adopted as the workspace model in 6.5, without copying its visual design |
| TanStack Table's feature set was studied for column sizing, visibility, filtering, grouping and pinning | adopted as the table requirement, with TanStack Table v9 as the implementation (D-05) |
| `beforeinstallprompt` is not universal and is unsupported on iOS | 7.32 requires capability detection and a manual install path |
| Google Apps Script and Sheets have quotas that can stop requests, so a fallback needs batching, monitoring and backoff | 7.30 and Backend Part 9 require quota awareness and a capability-restricted fallback |
| WCAG 2.2 adds focus-visibility, focus-not-obscured and minimum-target rules that matter for movable panels | adopted in 6.3 and 10.5 |
| OWASP ASVS 5.0.0 gives a verifiable security baseline rather than a checklist of good intentions | adopted as NFR-SEC-01 |
| The newest published OpenAPI version is 3.2.1, but tooling compatibility is what decides | resolved as XC-03: 3.1.0 now, with a documented review trigger |
| A short requirements sketch had no lifecycle or offline-finality rule | resolved in 8.1 and 7.30 |

### 13.5 The ten items that must never be guessed

The audit identified ten questions an implementer is most tempted to answer by inventing something. Each has a decision,
and none is guessed:

| Item | Answer | Decision |
| --- | --- | --- |
| Final frontend framework and native wrapper | React 19, TypeScript and Vite; Capacitor 8.6 and Tauri 2.12 for wrappers | D-01, D-22, D-23 |
| Exact local database per platform | Dexie 4 over IndexedDB in the browser and PWA; SQLite behind the Capacitor wrapper | D-07 |
| Fallback capability matrix and transaction scale | an operation-class list with a per-class limit | D-33, Backend Part 9 |
| Failover thresholds and the recovery gate | a 90-second decision, a confirmed-loss rule, an explicit failback and a completion gate | D-08, NFR-DR-03 |
| Target countries and tax rules | Pakistan first with every province researched; the United Kingdom and United States modelled; jurisdiction is data | D-52, D-54 |
| Exact messaging, payment and marketplace providers | a provider registry, configuration, sandbox first, no provider hardcoded | D-30, D-32, D-72 |
| Legal consent and retention details | obligation classes per jurisdiction, retention floors, consent versioning | D-53, D-69 |
| AI provider and self-hosting capacity | a provider registry, a local-model option, retrieval as a larger-deployment capability | D-19, D-20 |
| Tenant licensing model | an owned entitlement layer, atomic quota enforcement and a commercial switch | D-35 |
| Measurable service levels, recovery point and recovery time | ratified in 10.2, each with a proving drill | D-73 |

### 13.6 Recommended enterprise capabilities, and how they are labelled

Some capabilities were **proposed** rather than requested by the owner. All were accepted and are specified, and they
are listed here so the record distinguishes them:

| Proposed capability | Specified in |
| --- | --- |
| A workspace with docks, tabs and a command palette | 6.5, 7.1 |
| A report builder rather than a fixed report list | 7.14 |
| An audit centre for investigation rather than a log viewer | 7.28 |
| A plugin lifecycle with signatures and rollback | 7.27 |
| Command-level AI governance rather than a single AI switch | 7.18 |
| A generated conformance suite as the definition of a finished backend | Backend Part 12 |

### 13.7 The audit conclusion

Every finding above is closed as a documentation act, with one exception class: findings that can only be closed by
running something. Those are not quietly marked done — they are the verification tasks and proof obligations in Part 15
and in the acceptance register of Document 04.

---

## Part 14 — Decisions

### 14.1 The register

One hundred and four decisions, D-01 to D-104, with no gap in the sequence (§14.4 records D-93 to D-104, added in v3.2.1). Appendix D is the register in full; the groups below
show how the decisions distribute across the product.

| Group | IDs | Count |
| --- | --- | --- |
| Client and frontend | D-01 to D-07, D-22, D-23, D-24, D-28, D-82, D-83 | 13 |
| Backend, data and portability | D-08 to D-14, D-17, D-18, D-21, D-35, D-37, D-43, D-44 | 13 |
| Realtime, search and AI | D-16, D-19, D-20 | 3 |
| Contracts, quality and testing | D-21, D-27, D-38, D-56, D-57 | 5 |
| Hosting, deployment and observability | D-15, D-16, D-25, D-26, D-29, D-36, D-58 | 7 |
| Integration, payments and messaging | D-30, D-31, D-32 | 3 |
| Universal platform and verticals | D-34, D-41, D-42, D-45, D-46, D-47 | 6 |
| Extensibility, theming and security | D-39, D-40 | 2 |
| Configuration and jurisdiction | D-49 to D-58 | 10 |
| Channels, pricing, tracking and providers | D-59 to D-72 | 14 |
| Quality targets | D-73 | 1 |
| Language, plain words and localisation | D-74 to D-81 | 8 |
| Domain routing | D-84 | 1 |
| Vendor Commerce Ecosystem | D-85 to D-91 | 7 |
| Surfaces | D-92 | 1 |

### 14.2 The twelve decisions that most shape the product

| Decision | What it means for the business | Alternative rejected, and why |
| --- | --- | --- |
| D-01 React 19 with Vite, no server-rendering bridge | the counter, the field app and the customer app are one build with durable offline work | a server-rendered bridge cannot carry an offline outbox |
| D-08 an authored outbox with fencing, not an off-the-shelf sync engine | the offline promise holds on the database the owner actually runs | mature engines need PostgreSQL or ship beta MySQL connectors |
| D-11 MariaDB 10.11 now, with portability tested | the owner's real host works today without locking the future | requiring a newer engine delays the business for no benefit it can see |
| D-16 conditional polling as the declared primary transport on shared hosting | the product is honest about what the host can do instead of shipping a broken "live" feature | WebSockets are unavailable on the host |
| D-33 the Google fallback is optional | the owner is never forced into Google as a platform dependency | making it mandatory creates a vendor trap |
| D-39 no administrator-reachable code execution | a plugin cannot take down the business or exfiltrate data | arbitrary plugin code is convenient and indefensible |
| D-41 one universal product, three presets | the owner can become a department store or a pharmacy without buying another system | a per-industry fork multiplies maintenance forever |
| D-46 switching industries never deletes data | the transformation is reversible and safe | destructive switching would make owners afraid to configure |
| D-52 jurisdiction as versioned, effective-dated rule sets | the same product is lawful in Punjab, Sindh, the United Kingdom or the United States without code change | hardcoding one country's rules makes the product unsellable elsewhere |
| D-60 Meta as a catalogue feed, stated as a limitation | no promise of a capability that does not exist | there is no public Marketplace listing API to promise |
| D-66 pricing with a mandatory trace | the owner can always explain a price to a customer | a price with no explanation is unauditable and unarguable |
| D-70 maps free by default, paid on demand | no recurring cost before the business needs it, and no re-architecture when it does | a paid maps commitment before launch is an unexplainable bill |

### 14.3 Rejected alternatives

The rejected alternatives are carried in Part 3.1, next to the decision they lost to. A decision recorded without its
alternative is a preference, not a decision, so the two are kept together.

### 14.4 Decisions D-93 to D-104 — platform adaptability, experience and governance

These twelve decisions were taken by the owner on 2026-11-27 to close the gap between the configuration principle
(`§0.3.1`) and the product's actual behaviour. They extend the register from `D-01`–`D-92` to `D-01`–`D-104` with no gap in
the sequence, and each carries the alternative it beat.

| ID | Decision | Why it matters to the business | Alternative rejected |
| --- | --- | --- | --- |
| **D-93** | The interface is **role-aware, not role-fixed**: an experience profile per role (tenant-owned, user-overridable) drives landing route, navigation, widgets, columns, density, terminology and AI presence. | One product serves an owner and a counter boy without teaching either of them the other's screens, and without maintaining two applications. | Two separate applications (owner app, staff app) — doubles maintenance and splits the mental model; or one fixed interface — forces every role through the owner's information density. |
| **D-94** | **One shell architecture with two workspace modes**, Guided and Power, switchable per role and per user, preserving open work across a switch. | A busy counter gets a calm, guided surface; a manager gets tabs, splits and shortcuts — from the same build, with no feature loss. | Two shells as two products (current state) — the reason the interface feels like two products today; or a single mode — either too dense for a cashier or too slow for an accountant. |
| **D-95** | **All nine domain AI agents ship in the architecture**, activated progressively, each inside the module where its decision is made, governed from one AI Control Centre. | The owner's differentiating intelligence reaches the work instead of sitting in a settings tab, and can be switched on per agent as confidence grows. | A subset of three agents — abandons the differentiation; or all nine fully autonomous at launch — unacceptable risk and unauditable outcomes. |
| **D-96** | **Canonical terminology with contextual length variants and configured synonyms.** Canonical: Supplier, Stock, Customer, Purchase Order (PO), Warehouse. Renames are configuration, and reach screens, documents, reports and exports together. | A new employee, a printed invoice and the navigation all say the same word; a tenant that says "Vendor" gets "Vendor" everywhere without a fork. | Per-screen free choice of words (current state) — the documented cause of users not being able to build one mental model; or a fixed vocabulary with no renaming — blocks resale to businesses with their own language. |
| **D-97** | **AI autonomy is a four-plus-one ladder set per agent, per role and per task class**, defaulting to *Suggest*, with *Autonomous* available only to the owner for explicitly approved workflows. | AI can start useful on day one and earn autonomy as its outcomes justify it, without ever moving money on its own by default. | A single global AI setting — too blunt for a business with a cashier, an accountant and an owner; or no autonomy levels — makes AI either useless or unsafe. |
| **D-98** | **The admin panel is a first-class product surface**: the Business Configuration Studio, organised in six sections, with precedence display, plain-language explanation, impact preview, versioning and rollback. | This is what makes the platform sellable to other wholesalers without maintaining a separate version of the software per customer. | Treating the admin panel as an ordinary settings page — the current state, and the reason configuration still becomes a developer conversation. |
| **D-99** | **The configuration test is a release gate** (`§6.6`): a behaviour that cannot be configured must name one of three lawful exceptions — accounting/fiscal integrity, security/tenant isolation, or a technical constraint with a named owner and dated review. | The owner's promise of "no developer for ordinary configuration" becomes provable rather than aspirational, and the exceptions become visible debt instead of hidden hardcoding. | A verbal principle with no gate — which is how the current product reached a state where the principle is documented and the interface does not honour it. |
| **D-100** | **Tenant readiness from day one on a single-tenant launch**: every configuration is tenant-scoped, versioned and stored as data, and the first launch runs one business. | The first customer gets a real system immediately, and the hundredth customer needs no re-architecture. | Building single-tenant and refactoring later — the most expensive rewrite in software; or launching multi-tenant — premature commercial and support burden. |
| **D-101** | **Approval is defined as three tests together**: real-user validation, the owner's approval, and the configuration-readiness test. | A feature is not "done" because it works on seed data, nor because it looks right — it is done when a real user completes the task, the owner accepts it, and the owner can change its behaviour without a developer. | Definition of done as "builds and lints" — the current state, and the source of the friction between documented completion and experienced quality. |
| **D-102** | **Data honesty is a release gate** (`§10.7`): no screen, drawer, report or AI response may render a business value that is not derived from a live record. Placeholders, default limits, implied statuses and synthetic process chains are defects. | The product's entire value rests on the assumption that what is on screen is true; one fabricated figure voids that assumption for every other figure. | Demo-quality fallbacks when live data is missing — acceptable in a prototype, indefensible in a system that decides credit and stock. |
| **D-103** | **Every module answers four questions in a fixed order before records**: what happened, what is at risk, what should I do next, where is this in the lifecycle. Activity and audit come last. | This is the difference between a decision-support system and a filing cabinet, and it is the single behaviour that most reduces the time from noticing a problem to resolving it. | Raw-table-first screens (current state in most modules) — the documented cause of users not knowing what a screen is for. |
| **D-104** | **Backend cutover precedes further feature work**, and the frontend defects of `DOCS/09-AUDITS/DESIGN_SYSTEM_FRONTEND_UX_DEFECT_REGISTER.md` precede cutover. | Building new capability on a dishonest, inconsistent UI multiplies the correction cost; cutting over before honesty is fixed ships the dishonesty into production with real money attached. | Continuing to add features against the simulator — the current trajectory, and the largest execution risk in the programme. |

---

## Part 15 — Verification tasks, assumptions and what is not yet proven

Nothing in this part is a design gap. Each item is a fact not yet measured, or a proof not yet run. All of them are
facts about the world, not open questions about the product.

### 15.1 Verification tasks

| ID | Unknown | What it affects | How it closes |
| --- | --- | --- | --- |
| V-01 | the exact request cost per second allowed to a Shopify app on a standard plan | rate-tuning constants | read the live rate-limit documentation against a real store |
| V-02 | Daraz seller approval time and the enabled API set for a Pakistani seller | Daraz go-live, not the build | register and probe the gateway |
| V-03 | whether OLX Pakistan offers a seller API | OLX beyond assisted posting | ask OLX Group directly |
| V-04 | the daily call quota of the eBay seller account | sync throughput | read the application's rate-limit headers |
| V-05 | whether Meta accepts the tenant's product types in a catalogue feed | Meta enablement | submit a feed to Meta's validator |
| V-06 | Google's exact free-tier counts and prices at enablement | cost forecast only | read the pricing page when billing is enabled |
| V-07 | outbound HTTPS from the shared host to each marketplace and provider host | integration go-live | a connectivity check from the host |
| V-08 | cron granularity and database connection cap on the shared host | reconciliation interval, queue latency | run the host probe |
| V-09 | memory limit, execution time, upload sizes, extension set and disk quota on the shared host | deployment configuration | run the host probe when access is supplied |
| V-10 | whether a failover workflow diagram exists anywhere in the owner's own records | nothing: the failover behaviour is specified as a written state machine in 8.4 and Backend Part 9, which is more precise than a picture | if a diagram exists, reconcile it against the state machine; if not, the state machine stands |
| V-11 | whether every Pakistani provincial rule set is current as at the launch date | a province can be marked unverified and refuse that capability | re-verify each rule set with its citation and named verifier before enabling the province |

### 15.2 Assumptions

An assumption is stated so that, if it turns out to be wrong, the cost is known in advance.

| ID | Assumption | If it is wrong |
| --- | --- | --- |
| A-01 | the owner's product data is the real catalogue and remains the source for import | the import mapping is re-derived; nothing else changes |
| A-02 | one business initially, with branches and warehouses; other tenants later | the tenancy model is already multi-tenant, so no redesign |
| A-03 | Urdu and English are the two launch languages | a third is configuration; the string layer is locale-keyed |
| A-04 | Pakistan is the launch jurisdiction and the owner may operate in one province only | other provinces are already researched and encoded as rule sets |
| A-05 | the counter hardware includes a barcode scanner and a receipt printer | keyboard and camera paths exist, so the product still works |
| A-06 | the owner wants the Google fallback available but optional | it is an optional module, so removing it costs nothing |

### 15.3 What "unverified" means in this specification

A capability marked unverified is **refused at runtime with the reason shown**, not quietly allowed. A vendor fact marked
unverified is **not used to size a build or promise a date**. That is the whole purpose of keeping this part: it lets
the product be honest in front of a customer and in front of its own plan.

**Example.** The owner enables the pharmacy capability for a branch in a province whose rule set is marked unverified.
The sale of a schedule-restricted item is refused, and the message names the missing verification and who is responsible
for it. Over-the-counter sales, stock, purchasing and reporting all continue to work. Nothing is guessed, and the owner
is never told that his business is compliant when the software cannot know that.

### 15.4 Preset backlog, recorded rather than dropped

Four universal business templates are wanted and are not among the three launch presets: **transport and logistics,
petroleum and fuel retail, liquid-measured goods, and service businesses**. Each is recorded here as preset backlog. Each
needs its requirements written to preset depth, and each is expected to need configuration only — which is exactly what
the fourth-industry test in Document 04 exists to prove.

---

## Part 16 — What this specification defines, and what a build must deliver

### 16.1 The four documents as one deliverable

| Document | What it settles |
| --- | --- |
| Comprehensive PRD (this document) | the product: scope, requirements, workflows, rules, decisions, audit and registers |
| Backend Technical PRD | the server: architecture, data model, API contract, logic, security, sync, failover, operations |
| Frontend Technical PRD | the client: surfaces, shell, screens, components, states, permissions in the interface, budgets |
| Implementation, Integration and Acceptance | delivery: phases, dependencies, integrations, tests, acceptance, deployment, handover |

### 16.2 What a build must produce

A build of this specification delivers, in this order of value:

1. A counter that sells, offline, with receipts and correct stock and ledger effects.
2. A catalogue with fitment, cross-reference, substitutes and barcodes, and a supplier and purchasing cycle that
   receives what it orders.
3. Customer demand tracked to fulfilment or refusal, with the customer told either way.
4. Field selling with routes, visits, orders and collections, and warehouse operations that match.
5. Reporting, accounting and the settings that let the owner run the business without a developer.
6. The additional surfaces, the fallback application, channels, pricing engine, tracking, maps, AI and the provider
   layer.

### 16.3 Definition of done for the documentation phase

The documentation phase is done when all of the following are true, and not when four files exist:

1. The four documents exist, and each is readable on its own.
2. Every requirement, feature, screen, endpoint, event and decision carries an identifier, and the registers agree
   across all four documents.
3. Every conflict is resolved with a stated rule and recorded, not silently dropped.
4. Every fact that is not proven is labelled, with the way it will be proven.
5. The four documents pass the automated gates described in Part 13 of Document 04: self-containment, internal
   consistency,
   and repository consistency.
6. No claim of readiness appears anywhere without the evidence behind it.

### 16.4 What this phase does not deliver

No application code, no schema change, no deployment, no configuration of the owner's live environment. Implementation
begins only on the owner's instruction.

---

## Part 17 — Vendor Commerce Ecosystem (VCE)

### 17.1 Purpose

This module transforms the ERP from a traditional inventory system into a configurable multi-vendor commerce ecosystem where the Platform Owner can operate:

- Marketplace.
- Dropshipping network.
- Consignment platform.
- Fulfilment network.
- Dark store network.
- B2B wholesale marketplace.
- B2C marketplace.
- Franchise network.
- Service providers network.
- Hyperlocal commerce network.

using configurable rules, workflows, permissions, ownership models and fulfilment models.

### 17.2 Core principle: configuration over restriction

Nothing inside the Vendor Module is hardcoded. The Platform Owner controls:

- What vendors see.
- What vendors can edit.
- Which screens exist for vendors.
- Which fields exist for vendors.
- Which actions exist for vendors.
- What commissions apply.
- Which fulfilment model applies.
- Which channels are connected.
- Which workflows apply.

through configuration, policies, permissions and rules.

### 17.3 Vendor business models

The system supports unlimited business models, expressible as configuration:

| Model | Code | Description |
| --- | --- | --- |
| Marketplace Vendor | MV | Vendor uploads products, owns stock, fulfils orders. Platform earns commission. |
| Consignment Vendor | CV | Vendor sends stock to our warehouse. Vendor owns stock. Platform fulfils. Settlement after sale. |
| Fulfilled By Platform | FBP | Vendor owns stock. Stock stored in our warehouse. We pick, pack, ship, return, support. |
| Vendor Fulfilled | FBV | Vendor receives orders, packs, ships. |
| Dropshipping Vendor | DS | Stock remains with supplier. Order routed to supplier. Supplier ships directly. |
| Wholesale Vendor | WS | Vendor sells to dealers. Bulk pricing, MOQ, wholesale catalogs. |
| Franchise Vendor | FR | Central stock, franchise branches, revenue sharing. |
| Custom Hybrid | HY | Owner combines any models. E.g. Electronics = FBP, Fashion = Consignment, Furniture = FBV, Mobile = Dropship. |

### 17.4 Vendor portal builder

Instead of a fixed portal, the owner builds the vendor portal from dynamic sections:

- Orders.
- Products.
- Inventory.
- Payouts.
- Analytics.
- Customers.
- Support.
- Returns.
- Marketing.
- Documents.
- Advertisements.
- Campaigns.
- Reviews.
- Chat.
- Warehouse Stock.
- Finance.
- Settlement.
- API.
- AI Assistant.

Each section may be: shown, hidden, read-only, editable, or approval-required. The owner configures this per vendor, per vendor group, per vendor type, per category, per country, per plan, per role, or by custom rule.

### 17.5 Vendor permissions matrix

Vendor permissions are controlled by:

- Vendor.
- Vendor group.
- Vendor type.
- Category.
- Country.
- Plan.
- Role.
- Custom rules.

**Example.** Vendor A may create products and update pricing, but may not view customers, chat with customers, or export data.

### 17.6 Vendor inventory ownership framework

Every vendor stock record tracks:

- **Ownership:** vendor-owned, platform-owned, consignment, channel-owned, partner-owned.
- **Location:** vendor warehouse, our warehouse, 3PL warehouse, store, transit, fulfilment centre, dark store.
- **Three-way ownership:** physical owner, financial owner, fulfilment owner (tracked separately).

### 17.7 Fulfilment engine

Selectable per order, per product, per region:

- FBP (Fulfilled By Platform).
- FBV (Fulfilled By Vendor).
- FBD (Fulfilled By Daraz).
- FBL (Fulfilled By Lazada).
- FBA (Fulfilled By Amazon).
- FBW (Fulfilled By Walmart).
- Dropship.
- Hybrid.

**Rule-based routing.** Example: Karachi orders → FBP. Lahore orders → Vendor. International → Amazon FBA.

### 17.8 Vendor warehouse visibility

The vendor may monitor (configurable):

- Stock.
- Reserved.
- Available.
- Picking.
- Packing.
- In transit.
- Returned.
- Quarantined.
- Damaged.
- Lost.
- Disposed.
- Cycle count variance.
- Ageing inventory.
- Dead inventory.

### 17.9 Vendor product governance

The owner controls, per vendor or vendor group:

- ☐ Create product.
- ☐ Edit product.
- ☐ Clone product.
- ☐ Upload images.
- ☐ Change price.
- ☐ Change SKU.
- ☐ Change weight.
- ☐ Change tax.
- ☐ Publish listing.
- ☐ Delete product.
- ☐ Submit for review.

Each is independently configurable.

### 17.10 Vendor pricing control

The engine supports:

- Cost plus.
- Margin.
- Markup.
- Commission.
- Channel pricing.
- Region pricing.
- Tier pricing.
- B2B pricing.
- B2C pricing.
- Contract pricing.
- VIP pricing.

**Rules engine.** Example: IF Category = Electronics THEN Markup = 15%, Minimum Margin = 7%, Maximum Discount = 10%.

### 17.11 Vendor customer access control

The owner decides, per vendor:

- ☐ See customer name.
- ☐ See phone.
- ☐ See email.
- ☐ Chat customer.
- ☐ Call customer.
- ☐ See address.
- ☐ Export customer.
- ☐ View order history.

Sensitive data masking is supported.

### 17.12 Vendor communications hub

Channels:

- Portal chat.
- WhatsApp.
- SMS.
- Email.
- In-app messaging.
- Tickets.
- Announcements.
- Broadcasts.
- AI-translated communication.

### 17.13 Vendor settlement engine

Advanced settlements supporting:

- Commission.
- Storage fees.
- Fulfilment fees.
- Advertising fees.
- Penalty fees.
- Return fees.
- Subscription fees.
- Reward credits.
- Manual adjustments.
- Tax deductions.

Auto-generated statements.

### 17.14 Vendor performance center

Metrics:

- SLA.
- Cancellation rate.
- Defect rate.
- Returns %.
- Refund %.
- Delivery time.
- Review score.
- Response time.
- Inventory accuracy.
- Late shipment %.

Configurable scoring.

### 17.15 Vendor AI copilot

Vendor AI is limited by permissions. It may:

- Draft listings.
- Generate SEO.
- Generate descriptions.
- Generate keywords.
- Generate images.
- Analyse pricing.
- Analyse competitors.
- Suggest reorders.
- Suggest bundles.
- Forecast demand.
- Answer vendor questions.

The owner may disable any capability.

### 17.16 Vendor app builder

A dedicated vendor mobile app. The owner decides which features to enable:

- Orders.
- Inventory.
- Products.
- Analytics.
- Messaging.
- Returns.
- Fulfilment.
- Settlements.
- AI.
- Custom modules.

Without development.

### 17.17 Vendor compliance center

- Documents.
- Tax certificates.
- KYC.
- NDA.
- Contracts.
- Insurance.
- Licenses.
- Expiry tracking.
- Risk scoring.
- Automatic suspension rules.

### 17.18 Vendor marketplace control tower

Owner dashboard showing:

- Total vendors.
- Revenue.
- GMV.
- Fulfilment mix.
- Settlement risk.
- Vendor SLA violations.
- Commission earnings.
- Marketplace health score.
- Top vendors.
- Top categories.
- Vendor growth.
- Vendor churn.

### 17.19 Vendor policy engine

The brain of the module. Rules examples:

```
IF Vendor Type = Gold THEN Marketplace Fee = 3%
IF Category = Electronics THEN Require Product Approval
IF Return Rate > 20% THEN Suspend Listings
IF Rating < 2.5 THEN Manual Review
IF Vendor Country = Pakistan THEN Enable COD
IF Vendor Plan = Enterprise THEN Enable Customer Chat
```

No hardcoded behaviour. Everything driven from the policy engine.

### 17.20 Final PRD statement for VCE

The Vendor Commerce Ecosystem is fully metadata-driven, policy-driven, workflow-driven, permission-driven and configuration-driven. Every screen, field, action, workflow, fulfilment model, visibility rule, commission rule, inventory ownership rule, settlement rule, customer access rule, AI capability, communication channel and integration is configurable by the Platform Owner without requiring source code changes. The platform supports Amazon-style, Walmart-style, Daraz-style, Lazada-style, Shopify-style, FBA/FBM/FBD-like models, consignment, dropshipping, marketplace, wholesale, franchise and custom hybrid commerce models simultaneously within the same tenant. This module serves as a revenue operating system rather than a simple vendor management feature.

**Screens.** SCR-VCE-PORTAL, SCR-VCE-PERMS, SCR-VCE-OWNERSHIP, SCR-VCE-FULFILL, SCR-VCE-WH-VIEW, SCR-VCE-PROD-GOV, SCR-VCE-PRICING, SCR-VCE-CUST-ACCESS, SCR-VCE-COMMS, SCR-VCE-SETTLE, SCR-VCE-PERF, SCR-VCE-AI, SCR-VCE-APP-BUILDER, SCR-VCE-COMPLIANCE, SCR-VCE-TOWER, SCR-VCE-POLICY.

**Identifiers.** FR-VCE-01 to FR-VCE-30; decisions D-85 (inventory three-way ownership), D-86 (vendor fulfilment model registry), D-87 (vendor settlement engine), D-88 (vendor AI copilot permissions), D-89 (vendor portal as configurable sections), D-90 (vendor compliance automation), D-91 (vendor policy engine as brain).

---

## Part 18 — Language: plain words, and English, Urdu and Roman Urdu

This part is a product requirement, not a translation task. Most people who use this system every day did not learn
English formally, work in a busy shop, and read at speed. The difference between "Transaction Reconciliation" and "Check
the day's cash" is the difference between a screen that gets used and a screen that gets worked around. Language is
therefore specified here, at the same depth as billing or stock.

### 18.1 Who the product is written for

| User | Reads | What that demands |
| --- | --- | --- |
| Cashier, counter assistant | Urdu comfortably, some English, Roman Urdu on a phone | short Urdu-first labels, icons, no long sentences |
| Workshop staff, mechanic | Urdu; English only for part numbers | part numbers and codes never translated or reshaped |
| Salesman on a route | Roman Urdu and Urdu | Roman Urdu as a real language, not an afterthought |
| Storekeeper | Urdu, numbers | big labels, few words, clear units |
| Manager, accountant | English and Urdu | both, at equal depth, including reports and errors |
| Owner | English and Urdu | can set the language policy for the business and for each person |
| Customer | Urdu mostly | receipts, messages and the customer app in their language |
| Supplier, driver | Urdu or English | the same rules on the partner surfaces |

A feature that only works in English is not finished for this business. That is the standard, and Part 18.16 makes it
measurable.

### 18.2 The plain-language standard

Every user-facing string follows these rules. They apply to labels, buttons, menus, headings, field names, help text,
empty states, success messages, notifications, receipts, printed documents and error messages.

| Rule | What it means | Wrong | Right |
| --- | --- | --- | --- |
| L-01 | One idea per label, as short as the meaning allows | "Proceed to finalise the sale transaction" | "Complete sale" |
| L-02 | Use the word the staff already say, not the formal synonym | "Remuneration", "Liquidation", "Dispensation" | "Payment", "Clear stock", "Issue" |
| L-03 | No technical term in the user interface | "Idempotency key mismatch", "Payload rejected", "500 Internal Server Error" | "This bill was already sent. Nothing was saved twice." |
| L-04 | Say what happened and what to do next, in that order | "Error: X-409" | "The customer's credit limit is full. Take a part payment, or ask the manager to approve." |
| L-05 | No sentence longer than 18 words in a transactional path | a two-line explanation inside a dialog | the same meaning in one short line, with detail behind a "why" link |
| L-06 | Numbers, currency and dates formatted for the reader, never raw | "1500.5" | "Rs 1,500.50" |
| L-07 | The same thing has the same name everywhere: screen, print, report, export | "Bill" on one screen and "Invoice" on another | one term, and the owner can change it once for the whole business |
| L-08 | No jokes, no idioms, no sports or weather metaphors | "sweating the stock", "in the red" | plain statements |
| L-09 | No blame | "You entered it wrong" | "The phone number needs 11 digits" |
| L-10 | Never show a code without a sentence | "E_CREDIT_LIMIT" | "Credit limit is full" plus, for support, the code in small text |
| L-11 | Icons and colour carry meaning alongside words, never instead of words where money is involved | a red dot only | a red dot and the words "Not paid" |
| L-12 | No forced simplification: a word that is genuinely the right word stays | — | "Credit note", "Consignment", "Warranty" are kept where they are the real thing, with a one-line explanation on first use |

The last rule matters as much as the others. Stripping meaning out of a label to make it shorter produces a screen that
is wrong, not simple. The test is not "is this easy?" but "would the person doing this job understand it without asking,
and would they still be doing the right thing?".

#### 18.2.1 Words that are usually worth replacing

This is a guide, not a fixed dictionary: the right word depends on the screen, and the owner's own terminology wins
(18.13).

| Formal or technical | Plainer | Keep the formal word when |
| --- | --- | --- |
| Remuneration / Disbursement | Payment | never, in the interface |
| Utilise | Use | never |
| Initiate / Commence | Start | never |
| Terminate | Stop, Cancel, End contract | a contract is being legally ended |
| Proceed | Continue, Next | never |
| Requisition | Request, Order request | the business itself uses "requisition" |
| Ascertain | Check, Find out | never |
| Discrepancy | Difference, Short | a supplier's short delivery is being recorded formally |
| Reconciliation | Check against, Match | month-end accounting, with a short explanation |
| Authenticate | Sign in | never |
| Configuration | Settings | never |
| Notification | Alert, Message | never |
| Deduction | Cut, Taken off | payroll-style statements |
| Liquidation | Clearing, Selling off | legal or insolvency context |

#### 18.2.2 Message patterns

Four message shapes cover nearly every case, and each has a fixed structure so a user learns it once:

1. **Blocked action:** what is stopping it, then the way forward. "Stock is 2, you entered 5. Reduce the quantity or
   order more."
2. **Saved, not sent:** what is safe, then what will happen. "Bill saved on this device. It will send when the internet
   returns."
3. **Needs approval:** who can approve, and why. "Discount is above your limit. The manager can approve it."
4. **Something failed:** what failed, what was not lost, what to do. "The printer did not respond. The bill is saved;
   print again from the bill list."

### 18.3 What is never simplified away

Plain language does not mean vague language. These must stay exact, even when the words are long:

- money amounts, tax rates, tax names as the law names them, and totals;
- part numbers, OEM codes, barcodes, chassis and registration numbers, batch numbers and expiry dates;
- units of measure and the difference between pieces, litres, kilograms and metres;
- legal and statutory text: prescription particulars, schedule classifications, warranty terms, licence numbers;
- dates and effective periods on prices, promotions and rule sets;
- anything a customer could dispute. If a simplification changes what a number means, it is a defect.

### 18.4 The languages the product supports

| Locale | Script and direction | Role |
| --- | --- | --- |
| `en` English | Latin, left to right | default for administration, contracts, exports and the owner's own reports |
| `ur` Urdu | Nastaliq (Arabic script), right to left | the working language of the counter, the workshop and the customer |
| `ur-Latn` Roman Urdu | Latin, left to right | the language people type on phones; a real locale with its own authored text, never transliterated at runtime |
| any further locale | as its script requires | added by configuration and translation, with no code change (D-78) |

Roman Urdu being a separate locale is deliberate: "Bill save ho gayi hai" is not a transliteration produced by a machine
on the fly, it is text someone wrote and someone checked. A runtime transliterator produces nonsense on the words that
matter most — the ones about money.

### 18.5 The four display modes

The administrator chooses how the product shows language. The choice is a business setting, and a second of it is a
personal setting inside it.

| Mode | What the user sees | Why a business would choose it |
| --- | --- | --- |
| **English only** | English | a head office, an auditor, an English-speaking team, or a market with no Urdu need |
| **Urdu only** | Urdu, right to left | a counter where nobody reads English and mixing languages slows people down |
| **English with Urdu** | the English label with the Urdu beneath it, and Urdu answers where the user chose Urdu | a mixed team, training, a shop where staff are learning; the most common choice at the start |
| **English with Roman Urdu** | the English label with Roman Urdu beneath it | staff who type on phones in Roman Urdu and read Urdu script slowly |

Bilingual modes display **two resolutions of the same key**, never two different strings typed separately. That is what
stops the English and the Urdu drifting apart after the third change (D-76).

**What the administrator controls**

1. which languages are enabled at all;
2. which display mode is active;
3. the default language for the business, and the fallback when a translation is missing;
4. whether a user may choose their own language, and within which set;
5. whether a user may choose their own display mode, or whether the business mode is fixed;
6. the terminology the business prefers, per term (18.13);
7. the language used on printed documents and messages to customers, per customer where needed;
8. who may edit and who may publish translations.

**What a user may change, when the policy allows it:** their own language and, separately, whether they want the second
language shown beneath the first. A cashier who is comfortable in Urdu can keep the shared terminal in bilingual mode and
still read Urdu-first, without changing anyone else's screen.

### 18.6 No text in the code: how a string is stored

Every user-facing string is a key with values, never a literal written into a screen.

```
key:      pos.cart.complete_sale
context:  the button that finishes a sale and opens the payment step
en:       Complete sale
ur:       فروخت مکمل کریں
ur-Latn:  Farokht mukammal karein
```

| Rule | Requirement |
| --- | --- |
| Namespaced keys | keys are grouped by module and screen area, so a module can be translated, reviewed and shipped on its own |
| No concatenation | sentences are whole; a value is never built by gluing fragments, because word order differs between the languages |
| Placeholders | named and typed, formatted per locale at render time, never interpolated as raw numbers |
| Plural and count forms | declared as plural forms, not `1 item(s)` |
| Length tolerance | the interface is designed for the longest of the enabled languages, not for English and then squeezed |
| Context | every key carries a note for the translator: where it appears and what it means |
| Ownership | keys belong to the module that owns the screen, and are reviewed with it |
| Deletion | a key is retired, never deleted, so old printed references and audit records still resolve |

### 18.7 Coverage, fallback and missing text

| Rule | Behaviour |
| --- | --- |
| Fallback chain | the user's choice, then the business default, then English; a missing value never blocks a screen |
| Never a raw key | if every language is missing, the screen shows a neutral placeholder and the gap is recorded — a user never sees `pos.cart.complete_sale` |
| Gap register | every missing value is listed with its key, module and the release it is expected in |
| Coverage gate | a module cannot be released with less than full coverage of its **transactional** strings: buttons, fields, validation, errors, totals, receipts |
| Non-transactional text | help text and long explanations may trail by one release, and the screen says so quietly rather than showing English inside an Urdu sentence |
| Administrator visibility | the coverage of each language, per module, is visible in the admin panel, with a way to jump straight to the gaps |
| Machine drafts | an AI-drafted value counts as missing until a human approves it (D-79) |

### 18.8 Formatting: dates, numbers, money and digits

| Item | Rule |
| --- | --- |
| Numbers | grouped and decimal-formatted per locale; the business sets whether Latin digits (1, 2, 3) or Urdu digits (۱، ۲، ۳) appear in Urdu |
| Money | currency symbol and position per locale, the same stored amount everywhere; the printed amount is never re-rounded by a different locale |
| Dates | written in a form the reader recognises, with the month spelled out where ambiguity is possible; the stored value is unchanged |
| Time | 12-hour with a clear am/pm in both scripts |
| Units | translated words, unchanged numbers: "2 kg" in English, "۲ کلو" in Urdu, never a converted quantity |
| Percentages and tax | the number is the number; only the label changes |
| Sorting and search | sorting follows the locale's collation for names, and codes always sort as codes |

**Example — the same invoice line, three languages.** One stored line, three renderings, one meaning:

| Field | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Item | Brake pad, front | بریک پیڈ، اگلا | Brake pad, agla |
| Quantity | 2 pcs | ۲ عدد | 2 adad |
| Rate | Rs 1,850.00 | روپے ۱,۸۵۰.۰۰ | Rs 1,850.00 |
| Total | Rs 3,700.00 | روپے ۳,۷۰۰.۰۰ | Rs 3,700.00 |

### 18.9 Mixed direction, and why codes are sacred

Urdu runs right to left; part numbers, phone numbers, currency amounts and codes run left to right. Mixing them badly is
the most common way a bilingual interface becomes unusable.

| Rule | Requirement |
| --- | --- |
| Direction isolation | a code, number or Latin brand name inside Urdu text keeps its own direction and is never re-ordered |
| No reshaping | Latin letters are not joined or mirrored; part numbers are never altered to "look" Urdu |
| Mirrored layout | navigation, tables, form order, icons with direction (back, next, chevrons) mirror in Urdu; clocks, checkmarks, media controls and logos do not |
| Alignment | text aligns to the reading direction; numbers align on the decimal in tables regardless of language |
| Punctuation | the full stop, comma and question mark follow the sentence's language, not the interface's |
| Truncation | a truncated label is a defect in any language; the layout expands or wraps first |
| Print | receipts and documents mirror layout in Urdu, with the same totals in the same order of logic |

**Example — the case that breaks most systems.** An invoice line reads: `فلٹر آئل — PN: W712/80 — ۲ عدد — Rs 1,120.00`.
The part number stays left to right and intact, the quantity is Urdu, the amount is its own token. A developer who
renders that string by simple concatenation will produce `W712/80` reversed or split. Part 18.9 is the requirement; the
Frontend Technical PRD Part 21 is the mechanism.

### 18.10 Documents, print and the customer's language

- Every printed document, message and email resolves its language from the **customer's** preference, then the business
  default, never from the language of the person who pressed print.
- A bilingual document is a real layout, with both languages present, not a wider column of English with Urdu wrapped
  underneath at random.
- Statutory text — prescription particulars, schedule notices, tax statements, warranty terms — is printed in the
  language the jurisdiction requires, and the product never shortens it to fit.
- Receipts carry the number, date and total in a way both languages agree on.
- A reprint never changes language silently; the language used is recorded with the print.

### 18.11 Messages, notifications and the assistant

| Channel | Language rule |
| --- | --- |
| In-app notifications | the reader's language |
| SMS and WhatsApp to a customer | the customer's language, short by default, and every message has a version that fits one SMS segment |
| Email | the customer's language, falling back to the business default |
| Printed slips for staff | the branch's language setting |
| AI assistant | answers in the language of the question, and can be told to answer in another; its interface is localised like any other screen |
| Voice | recognises Urdu and Roman Urdu input where the device supports it, and says what it heard before acting |

**Example — one message, three customers, one event.** An order is ready for collection.

- English: `Your order is ready. Collect it at the counter. Order 4471.`
- Urdu: `آپ کا آرڈر تیار ہے۔ کاؤنٹر سے لے لیں۔ آرڈر ۴۴۷۱۔`
- Roman Urdu: `Aap ka order tayyar hai. Counter se le lein. Order 4471.`

Same event, same template, three values — not three templates maintained by hand.

### 18.12 Search and input in three languages

- Search matches what people actually type: Urdu script, Roman Urdu, English and part numbers, with normalisation of
  spelling variants and common Roman spellings of the same Urdu word.
- A product found in one language is found in the others, because names are data with values per language, not three
  separate products.
- Barcode, SKU and OEM search are unaffected by language and always exact.
- Voice input accepts Urdu and Roman Urdu where the device offers it, shows what it heard, and never commits without
  confirmation.

### 18.13 The owner's control of words

The owner can change the words the business uses without a developer:

| Control | Example |
| --- | --- |
| Business terminology | "Bill" instead of "Invoice", "Party" instead of "Customer", "Godown" instead of "Warehouse" |
| Per-term override | change one term in one language and every screen, print and report follows |
| Module wording | a different word for the same concept in two modules only where the business genuinely uses two words |
| Help text | add one line of local guidance to a field, in the languages enabled |
| Do-not-change list | codes, statutory text and money labels are locked against casual edits |

**Example — "Party" is a real decision.** Many Pakistani trading businesses call a customer a "party" and a bill a
"bill". Others say "customer" and "invoice". The product ships with one default and lets the owner change it once, in
both languages, from settings. Nobody edits a screen to do this, and the printed document follows the same choice.

### 18.14 Adding a language later, and how AI helps

A fourth language — Arabic, Sindhi, Pashto, Chinese — is configuration plus translation: a locale row with its script and
direction, a module-by-module translation set, review, and publish. No code, no new build, no fork (D-78).

AI shortens the drafting, and never replaces the review:

| Step | Who | What happens |
| --- | --- | --- |
| 1 Draft | AI | drafts values for a module using the glossary, the approved terminology and existing approved values as reference |
| 2 Mark | system | every drafted value is stored as a draft, visibly marked, and counts as missing for coverage |
| 3 Review | a named reviewer | accepts, edits or rejects each value; a rejection records the reason so the glossary improves |
| 4 Publish | an administrator with the publish permission | publishes a versioned release of the language pack |
| 5 Verify | QA | runs the pseudo-locale and right-to-left checks, and a native speaker spot-checks the transactional screens |
| 6 Audit | system | records who drafted, who reviewed, who published, and when, per module |

The glossary is enforced during drafting: a term the owner has fixed cannot be re-translated by the machine. Where a
language has a right-to-left script, the release also carries its mirroring checks.

### 18.15 What the language system must never do

- Never store a string in a component, a template or a database column where nobody can find it.
- Never let two screens invent different words for the same thing.
- Never show English inside an Urdu sentence without saying why.
- Never translate a code, a statutory phrase or an amount.
- Never let a machine translation reach a customer unreviewed.
- Never make a language change require a deployment.

### 18.16 The language requirements, in full

Each is numbered so a test can be written against it. Acceptance is stated in the row; Document 04 Part 7.4 collects
them into the acceptance register.

| ID | Requirement | Acceptance |
| --- | --- | --- |
| L-01 | Every user-facing string resolves through a translation key | a build check fails if a literal string is rendered in a component |
| L-02 | Every key carries a namespace, a context note and its owning module | the translation manager shows context for 100 percent of keys |
| L-03 | No concatenated sentences; placeholders are named and formatted per locale | a swapped-order language renders correctly |
| L-04 | Plural and count forms are declared per locale | "1 item" and "5 items" are correct in all three locales |
| L-05 | English, Urdu and Roman Urdu all ship complete for transactional strings | coverage gate passes per module before release |
| L-06 | Urdu is full right-to-left, including navigation, tables, forms and printed documents | the right-to-left audit passes with no mirrored icon errors |
| L-07 | Roman Urdu is an authored locale in Latin script, left to right | no value is produced by runtime transliteration |
| L-08 | Codes, part numbers, phone numbers and amounts keep their own direction inside Urdu text | the mixed-content test passes for 20 sample strings |
| L-09 | Part numbers and codes are never translated or reshaped | a byte comparison of the printed code against the stored code passes |
| L-10 | The interface tolerates the longest enabled language without truncation | six-width visual check in every enabled language |
| L-11 | Dates, numbers, money and units format per locale from one stored value | one stored amount renders correctly in three locales |
| L-12 | Urdu digit display is a business setting; Latin digits remain available | switching the setting changes display only, never stored values |
| L-13 | Four display modes exist and are chosen by the administrator | each mode is selectable and visibly distinct |
| L-14 | Display mode is a tenant setting, with an audited change | the change is recorded with actor, time and before/after |
| L-15 | A user may choose their own language and second-language preference when policy allows | the preference persists across devices |
| L-16 | Bilingual modes render two resolutions of the same key | a key with only one value shows the fallback plus a gap indicator for administrators |
| L-17 | The business sets the default language and the fallback order | a new user sees the business default before choosing |
| L-18 | Customers have their own language for documents and messages | a receipt prints in the customer's language |
| L-19 | The administrator controls which languages are enabled at all | a disabled language cannot be selected by any user |
| L-20 | Module-level localisation is supported and independently releasable | one module's language pack publishes without touching others |
| L-21 | A missing translation never shows a raw key or a blank | the fallback chain applies in every tested case |
| L-22 | Every gap is listed with key, module and target release | the gap register matches the coverage report |
| L-23 | Transactional coverage must be complete before a module is released | the gate blocks a release with one missing button label |
| L-24 | Non-transactional text may trail one release, and the screen says so quietly | an Urdu screen shows no unexplained English sentence |
| L-25 | A new locale is added by configuration and translation only | a fourth language is enabled with no code change |
| L-26 | A locale carries its script, direction and formatting rules as data | a right-to-left locale mirrors without a new build |
| L-27 | Translation releases are versioned and can be rolled back | rolling back restores the previous language pack |
| L-28 | Language packs are cached and delivered as deltas | a user sees a language change within one load |
| L-29 | AI may draft translations; drafts are marked and count as missing | an unreviewed draft cannot be published |
| L-30 | A named human reviews before publish, per module | the audit shows reviewer identity per module |
| L-31 | A glossary constrains terminology during drafting and review | a fixed term cannot be re-translated by the machine |
| L-32 | Rejections record a reason and improve the glossary | the glossary gains the term after review |
| L-33 | Draft, review and publish are separate permissions | a reviewer without publish permission cannot publish |
| L-34 | Every language action is audited | actor, action, key, before and after are recorded |
| L-35 | Error and validation messages explain what happened and what to do | the message pattern test passes for the top 40 errors |
| L-36 | No technical term appears in the user interface | the terminology scan finds no banned term in any screen |
| L-37 | The owner can override business terms without a developer | changing one term updates screens, print and reports |
| L-38 | Voice input works in Urdu and Roman Urdu where the device supports it, with confirmation | the dictated quantity is shown for confirmation before it is used |
| L-39 | Search finds a product typed in any enabled language or as a code | the same product is returned for all four input forms |
| L-40 | The language system never requires a deployment to change text | a term change is live without a release |

### 18.17 Worked examples

**Example 1 — a cashier who reads Urdu, at a bilingual terminal.** The mode is English with Urdu. The button reads
`Complete sale` with `فروخت مکمل کریں` beneath it. The cashier taps it. The terminal is offline, so the message is:

- English: `Saved on this device. It will send when the internet returns.`
- Urdu: `اس ڈیوائس پر محفوظ ہو گیا۔ انٹرنیٹ آنے پر خود بھیج دیا جائے گا۔`

The cashier does not have to know what "sync" means, and the message is true: the bill is already durable on the device.

**Example 2 — a blocked sale in three languages.** Stock is 2 and the cashier typed 5.

| Language | Message |
| --- | --- |
| English | `Only 2 in stock. Reduce the quantity or order more.` |
| Urdu | `اسٹاک میں صرف ۲ ہیں۔ تعداد کم کریں یا مزید منگوائیں۔` |
| Roman Urdu | `Stock mein sirf 2 hain. Tadaad kam karein ya mazeed mangwaein.` |

**Example 3 — a technical failure, told plainly.** The printer does not answer.

| Language | Message |
| --- | --- |
| English | `The printer did not respond. The bill is saved. Print it again from the bill list.` |
| Urdu | `پرنٹر نے جواب نہیں دیا۔ بل محفوظ ہے۔ بل کی فہرست سے دوبارہ پرنٹ کریں۔` |
| Roman Urdu | `Printer ne jawab nahi diya. Bill mahfooz hai. Bill list se dobara print karein.` |

**Example 4 — the owner changes one word, everywhere.** The owner prefers "Party" to "Customer" and "Bill" to "Invoice".
They change two terms in settings, in English and Urdu. Within one load: the counter says "Party", the invoice is titled
"Bill", the customer app says "Party", the printed receipt says "Bill", reports and exports follow, and the audit records
who changed it and when. No screen was edited, no developer was called, and nothing was deployed.

### 18.18 How the language is resolved, end to end

```mermaid
flowchart TD
    A[User opens a screen] --> B{User language set?}
    B -- yes --> C[Use user language]
    B -- no --> D[Use business default language]
    C --> E{Display mode}
    D --> E
    E -- English only --> F[Render English]
    E -- Urdu only --> G[Render Urdu, right to left]
    E -- English with Urdu --> H[Render English plus Urdu of the same key]
    E -- English with Roman Urdu --> I[Render English plus Roman Urdu of the same key]
    F --> J{Value present?}
    G --> J
    H --> J
    I --> J
    J -- yes --> K[Format numbers, money, dates for the locale]
    J -- no --> L[Take the next language in the fallback chain]
    L --> M{Any value found?}
    M -- yes --> K
    M -- no --> N[Neutral placeholder, gap recorded, administrator sees it]
    K --> O[Render with correct direction and mixed-content isolation]
    N --> O
```

Read it as the rule the rest of this part states: the user's choice, the business default, English, then a recorded gap —
and never a raw key on screen.

### 18.19 What must be true before this part is called finished

1. A cashier can complete a sale, take a payment and print a receipt entirely in Urdu, and entirely in Roman Urdu.
2. The administrator can switch between the four modes, and the switch shows on every screen, print and report.
3. No screen, template or message contains a hardcoded user-facing string; the build check proves it.
4. Coverage of transactional strings is complete in all three languages, per module.
5. A missing value never reaches a user as a key, a blank or an unexplained English sentence.
6. The owner can rename a business term without a developer, and the change reaches print and reports.
7. The right-to-left audit and the mixed-content test pass, with part numbers intact.
8. A fourth language can be enabled in configuration, with no deployment.

---

## Part 19 — Registers

The four appendices below are complete and internal to this document: the requirements, the features, the screens and
the decisions. They are the registers every other part refers to, and they are generated so that they cannot drift from the requirement, feature, screen and decision records they
describe.

| Appendix | Contents |
| --- | --- |
| A | every registered requirement, with priority and acceptance |
| B | every feature, by family, with the screens and API that serve it |
| C | every screen, with route, roles and priority |
| D | every decision, with layer, chosen option and reversibility |

The language requirements of Part 18 are numbered `L-01` to `L-40` and are listed in Part 18.16 with their acceptance,
so they are readable in the part that explains them rather than buried in a register.

### Appendix A - The complete requirement register

**184 requirements** across **43** groups, each with its priority and its acceptance value. This is the authoritative list: a requirement that is not here does not exist, and one that is here cannot be dropped without changing this appendix.

| ID | Area | Requirement | Priority | Acceptance |
| --- | --- | --- | --- | --- |
| SUC-01 | SUCCESS | Bill-to-receipt time for a 5-line cash sale | P0 | ≤ 20 s median, ≤ 35 s p90 |
| SUC-02 | SUCCESS | Sales completed during a 4-hour internet outage | P0 | 100% (policy-permitting), with 0 duplicates |
| SUC-03 | SUCCESS | Offline-sale reconciliation accuracy at day close | P0 | 100% of bills matched, difference = 0 |
| SUC-04 | SUCCESS | Fiscal invoice clearance success (online) | P0 | ≥ 99.5% first attempt; 100% eventually cleared or explicitly failed |
| SUC-05 | SUCCESS | Stock accuracy (physical vs system) after first full count | P0 | ≥ 98% |
| SUC-06 | SUCCESS | Owner time to answer "how did we trade today?" | P0 | ≤ 60 s from login |
| SUC-07 | SUCCESS | Support tickets caused by UI confusion in month 1 | P0 | ≤ 2 per user |
| PRD-AUTH-001 | AUTH | All authentication MUST be server-side; browser storage MUST NOT contain access or refresh tokens. Cookie sessions (`__Host-`, `HttpOnly`, `Secure`, `SameSite=Lax`) + CSRF for the web app; device-bound tokens for terminals. | P0 | Token absent from localStorage/IndexedDB; CSRF rejected without token |
| PRD-AUTH-002 | AUTH | Passkeys (WebAuthn) MUST be supported for staff login; password login MUST remain available. POS terminals SHOULD use passkey + PIN unlock. | P0 | Login with passkey succeeds; PIN unlock ≤ 2 s; 5 failures → lockout 60 s |
| PRD-AUTH-003 | AUTH | Every permission check MUST be enforced server-side per object, per field and per action; the UI reflects permissions but never *is* the control. | P0 | Forbidden field absent from JSON, export, PDF, webhook, AI context, SSE |
| PRD-AUTH-004 | AUTH | Field-level visibility MUST be configurable per role: cost, margin, supplier bank, CNIC, commission, internal notes. | P0 | Restricted role receives no such keys in any response |
| PRD-AUTH-005 | AUTH | High-risk actions MUST require step-up re-authentication + mandatory reason + audit: void, refund, discount above limit, price override, credit override, stock adjustment posting, journal posting, permission change, key rotation, restore, bulk export. | P0 | Each action prompts and records actor, reason, timestamp, before/after |
| PRD-AUTH-006 | AUTH | Separation of duties MUST be enforced: the creator of a purchase order, expense, journal or credit override MUST NOT be its sole approver. | P0 | Same-user approval blocked with a clear reason |
| PRD-AUTH-007 | AUTH | Shared terminals MUST support instant user switch; the session MUST auto-lock after a configurable idle period (default 120 s) and on drawer close policy. | P0 | Switch ≤ 3 s; locked screen reveals no customer data |
| PRD-AUTH-008 | AUTH | Devices MUST be enrolled with a device-generated keypair; MAC address MUST NOT be used as identity. Credentials MUST be revocable; revoked devices MUST be unable to sync. | P0 | Revoked device sync returns 403 with a human message; queued work retained |
| PRD-AUTH-009 | AUTH | A support mode MUST exist: time-limited, consent-gated, read-only by default, visibly banner-flagged, fully audited. | P1 | Support session expires automatically; every action attributed to support user |
| PRD-AUTH-010 | AUTH | Sessions and devices MUST be listable and revocable by the user and by an admin. | P1 | Revoking a session kills access within 60 s |
| PRD-OFF-001 | OFF | Effective offline policy MUST be computed server-side, signed, and cached on device; the device MUST display policy source and expiry | P0 | Changing branch policy changes device behaviour within one sync |
| PRD-OFF-002 | OFF | Offline grace MUST be measured against the server-signed `offline_expires_at`. Clock rollback > 5 min MUST force revalidation | P0 | Backdating device clock does not extend grace |
| PRD-OFF-003 | OFF | Queued work MUST NEVER be deleted by expiry, logout-with-pending, revocation or upgrade. It MUST be exportable | P0 | 200-op queue survives app update and revocation |
| PRD-OFF-004 | OFF | The device MUST show: saved locally → sending → accepted (with final number) → needs review → failed | P0 | Every state visible per transaction, not per batch |
| PRD-OFF-005 | OFF | Storage guard: warn at 80% of the local data budget, enter read-only at the reserved floor | P0 | Simulated quota exhaustion behaves as specified |
| PRD-OFF-006 | OFF | Conflict-rate kill switch: if a device/module exceeds 2% conflicts in 24 h, offline MUST be disabled for it and the owner alerted | P1 | Threshold breach flips policy and notifies |
| PRD-SYN-001 | SYN | Every op MUST be idempotent; replaying the same op 5× MUST produce exactly one business effect | P0 | Automated test asserts single invoice |
| PRD-SYN-002 | SYN | Delta sync MUST use a server-assigned monotonic cursor; full refresh only on enrolment, schema change or authorised repair | P0 | Sync payload for an idle day < 20 KB |
| PRD-SYN-003 | SYN | Financial, stock, permission and fiscal entities MUST be server-authoritative; the client MUST rebase or surface a conflict, never silently overwrite | P0 | Conflict visible with both versions and a resolution choice |
| PRD-SYN-004 | SYN | Daily per-device reconciliation report MUST compare local vs server-accepted sale counts and totals | P0 | Difference must be 0 to close the cash session |
| PRD-SYN-005 | SYN | Sync MUST run incrementally on reconnect, be cancellable, and respect battery/network hints; a "sync now" action MUST exist where permitted | P0 | Airplane-mode test syncs 50 ops in < 30 s on 3G |
| PRD-SYN-006 | SYN | Sync transport and conflict engine MUST sit behind an internal interface so a third-party engine can be adopted later without UI change | P1 | Engine swap requires no screen changes |
| PRD-OFF-010 | OFF | An offline sale MUST be blocked if locally cached available quantity < requested, unless branch policy sets a tolerance; any tolerated shortfall flags `stock_exception` | P0 | Selling the last unit on two terminals never silently duplicates stock |
| PRD-OFF-011 | OFF | Offline receipts MUST be labelled "provisional sale receipt", show a TMP reference, and MUST NOT display a fiscal invoice number | P0 | Receipt text verified in screenshot test |
| PRD-OFF-012 | OFF | Offline credit sales MUST be limited to the last-known available credit; the UI MUST explain the refusal in one sentence | P0 | Sale above limit refused with plain-language reason |
| PRD-OFF-013 | OFF | Local sequences MUST be namespaced `TMP-<branch>-<device>-<seq>` and MUST never be presented as a legal number anywhere (screen, PDF, WhatsApp, export) | P0 | Grep test across templates returns zero TMP in fiscal fields |
| PRD-RT-001 | RT | The client MUST hold at most one realtime connection per tab, shared by all components, torn down on logout | P0 | DevTools shows 1 stream after navigating 10 screens |
| PRD-RT-002 | RT | Server messages MUST carry invalidation hints only (`{type, entity, id, version, scope}`), never record bodies | P0 | Captured stream contains no PII |
| PRD-RT-003 | RT | Streams MUST pause when hidden, coalesce ≥ 500 ms, dedupe by event id, ignore stale versions, reconnect with backoff + jitter | P0 | 30 s hidden → 0 messages; reconnect after network flap |
| PRD-RT-004 | RT | **SSE MUST NOT be served by PHP-FPM workers** (each connection pins a worker). It MUST be served by the event-loop runtime (FrankenPHP/Octane worker mode) or a dedicated hub | P0 | 200 idle streams consume < 5% of one core |
| PRD-RT-005 | RT | A screen MUST show "last updated" and a manual refresh when live updates are unavailable | P0 | Offline/stale banner visible |
| PRD-RT-006 | RT | Fixed-interval polling MUST be impossible to add without a recorded exception | P1 | Lint/CI check for `setInterval(fetch…)` |
| PRD-POS-001 | POS | Scan-or-search MUST work from any screen state; a barcode typed fast MUST resolve to a product without a visible spinner | P0 | 20 scans in 30 s, all resolved |
| PRD-POS-002 | POS | Cart MUST support qty edit, unit conversion, line/bill discount within permitted limit, tax, notes, salesperson, price source indicator | P0 | Price source shown as "wholesale / customer / qty-break" |
| PRD-POS-003 | POS | Customer selection MUST show balance, available credit, price level, and **open demands with availability** (arrived / on order / held) | P0 | Arrived demand can be added to cart in one tap |
| PRD-POS-004 | POS | Split payments MUST be supported (cash + card + wallet); method-specific fields only appear for the chosen method | P0 | Mixed cash+card sale balances to zero |
| PRD-POS-005 | POS | Hold/resume MUST be shared across terminals at the same branch and survive app restart | P0 | Terminal A holds → Terminal B resumes |
| PRD-POS-006 | POS | The POS MUST never block the sale on fiscal clearing: it issues the provisional receipt, then upgrades to fiscal when cleared, and reprints on demand | P0 | Clearance failure does not lose the sale |
| PRD-POS-007 | POS | Discount above the cashier's limit MUST trigger manager approval inline (not a separate screen) with reason capture | P0 | Approval in < 5 s without leaving the cart |
| PRD-POS-008 | POS | Every destructive action (clear cart, void line, cancel sale) MUST confirm and MUST be undoable where reversible | P0 | Accidental clear recovers within the session |
| PRD-POS-009 | POS | Keyboard-first operation MUST be complete; shortcuts MUST be discoverable via `?`; F-keys configurable | P1 | Full sale executable keyboard-only |
| PRD-POS-010 | POS | Offline state MUST be a visible badge with queue count and last-sync time, not a modal | P0 | Badge reflects reality within 2 s |
| PRD-POS-011 | POS | Receipt reprint MUST be available from the invoice and marked DUPLICATE | P0 | Reprint clearly marked |
| PRD-POS-012 | POS | The cart MUST autosave after every mutation so a browser crash or power cut loses nothing | P0 | Kill browser mid-cart → cart restored |
| PRD-CAT-001 | CAT | Products MUST support code, OEM/cross-reference numbers, alternate barcodes, brand, category, unit + pack size, fitment (make/model/year/engine), images | P0 | Search by OEM number finds product |
| PRD-CAT-002 | CAT | Price levels (retail/wholesale/customer/qty-break) MUST be effective-dated with a visible price history | P0 | Scheduled price change applies on date only |
| PRD-CAT-003 | CAT | Duplicate detection MUST run on create/import (code, barcode, name similarity) and offer review, never auto-merge | P0 | Creating a duplicate shows a warning with a merge path |
| PRD-CAT-004 | CAT | Bulk import MUST show row-level preview: create/update/skip/reject with reasons, and be idempotent on retry | P0 | Same file imported twice creates no duplicates |
| PRD-CAT-005 | CAT | Custom fields MUST be typed, validated, permissioned, and flow to forms, lists, filters, exports and templates | P1 | New field appears everywhere without code |
| PRD-CAT-006 | CAT | Services and bundles MUST be distinguishable item types; services MUST NOT affect stock unless configured | P1 | Service sale leaves stock unchanged |
| PRD-INV-001 | INV | Every stock change MUST be an immutable movement linked to a document, actor, reason and timestamp — no direct "set stock" | P0 | Manual DB edit impossible via API |
| PRD-INV-002 | INV | Quantities MUST distinguish on-hand, reserved, available, on-order, in-transit, damaged/quarantine | P0 | Clicking a number explains its composition |
| PRD-INV-003 | INV | Reservations MUST have owner, record link, expiry (default 7 days) and release rules; selling a reserved unit MUST require an audited override | P0 | Expired reservation auto-releases |
| PRD-INV-004 | INV | Transfers MUST support draft → dispatched → received with partial and short receipt + notes | P0 | Short receipt updates both locations correctly |
| PRD-INV-005 | INV | Stock count MUST support freeze windows, count sheets by bin/category, blind count, review, and posting with an adjustment reason | P1 | Sale during count follows the configured rule |
| PRD-INV-006 | INV | Costing method MUST be configured per business (default: weighted average) and applied consistently to sale COGS, returns and valuation | P0 | Recomputing a month's COGS gives identical totals |
| PRD-PUR-001 | PUR | PO MUST load remaining quantities, last purchase rate, price delta and supplier terms; approval MUST follow configured thresholds | P0 | PO above limit routes to approver |
| PRD-PUR-002 | PUR | GRN MUST preload PO lines with ordered / previously received / remaining, and support partial, damaged and rejected quantities | P0 | Partial GRN leaves PO partially received |
| PRD-PUR-003 | PUR | Freight and landed cost MUST be distributable across received lines by value/quantity/weight as configured | P0 | Landed cost visible per unit |
| PRD-PUR-004 | PUR | Supplier shortage outcomes MUST be recorded (not supplied / partial / backorder / discontinued) and feed supplier performance | P1 | Supplier scorecard reflects 3 shortage events |
| PRD-PUR-005 | PUR | Replenishment suggestions MUST explain their inputs (stock, open demands, sales velocity, MOQ, lead time) and MUST NOT auto-create POs | P1 | Suggestion shows its arithmetic |
| PRD-PUR-006 | PUR | A PO MUST be creatable from selected customer demands with quantities and customer context pre-filled | P0 | 3 demands → 1 PO in ≤ 4 clicks |
| PRD-SAL-001 | SAL | Invoice detail MUST show lines, discounts, taxes, payment split, fiscal status, and links to customer, demand, stock movements and returns | P0 | Every number traceable in ≤ 2 clicks |
| PRD-SAL-002 | SAL | Returns MUST support full/partial, reason, condition, restock decision, refund method, COGS reversal and fiscal credit-note handling within the legal window | P0 | Return updates stock, ledger, tax and margin correctly |
| PRD-SAL-003 | SAL | Void/reverse MUST require step-up auth, reason, and produce a linked reversal (never a deletion) | P0 | Audit shows original + reversal |
| PRD-SAL-004 | SAL | Invoices MUST be reprintable, shareable (PDF/WhatsApp) and copyable by reference | P0 | Share opens with the correct document |
| PRD-SAL-005 | SAL | Sales list MUST filter by date/branch/customer/product/salesperson/status with saved views and cursor pagination | P0 | 100k invoices paginate in < 300 ms |
| PRD-CUS-001 | CUS | Customer profile MUST show balance, credit limit/available, terms, price level, ledger, invoices, demands, visits, notes | P0 | Available credit never shown as a negative surprise |
| PRD-CUS-002 | CUS | Credit check MUST run at order/invoice (configurable) and be re-validated at posting; overrides require approval + reason | P0 | Override recorded with approver |
| PRD-CUS-003 | CUS | Quick-create customer MUST need only a name and phone, with dedupe check before save | P0 | ≤ 15 s to create at the counter |
| PRD-CUS-004 | CUS | Demands MUST be first-class: source, priority, promised date, supplier, linked PO, state machine (Waiting → Sourcing → On Order → Partially Arrived → Arrived → Customer Informed → Fulfilled / Could Not Arrange) | P0 | Every state has defined next actions and validations |
| PRD-CUS-005 | CUS | Arrival MUST notify via "prepare message" with copy/WhatsApp and MUST record sent-status only on user confirmation | P0 | No false "sent" claims |
| PRD-CUS-006 | CUS | A "What to do today" queue MUST open the exact record and action for each task | P1 | Each row deep-links to the workflow |
| PRD-FIN-001 | FIN | Cash session MUST open with float, track sales/receipts/expenses/drops, close with counted cash and variance; variance above tolerance blocks closure without approval | P0 | Day report totals reconcile to the ledger |
| PRD-FIN-002 | FIN | Payment methods MUST be pluggable adapters (cash, card terminal, bank transfer, cheque, JazzCash, Easypaisa, RAAST via bank/PSP) with method-specific fields only | P0 | Adding a provider requires no POS code change |
| PRD-FIN-003 | FIN | Cheque lifecycle MUST include received → deposited → cleared/bounced, with bank charges and balance reinstatement on bounce | P0 | Bounce restores customer balance and posts charges |
| PRD-FIN-004 | FIN | Payment status MUST come from a verified provider callback/webhook, never from a browser redirect | P0 | Forged redirect cannot mark paid |
| PRD-FIN-005 | FIN | Expenses MUST support draft → approval → paid, with category, attachment and tax where applicable | P1 | Approval trail visible |
| PRD-RPT-001 | RPT | Every report MUST state its definition, period, filters, costing basis and generation time | P0 | Header shows all five |
| PRD-RPT-002 | RPT | Every KPI/chart MUST drill to the underlying filtered records respecting permissions | P0 | Chart segment → list → record |
| PRD-RPT-003 | RPT | Exports MUST be async for > 5k rows, permission-filtered, audited, and expire (7-day signed links) | P0 | 50k-row export audited and downloadable once |
| PRD-RPT-004 | RPT | Reports MUST read rollups, not live aggregates, and MUST show "as of" | P0 | Dashboard p95 ≤ 250 ms at 500k invoices |
| PRD-PRT-001 | PRT | A Local Device Agent MUST provide silent ESC/POS printing, drawer kick, scanner input and scale reads over authenticated localhost, working without internet | P0 | Receipt prints with no dialog, printer unplugged → queued + retry |
| PRD-PRT-002 | PRT | Print jobs MUST be durable and reprintable; failures MUST NOT block the sale | P0 | Out-of-paper test passes |
| PRD-PRT-003 | PRT | Template designer MUST show true paper/label geometry with overflow/quiet-zone validation and test-print calibration | P1 | 58 mm and 80 mm outputs not clipped |
| PRD-PRT-004 | PRT | Printed barcodes MUST be verified by scanning before a template is published | P1 | Generated label scans to the right product |
| PRD-PRT-005 | PRT | Documents MUST be registered (type, entity, version, creator, hash) and served via short-lived signed URLs | P0 | Unauthorised link expires in 5 min |
| PRD-NOT-001 | NOT | Channel ladder MUST be: in-app → web push → SMS → WhatsApp template, choosing the cheapest channel that satisfies urgency and consent | P0 | Offer notification uses in-app only when user is active |
| PRD-NOT-002 | NOT | Every outbound message MUST record channel, template, cost, provider id, delivery state and business link | P0 | Monthly cost per branch is reportable |
| PRD-NOT-003 | NOT | Owner MUST set per-channel and per-branch monthly budgets with hard stops and alert thresholds | P0 | Budget exhausted → queue, don't send |
| PRD-NOT-004 | NOT | Notification dedupe MUST prevent duplicate reminders for the same event (e.g. order already placed) | P0 | 1 message per event per recipient |
| PRD-NOT-005 | NOT | Customer preferences (channel, quiet hours, opt-out) MUST be honoured and auditable | P0 | Opt-out blocks sends immediately |
| PRD-NOT-006 | NOT | "Sent" MUST mean provider-accepted; "delivered/read" only when the provider says so | P0 | UI distinguishes all three |
| PRD-AI-001 | AI | AI MUST run with the requesting user's permissions; retrieved rows MUST be filtered server-side before the model sees them | P1 | Restricted role never receives cost data in any answer |
| PRD-AI-002 | AI | AI MUST classify intent: read-only / proposed change / high-risk; only read-only executes without confirmation | P1 | "Change customer phone" shows before/after then waits |
| PRD-AI-003 | AI | Tool calls MUST be allow-listed per role, parameter-validated, rate-limited and logged with arguments (redacted) | P1 | Unknown tool is refused |
| PRD-AI-004 | AI | Retrieved documents and records MUST be treated as untrusted input; instructions inside them MUST NOT alter tool permissions | P1 | Injection test corpus passes |
| PRD-AI-005 | AI | Answers that cite numbers MUST show period, filters and record links; insufficient data MUST be stated, never invented | P1 | Golden-question eval ≥ 95% |
| PRD-AI-006 | AI | AI MUST be used for: reorder suggestions, duplicate detection, demand-supplier matching, doc extraction (draft only), summarisation, anomaly flags | P1 | Each has a visible "why" |
| PRD-AI-007 | AI | Cost controls MUST exist: per-user/day token budget, timeout, circuit breaker, graceful degradation message | P1 | Budget exhaustion shows a clear fallback |
| PRD-ADM-001 | ADM | A Control Centre MUST centralise: business profile, branches, numbering, taxes, roles, fields, modules, integrations, offline policy, retention, backups | P0 | All settings reachable in ≤ 2 levels |
| PRD-ADM-002 | ADM | Settings changes MUST show impact preview, validation, and audit; high-impact settings require confirmation | P0 | Changing tax rate warns about effective date |
| PRD-ADM-003 | ADM | An integration health screen MUST show connection state, last success, error and retry for every provider | P0 | Broken integration visible within 1 min |
| PRD-ADM-004 | ADM | Reconciliation console MUST unify: offline vs server sales, stock exceptions, cash variances, unmatched payments, fiscal failures, webhook failures | P1 | Each exception links to the record and a fix action |
| PRD-ADM-005 | ADM | Backup status, last restore drill, RPO/RTO must be visible; restore requires step-up auth and produces a verification report | P0 | Restore drill recorded monthly |
| PRD-ADM-006 | ADM | Data retention MUST be configurable per class (business 7y, fiscal 6y, security logs 12m, AI 90d, device on logout) | P0 | Purge job respects settings and logs itself |
| PRD-FBR-001 | FBR | The system MUST implement an **adapter interface** for fiscal providers (PRAL direct, licensed integrators) with sandbox and production modes | P0 | Switching provider requires configuration only |
| PRD-FBR-002 | FBR | Online sales MUST clear before the fiscal invoice is presented as final; the customer receipt is upgraded when the UIN returns | P0 | Receipt shows UIN + QR when cleared |
| PRD-FBR-003 | FBR | Offline sales MUST issue a **non-fiscal provisional receipt** stating it is not a tax invoice, then clear on reconnect within the legal window; the UI MUST show the pending-clearance queue | P0 | Receipt wording tested; queue visible; no false claim of clearance |
| PRD-FBR-004 | FBR | Failed/rejected submissions MUST enter an exception console with reason, retry, correction and escalation; consumers MUST NOT lose the sale | P0 | Rejection handled end-to-end |
| PRD-FBR-005 | FBR | Amendment/cancellation MUST be supported within the provider's window (72 h) with audit and re-issued document | P0 | Amend produces linked documents |
| PRD-FBR-006 | FBR | Mandatory invoice fields MUST be validated before submission (seller NTN/STRN, buyer NTN/CNIC, HS code, UoM, qty, value, sales tax, further tax where applicable, invoice reference, tax period) | P0 | Invalid HS code blocks submission with a fixable error |
| PRD-FBR-007 | FBR | QR MUST be printable at receipt size and verifiable; the system MUST store the raw provider response as evidence | P0 | QR scans to FBR verification |
| PRD-FBR-008 | FBR | A compliance dashboard MUST show: cleared today, pending, failed, rejected reasons, average clearance latency | P0 | Figures reconcile to invoice counts |
| PRD-FBR-009 | FBR | A documented **legal position** MUST exist for offline selling in each branch (offline enabled/disabled), signed off with a tax advisor | P0 | Written position stored in the repo |
| PRD-RULE-001 | RULE | All money/quantity/stock maths MUST be computed server-side by one versioned rules module: `pricing`, `discount`, `tax`, `rounding`, `costing`, `credit`, `fiscal fields` | P0 | UI showing a different total from server is a P0 bug |
| PRD-RULE-002 | RULE | Rule versions MUST be effective-dated; historical documents MUST recompute under the version in force at their date | P0 | Recomputing last month is stable |
| PRD-RULE-003 | RULE | Money MUST be integer minor units or decimal strings — never binary floats | P0 | Property-based tests on rounding |
| PRD-NUM-001 | NUM | Invoice/PO/GRN/journal numbers MUST be per branch + fiscal year with no gaps for fiscal invoices; cancellations retain their number and show CANCELLED | P0 | Cancelled invoice leaves a visible gap-free record |
| PRD-NUM-002 | NUM | Number blocks MUST be reserved for offline devices to prevent collision at sync | P0 | Two devices offline produce no duplicates |
| PRD-NUM-003 | NUM | Fiscal numbers come only from the fiscal provider | P0 | Local numbers cannot appear in fiscal fields |
| PRD-PRC-001 | PRC | One endpoint MUST resolve price + availability for a customer/branch/quantity context, returning the applied rule and version | P0 | POS, web, app and AI all use it |
| PRD-PRC-002 | PRC | Reference data MUST be versioned and cacheable (`ETag`, `If-None-Match`) with < 5% payload on repeat | P0 | Repeat fetch returns 304 |
| PRD-DQ-001 | DQ | Duplicate review MUST exist for customers, suppliers and products with side-by-side field comparison and merge that preserves history | P0 | Merge keeps invoices linked to the survivor |
| PRD-DQ-002 | DQ | Merge MUST be reversible via an audit record for 30 days | P1 | Unmerge restores links |
| PRD-TRN-001 | TRN | First-run guided setup MUST configure business, branch, tax, numbering, users and print in ≤ 15 minutes with skip/resume | P0 | New branch onboarded from zero in 15 min |
| PRD-TRN-002 | TRN | A first-shift guided mode for cashiers MUST walk through a practice sale on demo data | P0 | Cashier completes a sale unaided after the guide |
| PRD-TRN-003 | TRN | A one-page Urdu cheat sheet MUST be generated from the configured shortcuts | P1 | PDF generated |
| PRD-TRN-004 | TRN | A sandbox/training branch MUST allow full practice without affecting live data or fiscal submission | P1 | Sandbox sales never reach FBR |
| NFR-PERF-01 | NFR | POS local search (20k SKUs, offline) | P0 | p95 ≤ 50 ms |
| NFR-PERF-02 | NFR | Barcode resolve / product search (server) | P0 | p95 ≤ 150 ms |
| NFR-PERF-03 | NFR | Checkout commit (idempotent) | P0 | p95 ≤ 400 ms |
| NFR-PERF-04 | NFR | List screen (50 rows) | P0 | p95 ≤ 300 ms; reference data (cached) ≤ 80 ms |
| NFR-PERF-05 | NFR | Dashboard (rollups) | P0 | p95 ≤ 250 ms |
| NFR-PERF-06 | NFR | DB queries per screen | P0 | ≤ 12, zero N+1 (CI enforced) |
| NFR-PERF-07 | NFR | POS route JS | P0 | ≤ 200 KB gzip; shell ≤ 120 KB |
| NFR-PERF-08 | NFR | LCP / INP / CLS (mid Android, 4G) | P0 | ≤ 2.0 s / ≤ 200 ms / ≤ 0.1 |
| NFR-PERF-09 | NFR | Offline package (20k SKUs, no images) | P0 | ≤ 25 MB; with thumbs ≤ 120 MB |
| NFR-PERF-10 | NFR | Reconnect sync acceptance | P0 | 95% of ops ≤ 60 s |
| NFR-AVL-01 | NFR | Cloud availability | P0 | 99.5%/month; POS continuity independent of cloud |
| NFR-DR-01 | NFR | RPO / RTO | P0 | ≤ 5 min / ≤ 30 min cloud; branch node RPO 0, RTO ≤ 5 min |
| NFR-A11Y-01 | NFR | Accessibility | P0 | WCAG 2.2 AA; zero critical axe violations on primary screens |
| NFR-I18N-01 | NFR | Localisation | P0 | 100% strings externalised; pseudo-locale test; Urdu RTL with mixed digits/codes |
| NFR-DEV-01 | NFR | Support matrix | P0 | Android 10+, Chrome/Edge last 2, Safari iOS 16+, 1366×768+; degraded read-only below |
| NFR-SEC-01 | NFR | Security standard | P0 | OWASP ASVS 5.0.0 (17 chapters) L2 target + API Top 10; evidence per release |
| NFR-SEC-02 | NFR | Rate limits | P0 | 60 req/min/user, 300/min/terminal, 5 logins/15 min, 5 exports/hour |
| NFR-RET-01 | NFR | Retention | P0 | Business 7y · Fiscal 6y · Security logs 12m · AI 90d · Device local cleared on logout |
| PRD-CFG-001 | CFG | The platform MUST NOT hardcode any business rule listed in §0.3.1. | P0 | Hardcode linter passes; no province, currency, rate, commission formula, SLA duration or domain in application code. |
| PRD-DOM-001 | DOM | The platform MUST support Shopify-style custom domain connection with DNS verification and auto-SSL. | P0 | Tenant adds domain, verifies via TXT, SSL auto-provisions, domain routes within 60 minutes of DNS propagation. |
| PRD-DOM-002 | DOM | The platform MUST auto-assign subdomains per surface (shop, pos, api, admin). | P0 | Each subdomain routes to the correct surface without code change. |
| PRD-COM-001 | COM | Commission engine MUST support flat %, category-based, tier-based, vendor-based, product-based, brand-based, marketplace-based, auction/bidding, hybrid and custom formula models. | P0 | Every model is expressible as configuration; no model is hardcoded. |
| PRD-COM-002 | COM | Commission engine MUST support custom formula engine with typed inputs only. | P0 | No free-text expression evaluation; every formula is built from typed inputs. |
| PRD-SLA-001 | SLA | SLA engine MUST support configurable durations (hours, business hours, business days, calendar days, custom) and calendars (24×7, business hours, custom). | P0 | Owner creates a 6-hour business-hours SLA and it fires escalation events correctly. |
| PRD-WL-001 | WL | Enterprise tenants MUST be able to fully white-label the platform (logo, colours, PWA name, splash, login, email domain). | P0 | White-label tenant shows no platform branding. |
| PRD-AI-008 | AI | AI autonomy MUST be configurable at four levels (View Only, Suggest, Suggest + Draft, Execute With Approval, Autonomous) per role and per task class. | P0 | Owner sets cashier to Level 1 and owner to Level 3 for specific workflows; behaviour matches. |
| PRD-AI-009 | AI | AI permissions MUST be a separate layer from user permissions. | P0 | AI cannot see data the user cannot see, even if AI's own permission allows it. |
| PRD-FX-001 | FX | Live currency widget MUST support configurable currencies, FX sources and display order. | P0 | Owner enables 7 currencies, sets PKR as base, switches FX source; widget updates. |
| PRD-SEC-009 | SEC | Screen and terminal lock MUST support PIN, face, fingerprint, passkey, authenticator, OTP and 2FA, with configurable policies. | P0 | Owner configures 120s idle lock with biometric requirement; lock engages correctly. |
| PRD-SEC-010 | SEC | Lock system MUST support event-based locks (drawer close, sale complete, tab blur, offline grace). | P0 | Each event triggers lock as configured. |
| PRD-WFE-001 | WFE | Workflow engine MUST support sequential, parallel, conditional, escalation, delegation, auto-approval, multi-level and dynamic approvers. | P0 | Owner builds a 3-level approval workflow with conditional routing; it executes correctly. |
| PRD-VCE-001 | VCE | Vendor Commerce Ecosystem MUST support all eight business models (MV, CV, FBP, FBV, DS, WS, FR, HY) as configuration. | P0 | Owner enables FBP for Electronics and Consignment for Fashion on the same tenant; both work. |
| PRD-VCE-002 | VCE | Vendor portal MUST be built from configurable sections, not hardcoded. | P0 | Owner hides "Chat" section for Vendor Group A; section disappears for those vendors. |
| PRD-VCE-003 | VCE | Inventory ownership MUST track physical holder, financial owner and fulfilment owner independently. | P0 | Consignment unit shows vendor as financial owner and platform as physical holder and fulfilment owner. |
| PRD-VCE-004 | VCE | Vendor settlement engine MUST support commission, storage fees, fulfilment fees, advertising fees, penalty fees, return fees, subscription fees, reward credits, manual adjustments and tax deductions. | P0 | Settlement statement shows all fee types correctly. |
| PRD-VCE-005 | VCE | Vendor policy engine MUST drive all vendor behaviour; no hardcoded vendor rules. | P0 | Owner creates a rule "IF Return Rate > 20% THEN Suspend Listings"; it fires correctly. |
| PRD-EXT-001 | EXT | The platform MUST support a 10th surface: Browser Extension (Chrome, Edge, Brave, Opera, Firefox). | P1 | Extension captures products, monitors prices, performs quick ERP actions and invokes AI assistant. |
| PRD-PWA-001 | PWA | PWA ecosystem MUST include control centers for install, sync, device capabilities and offline command. | P1 | Each control center shows accurate state and allows configured actions. |
| PRD-DEP-001 | DEP | App distribution MUST include Amazon AppStore and Huawei AppGallery in addition to Play Store and App Store. | P1 | Same build produces artefacts for all four stores. |
| PRD-NOT-007 | NOT | Notification system MUST support Teams, Slack, Telegram and custom providers via the provider registry. | P1 | Owner configures Slack as a notification channel; notifications arrive. |
| PRD-SYN-007 | SYN | Offline conflict resolution MUST support configurable policies (Last Write Wins, Highest Role Wins, Approval Wins, Manual Review, Field-by-Field Merge). | P0 | Owner sets "Highest Role Wins" for pricing conflicts; conflict resolves correctly. |
| PRD-DL-001 | DL | Every entity MUST have a deep link that works on mobile, desktop, tablet, PWA, shared URL, notifications, email, AI responses and QR codes. | P0 | Deep link to `/products/123` opens correctly in every context. |
| PRD-TAB-001 | TAB | Workspace tabs MUST support unlimited logical tabs, 20 active, auto-archive, search, pin and session restore. | P1 | User opens 50 tabs; 20 active, 30 auto-archived; all restorable. |
| PRD-AUD-001 | AUD | Audit trail MUST include session ID, browser fingerprint, approval flow, before/after snapshots, sync source, API source, integration source and reason code. | P0 | Every audit entry contains all fields. |
| PRD-MKT-001 | MKT | Marketplace connector framework MUST include TikTok Shop and PakWheels in Phase 1. | P1 | Both connectors work in sandbox and live modes. |
| PRD-RET-001 | RET | Returns module MUST support Amazon-style RMA workflow with auto-generated return labels, inspection, disposition (restock/refurbish/quarantine/destroy/return-to-vendor), condition grading, partial refunds, restocking fees and customer self-service portal. | P1 | Full RMA workflow completes end-to-end. |
| PRD-ACR-001 | ACR | Platform MUST support AI-driven abandoned cart recovery with configurable sequences, personalised messages and sales team queue for high-value abandons. | P2 | Abandoned cart triggers sequence; recovery rate is measurable. |
| PRD-SUB-001 | SUB | SaaS subscription system MUST support data-driven plans with feature toggles, usage limits, graceful downgrade and unlimited custom plans. | P0 | Owner creates a custom "Gold" plan; tenant onboards to it; quota enforced. |


### Appendix B - The complete feature inventory

**379 features** in **45** families. Every feature carries its priority, the screens that expose it and the API that serves it; a feature with no screen fails the build.

#### Family SHELL - 22 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-SHELL-01 | App switcher across the app family | P0 | SCR-SHELL | GET /v1/me |
| FR-SHELL-02 | Global header | P0 | SCR-SHELL | GET /v1/me; GET /v1/me/permissions; GET /v1/notifications |
| FR-SHELL-03 | Responsive navigation | P0 | SCR-SHELL | GET /v1/me/permissions |
| FR-SHELL-04 | Owner-configurable menu | P1 | SCR-SET-NAV | GET/PATCH /v1/businesses/{businessId} |
| FR-SHELL-05 | Resizable workspace panels | P1 | SCR-SHELL | local |
| FR-SHELL-06 | Global search | P0 | SCR-SEARCH | GET /v1/products/search; GET /v1/barcodes/resolve; GET /v1/customers; GET /v1/suppliers; GET /v1/invoices; GET /v1/orders; GET /v1/documents |
| FR-SHELL-07 | Command palette + shortcuts | P1 | SCR-CMD | local |
| FR-SHELL-08 | Data-dependent forms | P0 | Global | GET /v1/custom-fields |
| FR-SHELL-09 | Show only relevant information | P0 | Global | GET /v1/me/permissions |
| FR-SHELL-10 | Record-centred navigation | P0 | Global | local |
| FR-SHELL-11 | Status-aware actions | P0 | Global | GET /v1/workflows |
| FR-SHELL-12 | Progressive disclosure | P0 | Global | local |
| FR-SHELL-13 | Save without losing place | P0 | Global | local |
| FR-SHELL-14 | Table standard | P0 | Global | local |
| FR-SHELL-15 | Form standard | P0 | Global | local |
| FR-SHELL-16 | Dialog and confirmation standard | P0 | Global | local |
| FR-SHELL-17 | Feedback and recovery | P0 | Global | local |
| FR-SHELL-18 | Help and hints | P1 | Global | local |
| FR-SHELL-19 | Deep links | P1 | Global | local |
| FR-SHELL-20 | Global date/time/number preferences | P1 | Global | GET/PATCH /v1/businesses/{businessId} |
| FR-SHELL-21 | Data traceability | P1 | Global | local |
| FR-SHELL-22 | Accessibility baseline | P0 | Global | local |

#### Family DASH - 12 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-DASH-01 | Owner home dashboard | P0 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-02 | Role-specific dashboards | P1 | SCR-DASH-ROLE | local; GET /v1/reports/catalog |
| FR-DASH-03 | Global date filters | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-DASH-04 | Financial KPI cards | P1 | SCR-DASH | POST /v1/reports/{reportId}/run |
| FR-DASH-05 | Customer KPI cards | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-06 | CRM and sales KPI cards | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; GET /v1/customers; GET /v1/orders |
| FR-DASH-07 | Activity KPI cards | P1 | SCR-DASH | local; GET /v1/notifications |
| FR-DASH-08 | Charts | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-09 | Dashboard tables | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-10 | Dashboard interaction and alerts | P1 | SCR-DASH | local |
| FR-DASH-11 | Analytics directory and drill-down | P2 | SCR-ANALYTICS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-12 | Saved views and scheduled reports | P2 | SCR-RPT-SAVED | GET /v1/reports/catalog; POST /v1/saved-views; POST /v1/reports/exports; GET /v1/reports/exports/{exportId} |

#### Family POS - 17 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-POS-01 | POS main screen | P0 | SCR-POS | local; GET /v1/products/search; GET /v1/barcodes/resolve |
| FR-POS-02 | Barcode scan and search to cart | P0 | SCR-POS, SCR-POS-CHOOSER | GET /v1/barcodes/resolve; GET /v1/products/search |
| FR-POS-03 | Quantity, unit and price editing | P0 | SCR-POS | POST /v1/carts/{cartId}/items; POST /v1/carts/{cartId}/quote |
| FR-POS-04 | Customer selection with context | P0 | SCR-POS-CUSTOMER | GET /v1/customers; GET /v1/customers/{customerId}; GET /v1/customers/{customerId}/open-demands |
| FR-POS-05 | Customer outstanding demands at checkout | P0 | SCR-POS-DEMANDS | GET /v1/customers/{customerId}/open-demands; POST /v1/customer-demands/{demandId}/resolve |
| FR-POS-06 | Discounts and cart actions | P0 | SCR-POS | POST /v1/carts/{cartId}/quote; POST /v1/carts/{cartId}/items |
| FR-POS-07 | Payment screen | P0 | SCR-POS-PAY | POST /v1/pos/checkout/quote; POST /v1/pos/checkout; POST /v1/payments/intents |
| FR-POS-08 | Checkout commit | P0 | SCR-POS | POST /v1/pos/checkout |
| FR-POS-09 | Receipt, print and share | P0 | SCR-POS-RECEIPT | GET /v1/documents/{documentId}/download; local |
| FR-POS-10 | Held bills | P0 | SCR-POS-HELD | GET /v1/carts; GET/PATCH /v1/carts/{cartId} |
| FR-POS-11 | Returns and exchanges at the counter | P1 | SCR-RETURN | POST /v1/returns; POST /v1/returns/{returnId}/approve; POST /v1/returns/{returnId}/complete |
| FR-POS-12 | POS availability and demand feedback | P1 | SCR-POS | GET /v1/products/{productId}/availability; GET /v1/inventory/stock/{productId} |
| FR-POS-13 | Part finder in POS | P1 | SCR-FITMENT | GET /v1/products/search; GET /v1/products/{productId} |
| FR-POS-14 | POS offline behaviour (strict) | P0 | SCR-POS | local; POST /v1/sync/operations |
| FR-POS-15 | Cash session binding | P1 | SCR-POS, SCR-CASH | POST /v1/pos/sessions/open; POST /v1/pos/sessions/{sessionId}/close |
| FR-POS-16 | Quick-create from POS | P1 | SCR-POS | POST /v1/customers; POST /v1/products; POST /v1/customer-demands |
| FR-POS-17 | Multi-till and multi-branch reality | P1 | SCR-POS | GET /v1/me; POST /v1/carts |

#### Family SAL - 9 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-SAL-01 | Invoice list | P0 | SCR-INV-LIST | GET /v1/invoices |
| FR-SAL-02 | Invoice detail | P0 | SCR-INV-DETAIL | GET /v1/invoices/{invoiceId}; GET /v1/orders/{orderId}/timeline |
| FR-SAL-03 | Void, correct and amend | P1 | SCR-INV-DETAIL | POST /v1/returns; GET /v1/invoices/{invoiceId} |
| FR-SAL-04 | Return authorisation and processing | P1 | SCR-RETURN | POST /v1/returns; POST /v1/returns/{returnId}/approve; POST /v1/returns/{returnId}/complete |
| FR-SAL-05 | Warranty claims | P2 | SCR-WARRANTY | POST /v1/returns; GET /v1/invoices/{invoiceId}; GET /v1/documents; POST /v1/documents |
| FR-SAL-06 | Credit and account sales | P0 | SCR-POS-PAY, SCR-CUS-DETAIL | GET /v1/customers/{customerId}; POST /v1/pos/checkout |
| FR-SAL-07 | Sales documents and sharing | P1 | SCR-INV-DETAIL | GET /v1/documents/{documentId}/download; POST /v1/conversations/{conversationId}/messages |
| FR-SAL-08 | Sales register and day book | P1 | SCR-REPORT-SALES | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports; GET /v1/pos/sessions/{sessionId}/summary |
| FR-SAL-09 | Salesperson attribution | P2 | SCR-INV-DETAIL, SCR-COMMISSION | POST /v1/referrals/attribute; GET /v1/commissions |

#### Family CAT - 12 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-CAT-01 | Product list | P0 | SCR-PROD-LIST | GET /v1/products; GET /v1/products/search |
| FR-CAT-02 | Product detail and editor | P0 | SCR-PROD-DETAIL | GET/PATCH /v1/products/{productId}; POST /v1/products/{productId}/barcodes |
| FR-CAT-03 | Item types: product and service | P1 | SCR-PROD-DETAIL | GET/POST /v1/products |
| FR-CAT-04 | Pricing and price history | P0 | SCR-PROD-PRICING | GET /v1/products/{productId}/price; GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-CAT-05 | Bulk price and cost tools | P1 | SCR-PROD-BULK | GET /v1/products/{productId}; PATCH /v1/products/{productId} |
| FR-CAT-06 | Categories, brands, units, tax codes, price levels | P0 | SCR-SET-CATALOG | GET/POST /v1/categories; GET /v1/units; GET /v1/tax-codes; GET /v1/price-levels |
| FR-CAT-07 | Barcodes and code generation | P1 | SCR-BARCODE | POST /v1/products/{productId}/barcodes; GET /v1/barcodes/resolve |
| FR-CAT-08 | Vehicle fitment and part finder | P1 | SCR-FITMENT | GET /v1/products/search; GET /v1/products/{productId} |
| FR-CAT-09 | Cross-references and substitutes | P1 | SCR-PROD-DETAIL, SCR-POS | GET /v1/products/{productId} |
| FR-CAT-10 | Import, export and duplicate review | P1 | SCR-DATA | POST /v1/products/{productId}/barcodes; POST /v1/files/upload-sessions; GET /v1/files/{fileId}; POST /v1/reports/exports |
| FR-CAT-11 | Catalogue quality tools | P2 | SCR-PROD-LIST | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-CAT-12 | Slow-moving and non-moving analysis | P2 | SCR-ANALYTICS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |

#### Family INV - 12 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-INV-01 | Stock overview | P0 | SCR-STOCK | GET /v1/inventory/summary; GET /v1/inventory/stock |
| FR-INV-02 | Stock detail per product | P0 | SCR-STOCK-DETAIL | GET /v1/inventory/stock/{productId}; GET /v1/inventory/movements |
| FR-INV-03 | Movement ledger | P0 | SCR-MOVEMENTS | GET /v1/inventory/movements |
| FR-INV-04 | Stock transfers | P1 | SCR-TRANSFER | POST /v1/inventory/transfers; POST /v1/inventory/transfers/{transferId}/dispatch; POST /v1/inventory/transfers/{transferId}/receive |
| FR-INV-05 | Stock adjustments | P1 | SCR-ADJUST | POST /v1/inventory/adjustments |
| FR-INV-06 | Stock counting and audits | P1 | SCR-COUNT | POST /v1/inventory/adjustments; local |
| FR-INV-07 | Bins, racks, shelves, lots, serials, expiry | P2 | SCR-WH-LOC | GET /v1/warehouses; GET /v1/inventory/stock; POST /v1/inventory/adjustments |
| FR-INV-08 | Warehouse mobile app | P1 | SCR-WH-HOME | local; POST /v1/sync/operations |
| FR-INV-09 | Reservations and customer holds | P2 | SCR-STOCK | POST /v1/inventory/reservations; DELETE /v1/inventory/reservations/{reservationId} |
| FR-INV-10 | Replenishment planning | P1 | SCR-REPLENISH | GET /v1/purchasing/suggestions; POST /v1/purchase-orders/drafts/replenishment |
| FR-INV-11 | Availability breakdown | P1 | SCR-STOCK-DETAIL | GET /v1/products/{productId}/availability |
| FR-INV-12 | Multi-location consistency | P1 | SCR-STOCK | GET /v1/inventory/stock; POST /v1/inventory/adjustments |

#### Family PUR - 12 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-PUR-01 | Purchase order list | P0 | SCR-PO-LIST | GET /v1/purchase-orders |
| FR-PUR-02 | Purchase order builder | P0 | SCR-PO-DETAIL | POST /v1/purchase-orders; GET /v1/suppliers/{supplierId}/price-history |
| FR-PUR-03 | Create PO from customer demand | P1 | SCR-DEM-SOURCE, SCR-PO-DETAIL | POST /v1/purchase-orders/drafts/from-demands |
| FR-PUR-04 | AI-suggested purchase draft | P2 | SCR-PO-DETAIL | POST /v1/ai/drafts/purchase-orders |
| FR-PUR-05 | Approval workflow | P1 | SCR-APPROVALS | POST /v1/purchase-orders/{poId}/approve; GET /v1/workflows |
| FR-PUR-06 | Send to supplier | P1 | SCR-PO-DETAIL | POST /v1/purchase-orders/{poId}/send; POST /v1/conversations/{conversationId}/messages |
| FR-PUR-07 | Goods receipt (GRN) | P0 | SCR-GRN | GET /v1/goods-receipts/from-purchase-order/{poId}; POST /v1/goods-receipts; POST /v1/goods-receipts/{grnId}/complete |
| FR-PUR-08 | Purchase invoice matching | P2 | SCR-PO-MATCH | POST /v1/purchase-orders/{poId}/approve; POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-PUR-09 | Purchase returns | P1 | SCR-PUR-RETURN | POST /v1/returns |
| FR-PUR-10 | Supplier comparison and purchase assistance | P2 | SCR-SUP-COMPARE | GET /v1/suppliers/{supplierId}/performance; GET /v1/suppliers/{supplierId}/price-history |
| FR-PUR-11 | Supplier shortage and market intelligence | P2 | SCR-DEM-DETAIL | POST /v1/customer-demands/{demandId}/resolve |
| FR-PUR-12 | Purchase order printing and portal | P2 | SCR-PO-DETAIL, SCR-VENDOR | POST /v1/purchase-orders/{poId}/send; GET /v1/documents; POST /v1/documents |

#### Family CUS - 10 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-CUS-01 | Customer list | P0 | SCR-CUS-LIST | GET /v1/customers |
| FR-CUS-02 | Customer profile | P0 | SCR-CUS-DETAIL | GET /v1/customers/{customerId}; GET /v1/customers/{customerId}/orders; GET /v1/customers/{customerId}/open-demands |
| FR-CUS-03 | Credit control | P0 | SCR-CUS-CREDIT | GET /v1/customers/{customerId}; POST /v1/customers/{customerId}/order-drafts |
| FR-CUS-04 | Customer types and pricing | P1 | SCR-SET-CUSTOMER | GET/PATCH /v1/customers/{customerId} |
| FR-CUS-05 | Customer statement and reminder | P1 | SCR-CUS-STATEMENT | GET /v1/documents; POST /v1/documents; POST /v1/conversations/{conversationId}/messages |
| FR-CUS-06 | Customer import and deduplication | P1 | SCR-DATA | POST /v1/customers |
| FR-CUS-07 | Customer app and web store | P2 | SCR-SHOP | deferred; GET /v1/products; GET /v1/customers/{customerId}/orders |
| FR-CUS-08 | Scan-to-order and stock audit from customer | P2 | SCR-SHOP-SCAN | GET /v1/barcodes/resolve; POST /v1/customer-demands |
| FR-CUS-09 | Customer portal permissions | P2 | SCR-SHOP | deferred |
| FR-CUS-10 | Reorder suggestions | P2 | SCR-CUS-REORDER | GET /v1/customers/{customerId}/reorder-suggestions; POST /v1/customers/{customerId}/order-drafts; POST /v1/ai/suggestions/reorder |

#### Family ORD - 7 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-ORD-01 | Order capture | P1 | SCR-ORDER-NEW | POST /v1/orders |
| FR-ORD-02 | Order list and filters | P1 | SCR-ORDER-LIST | GET /v1/orders |
| FR-ORD-03 | Order detail and timeline | P1 | SCR-ORDER-DETAIL | GET/PATCH /v1/orders/{orderId}; GET /v1/orders/{orderId}/timeline |
| FR-ORD-04 | Order state changes | P1 | SCR-ORDER-DETAIL | POST /v1/orders/{orderId}/confirm; POST /v1/orders/{orderId}/hold; POST /v1/orders/{orderId}/release; POST /v1/orders/{orderId}/cancel; POST /v1/orders/{orderId}/fulfill |
| FR-ORD-05 | Order-to-sale conversion | P1 | SCR-POS | POST /v1/pos/checkout |
| FR-ORD-06 | Partial fulfilment and backorders | P2 | SCR-ORDER-DETAIL | POST /v1/orders/{orderId}/fulfill |
| FR-ORD-07 | Quotations and estimates | P1 | SCR-QUOTE | GET /v1/quotations; POST /v1/quotations; POST /v1/orders |

#### Family DEM - 15 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-DEM-01 | Demand capture | P1 | SCR-DEM-NEW | POST /v1/customer-demands |
| FR-DEM-02 | Batch demand entry | P2 | SCR-DEM-NEW | POST /v1/customer-demands |
| FR-DEM-03 | Demand dashboard | P1 | SCR-DEM-DASH | GET /v1/customer-demands |
| FR-DEM-04 | Demand list | P1 | SCR-DEM-LIST | GET /v1/customer-demands |
| FR-DEM-05 | Demand detail | P1 | SCR-DEM-DETAIL | GET/PATCH /v1/customer-demands/{demandId} |
| FR-DEM-06 | Demand states | P1 | SCR-DEM-DETAIL | GET /v1/workflows; PATCH /v1/customer-demands/{demandId} |
| FR-DEM-07 | Contextual action contract | P1 | SCR-DEM-DETAIL | PATCH /v1/customer-demands/{demandId} |
| FR-DEM-08 | Find It workflow | P1 | SCR-DEM-FIND | GET /v1/products/search; GET /v1/inventory/stock/{productId}; GET /v1/suppliers |
| FR-DEM-09 | Order It workflow | P1 | SCR-DEM-SOURCE | POST /v1/purchase-orders/drafts/from-demands |
| FR-DEM-10 | Arrival workflow | P1 | SCR-DEM-ARRIVE | POST /v1/goods-receipts/{grnId}/complete; PATCH /v1/customer-demands/{demandId} |
| FR-DEM-11 | Cannot-arrange workflow | P1 | SCR-DEM-DETAIL | PATCH /v1/customer-demands/{demandId} |
| FR-DEM-12 | Customer communication and arrival notice | P1 | SCR-MSG | POST /v1/conversations/{conversationId}/messages |
| FR-DEM-13 | Demand fulfilment into sale | P1 | SCR-POS | POST /v1/pos/checkout; POST /v1/customer-demands/{demandId}/resolve |
| FR-DEM-14 | Demand intelligence | P2 | SCR-DEM-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-DEM-15 | Status compatibility with existing data | P1 | SCR-DEM-DETAIL | local; PATCH /v1/customer-demands/{demandId} |

#### Family FLD - 9 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-FLD-01 | Salesperson home | P1 | SCR-FIELD-HOME | GET /v1/routes; GET /v1/sales-visits; GET /v1/orders |
| FR-FLD-02 | Routes and route planning | P1 | SCR-ROUTES | GET/POST /v1/routes |
| FR-FLD-03 | Visit recording | P1 | SCR-VISIT | POST /v1/sales-visits |
| FR-FLD-04 | Consignment stock issue | P2 | SCR-CONSIGN | POST /v1/inventory/transfers; GET /v1/inventory/movements |
| FR-FLD-05 | Salesperson settlement | P2 | SCR-CONSIGN-SETTLE | POST /v1/inventory/transfers; POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-FLD-06 | Collection recording | P1 | SCR-COLLECT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-FLD-07 | Order taking without stock | P1 | SCR-FIELD-ORDER | POST /v1/orders; POST /v1/customer-demands |
| FR-FLD-08 | Location privacy | P2 | SCR-FIELD-HOME | GET/PATCH /v1/businesses/{businessId} |
| FR-FLD-09 | Delivery and proof of delivery | P2 | SCR-DRIVER | GET /v1/deliveries; POST /v1/deliveries/{deliveryId}/proof |

#### Family PAY - 10 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-PAY-01 | Payment recording | P0 | SCR-PAYMENT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-PAY-02 | Method-specific fields | P0 | SCR-PAYMENT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-PAY-03 | Payment status and follow-up | P1 | SCR-PAYMENT | GET /v1/payments/{paymentId}; POST /v1/payments/{paymentId}/refunds |
| FR-PAY-04 | Refunds | P1 | SCR-RETURN | POST /v1/payments/{paymentId}/refunds |
| FR-PAY-05 | Expenses | P1 | SCR-EXPENSE | GET /v1/expenses; POST /v1/expenses |
| FR-PAY-06 | Cash sessions | P0 | SCR-CASH | POST /v1/pos/sessions/open; POST /v1/pos/sessions/{sessionId}/close; GET /v1/pos/sessions/{sessionId}/summary |
| FR-PAY-07 | Cash variance and approvals | P1 | SCR-CASH | POST /v1/pos/sessions/{sessionId}/close |
| FR-PAY-08 | Wallets and payment gateways | P2 | SCR-SET-PAY | POST /v1/integrations/{integrationId}/connect; GET /v1/integrations/{integrationId}/health |
| FR-PAY-09 | Receivables and payables ageing | P1 | SCR-RECV | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-PAY-10 | Cheque lifecycle | P2 | SCR-PAYMENT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |

#### Family ACC - 8 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-ACC-01 | Chart of accounts | P1 | SCR-COA | GET /v1/accounts; POST /v1/accounts |
| FR-ACC-02 | Journal entries | P1 | SCR-JOURNAL | GET /v1/journals; POST /v1/journals |
| FR-ACC-03 | Ledger and books | P1 | SCR-LEDGER | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-ACC-04 | Financial statements | P1 | SCR-STATEMENTS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-ACC-05 | Bank reconciliation | P2 | SCR-BANKREC | GET /v1/reconciliation/sessions; POST /v1/reconciliation/sessions/{sessionId}/match |
| FR-ACC-06 | Costing and valuation | P1 | SCR-STOCK-DETAIL | GET /v1/inventory/stock; POST /v1/inventory/adjustments; GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-ACC-07 | Tax reports | P1 | SCR-REPORT-TAX | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports; GET /v1/fiscal/submissions; POST /v1/fiscal/submissions |
| FR-ACC-08 | AI finance overview | P2 | SCR-DASH | POST /v1/ai/assistant/messages |

#### Family RPT - 6 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-RPT-01 | Report catalogue | P1 | SCR-RPT-CATALOG | GET /v1/reports/catalog |
| FR-RPT-02 | Report controls | P1 | SCR-RPT | POST /v1/reports/{reportId}/run |
| FR-RPT-03 | Report output | P1 | SCR-RPT | POST /v1/reports/exports; GET /v1/reports/exports/{exportId} |
| FR-RPT-04 | Report builder | P2 | SCR-RPT-BUILDER | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-RPT-05 | Business monitoring reports | P1 | SCR-RPT | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-RPT-06 | Report safety | P1 | SCR-RPT | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports; GET /v1/audit-events |

#### Family PRN - 6 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-PRN-01 | Template families | P1 | SCR-PRN-DESIGN | GET/POST /v1/document-templates |
| FR-PRN-02 | Visual designer | P1 | SCR-PRN-DESIGN | GET /v1/document-templates; POST /v1/document-templates |
| FR-PRN-03 | Live preview with real data | P1 | SCR-PRN-DESIGN | local; GET /v1/documents |
| FR-PRN-04 | Correct physical output | P1 | SCR-PRN | local |
| FR-PRN-05 | Print, download and share | P1 | SCR-PRN | GET /v1/documents/{documentId}/download |
| FR-PRN-06 | Barcode/QR generation and testing | P1 | SCR-BARCODE | POST /v1/products/{productId}/barcodes |

#### Family DOC - 8 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-DOC-01 | Document hub | P1 | SCR-DOCS | GET/POST /v1/documents |
| FR-DOC-02 | Attach to any record | P1 | Global | POST /v1/documents |
| FR-DOC-03 | Upload with safety | P1 | SCR-DOCS | POST /v1/files/upload-sessions; POST /v1/files/{fileId}/complete |
| FR-DOC-04 | Document relationships | P2 | SCR-DOCS | GET /v1/documents; GET /v1/orders/{orderId}/timeline |
| FR-DOC-05 | AI document reading | P2 | SCR-DOC-AI | POST /v1/files/upload-sessions; POST /v1/ai/assistant/messages |
| FR-DOC-06 | Universal QR/barcode resolution hub | P1 | SCR-SCAN | GET /v1/barcodes/resolve |
| FR-DOC-07 | Storage administration (Drive and providers) | P2 | SCR-SET-STORAGE | POST /v1/integrations/{integrationId}/connect; GET /v1/integrations/{integrationId}/health |
| FR-DOC-08 | Retention and deletion | P1 | SCR-SET-STORAGE | DELETE /v1/files/{fileId}; GET /v1/audit-events |

#### Family MSG - 8 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-MSG-01 | Central messaging inbox | P1 | SCR-INBOX | GET /v1/conversations |
| FR-MSG-02 | Conversation view | P1 | SCR-CONV | GET/POST /v1/conversations/{conversationId}/messages; POST /v1/messages/{messageId}/read |
| FR-MSG-03 | Template library and consent | P1 | SCR-SET-MSG | GET/PATCH /v1/businesses/{businessId}; POST /v1/conversations/{conversationId}/messages |
| FR-MSG-04 | Support workspace and complaints | P1 | SCR-SUPPORT | GET /v1/conversations; GET /v1/customers/{customerId} |
| FR-MSG-05 | AI support assistant | P2 | SCR-CONV | POST /v1/ai/assistant/messages |
| FR-MSG-06 | Notification centre | P0 | SCR-NOTIF | GET /v1/notifications; POST /v1/notifications/{notificationId}/read; POST /v1/notifications/read-all |
| FR-MSG-07 | Notification rules and escalation | P2 | SCR-SET-NOTIF | GET /v1/notifications; GET /v1/notification-rules |
| FR-MSG-08 | Delivery status honesty | P1 | SCR-CONV | GET /v1/conversations; deferred |

#### Family CRM - 7 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-CRM-01 | Leads list | P2 | SCR-LEADS | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-02 | Pipeline board | P2 | SCR-PIPELINE | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-03 | Lead detail and stage rules | P2 | SCR-LEAD-DETAIL | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-04 | Lead conversion | P2 | SCR-LEAD-DETAIL | POST /v1/customers; GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-05 | Deals and opportunities | P2 | SCR-DEALS | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities; POST /v1/orders |
| FR-CRM-06 | CRM-to-ERP relationships | P2 | Global | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-07 | Activity and follow-up timeline | P2 | SCR-TIMELINE | GET /v1/orders/{orderId}/timeline; GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |

#### Family TSK - 5 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-TSK-01 | Task list, board and calendar | P1 | SCR-TASKS | GET /v1/tasks; POST /v1/tasks/{taskId}/complete |
| FR-TSK-02 | Task fields and context | P1 | SCR-TASK-DETAIL | GET /v1/tasks; POST /v1/tasks/{taskId}/complete |
| FR-TSK-03 | Task actions and completion | P1 | SCR-TASKS | GET /v1/tasks; POST /v1/tasks/{taskId}/complete |
| FR-TSK-04 | Reminders and notifications | P1 | SCR-NOTIF | GET /v1/notifications; GET /v1/notification-rules |
| FR-TSK-05 | My work queue | P2 | SCR-MYWORK | local; GET /v1/notifications |

#### Family GRW - 9 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-GRW-01 | Campaign builder | P2 | SCR-CAMPAIGN | GET/POST /v1/campaigns |
| FR-GRW-02 | Publish, pause and measure | P2 | SCR-CAMPAIGN | POST /v1/campaigns/{campaignId}/publish; POST /v1/campaigns/{campaignId}/pause |
| FR-GRW-03 | Campaign application at POS and customer app | P2 | SCR-POS, SCR-SHOP | POST /v1/carts/{cartId}/quote; POST /v1/orders |
| FR-GRW-04 | Visit campaigns for field staff | P2 | SCR-FIELD-CAMPAIGN | GET /v1/campaigns; POST /v1/orders |
| FR-GRW-05 | Loyalty points | P2 | SCR-LOYALTY | GET /v1/customers/{customerId}/rewards; GET /v1/loyalty-ledger; POST /v1/rewards/redemptions |
| FR-GRW-06 | Referral agents and membership | P2 | SCR-AGENT | GET/POST /v1/referral-agents; POST /v1/referrals/resolve; POST /v1/referrals/attribute |
| FR-GRW-07 | Commission and payout | P2 | SCR-COMMISSION | GET /v1/commissions; POST /v1/commissions/{commissionId}/approve; POST /v1/commission-settlements |
| FR-GRW-08 | Responsible incentive guardrails | P2 | SCR-CAMPAIGN | GET/PATCH /v1/businesses/{businessId} |
| FR-GRW-09 | Growth analytics | P2 | SCR-ANALYTICS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |

#### Family AI - 11 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-AI-01 | Assistant workspace | P2 | SCR-AI | POST /v1/ai/assistant/messages; GET /v1/ai/assistant/conversations |
| FR-AI-02 | Read, draft, high-risk classification | P2 | SCR-AI | POST /v1/ai/actions/{actionId}/confirm; POST /v1/ai/actions/{actionId}/reject |
| FR-AI-03 | Screen-aware help | P2 | SCR-AI | POST /v1/ai/assistant/messages |
| FR-AI-04 | Business insights and suggestions | P2 | SCR-DASH | POST /v1/ai/assistant/messages; GET /v1/ai/activity |
| FR-AI-05 | AI drafts for real work | P2 | SCR-AI | POST /v1/ai/drafts/orders; POST /v1/ai/drafts/purchase-orders; POST /v1/ai/drafts/reports; POST /v1/ai/suggestions/reorder |
| FR-AI-06 | Local, cloud and hybrid modes | P2 | SCR-SET-AI | GET/PATCH /v1/businesses/{businessId} |
| FR-AI-07 | Provider and model management | P2 | SCR-SET-AI | GET /v1/ai/activity; POST /v1/integrations/{integrationId}/connect |
| FR-AI-08 | AI permissions and safety | P2 | SCR-SET-AI | GET /v1/ai/activity |
| FR-AI-09 | Knowledge base management | P2 | SCR-SET-KB | GET/POST /v1/knowledge-sources; POST /v1/knowledge-sources/{sourceId}/ingest; GET /v1/knowledge-sources/{sourceId}/status |
| FR-AI-10 | AI memory and disclosure | P2 | SCR-SET-AI | GET /v1/ai/activity; POST /v1/ai/assistant/messages; GET /v1/audit-events |
| FR-AI-11 | AI cost and usage control | P2 | SCR-SET-AI | GET /v1/ai/activity |

#### Family LNG - 6 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-LNG-01 | Language modes | P1 | SCR-SET-PREF | GET/PATCH /v1/businesses/{businessId} |
| FR-LNG-02 | RTL integrity | P1 | Global | local |
| FR-LNG-03 | Terminology and plain language | P1 | SCR-SET-NAV | GET/PATCH /v1/businesses/{businessId} |
| FR-LNG-04 | Recognition over reading | P1 | SCR-POS, SCR-SHOP | local |
| FR-LNG-05 | Voice input | P2 | Global | local |
| FR-LNG-06 | Mixed digits and codes | P1 | Global | local |

#### Family OFF - 15 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-OFF-01 | Offline-first operation (strict) | P0 | Global | local; POST /v1/sync/operations |
| FR-OFF-02 | Local data package and bootstrap | P0 | SCR-SYNC | GET /v1/sync/changes; GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-03 | Sync status badge and centre | P0 | SCR-SYNC | GET /v1/sync/changes; POST /v1/sync/operations |
| FR-OFF-04 | Pending and provisional indicators | P0 | Global | POST /v1/sync/operations |
| FR-OFF-05 | Conflict and failure handling | P0 | SCR-CONFLICT | GET /v1/sync/changes; POST /v1/sync/operations |
| FR-OFF-06 | Owner offline policy | P0 | SCR-SET-OFFLINE | GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-07 | Device registration and revocation | P1 | SCR-DEVICES | GET /v1/devices; GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-08 | Offline expiry behaviour | P0 | SCR-SYNC | local; GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-09 | Data freshness and staleness | P1 | Global | local; GET /v1/sync/changes |
| FR-OFF-10 | PWA install and app switching | P1 | SCR-SHELL | local |
| FR-OFF-11 | Storage health | P1 | SCR-SYNC | local |
| FR-OFF-12 | Live updates without polling load | P1 | Global | GET /v1/stream; GET /v1/sync/changes; POST /v1/sync/operations |
| FR-OFF-13 | Responsive integrity | P0 | Global | local |
| FR-OFF-14 | Platform continuity | P1 | Global | local |
| FR-OFF-15 | Owner-switched offline selling | P0 | SCR-SET-OFFLINE; SCR-POS; SCR-POS-PAY; SCR-POS-RECEIPT; SCR-DEVICES | GET /v1/settings/offline-selling-policy; PUT /v1/settings/offline-selling-policy; GET /v1/settings/offline-selling-policy/history |

#### Family SET - 12 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-SET-01 | Settings centre | P0 | SCR-SET | GET/PATCH /v1/businesses/{businessId} |
| FR-SET-02 | Business profile and identity | P0 | SCR-SET-BIZ | GET/PATCH /v1/businesses/{businessId} |
| FR-SET-03 | Branches, warehouses, locations | P0 | SCR-SET-BRANCH | GET/POST /v1/businesses/{businessId}/branches; GET/POST /v1/warehouses |
| FR-SET-04 | User directory and profiles | P0 | SCR-USERS | GET /v1/users; POST /v1/users; GET /v1/me/sessions |
| FR-SET-05 | Roles and permission matrix | P0 | SCR-ROLES | GET /v1/roles; GET /v1/permissions; GET /v1/me/permissions |
| FR-SET-06 | Field-level visibility | P0 | SCR-ROLES | GET /v1/roles; GET /v1/permissions |
| FR-SET-07 | Custom fields | P1 | SCR-SET-CUSTOM | GET/POST /v1/custom-fields |
| FR-SET-08 | Workflow and status builder | P1 | SCR-SET-WORKFLOW | GET/POST /v1/workflows; GET/PATCH /v1/workflows/{workflowId} |
| FR-SET-09 | First-time setup wizard | P0 | SCR-ONBOARD | POST /v1/businesses/{businessId}/apply-template |
| FR-SET-10 | Appearance and density | P1 | SCR-SET-PREF | local |
| FR-SET-11 | Diagnostics and activity | P1 | SCR-DIAG | GET /v1/integrations/{integrationId}/health; GET /v1/system-logs |
| FR-SET-12 | Configurable everything rule | P0 | SCR-SET | GET/PATCH /v1/businesses/{businessId} |

#### Family PLG - 8 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-PLG-01 | Module manager | P1 | SCR-MODULES | GET /v1/modules; POST /v1/modules/{moduleId}/enable; POST /v1/modules/{moduleId}/disable; POST /v1/modules/{moduleId}/upgrade; POST /v1/modules/{moduleId}/uninstall; GET /v1/modules/{moduleId}/health |
| FR-PLG-02 | Honest module states | P1 | Global | GET /v1/modules |
| FR-PLG-03 | Industry templates | P1 | SCR-ONBOARD | GET /v1/business-templates; POST /v1/businesses/{businessId}/apply-template |
| FR-PLG-04 | Integration centre | P1 | SCR-INTEGRATIONS | GET/POST /v1/integrations; POST /v1/integrations/{integrationId}/connect; POST /v1/integrations/{integrationId}/disconnect; GET /v1/integrations/{integrationId}/health |
| FR-PLG-05 | Marketplace connectors | P2 | SCR-MARKET | GET/POST /v1/integrations |
| FR-PLG-06 | Provider selection and fallback | P2 | SCR-INTEGRATIONS | GET/PATCH /v1/businesses/{businessId} |
| FR-PLG-07 | Themes and layout options | P2 | SCR-SET-PREF | local |
| FR-PLG-08 | Plugin safety and core protection | P2 | SCR-MODULES | GET /v1/modules/{moduleId}/health; GET /v1/audit-events |

#### Family API - 5 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-API-01 | API client management | P2 | SCR-API | GET/POST /v1/api-clients; POST /v1/api-clients/{clientId}/rotate-secret; POST /v1/api-clients/{clientId}/revoke |
| FR-API-02 | Webhook endpoints | P2 | SCR-WEBHOOK | GET /v1/webhooks; POST /v1/webhooks |
| FR-API-03 | Delivery log and replay | P2 | SCR-WEBHOOK | GET /v1/webhooks/{webhookId}/deliveries; POST /v1/webhook-deliveries/{deliveryId}/replay |
| FR-API-04 | Event catalogue | P2 | SCR-WEBHOOK | GET /v1/webhook-events |
| FR-API-05 | Signature and security settings | P2 | SCR-WEBHOOK | GET /v1/webhooks; POST /v1/webhooks |

#### Family TAX - 5 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-TAX-01 | Tax setup | P0 | SCR-SET-TAX | GET/PATCH /v1/businesses/{businessId} |
| FR-TAX-02 | FBR integration (Pakistan) | P1 | SCR-FBR | GET /v1/fiscal/health; GET /v1/fiscal/submissions |
| FR-TAX-03 | Fiscal failure handling | P1 | SCR-INV-DETAIL | GET /v1/fiscal/submissions; POST /v1/fiscal/submissions |
| FR-TAX-04 | India GST (where used) | P2 | SCR-SET-TAX | GET /v1/fiscal/submissions; POST /v1/fiscal/submissions |
| FR-TAX-05 | Tax reporting and reconciliation | P1 | SCR-REPORT-TAX | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |

#### Family SEC - 8 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-SEC-01 | Sign in | P0 | SCR-LOGIN | POST /v1/auth/login; POST /v1/auth/otp/request; POST /v1/auth/otp/verify |
| FR-SEC-02 | Session expiry and re-authentication | P0 | Global | POST /v1/auth/refresh; GET /v1/me/sessions |
| FR-SEC-03 | Password reset and account help | P0 | SCR-LOGIN | POST /v1/auth/password-reset; POST /v1/auth/password-reset/confirm; POST /v1/users/{userId}/reset-credentials |
| FR-SEC-04 | Session and device management | P1 | SCR-SECURITY | GET /v1/me/sessions; DELETE /v1/me/sessions/{sessionId}; GET /v1/devices; GET /v1/devices/{deviceId}/offline-policy |
| FR-SEC-05 | Security centre | P1 | SCR-SECURITY | GET /v1/audit-events |
| FR-SEC-06 | Backup and restore | P1 | SCR-BACKUP | GET /v1/backups; POST /v1/backups |
| FR-SEC-07 | Data protection settings | P1 | SCR-SET-DATA | GET/PATCH /v1/businesses/{businessId} |
| FR-SEC-08 | Security UX requirements | P0 | Global | POST /v1/auth/login; POST /v1/auth/logout |

#### Family LOG - 6 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-LOG-01 | Activity and audit log | P0 | SCR-LOGS | GET /v1/audit-events |
| FR-LOG-02 | Log detail | P1 | SCR-LOG-DETAIL | GET /v1/audit-events |
| FR-LOG-03 | Log categories | P1 | SCR-LOGS | GET /v1/audit-events; GET /v1/system-logs |
| FR-LOG-04 | Monitoring dashboard | P2 | SCR-DIAG | GET /v1/health |
| FR-LOG-05 | Alerts | P2 | SCR-NOTIF | GET /v1/notifications; GET /v1/notification-rules |
| FR-LOG-06 | Auditability of the audit | P1 | SCR-LOGS | GET /v1/audit-events |

#### Family DAT - 5 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-DAT-01 | Guided import | P1 | SCR-IMPORT | POST /v1/files/upload-sessions; GET /v1/files/{fileId}; POST /v1/imports; POST /v1/imports/{importId}/commit |
| FR-DAT-02 | Export | P1 | Global | POST /v1/reports/exports; GET /v1/reports/exports/{exportId} |
| FR-DAT-03 | Duplicate review | P1 | SCR-DATA | GET /v1/products/duplicates; GET /v1/customers/duplicates |
| FR-DAT-04 | Demo data and reset | P2 | SCR-SET-DATA | POST /v1/businesses/{businessId}/apply-template |
| FR-DAT-05 | Data quality dashboard | P2 | SCR-DATA | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |

#### Family UNI - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-UNI-01 | Not auto-parts-only | P1 | SCR-ONBOARD | GET /v1/business-templates |
| FR-UNI-02 | Units and conversions | P1 | SCR-SET-CATALOG | GET /v1/units |
| FR-UNI-03 | Configurable tables and forms | P2 | SCR-SET-NAV | GET /v1/custom-fields; POST /v1/custom-fields |
| FR-UNI-04 | Isolation and safe extension | P1 | SCR-MODULES | GET /v1/modules; POST /v1/modules/{moduleId}/enable |

#### Family SURF - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-SURF-01 | Customer storefront | P2 | SCR-SHOP | deferred; GET /v1/products |
| FR-SURF-02 | Supplier portal | P2 | SCR-VENDOR | GET /v1/purchase-orders; POST /v1/purchase-orders/{poId}/approve; GET /v1/documents; POST /v1/documents |
| FR-SURF-03 | Driver app | P2 | SCR-DRIVER | GET /v1/deliveries; POST /v1/deliveries/{deliveryId}/proof |
| FR-SURF-04 | Portal identity isolation | P2 | Portal | deferred |

#### Family NFR - 7 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-NFR-01 | Perceived performance | P0 | Global | local |
| FR-NFR-02 | Non-disruptive live updates | P1 | Global | GET /v1/stream |
| FR-NFR-03 | Efficient refresh rules | P1 | Global | GET /v1/sync/changes; POST /v1/sync/operations; GET /v1/stream |
| FR-NFR-04 | Connectivity honesty | P0 | Global | local; GET /v1/sync/changes |
| FR-NFR-05 | Error copy standard | P0 | Global | local |
| FR-NFR-06 | Accessibility and inclusive use | P0 | Global | local |
| FR-NFR-07 | Trust and transparency | P0 | Global | local |

#### Family DOM - 5 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-DOM-01 | Domain list and health | P0 | SCR-DOMAIN-LIST | GET /v1/domains |
| FR-DOM-02 | Domain add and verify | P0 | SCR-DOMAIN-ADD, SCR-DOMAIN-DNS | POST /v1/domains; POST /v1/domains/{domainId}/verify |
| FR-DOM-03 | SSL auto-provisioning | P0 | SCR-DOMAIN-SSL | POST /v1/domains/{domainId}/ssl |
| FR-DOM-04 | Domain routing | P0 | SCR-DOMAIN-HEALTH | local |
| FR-DOM-05 | Domain health monitoring | P1 | SCR-DOMAIN-HEALTH | GET /v1/domains/{domainId}/health |

#### Family SLA - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-SLA-01 | SLA policy builder | P0 | SCR-SLA-POLICIES | GET/POST /v1/sla-policies |
| FR-SLA-02 | SLA evaluation | P0 | local | local |
| FR-SLA-03 | SLA escalation | P1 | local | POST /v1/sla-policies/{policyId}/escalate |
| FR-SLA-04 | SLA monitoring | P1 | SCR-SLA-MONITOR | GET /v1/sla-monitor |

#### Family WFE - 6 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-WFE-01 | Workflow builder | P0 | SCR-WORKFLOW-BUILDER | GET/POST /v1/workflows |
| FR-WFE-02 | Workflow rules | P0 | SCR-WORKFLOW-RULES | GET/POST /v1/workflows/{workflowId}/rules |
| FR-WFE-03 | Workflow execution | P0 | local | POST /v1/workflows/{workflowId}/execute |
| FR-WFE-04 | Workflow monitoring | P1 | SCR-WORKFLOW-MONITOR | GET /v1/workflows/monitor |
| FR-WFE-05 | Workflow escalation | P1 | local | POST /v1/workflows/{workflowId}/escalate |
| FR-WFE-06 | Workflow delegation | P1 | local | POST /v1/workflows/{workflowId}/delegate |

#### Family VCE - 30 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-VCE-01 | Vendor portal builder | P0 | SCR-VCE-PORTAL | GET/PATCH /v1/vendor-portal |
| FR-VCE-02 | Vendor permissions matrix | P0 | SCR-VCE-PERMS | GET/PATCH /v1/vendor-permissions |
| FR-VCE-03 | Inventory ownership framework | P0 | SCR-VCE-OWNERSHIP | GET /v1/vendor-inventory |
| FR-VCE-04 | Fulfilment engine | P0 | SCR-VCE-FULFILL | POST /v1/vendor-fulfilment/route |
| FR-VCE-05 | Vendor warehouse visibility | P1 | SCR-VCE-WH-VIEW | GET /v1/vendor-warehouse/{vendorId} |
| FR-VCE-06 | Vendor product governance | P0 | SCR-VCE-PROD-GOV | GET/PATCH /v1/vendor-product-governance |
| FR-VCE-07 | Vendor pricing control | P0 | SCR-VCE-PRICING | GET/PATCH /v1/vendor-pricing |
| FR-VCE-08 | Vendor customer access control | P1 | SCR-VCE-CUST-ACCESS | GET/PATCH /v1/vendor-customer-access |
| FR-VCE-09 | Vendor communications hub | P1 | SCR-VCE-COMMS | GET/POST /v1/vendor-comms |
| FR-VCE-10 | Vendor settlement engine | P0 | SCR-VCE-SETTLE | POST /v1/vendor-settlements |
| FR-VCE-11 | Vendor performance center | P1 | SCR-VCE-PERF | GET /v1/vendor-performance |
| FR-VCE-12 | Vendor AI copilot | P2 | SCR-VCE-AI | POST /v1/vendor-ai/assist |
| FR-VCE-13 | Vendor app builder | P2 | SCR-VCE-APP-BUILDER | GET/PATCH /v1/vendor-app |
| FR-VCE-14 | Vendor compliance center | P1 | SCR-VCE-COMPLIANCE | GET/POST /v1/vendor-compliance |
| FR-VCE-15 | Vendor marketplace control tower | P1 | SCR-VCE-TOWER | GET /v1/vendor-tower |
| FR-VCE-16 | Vendor policy engine | P0 | SCR-VCE-POLICY | GET/POST /v1/vendor-policies |
| FR-VCE-17 | Vendor onboarding workflow | P1 | SCR-VCE-COMPLIANCE | POST /v1/vendor-onboarding |
| FR-VCE-18 | Vendor commission rules | P0 | SCR-VCE-POLICY, SCR-VCE-SETTLE | GET/POST /v1/vendor-commissions |
| FR-VCE-19 | Vendor product approval | P1 | SCR-VCE-PROD-GOV | POST /v1/vendor-products/{productId}/approve |
| FR-VCE-20 | Vendor listing management | P1 | SCR-VCE-PROD-GOV | GET/POST /v1/vendor-listings |
| FR-VCE-21 | Vendor order routing | P0 | SCR-VCE-FULFILL | POST /v1/vendor-orders/route |
| FR-VCE-22 | Vendor payout management | P0 | SCR-VCE-SETTLE | POST /v1/vendor-payouts |
| FR-VCE-23 | Vendor dispute resolution | P1 | SCR-VCE-COMMS, SCR-VCE-SETTLE | POST /v1/vendor-disputes |
| FR-VCE-24 | Vendor advertising | P2 | SCR-VCE-PORTAL | GET/POST /v1/vendor-ads |
| FR-VCE-25 | Vendor reviews and ratings | P1 | SCR-VCE-PERF | GET /v1/vendor-reviews |
| FR-VCE-26 | Vendor analytics | P1 | SCR-VCE-TOWER, SCR-VCE-PERF | GET /v1/vendor-analytics |
| FR-VCE-27 | Vendor API access | P2 | SCR-VCE-PORTAL | GET/POST /v1/vendor-api-keys |
| FR-VCE-28 | Vendor documents | P1 | SCR-VCE-COMPLIANCE | GET/POST /v1/vendor-documents |
| FR-VCE-29 | Vendor notifications | P1 | SCR-VCE-COMMS | GET/POST /v1/vendor-notifications |
| FR-VCE-30 | Vendor AI insights | P2 | SCR-VCE-AI | POST /v1/vendor-ai/insights |

#### Family FX - 3 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-FX-01 | Currency widget | P1 | SCR-SHELL | GET /v1/fx/rates |
| FR-FX-02 | Currency configuration | P1 | SCR-CURRENCY-WIDGET-SETTINGS | GET/PATCH /v1/fx/settings |
| FR-FX-03 | FX provider | P1 | SCR-INTEGRATIONS | POST /v1/integrations/{integrationId}/connect |

#### Family WL - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-WL-01 | White-label settings | P1 | SCR-WHITELABEL | GET/PATCH /v1/whitelabel |
| FR-WL-02 | Custom branding | P1 | SCR-WHITELABEL | POST /v1/whitelabel/branding |
| FR-WL-03 | Custom email domain | P2 | SCR-WHITELABEL | POST /v1/whitelabel/email-domain |
| FR-WL-04 | OEM package (future) | P2 | SCR-OEM-PACKAGE | GET/PATCH /v1/oem |

#### Family EXT - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-EXT-01 | Product capture | P1 | SCR-EXT-CAPTURE | POST /v1/extension/capture |
| FR-EXT-02 | Price monitoring | P1 | SCR-EXT-MONITOR | GET /v1/extension/monitor |
| FR-EXT-03 | Quick ERP actions | P1 | SCR-EXT-ACTIONS | POST /v1/extension/actions |
| FR-EXT-04 | AI assistant in extension | P2 | SCR-EXT-AI | POST /v1/extension/ai |

#### Family PWA - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-PWA-01 | PWA control center | P1 | SCR-PWA-CONTROL | GET /v1/pwa/status |
| FR-PWA-02 | Background sync center | P1 | SCR-PWA-SYNC | GET /v1/pwa/sync |
| FR-PWA-03 | Device capability center | P1 | SCR-PWA-DEVICES | GET /v1/pwa/capabilities |
| FR-PWA-04 | Offline command center | P1 | SCR-PWA-OFFLINE | GET /v1/pwa/offline |

#### Family UX - 5 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-UX-01 | Disclosure primitive: every block, card, section and panel collapses with a labelled chevron, remembers its state per user, prints expanded, and shows a change badge while collapsed; the seven protected blocks never collapse (`PRD 03` Part 5a.1-5a.2) | P0 | Global | local |
| FR-UX-02 | Responsive transformation: one specified behaviour per layout element at 360/768/1024/1280/1440/1920; tables become cards below 768; the page never scrolls horizontally (`PRD 03` Part 5a.3) | P0 | Global | local |
| FR-UX-03 | Labelled values: every rendered identifier carries its type prefix (`SKU #`), every ambiguous numeral its unit or meaning, across tables, cards, chips, print, export and AI answers (`PRD 03` Part 5a.4) | P0 | Global | local |
| FR-UX-04 | Consistency contract: spacing, alignment, radius and rhythm come from tokens only; a bespoke margin or colour is a review failure | P1 | Global | local |
| FR-UX-05 | Simple-not-reduced release gate: a release that removes a field, an action or an edge case to solve a layout problem fails review (`NFR-UX-01`-`05`) | P0 | Global | local |

#### Family COLLAB - 8 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-COLLAB-01 | Contextual action cluster on every record, row, form and section: ask AI, discuss, mention, attach, ticket, contact customer, reference | P1 | Global | POST /v1/conversations; POST /v1/cases |
| FR-COLLAB-02 | Two-way linking: anything raised from a record carries its reference, and the record shows what was raised from it | P1 | Global | GET /v1/records/{type}/{id}/activity |
| FR-COLLAB-03 | Mentions with notification, read state and reply prompt | P1 | SCR-MSG-CENTRE | POST /v1/conversations/{id}/messages |
| FR-COLLAB-04 | References render as permission-aware chips; a reference the reader may not open renders as "a record you cannot access" and never leaks its title or values | P0 | Global | GET /v1/records/{type}/{id}/summary |
| FR-COLLAB-05 | Discussion inherits the record's permissions; there is no separate grant for talking about a record | P0 | Global | derived |
| FR-COLLAB-06 | In-place collaboration: every action opens in a dock, sheet or panel without navigating away from the record | P1 | Global | local |
| FR-COLLAB-07 | Unresolved state visible on the record itself, so an unanswered question cannot be forgotten | P1 | Global | GET /v1/conversations?recordRef= |
| FR-COLLAB-08 | Document capture from any context: camera, file or scan from a record, conversation or the AI chat, auto-linked to that context (`PRD 01` §7.16) | P1 | SCR-DOC-UPLOAD; SCR-AI | POST /v1/documents |

#### Family AUTH - 4 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-AUTH-01 | Post-sign-in role and permission check as a real step: resolve roles, workspaces and branches after authentication, never before (`PRD 01` §1.2.1 rule 6) | P0 | SCR-AUTH-WORKSPACE | GET /v1/me/workspaces |
| FR-AUTH-02 | Multi-workspace choice: a user entitled to several workspaces picks one; the choice is remembered and always changeable from the header | P0 | SCR-AUTH-WORKSPACE | GET /v1/me/workspaces |
| FR-AUTH-03 | Single-workspace users land directly, with no interstitial that adds a click without adding a choice | P0 | SCR-LOGIN | GET /v1/me/workspaces |
| FR-AUTH-04 | Return to the public experience from any workspace without signing out and without losing the workspace session | P0 | Global | local |

#### Family ACR - 2 features

| ID | Feature | Priority | Screens | API |
| --- | --- | --- | --- | --- |
| FR-ACR-01 | Abandoned cart detection | P2 | SCR-ACR | GET /v1/abandoned-carts |
| FR-ACR-02 | AI-driven recovery sequences | P2 | SCR-ACR | POST /v1/abandoned-carts/{cartId}/recover |


### Appendix C - Every screen, with its route, roles and priority

**195 screens** with their route, the roles that may open them and their priority. Appendix C of the Frontend Technical PRD carries the same screens with the content each must contain.

| Screen | Name | Route | Roles | Priority |
| --- | --- | --- | --- | --- |
| SCR-SHELL | Global app shell | — | All | P0 |
| SCR-SEARCH | Global search | `/search` | All | P0 |
| SCR-CMD | Command palette | overlay | All | P1 |
| SCR-NOTIF | Notification centre | overlay | All | P0 |
| SCR-AI | AI assistant panel | overlay | All | P2 |
| SCR-MYWORK | My work queue | `/app/my-work` | All | P2 |
| SCR-SYNC | Sync centre | `/app/sync` | All | P0 |
| SCR-CONFLICT | Conflict resolution | `/app/sync/conflicts` | MG, OW | P0 |
| SCR-SCAN | Universal scan resolver | `/scan` | All | P1 |
| SCR-DASH | Owner dashboard | `/app` | OW, MG, AC | P0 |
| SCR-DASH-ROLE | Role dashboards | `/app/home/{role}` | All | P1 |
| SCR-ANALYTICS | Analytics directory and drill-down | `/app/analytics` | OW, MG, AC | P2 |
| SCR-POS | POS main | `/pos` | CA, MG | P0 |
| SCR-POS-CHOOSER | Ambiguous barcode chooser | `/pos/chooser` | CA, MG | P0 |
| SCR-POS-CUSTOMER | Customer picker and quick create | `/pos/customer` | CA, MG | P0 |
| SCR-POS-DEMANDS | Customer outstanding demands at checkout | `/pos/demands` | CA, MG | P1 |
| SCR-POS-HELD | Held bills | `/pos/held` | CA, MG | P0 |
| SCR-POS-PAY | Payment | `/pos/pay` | CA, MG | P0 |
| SCR-POS-RECEIPT | Receipt, print and share | `/pos/receipt/{invoiceId}` | CA, MG | P0 |
| SCR-FITMENT | Vehicle and part finder | `/app/fitment` | CA, MG, SP | P1 |
| SCR-RETURN | Return and exchange | `/app/returns` and `/pos/returns` | CA, MG, OW | P1 |
| SCR-CASH | Cash session | `/pos/session` | CA, MG, OW | P0 |
| SCR-INV-LIST | Invoice list | `/app/sales/invoices` | OW, MG, CA, AC | P0 |
| SCR-INV-DETAIL | Invoice detail | `/app/sales/invoices/{id}` | OW, MG, CA, AC | P0 |
| SCR-ORDER-NEW | Order capture | `/app/sales/orders/new` | OW, MG, CA, SP | P1 |
| SCR-ORDER-LIST | Order list | `/app/sales/orders` | OW, MG, CA, SP | P1 |
| SCR-ORDER-DETAIL | Order detail | `/app/sales/orders/{id}` | OW, MG, CA, SP | P1 |
| SCR-QUOTE | Quotations | `/app/sales/quotations` | OW, MG, SP | P1 |
| SCR-WARRANTY | Warranty claims | `/app/sales/warranty` | MG, SUP | P2 |
| SCR-PROD-LIST | Product list | `/app/products` | OW, MG, WH | P0 |
| SCR-PROD-DETAIL | Product detail and editor | `/app/products/{id}` | OW, MG | P0 |
| SCR-PROD-PRICING | Pricing and price history | `/app/products/{id}/pricing` | OW, MG | P0 |
| SCR-PROD-BULK | Bulk price and cost tools | `/app/products/bulk-price` | OW, MG | P1 |
| SCR-BARCODE | Barcode and label workspace | `/app/products/barcodes` | OW, MG, CA, WH | P1 |
| SCR-SET-CATALOG | Categories, brands, units, tax codes, price levels | `/app/settings/catalog` | OW, MG | P0 |
| SCR-STOCK | Stock overview | `/app/inventory/stock` | OW, MG, WH | P0 |
| SCR-STOCK-DETAIL | Stock detail | `/app/inventory/stock/{productId}` | OW, MG, WH, AC | P0 |
| SCR-MOVEMENTS | Movement ledger | `/app/inventory/movements` | OW, MG, WH, AC | P0 |
| SCR-TRANSFER | Transfers | `/app/inventory/transfers` | OW, MG, WH | P1 |
| SCR-ADJUST | Stock adjustment | `/app/inventory/adjustments` | OW, MG, WH | P1 |
| SCR-COUNT | Stock counts and audits | `/app/inventory/counts` | OW, MG, WH | P1 |
| SCR-WH-LOC | Warehouses, bins, racks, lots, expiry | `/app/inventory/locations` | OW, MG, WH | P2 |
| SCR-REPLENISH | Replenishment planning | `/app/inventory/replenishment` | OW, MG | P1 |
| SCR-WH-HOME | Warehouse mobile home | `/wh` | WH | P1 |
| SCR-PO-LIST | Purchase order list | `/app/purchasing/orders` | OW, MG | P0 |
| SCR-PO-DETAIL | Purchase order builder and detail | `/app/purchasing/orders/{id}` | OW, MG | P0 |
| SCR-APPROVALS | Approval queue | `/app/approvals` | OW, MG | P1 |
| SCR-GRN | Goods receipt (GRN) | `/app/purchasing/receipts` | OW, MG, WH | P0 |
| SCR-PO-MATCH | Purchase invoice matching | `/app/purchasing/match` | OW, AC | P2 |
| SCR-PUR-RETURN | Purchase returns | `/app/purchasing/returns` | OW, MG | P1 |
| SCR-SUP-COMPARE | Supplier comparison | `/app/purchasing/suppliers/compare` | OW, MG | P2 |
| SCR-CUS-LIST | Customer list | `/app/customers` | OW, MG, CA, SP | P0 |
| SCR-CUS-DETAIL | Customer profile | `/app/customers/{id}` | OW, MG, CA, SP, SUP | P0 |
| SCR-CUS-CREDIT | Credit and exposure | `/app/customers/{id}/credit` | OW, MG | P0 |
| SCR-CUS-STATEMENT | Statement of account | `/app/customers/{id}/statement` | OW, MG, AC, SUP | P1 |
| SCR-CUS-REORDER | Reorder suggestions | `/app/customers/{id}/reorder` | CUS, SP, OW | P2 |
| SCR-SET-CUSTOMER | Customer types and pricing | `/app/settings/customers` | OW, MG | P1 |
| SCR-DEM-DASH | Demand dashboard | `/app/demands` | OW, MG, SP | P1 |
| SCR-DEM-LIST | Demand list | `/app/demands/list` | OW, MG, SP, SUP | P1 |
| SCR-DEM-NEW | Demand capture | `/app/demands/new` | OW, MG, CA, SP | P1 |
| SCR-DEM-DETAIL | Demand detail | `/app/demands/{id}` | OW, MG, SP, SUP | P1 |
| SCR-DEM-FIND | Find It workflow | `/app/demands/{id}/find` | OW, MG, SP | P1 |
| SCR-DEM-SOURCE | Order It workflow | `/app/demands/{id}/source` | OW, MG | P1 |
| SCR-DEM-ARRIVE | Arrival workflow | `/app/demands/{id}/arrival` | OW, MG, WH | P1 |
| SCR-FIELD-HOME | Salesperson home | `/field` | SP | P1 |
| SCR-ROUTES | Routes | `/field/routes` | OW, MG, SP | P1 |
| SCR-VISIT | Visit record | `/field/visit/{customerId}` | SP | P1 |
| SCR-FIELD-ORDER | Field order capture | `/field/orders/new` | SP | P1 |
| SCR-COLLECT | Collection recording | `/field/collections` | SP, CA, AC | P1 |
| SCR-FIELD-CAMPAIGN | Visit campaigns | `/field/campaigns` | SP | P2 |
| SCR-CONSIGN | Consignment stock | `/field/consignment` | OW, MG, SP | P2 |
| SCR-CONSIGN-SETTLE | Salesperson settlement | `/field/consignment/{id}/settle` | OW, MG, AC, SP | P2 |
| SCR-DRIVER | Driver app | `/driver` | DRV | P2 |
| SCR-SHOP | Customer storefront | `/shop` | CUS | P2 |
| SCR-SHOP-SCAN | Customer scan-to-order | `/shop/scan` | CUS | P2 |
| SCR-VENDOR | Supplier portal | `/vendor` | VEN | P2 |
| SCR-PAYMENT | Payments and receipts | `/app/payments` | CA, AC, MG, SP | P0 |
| SCR-EXPENSE | Expenses | `/app/expenses` | OW, AC, MG | P1 |
| SCR-RECV | Receivables and payables | `/app/finance/receivables` | OW, AC | P1 |
| SCR-COA | Chart of accounts | `/app/finance/accounts` | OW, AC | P1 |
| SCR-JOURNAL | Journal entries | `/app/finance/journals` | AC, OW | P1 |
| SCR-LEDGER | Ledgers and books | `/app/finance/ledgers` | AC, OW | P1 |
| SCR-STATEMENTS | Financial statements | `/app/finance/statements` | OW, AC | P1 |
| SCR-BANKREC | Bank reconciliation | `/app/finance/reconciliation` | AC | P2 |
| SCR-RPT-CATALOG | Report catalogue | `/app/reports` | All | P1 |
| SCR-RPT | Report runner | `/app/reports/{reportId}` | All | P1 |
| SCR-RPT-BUILDER | Report builder | `/app/reports/builder` | OW, MG | P2 |
| SCR-RPT-SAVED | Saved views and schedules | `/app/reports/saved` | OW, MG | P2 |
| SCR-REPORT-SALES | Sales register and day book | `/app/reports/sales-register` | OW, AC, MG | P1 |
| SCR-REPORT-TAX | Tax reports | `/app/reports/tax` | AC, OW | P1 |
| SCR-PRN | Print workspace | `/app/print` | OW, MG, CA | P1 |
| SCR-PRN-DESIGN | Template designer | `/app/print/designer` | OW, MG | P1 |
| SCR-DOCS | Document hub | `/app/documents` | All | P1 |
| SCR-DOC-AI | Document intake with AI extraction | `/app/documents/intake` | OW, MG, WH, AC | P2 |
| SCR-SET-STORAGE | Storage and Drive administration | `/app/settings/storage` | OW | P2 |
| SCR-INBOX | Messaging inbox | `/app/inbox` | SUP, OW, MG | P1 |
| SCR-CONV | Conversation | `/app/inbox/{conversationId}` | SUP, OW, MG | P1 |
| SCR-SUPPORT | Support cases and complaints | `/app/support/cases` | SUP, OW, MG | P1 |
| SCR-MSG | Message composer | `/app/messages/compose` | OW, MG, SUP | P1 |
| SCR-LEADS | Leads | `/app/crm/leads` | OW, MG, SP | P2 |
| SCR-PIPELINE | Pipeline board | `/app/crm/pipeline` | OW, MG, SP | P2 |
| SCR-LEAD-DETAIL | Lead and deal detail | `/app/crm/leads/{id}` | OW, MG, SP | P2 |
| SCR-DEALS | Deals | `/app/crm/deals` | OW, MG, SP | P2 |
| SCR-TASKS | Tasks | `/app/tasks` | All | P1 |
| SCR-TASK-DETAIL | Task detail | `/app/tasks/{id}` | All | P1 |
| SCR-TIMELINE | Activity timeline | `/app/activity` | OW, MG, SP, SUP | P2 |
| SCR-CAMPAIGN | Campaigns | `/app/growth/campaigns` | OW, MG | P2 |
| SCR-LOYALTY | Loyalty | `/app/growth/loyalty` | OW, MG, CA | P2 |
| SCR-AGENT | Referral agents | `/app/growth/agents` | OW, MG, AGT | P2 |
| SCR-COMMISSION | Commissions | `/app/growth/commissions` | OW, AC, AGT | P2 |
| SCR-SET-AI | AI settings | `/app/settings/ai` | OW | P2 |
| SCR-SET-KB | Knowledge base | `/app/settings/knowledge` | OW, MG, SUP | P2 |
| SCR-SET | Settings centre | `/app/settings` | OW | P0 |
| SCR-SET-BIZ | Business profile | `/app/settings/business` | OW | P0 |
| SCR-SET-BRANCH | Branches and locations | `/app/settings/branches` | OW, MG | P0 |
| SCR-SET-NAV | Menu, terminology and columns | `/app/settings/navigation` | OW | P1 |
| SCR-SET-TAX | Tax configuration | `/app/settings/tax` | OW, AC | P0 |
| SCR-SET-PAY | Payment methods and gateways | `/app/settings/payments` | OW, AC | P2 |
| SCR-SET-MSG | Messaging and templates | `/app/settings/messaging` | OW, MG | P1 |
| SCR-SET-NOTIF | Notification rules | `/app/settings/notifications` | OW, MG | P2 |
| SCR-SET-OFFLINE | Offline policy | `/app/settings/offline` | OW | P0 |
| SCR-DEVICES | Device management | `/app/settings/devices` | OW, MG | P1 |
| SCR-USERS | Users | `/app/settings/users` | OW | P0 |
| SCR-ROLES | Roles, permissions and field visibility | `/app/settings/roles` | OW | P0 |
| SCR-SET-WORKFLOW | Workflow and status builder | `/app/settings/workflows` | OW | P1 |
| SCR-SET-CUSTOM | Custom fields | `/app/settings/custom-fields` | OW | P1 |
| SCR-SET-PREF | Appearance, language and accessibility | `/app/settings/preferences` | All | P1 |
| SCR-SET-DATA | Data protection, retention and demo data | `/app/settings/data` | OW | P1 |
| SCR-SECURITY | Security centre | `/app/settings/security` | OW, All | P1 |
| SCR-BACKUP | Backup and restore | `/app/settings/backup` | OW | P1 |
| SCR-LOGS | Logs and activity | `/app/logs` | OW, MG, AC | P0 |
| SCR-LOG-DETAIL | Log detail | `/app/logs/{id}` | OW, AC | P1 |
| SCR-DIAG | Diagnostics and health | `/app/diagnostics` | OW | P1 |
| SCR-MODULES | Modules and plugins | `/app/settings/modules` | OW | P1 |
| SCR-INTEGRATIONS | Integration centre | `/app/settings/integrations` | OW | P1 |
| SCR-MARKET | Marketplace connections | `/app/settings/marketplaces` | OW, MG | P2 |
| SCR-API | API control centre | `/app/settings/api` | OW | P2 |
| SCR-WEBHOOK | Webhook control centre | `/app/settings/webhooks` | OW | P2 |
| SCR-FBR | FBR fiscal console | `/app/settings/fbr` | OW, AC | P1 |
| SCR-ONBOARD | First-time setup wizard | `/onboarding` | OW | P0 |
| SCR-IMPORT | Guided import | `/app/settings/import` | OW, MG | P1 |
| SCR-DATA | Data tools and duplicates | `/app/settings/data/quality` | OW, MG | P1 |
| SCR-LOGIN | Sign in | `/login` | All | P0 |
| SCR-DOMAIN-LIST | Domain list | `/app/settings/domains` | OW | P0 |
| SCR-DOMAIN-ADD | Add domain | `/app/settings/domains/new` | OW | P0 |
| SCR-DOMAIN-DNS | DNS configuration | `/app/settings/domains/{domainId}/dns` | OW | P0 |
| SCR-DOMAIN-SSL | SSL management | `/app/settings/domains/{domainId}/ssl` | OW | P0 |
| SCR-DOMAIN-HEALTH | Domain health | `/app/settings/domains/{domainId}/health` | OW | P1 |
| SCR-SLA-POLICIES | SLA policies | `/app/settings/sla` | OW | P0 |
| SCR-SLA-MONITOR | SLA monitor | `/app/sla-monitor` | OW, MG | P1 |
| SCR-WHITELABEL | White-label settings | `/app/settings/whitelabel` | OW | P1 |
| SCR-OEM-PACKAGE | OEM package (future) | `/app/settings/oem` | OW | P2 |
| SCR-AI-GOVERNANCE | AI governance | `/app/settings/ai/governance` | OW | P1 |
| SCR-AI-AUTONOMY-MATRIX | AI autonomy matrix | `/app/settings/ai/autonomy` | OW | P1 |
| SCR-CURRENCY-WIDGET-SETTINGS | Currency widget settings | `/app/settings/currency` | OW | P1 |
| SCR-SECURITY-LOCK | Security & screen lock | `/app/settings/security/lock` | OW | P0 |
| SCR-DEVICE-TRUST | Device trust | `/app/settings/security/trust` | OW, MG | P1 |
| SCR-WORKFLOW-BUILDER | Workflow builder | `/app/settings/workflows/builder` | OW | P0 |
| SCR-WORKFLOW-RULES | Workflow rules | `/app/settings/workflows/{workflowId}/rules` | OW | P0 |
| SCR-WORKFLOW-MONITOR | Workflow monitor | `/app/workflows/monitor` | OW, MG | P1 |
| SCR-VCE-PORTAL | Vendor portal builder | `/app/vendor-ecosystem/portal` | OW | P0 |
| SCR-VCE-PERMS | Vendor permissions matrix | `/app/vendor-ecosystem/permissions` | OW | P0 |
| SCR-VCE-OWNERSHIP | Inventory ownership framework | `/app/vendor-ecosystem/ownership` | OW, VEN | P0 |
| SCR-VCE-FULFILL | Fulfilment engine | `/app/vendor-ecosystem/fulfilment` | OW, VEN | P0 |
| SCR-VCE-WH-VIEW | Vendor warehouse visibility | `/app/vendor-ecosystem/warehouse` | VEN, OW | P1 |
| SCR-VCE-PROD-GOV | Vendor product governance | `/app/vendor-ecosystem/product-governance` | OW, VEN | P0 |
| SCR-VCE-PRICING | Vendor pricing control | `/app/vendor-ecosystem/pricing` | OW, VEN | P0 |
| SCR-VCE-CUST-ACCESS | Vendor customer access control | `/app/vendor-ecosystem/customer-access` | OW, VEN | P1 |
| SCR-VCE-COMMS | Vendor communications hub | `/app/vendor-ecosystem/comms` | VEN, OW | P1 |
| SCR-VCE-SETTLE | Vendor settlement engine | `/app/vendor-ecosystem/settlements` | OW, VEN, AC | P0 |
| SCR-VCE-PERF | Vendor performance center | `/app/vendor-ecosystem/performance` | OW, VEN | P1 |
| SCR-VCE-AI | Vendor AI copilot | `/app/vendor-ecosystem/ai` | VEN | P2 |
| SCR-VCE-APP-BUILDER | Vendor app builder | `/app/vendor-ecosystem/app-builder` | OW | P2 |
| SCR-VCE-COMPLIANCE | Vendor compliance center | `/app/vendor-ecosystem/compliance` | OW, VEN | P1 |
| SCR-VCE-TOWER | Vendor marketplace control tower | `/app/vendor-ecosystem/tower` | OW | P1 |
| SCR-VCE-POLICY | Vendor policy engine | `/app/vendor-ecosystem/policies` | OW | P0 |
| SCR-EXT-CAPTURE | Extension product capture | `extension://capture` | All | P1 |
| SCR-EXT-MONITOR | Extension price monitoring | `extension://monitor` | All | P1 |
| SCR-EXT-ACTIONS | Extension quick actions | `extension://actions` | All | P1 |
| SCR-EXT-AI | Extension AI assistant | `extension://ai` | All | P2 |
| SCR-PWA-CONTROL | PWA control center | `/app/pwa/control` | All | P1 |
| SCR-PWA-SYNC | Background sync center | `/app/pwa/sync` | All | P1 |
| SCR-PWA-DEVICES | Device capability center | `/app/pwa/devices` | All | P1 |
| SCR-PWA-OFFLINE | Offline command center | `/app/pwa/offline` | All | P1 |
| SCR-MOBILE-DASH | Mobile dashboard | `/mobile/dashboard` | All | P1 |
| SCR-MOBILE-ACTIONS | Mobile quick actions | `/mobile/actions` | All | P1 |
| SCR-MOBILE-SCAN | Mobile scan center | `/mobile/scan` | All | P1 |
| SCR-MOBILE-INBOX | Mobile inbox | `/mobile/inbox` | All | P1 |
| SCR-MOBILE-AI | Mobile AI assistant | `/mobile/ai` | All | P2 |
| SCR-MOBILE-SECURITY | Mobile device security | `/mobile/security` | All | P1 |
| SCR-RETURN-RMA | Returns RMA center | `/app/returns/rma` | OW, MG, CUS | P1 |
| SCR-RETURN-INSPECTION | Return inspection | `/app/returns/{returnId}/inspection` | OW, WH | P1 |
| SCR-RETURN-DISPOSITION | Return disposition | `/app/returns/{returnId}/disposition` | OW, WH | P1 |
| SCR-RETURN-SELF-SERVICE | Customer self-service returns | `/shop/returns` | CUS | P2 |
| SCR-ACR | Abandoned cart recovery | `/app/growth/abandoned-carts` | OW, MG | P2 |


### Appendix D - The complete decision register

**104 decisions, D-01 to D-104.** Gaps in the sequence: none. Each decision appears once, is cited wherever it governs, and carries the alternative that was rejected. `D-93`–`D-104` were added in `v3.2.1` and are recorded in `§14.4`.

| ID | Layer | Decision | Chosen | Reversibility |
| --- | --- | --- | --- | --- |
| D-01 | Application framework | React 19 + TypeScript 5.9 | Vue 3, Svelte 5, Angular, Solid, Qwik | Q-01 |
| D-02 | Build tooling | Vite 8 + @vitejs/plugin-react 6 | webpack, Turbopack via meta-framework | no |
| D-03 | Routing | TanStack Router v1 | React Router, Next.js App Router | no |
| D-04 | Server state | TanStack Query 5.101.x | SWR, v6 pre-release, RTK Query | no |
| D-05 | Tables | TanStack Table v9 | AG Grid, Handsontable, v8 | no |
| D-06 | Styling | Tailwind 4.3 with Atlas tokens, SPA only | CSS-in-JS, CSS modules, MUI | Q-05 |
| D-07 | Local database | Dexie 4 on web, SQLite in wrappers | SQLite-WASM, OPFS raw, localStorage | no |
| D-08 | Sync approach | Authored outbox + change feed + epoch fencing | ElectricSQL, Zero, PowerSync, RxDB, CouchDB, CRDT storage | not needed |
| D-09 | Server framework | Laravel 13.x modular monolith | NestJS, Django, Rails, .NET, Go services | not needed |
| D-10 | Language runtime | PHP 8.4 latest patch | 8.3, 8.5, 8.6 | not needed |
| D-11 | Primary database | MySQL 8.4 LTS | PostgreSQL 18, MySQL 9.x innovation, MariaDB | Q-03 |
| D-12 | Application server | php-fpm behind Caddy; FrankenPHP later | FrankenPHP worker mode now, Octane/Swoole | not needed |
| D-13 | Queues | Database queue at P0, Redis + Horizon from P2 | SQS, cloud queues, Redis from day one | not needed |
| D-14 | Security patching posture | latest patch of chosen minor; worker mode deferred | pin to a version for stability | not needed |
| D-15 | Auth | Sanctum cookie SPA + device tokens + Fortify passkeys | JWT custom, session-only | not needed |
| D-16 | Realtime | SSE for invalidation and job progress, Reverb for chat | WebSocket for all, Pusher, Ably, Mercure, polling | not needed |
| D-17 | Eventing | Transactional outbox + relay, signed webhooks with DLQ | direct dispatch in request, message broker | not needed |
| D-18 | Search | Meilisearch with Scout, MySQL FULLTEXT fallback | Typesense, Elasticsearch, Algolia, FULLTEXT only | not needed |
| D-19 | AI access | Laravel AI SDK with provider adapters, self-host optional | direct provider SDKs, Prism-only, no AI | not needed |
| D-20 | Embeddings and retrieval | Provider embeddings indexed in Meilisearch | pgvector, MySQL VECTOR column, separate vector DB | not needed |
| D-21 | Contract | OpenAPI 3.1 generated by Scramble, typed client, Zod mirror | hand-written YAML, Scribe, OpenAPI 3.2.1 now | Q-06 |
| D-22 | Mobile wrapper | Capacitor 8.6 | Tauri mobile, React Native, Flutter | not needed |
| D-23 | Desktop wrapper | Tauri 2.12 | Electron, Capacitor desktop | not needed |
| D-24 | PWA layer | vite-plugin-pwa / Workbox with authored update flow | hand-written service worker | not needed |
| D-25 | Hosting | Linux VPS with Docker Compose | shared hosting for full platform, managed PaaS, Windows production | Q-02 |
| D-26 | Observability | Pulse + Horizon + exception tracker + external health probes | APM SaaS only, logs only | not needed |
| D-27 | Testing | Pest 4, Vitest 4, Playwright 1.62, contract validation, drills | manual QA, Cypress, Jest | not needed |
| D-28 | Monorepo tooling | pnpm + Turborepo | Nx, npm workspaces, separate repos | not needed |
| D-29 | Files and media | S3-compatible object storage, queued derivatives | blobs in MySQL, on-disk only | not needed |
| D-30 | Payments | Adapter interface, hosted checkout, server-verified state | direct card handling, single gateway hard-coded | Q-07 |
| D-31 | Tax transmission | Sandbox-first FBR adapter, configurable regulatory values | hard-coded endpoint, claiming compliance | Q-08 |
| D-32 | Messaging | WhatsApp Cloud API with quota and template registry; SMS fallback | single-channel SMS, unofficial gateways | Q-07 |
| D-33 | Continuity | Google fallback as an optional module behind a fallback-provider interface | Fallback-provider interface with an optional Google implementation | reversible |
| D-34 | Vertical strategy | Three vertical packs on one platform core | Presets on a universal core, combinable | reversible |
| D-35 | Commercial | Owned entitlement and subscription layer with atomic quota enforcement | Provider-agnostic entitlements with metering | reversible |
| D-36 | Deployment | Capability registry with two deployment profiles on one codebase | Shared-hosting and VPS profiles, same code | reversible |
| D-37 | Data | Three-engine database portability in CI plus banned-pattern linting | MySQL 8.4, MariaDB 10.11 and PostgreSQL in CI | expensive to reverse |
| D-38 | Quality | Black-box conformance suite generated from the contract as the definition of a complete backend | Contract-generated suite against mock and live | reversible |
| D-39 | Extensibility | Four-layer extensibility with WebAssembly sandboxing and no admin-reachable code execution | Typed extension points, signed packages, permissions, rollback | expensive to reverse |
| D-40 | Theming | Runtime, admin-editable theming through token rows and a served theme stylesheet | Tokens in rows, compiled stylesheet, named theme folders per theme | reversible |
| D-41 | Vertical strategy | One universal product; the three named businesses are presets, not products | Universal core with three presets | expensive to reverse |
| D-42 | Vertical strategy | Capabilities, bundles and versioned presets as the extension unit; tenants may combine presets | Capability composition with combined presets | reversible |
| D-43 | Data | Batch tracking is a per-item flag, not a tenant mode | Per-item batch and expiry flags | expensive to reverse |
| D-44 | Data | Three-tier data model with a written promotion rule, replacing any generic entity table | Typed core tables plus typed extension tables plus attributes | expensive to reverse |
| D-45 | Planning | Architectural slot now, implementation in a named phase, recorded per capability | Explicit slot-and-phase table for every capability | reversible |
| D-46 | Vertical strategy | Guided, previewed, backed-up, rollbackable industry switching that never deletes business data | Preview, compatibility check, backup, rollback | reversible |
| D-47 | Vertical strategy | Presets versioned and pinned per tenant, upgraded through a preview | Pinned preset versions with previewed upgrade | reversible |
| D-48 | Compliance | Compliance evidenced, never claimed; no screen asserts compliance with any authority | Evidence records and citation display | reversible |
| D-49 | Configuration | Three configuration systems with no mixing; .env holds secrets and deployment identity only | Deployment, business and server configuration separated | reversible |
| D-50 | Configuration | Seven-level precedence ladder with recorded provenance shown in the admin UI | Platform, capability, preset, jurisdiction, tenant, branch, user | expensive to reverse |
| D-51 | Configuration | Typed settings with definitions; an undefined key cannot be written | Typed settings columns with a definition registry | expensive to reverse |
| D-52 | Jurisdiction | Jurisdiction as immutable, versioned, effective-dated rule sets, pinned per tenant, applicable per branch | Versioned rule sets with effective dates | reversible |
| D-53 | Jurisdiction | Five obligation classes with enforcement modes; mandatory obligations cannot be disabled | M, MFC, C, O, P classes with BLOCK and REQUIRE modes | expensive to reverse |
| D-54 | Jurisdiction | Incomplete jurisdictions are declared, not faked; the capability is refused | Explicit refusal with a verification task | reversible |
| D-55 | Jurisdiction | Documents record the rule-set versions and parameters that produced them | Rule-set pins and parameters stored on the document | expensive to reverse |
| D-56 | Configuration | Four automated gates enforcing nothing hardcoded | Hardcode linter, undefined-setting test, precedence test, fourth-industry test | reversible |
| D-57 | Configuration | Invariants explicitly not configurable, with a CI test proving no setting can alter them | Eight named invariants with a proving test | reversible |
| D-58 | Governance | Hosting probe non-blocking; no credential in documentation; scoped temporary access at deployment verification | Non-blocking probe writing nothing; credentials kept outside the repository | reversible |
| D-59 | Marketplace integration | Channel abstraction with four separable capabilities (catalogue, orders, stock, price) | Capability-per-channel with no channel code in core | reversible |
| D-60 | Marketplace integration | Meta as product catalogue feed only; Marketplace listing automation explicitly not offered | Catalogue/Commerce feed, stated limitation in UI | reversible |
| D-61 | Marketplace integration | Daraz via Lazop HMAC-SHA256 signed gateway on per-country hosts | Lazop signed REST client, seller OAuth tokens per account | reversible |
| D-62 | Marketplace integration | Mandatory reconciliation poll for every channel; webhooks are an accelerator only | Poll as source of truth with webhook acceleration | reversible |
| D-63 | Marketplace integration | Shopify on GraphQL Admin API with pinned quarterly version and review task | GraphQL 2026-10 pinned, quarterly review | reversible |
| D-64 | Marketplace integration | eBay OAuth2 with monitored token refresh cadence | Refresh job plus token-age health metric | reversible |
| D-65 | Marketplace integration | OLX assisted posting; Partner API only where tenant has access; no scraping | Channel-ready export plus approved Partner API | reversible |
| D-66 | Channels / Pricing | Deterministic pricing order with mandatory per-line calculation trace | Eight-step resolution chain, trace stored on every line | expensive to reverse |
| D-67 | Pricing | Explicit per-tenant promotion stacking policy | Four named policies, winner and rejected candidates recorded | reversible |
| D-68 | Pricing | Bulk reprice as previewable rollbackable job | Job with preview, progress, rollback | reversible |
| D-69 | Channels / Tracking | Location data append-only, session-gated, consent-versioned | Immutable positions, open-session rule, versioned consent register | expensive to reverse |
| D-70 | Maps | Provider-agnostic rendering, free by default, Google opt-in per tenant | MapLibre plus free or self-hosted tiles, Google as configured provider | reversible |
| D-71 | Integrations | Quota ledger with configured exhaustion behaviour, degrade by default | Allowance, alert threshold, explicit overage consent | reversible |
| D-72 | Integrations | No provider hardcoded; provider registry governs every external service | Typed provider registry with per-tenant override | reversible |
| D-73 | Quality | Numeric service-level targets ratified as written, each with a proving drill | Adopt the 01-05 proposals as targets with drill-based proof | reversible |
| D-74 | Localisation | Key-based translation from the first screen; no user-facing string lives in code | Every visible string resolves through a translation key at runtime | reversible at medium cost |
| D-75 | Localisation | Three locales ship: English, Urdu (right to left) and Roman Urdu (left to right, Latin script) | Urdu in Nastaliq script with full RTL; Roman Urdu as its own locale with authored values, not runtime transliteration | reversible |
| D-76 | Localisation | Four admin-selected display modes: English only, Urdu only, English with Urdu, English with Roman Urdu | Display mode is a tenant setting; per-user preference allowed inside an admin policy; bilingual rendering is a layout rule, never duplicated strings | reversible |
| D-77 | Localisation | Missing translation never reaches the user as a key or blank | Fallback chain per key plus a visible-but-quiet gap indicator for administrators, and a release gate on coverage | reversible |
| D-78 | Localisation | A fourth or later language is configuration plus translation, never a code change | Locale is data: adding a locale needs a locale row and translated values, with review and publish | reversible |
| D-79 | Localisation | AI may draft translations, a human must approve before any string is published | Machine drafts are marked as drafts, reviewed per module, and cannot be published unreviewed; a glossary constrains terminology | reversible |
| D-80 | Localisation | Client translation runtime: i18next with typed keys and ICU-style message formatting | One i18n runtime shared by every surface, keys generated from the key register so a missing key fails the type check | reversible at medium cost |
| D-81 | Localisation | Right-to-left is done with CSS logical properties and a document direction attribute, never mirrored per screen | Direction set once per locale at the document level; layout uses logical start and end; only directional icons are flipped deliberately | reversible |
| D-82 | Frontend assets | The icon set is our own inline SVG sprite in packages/ui rather than a third-party icon library | One sprite, tree-shaken per surface, every icon declaring whether it mirrors in right-to-left; no runtime dependency and no licence question | reversible at low cost |
| D-83 | Frontend assets | Charts are a declarative SVG layer inside packages/charts with a table fallback rendered from the same data | No charting dependency; keyboard reachable; a text alternative is always produced; 10000-point series drawn with downsampling | reversible at medium cost |
| D-84 | Domain | Shopify-style domain connection, not registrar | Custom domains via DNS verification and auto-SSL; no registrar functionality | reversible |
| D-85 | VCE | Inventory three-way ownership (physical, financial, fulfilment) | Three independent ownership dimensions on every stock record | expensive to reverse |
| D-86 | VCE | Vendor fulfilment model registry | Eight named models (MV, CV, FBP, FBV, DS, WS, FR, HY) as configuration | reversible |
| D-87 | VCE | Vendor settlement engine | Configurable settlement with ten fee types and auto-generated statements | reversible |
| D-88 | VCE | Vendor AI copilot permissions | AI capabilities permission-gated per vendor | reversible |
| D-89 | VCE | Vendor portal as configurable sections | Dynamic section builder, not hardcoded portal | reversible |
| D-90 | VCE | Vendor compliance automation | Configurable compliance with automatic suspension rules | reversible |
| D-91 | VCE | Vendor policy engine as brain | All vendor behaviour driven by policy engine; no hardcoded vendor rules | expensive to reverse |
| D-92 | Surface | Browser extension as 10th surface | Chrome, Edge, Brave, Opera, Firefox extension sharing the same contract | reversible |
