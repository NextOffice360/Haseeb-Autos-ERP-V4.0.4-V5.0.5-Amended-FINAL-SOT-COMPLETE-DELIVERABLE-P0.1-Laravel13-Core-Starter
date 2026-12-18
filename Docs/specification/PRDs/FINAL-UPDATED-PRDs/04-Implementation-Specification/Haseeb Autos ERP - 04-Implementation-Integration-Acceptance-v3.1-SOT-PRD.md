# Haseeb Autos ERP — Implementation, Integration and Acceptance Specification

> Version 3.2.1-SOT (Source of Truth)
>
> `v3.2.1` adds `Part 1 §1.1` Track D (experience and honesty, nine continuously-gated items), `Phase P0b` (honesty, safety and one-product correction, ahead of P1), acceptance sentences 20–26 in `Part 7 §7.2`, and `§7.3a` acceptance evidence for the configuration, experience and AI layers. All `v3.2` content is preserved.

---

## Document control

| Field | Value |
| --- | --- |
| Document | Implementation, Integration and Acceptance |
| Version | 3.2.1-SOT, final source of truth |
| Status | complete and closed: no open decisions, no unresolved recommendations, nothing marked provisional |
| Date of this revision | 27 November 2026 (v3.2.1 amendments) |
| Prepared for | Haseeb Autos ERP, and for the owner who commissions it |
| Audience | a project lead, a delivery manager, a QA engineer, an operations engineer and the owner who signs off a phase |
| Scope of this document | how the product is delivered: the stack as a delivery constraint, the working trees, the phase plan, dependencies, the integration programme, the demonstrable workflows, testing, acceptance, deployment, handover, risks and completion |
| Stack authority | none. Delivery makes no stack decision; it consumes the platform stack in Document 01, the backend stack in Document 02 §0.7 and the frontend stack in Document 03 §0.7, and constrains them in §0.6 |
| Registers carried | the acceptance register (184 requirements), the phase to feature-family map, 104 decisions (`D-01`–`D-104`) and 40 language requirements carried from the product document |
| Companion documents | the other three files named in the table below; each is self-contained, and where they touch they agree |
| Change rule | a change is made here first, then reflected in the other three, and the gates in the delivery document fail if they diverge |

## The four documents in this set

| Filename | Document | Answers | Stack it specifies | Read it if you are |
| --- | --- | --- | --- | --- |
| `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` | Comprehensive PRD | what the product is, for whom, with which features, workflows, rules and decisions | the complete platform, every layer | the owner, a product person, a designer, a new developer |
| `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` | Backend Technical PRD | how the server is built: architecture, data, contract, logic, security, sync, failover, operations | the backend stack, in full | a backend or API engineer, an architect |
| `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` | Frontend Technical PRD | how the client is built: stack, layout, shell, screens, states, devices, language, budgets | the frontend stack, in full | a frontend engineer or a UI designer |
| `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | Implementation, Integration and Acceptance | how it is delivered, integrated, tested, accepted and handed over | no stack decisions; it consumes them as delivery constraints | a project lead, a tester, the owner signing off a phase |

## The stack, from the delivery side

Delivery does not choose technology, and this document makes no stack decision. It answers one question: which parts must
be installed, pinned, tested and handed over, and who is accountable for each. The stack itself is specified in three
places, and pointing at them is the whole of this section:

| Side | Where the stack is specified | What delivery does with it |
| --- | --- | --- |
| Platform, every layer | Document 01, "The complete platform stack" | sets the scope of a release and of the handover package |
| Backend | Document 02, §0.7 | pins versions, runs the conformance and portability suites, proves the restore and the failover drill |
| Frontend | Document 03, §0.7 | builds ten static artefacts per release, gates the offline drill, runs the visual and accessibility suites |
| Contract | Document 02, Part 4 | regenerates it during the build; a diff is a client change and never a hand edit |

§0.6 below is the working checklist: layer by layer, what is pinned and what a phase must do to prove it. What delivery
must never do is stated there too, and it is short — introduce a technology that is not in the stack, run a phase whose
gate depends on a service the host cannot provide, or call a phase complete on a machine that differs from production.

**How the parts talk to each other.** A screen calls the generated contract client, which speaks the one versioned API. The
API validates, authorises, delegates to a module, and commits to MariaDB inside a transaction. A committed change writes an
event; the event reaches the owner’s systems as a signed webhook and reaches other screens through the change feed. Anything
slow leaves through the queue. Anything external goes through an adapter chosen in the admin panel. Anything the owner
changes — a theme, a language, a rule set, a provider — is data, not code. That sentence is the whole architecture.

## How this document is organised

| Part | Title | What it gives you |
| --- | --- | --- |
| 0 | Scope | what this document specifies, delivery principles, the shared baselines, the stack delivery must support, the four working trees |
| 1 | Delivery model | how work is organised, reviewed and gated |
| 2 | Phase plan | phases P0 to P9 (including P3b, P3c and P8b), each with scope, exit gate and evidence |
| 3 | Dependencies | what must exist before what, and why |
| 4 | Integration programme | each external provider, sandbox to live, with its acceptance |
| 5 | Workflows that must be demonstrable | the end-to-end journeys a phase is judged on |
| 6 | Testing strategy | the suites, the data, the environments and the gates |
| 7 | Acceptance | the acceptance register and the language acceptance in detail |
| 8 | Deployment | environments, the release path, panel settings and failover operations |
| 9 | Handover | what is handed over, to whom, with which evidence |
| 10 | Risks | the risks, their likelihood, impact and mitigation |
| 11 | Completion | what done means, and how it is proven |
| 12 | Research findings that became delivery rules | what the research changed about delivery |
| 13 | Validation of this document set | how the four documents are proven to agree |
| 14 | Appendices | the acceptance register and the phase map |
| A | The acceptance register | every acceptance criterion with its evidence and its judge |
| B | Phase to feature-family map | which family is delivered in which phase |

## Contents

- [Document control](#document-control)
- [The four documents in this set](#the-four-documents-in-this-set)
- [The stack, from the delivery side](#the-stack-from-the-delivery-side)
- [How this document is organised](#how-this-document-is-organised)
- [Part 0 — Scope](#part-0--scope)
  - [0.1 What this document specifies](#01-what-this-document-specifies)
  - [0.2 What this document covers](#02-what-this-document-covers)
  - [0.3 Delivery principles](#03-delivery-principles)
  - [0.4 Companion documents](#04-companion-documents)
  - [0.5 The baselines the four documents share](#05-the-baselines-the-four-documents-share)
  - [0.6 The stack delivery has to work with](#06-the-stack-delivery-has-to-work-with)
  - [0.7 The working layout delivery runs](#07-the-working-layout-delivery-runs)
- [Part 1 — Delivery model](#part-1--delivery-model)
  - [1.1 Tracks that run continuously](#11-tracks-that-run-continuously)
- [Part 2 — Phase plan](#part-2--phase-plan)
  - [Phase P0 — Foundation, contract and profiles (3 weeks)](#phase-p0--foundation-contract-and-profiles-3-weeks)
  - [Phase P1 — Design system, shell, runtime theming and the configuration UI (4 weeks)](#phase-p1--design-system-shell-runtime-theming-and-the-configuration-ui-4-weeks)
  - [Phase P2 — Counter, offline trading and batch-aware stock (5 weeks)](#phase-p2--counter-offline-trading-and-batch-aware-stock-5-weeks)
  - [Phase P3 — Catalogue, inventory and procurement (4 weeks)](#phase-p3--catalogue-inventory-and-procurement-4-weeks)
  - [Phase P3b — Pharmacy implementation (4 weeks, after P3, parallel with P4 to P6)](#phase-p3b--pharmacy-implementation-4-weeks-after-p3-parallel-with-p4-to-p6)
  - [Phase P3c — Selling channels and the pricing engine (4 weeks, after P3)](#phase-p3c--selling-channels-and-the-pricing-engine-4-weeks-after-p3)
  - [Phase P4 — Parties, field, delivery, tracking and maps (4 weeks)](#phase-p4--parties-field-delivery-tracking-and-maps-4-weeks)
  - [Phase P5 — Finance, tax and compliance (4 weeks)](#phase-p5--finance-tax-and-compliance-4-weeks)
  - [Phase P6 — Growth and messaging (3 weeks)](#phase-p6--growth-and-messaging-3-weeks)
  - [Phase P7 — Intelligence (3 weeks)](#phase-p7--intelligence-3-weeks)
  - [Phase P8 — Commercial platform (4 weeks)](#phase-p8--commercial-platform-4-weeks)
  - [Phase P8b — Vendor Commerce Ecosystem (4 weeks, after P8)](#phase-p8b--vendor-commerce-ecosystem-4-weeks-after-p8)
  - [Phase P9 — Vertical depth and hardening (5 weeks)](#phase-p9--vertical-depth-and-hardening-5-weeks)
  - [2.1 The recommended build order, and the phase that carries each step](#21-the-recommended-build-order-and-the-phase-that-carries-each-step)
- [Part 3 — Dependencies](#part-3--dependencies)
  - [3.1 Module dependency inside a phase](#31-module-dependency-inside-a-phase)
- [Part 4 — Integration programme](#part-4--integration-programme)
  - [4.1 Integration rules](#41-integration-rules)
- [Part 5 — Workflows that must be demonstrable](#part-5--workflows-that-must-be-demonstrable)
- [Part 6 — Testing strategy](#part-6--testing-strategy)
  - [6.1 The pyramid, as it applies here](#61-the-pyramid-as-it-applies-here)
  - [6.2 The drills, in detail](#62-the-drills-in-detail)
  - [6.3 Test data](#63-test-data)
- [Part 7 — Acceptance](#part-7--acceptance)
  - [7.1 How acceptance is organised](#71-how-acceptance-is-organised)
  - [7.2 The acceptance sentences](#72-the-acceptance-sentences)
  - [7.3 Acceptance for the language system](#73-acceptance-for-the-language-system)
  - [7.4 What is explicitly not accepted](#74-what-is-explicitly-not-accepted)
- [Part 8 — Deployment](#part-8--deployment)
  - [8.1 Environments](#81-environments)
  - [8.2 The deployment in one picture](#82-the-deployment-in-one-picture)
  - [8.3 Release procedure](#83-release-procedure)
  - [8.4 Panel settings required before first deploy](#84-panel-settings-required-before-first-deploy)
  - [8.5 Failover operations](#85-failover-operations)
- [Part 9 — Handover](#part-9--handover)
  - [9.1 The standard](#91-the-standard)
  - [9.2 What the handover package contains](#92-what-the-handover-package-contains)
  - [9.3 Owner independence](#93-owner-independence)
- [Part 10 — Risks](#part-10--risks)
- [Part 11 — Completion](#part-11--completion)
  - [11.1 The definition of complete, for the product](#111-the-definition-of-complete-for-the-product)
  - [11.2 The definition of complete, for this documentation phase](#112-the-definition-of-complete-for-this-documentation-phase)
  - [11.3 How completion is signed](#113-how-completion-is-signed)
  - [11.4 What is deliberately incomplete, and known](#114-what-is-deliberately-incomplete-and-known)
- [Part 12 — Research findings that became delivery rules](#part-12--research-findings-that-became-delivery-rules)
- [Part 13 — Validation of this document set](#part-13--validation-of-this-document-set)
  - [13.1 The five checks](#131-the-five-checks)
  - [13.2 The machine checks run on the folder](#132-the-machine-checks-run-on-the-folder)
  - [13.3 What would make this document set wrong](#133-what-would-make-this-document-set-wrong)
- [Part 14 — Appendices](#part-14--appendices)
  - [Appendix A - The acceptance register](#appendix-a---the-acceptance-register)
  - [Appendix B - Phase to feature-family map](#appendix-b---phase-to-feature-family-map)

---

## Part 0 — Scope

### 0.1 What this document specifies

How the product is delivered: the phase plan and its exit gates, the cross-cutting tracks, module dependencies, the
integration programme, the business workflows that must be demonstrable, the testing strategy, the acceptance register, the
deployment and failover drills, the handover standard, the risks, and the definition of completion.

It does not restate requirements. It states how each requirement is proven.

### 0.2 What this document covers

| Area | Scope |
| --- | --- |
| Build model | how work is sequenced, sized, reviewed and accepted |
| Phases | the delivery phases with entry criteria, exit gates and what each phase leaves working |
| Integration | how the surfaces, the fallback application and external providers are integrated and proven |
| Testing | unit, contract, end-to-end, offline, failover, portability, accessibility, performance and security testing |
| Acceptance | the acceptance register: every requirement with its proof |
| Handover | what a third-party team or an AI coding agent needs to continue without asking a question |

### 0.3 Delivery principles

1. **Nothing is called done without evidence.** Each gate names the artefact that proves it.
2. **The counter comes first.** P0 to P2 deliver a business that can trade; everything else is later.
3. **Cross-cutting mechanics run inside every phase**, never deferred to a hardening phase at the end.
4. **External approvals are started early**, because they cannot be compressed at the end.
5. **No phase depends on a capability the host does not have**, and every profile difference is registered rather than
   discovered.

### 0.4 Companion documents

This document is one of four. It is authoritative on delivery, integration and acceptance. Read with:

- `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` - what is being delivered.
- `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` - the server mechanics each gate tests.
- `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` - the client standard each screen must meet.

### 0.5 The baselines the four documents share

These nine numbers are identical in all four documents; a build fails if they diverge.

| Baseline | v3.1 count | v3.2 count | Delta | Where it lives in full |
| --- | --- | --- | --- | --- |
| Registered requirements | 154 | 184 | +30 | Appendix A of the Comprehensive PRD |
| Features | 300 in 33 families | 379 in 45 families | +62, +9 families (DOM, SLA, WFE, VCE, FX, WL, EXT, PWA, ACR) | Appendix B of the Comprehensive PRD |
| Screens | 143 | 195 | +52 | Appendix C of the Comprehensive PRD, with required content in Appendix A of the Frontend PRD |
| API operations | 468 across 379 paths | 598 across 476 paths | +130 across +97 paths | Appendix A of the Backend PRD |
| Catalogue events | 54 | 64 | +10 | Appendix B of the Backend PRD |
| Database tables | 152, holding 1,691 columns | 179, holding 1,971 columns | +27 tables, +280 columns | Appendix C of the Backend PRD |
| Decisions | 83, D-01 to D-83 | 104, D-01 to D-104 | +21 | Appendix D of the Comprehensive PRD |
| Surfaces | 9 | 10 | +1 (Browser Extension) | Part 1.2 of the Comprehensive PRD |
| Language requirements | 40, L-01 to L-40 | 40 | no change | Part 18.16 of the Comprehensive PRD, with acceptance in Document 04 Part 7.3 |

### 0.6 The stack delivery has to work with

The technology was chosen before delivery began. This document does not re-open it; it records what the delivery team,
the testers and the operators must install, run and support, because a phase cannot be gated on software nobody checked
could run.

| Layer | What is pinned | What delivery must therefore do |
| --- | --- | --- |
| Server runtime | PHP 8.4 with the extensions the framework requires | pin the same minor in local, staging and production; publish the extension list; fail the build on a mismatch |
| Server framework | Laravel 13.x, minor pinned, patches automatic | track advisories; a major upgrade is its own phase with its own regression run, never a mid-sprint change |
| Server architecture | modular monolith, 15 domain modules | the boundary test runs in continuous integration; a cross-module model reference fails the build |
| Database, production | MariaDB 10.11.19 | the environment parity check compares engine and version; a downgrade is a release blocker |
| Database, portability | MySQL 8.4 and PostgreSQL 16 | the same migration and query suite runs on all three every build; a portability failure blocks the release |
| Queue and scheduler | database queue drained by the host cron; Redis and Horizon on a VPS | the cron entry is part of the release checklist on shared hosting; a missing cron entry is a failed release, not a slow one |
| Cache | database cache; Redis on a VPS | one interface, two drivers, both tested in the profile they belong to |
| Search | MySQL FULLTEXT; Meilisearch on a VPS | index rebuild is a documented, timed task with a rollback |
| Client runtime | React 19, TypeScript 5.9, Vite 8, built as static artefacts | ten surface builds per release; the artefact set is versioned and archived |
| Client offline layer | Dexie over IndexedDB, service worker, outbox | the offline drill is a release gate, not a demo |
| Language runtime | i18next with typed keys, three locales, four display modes | the literal lint and the coverage report are both release gates |
| Contract | OpenAPI 3.1.0 generated from the server's routes | the contract is generated during the build, never edited by hand; a diff means a client change |
| Real time | server-sent events where permitted, conditional polling as the declared primary | both paths are tested on the actual host before the realtime phase is accepted |
| File storage | storage adapter: local driver, S3-compatible, one configured cloud | a restore drill proves the chosen driver can come back |
| External providers | maps, messaging, marketplaces, payments, tax, AI — all through adapters and a registry | each integration is accepted against its sandbox, then against the live provider, then with the provider switched off |
| Test tooling | the framework's runner, a contract conformance suite, Vitest 4, Playwright 1.62, axe-core 4 | the tool versions are pinned in the lock files; a tool upgrade is reviewed like a dependency |
| Local toolchain | Composer, Node, pnpm 10, the database engine or its container image | a new team member reaches a running local system in one documented session — that is the onboarding gate |
| Delivery | a signed build artefact per environment; shared hosting first, a VPS second | the same code and the same contract on both profiles; the VPS move is a rehearsal, not an experiment |

**What delivery must never do.** Introduce a technology that is not in this table without a recorded decision; run a
phase whose exit gate depends on a service the host cannot provide; or declare a phase complete on a machine that differs
from the production profile.

### 0.7 The working layout delivery runs

Delivery works across four trees. Knowing which tree a change belongs to is what keeps a release boring.

```
haseeb-autos-erp/
|-- app/  bootstrap/  config/  database/  routes/  tests/   the server
|-- apps/  packages/  themes/  e2e/                         the client
|-- specification/
|   |-- requirements/                the requirement and feature registers
|   |-- data/                        the data dictionary
|   |-- contract/                    the generated openapi.yaml and the event catalogue
|   |-- build/                       the feature register, screen-to-API map and build brief
|   `-- decisions/                   decisions, verification and audits
|-- deploy/
|   |-- environments/                one folder per environment: variables template, cron entries, document root
|   |-- releases/                    the release script, the rollback script, the checksum manifest
|   |-- migrations/                  the pre-flight and post-flight database checks each release runs
|   `-- fallback/                    the independent fallback system: its own configuration and its own sync rules
|-- tools/
|   |-- scripts/                     manifest rebuild, repository validator, document checker, generators
|   `-- reports/                     the artefacts each gate writes, kept per release
`-- storage/                         backups, exports and restore drills — never inside the public document root
```

| Tree | Owned by | Changed on which kind of work |
| --- | --- | --- |
| Server tree | backend developer | a requirement touching data, rules, contract or jobs |
| Client tree | frontend developer and designer | a screen, a state, a theme, a language string |
| Docs tree | the specification owner | any decision, register or acceptance change |
| Deploy tree | whoever runs the release | environment, cron, backup, rollback and the fallback system |

**The four rules that keep this layout honest.** One, every change to the contract regenerates the client types in the
same pull request. Two, no environment value is ever committed; each environment folder holds a template with a comment
per key. Three, every release is an artefact with a checksum, its migration checks and its rollback — built once, promoted
unchanged. Four, the fallback system lives in its own folder with its own rules, because a fallback that shares its
configuration with the primary is not a fallback.

---
## Part 1 — Delivery model

| Element | Approach |
| --- | --- |
| Team shape | one small full-stack team; a frontend specialist and a backend specialist working against the contract, so neither blocks the other |
| Contract-first | the OpenAPI contract and the generated client exist before the screens that use them |
| Definition of ready | the requirement, the screen spec, the permission and the acceptance test exist before work starts |
| Definition of done | the endpoint's ten conditions (Backend PRD Part 14) and the screen's ten conditions (Frontend PRD Part 7) |
| Review | a demo at every phase gate against a seeded, realistic dataset, not a slide |
| Deployment | continuous to staging, deliberate to production |

### 1.1 Tracks that run continuously

**Track A — platform mechanics**, which must be true from the first phase or never:

| ID | Track item |
| --- | --- |
| A1 | Contract generation and the conformance suite |
| A2 | Idempotency and the outbox |
| A3 | Tenancy, branch and warehouse scoping with isolation tests |
| A4 | Capability registry and the two deployment profiles |
| A5 | Sync columns, change feed and replay |
| A6 | Audit log and the append-only rule |
| A7 | Configuration precedence and the hardcode linter |
| A8 | Provider registry, quota ledger and circuit breakers |

**Track C — configuration and jurisdiction**, spanning P0 to P1 and then maintained:

| ID | Track item |
| --- | --- |
| C1 | Settings storage, definitions and provenance |
| C2 | Precedence ladder and the precedence test |
| C3 | Jurisdiction geography, rule sets and obligation classes |
| C4 | Tenant onboarding jurisdiction selector |
| C5 | Obligation enforcement at the API, and the citation display |

**Track D — experience and honesty**, which runs from P1 and is never "phase complete". These items exist because the product reached a state where the configuration principle was documented and the interface did not honour it, and because honesty and lost work are not features that can be deferred.

| ID | Track item | Gate |
| --- | --- | --- |
| D1 | Experience profiles resolved server-side (tenant → role → scope → user → context) and rendered by the client without local business rules | a role's session matches its profile on desktop and mobile, proven per screen |
| D2 | One shell, two workspace modes (Guided / Power) over one route tree and one state | a mode switch preserves open records, drafts, filters and scroll |
| D3 | Data honesty: no placeholder value, default limit, implied status or synthetic process chain on any surface | the data-honesty test in the register is green, and a seeded empty database produces honest empty states everywhere |
| D4 | Nothing-lost: dirty-state protection on every multi-line builder and every dismissible container | one test per builder asserting the guard fires and names what will be lost |
| D5 | Consequence previews on every mutation that moves stock, money, credit or a customer promise | a (surface × mutation) matrix, all cells passing |
| D6 | Explainable disabled actions: every locked control states why and what unlocks it | a lint that fails on a `disabled` control without a reason in scope |
| D7 | Canonical terminology bound from the terminology set, with declared length variants and no literal nouns in components | a rename in one setting reaches navigation, screen, document, report and export together, in all three languages |
| D8 | The AI insight slot on every operational screen, rendering only sourced insight and nothing when there is none | the slot is absent from the DOM when no agent has an actionable insight |
| D9 | The nine agents present inside their modules with server-enforced autonomy and limits | disabling one agent removes it everywhere; an autonomy change is enforced server-side |

---

## Part 2 — Phase plan

Each phase lists its scope, its exit gate and the evidence that proves the gate.

### Phase P0 — Foundation, contract and profiles (3 weeks)

Scope: repository and CI, contract generation, envelope and error codes, authentication and the principal, tenancy
scoping, sync columns, audit log, capability registry, the two deployment profiles, configuration storage (C1), the
hardcode linter (A7), and the **language foundation**: the locale, key, value and release tables of Backend Part 16, the
translation runtime in the client, the literal-intrusion lint, and the bundle endpoint with its cache headers.

**Exit gate:** the contract generates a client that calls a mock server; a cross-tenant isolation test attempts six attack
paths and fails to leak; the audit log records a write end to end; the capability registry reports both profiles; a single
test screen renders from a translation key in English, Urdu and Roman Urdu with the literal-intrusion lint green.

### Phase P0b — Honesty, safety and one-product correction (3 weeks, before P1)

This phase exists because the existing frontend carries defects that make every later phase unverifiable: fabricated business values, inconsistent consequence previews, unprotected drafts, and two competing shells. Building the configuration layer on top of them would create a system that is configurable and untrustworthy at the same time. The evidence for each item is recorded in `DOCS/09-AUDITS/DESIGN_SYSTEM_FRONTEND_UX_DEFECT_REGISTER.md`.

**Also in scope, added `v3.2.1` (`AUD-009`):** split the public storefront from the authenticated portal so that browsing requires no account and sign-in never forces a redirect (`SSB-11`–`SSB-15`, acceptance 36–38); and register the **33 screens that no register knows about** — the 26 `SCR-CONFIG-*`/`SCR-SET-*`/`SCR-AI-*` screens and the 7 `SCR-STORE-*`/`SCR-CUST-*` screens — so that completeness can be counted at all (`AUD-009` §6). Registering a screen is cheap; leaving it unregistered means the largest specified capability in the product reads as zero work outstanding.

Scope: remove every fabricated business value and synthetic workflow stage from render paths and replace each with a live derivation or an honest empty state (register `TRU-01`, `TRU-02`, `TRU-03`); adopt dirty-state protection across every multi-line builder (`UX-01`); complete the consequence-preview matrix (`UX-02`); enforce explainable disabled actions (`UX-03`); declare one shell architecture with Guided and Power modes and reclassify the existing shells and skins accordingly (`DS-01`); publish one pillar map, one terminology table and one route-alias table (`DS-02`, `DS-10`, `DS-13`); and correct the live-document drift listed as `DOC-01`–`DOC-05`.

**Exit gate:** a first-time visitor with no account can browse the public catalogue, build a basket, and sign in without losing it or being redirected into the portal; the 33 unregistered screens carry registry rows with a status; a seeded empty database renders honest empty states on every surface, with zero fabricated names, figures, limits or process stages; one test per builder proves the unsaved-work guard fires and names what would be lost; the (surface × mutation) confirmation matrix has no failing cell; no `disabled` control exists without a stated reason; one document states the single shell architecture and the mode model; and the terminology rename test passes across screen, document, report and export in all three languages.

**Why this phase is not optional and not deferrable.** Each of these defects is paid continuously by the operator and compounds with every feature built on top of it. A dishonest number in a credit decision is a financial loss. A lost draft is an operator who stops trusting the form. Two shells are two mental models to maintain forever. The cost of this phase rises with every week it is postponed.

### Phase P1 — Design system, shell, runtime theming and the configuration UI (4 weeks)

Scope: tokens and theme packages, the shell with four regions, tabs, splits, saved workspaces, command palette, global
search entry, notifications, sync badge, the settings centre with sections and tabs, users, roles, permissions including
field-level, jurisdiction administration (C3 to C5), tenancy onboarding, the **four display modes** in the shell, the
language administration screens (SCR-LAN-01 to SCR-LAN-06), and the first approved language pack.

**Exit gate:** a user can be created, given a role, denied a field, and that denial is provable in the API and visible in
the UI; a tenant can be onboarded to a jurisdiction; a theme can be switched at runtime with no rebuild; the precedence
test passes; all four display modes are demonstrated on the shell; a term override changes a screen, a printed document
and a report at once; the right-to-left shell passes the mirroring check.

### Phase P2 — Counter, offline trading and batch-aware stock (5 weeks)

> **Added `v3.2.1`:** mount the intelligence layer (business story, exception panel, next best action) on the eight surfaces that currently have none, and give each surface its declared layout archetype (`AUD-009` §5.1, acceptance 39–40). This rides on P2 because the counter is the highest-value place a recommendation can appear and the surface where an archetype violation costs the most seconds.


Scope: POS with all payment modes, held bills, returns, cash sessions, printing, the local store, the outbox, the change
feed, offline selling, conflict handling, batch and expiry capture, the batch-aware stock movement set.

**Exit gate:** the offline drill passes — a full day of trading with the network off, then replay with zero duplicates and
zero lost sales; the four-hour outage scenario (SUC-02) passes; bill-to-receipt time meets SUC-01; the counter is complete
in English, Urdu and Roman Urdu, with transactional coverage at 100 percent and screenshots proving no truncation in any
of the three.

### Phase P3 — Catalogue, inventory and procurement (4 weeks)

Scope: catalogue with codes, fitment, substitutes, attributes, media, import; stock movements, transfers, counts,
valuation; purchasing, GRN, landed cost, supplier shortage intelligence; search drivers on both profiles.

**Exit gate:** 445 real products and the register CSV import cleanly with a dry run and a per-row report; stock valuation
reconciles to the ledger; a transfer and a count post correctly with reasons; search meets the 50,000-SKU budget.

### Phase P3b — Pharmacy implementation (4 weeks, after P3, parallel with P4 to P6)

Scope: dispensing with FEFO, prescription capture, the Schedule B and D register with the ten particulars, recall
workspace, expiry quarantine, licence records, inspection export, narcotics handling per policy.

**Exit gate:** the nine acceptance criteria of the pharmacy capability pass, including the mixed-basket test with a retail capability
enabled on the same tenant, and the register prints gaplessly.

### Phase P3c — Selling channels and the pricing engine (4 weeks, after P3)

Scope: the pricing engine with its full rule set and trace; the channel framework; WooCommerce and the reference own-store
connector; Shopify; eBay; per-channel price matrix; channel health, sync queue and order inbox.

**Exit gate:** the seven acceptance-parity criteria for marketplace channels pass, including the test that disables webhooks and proves
the reconciliation poll alone still imports every order, and the pricing determinism test.

### Phase P4 — Parties, field, delivery, tracking and maps (4 weeks)

Scope: customers, credit, CRM, quotations, tasks; routes, visits, consignment, collections, recoveries; delivery and
driver flow; live location and maps; geofences and visit proof; provider registry and quota ledger (A8).

**Exit gate:** a salesman's day is executed and reconciled with zero unexplained variance; a delivery is proven with a
signature and a position; a 500-position offline buffer uploads in order with no duplicates; switching the map provider is
a settings change; quota exhaustion triggers the configured behaviour.

### Phase P5 — Finance, tax and compliance (4 weeks)

Scope: payments and reconciliation, cash and expenses, journals, ledger, period control, ageing, tax profiles and the tax
ledger, the FBR adapter with transmission off, retention and anonymisation.

**Exit gate:** trial balance, profit and loss and balance sheet reconcile to the sub-ledgers; posting into a closed period
is refused; the tax summary is return-ready; a restore drill passes inside the RTO.

### Phase P6 — Growth and messaging (3 weeks)

Scope: campaigns, loyalty, referrals, commissions and settlement; messaging with providers and consent; support cases and
live assistance.

**Exit gate:** a campaign reaches only consenting customers and refuses the rest; an order is attributed honestly;
commissions accrue, settle and reverse correctly.

### Phase P7 — Intelligence (3 weeks)

Scope: AI assistant with modes, provider registry, tool governance and confirmations, knowledge base with citations,
usage and budget caps, document extraction review.

**Exit gate:** no AI write executes without a recorded human confirmation; a provider failure degrades visibly; the budget
cap stops spending; every extraction is reviewed before it becomes data.

### Phase P8 — Commercial platform (4 weeks)

Scope: entitlements and quota enforcement, tenant lifecycle, self-service registration, plan switching, metering.

**Exit gate:** the commercial switch turns a single-business install into a SaaS install with no code change; a quota is
enforced atomically at the API; a provider outage does not lock a tenant out.

### Phase P8b — Vendor Commerce Ecosystem (4 weeks, after P8)

Scope: the Vendor Commerce Ecosystem (VCE) and v3.2 cross-cutting platform capabilities: vendor portal builder, vendor permissions matrix, inventory ownership framework, fulfilment engine, vendor warehouse visibility, vendor product governance, vendor pricing control, vendor customer access control, vendor communications hub, vendor settlement engine, vendor performance center, vendor AI copilot, vendor app builder, vendor compliance center, vendor marketplace control tower, vendor policy engine, custom domains (DOM), SLA engine (SLA), workflow engine (WFE), currency & FX widget (FX), white-label (WL), browser extension 10th surface (EXT), PWA control centers (PWA), RMA returns and abandoned cart recovery (ACR).

**Exit gate:** the eight vendor business models (MV, CV, FBP, FBV, DS, WS, FR, HY) are all expressible as configuration on a single tenant; a vendor onboards, is approved, uploads products, receives orders, fulfils them, and is settled end to end with no code changes; the vendor policy engine drives all vendor behaviour with zero hardcoded vendor rules.

### Phase P9 — Vertical depth and hardening (5 weeks)

Scope: the third preset depth, the fourth-industry proof, plugin lifecycle with signature and rollback, performance
hardening, accessibility audit, penetration test, documentation completion.

**Exit gate:** the fourth-industry test passes with configuration only; a plugin installs, rolls back and uninstalls with
no data loss; the accessibility audit is clean; the penetration test's findings are closed or formally accepted; a fifth
locale is enabled in configuration with no deployment, and every module reports complete transactional coverage in the
three shipped languages.

The order below is a dependency graph, not a preference: an arrow means the later phase cannot be accepted until the
earlier one's exit gate has passed.

```mermaid
flowchart LR
    P0[P0 Foundation, contract, language foundation] --> P1[P1 Shell, settings, language modes]
    P0 --> P2[P2 Counter and offline]
    P1 --> P2
    P2 --> P3[P3 Catalogue, stock, purchasing]
    P3 --> P4[P4 Field, warehouse, customer surfaces]
    P3 --> P5[P5 Finance, documents, reporting]
    P4 --> P6[P6 Demand, growth, messaging]
    P5 --> P6
    P6 --> P7[P7 Channels, pricing, tracking, AI]
    P7 --> P8[P8 Commercial platform]
    P8 --> P8b[P8b Vendor Commerce Ecosystem]
    P8b --> P9[P9 Vertical depth and hardening]
    P1 -.-> P9
```

### 2.1 The recommended build order, and the phase that carries each step

Eleven steps were identified as the safest order of construction. None is skipped; each is distributed to the phase that
can prove it:

| Step | Phase |
| --- | --- |
| 1 Requirements, domain and traceability foundation | P0, and this document set |
| 2 Identity, tenant, branch, app registration, permissions, contract, audit | P0 |
| 3 One shell, navigation, workspace, search, tabs, context, notifications | P1 |
| 4 Catalogue, customers, POS, stock, purchasing, demands, GRN | P2, P3 |
| 5 Local storage, sync, fallback adapters, failover, reconciliation | P2 (device), P5 (fallback drill) |
| 6 Field, customer, warehouse, supplier, driver experiences | P4 |
| 7 Wholesale, campaigns, messaging, portal, rewards | P3c, P6 |
| 8 Finance, accounting, document hub, printing, reporting, tax | P5 |
| 9 Hybrid AI, provider control, tool permissions, approvals | P7 |
| 10 Plugin lifecycle, third-party connectors, automation, Vendor Commerce Ecosystem, enterprise operations | P8, P8b, P9 |
| 11 Security, accessibility, performance, backup restore, release, end-to-end validation | Continuous from P0; closed in P9 |

---

## Part 3 — Dependencies

```
P0 -> P1 -> P2 -> P3 -> P4 -> P5 -> P6 -> P7 -> P8 -> P8b -> P9
                      |
                      +-> P3b (pharmacy, parallel with P4 to P6)
                      +-> P3c (channels and pricing, parallel with P4 to P6)
```

| Dependency | Why it cannot be reordered |
| --- | --- |
| P0 before everything | the contract and the scoping rules are what every later phase is built against |
| P1 before P2 | the shell and permission surfaces are the frame the POS lives in |
| P2 before P3 | offline trading proves the outbox and the local store, which the rest of the app relies on |
| P3 before P3b and P3c | catalogue, stock and procurement are the data those phases sell and price |
| P5 after P4 | finance needs the field and delivery documents to post from |
| P7 after P5 and P6 | AI drafts against documents and messages that must exist |
| P8 last but one | entitlements envelope capabilities that must be complete |

Parallelism that is safe: the two requirement documents for presets, the VPS rehearsal, provider onboarding, and the
marketplace seller applications. Everything else follows the chain, because each phase's tests are the previous phase's
assumption.

### 3.1 Module dependency inside a phase

A module may be built when its data dependencies exist and its contract operations are published. The order inside each
phase is: contract, domain service, tests, screens, journey test, gate evidence.

---

## Part 4 — Integration programme

Each integration is a work item with a contract, credentials, a sandbox, an exit test and a manual fallback.

| Integration | Contract | Credential and sandbox | Exit test | If it is unavailable |
| --- | --- | --- | --- | --- |
| WooCommerce | `/wp-json/wc/v3/`, Basic auth over TLS, `per_page` at most 100 | the merchant's own store, staging copy recommended | a 500-product push is idempotent; **webhooks disabled and the poll alone imports every order** | the poll continues; the channel pauses with a health message |
| Shopify | GraphQL Admin, pinned version, cost-based limits | a development store | the same catalogue pushes; the version is recorded; webhooks do not consume the bucket | HTTP push continues; the channel degrades to a slower cadence |
| eBay | OAuth 2.0 sell scopes, `sku` and `offerId` | sandbox seller account | token refresh proven across an expiry; listings created and ended | listings pause; token age is alerted |
| Daraz | Lazop signed gateway, per-country host, 30-minute authorisation code | seller application approval | signature verified against the live gateway; token refresh proven | the channel is not offered until approval lands |
| Meta | catalogue feed | business account with catalogue access | the feed passes Meta's validator | catalogue only; nothing else is claimed |
| OLX | assisted export; Partner API if approved | OLX Group approval | the export opens correctly; no automated posting without access | assisted posting |
| Payments | provider adapter, sandbox and mock | sandbox merchant account | an intent reaches settled, and a settlement file reconciles | manual payment recording, which always works |
| FBR | digital invoicing adapter | sandbox, transmission off | a sandbox submission succeeds with transmission disabled | the invoice is generated locally and marked not transmitted |
| Messaging | per-provider adapter | sandbox sender | a template send reaches the sandbox and a failure is recorded | in-app notifications, which are free and always available |
| Maps and geocoding | provider setting with free and paid options | free tier first, Google key optional | a provider switch with no deploy; quota exhaustion behaviour observed | static maps, or manual pin placement |
| Storage | local, object storage or external drive adapter | local by default | an upload, a signed URL and an expiry | local disk |
| AI | provider registry, one SDK | at least two providers plus a local option | a tool proposal cannot execute without confirmation; a provider failure degrades | the assistant degrades to search |
| Search | FULLTEXT and Meilisearch behind one interface | both engines locally | the same query returns comparable results on both | FULLTEXT, with the limitation stated |

### 4.1 Integration rules

1. No integration may be the only path to a business function that must keep working; every one has a manual fallback.
2. Credentials are entered by the tenant, stored encrypted, never displayed, and never included in an export or a log.
3. Every integration has a health state visible to the owner, with the provider's own last error.
4. Every integration has a quota entry, even when the quota is unlimited, because the ledger is also a cost report.
5. Every integration has an exit: a documented way to stop using it without losing data.

---

## Part 5 — Workflows that must be demonstrable

These are the eighteen journeys of the product, restated as demonstrations that a reviewer performs at a gate. A
journey is not accepted from a screenshot; it is performed on a seeded dataset, and where it claims offline, the network
is actually disconnected.

| ID | Demonstration | Gate |
| --- | --- | --- |
| J-01 | Counter sale to receipt, with stock and ledger effects | P2 |
| J-02 | Unavailable part: demand, sourcing, arrival, notification, sale | P3 |
| J-03 | Route order offline, warehouse pick, delivery with proof | P4 |
| J-04 | Four-hour outage, sales queued, reconnect, exactly once | P2 |
| J-05 | Pharmacy Schedule B sale with register and expiry validation | P3b |
| J-06 | Wholesale tier and volume break with a price trace | P3c |
| J-07 | Channel repricing with preview, apply and rollback | P3c |
| J-08 | Marketplace order imported, accepted, delivered, status returned once | P3c |
| J-09 | Salesman day: route, visit proof, orders, collections, consignment close | P4 |
| J-10 | Month end: close, valuation reconciliation, tax summary | P5 |
| J-11 | Short delivery with a recorded discrepancy and an open PO | P3 |
| J-12 | Invoice photograph, extraction, review, GRN | P7 |
| J-13 | Consent-respecting campaign with honest attribution | P6 |
| J-14 | AI purchase draft requiring human approval | P7 |
| J-15 | Failover, restricted operations, replay, gate, failback, no duplicates | P5 |
| J-16 | Tenant onboarding to a jurisdiction with an unverified rule set refused | P1 |
| J-17 | Industry preset switch with preview, backup and rollback | P9 |
| J-18 | Customer scan-to-order with their own price and a tracked delivery | P6 |

**What a gate actually looks like.** The reviewer starts from a seeded environment and a fresh device, not from a prepared
screen. For J-04, the network is disconnected at the router, not merely in the browser's developer tools. The cashier
completes four sales, each showing a pending label and a queue count; the reviewer confirms that a fifth sale cannot be
completed while a required permission cannot be validated locally, and that the refusal explains why. The connection is
restored; the reviewer watches the queue drain, opens each of the four invoices, and confirms that each exists once and
that the stock and ledger movements match. The evidence is the four invoices, the movement report, the ledger extract and
the outbox log — not a verbal assurance and not a screenshot of a green badge.

For J-15, the reviewer takes the Primary down, watches the promotion decision, performs only the operation classes the
fallback claims to support, and attempts one it does not. That attempt must be refused with an explanation and a safe
queue path, not accepted and quietly lost. The Primary returns; the reviewer confirms that failback waits for the recovery
window, that every fallback operation is replayed once, and that the conflict queue contains exactly the conflicts the
drill injected. A run that produces a duplicate document, or a conflict that cannot be explained, fails the gate
regardless of how quickly the system recovered.

**A demonstration is not a demo.** A demo is a path that works when the presenter chooses it. A demonstration is performed
against the acceptance data, with a failure injected, by someone other than the person who built the screen. That is why
each gate names both the happy journey and the failure it must survive: J-04 includes an outage, J-11 a short delivery,
J-14 a model that must not be allowed to act alone, and J-16 a compliance rule set that must refuse rather than guess.

---

## Part 6 — Testing strategy

### 6.1 The pyramid, as it applies here

| Level | Proportion | What it protects |
| --- | --- | --- |
| Unit | the majority | domain rules: pricing, tax, rounding, state machines, permission resolution |
| Contract | every operation | the envelope, the errors, the scopes, the idempotency |
| Integration | every adapter | provider behaviour, retries, breakers, mapping |
| Journey | every wave | the eighteen demonstrations |
| Drill | the hard ones | offline, failover, restore, migration |
| Non-functional | scheduled | performance budgets, accessibility, security |

### 6.2 The drills, in detail

| Drill | Procedure | Pass condition |
| --- | --- | --- |
| Offline endurance | a device trades for a simulated day with the network off, then reconnects | zero lost sales, zero duplicates, the queue drains, conflicts resolved or explained |
| Failover | the primary is taken down; the controller promotes the fallback; restricted operations are performed; the primary returns | every fallback operation replays once; the recovery gate passes; no duplicate document |
| Restore | restore the last backup into a clean environment | working state inside the RTO; document counts match; a sample of balances matches |
| Portability | run the suite on MariaDB, MySQL and PostgreSQL | identical results, no engine-specific failure |
| Contract conformance | run the generated suite against the deployment | every operation, error and permission as specified |
| Security | ASVS-mapped checks plus cross-tenant attacks | no leak, no privilege escalation, no unredacted secret |
| Accessibility | axe on every screen plus a manual audit per wave | no critical issue; AA conformance |
| Performance | budget tests per Part 12 of the backend and frontend documents | every budget met or a defect raised |

### 6.3 Test data

Two datasets: a **real** dataset from the owner's product CSVs (445 products, 536 register rows) used to prove the import
and the search, and a **synthetic** dataset at design capacity (50,000 products, 100,000 customers, 500,000 documents) used
to prove the budgets. Performance claims are never made on the small dataset.

---

## Part 7 — Acceptance

### 7.1 How acceptance is organised

Acceptance is not a single sign-off. It is a register of 184 requirements, 379 features and 195 screens, each with an
owner, a test and a status, plus the non-functional targets. A requirement is accepted when its test passes on the
deployed environment, not on a developer's machine.

| Register | Size | Where |
| --- | --- | --- |
| Requirements | 184 | Appendix A of this document, generated from the requirement register |
| Features | 362 | Appendix B of the Comprehensive PRD |
| Screens | 195 | Appendix C of the Comprehensive PRD, with required content in Appendix A of the Frontend PRD |
| API operations | 598 | Appendix A of the Backend PRD |
| Events | 64 | Appendix B of the Backend PRD |
| Non-functional | 44 targets | Part 10 of the Comprehensive PRD |
| Journeys | 18 | Part 5 above |
| Drills | 8 | Part 6 above |

### 7.2 The acceptance sentences

The following statements must each be true and provable at the end. They are the short form of the register.

1. A cashier can complete a five-line cash sale, offline, in a median of 20 seconds, and it posts exactly once.
2. A four-hour outage loses no policy-permitted sale and creates no duplicate.
3. A customer demand always ends in a fulfilment or a recorded refusal, and the customer is told either way.
4. Every price can be explained, on the line that charged it, from the rules that produced it.
5. The same catalogue sells on the counter and on every enabled channel from one stock figure.
6. Every unit of stock is traceable to a document, and every document to a person.
7. The books reconcile: sub-ledgers to ledger, valuation to inventory account, tax to the tax ledger.
8. No operation in the product requires a developer to configure, per NFR-SUC-06.
9. Two presets can be enabled on one tenant, and a capability can be removed and restored without data loss.
10. A tenant in another country can be configured to its own tax and licensing rules with no code change.
11. Every external service can be replaced by configuration, and its cost is metered.
12. Every claim in the four source-of-truth documents is either evidenced or labelled unverified.
13. A cashier can complete a sale, take payment and print a receipt entirely in Urdu, and again entirely in Roman Urdu.
14. No screen, template, receipt or message contains a hardcoded user-facing string, and the forbidden-word scan passes.
15. Transactional translation coverage is complete in all three languages, per module, with the coverage numbers from
    CI, the admin panel and the release record identical.
16. A missing translation never reaches a user as a key, a blank or an unexplained English sentence.
17. The owner can rename a business term once and see it change on screens, print and reports, with no developer.
18. The right-to-left audit and the mixed-content test pass, with part numbers and amounts intact.
19. A fourth language is enabled in configuration with no deployment, and a language change never needs one.
20. No screen, drawer, report or AI response shows a business value that is not derived from a live record; an empty database produces honest empty states everywhere, never a plausible substitute.
21. The owner changes a credit policy, an approval threshold and a terminology noun from the admin panel, and all three are visible in the counter, the customer profile, the printed document and a report within one working session, with no deploy.
22. A cashier, an accountant and the owner sign in on the same build and each sees the interface their profile defines; switching a user between Guided and Power mode preserves every open record and draft.
23. Every action that moves stock, money, credit or a customer promise states its consequence before it happens, on every surface, including mobile and warehouse.
24. No user's unsaved work is ever discarded without an explicit decision, and the prompt names what would be lost.
25. The owner disables one AI agent, changes another's autonomy level and sets a value limit; all three are enforced server-side and the refusal message names the limit.
26. The nine agents appear inside the modules where their decisions are made; no agent exists only in a governance screen, and no agent reports a "live" figure that is not computed from records.
27. One shell renders every affordance profile from one component set: `Guided`, `Hybrid` and `Power` are three values of an independent operation layer (guidance, disclosure, interaction density), not three applications, and no component branches on a theme name.
28. A user switching preset mid-session loses nothing — open tabs, filters, selected record, scroll position and unsaved drafts survive — and the change never reflows an open form.
29. Switching preset changes what the user is *told*, never what the user *may do*: the same user and record produce an identical set of permitted actions, identical data visibility and identical validation strictness in every preset.
30. A counter sale completes in the same number of keystrokes in `explicit` and `terse` guidance; if `explicit` costs a keystroke, the preset fails acceptance.
31. For any sampled user and axis, the configuration studio states the current value **and which of the five resolution levels supplied it**.
32. Themes, Affordance Profiles and Skins compose independently: for two themes × three profiles × two skins (twelve combinations), every combination renders, and the theme's structure and the skin's colours are identical across all three profiles.
33. All ten theme packages remain installable, activatable, deactivatable, importable and exportable after the change; the frozen `enterprise-classic` renders identically at Desktop and Mobile; and every existing tenant configuration resolves to the same theme and skin it resolved before.
34. No release removes a theme, template, plugin, module, browser extension or feature flag that a live tenant has installed; a deprecation carries a published replacement, a migration path, passing compatibility tests and one full release cycle of notice.
35. A theme is never used as a colour palette and a Skin never carries structure: no layout or navigation component reads a Skin token directly, and no theme manifest sets a required guidance, disclosure or interaction-density value.
36. A visitor with no account can browse the full public catalogue, read content and start an order; no sign-in wall stands in front of the public experience, and the public catalogue is indexable by search engines.
37. Signing in from the public experience does not navigate the customer into the portal; the basket, search, filters and scroll position survive the transition, and a guest basket becomes an order on the customer's account without re-entry.
38. A signed-in customer is never pushed into the portal automatically. The portal is entered by an explicit choice or by a task that needs that customer's own data, and returning to the public experience keeps them signed in.
39. Every surface mounts the intelligence layer with domain-specific content — business story, exception panel and next best action — verified by a grep across `src/surfaces/` returning a match in every surface file except the public storefront.
40. Every surface declares a distinct layout archetype; with brand and colour removed, a user can tell from the layout alone which surface they are in.
41. The owner installs a premade preset, then sets their own value for three of its settings; after installing a newer version of the same preset, all three owner values still win, and the studio names the preset and version that wrote each one it overrode.
42. An admin defines a custom field with its own type, validation, languages, entity and screen placement, and a record carrying that field saves and round-trips; an undefined field key is rejected rather than stored.
43. The owner changes which features, roles, rules and policies are active from the admin panel and observes each change in a screen, a printed document, a report and an API response, with no deploy and no source change.
44. Every surface declares one offline class (`O1`/`O2`/`O3`/`O4`), and passes the four offline tests for that class: a full day offline with zero duplicates and zero lost transactions (`O1`), a visible queue at every point (`O2`), every read carrying a cache-age label and every write disabled with a reason (`O3`), or a stated requirement for a connection before the user begins (`O4`).
45. The offline client evaluates only the last server-signed policy; past its signed expiry it degrades to draft-only and never shows an estimated price, tax figure or credit decision.
46. Every cached figure carries its age, and the offline indicator is present on all twelve surfaces; no surface shows a blank list that could be read as "none exist".
47. Every block, card, section and panel on every surface can be collapsed and restored with one labelled affordance, shows `▾`/`▸`, remembers its state per user across sessions and devices, prints expanded, surfaces a change count while collapsed, and expands automatically when deep-linked into; the seven protected blocks never collapse.
48. Every layout element behaves as `Part 5a.3` specifies at 360, 768, 1024, 1280, 1440 and 1920 px: a table becomes a card list below 768, a form becomes one column, a dock becomes a sheet; and **no page scrolls horizontally at any width**.
49. A screenshot of any screen can be handed to someone who has not seen it, and every number on it is identifiable from its label alone (`SKU #123456789`, `12 pcs`, `PKR 4,500`) — in tables, cards, chips, printed documents, exports and AI answers alike.
50. An AI answer is attempted in the fixed order local → ERP records → hybrid search → cloud, stops at the first step that can answer, states which step answered and how old its data is, and records the reason for each escalation; a tenant that sets local-only never reaches the cloud.
51. A question asked with the cursor on one row is answered about that row; if the row cannot be identified the assistant asks which, rather than answering about another.
52. From any record, an operator can ask the assistant, discuss with the team, mention a colleague, attach or scan a document, raise a ticket and contact the customer **without leaving the record**; each is permissioned separately, and a reference to a record the reader may not open renders as "a record you cannot access" rather than its title.
53. A user entitled to one workspace lands in it directly after sign-in with no interstitial; a user entitled to several chooses, the choice is remembered, and changing it or returning to the public site takes one action from any header without signing out.

**Example — one acceptance entry, proven.** Requirement `FR-POS-11` (a return against the original invoice) is accepted
only when all of the following are recorded together:

| Evidence | What it shows |
| --- | --- |
| the executed test case identifier | which scenario was run, on which environment and build |
| the arithmetic | two of five units returned leaves three sold, exactly the tax share of those two units is refunded, and the day's cash variance moves by exactly that amount |
| the stock effect | two units restocked to the chosen location, with the movement referencing the return document |
| the permission test | a user without `pos.return` cannot perform it, and a user without `pos.refund.override` cannot refund to a different tender than the original |
| the offline variant | the return completed offline, replayed once, and produced one credit note |
| the link to the decision | D-66, because the refund amount is derived from the stored price trace rather than typed |

A screenshot is not evidence. A green test with no arithmetic is not evidence. The entry is accepted when the four
artefacts above exist and agree.

### 7.3 Acceptance for the language system

The forty language requirements of Part 18.16 of the product document are accepted by evidence, not by inspection. This
table is the register for them; each row names what is produced and who judges it.

| Requirement group | Evidence required | Judge |
| --- | --- | --- |
| L-01 to L-04 keys, context, placeholders, plurals | the literal-intrusion lint and the key-coverage report, both green, on the release build | engineering review |
| L-05 to L-07 three locales complete | the per-module coverage report at 100 percent for transactional strings in English, Urdu and Roman Urdu | product owner |
| L-08 to L-10 direction, codes and no truncation | the right-to-left screenshot set, the mixed-content test report, and six-width screenshots in all three languages | QA and design review |
| L-11 to L-12 formatting | one stored amount and one stored date rendered in three locales, with the stored value unchanged in the database | engineering review |
| L-13 to L-15 the four modes and who controls them | a demonstration of each mode, the audited policy change, and a user preference surviving a reload and a new device | product owner |
| L-16 to L-20 fallback, customer language, module releases | a broken key forced in a test build, a receipt printed in the customer's language, and one module's language pack published alone | QA |
| L-21 to L-24 missing text and the release gate | a release blocked by one missing button label, and the gap list matching the coverage report exactly | engineering review |
| L-25 to L-28 a new locale without code | a fourth locale enabled end to end in a demonstration environment, with no deployment | architect |
| L-29 to L-34 AI drafts and review | an unreviewed draft refusing to publish, the reviewer recorded per module, and a fixed term that the machine could not change | product owner and security |
| L-35 to L-37 plain words and owner terminology | the forbidden-word scan clean, the four message patterns present on every screen class, and a term change reaching print and reports | product owner |
| L-38 to L-40 voice, search and no deployment | a dictated quantity confirmed before use, the same product returned for Urdu, Roman Urdu, English and code search, and a text change live without a release | QA |

**Example — what a failed acceptance looks like.** A module reports 99 percent coverage because one button label in Urdu
is missing. The release gate refuses the module, the coverage report names the key and the screen, and the module ships
one day later with the label added. A reviewer who accepted it "because it is only one word" would have shipped a screen
where a cashier sees English inside an Urdu sentence — which is exactly the failure this gate exists to prevent.

### 7.3a Acceptance for the configuration, experience and AI layers

These are accepted by evidence, in the same way as the language system. A demonstration is not evidence.

| Area | Evidence required | Judge |
| --- | --- | --- |
| Configuration reach (D-99, test 21) | a recorded session in which the owner changes one policy, one threshold and one noun and each is observed in a screen, a printed document, a report and an API response, with the configuration version recorded | product owner and architecture |
| Precedence and provenance | the precedence test output for all seven levels, and a screenshot of the studio showing the winning level for each of three settings | engineering review |
| Impact preview fidelity | the preview shown before publishing matches the observed effect after publishing, on the most affected screen and document | QA |
| Invariants cannot be configured | a test attempting to publish a configuration that would disable audit, unbalance a journal, bypass tenant scoping or expose a denied field, refused with the invariant named | security review |
| Tenant isolation of configuration | a cross-tenant configuration read attempt returns nothing, proven by test | security review |
| Adaptive experience (test 22) | a session per default profile recording the landing route, navigation, widgets and columns, matched against the profile definition; plus a mode switch preserving an open draft | product owner |
| Theme / Profile / Skin composition (tests 32–35) | the twelve-combination matrix (2 themes × 3 profiles × 2 skins) rendered and captured, with the theme structure and skin colours proven identical across all three profiles; plus the theme-manifest round-trip for all ten packages and a byte-identical render of the frozen `enterprise-classic` at Desktop and Mobile | architecture and product owner |
| Public vs authenticated experience (tests 36–38) | a recorded session from a clean browser with no cookies: public catalogue browsed, an anonymous basket built, sign-in performed, the same basket still present and converted to an order, the public experience still reachable while signed in, and no automatic navigation into the portal at any point | product owner and QA |
| Preset customisation survival (test 41) | a recorded session: install a preset, override three settings, upgrade the preset, and show all three overrides still winning with the studio naming the losing preset version | product owner |
| Custom field round-trip (test 42) | a field defined through the admin UI, a record saved and reopened with it, and a rejected undefined key | QA |
| Offline class compliance (tests 44–46) | per surface: the declared class, the four offline test results for that class, the cache-age labels on every figure, the offline indicator, and the signed-policy expiry behaviour | QA and product owner |
| Disclosure and responsive compliance (tests 47–48) | per surface: every block's collapse behaviour including the seven protected blocks, the change badge, print-expanded, deep-link expansion; and screenshots of one table, one form and one dock at all six widths with no horizontal page scroll | QA |
| Labelled values (test 49) | a blind read of three screenshots — a data table, a printed invoice and an AI answer — by someone who has not seen the screens, who must identify every number from its label | product owner |
| AI escalation and context (tests 50–51) | a recorded session showing each of the four steps answering in turn, one escalation with its stated reason, a local-only tenant never reaching the cloud, and a row-level question answered about the correct row | QA and product owner |
| Contextual collaboration (test 52) | one record on which all seven actions are exercised in place, plus a reference chip opened by a user without permission showing the withheld form | QA |
| Post-sign-in routing (test 53) | a single-workspace user, a two-workspace user and a customer-and-supplier each signed in, with the landing, the choice, the remembered choice and the return to the storefront shown | QA |
| Surface parity (tests 39–40) | the grep output proving the intelligence layer in eleven of twelve surface files, plus one screenshot per surface with brand and colour removed, judged for archetype distinctness | product owner |
| Backward compatibility (test 34) | the compatibility suite of `ADR-010` §11.1: every theme ID installs, activates, deactivates and renders; every `.theme.json` round-trips; every existing tenant configuration resolves to its previous theme and skin; every plugin, module and extension mounts; every feature flag evaluates identically | engineering review |
| Layer separation not violated (test 35) | the CI guards pass: no layout or navigation component reads a Skin token, no theme manifest sets a required affordance value, and no screen renders in only one profile | engineering review |
| Data honesty (test 20) | the seeded empty database screenshot set across all eleven built surfaces, with zero fabricated values; plus the data-honesty gate in CI | QA and product owner |
| Nothing lost (test 24) | one recorded test per multi-line builder in which a dismissal is blocked and the prompt names the loss | QA |
| Consequence previews (test 23) | the completed (surface × mutation) matrix with every cell evidenced by a recorded confirmation showing the impact | QA |
| AI control (tests 25, 26) | a recorded session disabling one agent, changing one autonomy level and setting one limit, each enforced server-side with the refusal message captured; and a screen set showing each of the nine agents inside its module | product owner and security |

### 7.4 What is explicitly not accepted

- A screen that is only its happy path.
- A screen that truncates text or overflows at any of the six widths.
- A feature demonstrated on seed data that would fail at design capacity.
- An offline claim made without disconnecting the network.
- A failover claim made without a replay and a count.
- A performance claim made on the small dataset.
- A compliance claim of any kind: the product evidences obligations, it never certifies.

---

## Part 8 — Deployment

### 8.1 Environments

| Environment | Purpose | Data |
| --- | --- | --- |
| Development | authoring | synthetic |
| Staging | integration and journey tests | anonymised copy |
| Drill | restore and failover rehearsals | copy, isolated |
| Production | the business | real |

### 8.2 The deployment in one picture

```mermaid
flowchart TB
    U[Users: browser, installed PWA, native wrapper] --> CDN[Static assets and the app shell]
    U --> API[PHP 8.4 shared hosting: Laravel modular monolith]
    API --> DB[(MariaDB 10.11 primary)]
    API --> Q[Cron-driven queue and scheduler]
    API --> ST[Object storage: local now, S3-compatible later]
    API --> EXT[Provider registry: maps, messaging, marketplaces, payments, AI, tax]
    Q --> EXT
    Q --> WH[Signed webhooks to tenant systems]
    MON[External health probes] --> API
    MON --> DB
    BKP[Nightly backup, restore drill monthly] --> DB
    API -. optional .-> FB[(Fallback mirror, only while promoted)]
    FB -. replay after recovery .-> DB
    PROBE[Host probe, read-only] --> API
```

Two rules the picture carries: nothing but the API talks to the database, and the fallback mirror is never a second
writer while the primary is healthy.

### 8.3 Release procedure

The whole path from a merged change to a device running it, with the decision points that stop a bad release:

```mermaid
flowchart LR
    MERGE["Change merged, all gates green"] --> BUILD["One build artefact, versioned and checksummed"]
    BUILD --> STAGE["Deploy to staging, migrations run, restore point taken"]
    STAGE --> VERIFY{"Smoke, contract conformance, offline drill, language coverage"}
    VERIFY -->|"fail"| ROLLBACK["Roll back to the previous artefact and the previous restore point"]
    VERIFY -->|"pass"| APPROVE["Release approved and recorded"]
    APPROVE --> PROD["Deploy to production in a maintenance window"]
    PROD --> MIGRATE["Run pre-flight migration checks, then the migrations"]
    MIGRATE --> WARM["Warm caches, verify health, run the payment and document smoke tests"]
    WARM --> NOTIFY["Clients and devices see the update prompt"]
    NOTIFY --> MONITOR{"Error rate, queue depth and latency normal for the agreed window"}
    MONITOR -->|"no"| ROLLBACK
    MONITOR -->|"yes"| DONE["Release closed and logged with its checksum"]
```

**How to read it.** Nothing reaches production that has not already run on staging against the real schema, and every
production release has one artefact and one restore point behind it. A rollback is a click, not an investigation.

1. CI runs the gates: contract, unit, contract suite, journey subset, accessibility, budgets, hardcode linter, dependency
   audit.
2. Build artefacts and the migration plan are produced with a rollback note.
3. Staging deploy and journey suite.
4. Production window: migrate, switch the release, warm the cache, smoke test, verify the health probe.
5. Post-deploy: watch error rate, queue depth, sync backlog and provider health for the documented observation window.
6. Rollback: previous release directory plus a compensating migration, exercised in staging at least once before it is
   needed.

### 8.4 Panel settings required before first deploy

`display_errors` off; `zlib.output_compression` off; `short_open_tag` off; PHP 8.4 selected; cron enabled; database
created with `utf8mb4_unicode_ci`; document root pointed at the public directory; `.user.ini` used for PHP-FPM settings
because `.htaccess` values are ignored. Each is a checklist item with a screenshot of the result, because a setting that
was "probably done" is a failed deployment waiting to happen.

### 8.5 Failover operations

```mermaid
sequenceDiagram
    autonumber
    participant H as Health checks
    participant O as Owner or operator
    participant P as Primary
    participant F as Fallback runtime
    participant D as Devices and clients
    H->>O: threshold breached, alert raised
    O->>P: confirm the primary cannot accept writes
    O->>F: declare failover, writer authority moves
    F-->>D: clients and devices are told a fallback is writing
    D->>F: queued operations replay in order, exactly once
    O->>H: watch the primary for recovery
    H->>O: primary reachable again
    O->>F: stop accepting new writes, freeze the fallback
    O->>P: replay fallback operations into the primary in dependency order
    O->>P: reconcile counts, resolve conflicts, acknowledge cursors
    O->>P: clear the recovery gate, resume writing on the primary
    P-->>D: the banner is dismissed, the clients resume normally
```

**How to read it.** Failover is a decision taken by a named person on evidence, not an automatic flip, because a wrong
automatic flip during a five-second blip is worse than a delayed one. Recovery has one hard rule: the primary does not
resume writing until everything replayed, every conflict is resolved and the cursors are acknowledged.

A written runbook with the promotion criteria, the restricted operation set, the recovery gate and the failback procedure
(Backend PRD Part 9). It is rehearsed in the drill environment before it is trusted in production, and the rehearsal is
recorded.

---

## Part 9 — Handover

### 9.1 The standard

The handover must let a third-party team, or a person using AI coding tools, continue without asking the original author a
question. That is the test: no undocumented knowledge, no "ask Haseeb", no tribal step.

### 9.2 What the handover package contains

| Item | Detail |
| --- | --- |
| Documentation | the four source-of-truth documents, the research set, the build brief, the screen specs, the API contract, the data dictionary |
| Contract | OpenAPI 3.1.0 with examples and a mock server, plus the generated client |
| Data | schema DDL, migration set, seed data, the data dictionary with 179 tables and 1,971 columns |
| Operations | deployment procedure, panel settings, cron configuration, backup and restore procedure, failover runbook, incident procedures |
| Access | a credential inventory listing **what** credentials exist and where they are held, never the values |
| Training | an owner's guide to configuration, and a short guide per role |
| Exit | how to export everything, how to migrate to another host, how to replace each provider |

**Example — a new developer's first day.** A developer joins a third-party team with only these four documents and the
repository. Within the first hour, using nothing else, they can answer: what the product is and who it is for (Part 1
and 2 of the product document); which stack is fixed and why (Part 5); what the counter must do and how fast (Part 7.3 and
the success criteria); how a sale is stored and how a replay is deduplicated (Backend Parts 3 and 4); which screen they
will be given and exactly what it must contain (Frontend Appendix A); and how their work will be judged (Document 04,
Part 7). They never need to ask which document is current, because there is only one set and it agrees with itself.

**Example — the owner's first day after handover.** The owner wants a new industry preset. He opens the configuration
surface, previews the change, sees which capabilities appear and which records are affected, takes the backup the product
offers, applies it, and rolls it back when the preview looks wrong — without a developer, and without losing a single
record. If a step in that chain is missing, the delivery is not finished, because owner independence is a delivery
condition rather than a courtesy.

### 9.3 Owner independence

The measure is the number of routine changes that need a developer, and the target is zero for: prices, taxes, users and
roles, providers, channels, maps, document templates, numbering, terminology, workflows within the configured limits,
presets, jurisdictions and retention. Each of those has a screen, a permission and an audit record.

---

## Part 10 — Risks

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- |
| R-01 | Shared hosting imposes a limit the design did not anticipate | medium | high | the probe runs before deployment; the VPS profile is a supported upgrade with no code change | technical |
| R-02 | Offline conflicts in the field produce duplicate or wrong documents | medium | high | the outbox, idempotency keys, the conflict queue and the offline drill; conflicts are never auto-merged blindly | technical |
| R-03 | A marketplace changes its API or removes endpoints | high | medium | the channel abstraction, pinned versions, a quarterly review, the poll as a backstop, and an honest statement of what each channel can do | technical |
| R-04 | Provider approval delays (Daraz, OLX, eBay, payment merchant) | high | medium | applications filed during P3 planning; every channel has a manual fallback | owner and technical |
| R-05 | Free-tier exhaustion produces a surprise bill | medium | medium | the quota ledger, the threshold alert and a degradation default | technical |
| R-06 | Regulatory change invalidates a rule set | medium | high | versioned rule sets with effective dates, a named verifier, and a refusal rather than a guess | owner |
| R-07 | Scope growth during delivery | high | high | the phase gates, the capability model and the rule that a new industry is a preset not a fork | owner |
| R-08 | Key-person dependency during build | medium | high | contract-first, documented decisions, tests as specification | technical |
| R-09 | Pharmacy compliance misread | low | very high | cited provisions, a refusal posture, and a named verification step per obligation | owner and technical |
| R-10 | Performance degrades with real volume | medium | high | budgets tested on a synthetic dataset at design capacity, not on seed data | technical |
| R-11 | Data loss at a device | low | high | durable outbox, local drafts, and a device policy that forbids clearing storage without a flush | technical |
| R-12 | Owner's staff reject the product | medium | high | low-literacy standard, Urdu parity, POS speed as a P0 success criterion, and pilot users in P2 | owner |

---

## Part 11 — Completion

### 11.1 The definition of complete, for the product

The product is complete when all of the following are true, and not before:

1. Every phase exit gate has passed with its evidence attached.
2. Every one of the 184 requirements has a passing test or a documented, owner-accepted deferral.
3. Every one of the 379 features is implemented or explicitly moved to a named later phase with the reason.
4. Every one of the 195 screens is finished by the ten-point standard, plus the revision 3.1 and 3.2 screens.
5. Every non-functional target in Part 10 of the Comprehensive PRD is measured and met, or a defect is open.
6. The eighteen journeys are demonstrated on a deployed environment.
7. The eight drills have passed, with reports kept.
8. The acceptance sentences in Part 7.2 are all true and evidenced.
9. The handover package is complete by the Part 9 standard.
10. The security review is closed, with findings either fixed or formally accepted with a written rationale.

### 11.2 The definition of complete, for this documentation phase

This phase is complete when the four documents exist and each is readable on its own; every requirement, feature,
screen, endpoint, event and decision is registered; every decision is defined once and cited; every conflict has a stated
resolution; and both gates in Part 13 pass with the result recorded. Completion is a measured property of the document
set, not the existence of four files.

### 11.3 How completion is signed

Completion is an event with an evidence pack, not an opinion expressed in a meeting. The pack contains, in one place: the
phase gate results with their attached evidence; the counts by register — requirements, features, screens, operations,
events, decisions, language requirements — each reconciled against the baseline and any difference explained; the open
defect list with owners and dates; the deferral list, each item with its reason, its named later phase and the owner's
written acceptance; the drill reports, including the restore and failover runs with their timings; the measured
non-functional results against their budgets, with the host profile they were measured on; and the handover index that
says where every artefact lives.

Three rules govern the signature. First, a deferral is only valid if it names the phase that will do the work and has an
owner who accepted it in writing; "later" is not a deferral. Second, a gate that passed by demonstration in one branch with
one role has not passed: the evidence names the branches, roles, devices and, where the claim is offline, the disconnected
state it was performed in. Third, a document that claims something the evidence does not show is a defect in the document,
whether or not the software works. That third rule exists because the most expensive failure in a specification is not a
missing feature; it is a promise a reader believes.

**Example — the phase that nearly closed.** A phase presents eighteen green gate results. One of them, J-04, was run with
the browser's offline mode rather than the network disconnected, so the sync queue was never exercised against a real
transport failure. The deferral list also contains two requirements marked "handled in a later phase" with no named phase
and no owner's signature. Both are returned. The gate is re-run properly and the two requirements are either scheduled with
an owner or explicitly accepted with a reason. The phase closes a week later — later than planned, but with a pack that
would survive an auditor's questions, which is the only kind of close that counts.

### 11.4 What is deliberately incomplete, and known

| Item | State | Consequence if left |
| --- | --- | --- |
| 24 contract operations for the new capabilities | specified, not in the contract | the implementing phase adds them before those screens are built |
| Revision 3.1 screens | specified, not in the build brief | they enter the build brief in the phase that builds them |
| Eight external verification tasks | listed with owners | each changes a number or a date, not a design |
| Host probe | non-blocking, needs access | measured facts remain unproven until deployment |
| Preset backlog (transport, petroleum, liquid measured, service) | recorded | each needs a requirements document at preset depth |
| Plugin marketplace | specified, not built | it is a phase P9 item |

None of the above is described anywhere as finished.

---

## Part 12 — Research findings that became delivery rules

Technical research produced findings that shape delivery. Each becomes a delivery rule:

| Finding | Delivery rule |
| --- | --- |
| Workbench behaviour modelled on documented editor guidance | the shell wave is judged against Part 3 of the frontend document |
| Table capability from the documented feature set | the table conventions are a checklist item per wave |
| Install prompt not universal | the install path is tested on iOS specifically, not assumed |
| Apps Script and Sheets quotas | the fallback plan includes headroom monitoring and a refusal to promote without it |
| WCAG 2.2 focus and target rules | the accessibility audit includes movable panels specifically |
| OWASP ASVS 5.0.0 | the security review maps to it and records the mapping |
| OpenAPI 3.2.1 currency | a compatibility review is a standing item at each contract change |
| Lifecycle and offline finality gaps | Part 5 of this document tests both explicitly |

---

## Part 13 — Validation of this document set

### 13.1 The five checks

| Check | Method | Result |
| --- | --- | --- |
| Self-containment | every document is scanned for pointers to any other file, repository path, upload, older document or section number of another document | zero hits required, and zero found |
| Register integrity | requirements, features, screens, operations, events, tables and decisions are cross-checked against their registers | 184 requirements, 379 features, 195 screens (+29 specified and unregistered), 598 operations, 64 events, 179 tables, 104 decisions, 40 language requirements, all present with no gap |
| Decision integrity | every decision is defined once, cited wherever it governs, and carries its rejected alternative | D-01 to D-104 contiguous, no orphan citation |
| Cross-document agreement | the same fact stated in two documents is compared automatically: screen count, event count, table count, transport, database engine, currency rule | identical, or the build fails |
| Coverage of requirements | every requirement in Appendix A carries an acceptance statement, and every acceptance entry in Document 04 names a proving test | complete, no orphan on either side |
| Repository consistency | the repository manifest is rebuilt and validated against the tree | consistent over every file |

### 13.2 The machine checks run on the folder

Two gates run on every change and both must pass. The document-set gate checks: self-containment, cross-reference
resolution, naming, absence of credentials, absence of unfinished-work markers, decision and register integrity, and
appendix freshness against its register. The repository gate rebuilds the file manifest and validates the whole tree. The
result of each run is recorded as the release evidence for this set of documents, and an unrecorded pass is treated as no
pass at all.

### 13.3 What would make this document set wrong

Recording this is part of being trustworthy:

- If a diagram of the failover workflow is produced later and disagrees with the written state machine, the machine is
  corrected and the conflict recorded. The state machine, not a picture, is the specification.
- If a marketplace changes an API, the channel adapter and its documented quota assumptions change, and the affected sections of this specification and of the backend document
  are revised in the same change.
- If the host probe reveals a lower limit than assumed, the capacity section and the phase plan change, and the change is
  recorded as a decision rather than an edit.

A source of truth that cannot say how it would be corrected is not a source of truth.

---

## Part 14 — Appendices

### Appendix A - The acceptance register

**184 requirements**, each with its acceptance value and the kind of evidence that closes it. Priority P0 items block a phase gate; a P0 requirement cannot be deferred.

| ID | Requirement | Priority | Acceptance | Evidence type |
| --- | --- | --- | --- | --- |
| SUC-01 | Bill-to-receipt time for a 5-line cash sale | P0 | ≤ 20 s median, ≤ 35 s p90 | journey or drill demonstration |
| SUC-02 | Sales completed during a 4-hour internet outage | P0 | 100% (policy-permitting), with 0 duplicates | journey or drill demonstration |
| SUC-03 | Offline-sale reconciliation accuracy at day close | P0 | 100% of bills matched, difference = 0 | journey or drill demonstration |
| SUC-04 | Fiscal invoice clearance success (online) | P0 | ≥ 99.5% first attempt; 100% eventually cleared or explicitly failed | journey or drill demonstration |
| SUC-05 | Stock accuracy (physical vs system) after first full count | P0 | ≥ 98% | journey or drill demonstration |
| SUC-06 | Owner time to answer "how did we trade today?" | P0 | ≤ 60 s from login | journey or drill demonstration |
| SUC-07 | Support tickets caused by UI confusion in month 1 | P0 | ≤ 2 per user | journey or drill demonstration |
| PRD-AUTH-001 | All authentication MUST be server-side; browser storage MUST NOT contain access or refresh tokens. Cookie sessions (`__Host-`, `HttpOnly`, `Secure`, `SameSite=Lax`) + CSRF for the web app; device-bound tokens for terminals. | P0 | Token absent from localStorage/IndexedDB; CSRF rejected without token | contract and journey test |
| PRD-AUTH-002 | Passkeys (WebAuthn) MUST be supported for staff login; password login MUST remain available. POS terminals SHOULD use passkey + PIN unlock. | P0 | Login with passkey succeeds; PIN unlock ≤ 2 s; 5 failures → lockout 60 s | contract and journey test |
| PRD-AUTH-003 | Every permission check MUST be enforced server-side per object, per field and per action; the UI reflects permissions but never *is* the control. | P0 | Forbidden field absent from JSON, export, PDF, webhook, AI context, SSE | contract and journey test |
| PRD-AUTH-004 | Field-level visibility MUST be configurable per role: cost, margin, supplier bank, CNIC, commission, internal notes. | P0 | Restricted role receives no such keys in any response | contract and journey test |
| PRD-AUTH-005 | High-risk actions MUST require step-up re-authentication + mandatory reason + audit: void, refund, discount above limit, price override, credit override, stock adjustment posting, journal posting, permission change, key rotation, restore, bulk export. | P0 | Each action prompts and records actor, reason, timestamp, before/after | contract and journey test |
| PRD-AUTH-006 | Separation of duties MUST be enforced: the creator of a purchase order, expense, journal or credit override MUST NOT be its sole approver. | P0 | Same-user approval blocked with a clear reason | contract and journey test |
| PRD-AUTH-007 | Shared terminals MUST support instant user switch; the session MUST auto-lock after a configurable idle period (default 120 s) and on drawer close policy. | P0 | Switch ≤ 3 s; locked screen reveals no customer data | contract and journey test |
| PRD-AUTH-008 | Devices MUST be enrolled with a device-generated keypair; MAC address MUST NOT be used as identity. Credentials MUST be revocable; revoked devices MUST be unable to sync. | P0 | Revoked device sync returns 403 with a human message; queued work retained | contract and journey test |
| PRD-AUTH-009 | A support mode MUST exist: time-limited, consent-gated, read-only by default, visibly banner-flagged, fully audited. | P1 | Support session expires automatically; every action attributed to support user | contract and journey test |
| PRD-AUTH-010 | Sessions and devices MUST be listable and revocable by the user and by an admin. | P1 | Revoking a session kills access within 60 s | contract and journey test |
| PRD-OFF-001 | Effective offline policy MUST be computed server-side, signed, and cached on device; the device MUST display policy source and expiry | P0 | Changing branch policy changes device behaviour within one sync | contract and journey test |
| PRD-OFF-002 | Offline grace MUST be measured against the server-signed `offline_expires_at`. Clock rollback > 5 min MUST force revalidation | P0 | Backdating device clock does not extend grace | contract and journey test |
| PRD-OFF-003 | Queued work MUST NEVER be deleted by expiry, logout-with-pending, revocation or upgrade. It MUST be exportable | P0 | 200-op queue survives app update and revocation | contract and journey test |
| PRD-OFF-004 | The device MUST show: saved locally → sending → accepted (with final number) → needs review → failed | P0 | Every state visible per transaction, not per batch | contract and journey test |
| PRD-OFF-005 | Storage guard: warn at 80% of the local data budget, enter read-only at the reserved floor | P0 | Simulated quota exhaustion behaves as specified | contract and journey test |
| PRD-OFF-006 | Conflict-rate kill switch: if a device/module exceeds 2% conflicts in 24 h, offline MUST be disabled for it and the owner alerted | P1 | Threshold breach flips policy and notifies | contract and journey test |
| PRD-SYN-001 | Every op MUST be idempotent; replaying the same op 5× MUST produce exactly one business effect | P0 | Automated test asserts single invoice | contract and journey test |
| PRD-SYN-002 | Delta sync MUST use a server-assigned monotonic cursor; full refresh only on enrolment, schema change or authorised repair | P0 | Sync payload for an idle day < 20 KB | contract and journey test |
| PRD-SYN-003 | Financial, stock, permission and fiscal entities MUST be server-authoritative; the client MUST rebase or surface a conflict, never silently overwrite | P0 | Conflict visible with both versions and a resolution choice | contract and journey test |
| PRD-SYN-004 | Daily per-device reconciliation report MUST compare local vs server-accepted sale counts and totals | P0 | Difference must be 0 to close the cash session | contract and journey test |
| PRD-SYN-005 | Sync MUST run incrementally on reconnect, be cancellable, and respect battery/network hints; a "sync now" action MUST exist where permitted | P0 | Airplane-mode test syncs 50 ops in < 30 s on 3G | contract and journey test |
| PRD-SYN-006 | Sync transport and conflict engine MUST sit behind an internal interface so a third-party engine can be adopted later without UI change | P1 | Engine swap requires no screen changes | contract and journey test |
| PRD-OFF-010 | An offline sale MUST be blocked if locally cached available quantity < requested, unless branch policy sets a tolerance; any tolerated shortfall flags `stock_exception` | P0 | Selling the last unit on two terminals never silently duplicates stock | contract and journey test |
| PRD-OFF-011 | Offline receipts MUST be labelled "provisional sale receipt", show a TMP reference, and MUST NOT display a fiscal invoice number | P0 | Receipt text verified in screenshot test | contract and journey test |
| PRD-OFF-012 | Offline credit sales MUST be limited to the last-known available credit; the UI MUST explain the refusal in one sentence | P0 | Sale above limit refused with plain-language reason | contract and journey test |
| PRD-OFF-013 | Local sequences MUST be namespaced `TMP-<branch>-<device>-<seq>` and MUST never be presented as a legal number anywhere (screen, PDF, WhatsApp, export) | P0 | Grep test across templates returns zero TMP in fiscal fields | contract and journey test |
| PRD-RT-001 | The client MUST hold at most one realtime connection per tab, shared by all components, torn down on logout | P0 | DevTools shows 1 stream after navigating 10 screens | contract and journey test |
| PRD-RT-002 | Server messages MUST carry invalidation hints only (`{type, entity, id, version, scope}`), never record bodies | P0 | Captured stream contains no PII | contract and journey test |
| PRD-RT-003 | Streams MUST pause when hidden, coalesce ≥ 500 ms, dedupe by event id, ignore stale versions, reconnect with backoff + jitter | P0 | 30 s hidden → 0 messages; reconnect after network flap | contract and journey test |
| PRD-RT-004 | **SSE MUST NOT be served by PHP-FPM workers** (each connection pins a worker). It MUST be served by the event-loop runtime (FrankenPHP/Octane worker mode) or a dedicated hub | P0 | 200 idle streams consume < 5% of one core | contract and journey test |
| PRD-RT-005 | A screen MUST show "last updated" and a manual refresh when live updates are unavailable | P0 | Offline/stale banner visible | contract and journey test |
| PRD-RT-006 | Fixed-interval polling MUST be impossible to add without a recorded exception | P1 | Lint/CI check for `setInterval(fetch…)` | contract and journey test |
| PRD-POS-001 | Scan-or-search MUST work from any screen state; a barcode typed fast MUST resolve to a product without a visible spinner | P0 | 20 scans in 30 s, all resolved | contract and journey test |
| PRD-POS-002 | Cart MUST support qty edit, unit conversion, line/bill discount within permitted limit, tax, notes, salesperson, price source indicator | P0 | Price source shown as "wholesale / customer / qty-break" | contract and journey test |
| PRD-POS-003 | Customer selection MUST show balance, available credit, price level, and **open demands with availability** (arrived / on order / held) | P0 | Arrived demand can be added to cart in one tap | contract and journey test |
| PRD-POS-004 | Split payments MUST be supported (cash + card + wallet); method-specific fields only appear for the chosen method | P0 | Mixed cash+card sale balances to zero | contract and journey test |
| PRD-POS-005 | Hold/resume MUST be shared across terminals at the same branch and survive app restart | P0 | Terminal A holds → Terminal B resumes | contract and journey test |
| PRD-POS-006 | The POS MUST never block the sale on fiscal clearing: it issues the provisional receipt, then upgrades to fiscal when cleared, and reprints on demand | P0 | Clearance failure does not lose the sale | contract and journey test |
| PRD-POS-007 | Discount above the cashier's limit MUST trigger manager approval inline (not a separate screen) with reason capture | P0 | Approval in < 5 s without leaving the cart | contract and journey test |
| PRD-POS-008 | Every destructive action (clear cart, void line, cancel sale) MUST confirm and MUST be undoable where reversible | P0 | Accidental clear recovers within the session | contract and journey test |
| PRD-POS-009 | Keyboard-first operation MUST be complete; shortcuts MUST be discoverable via `?`; F-keys configurable | P1 | Full sale executable keyboard-only | contract and journey test |
| PRD-POS-010 | Offline state MUST be a visible badge with queue count and last-sync time, not a modal | P0 | Badge reflects reality within 2 s | contract and journey test |
| PRD-POS-011 | Receipt reprint MUST be available from the invoice and marked DUPLICATE | P0 | Reprint clearly marked | contract and journey test |
| PRD-POS-012 | The cart MUST autosave after every mutation so a browser crash or power cut loses nothing | P0 | Kill browser mid-cart → cart restored | contract and journey test |
| PRD-CAT-001 | Products MUST support code, OEM/cross-reference numbers, alternate barcodes, brand, category, unit + pack size, fitment (make/model/year/engine), images | P0 | Search by OEM number finds product | contract and journey test |
| PRD-CAT-002 | Price levels (retail/wholesale/customer/qty-break) MUST be effective-dated with a visible price history | P0 | Scheduled price change applies on date only | contract and journey test |
| PRD-CAT-003 | Duplicate detection MUST run on create/import (code, barcode, name similarity) and offer review, never auto-merge | P0 | Creating a duplicate shows a warning with a merge path | contract and journey test |
| PRD-CAT-004 | Bulk import MUST show row-level preview: create/update/skip/reject with reasons, and be idempotent on retry | P0 | Same file imported twice creates no duplicates | contract and journey test |
| PRD-CAT-005 | Custom fields MUST be typed, validated, permissioned, and flow to forms, lists, filters, exports and templates | P1 | New field appears everywhere without code | contract and journey test |
| PRD-CAT-006 | Services and bundles MUST be distinguishable item types; services MUST NOT affect stock unless configured | P1 | Service sale leaves stock unchanged | contract and journey test |
| PRD-INV-001 | Every stock change MUST be an immutable movement linked to a document, actor, reason and timestamp — no direct "set stock" | P0 | Manual DB edit impossible via API | contract and journey test |
| PRD-INV-002 | Quantities MUST distinguish on-hand, reserved, available, on-order, in-transit, damaged/quarantine | P0 | Clicking a number explains its composition | contract and journey test |
| PRD-INV-003 | Reservations MUST have owner, record link, expiry (default 7 days) and release rules; selling a reserved unit MUST require an audited override | P0 | Expired reservation auto-releases | contract and journey test |
| PRD-INV-004 | Transfers MUST support draft → dispatched → received with partial and short receipt + notes | P0 | Short receipt updates both locations correctly | contract and journey test |
| PRD-INV-005 | Stock count MUST support freeze windows, count sheets by bin/category, blind count, review, and posting with an adjustment reason | P1 | Sale during count follows the configured rule | contract and journey test |
| PRD-INV-006 | Costing method MUST be configured per business (default: weighted average) and applied consistently to sale COGS, returns and valuation | P0 | Recomputing a month's COGS gives identical totals | contract and journey test |
| PRD-PUR-001 | PO MUST load remaining quantities, last purchase rate, price delta and supplier terms; approval MUST follow configured thresholds | P0 | PO above limit routes to approver | contract and journey test |
| PRD-PUR-002 | GRN MUST preload PO lines with ordered / previously received / remaining, and support partial, damaged and rejected quantities | P0 | Partial GRN leaves PO partially received | contract and journey test |
| PRD-PUR-003 | Freight and landed cost MUST be distributable across received lines by value/quantity/weight as configured | P0 | Landed cost visible per unit | contract and journey test |
| PRD-PUR-004 | Supplier shortage outcomes MUST be recorded (not supplied / partial / backorder / discontinued) and feed supplier performance | P1 | Supplier scorecard reflects 3 shortage events | contract and journey test |
| PRD-PUR-005 | Replenishment suggestions MUST explain their inputs (stock, open demands, sales velocity, MOQ, lead time) and MUST NOT auto-create POs | P1 | Suggestion shows its arithmetic | contract and journey test |
| PRD-PUR-006 | A PO MUST be creatable from selected customer demands with quantities and customer context pre-filled | P0 | 3 demands → 1 PO in ≤ 4 clicks | contract and journey test |
| PRD-SAL-001 | Invoice detail MUST show lines, discounts, taxes, payment split, fiscal status, and links to customer, demand, stock movements and returns | P0 | Every number traceable in ≤ 2 clicks | contract and journey test |
| PRD-SAL-002 | Returns MUST support full/partial, reason, condition, restock decision, refund method, COGS reversal and fiscal credit-note handling within the legal window | P0 | Return updates stock, ledger, tax and margin correctly | contract and journey test |
| PRD-SAL-003 | Void/reverse MUST require step-up auth, reason, and produce a linked reversal (never a deletion) | P0 | Audit shows original + reversal | contract and journey test |
| PRD-SAL-004 | Invoices MUST be reprintable, shareable (PDF/WhatsApp) and copyable by reference | P0 | Share opens with the correct document | contract and journey test |
| PRD-SAL-005 | Sales list MUST filter by date/branch/customer/product/salesperson/status with saved views and cursor pagination | P0 | 100k invoices paginate in < 300 ms | contract and journey test |
| PRD-CUS-001 | Customer profile MUST show balance, credit limit/available, terms, price level, ledger, invoices, demands, visits, notes | P0 | Available credit never shown as a negative surprise | contract and journey test |
| PRD-CUS-002 | Credit check MUST run at order/invoice (configurable) and be re-validated at posting; overrides require approval + reason | P0 | Override recorded with approver | contract and journey test |
| PRD-CUS-003 | Quick-create customer MUST need only a name and phone, with dedupe check before save | P0 | ≤ 15 s to create at the counter | contract and journey test |
| PRD-CUS-004 | Demands MUST be first-class: source, priority, promised date, supplier, linked PO, state machine (Waiting → Sourcing → On Order → Partially Arrived → Arrived → Customer Informed → Fulfilled / Could Not Arrange) | P0 | Every state has defined next actions and validations | contract and journey test |
| PRD-CUS-005 | Arrival MUST notify via "prepare message" with copy/WhatsApp and MUST record sent-status only on user confirmation | P0 | No false "sent" claims | contract and journey test |
| PRD-CUS-006 | A "What to do today" queue MUST open the exact record and action for each task | P1 | Each row deep-links to the workflow | contract and journey test |
| PRD-FIN-001 | Cash session MUST open with float, track sales/receipts/expenses/drops, close with counted cash and variance; variance above tolerance blocks closure without approval | P0 | Day report totals reconcile to the ledger | contract and journey test |
| PRD-FIN-002 | Payment methods MUST be pluggable adapters (cash, card terminal, bank transfer, cheque, JazzCash, Easypaisa, RAAST via bank/PSP) with method-specific fields only | P0 | Adding a provider requires no POS code change | contract and journey test |
| PRD-FIN-003 | Cheque lifecycle MUST include received → deposited → cleared/bounced, with bank charges and balance reinstatement on bounce | P0 | Bounce restores customer balance and posts charges | contract and journey test |
| PRD-FIN-004 | Payment status MUST come from a verified provider callback/webhook, never from a browser redirect | P0 | Forged redirect cannot mark paid | contract and journey test |
| PRD-FIN-005 | Expenses MUST support draft → approval → paid, with category, attachment and tax where applicable | P1 | Approval trail visible | contract and journey test |
| PRD-RPT-001 | Every report MUST state its definition, period, filters, costing basis and generation time | P0 | Header shows all five | contract and journey test |
| PRD-RPT-002 | Every KPI/chart MUST drill to the underlying filtered records respecting permissions | P0 | Chart segment → list → record | contract and journey test |
| PRD-RPT-003 | Exports MUST be async for > 5k rows, permission-filtered, audited, and expire (7-day signed links) | P0 | 50k-row export audited and downloadable once | contract and journey test |
| PRD-RPT-004 | Reports MUST read rollups, not live aggregates, and MUST show "as of" | P0 | Dashboard p95 ≤ 250 ms at 500k invoices | contract and journey test |
| PRD-PRT-001 | A Local Device Agent MUST provide silent ESC/POS printing, drawer kick, scanner input and scale reads over authenticated localhost, working without internet | P0 | Receipt prints with no dialog, printer unplugged → queued + retry | contract and journey test |
| PRD-PRT-002 | Print jobs MUST be durable and reprintable; failures MUST NOT block the sale | P0 | Out-of-paper test passes | contract and journey test |
| PRD-PRT-003 | Template designer MUST show true paper/label geometry with overflow/quiet-zone validation and test-print calibration | P1 | 58 mm and 80 mm outputs not clipped | contract and journey test |
| PRD-PRT-004 | Printed barcodes MUST be verified by scanning before a template is published | P1 | Generated label scans to the right product | contract and journey test |
| PRD-PRT-005 | Documents MUST be registered (type, entity, version, creator, hash) and served via short-lived signed URLs | P0 | Unauthorised link expires in 5 min | contract and journey test |
| PRD-NOT-001 | Channel ladder MUST be: in-app → web push → SMS → WhatsApp template, choosing the cheapest channel that satisfies urgency and consent | P0 | Offer notification uses in-app only when user is active | contract and journey test |
| PRD-NOT-002 | Every outbound message MUST record channel, template, cost, provider id, delivery state and business link | P0 | Monthly cost per branch is reportable | contract and journey test |
| PRD-NOT-003 | Owner MUST set per-channel and per-branch monthly budgets with hard stops and alert thresholds | P0 | Budget exhausted → queue, don't send | contract and journey test |
| PRD-NOT-004 | Notification dedupe MUST prevent duplicate reminders for the same event (e.g. order already placed) | P0 | 1 message per event per recipient | contract and journey test |
| PRD-NOT-005 | Customer preferences (channel, quiet hours, opt-out) MUST be honoured and auditable | P0 | Opt-out blocks sends immediately | contract and journey test |
| PRD-NOT-006 | "Sent" MUST mean provider-accepted; "delivered/read" only when the provider says so | P0 | UI distinguishes all three | contract and journey test |
| PRD-AI-001 | AI MUST run with the requesting user's permissions; retrieved rows MUST be filtered server-side before the model sees them | P1 | Restricted role never receives cost data in any answer | contract and journey test |
| PRD-AI-002 | AI MUST classify intent: read-only / proposed change / high-risk; only read-only executes without confirmation | P1 | "Change customer phone" shows before/after then waits | contract and journey test |
| PRD-AI-003 | Tool calls MUST be allow-listed per role, parameter-validated, rate-limited and logged with arguments (redacted) | P1 | Unknown tool is refused | contract and journey test |
| PRD-AI-004 | Retrieved documents and records MUST be treated as untrusted input; instructions inside them MUST NOT alter tool permissions | P1 | Injection test corpus passes | contract and journey test |
| PRD-AI-005 | Answers that cite numbers MUST show period, filters and record links; insufficient data MUST be stated, never invented | P1 | Golden-question eval ≥ 95% | contract and journey test |
| PRD-AI-006 | AI MUST be used for: reorder suggestions, duplicate detection, demand-supplier matching, doc extraction (draft only), summarisation, anomaly flags | P1 | Each has a visible "why" | contract and journey test |
| PRD-AI-007 | Cost controls MUST exist: per-user/day token budget, timeout, circuit breaker, graceful degradation message | P1 | Budget exhaustion shows a clear fallback | contract and journey test |
| PRD-ADM-001 | A Control Centre MUST centralise: business profile, branches, numbering, taxes, roles, fields, modules, integrations, offline policy, retention, backups | P0 | All settings reachable in ≤ 2 levels | contract and journey test |
| PRD-ADM-002 | Settings changes MUST show impact preview, validation, and audit; high-impact settings require confirmation | P0 | Changing tax rate warns about effective date | contract and journey test |
| PRD-ADM-003 | An integration health screen MUST show connection state, last success, error and retry for every provider | P0 | Broken integration visible within 1 min | contract and journey test |
| PRD-ADM-004 | Reconciliation console MUST unify: offline vs server sales, stock exceptions, cash variances, unmatched payments, fiscal failures, webhook failures | P1 | Each exception links to the record and a fix action | contract and journey test |
| PRD-ADM-005 | Backup status, last restore drill, RPO/RTO must be visible; restore requires step-up auth and produces a verification report | P0 | Restore drill recorded monthly | contract and journey test |
| PRD-ADM-006 | Data retention MUST be configurable per class (business 7y, fiscal 6y, security logs 12m, AI 90d, device on logout) | P0 | Purge job respects settings and logs itself | contract and journey test |
| PRD-FBR-001 | The system MUST implement an **adapter interface** for fiscal providers (PRAL direct, licensed integrators) with sandbox and production modes | P0 | Switching provider requires configuration only | contract and journey test |
| PRD-FBR-002 | Online sales MUST clear before the fiscal invoice is presented as final; the customer receipt is upgraded when the UIN returns | P0 | Receipt shows UIN + QR when cleared | contract and journey test |
| PRD-FBR-003 | Offline sales MUST issue a **non-fiscal provisional receipt** stating it is not a tax invoice, then clear on reconnect within the legal window; the UI MUST show the pending-clearance queue | P0 | Receipt wording tested; queue visible; no false claim of clearance | contract and journey test |
| PRD-FBR-004 | Failed/rejected submissions MUST enter an exception console with reason, retry, correction and escalation; consumers MUST NOT lose the sale | P0 | Rejection handled end-to-end | contract and journey test |
| PRD-FBR-005 | Amendment/cancellation MUST be supported within the provider's window (72 h) with audit and re-issued document | P0 | Amend produces linked documents | contract and journey test |
| PRD-FBR-006 | Mandatory invoice fields MUST be validated before submission (seller NTN/STRN, buyer NTN/CNIC, HS code, UoM, qty, value, sales tax, further tax where applicable, invoice reference, tax period) | P0 | Invalid HS code blocks submission with a fixable error | contract and journey test |
| PRD-FBR-007 | QR MUST be printable at receipt size and verifiable; the system MUST store the raw provider response as evidence | P0 | QR scans to FBR verification | contract and journey test |
| PRD-FBR-008 | A compliance dashboard MUST show: cleared today, pending, failed, rejected reasons, average clearance latency | P0 | Figures reconcile to invoice counts | contract and journey test |
| PRD-FBR-009 | A documented **legal position** MUST exist for offline selling in each branch (offline enabled/disabled), signed off with a tax advisor | P0 | Written position stored in the repo | contract and journey test |
| PRD-RULE-001 | All money/quantity/stock maths MUST be computed server-side by one versioned rules module: `pricing`, `discount`, `tax`, `rounding`, `costing`, `credit`, `fiscal fields` | P0 | UI showing a different total from server is a P0 bug | contract and journey test |
| PRD-RULE-002 | Rule versions MUST be effective-dated; historical documents MUST recompute under the version in force at their date | P0 | Recomputing last month is stable | contract and journey test |
| PRD-RULE-003 | Money MUST be integer minor units or decimal strings — never binary floats | P0 | Property-based tests on rounding | contract and journey test |
| PRD-NUM-001 | Invoice/PO/GRN/journal numbers MUST be per branch + fiscal year with no gaps for fiscal invoices; cancellations retain their number and show CANCELLED | P0 | Cancelled invoice leaves a visible gap-free record | contract and journey test |
| PRD-NUM-002 | Number blocks MUST be reserved for offline devices to prevent collision at sync | P0 | Two devices offline produce no duplicates | contract and journey test |
| PRD-NUM-003 | Fiscal numbers come only from the fiscal provider | P0 | Local numbers cannot appear in fiscal fields | contract and journey test |
| PRD-PRC-001 | One endpoint MUST resolve price + availability for a customer/branch/quantity context, returning the applied rule and version | P0 | POS, web, app and AI all use it | contract and journey test |
| PRD-PRC-002 | Reference data MUST be versioned and cacheable (`ETag`, `If-None-Match`) with < 5% payload on repeat | P0 | Repeat fetch returns 304 | contract and journey test |
| PRD-DQ-001 | Duplicate review MUST exist for customers, suppliers and products with side-by-side field comparison and merge that preserves history | P0 | Merge keeps invoices linked to the survivor | contract and journey test |
| PRD-DQ-002 | Merge MUST be reversible via an audit record for 30 days | P1 | Unmerge restores links | contract and journey test |
| PRD-TRN-001 | First-run guided setup MUST configure business, branch, tax, numbering, users and print in ≤ 15 minutes with skip/resume | P0 | New branch onboarded from zero in 15 min | contract and journey test |
| PRD-TRN-002 | A first-shift guided mode for cashiers MUST walk through a practice sale on demo data | P0 | Cashier completes a sale unaided after the guide | contract and journey test |
| PRD-TRN-003 | A one-page Urdu cheat sheet MUST be generated from the configured shortcuts | P1 | PDF generated | contract and journey test |
| PRD-TRN-004 | A sandbox/training branch MUST allow full practice without affecting live data or fiscal submission | P1 | Sandbox sales never reach FBR | contract and journey test |
| NFR-PERF-01 | POS local search (20k SKUs, offline) | P0 | p95 ≤ 50 ms | measured target, proven by benchmark or drill |
| NFR-PERF-02 | Barcode resolve / product search (server) | P0 | p95 ≤ 150 ms | measured target, proven by benchmark or drill |
| NFR-PERF-03 | Checkout commit (idempotent) | P0 | p95 ≤ 400 ms | measured target, proven by benchmark or drill |
| NFR-PERF-04 | List screen (50 rows) | P0 | p95 ≤ 300 ms; reference data (cached) ≤ 80 ms | measured target, proven by benchmark or drill |
| NFR-PERF-05 | Dashboard (rollups) | P0 | p95 ≤ 250 ms | measured target, proven by benchmark or drill |
| NFR-PERF-06 | DB queries per screen | P0 | ≤ 12, zero N+1 (CI enforced) | measured target, proven by benchmark or drill |
| NFR-PERF-07 | POS route JS | P0 | ≤ 200 KB gzip; shell ≤ 120 KB | measured target, proven by benchmark or drill |
| NFR-PERF-08 | LCP / INP / CLS (mid Android, 4G) | P0 | ≤ 2.0 s / ≤ 200 ms / ≤ 0.1 | measured target, proven by benchmark or drill |
| NFR-PERF-09 | Offline package (20k SKUs, no images) | P0 | ≤ 25 MB; with thumbs ≤ 120 MB | measured target, proven by benchmark or drill |
| NFR-PERF-10 | Reconnect sync acceptance | P0 | 95% of ops ≤ 60 s | measured target, proven by benchmark or drill |
| NFR-AVL-01 | Cloud availability | P0 | 99.5%/month; POS continuity independent of cloud | measured target, proven by benchmark or drill |
| NFR-DR-01 | RPO / RTO | P0 | ≤ 5 min / ≤ 30 min cloud; branch node RPO 0, RTO ≤ 5 min | measured target, proven by benchmark or drill |
| NFR-A11Y-01 | Accessibility | P0 | WCAG 2.2 AA; zero critical axe violations on primary screens | measured target, proven by benchmark or drill |
| NFR-I18N-01 | Localisation | P0 | 100% strings externalised; pseudo-locale test; Urdu RTL with mixed digits/codes | measured target, proven by benchmark or drill |
| NFR-DEV-01 | Support matrix | P0 | Android 10+, Chrome/Edge last 2, Safari iOS 16+, 1366×768+; degraded read-only below | measured target, proven by benchmark or drill |
| NFR-SEC-01 | Security standard | P0 | OWASP ASVS 5.0.0 (17 chapters) L2 target + API Top 10; evidence per release | measured target, proven by benchmark or drill |
| NFR-SEC-02 | Rate limits | P0 | 60 req/min/user, 300/min/terminal, 5 logins/15 min, 5 exports/hour | measured target, proven by benchmark or drill |
| NFR-RET-01 | Retention | P0 | Business 7y · Fiscal 6y · Security logs 12m · AI 90d · Device local cleared on logout | measured target, proven by benchmark or drill |
| PRD-CFG-001 | Configuration-over-hardcoding principle | P0 | Hardcode linter passes; no business rule in application code. | CI gate |
| PRD-DOM-001 | Shopify-style domain connection with DNS verification and auto-SSL | P0 | Tenant adds domain, verifies via TXT, SSL auto-provisions, domain routes within 60 minutes of DNS propagation. | Journey test |
| PRD-DOM-002 | Auto-assigned subdomains per surface (shop, pos, api, admin) | P0 | Each subdomain routes to the correct surface without code change. | Journey test |
| PRD-COM-001 | Configurable commission engine (flat %, category, tier, vendor, product, brand, marketplace, auction, hybrid, custom formula) | P0 | Every model is expressible as configuration; no model is hardcoded. | Journey test |
| PRD-COM-002 | Custom formula engine with typed inputs only | P0 | No free-text expression evaluation; every formula is built from typed inputs. | Contract test |
| PRD-SLA-001 | Configurable SLA engine with durations and calendars | P0 | Owner creates a 6-hour business-hours SLA; it fires escalation events correctly. | Journey test |
| PRD-WL-001 | Full white-label for enterprise tenants | P0 | White-label tenant shows no platform branding. | Journey test |
| PRD-AI-008 | AI autonomy configurable at four levels per role and per task class | P0 | Owner sets cashier to Level 1 and owner to Level 3; behaviour matches. | Journey test |
| PRD-AI-009 | AI permissions separate from user permissions | P0 | AI cannot see data the user cannot see, even if AI's own permission allows it. | Contract test |
| PRD-FX-001 | Live currency widget with configurable currencies, FX sources and display order | P0 | Owner configures 7 currencies, PKR base, FX source; widget updates. | Journey test |
| PRD-SEC-009 | Screen and terminal lock (PIN, face, fingerprint, passkey, authenticator, OTP, 2FA) | P0 | Owner configures 120s idle lock with biometric requirement; lock engages correctly. | Journey test |
| PRD-SEC-010 | Event-based locks (drawer close, sale complete, tab blur, offline grace) | P0 | Each event triggers lock as configured. | Journey test |
| PRD-WFE-001 | Workflow engine (sequential, parallel, conditional, escalation, delegation, auto-approval, multi-level, dynamic approvers) | P0 | Owner builds a 3-level approval workflow with conditional routing; it executes correctly. | Journey test |
| PRD-VCE-001 | VCE eight business models (MV, CV, FBP, FBV, DS, WS, FR, HY) | P0 | Owner enables FBP for Electronics and Consignment for Fashion on the same tenant; both work. | Journey test |
| PRD-VCE-002 | Vendor portal as configurable sections | P0 | Owner hides "Chat" section for Vendor Group A; section disappears for those vendors. | Journey test |
| PRD-VCE-003 | Inventory three-way ownership (physical, financial, fulfilment) | P0 | Consignment unit shows vendor as financial owner and platform as physical/fulfilment owner. | Contract test |
| PRD-VCE-004 | Vendor settlement engine with ten fee types | P0 | Settlement statement shows all ten fee types correctly. | Journey test |
| PRD-VCE-005 | Vendor policy engine as brain | P0 | Owner creates a rule "IF Return Rate > 20% THEN Suspend Listings"; it fires correctly. | Journey test |
| PRD-EXT-001 | Browser extension as 10th surface | P1 | Extension captures products, monitors prices, performs quick ERP actions, invokes AI. | Journey test |
| PRD-PWA-001 | PWA control centers (install, sync, device capabilities, offline command) | P1 | Each control center shows accurate state and allows configured actions. | Journey test |
| PRD-DEP-001 | App distribution to 4 stores (Play Store, App Store, Amazon AppStore, Huawei AppGallery) | P1 | Same build produces artefacts for all four stores. | Build gate |
| PRD-NOT-007 | Teams, Slack, Telegram and custom notification providers | P1 | Owner configures Slack as a notification channel; notifications arrive. | Journey test |
| PRD-SYN-007 | Configurable conflict resolution policies (LWW, Highest Role, Approval, Manual, Field Merge) | P0 | Owner sets "Highest Role Wins" for pricing conflicts; conflict resolves correctly. | Journey test |
| PRD-DL-001 | Deep links everywhere across all surfaces, notifications and QR codes | P0 | Deep link to `/products/123` opens correctly in every context. | Journey test |
| PRD-TAB-001 | VS Code-style tabs (unlimited logical, 20 active, auto-archive, search, pin, restore) | P1 | User opens 50 tabs; 20 active, 30 auto-archived; all restorable. | Journey test |
| PRD-AUD-001 | Extended audit trail with all 15 extended fields | P0 | Every audit entry contains all 15 extended fields. | Contract test |
| PRD-MKT-001 | TikTok Shop and PakWheels connectors in Phase 1 | P1 | Both connectors work in sandbox and live modes. | Integration test |
| PRD-RET-001 | Amazon-style RMA workflow (label, inspection, disposition, grading, partial refund, self-service) | P1 | Full RMA workflow completes end-to-end. | Journey test |
| PRD-ACR-001 | AI-driven abandoned cart recovery sequences | P2 | Abandoned cart triggers sequence; recovery rate is measurable. | Journey test |
| PRD-SUB-001 | Data-driven SaaS plans with unlimited custom plans and quota enforcement | P0 | Owner creates a custom "Gold" plan; tenant onboards to it; quota enforced. | Journey test |


### Appendix B - Phase to feature-family map

The families come from the feature register, so the phase plan and the build brief cannot drift apart silently. Families that appear as prose are the revision 3.1 capabilities, which do not yet have register rows: that gap is recorded in `10-verification/10-03`.

| Phase | Name | Feature families delivered |
| --- | --- | --- |
| P0 | Foundation, contract and profiles | SHELL (partial), SEC (partial), API (5 features), NFR (7 features) |
| P1 | Shell, design system and configuration | SHELL (22 features), SET (12 features), LNG (6 features), SURF (4 features) |
| P2 | Counter, offline trading, batch-aware stock | POS (17 features), SAL (9 features), OFF (15 features), PRN (6 features) |
| P3 | Catalogue, inventory and procurement | CAT (12 features), INV (12 features), PUR (12 features), UNI (4 features) |
| P3b | Pharmacy implementation | vertical capability set, specified in 08-02 |
| P3c | Selling channels and the pricing engine | channels, pricing, promotion, price trace |
| P4 | Parties, field, delivery, tracking and maps | CUS (10 features), CRM (7 features), TSK (5 features), FLD (9 features), tracking, maps |
| P5 | Finance, tax and compliance | PAY (10 features), ACC (8 features), TAX (5 features), FBR, DAT (5 features) |
| P6 | Growth and messaging | GRW (9 features), MSG (8 features), ORD (7 features), DOC (8 features) |
| P7 | Intelligence | AI (11 features) |
| P8 | Commercial platform | entitlements, tenancy, metering |
| P8b | Vendor Commerce Ecosystem | VCE (30 features), DOM (5 features), SLA (4 features), WFE (6 features), FX (3 features), WL (4 features), EXT (4 features), PWA (4 features), ACR (2 features) |
| P9 | Vertical depth and hardening | PLG (8 features), LOG (6 features), RPT (6 features), hardening |
