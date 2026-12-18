# Haseeb Autos ERP — Frontend Technical PRD

> Version 3.2.1-SOT (Source of Truth)
>
> `v3.2.1` adds `Part 3 §3.8` — the adaptive shell: experience profiles, one shell with Guided and Power modes, the client's prohibition on evaluating business rules, terminology binding and the AI insight slot — and `Part 7 §7.6` — the 29 configuration, experience, AI-control and routing screens. All `v3.2` content is preserved.

---

## Document control

| Field | Value |
| --- | --- |
| Document | Frontend Technical PRD |
| Version | 3.2.1-SOT, final source of truth |
| Status | complete and closed: no open decisions, no unresolved recommendations, nothing marked provisional |
| Date of this revision | 27 November 2026 (v3.2.1 amendments) |
| Prepared for | Haseeb Autos ERP, and for the owner who commissions it |
| Audience | a frontend engineer, a UI or UX designer, a design-system owner and an accessibility reviewer |
| Scope of this document | the client: the ratified stack, the apps, packages and themes layout, the twelve-picture client atlas, the shell, the design system, tables, forms, every screen, offline behaviour, devices, accessibility, permissions, integration, budgets, testing, language and the screen registers |
| Stack authority | the **frontend stack**, in full. The backend stack is specified in Document 02 §0.7 and the complete platform in Document 01; a designer or a frontend developer does not need to read either to build a screen |
| Registers carried | 195 screens with routes, roles and required content, plus 29 configuration, experience, AI-control and routing screens (§7.6) and six language administration screens, 44 message patterns, 40 language requirements |
| Companion documents | the other three files named in the table below; each is self-contained, and where they touch they agree |
| Change rule | a change is made here first, then reflected in the other three, and the gates in the delivery document fail if they diverge |

## The four documents in this set

| Filename | Document | Answers | Stack it specifies | Read it if you are |
| --- | --- | --- | --- | --- |
| `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` | Comprehensive PRD | what the product is, for whom, with which features, workflows, rules and decisions | the complete platform, every layer | the owner, a product person, a designer, a new developer |
| `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` | Backend Technical PRD | how the server is built: architecture, data, contract, logic, security, sync, failover, operations | the backend stack, in full | a backend or API engineer, an architect |
| `Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` | Frontend Technical PRD | how the client is built: stack, layout, shell, screens, states, devices, language, budgets | the frontend stack, in full | a frontend engineer or a UI designer |
| `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | Implementation, Integration and Acceptance | how it is delivered, integrated, tested, accepted and handed over | no stack decisions; it consumes them as delivery constraints | a project lead, a tester, the owner signing off a phase |

## The frontend stack, in one table

This document is the authority for the **frontend stack**: the browser runtime, the build, routing, data fetching, tables,
forms, styling and tokens, the device store and the offline layer. It is written for a frontend developer and — because
screens are designed before they are built — for a UI/UX designer or a design agency working with no access to the server.

Three views exist, and each has exactly one job:

- the **complete platform**, every layer together, is Document 01, "The complete platform stack";
- the **backend stack** — what the client calls, and nothing it builds — is Document 02, §0.7;
- this one. §0.7 gives the version, the purpose and the rejected alternative for every row below, and each Part named in the
  last column is where the row becomes a requirement.

| Group | Component | Version | What the client does with it | Specified in |
| --- | --- | --- | --- | --- |
| **Runtime** | TypeScript, strict mode | 5.9 | the whole client, typed end to end from the contract | 0.7 |
| Runtime | React | 19 | components, concurrent rendering and suspense | 0.7 |
| Runtime | Vite, one build per surface | 8 | development server and ten static production builds | 0.7, Part 1 |
| Runtime | pnpm workspaces | 10 | one lock file across the apps and the shared packages | 0.7 |
| **Structure** | Single-page application, one route tree per surface | - | ten entry points, one dependency graph | 0.7, Part 2 |
| Structure | TanStack Router | 1.x | typed routes, search parameters and entity context in the URL | 0.7 |
| Structure | TanStack Query | 5 | one cache for all server data: fetching, invalidation, optimistic writes | 0.7 |
| Structure | TanStack Table | v9 | sorting, filtering, grouping, pinning and virtualisation on every list screen | 0.7, Part 5 |
| **Interface** | In-house component library over accessible primitives | - | buttons, dialogs, tables, pickers, toasts and docks | 0.7, Parts 3 to 6 |
| Interface | Tailwind with runtime tokens, theme packages | 4.3 | styling from named tokens, so a theme switch needs no rebuild | 0.7, Part 4 |
| Interface | Own SVG icon sprite and declarative chart layer | - | every icon any screen needs, and every chart with a table fallback | 0.7, D-82, D-83 |
| Interface | Zod schema-driven forms | 4 | one validation rule set, generated from the contract | 0.7, Part 6 |
| **Device** | Dexie over IndexedDB | 4 | catalogue cache, drafts, outbox and language bundles | 0.7, Part 8 |
| Device | Service worker, authored outbox and change feed | - | offline shell, and writes that replay exactly once | Part 8 |
| Device | vite-plugin-pwa | 2.0 | install, precache, and an update lifecycle the counter controls | 0.7, Part 8 |
| Device | Capacitor and Tauri | 8.6 / 2.12 | store apps for Android and iOS, desktop apps for Windows and macOS, from the same build | 0.7 |
| **Language** | i18next with typed keys; the platform `Intl` API for dates and numbers | 25 | every visible string in English, Urdu and Roman Urdu, in four display modes | 0.7, Parts 21 to 24 |
| **Quality** | Vitest, Playwright, Testing Library, axe-core | 4 / 1.62 / current / 4 | unit, component, journey, offline, visual and accessibility tests | 0.7, Part 13 |
| Quality | ESLint flat config and Prettier, with the no-literal-text and no-hardcoded-colour rules | 9 / 3 | text and colour cannot be hardcoded, enforced by lint rather than by review | 0.7, Part 1 |
| **Delivery** | Static artefacts per surface, served from a subdirectory | - | no server runtime is needed to serve the client | 0.7, Part 13 |

### For designers, design agencies and frontend developers

The screens in this product are designed before they are coded, often by someone who will never see the server. This
section is the contract for that work: what a designer decides, what is already decided and must not be reopened, what the
build needs from a design file, and where a decision is checked. Read it before the first screen, and Part 18 before
calling a screen finished.

**What a designer decides.** The route a person takes through a task. The hierarchy and grouping of information on a
screen. Density and spacing within the token scale. Which states exist and what each one says. The layout in English and
in Urdu right-to-left. The print layout of a document. The wording, inside the plain-language rules of Part 20. The choice
of icons from the one sprite family. The look itself, expressed as token values in a theme package.

**What is already decided, and is not reopened by a screen.** The component library and its declared states. The ten
surfaces and their route trees. The 195 screens and the content each must contain. The state matrix in Part 17. The token
vocabulary in Part 4. Accessibility at WCAG 2.2 AA. The table conventions in Part 5 and the form rules in Part 6. The four
display modes. A screen that needs a new pattern is a proposal to the design system, reviewed once, not a local
improvisation that the next screen copies.

| What you design | Where it is specified | What the build needs from it |
| --- | --- | --- |
| A screen | its `SCR-` code in Part 7 and Appendix A | the flow into and out of it, its regions, its actions, and which role sees each one |
| A state | the state matrix in Part 17 | a frame for loading, empty, error, offline, partial and success, with the exact words used |
| An interaction | Parts 3 to 6 | what opens, what closes, what is preserved on save, and what the keyboard does |
| A token or a theme | Part 4 and the `themes/` folder | a named token, never a literal value, with its contrast pair at WCAG 2.2 AA in every shipped theme |
| A bilingual screen | Parts 21 and 22 | frames in English and Urdu right-to-left at 360 px and 1440 px, with numbers, codes and part numbers kept readable |
| A print document | Document 01 Part 7.15 | the paper size, the field list, and a preview at the printer’s real margins |
| A table or a list | Part 5 | column priority for narrow screens, the default sort, and what clicking a row opens |

**What a designer does not need.** The database, the server, the queue, the failover design, or the backend document. The
only server knowledge a screen needs is what the contract can return and what an error means, and Part 11 states the
error, empty and permission cases every screen must handle. A designer who reads Document 02 for a screen has been given a
task that was scoped wrongly.

**Where a decision is checked.** Part 18 is the review a screen is held against. Part 12 is the performance budget a
design affects. Part 9 is accessibility and plain words. A screen that has no frame for its empty and offline states, or
that relies on colour alone, or that cannot be reached by keyboard, is not finished regardless of how good it looks.


## How this document is organised

| Part | Title | What it gives you |
| --- | --- | --- |
| 0 | Scope and baselines | the shared baselines, the client stack table, the apps and packages layout, a finished screen folder, naming, environment, build and test commands, device support, the twelve-picture atlas, what the client consumes and the terms used |
| 1 | Stack and build | the single-page architecture and the five build rules |
| 2 | Surfaces, routes and role entry | the ten apps, their route trees and how a route resolves |
| 3 | The shell and the workspace | the frame, the docks and the reflow rules |
| 4 | Design system rules | components, states, density, the token contract |
| 5 | Tables: the TanStack Table conventions | list behaviour, column budgets, pinning and print order |
| 6 | Forms and validation | schema-driven forms, one validation source, error placement |
| 7 | Screens | the screen standard and the screen families |
| 8 | Offline, PWA and the update lifecycle | the outbox, drafts, sync badges and the update prompt |
| 9 | Accessibility, literacy and language | WCAG 2.2 AA, plain words, reading level |
| 10 | Permissions in the interface | hidden, disabled with reason, and approval requests |
| 11 | Backend integration | the generated client, errors, caching and invalidation |
| 12 | Performance budgets | what is measured, on which device, and the limits |
| 13 | Testing and delivery standard | the suites, the gates and the definition of a finished screen |
| 14 | Interface findings and their resolution | what the interface audit found and changed |
| 15 | Roles by surface | who sees which surface, and the field-level defaults |
| 16 | Journeys, from the interface point of view | every end-to-end journey as a sequence of screens |
| 17 | State matrix, per screen type | loading, empty, error, offline, partial and success, per type |
| 18 | The design review | the checklist every screen is reviewed against |
| 19 | Devices, hardware and printing | scanners, printers, drawer, scale, card terminal, location, and the offline rules |
| 20 | Plain words in the interface | the language rules, the vocabulary, the forbidden phrasings |
| 21 | Localisation in the client | keys, bundles, fallback, direction, formatting, mixed script |
| 22 | The four display modes in the interface | what each mode renders, and how the shell adapts |
| 23 | The language administration screens | the six admin screens and their behaviour |
| 24 | The screen language register | every screen with its English, Urdu and Roman Urdu labels |
| 25 | Appendices | every screen with required content, every route, and the language register |
| A | Every screen, with its required content | 195 screens, section by section |
| B | Every screen, with its route, roles and priority | the screen index |
| C | The language register for every screen | English, Urdu and Roman Urdu, screen by screen |

## Contents

- [Document control](#document-control)
- [The four documents in this set](#the-four-documents-in-this-set)
- [The frontend stack, in one table](#the-frontend-stack-in-one-table)
  - [For designers, design agencies and frontend developers](#for-designers-design-agencies-and-frontend-developers)
- [How this document is organised](#how-this-document-is-organised)
- [Part 0 — Scope and baselines](#part-0--scope-and-baselines)
  - [0.1 What this document specifies](#01-what-this-document-specifies)
  - [0.2 What this document covers](#02-what-this-document-covers)
  - [0.3 What is deliberately absent](#03-what-is-deliberately-absent)
  - [0.4 Companion documents](#04-companion-documents)
  - [0.5 The baselines the four documents share](#05-the-baselines-the-four-documents-share)
  - [0.6 The platform at a glance](#06-the-platform-at-a-glance)
  - [0.7 The client stack, and why each piece is there](#07-the-client-stack-and-why-each-piece-is-there)
  - [0.8 The repository layout](#08-the-repository-layout)
  - [0.9 What a screen folder looks like when it is finished](#09-what-a-screen-folder-looks-like-when-it-is-finished)
  - [0.9a The design philosophy: simple, not reduced](#09a-the-design-philosophy-simple-not-reduced)
  - [0.10 Naming conventions](#010-naming-conventions)
  - [0.11 Environment configuration and dependencies](#011-environment-configuration-and-dependencies)
  - [0.12 Build, development and test commands](#012-build-development-and-test-commands)
  - [0.13 What the client must run on](#013-what-the-client-must-run-on)
  - [0.14 The client architecture atlas: twelve pictures](#014-the-client-architecture-atlas-twelve-pictures)
  - [0.15 What the client consumes, at a glance](#015-what-the-client-consumes-at-a-glance)
  - [0.16 Terms and abbreviations used in this document](#016-terms-and-abbreviations-used-in-this-document)
- [Part 1 — Stack and build](#part-1--stack-and-build)
- [Part 2 — Surfaces, routes and role entry](#part-2--surfaces-routes-and-role-entry)
  - [2.1 Surfaces](#21-surfaces)
  - [2.2 Role-driven entry](#22-role-driven-entry)
  - [2.3 Route conventions](#23-route-conventions)
  - [2.4 Navigation model](#24-navigation-model)
- [Part 3 — The shell and the workspace](#part-3--the-shell-and-the-workspace)
  - [3.1 Regions](#31-regions)
  - [3.2 Tabs](#32-tabs)
  - [3.3 Saved workspaces](#33-saved-workspaces)
  - [3.4 Command palette](#34-command-palette)
  - [3.5 Screen context, deep links and history](#35-screen-context-deep-links-and-history)
  - [3.6 Notifications in the shell](#36-notifications-in-the-shell)
  - [3.7 The sync badge and the operational dock](#37-the-sync-badge-and-the-operational-dock)
- [Part 4 — Design system rules](#part-4--design-system-rules)
  - [4.1 Tokens and themes](#41-tokens-and-themes)
  - [4.2 Component inventory](#42-component-inventory)
  - [4.3 Interaction semantics](#43-interaction-semantics)
- [Part 5 — Tables: the TanStack Table conventions](#part-5--tables-the-tanstack-table-conventions)
- [Part 5a — Disclosure and responsive transformation](#part-5a--disclosure-and-responsive-transformation-what-every-block-does)
- [Part 6 — Forms and validation](#part-6--forms-and-validation)
- [Part 7 — Screens](#part-7--screens)
  - [7.1 The inventory](#71-the-inventory)
  - [7.2 The eight build waves](#72-the-eight-build-waves)
  - [7.3 What "a finished screen" means](#73-what-a-finished-screen-means)
  - [7.4 The revision 3.1 screens in outline](#74-the-revision-31-screens-in-outline)
  - [7.5 Screen-level rules specific to revision 3.1](#75-screen-level-rules-specific-to-revision-31)
  - [7.5.1 The revision 3.2 screens in outline](#751-the-revision-32-screens-in-outline)
- [Part 8 — Offline, PWA and the update lifecycle](#part-8--offline-pwa-and-the-update-lifecycle)
  - [8.1 What the client does offline](#81-what-the-client-does-offline)
  - [8.2 The outbox in the client](#82-the-outbox-in-the-client)
  - [8.3 Installability](#83-installability)
  - [8.4 Update lifecycle](#84-update-lifecycle)
  - [8.5 Mobile-native feel](#85-mobile-native-feel)
- [Part 9 — Accessibility, literacy and language](#part-9--accessibility-literacy-and-language)
- [Part 10 — Permissions in the interface](#part-10--permissions-in-the-interface)
- [Part 11 — Backend integration](#part-11--backend-integration)
- [Part 12 — Performance budgets](#part-12--performance-budgets)
- [Part 13 — Testing and delivery standard](#part-13--testing-and-delivery-standard)
  - [13.1 Test layers](#131-test-layers)
  - [13.2 The six-width rule](#132-the-six-width-rule)
  - [13.3 Deliverables per screen](#133-deliverables-per-screen)
- [Part 14 — Interface findings and their resolution](#part-14--interface-findings-and-their-resolution)
- [Part 15 — Roles by surface](#part-15--roles-by-surface)
  - [15.1 Field-level defaults](#151-field-level-defaults)
- [Part 16 — Journeys, from the interface's point of view](#part-16--journeys-from-the-interfaces-point-of-view)
- [Part 17 — State matrix, per screen type](#part-17--state-matrix-per-screen-type)
- [Part 18 — The design review](#part-18--the-design-review)
- [Part 19 — Devices, hardware and printing](#part-19--devices-hardware-and-printing)
  - [19.1 The rule: hardware is an adapter, never a dependency](#191-the-rule-hardware-is-an-adapter-never-a-dependency)
  - [19.2 Barcode scanning](#192-barcode-scanning)
  - [19.3 Printing, and why it is not a browser problem](#193-printing-and-why-it-is-not-a-browser-problem)
  - [19.4 Cash drawer and shift](#194-cash-drawer-and-shift)
  - [19.5 Scale and customer display](#195-scale-and-customer-display)
  - [19.6 Card terminals and payment devices](#196-card-terminals-and-payment-devices)
  - [19.7 Location and mapping devices](#197-location-and-mapping-devices)
  - [19.8 The offline rules for hardware](#198-the-offline-rules-for-hardware)
  - [19.9 What a developer builds, and what proves it](#199-what-a-developer-builds-and-what-proves-it)
- [Part 20 — Plain words in the interface](#part-20--plain-words-in-the-interface)
  - [20.1 What the standard means for one screen](#201-what-the-standard-means-for-one-screen)
  - [20.2 Four message patterns, used everywhere](#202-four-message-patterns-used-everywhere)
  - [20.3 The states that need words, per screen class](#203-the-states-that-need-words-per-screen-class)
  - [20.4 Length, wrapping and the longest language](#204-length-wrapping-and-the-longest-language)
  - [20.5 The forbidden-word scan](#205-the-forbidden-word-scan)
  - [20.6 Where technical words are allowed](#206-where-technical-words-are-allowed)
  - [20.7 Explanation on demand, in plain words](#207-explanation-on-demand-in-plain-words)
- [Part 21 — Localisation in the client](#part-21--localisation-in-the-client)
  - [21.1 The runtime](#211-the-runtime)
  - [21.2 The no-literal rule, enforced](#212-the-no-literal-rule-enforced)
  - [21.3 Delivery and caching](#213-delivery-and-caching)
  - [21.4 Formatting: the only permitted way to render a value](#214-formatting-the-only-permitted-way-to-render-a-value)
  - [21.5 Mixed direction: the part-number rule](#215-mixed-direction-the-part-number-rule)
  - [21.6 Right-to-left with logical properties](#216-right-to-left-with-logical-properties)
  - [21.7 Switching language, without losing work](#217-switching-language-without-losing-work)
  - [21.8 Translation-aware layout](#218-translation-aware-layout)
  - [21.9 How localisation is tested](#219-how-localisation-is-tested)
  - [21.10 Budgets](#2110-budgets)
- [Part 22 — The four display modes in the interface](#part-22--the-four-display-modes-in-the-interface)
  - [22.1 How each mode renders](#221-how-each-mode-renders)
  - [22.2 The second-language line](#222-the-second-language-line)
  - [22.3 Where the user changes it](#223-where-the-user-changes-it)
  - [22.4 Print and export follow the reader](#224-print-and-export-follow-the-reader)
  - [22.5 Accessibility in a bilingual interface](#225-accessibility-in-a-bilingual-interface)
- [Part 23 — The language administration screens](#part-23--the-language-administration-screens)
  - [23.1 Language settings (SCR-LAN-01)](#231-language-settings-scr-lan-01)
  - [23.2 Translation manager (SCR-LAN-02)](#232-translation-manager-scr-lan-02)
  - [23.3 The remaining four screens, in brief](#233-the-remaining-four-screens-in-brief)
  - [23.4 What an owner actually does, in one example](#234-what-an-owner-actually-does-in-one-example)
- [Part 24 — The screen language register](#part-24--the-screen-language-register)
  - [24.1 How to read it](#241-how-to-read-it)
  - [24.2 The shared vocabulary](#242-the-shared-vocabulary)
  - [24.3 Five screens in full](#243-five-screens-in-full)
  - [24.4 What every screen must therefore deliver](#244-what-every-screen-must-therefore-deliver)
- [Part 25 — Appendices](#part-25--appendices)
  - [Appendix A - Every screen, with its required content](#appendix-a---every-screen-with-its-required-content)
  - [Appendix B - Every screen, with its route, roles and priority](#appendix-b---every-screen-with-its-route-roles-and-priority)
  - [Appendix C - The language register for every screen](#appendix-c---the-language-register-for-every-screen)

---

## Part 0 — Scope and baselines

### 0.1 What this document specifies

The client side of Haseeb Autos ERP: the surfaces and routes, the application shell and workspace, the design system
rules, the 195 screens (143 original plus 52 added in v3.2) plus the screens added in revision 3.1, the component and state requirements, validation and error
presentation, offline behaviour, accessibility, permissions in the interface, the integration with the backend contract,
performance budgets, testing and the delivery standard for a screen to be considered finished.

It is subordinate to the Comprehensive PRD on what the product does, and authoritative on how a screen is built.

### 0.2 What this document covers

| Area | Scope |
| --- | --- |
| Surfaces | ten role-focused experiences over one build, with their devices and offline expectations |
| Shell | navigation, docks, tabs, command palette, saved workspaces and deep links |
| Screens | 195 screens, each with a route, the roles that may use it, the content it must contain and the endpoints it calls |
| Features | the 379 functional features, mapped to the screens and controls that expose them |
| Components | tables, forms, pickers, scanners, charts, notification patterns and their required behaviours |
| States | loading, empty, error, offline, permission-denied, conflict, stale and permanently-failed, for every screen class |
| Integration | how the client talks to the contract, caches, invalidates, queues and replays |
| Quality | performance budgets, accessibility, bilingual and RTL rules, and the delivery standard for a finished screen |

### 0.3 What is deliberately absent

Colour values, type scales, spacing tokens and component markup. The owner's rule is that design lands in code and in
`demo/`, not in documents. This document specifies behaviour, structure and constraints; the tokens live in the theme
packages, each in its own named folder under `themes/`.

### 0.4 Companion documents

This document is one of four. It is authoritative on client behaviour and subordinate to the Comprehensive PRD on product
requirements. Read with:

- `Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` - the product requirements these screens serve.
- `Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` - the contract and server behaviour this client consumes.
- `Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` - the phases, gates and acceptance that
  prove these screens are finished.

### 0.5 The baselines the four documents share

These nine numbers are identical in all four documents; a build fails if they diverge.

| Baseline | v3.1 count | v3.2 count | Delta | Where it lives in full |
| --- | --- | --- | --- | --- |
| Registered requirements | 154 | 184 | +30 | Appendix A of the Comprehensive PRD |
| Features | 300 in 33 families | 379 in 45 families | +62, +9 families (DOM, SLA, WFE, VCE, FX, WL, EXT, PWA, ACR) | Appendix B of the Comprehensive PRD |
| Screens | 143 | 195 | +52 | Appendix C of the Comprehensive PRD, with the required content of every screen in Appendix A of this document |
| API operations | 468 across 379 paths | 598 across 476 paths | +130 across +97 paths | Appendix A of the Backend PRD |
| Catalogue events | 54 | 64 | +10 | Appendix B of the Backend PRD |
| Database tables | 152, holding 1,691 columns | 179, holding 1,971 columns | +27 tables, +280 columns | Appendix C of the Backend PRD |
| Decisions | 83, D-01 to D-83 | 104, D-01 to D-104 | +21 | Appendix D of the Comprehensive PRD |
| Surfaces | 9 | 10 | +1 (Browser Extension) | Part 1.2 of the Comprehensive PRD |
| Language requirements | 40, L-01 to L-40 | 40 | no change | Part 18.16 of the Comprehensive PRD, with acceptance in Document 04 Part 7.3 |

### 0.6 The platform at a glance

The client is one React application built once and shipped as twelve surfaces. It runs in a browser, installs as a
phone app, and can be wrapped natively later — from the same build, against the same contract.

```mermaid
flowchart TB
    subgraph BUILD[One build, Vite 8]
        R[Route trees: one per surface]
        C[Components: shell, tables, forms, pickers, scanners, charts]
        T[Theme packages: tokens resolved at runtime]
        L[Language packs: en, ur, ur-Latn]
    end
    subgraph DEVICE[The device]
        SW[Service worker: shell cache, language cache, update lifecycle]
        IDB[(IndexedDB via Dexie: catalogue cache, drafts, outbox)]
        UI[Rendering: React 19, right-to-left aware]
    end
    subgraph SHIP[Where it runs]
        WEB[Browser PWA]
        AND[Android and iOS through Capacitor 8.6]
        DESK[Windows and macOS through Tauri 2.12]
    end
    BUILD --> SW --> UI
    UI <--> IDB
    UI -->|one versioned REST contract| API[(The server)]
    BUILD --> WEB
    BUILD --> AND
    BUILD --> DESK
```

| Question | Answer |
| --- | --- |
| What is the client written in? | TypeScript 5.9 on React 19, built by Vite 8 |
| How are screens organised? | one route tree per surface, one screen per folder, one component library shared by all |
| Where does offline data live? | IndexedDB through Dexie 4: catalogue, drafts and the durable outbox |
| How is styling done? | Tailwind 4.3 with tokens resolved at runtime, so a theme switch needs no rebuild |
| How is text handled? | every string is a translation key; English, Urdu and Roman Urdu ship; four display modes |
| Is anything left for a developer to choose? | **No.** Every line below is decided, including the two that companies usually defer: the icon set (D-82) and the charts (D-83). A developer joining the project makes no framework, library or contract decision — those are made here |

### 0.7 The client stack, and why each piece is there

| Concern | Choice | Version | What it is for | Why this, and what was rejected |
| --- | --- | --- | --- | --- |
| **Language** | TypeScript, strict mode | 5.9 | the whole client, typed end to end | a typed contract client makes a contract change a compile error, not a runtime surprise. Rejected: plain JavaScript |
| **UI runtime** | React | 19 | components, concurrent rendering, suspense | the table, panel and component ecosystem the workspace requirements need is deepest here. Rejected: Vue 3, Svelte 5, Angular, Solid (all evaluated; each means rebuilding the grid, docks and form layer) |
| **Build** | Vite | 8 | dev server, per-surface builds, code splitting | fast rebuilds, static output that a shared host can serve from a subdirectory. Rejected: Next.js and other server-rendering frameworks (nothing to render on the server for an authenticated offline-first app, and they fight the service worker) |
| **App architecture** | single-page application, one repo, many entry points | — | twelve surfaces, one dependency graph | a surface is a route tree and an entry bundle, not a fork. Rejected: one app with roles hidden inside (bloats the counter), separate repositories (contract drift) |
| **Routing** | TanStack Router | 1.x | typed routes, search params, entity context in the URL | types on routes and params; deep links that survive a permission change. Rejected: React Router (untyped params), hand-rolled routing |
| **Server state** | TanStack Query | 5 | fetching, caching, invalidation, optimistic updates, offline-aware retries | the cache is the source for server data, so no global store duplication |
| **Tables** | TanStack Table | v9 | sorting, filtering, grouping, pinning, virtualisation | the row model and feature set the workspace standard needs; headless, so the design is ours. Rejected: AG Grid (licence and weight), MUI DataGrid (design lock-in) |
| **Forms** | schema-driven forms with Zod validators generated from the contract | Zod 4 | one validation source for client and server | the client cannot disagree with the server about what is valid |
| **Styling** | Tailwind | 4.3 | utility styling with runtime tokens | theme packages switch without a rebuild. Rejected: CSS-in-JS at runtime (cost on a low-end phone), hand-written global CSS (drifts) |
| **Design tokens** | theme packages, each in its own named folder, values in the database | — | light and dark, per tenant, editable by the owner | tokens live in code and data, never in this document |
| **Component layer** | an in-house component library over accessible primitives | — | buttons, dialogs, tabs, tables, toasts, pickers | behaviour and accessibility are ours; no design-system vendor lock-in |
| **Icons** | our own inline SVG sprite inside `packages/ui`, one icon family drawn to a single grid | — | every icon any screen needs, tree-shaken per surface | decided (D-82): one sprite, each icon declaring whether it mirrors in right-to-left, no runtime dependency and no licence question. Rejected: a third-party icon package (bundle weight, inconsistent grid, licence review), per-icon imports from several sets (two visual languages) |
| **Charts** | a declarative SVG layer in `packages/charts`, with a table fallback rendered from the same data | — | dashboards and reports, keyboard reachable, with a text alternative | decided (D-83): no charting dependency, downsampling for 10,000-point series, the table fallback is not optional. Rejected: a charting library (weight and a second design language), a BI embed (data leaves the tenant), canvas with no accessible equivalent |
| **Print and PDF** | server-rendered print templates; client print preview | — | receipts, invoices, labels, statements | decided: server rendering keeps the document identical on every device and in every language. Rejected: client-side PDF generation (font and right-to-left problems) |
| **Local database** | Dexie over IndexedDB | 4 | catalogue cache, drafts, outbox, language bundles | browser-native, small, transactional. Rejected: localStorage (size and synchronicity), SQLite in the browser (not ready for production use here) |
| **Offline sync** | authored outbox with sequence numbers and idempotency keys | — | replay exactly once | described in Part 8; no off-the-shelf engine fits the guarantee |
| **PWA** | vite-plugin-pwa | 2.0 | install, update lifecycle, precache, background sync where supported | control over the update prompt, which the offline rules require. Version note: the registry's latest release is 2.0.0; an earlier draft of this row said 8, which was never published |
| **Native wrappers** | Capacitor (Android, iOS) and Tauri (Windows, macOS) | 8.6 / 2.12 | store distribution later, without a second codebase | same build, native capability through adapters |
| **i18n runtime** | i18next with typed keys | 25 | all text, plural and placeholder handling | D-80; a missing key is a compile error |
| **Dates and numbers** | the platform's `Intl` API through a small helper layer | — | formatting per locale and digit setting | no date library, no bundling of locale data; the platform already has it |
| **Accessibility** | accessible primitives plus axe in continuous integration | axe-core 4 | WCAG 2.2 AA | checked per wave, not at the end |
| **Testing** | Vitest, Playwright, Testing Library, axe | 4 / 1.62 | unit, component, journey, offline, visual, accessibility, contract | the gates in Part 13 |
| **Mock server** | a mock service worker driven by the generated contract | — | develop and test without a live server | the mock and the server share one contract |
| **Lint and format** | ESLint flat config plus Prettier | 9 / 3 | consistency, plus the custom rules that forbid string literals and hardcoded colours | the no-literal rule is a lint rule, not a code review habit |
| **Package manager** | pnpm workspaces | 10 | one lock file, fast installs, strict dependency resolution | a single dependency graph across apps and packages |
| **Delivery** | static artefacts per surface, served from a subdirectory | — | the shared host serves each surface from its own path | no server runtime is needed to serve the client |

### 0.8 The repository layout

```
haseeb-autos-erp/
|-- apps/                         one entry point per surface, one build each
|   |-- main/                     Main ERP and administration
|   |   |-- src/
|   |   |   |-- screens/          feature folders: one screen, one folder
|   |   |   |   `-- catalogue/
|   |   |   |       |-- product-list.tsx      the screen component
|   |   |   |       |-- product-list.test.tsx
|   |   |   |       |-- columns.tsx           table columns for this screen
|   |   |   |       |-- queries.ts            data hooks for this screen
|   |   |   |       `-- schema.ts             validation for this screen
|   |   |   |-- routes/           the typed route tree for this surface
|   |   |   |-- layout/           the shell instance for this surface
|   |   |   `-- main.tsx          entry: providers, router, service worker registration
|   |   |-- vite.config.ts        per-surface build, base path, PWA manifest
|   |   `-- index.html
|   |-- pos/                      the counter
|   |-- field/                    field sales and order taking
|   |-- warehouse/                warehouse operations
|   |-- customer/                 customer app and storefront
|   |-- supplier/                 supplier portal
|   |-- driver/                   driver app
|   |-- messaging/                messaging and support console
|   `-- extension/                browser extension (Chrome, Edge, Brave, Opera, Firefox)
|-- packages/                     shared, versioned inside the repo
|   |-- ui/                       the component library: one folder per component, with tests
|   |-- tokens/                   theme package loader and token contracts (no literal values)
|   |-- api-client/               the generated contract client and its types
|   |-- i18n/                     runtime, hooks, typed key union, formatting helpers
|   |-- offline/                  IndexedDB schema, outbox, change feed, conflict handling
|   |-- tables/                   the TanStack Table conventions shared by every list screen
|   |-- forms/                    schema-driven form runtime and field components
|   |-- charts/                   the chart layer with its accessible fallbacks
|   |-- permissions/              permission checks and the disabled-with-reason pattern
|   |-- testing/                  fixtures, mock handlers, render helpers, visual baseline
|   `-- config/                   shared lint, TypeScript and Tailwind presets
|-- themes/                       one named folder per theme package
|   |-- hbc-atlas/                the existing prototype theme, bound as a first-class package
|   |-- hbc-aurora/               the second theme
|   `-- hbc-classic-pro/          the third theme
|-- e2e/                          Playwright journeys, offline drills, visual baselines per language
|-- tools/                        scripts: contract generation, key extraction, coverage report
`-- contract/                     the generated contract and the screen registers
```

Three rules make this layout work:

1. **A screen owns four files at most** — the component, its columns, its queries and its schema. A screen folder that
   grows a fifth concern is a component that should live in `packages/`.
2. **No app imports from another app.** Shared behaviour moves into `packages/`, or it is duplicated deliberately in two
   surfaces that will diverge.
3. **A theme is data, not a fork.** `themes/` contains token values and nothing else; no screen is written twice for two
   looks.

### 0.9 What a screen folder looks like when it is finished

| File | Contains | Reviewed for |
| --- | --- | --- |
| `<screen>.tsx` | the screen, its states and its layout | no literal text, no hardcoded colour, every state present |
| `columns.tsx` | the table definition for a list screen | column width budget, no truncation, printable order |
| `queries.ts` | data hooks: fetch, cache key, invalidation, offline behaviour | correct cache key, no polling, optimistic update where safe |
| `schema.ts` | validation rules generated from the contract | matches the server, message keys, not strings |
| `<screen>.test.tsx` | component tests: states, keyboard, accessibility names | each state asserted, no snapshot-only test |
| `README.md` | one paragraph: who uses it, what it does, what it calls | a new developer can open the folder and start |

A screen is not finished until its keys exist in all three languages, its states render, and its screenshots at six widths
and in each mode pass.

### 0.9a The design philosophy: simple, not reduced

**Simple does not mean fewer features.** This is the single most frequently misread instruction in the project, so it is stated first and precisely.

The product must be **simple, clean and enterprise-grade without sacrificing functionality**. It provides advanced capabilities, modern interactions, intelligent workflows and rich functionality, while remaining clean, intuitive and highly organised. Simplicity is achieved by *organisation, defaulting and progressive disclosure* — never by removing capability.

**Four reference points, each borrowed for one specific quality:**

| Reference | What we take | What we do not take |
| --- | --- | --- |
| **Amazon** | task-first density: the thing you came to do is the biggest thing on the page; relentless prioritisation of the next action | marketplace visual noise, advertising slots |
| **Shopify** | installable, swappable experience packages (themes) that change structure without touching data or rules; a merchant-configurable admin | consumer-facing decoration |
| **WordPress** | plugins, extensions and themes as first-class installable units with a lifecycle; a marketplace where third parties add capability without forking the core | the plugin-fragility and inconsistent UI that follows from unconstrained third-party styling |
| **Google products** | edit-in-place immediacy, no unnecessary save/modal ceremony, keyboard-first operation, calm neutral surfaces | the sparse consumer simplicity that would hide an ERP's necessary density |

**The six properties this obliges, each testable:**

1. **Calm surface, dense payload.** The screen is not busy; it is still complete. Visible density is achieved with typographic hierarchy and grouping, not with more borders and cards.
2. **Progressive disclosure, never removal.** Advanced capability is one interaction away and discoverable without hovering; it is never absent (`UX-007` §1a.9.4).
3. **Intelligent defaulting.** The system proposes; the user confirms. A well-chosen default is what makes a rich product feel simple. Every default states what it chose and why.
4. **Native-quality mobile.** The PWA must feel native: immediate response to touch, no layout jank, gesture-consistent, offline-capable, installable, with safe-area and keyboard handling that a browser page does not get for free (`PRD 03` Part 19).
5. **Long-term design sustainability.** One component set, one token contract, one layout grammar — so that screen 221 costs what screen 20 cost, and a theme added in year three does not require re-teaching the system (`ADR-009`, `ADR-010`).

**The anti-pattern this forbids.** "Simplifying" a screen by deleting a field, hiding an action behind an undiscoverable menu, or dropping an edge case. That is reduction, not simplicity, and it is how an ERP becomes unusable for the people who need it most. If a screen feels complicated, the fix is organisation and defaults — not deletion.

6. **Labelled, collapsible and responsive by construction.** Every rendered value is labelled well enough to be understood out of context (`SKU #123456789`, never a bare numeral); every block, card, section and panel can be put away and brought back with one clear affordance, and remembers its state; and every layout element has one specified transformation at each breakpoint rather than one invented per screen. The patterns are mandatory and shared — `Part 5a` — because a product that solves responsive layout per screen solves it inconsistently, which is what the operator experiences as "the mobile view is broken".

**Identifiers.** `NFR-UX-01` to `NFR-UX-06`; `FR-UX-01` to `FR-UX-05` (`Part 5a`); `GOV-006` §7; `UX-004` §1. Source: the owner's design brief, recorded in `DIRECTIVE-001`, `DIRECTIVE-003` and `AUD-010` §3.

### 0.10 Naming conventions

| Thing | Convention | Example |
| --- | --- | --- |
| App folder | lowercase, one word, the surface | `pos`, `warehouse` |
| Screen folder | kebab-case, the noun first | `product-list`, `demand-create`, `stock-count` |
| Component file | kebab-case, same name as its default export | `money-input.tsx` exports `MoneyInput` |
| Component | PascalCase, noun then qualifier | `PaymentTenderPicker`, `StockAgeBadge` |
| Hook | `use` prefix, camelCase | `useProductSearch`, `useOutboxStatus` |
| Query key | array, resource first, then filters | `['products', { q, page }]` |
| Route | kebab-case path, resource first, id last | `/catalogue/products/:productId` |
| Permission check | the server's permission string, never a local name | `pos.refund.override` |
| Translation key | namespace, area, concept | `pos.cart.complete_sale` |
| CSS token | category, role, variant | `--surface-raised`, `--text-muted` |
| Theme folder | `hbc-` prefix, then the name | `hbc-atlas` |
| Test file | mirrors the subject, `.test` suffix | `money-input.test.tsx` |
| Story or demo entry | the screen name, `.demo` suffix, in `demo/` | `pos-sell.demo.tsx` |
| Event name in the client | the server's event name, unchanged | `sales.document_posted` |

### 0.11 Environment configuration and dependencies

| Item | Rule |
| --- | --- |
| Environment variables | one `.env.example` per app, with a comment per key; only `VITE_`-prefixed values reach the browser |
| What may be in the browser | the API base URL, the build number, the surface name, public provider keys that are designed to be public. **Never** a secret |
| Secrets | held on the server, never in the client bundle; a key that must be secret is called through the API |
| Dependency manager | pnpm workspaces, one `pnpm-lock.yaml` committed |
| Version policy | exact versions in the lock file; a shared package may not use a different major of React than an app |
| Adding a dependency | must be maintained, permissively licensed, under the bundle budget, and justified in the pull request; a date library, a state library or a second table library is refused by default |
| Update cadence | a monthly review; a security advisory patched out of band with a screenshots run |
| Build-time configuration | surface name, base path, feature flags resolved at build or at runtime from the server, never baked into source |

**The client's environment, without secrets:**

```
VITE_API_BASE_URL        the server's API root
VITE_APP_SURFACE         main | pos | field | warehouse | customer | supplier | driver | messaging | extension
VITE_BUILD_NUMBER        shown in the about panel and in error reports
VITE_SENTRY_DSN          optional: error reporting; absent means no external reporting
VITE_MAPS_PUBLIC_KEY     optional: only where the provider requires a public key
```

### 0.12 Build, development and test commands

```bash
pnpm install                     # one lock file, all apps
pnpm dev --filter pos            # one surface in development
pnpm build --filter pos          # one surface, static, deployable
pnpm generate:client             # regenerate the contract client from openapi.yaml
pnpm lint                        # ESLint, including the no-literal and no-hardcoded-colour rules
pnpm typecheck                   # tsc across apps and packages
pnpm test                        # Vitest unit and component tests
pnpm test:e2e                    # Playwright journeys, including the offline drill
pnpm test:a11y                   # axe across every screen
pnpm i18n:extract                # collect new keys and fail on a literal
pnpm i18n:coverage               # per-module coverage in the three locales
```

The pipeline runs, in order: install from the lock file, lint, typecheck, unit and component tests, contract conformance
against the mock server, a build of every surface, the language coverage gate, the six-width visual run per language, and
the accessibility gate. A surface that fails any step produces no artefact — there is no manual promotion.

### 0.13 What the client must run on

| Target | Minimum | Notes |
| --- | --- | --- |
| Chrome, Edge | last two major versions | the reference target; installation prompt available |
| Safari, iOS | 16.4 and later | no universal install prompt; the manual path applies |
| Firefox | last two major versions | background sync absent; the outbox replays on next open |
| Android browsers | Chrome 100 and later | the main field and counter device |
| Screen width | 360 px to 4K | six-width verification: 360, 768, 1024, 1280, 1440, 1920 |
| Device class | an entry-level Android phone from the last four years | the performance budgets in Part 12 are measured on it, not on a laptop |
| Storage | 50 MB of IndexedDB available | the catalogue cache and outbox are sized to fit inside it |
| Network | offline, 2G, 3G, 4G, wifi | every state tested |
| Printers and scanners | keyboard-wedge and Bluetooth scanners, thermal and A4 printers | camera scanning as the fallback |

### 0.14 The client architecture atlas: twelve pictures

A frontend developer or a designer should be able to understand the client from pictures before reading a single screen
specification. These twelve diagrams are that. Every one is Mermaid, so it renders in the repository and stays next to the
code.

#### 0.14.1 The client in layers

```mermaid
flowchart TB
    subgraph APPS["Ten apps: one entry point each"]
        MAIN["Main ERP and administration"]
        POS["POS"]
        OTHER["Field, Warehouse, Customer, Storefront, Supplier, Driver, Messaging, Browser Extension"]
    end
    subgraph INSIDE["Inside each app"]
        ROUTES["Route tree: typed paths and search params"]
        SCREENS["Screens: one folder each"]
        LAYOUT["Shell layout: header, rail, docks, language menu"]
    end
    subgraph SHARED["Shared packages, imported by every app"]
        UI["ui: components"]
        TABLES["tables: list conventions"]
        FORMS["forms: schema-driven fields"]
        CHARTS["charts: SVG plus table fallback"]
        I18N["i18n: runtime, typed keys, formatters"]
        PERM["permissions: checks and disabled-with-reason"]
        TOKENS["tokens: theme loader"]
    end
    subgraph DATA["The data layer"]
        CLIENT["api-client: generated from the contract"]
        QUERY["TanStack Query cache"]
        OFFLINE["offline: IndexedDB, outbox, change feed"]
    end
    NET["The server, one versioned REST contract"]
    APPS --> INSIDE
    INSIDE --> SHARED
    INSIDE --> DATA
    DATA --> NET
```

**How to read it.** Nothing in an app talks to the network directly. A screen calls a query hook, the hook calls the
generated client, the client speaks the contract. That single rule is what makes caching, offline, retries, error
translation and contract changes work the same way in all ten apps.

#### 0.14.2 The ten apps, their route trees and their screens

```mermaid
flowchart LR
    subgraph SHELLAPP["apps/main"]
        R1["routes/"]
        S1["screens/"]
        L1["layout/"]
    end
    S1 --> FAM1["Catalogue family"]
    S1 --> FAM2["Sales family"]
    S1 --> FAM3["Finance family"]
    S1 --> FAM4["Admin and language family"]
    FAM1 --> SC1["product-list, product-edit, price-lists"]
    FAM2 --> SC2["quotation, order, invoice, return"]
    FAM3 --> SC3["day-close, statements, reconciliation"]
    FAM4 --> SC4["users, roles, settings, SCR-LAN-01 to 06"]
    subgraph POSAPP["apps/pos"]
        R2["routes/"]
        S2["screens/"]
    end
    S2 --> C1["sell, tender, receipt, return, shift"]
    subgraph WAREHOUSEAPP["apps/warehouse"]
        S3["screens/"]
    end
    S3 --> W1["receive, putaway, pick, pack, count"]
```

**How to read it.** An app is a route tree plus a shell; a family is a group of related screen folders; a screen is one
folder. The same 195 registered screens are distributed across these apps, and a screen never exists in two apps — if two
surfaces need the same thing, they share a package, not a copy.

#### 0.14.3 What happens when a screen opens

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant R as Router
    participant G as Session and permission gate
    participant Q as Query cache
    participant O as IndexedDB
    participant A as API
    U->>R: opens a URL, or taps a tile
    R->>G: does this actor hold this permission in this scope
    alt not permitted
        G-->>U: the access screen, naming the missing permission
    else permitted
        G->>Q: is this data fresh in cache
        alt fresh
            Q-->>U: render from cache immediately
        else stale or absent
            Q->>O: is a cached copy on the device
            Q->>A: fetch, with ETag when a copy exists
            A-->>Q: 200 with data, or 304 reuse
            Q-->>U: render, with a skeleton if the wait is long
        end
    end
    U->>U: every screen also has empty, error, offline, loading and success states
```

**How to read it.** A screen never shows a blank page while it decides: it shows a skeleton, a cached copy, or a named
refusal. Permission is checked before data is requested, so a forbidden screen does not leak the existence of a record by
its error.

#### 0.14.4 Sign-in and session, in the client

```mermaid
flowchart LR
    L["Sign-in screen"] --> C{"Credentials accepted"}
    C -->|"no"| ERR["Named error, in the chosen language"]
    C -->|"yes, second factor required"| MFA["One-time code step"]
    C -->|"yes"| SESS["Session cookie set by the server, never read by script"]
    MFA --> SESS
    SESS --> BOOT["Client boot: load profile, permissions, settings, language release"]
    BOOT --> MODE{"Which display mode is this business set to"}
    MODE --> RENDER["Shell renders in that mode from the first paint"]
    SESS --> IDLE{"Idle window"}
    IDLE -->|"warning"| WARN["Visible countdown, and a way to stay"]
    IDLE -->|"expired"| OUT["Signed out, unsaved drafts kept on the device"]
```

**How to read it.** The language and display mode are resolved once at boot from the server's setting, so no screen has to
ask. A sign-out keeps unsent drafts, because losing a half-taken order is a real business loss.

#### 0.14.5 Permissions in the interface: hidden, disabled, or explained

```mermaid
flowchart TB
    P["The screen knows the actor's permission set"] --> Q1{"Action permitted here"}
    Q1 -->|"yes"| SHOW["Interactive control"]
    Q1 -->|"no, and the action is discoverable"| DIS["Visible but disabled, with the reason and the role that would allow it"]
    Q1 -->|"no, and disclosing it would be harmful"| HIDE["Not rendered"]
    DIS --> REQ["A request for approval, where the workflow allows one"]
    REQ --> ADMIN["Approver with the permission acts, and the audit records who"]
```

**How to read it.** The rule is: never a dead button. If a person may not do something and knowing it exists is useful, the
control is shown disabled with a plain reason and, where the product allows it, an approval request. A disabled control
that explains itself is training; a control that silently disappears is a support ticket.

#### 0.14.6 Every call to the server, and what happens when it fails

```mermaid
flowchart LR
    H["Screen calls a query or mutation hook"] --> CL["Generated contract client"]
    CL --> IDEM["Idempotency key for writes, added once and reused on retry"]
    IDEM --> NET["Request"]
    NET --> R{"Result"}
    R -->|"200 or 201"| CACHE["Write to cache, invalidate the declared keys"]
    R -->|"304"| CACHE
    R -->|"422"| FIELD["Field errors, mapped onto the form by key"]
    R -->|"401"| REAUTH["Re-authenticate, then replay once"]
    R -->|"403"| REASON["Named missing permission"]
    R -->|"409"| STATE["Conflict: stale version, state forbids it, or duplicate idempotency"]
    R -->|"429"| WAIT["Back off for the stated time, keep the user informed"]
    R -->|"5xx or offline"| OUTBOX["Queue the write in the outbox, show the truth about it"]
    CACHE --> UI["Render the new state"]
```

**How to read it.** Each failure has exactly one behaviour, and none of them is "show a red toast and lose the work". An
offline write is not a failure the user must retry by hand: it is stored, shown as pending, and replayed.

#### 0.14.7 Live updates without polling the world

```mermaid
flowchart LR
    S["Server change feed"] --> T{"Transport available"}
    T -->|"eventsource permitted"| SSE["Event stream, resumed from the last position"]
    T -->|"otherwise"| POLL["Conditional polling, ETag, 304 when unchanged"]
    SSE --> INV["Targeted cache invalidation"]
    POLL --> INV
    INV --> FLASH["The affected row or badge updates in place"]
    FLASH --> QUIET["No full-page refresh, no lost form, no scroll jump"]
```

**How to read it.** The client does not refetch a screen; it invalidates the entry that changed. That is why a live
dashboard can update while a form is half-filled without the form losing its content.

#### 0.14.8 Offline first, in one picture

```mermaid
flowchart TB
    ACT["Operator acts: sell, count, receive, collect"] --> DUR["Write to IndexedDB in a local transaction, with a sequence number"]
    DUR --> UI["The screen confirms immediately, marked not yet sent"]
    UI --> TRY{"Connection and writer authority"}
    TRY -->|"online and the primary accepts writes"| SEND["Send in order, with the idempotency key"]
    TRY -->|"offline, or the primary refuses"| HOLD["Stay in the outbox, ordered, durable across restart"]
    SEND --> ACK{"Acknowledged"}
    ACK -->|"yes"| CLEAR["Mark synced, drop the local copy"]
    ACK -->|"409 duplicate"| DUP["Treat as already applied, mark synced"]
    ACK -->|"conflict"| CONFLICT["Surface the conflict queue to the supervisor, never silently overwrite"]
    HOLD --> TRY
```

**How to read it.** The outbox is the promise: anything acknowledged on screen will reach the server exactly once, in
order, even across a dead battery or a lost signal. What the client must never do is claim success before the local write
is durable.

#### 0.14.9 What the client keeps on the device

```mermaid
flowchart TB
    subgraph IDB["IndexedDB, one database per tenant and surface"]
        ST1["catalogue: items, prices, barcodes, variants"]
        ST2["reference: taxes, branches, warehouses, users, permissions"]
        ST3["drafts: unsent documents and forms"]
        ST4["outbox: queued operations, with sequence and idempotency key"]
        ST5["changes: the last acknowledged change position"]
        ST6["i18n: the published translation bundles"]
        ST7["meta: schema version, build number, tenant, surface"]
    end
    ST1 --> SIZE["Sized to fit inside the 50 MB budget, evicted least-recently-used"]
    ST7 --> MIG["A schema version bump migrates or discards, never corrupts"]
```

**How to read it.** Seven stores, each with one job. Nothing personal beyond what the surface needs is stored, nothing is
kept forever, and a device with an old schema upgrades its local database rather than starting from a broken state.

#### 0.14.10 How a release reaches a device

```mermaid
flowchart LR
    CODE["Source"] --> CI["Lint, typecheck, unit, contract conformance"]
    CI --> BUILD["Build ten artefacts, each with its base path"]
    BUILD --> ASSETS["Hashed assets and a manifest"]
    ASSETS --> SW["New service worker published, old one kept for rollback"]
    SW --> DEV["Device sees an update prompt"]
    DEV --> APPLY{"Apply now or later"}
    APPLY -->|"now"| RELOAD["Reload into the new version, keep the outbox"]
    APPLY -->|"later"| KEEP["Stay on the current version, with a visible notice"]
    KEEP --> FORCE["Forced update only when the contract changed incompatibly"]
```

**How to read it.** The counter cannot be reloaded under the operator's hands mid-sale, so the update is offered, not
imposed. The outbox survives the reload, which is what makes deferring an update safe.

#### 0.14.11 Themes, language packs and extensions, from the client's side

```mermaid
flowchart TB
    subgraph OWNER["What the owner changes, no rebuild"]
        TH["Theme package: token values from the database"]
        LANG["Language release: published translation set"]
        MODE["Display mode: English, Urdu, both, or English with Roman Urdu"]
        CAP["Capabilities: which screens and actions exist"]
    end
    subgraph CLIENT["What the client does with it"]
        LOAD["Resolve tokens at runtime"]
        KEYS["Resolve every visible string through the key union"]
        DIR["Set direction once per locale, use logical properties"]
        GATE["Filter routes and actions by capability and permission"]
    end
    subgraph CODE["What needs code and a release"]
        NEWSCREEN["A new screen"]
        NEWCOMP["A new component or chart"]
        NEWLANG["A locale the runtime has never seen: only if it needs a script the runtime cannot lay out"]
    end
    OWNER --> CLIENT
    CLIENT --> RENDER["Every surface, in every mode, from one build"]
    RENDER -.-> CODE
```

**How to read it.** Everything in the top box is data. A new theme is a folder and a row; a new language is a translation
set and a release; a new display mode is a setting. The only client-side extension that needs code is a genuinely new
screen or component — which is exactly the boundary the owner needs to know when a supplier promises a plugin.

#### 0.14.12 The designer's map: what a theme decides and what a screen decides

```mermaid
flowchart LR
    subgraph THEME["The theme decides"]
        T1["Colour roles"]
        T2["Type scale and weights"]
        T3["Spacing rhythm"]
        T4["Radius, border and shadow character"]
        T5["Density: comfortable or compact"]
    end
    subgraph SCREEN["The screen decides"]
        S1["Layout and order of the work"]
        S2["Which fields, in which grouping"]
        S3["States and messages"]
        S4["What is pinned, what scrolls, what collapses"]
    end
    subgraph NEVER["Neither may do"]
        N1["Hardcode a colour or a pixel value"]
        N2["Invent a new pattern where one exists"]
        N3["Change the shell on one screen only"]
    end
    THEME --> LOOK["One look, applied to every screen"]
    SCREEN --> WORK["One workflow, identical in every theme"]
```

**How to read it.** This diagram is the contract between design and code. A designer changes the left column to change how
the product feels; the right column is specified per screen and does not change when the theme changes. Anything in the
bottom row is rejected in review, in every theme.

### 0.15 What the client consumes, at a glance

The frontend stack table says what the client is built from. This table says what it talks to, because a frontend developer needs
that on day one and should not have to infer it.

| Surface | What it is | Shape | Where it is specified in full |
| --- | --- | --- | --- |
| Contract | OpenAPI 3.1.0 generated from the server | 598 operations across 476 paths, under a version prefix | Backend Appendix A |
| Generated client | one typed client per operation, types and validators generated, never hand-written | ships inside `packages/api-client` | 0.8 |
| Response envelope | `data`, `meta`, `errors`, `trace_id`, `pagination` | the same shape for every answer | Backend Part 3 |
| Errors | a code per distinct fix, each mapped to a message key in three languages | the client never renders a raw server string | Part 20 and the message catalogue |
| Pagination | cursor-based, opaque | one infinite list pattern reused everywhere | Backend Part 3 |
| Writes | idempotency key generated once per intent and reused on every retry | one helper, used by every mutation | 0.14.6 |
| Concurrency | version or updated-at sent with a write | a stale write returns a conflict the client can explain | Backend Part 4 |
| Reads | `ETag` and `If-None-Match` | reused cached data answers with 304 | Backend Part 3 |
| Live updates | event stream where permitted, conditional polling otherwise | one hook, two transports, a cursor | 0.14.7 |
| Events the client listens to | the 64 catalogue events that affect a visible screen | a subscription per screen family | Backend Appendix B |
| File upload and download | direct to the storage adapter with a short-lived signed link | progress, resume, size and type checked before upload | Backend Part 11 |
| Printing | server-rendered document, opened in a preview | one print route per document family | 0.7 |
| Devices | camera scanning, wedge and Bluetooth scanners, thermal and A4 printers, cash drawer, scale, geolocation | each behind an adapter with a browser fallback and a manual path | Part 19 |
| Wrappers | Capacitor for Android and iOS, Tauri for Windows and macOS | the same build, native capability through adapters | 0.7 |
| Providers surfaced in the interface | maps, messaging, marketplace connections, payments, tax filing, AI assistance | each on its own admin screen, configured by the owner, never hardcoded | Part 7 and Appendix A |

**The three rules that make this list usable.** One, if a screen needs data, the operation already exists in the contract
or the operation is added first — a screen never invents a request. Two, every server message the user can see arrives as
an error code and is rendered through a translation key, so no English text from the server reaches an Urdu interface.
Three, every device capability has a browser fallback, because a designer must be able to review the screen without the
hardware.

### 0.16 Terms and abbreviations used in this document

A designer and a developer should share one vocabulary before either reads a screen specification. These are the words this
document uses, in the sense it uses them.

| Term | Meaning here | Where it is specified |
| --- | --- | --- |
| Surface | one reachable or installable experience: Main ERP, POS, Field, Warehouse, Customer, Storefront, Supplier, Driver, Messaging, Browser Extension | Part 2 |
| App | the code entry point that builds one surface: `apps/main`, `apps/pos` | 0.8 |
| Route tree | the typed set of paths, search params and layouts an app owns | Part 2 |
| Screen | one folder inside an app, with its component, columns, queries and schema | 0.9 |
| Screen family | a group of related screens in one business area | Appendix A |
| Shell | the frame every screen is a tenant of: header, rail, docks, language menu | Part 3 |
| Dock | a collapsible panel attached to the shell: right detail panel, bottom work tray | Part 3 |
| Token | a named design value: a colour role, a type step, a spacing step, a radius, a density | 0.14.12 |
| Theme | a named folder of token values the owner can select; it never contains a screen | 0.14.11 |
| Key | a translation identifier such as `pos.cart.complete_sale`; every visible string is one | Part 21 |
| Bundle | the published set of translation values a client fetches for a locale | Part 22 |
| Display mode | the admin-selected rule for how text appears: English only, Urdu only, both, or English with Roman Urdu | Part 20 |
| Locale | a language tag: `en`, `ur`, `ur-Latn` | Part 21 |
| Logical properties | start and end rather than left and right, so a right-to-left layout needs no second stylesheet | Part 21 |
| Cache key | the array that identifies one cached answer, such as resource plus filters plus page | 0.10 |
| Invalidation | marking cached answers stale after a write, so the affected view refetches | 0.14.6 |
| Optimistic update | showing the expected result before the server confirms, and rolling it back on refusal | Part 8 |
| Outbox | the device queue of writes that must reach the server exactly once, in order | Part 8 |
| Writer authority | which store may currently accept writes: the primary, the fallback, or this device | Part 8 |
| Draft | an unsent document kept on the device, so a lost signal does not lose the work | Part 8 |
| Hydration | filling the interface from cached data first, then refreshing it | Part 8 |
| Sync badge | the visible statement of whether work is sent, pending, or waiting for a connection | Part 8 |
| Disabled with reason | a control shown unavailable, naming the permission or condition that would allow it | 0.14.5 |
| State, of a screen | one of loading, empty, error, offline, partial, success | Part 6 |
| Six widths | the six viewport widths every screen is verified at: 360, 768, 1024, 1280, 1440, 1920 | Part 12 |
| Table conventions | the shared list behaviour: sorting, filtering, pinning, column budget, print order | Part 5 |
| Contract client | the generated, typed code that speaks every API operation | 0.8 |
| Message key | the key a server error code maps to, so an error appears in the user's language | Part 20 |
| Design baseline | the visual reference a screen is compared against, kept outside this document | Part 12 |

| Abbreviation | Expansion | Note |
| --- | --- | --- |
| API | application programming interface | the versioned REST contract |
| a11y | accessibility | WCAG 2.2 AA is the target |
| CI | continuous integration | every gate runs there, not on a developer's machine |
| CRUD | create, read, update, delete | a screen is not CRUD if its workflow is not |
| i18n | internationalisation | the keys, the bundles, the runtime |
| l10n | localisation | the values for a locale, and their formatting |
| PWA | progressive web application | install, offline, update lifecycle |
| RTL, LTR | right-to-left, left-to-right | Urdu, and English with Roman Urdu |
| SPA | single-page application | one build, ten entry points |
| SSE | server-sent events | one live-update transport |
| SSR | server-side rendering | deliberately not used |
| UI, UX | user interface, user experience | the component layer, and the behaviour |
| ETag | entity tag | conditional reads, 304 answers |

---
## Part 1 — Stack and build

| Concern | Choice | Consequence for the frontend |
| --- | --- | --- |
| Framework | React 19 with TypeScript 5.9 | one component model across all twelve surfaces |
| Build | Vite 8 | fast dev loop, multi-entry builds per surface |
| Routing | TanStack Router | typed routes with entity context in the URL |
| Server state | TanStack Query 5 | caching, invalidation, optimistic updates, offline-aware retries |
| Tables | TanStack Table v9 | the column, grouping, pinning and virtualisation conventions in Part 5 |
| Styling | Tailwind 4.3 with tokens resolved at runtime | theme switching without a rebuild; no hardcoded palette in components |
| Local store | Dexie 4 over IndexedDB | catalogue cache, drafts and the durable outbox |
| Offline sync | authored outbox and change feed (Backend PRD Part 8) | the client is a first-class participant, not a cache |
| PWA | vite-plugin-pwa | install, update, precache, background sync where supported |
| Wrappers | Capacitor 8.6 (Android, iOS), Tauri 2.12 (Windows, macOS) | same build, native capabilities through adapters |
| Forms | schema-driven with Zod validators generated from the contract | one source of truth for validation |
| Charts | a declarative chart layer with accessible fallbacks | every chart readable as a table |
| Testing | Vitest 4, Playwright 1.62, axe for accessibility | the gates in Part 11 |

Build rules:

1. One monorepo, one dependency graph, one contract client. A surface is an entry point and a route tree, not a fork.
2. The contract client is generated. A hand-written request is a defect because it will drift from the contract.
3. No component reads a global mutable store for server data; server state lives in Query, UI state lives in the route or a
   local store, and the two never merge.
4. Every surface builds to a static artefact that can be served from a subdirectory, because the shared host serves each
   surface from its own path.
5. The service worker is per surface, with a scope that cannot collide with another surface on the same origin.

---

## Part 2 — Surfaces, routes and role entry

How a route resolves, from the address bar to the screen:

```mermaid
flowchart LR
    U[URL or in-app link] --> R[Router: typed route tree per surface]
    R --> G{Session and surface allowed?}
    G -- no --> L[Sign-in or surface-unavailable screen, with the reason]
    G -- yes --> P{Tenant, branch, warehouse scope resolved?}
    P -- no --> S[Scope chooser, remembering the last choice]
    P -- yes --> Q[Screen: permission-filtered, offline-aware]
    Q --> D{Local data enough?}
    D -- yes --> V[Render from cache, age labelled]
    D -- no --> F[Fetch with conditional request, then cache]
    F --> V
```

The route tree, the surface, the permission set and the cached data are all resolved before a screen renders. A screen
never decides for itself whether it is allowed to exist.

### 2.1 Surfaces

| Surface | Entry | Route root | Note |
| --- | --- | --- | --- |
| Main ERP | `/` | `/app/*` | the full workspace |
| POS | `/pos` | `/pos/*` | keyboard-first, minimal chrome, offline-capable |
| Field Sales | `/field` | `/field/*` | phone-first, one-hand operation |
| Warehouse | `/wh` | `/wh/*` | scanner-first, large targets |
| Customer app and store | `/shop` | `/shop/*` | public browse, authenticated ordering |
| Supplier portal | `/supplier` | `/supplier/*` | restricted document view |
| Driver | `/driver` | `/driver/*` | stop list, proof of delivery |
| Messaging and support | `/msg` | `/msg/*` | console layout |
| Browser Extension | `/ext` | `/ext/*` | product capture, price monitoring, quick ERP actions, AI assistant |

Each surface declares: its supported viewport range, its offline class, its permission requirements, its install behaviour
and its own manifest where it is separately installable.

### 2.2 Role-driven entry

After authentication the user lands on the surface their role opens with: a cashier on the POS, a salesman on Field Sales,
a storekeeper on Warehouse, the owner on the Main ERP dashboard. The app switcher allows any permitted surface, and a
surface the user cannot use is **shown disabled with the reason**, never hidden.

### 2.3 Route conventions

- Entity routes carry the entity type and identifier: `/app/sales/invoices/:id`.
- A route may carry a context payload (a filter set, a return path, a dock state) in the query string, and returning
  restores it.
- A deep link to a record the user may not see resolves to a safe view with an explanation, not a blank page and not a
  leak of the record's existence beyond what the permission allows.
- Tabs and splits are represented in the URL so a workspace can be restored, shared or bookmarked.

### 2.4 Navigation model

| Element | Rule |
| --- | --- |
| Left rail | grouped under bold headings, collapse to icon rail, the shell reflows rather than overlaying content |
| Top bar | surface identity, branch and warehouse selector, global search entry, quick-create, AI entry, notifications, sync badge, profile |
| Right dock | contextual record detail, filters or AI, resizable and collapsible, remembered per user |
| Bottom dock | operational log, sync queue, running jobs, and the command hint bar |
| Breadcrumb | always shows the entity path with the entity name, not an identifier |

Accessibility of the model: every region is reachable by keyboard, the current region is announced, and a panel that takes
focus returns focus when it closes.

---

## Part 3 — The shell and the workspace

The shell in one picture, because every later screen is a tenant of it:

```mermaid
flowchart TB
    H[Header: business, branch, warehouse, app switcher, search, notifications, sync badge, profile]
    H --> L[Navigation rail: grouped bold headings, icon rail when collapsed, active trail]
    H --> M[Main work area: tabs, split views, saved workspaces]
    H --> R[Right dock: context, explanation, AI assistant - resizable and collapsible]
    H --> B[Bottom dock: queued work, sync detail, running jobs, conflicts - resizable and collapsible]
    L --> M
    M --> R
    M --> B
    H --> LANG[Language menu: language and second-language line, per user within policy]
```

Collapsing the rail reflows the work area rather than covering it; collapsing a dock returns its width to the work area,
which is why the shell is described in terms of regions rather than a fixed layout.

### 3.1 Regions

The workbench has four regions: main work area, left navigation, right contextual dock and bottom operational dock. Each
is resizable where it makes sense, collapsible, and its state is per user and restored on reload.

### 3.2 Tabs

A tab is a record or a working set, with a label that includes the entity name, a dirty indicator, a close action and a context menu (close others, close to the right, pin).

A dirty tab asks before closing, and the prompt names what will be lost.

Tabs survive a reload through route state; a tab whose record was deleted while open shows a tombstone state rather than failing.

Split view: two panes side by side or stacked, each with its own tab set, remembered per user.

**VS Code / Chrome-style tab behaviour (v3.2).**

- **Unlimited logical tabs.** A user may open as many tabs as the browser can hold.
- **20 active tabs.** Beyond 20, the least-recently-used tabs are auto-archived (not closed; their state is preserved).
- **Auto-archive.** Archived tabs appear in a "Recent" dropdown and can be restored with one click.
- **Search tabs.** A tab search (Ctrl+T) finds any open or archived tab by title, entity or route.
- **Pin tabs.** Pinned tabs stay at the start of the tab strip and are never auto-archived.
- **Session restore.** On reload, the exact tab set (including pinned, active and archived) is restored.

### 3.3 Saved workspaces

A user may save a workspace: open tabs, split arrangement, filter sets, and dock states. Saved workspaces appear in the
switcher and can be shared within the tenant where permission allows.

### 3.4 Command palette

Fuzzy search over: navigation destinations, actions, recent records, saved views and help topics. Each result shows what it
will do and its shortcut. A command the user cannot execute appears disabled with the missing permission named.

### 3.5 Screen context, deep links and history

- Context payload: the filter, the selection, the scroll position and the origin are carried so that Back returns to the
  exact previous state.
- Entity links are recognisable everywhere: an invoice number, a product code, a customer name and a demand reference are
  links, not text.
- A link that requires a scope change (a record in another branch the user cannot see) says so instead of failing.

### 3.6 Notifications in the shell

The bell shows unread count and priority; the panel groups by type, marks read in place, offers the action the
notification is about, and links to the record. Quiet hours suppress non-critical notifications without discarding them.

### 3.7 The sync badge and the operational dock

The badge states: online or offline, queued operations, syncing with progress, or sync failed with the error. The bottom
dock shows the queue with per-item states and a retry. This is the single place a user looks when something is not
reaching the server.

---

## Part 4 — Design system rules

**Example — one screen in every state.** Take the counter's sell screen, because it is the most used and the most
exposed. A reviewer must be able to see all of the following without asking a developer for help:

| State | What the cashier sees | What is forbidden |
| --- | --- | --- |
| Ready, online | the scan field is focused, the last bill's total is visible, stock figures carry a "live" age | a splash screen, a spinner on an idle screen, an empty cart with no prompt |
| Ready, offline | an offline badge, the number of queued bills, and a line saying what still works | a blocked sell button, a modal that cannot be dismissed |
| Scanning an unknown code | a "not in catalogue" card offering capture-as-new, search, or demand creation | a dead end, a raw error |
| A permission the cashier lacks | the action is visible but disabled, with the reason and who can approve it | a hidden action that reappears after a refresh with no explanation |
| A pending-validation action | the bill is held with a pending marker and a note that it will validate when the connection returns | a fake success |
| A conflict after sync | both values, in plain language, with the default resolution stated | a stack trace or an unlabelled "error" |
| A permanently failed bill | surfaced in the operational dock with a retry and an escalation path | silent disappearance from the queue |

### 4.1 Tokens and themes

- Tokens are data: colour, radius, elevation, spacing scale, type scale and motion live in theme packages under `themes/`,
  each in its own named folder.
- A theme supplies token values and optional component overrides; it never replaces the component logic.
- Two themes exist by design: the existing prototype theme, bound rather than unused, and a second theme as a separate
  package. A tenant selects a theme, and a user may override light or dark if the tenant allows.
- Contrast pairs are checked at build time for every theme; a failing pair fails the build.
- No component may contain a literal colour. A lint rule enforces it.

### 4.2 Component inventory

| Group | Components |
| --- | --- |
| Structure | app shell, region, split pane, dock, tab strip, page header, section card, tabbed section |
| Navigation | rail, top bar, breadcrumb, entity link, stepper, wizard |
| Data | data table, column manager, filter bar, saved view picker, pagination, bulk action bar, aggregate footer |
| Input | field wrapper, text, number with unit, money with currency, quantity with unit, date and range, select, combobox with server search, multi-select, toggle, radio group, checkbox group, file and image upload, signature, barcode input |
| Feedback | inline validation, field error, form-level summary, toast, banner, empty state, error state, skeleton, progress, confirm dialog with consequence, reason dialog |
| Domain | product picker, customer picker, price trace viewer, stock availability badge, demand link, sync state chip, permission-denied notice |
| Charts | line, bar, stacked bar, donut, sparkline, heat map, each with a table fallback |

Every component declares: its states, its keyboard interaction, its accessible name strategy, its loading and error
behaviour, and its permission behaviour.

### 4.3 Interaction semantics

| Meaning | Presentation rule |
| --- | --- |
| Success | a quiet confirmation with an undo where an undo is genuinely possible |
| Warning | stated consequence, no colour alone |
| Blocking error | the action did not happen, what to do next, and a code |
| Offline-deferred | the action was recorded locally, what will happen on reconnect, and a link to the queue |
| Permission-denied | disabled with the permission name, or hidden where the existence itself leaks data |
| Destructive | confirmation naming the record and the consequence, with a reason where the audit requires one |
| Irreversible | an explicit typed or second-step confirmation, never a single click |

Motion is used to explain a change of state, never for decoration on a transactional path; reduced-motion is honoured by
removing transitions without removing the state change.

**Example — one component, every state stated.** The stock availability badge appears on a product row, a POS line and a
product detail. It declares: in stock, low stock, out of stock, reserved for a demand, in transit, not stocked here, and
unknown because the local data is stale. Each state has an icon, a short label, a tooltip that explains the number, and a
colour that is never the only signal. Read aloud, it says "low stock, four left at Main Branch"; reached by keyboard, it
opens the stock breakdown; offline, it says "last known four, two hours old". A developer implementing it does not invent
a sixth state or a different green, because the component's states are declared once and tested once.

**Example — a confirmation that names the consequence.** "Void invoice INV-0417?" is not acceptable on its own. The
dialog names the customer, the amount and what will happen: stock returns, the ledger reverses, the number is retained and
the customer's statement shows the void. The confirming button says "Void invoice", not "OK". Where the business requires a
reason, the reason field is part of the same step rather than a second dialog the user can abandon.

### 3.8 The adaptive shell: experience profiles, Guided vs Power, and configuration in the client

The shell is one architecture (Parts 2 and 3). This section states how it adapts to the person in front of it, and what the client is forbidden to decide for itself.

**The experience profile is the client's contract with the server.** The client receives, per session, a resolved profile containing: visible surfaces and modules, the landing route, dashboard widget set and arrangement, default columns and saved views per table, guidance level, terminology set, density and typography preset, permitted shortcuts, available workspace modes, and the AI agents present with their autonomy ceiling. The client renders the profile; it never derives it.

**Resolution is server-side.** The profile resolves as tenant → role profile → branch/warehouse scope → user preference → working context (`PRD 01 §0.3.3`). The client may apply a **user-personal arrangement** (widget position, column order, dock size) locally and persist it, but may not widen what the profile grants. If a user's personal arrangement references something the profile no longer grants, the item is removed quietly and a one-line notice explains why.

**Two workspace modes, one state.** Guided and Power are presentation presets over the same route tree, the same components and the same state (`PRD 01 §6.8`). Concretely:

| Concern | Guided | Power | Invariant |
| --- | --- | --- | --- |
| Route tree | identical | identical | mode never changes a URL |
| Tab strip | single working set | unlimited tabs, pin, group, auto-archive | open records survive a mode switch |
| Docks | right dock, simplified | right + bottom, resizable, collapsible | dock state is per user per mode |
| Density | comfortable | compact | density is a token, not a layout fork |
| Guidance | step prompts, explanatory copy, `FlowCompanionBar` | command palette, shortcut hints | capability parity in both |
| Actions | one primary + short secondary group | full toolbar + shortcuts | the primary action is the same action |

Guided mode is the default for counter, warehouse and field profiles; Power mode is the default for owner, accountant and branch-manager profiles. A profile states which modes are permitted and whether the user may switch. **A mode switch is instant and lossless** — the same components re-render with different chrome, so there is no second implementation to keep in sync and no "feature missing from Guided" class of defect.

**Guidance as a behaviour, not a theme feature.** Guidance renders from the same module-intelligence source that powers the business story, so a screen never tells a guided story in one mode and a raw table in the other. The three guided elements are: a **next-step prompt** (one sentence and one button), a **process chain** showing where the record sits, and **progressive disclosure** of secondary fields behind "show more". None of them may invent a stage or a step (`PRD 01 §6.1`, never lie to the user).

**The client is forbidden to evaluate business rules.** Price, tax, credit, approval requirement, stock availability, AI autonomy, field visibility and terminology arrive resolved from the API (`PRD 02 §6.10`). A component that contains a threshold, a percentage cap, a limit or a jurisdiction rule is a defect, including in offline mode: the offline client evaluates only the **last server-signed policy** it received, and when that policy is older than its signed expiry it degrades to draft-only rather than guessing.

**Terminology.** Every user-facing noun comes from the terminology set; no component hardcodes "Supplier", "Stock" or "Purchase Order" as a literal (`PRD 01 §7.40`). Length variants are chosen by context — `PO` in a compact tab, `Purchase Order` in a heading — from a declared variant map, not by ad-hoc abbreviation in a component.

**The AI slot.** Every operational screen reserves one declarative slot for agent insight: in Power mode inside the right dock, in Guided mode inline beneath the business story, on mobile as an expandable sheet. The slot renders only when an agent has a real, sourced insight — an empty slot renders nothing at all, never a placeholder. The component is the same across all surfaces; the agent and the autonomy level come from the profile and the server.

**Explainability of adaptation.** When the interface changes because of the working context (a receiving screen highlighted because a GRN is open, a credit warning appearing because the selected customer is at limit), a small, dismissible affordance says why, in plain words. Adaptation that cannot explain itself is not permitted.

**Screens.** `SCR-SET-EXPERIENCE`, `SCR-SET-EXPERIENCE-PROFILE`, `SCR-SET-EXPERIENCE-PREVIEW`, `SCR-SET-EXPERIENCE-ASSIGN`, `SCR-CONFIG-STUDIO`, `SCR-CONFIG-EXPERIENCE`.

**Identifiers.** FR-EXP-11 to FR-EXP-20, FR-SHELL-01 to FR-SHELL-08; decisions D-93, D-94, D-96, D-98.

**Example — a cashier's session, from profile to pixel.** The server resolves the *Cashier — Main Branch* profile: surface POS only, landing route `/pos`, Guided mode locked, density compact, terminology *Stock*, AI ceiling *Suggest*, cost and margin fields absent from the payload. The shell renders a single working set, a right dock with the customer's credit position, and one primary action per state. When the cashier switches a held bill to a second one, the same components re-render — no navigation, no lost draft. If the owner later enables *Power* for this profile, the cashier gains tabs and shortcuts and loses nothing, because the components were always the same components.

---

## Part 5 — Tables: the TanStack Table conventions

The table is the main instrument of an ERP. These conventions are mandatory and apply to every table in every surface.

| Concern | Requirement |
| --- | --- |
| Column sizing | resizable, persisted per user per table, with a reset |
| Pinning | pin left or right, with a shadow boundary and persisted state |
| Ordering | drag to reorder, persisted; the identifier column cannot be hidden |
| Visibility | a column manager with search, saved as a view; permission-hidden columns are absent, not disabled |
| Filtering | a filter bar with typed operators per column type; server-side for large sets |
| Sorting | multi-column where useful; server-side; only indexed columns offered |
| Grouping | group by any scalar column with an expandable summary row |
| Expansion | a row expands to a detail panel without losing the row's context |
| Selection | row and range selection with a bulk bar that names the count and the action |
| Inline edit | permissioned, validated, saved per cell with an inline error on failure |
| Bulk edit | a previewed change set with a count, an undo window and a rollback for money-affecting fields |
| Clipboard | copy as displayed, or as exported values, declared per table |
| Import | column mapper, dry run, per-row error report, never a silent partial import |
| Export | current view or full set, permissioned, recorded in the audit |
| Saved views | a named set of columns, filters, sorting, grouping and density, shareable |
| Density | compact, standard, comfortable, persisted |
| Scale | server-side pagination plus row virtualisation; no table renders more than the viewport needs |
| States | loading skeleton, empty with a route forward, error with retry, offline with cached data label, permission-denied |
| Accessibility | a real table semantic where possible, row and column headers, keyboard navigation, a caption |
| Totals | an aggregate footer that states what it aggregates and over which rows |

**Example — the low-stock table, used properly.** A warehouse manager opens Stock, filters to "Low stock at Main Branch",
hides the cost column because the role does not permit it, pins the product code, groups by category, and saves the result
as "Low stock — Main". The next morning the saved view opens with the same columns, filters, grouping and density. Twelve
rows show; the footer says "12 products, 38 units below reorder level" and states that it aggregates the filtered rows,
not the whole catalogue. She selects all twelve and starts a replenishment draft; the bulk bar names the count and the
action before anything changes, and the resulting draft is a preview she can adjust.

**Example — the import that refuses to guess.** A product import file has forty rows. The mapper accepts the columns, the
dry run reports thirty-one creates, six updates and three rejections: two rows have no unit and one has a duplicate code.
Nothing is written until the manager fixes the three rows or explicitly skips them, and the final report names each row
and its reason. A partial import that silently succeeded for thirty-seven rows and failed for three is not a permitted
outcome.

---

## Part 5a — Disclosure and responsive transformation: what every block does

Two of the owner's recurring complaints live here: blocks that cannot be put away, and views that break on a phone. `Part 5` governs tables, `Part 6` governs forms, and neither covered the container around them. This part does, and it applies to **every block, card, section and panel in every surface**.

### 5a.1 The disclosure primitive (`FR-UX-01`)

Every collapsible container is the same component with the same behaviour. No screen invents its own.

| Concern | Requirement |
| --- | --- |
| Affordance | a chevron in the block header, **`▾` when expanded and `▸` when collapsed**, with the block title as the accessible name and `aria-expanded` on the control |
| Hit area | the whole header row toggles, not only the chevron; minimum 44×44 CSS px on touch (`UX-007` §1a.9.8 floor) |
| Indicator states | expanded `▾` · collapsed `▸` · **a collapsed block with unseen change shows `▸` plus a count badge** — a user must never miss an update because they put the block away |
| Memory | the state persists per user, per surface, per block, across sessions and devices; a saved view records it |
| Keyboard | `Enter`/`Space` toggles; `Home`/`End` jump between block headers; focus never leaves the screen |
| Motion | expand/collapse is a height transition under 200 ms; `prefers-reduced-motion` removes it entirely |
| Print | **a collapsed block prints expanded by default**, with an option to print as displayed — a printed document must never lose a section because someone collapsed it on screen |
| Nested blocks | one level of nesting is permitted; a nested collapse never moves its parent's header |
| Deep link | a link to an anchor inside a collapsed block **expands it automatically** |
| Empty block | renders collapsed with the honest empty state visible in the header — never a mystery chevron hiding nothing |
| Title | the header states **what is inside and how much**: "Lines (12)" not "Lines" |

### 5a.1a What exists in the code today (measured 2026-11-27)

This Part is a **contract to build to**, not a description of the current build. The measured state, so nobody mistakes specification for implementation:

| Thing | State in `src/` | Consequence for the enhancement work |
| --- | --- | --- |
| A shared disclosure component | **does not exist.** `aria-expanded` is used ad hoc in `IdeShell.tsx`, `DataAwareTable.tsx`, `EnterpriseUi.tsx` and `EnterpriseIntelligenceBanner.tsx`, each with its own behaviour | build the primitive once, then replace the four ad-hoc uses |
| Table → card transformation | **does not exist.** Tables rely on horizontal scroll | every table is a candidate; the pattern must exist before the sweep |
| Labelled identifier rendering | **partial.** `BdiCode`, `CopyableValue`, `EntityLink` exist in the design system but are not applied consistently | a lint-style sweep, not a redesign |
| Every block collapsible | **does not exist** as a rule | the largest single change; it touches every screen |
| Responsive breakpoint audit | **not evidenced.** `§7.3` item 6 required it; no test suite proves it | the audit comes before the fix, or the fix cannot be verified |

**The order this implies.** Primitive → pattern → sweep → verify. Not the reverse: applying an unshared pattern across screens is how the current inconsistency was produced.

### 5a.2 What must never collapse

A collapse control is a way to get something out of the way. It must never be a way to hide the truth. The following are **always visible and have no collapse control**:

1. **The exception panel** when it is non-empty — an exception a user collapsed is an exception they will not act on (`AUD-009` §5.2 element 2).
2. **The next best action** — one dominant action, always present.
3. **The offline, stale and sync state indicator.**
4. **A validation error summary** while errors exist.
5. **A permission-denied or unavailable-capability notice** with its reason.
6. **The active form's required fields** in the step being completed.
7. **The unsaved-changes status bar** when the record is dirty (`UX-007` §1a.8).

**The rule.** A block may be collapsed only if collapsing it cannot cause an operator to complete a task wrongly. That is the test, and it is applied per block, not per screen.

### 5a.3 The responsive transformation table (`FR-UX-02`)

`§7.3` item 6 already required no horizontal overflow at 360, 768, 1024, 1280, 1440 and 1920 px. It never said **what each element becomes**. It does now. These are the only permitted transformations — a screen does not invent a different one.

| Element | ≥ 1024 px (desktop) | 768–1023 px (tablet) | < 768 px (mobile, incl. 360) |
| --- | --- | --- | --- |
| **Data table** | full grid, pinned columns, resizable | full grid; secondary columns hidden behind the column manager; horizontal scroll **inside the table only**, never the page | **card list**: each row becomes a card whose title is the identifier column, whose first three columns are the summary, whose remainder sits behind the card's own disclosure; sorting and filtering move to a sheet; **the page itself never scrolls horizontally** |
| **Form** | 3-column grid | 2-column grid | **single column**, one field per row, labels above fields, sticky submit bar at the foot above the safe area |
| **KPI strip** | 4–5 across | 3 across | 2 across, then 1 below 400 px |
| **Right dock / side panel** | docked | docked, narrower | **full-height sheet** entered from the record, dismissed by swipe-back and `Escape` |
| **Left navigation** | rail, expanded or icon-only | icon-only rail | **bottom tab bar** (5 destinations max) plus a "more" sheet; `MOBILE_PWA_STRATEGY` governs the bar |
| **Filter bar** | inline row of controls | inline, wrapped | **a single "Filters" button with an active-count badge**, opening a sheet |
| **Bulk action bar** | bottom bar | bottom bar | bottom sheet above the tab bar, naming the count and the action |
| **Modal dialog** | centred, max 720 px | centred | **full-screen sheet**, never a floating box that cannot fit |
| **Tabs** | horizontal tabs | horizontal tabs, scrollable | horizontal tabs, scrollable, **never a dropdown that hides which tab is active** |
| **Timeline / activity** | vertical list with time column | same | vertical list, time as a relative label above the event |
| **Chart** | full | full | full width, legend below, **no horizontal scroll**, no clipped axis labels |
| **Print preview** | inline | inline | summary only, with "print from a larger screen" stated where a document cannot be faithfully previewed |

**Three rules that make the table usable.**

1. **The page never scrolls horizontally at any width.** A horizontal scrollbar on the page is a defect, not a compromise.
2. **The identifier column is always the card title on mobile** and is never the first thing pushed off-screen.
3. **A hidden column is never a lost capability.** What the desktop shows in a column, the mobile card shows behind its disclosure or in the detail sheet.

### 5a.4 Labelled values (`FR-UX-03`)

A value without a label is ambiguous, and an ambiguous number in an ERP is a wrong number. `§7.3` item 2 covered **form fields**. This covers **rendered values** wherever they appear — tables, cards, chips, tooltips, printed documents, AI answers, notifications and exports.

| Rule | Requirement |
| --- | --- |
| Identifier values | always carry their type prefix: **`SKU #123456789`**, `Invoice #INV-0417`, `PO #PO-0912`, `GRN #GRN-0033`, `Customer #CUS-118`. Never a bare numeral in a cell, a chip or an AI answer |
| Ambiguous numerals | a number that could be mistaken for another quantity carries its unit or its meaning: `12 pcs`, `PKR 4,500`, `30 days`, `18%`, `2.5 kg` |
| Copy behaviour | copying a labelled value copies the **value only**, not the prefix — the prefix is display, not data (`Part 5` clipboard rule) |
| Tooltip | hovering or long-pressing a labelled identifier shows the full record name and a link to it |
| Screen readers | the accessible name is the full labelled form; the prefix is not decorative text to be skipped |
| Truncation | a long identifier truncates in the middle with the head and tail preserved, never at the end only, and the full value is available on hover and in the detail view |
| AI answers | every number in an assistant answer carries its label and its citation (`§7.18.4`) |
| Printed documents | the same rule applies on paper — a printed line shows `SKU #` and never a naked code |
| Three languages | the prefix is a translated resource, not a hardcoded English string (`Part 21`) |

**The test.** Hand a screenshot to someone who has not seen the screen and ask what each number means. If they cannot answer from the screen alone, the label is missing.

---

## Part 6 — Forms and validation

| Concern | Requirement |
| --- | --- |
| Schema | forms are described by a schema generated from the contract, so validation cannot drift |
| Conditional fields | visibility, requirement and enabled state driven by declared conditions, evaluated by the same engine on the server |
| Dependent choices | a choice list that depends on another field loads options server-side, shows a loading state and clears stale values |
| Repeatable groups | add, remove, reorder and collapse line groups with stable identity so validation messages do not jump |
| Defaults | from tenant settings, then user preference, then branch; the source is shown in a tooltip |
| Inline validation | on blur for format, on submit for rules, never on every keystroke |
| Error summary | a form-level summary that links to the first error, with a count |
| Auto-save | drafts save locally, and a restored draft is announced with its age and a discard action |
| Upload | drag, paste, camera, crop, progress, retry, and a preview before commit |
| Permission control | a field the user cannot write is shown read-only with the reason, or hidden if its existence is sensitive |
| Unsaved changes | navigation away prompts, and the prompt names the record |
| Money and quantity | a numeric input with the unit and currency shown, no locale ambiguity, and a decimal separator that follows the locale |

**Example — a form that changes with the answer.** A customer form asks for a customer type. Choosing "Credit" reveals the
credit limit, credit days and approval threshold; choosing "Cash" hides them and clears any value that was entered, after
asking whether to discard it. Choosing a country loads its provinces from the server, shows a loading state in the select,
and clears a stale province if the country changes. Changing the assigned salesperson does not clear the address. A field
the user may read but not write is shown read-only with the reason "set by the credit controller", not as a disabled box
with no explanation.

**Example — the draft that survives a dead battery.** A purchase order is half entered on a tablet when the battery dies.
On reopening, the form restores the draft and says "Draft from 14:32 today — restored", with a discard action. The draft
is local, so it is labelled as unsaved-to-server until it is submitted. On submit, a validation summary names the two
missing fields and links to them. If the connection drops during submit, the page does not pretend success: it says the
draft is saved locally and will be submitted when the connection returns.

---

## Part 7 — Screens

### 7.1 The inventory

195 screens in the build brief (143 original plus 52 added in v3.2), plus the 29 configuration, experience, AI-control and routing screens specified in §7.6, each with a route, roles, required content, endpoints and priority, generated into
Appendix A so it cannot drift. Revision 3.1 adds the channel, pricing, tracking, provider and quota screens named in the
Parts 7.21 to 7.24 of the Comprehensive PRD, and Revision 3.2 adds the domain, SLA, white-label, AI governance, currency widget, lock/device-trust, workflow, Vendor Commerce Ecosystem, browser extension, PWA, mobile, RMA return and abandoned cart screens listed in §7.5.1.

### 7.2 The eight build waves

| Wave | Screens | Theme |
| --- | --- | --- |
| W01 | shell, authentication, installation | the frame everything sits in |
| W02 | counter and POS | the fastest path in the product |
| W03 | catalogue | the data the whole system depends on |
| W04 | inventory and warehouse | stock truth |
| W05 | purchasing | inbound goods |
| W06 | customers, orders and demand | the commercial relationship |
| W07 | sales, payments and finance | money in and out |
| W08 | reports, print and documents | output and insight |

Beyond the eight waves the same specification covers growth, messaging, AI, settings, security, platform and the revision
3.1 additions.

### 7.3 What "a finished screen" means

A screen is finished when all of the following are true:

1. Every state exists: loading, empty, error, offline, stale, permission-denied, read-only.
2. Every field has a label, a unit where relevant, a validation rule and an accessible name.
3. Every action has a permission check, a confirmation where destructive, and a result message.
4. Every list is scoped, paginated, sortable, filterable and exportable where the data allows.
5. Every number that is computed can explain itself.
6. The layout is verified at 360, 768, 1024, 1280, 1440 and 1920 px with no truncation and no horizontal overflow.
7. Keyboard-only operation is complete, including focus order and visible focus.
8. Urdu and English both render without layout breakage; RTL mirrors correctly.
9. The offline behaviour is the declared one for the module, and the UI states it.
10. The screen is covered by a Playwright test for its primary journey and its primary failure path.

**Example — judging a screen finished.** A purchase order detail screen is presented for review. The reviewer applies
the standard in 7.3 and finds three failures: the supplier's outstanding balance has no age label (so it may be a day or
a week old), the "approve" action is hidden rather than disabled with the reason, and a validation message is a
concatenated string that breaks in Urdu. The screen is not accepted. Nothing about its appearance is discussed until
those three are fixed, because they are the difference between a screen that works and a screen that lies.

### 7.4 The revision 3.1 screens in outline

| Screen | Purpose |
| --- | --- |
| Channel list and health | every channel, its state, last push and pull, item errors, token age |
| Channel setup wizard | credentials, test, mapping, publication rules, poll interval |
| Channel mapping | categories and attributes to the channel's taxonomy, with an unmapped queue |
| Channel listings | per-item push status with a retry |
| Channel order inbox | imported orders, conflicts, accept or reject |
| Channel dead letters | failed jobs with replay |
| Product channel prices | the per-marketplace matrix on the product, with the derivation shown |
| Price lists, tiers, contracts | the rule authoring screens |
| Promotion builder and preview | rules with a live preview against real items |
| Price trace viewer | the explanation of any line's price |
| Reprice job | preview, apply, roll back |
| Live map, trail, route comparison | tracking surfaces |
| Geofence editor | draw and configure a fence |
| Visit proof | the timeline of a visit |
| Providers, keys, quotas | the integration registry and its ledger |
| Consent register | who consented, to which notice version |
| Tracking settings | capture policy, retention, visibility |

### 7.5 Screen-level rules specific to revision 3.1

- The live map states its refresh interval and never implies streaming.
- A stale subject is drawn as stale with an age badge.
- A channel screen states, in plain words, what the channel can and cannot do — including that Meta is a catalogue feed
  and that OLX needs an approved partner account.
- The quota screen states the allowance, the consumption, the threshold and what happens at exhaustion.
- The consent register shows the notice text as it was at consent time, not the current text.

### 7.5.1 The revision 3.2 screens in outline

| Screen | Purpose |
| --- | --- |
| Domain list and health | every custom domain, its state, DNS records, SSL status |
| Domain add and verify | add a custom domain, generate DNS records, verify ownership |
| DNS configuration | view and manage DNS records for a domain |
| SSL management | view and manage SSL certificates for a domain |
| Domain health | 30-day health timeline, DNS resolution, SSL and routing status alerts |
| SLA policies | SLA policy builder with durations, calendars, escalation |
| SLA monitor | live SLA status across all time-bound promises |
| White-label settings | custom branding, logo, colours, PWA name, email domain |
| OEM package (future) | full OEM configuration (custom domain, support contact, legal entity, ToS, privacy policy; future) |
| AI governance | AI autonomy levels per role and per task class |
| AI autonomy matrix | visual matrix of AI permissions per role |
| Currency widget settings | enable/disable currencies, set FX source, reorder |
| Security & screen lock | PIN, biometric, lock timeout, event-based locks, custom rules |
| Device trust | device trust rules, known devices, new device challenges |
| Workflow builder | visual workflow builder with sequential, parallel, conditional steps |
| Workflow rules | workflow rules and escalation |
| Workflow monitor | live workflow status across all workflows |
| Vendor portal builder | dynamic vendor portal section builder |
| Vendor permissions matrix | vendor permissions per vendor, group, type, category, country, plan |
| Inventory ownership framework | three-way ownership (physical, financial, fulfilment) |
| Fulfilment engine | fulfilment model selection and rule-based routing |
| Vendor warehouse visibility | vendor view of stock, reserved, available, in transit, etc. |
| Vendor product governance | per-vendor control of product create/edit/publish/delete |
| Vendor pricing control | vendor pricing rules (cost plus, margin, markup, etc.) |
| Vendor customer access control | per-vendor control of customer data visibility |
| Vendor communications hub | vendor chat, WhatsApp, SMS, email, tickets |
| Vendor settlement engine | vendor settlements with ten fee types |
| Vendor performance center | vendor SLA, cancellation rate, defect rate, etc. |
| Vendor AI copilot | vendor AI with permission-gated capabilities |
| Vendor app builder | vendor mobile app feature selector |
| Vendor compliance center | vendor KYC, tax certificates, licenses, expiry tracking |
| Vendor marketplace control tower | owner dashboard for vendor ecosystem |
| Vendor policy engine | visual policy builder for vendor rules |
| Extension product capture | browser extension product capture |
| Extension price monitoring | browser extension price monitoring |
| Extension quick actions | browser extension quick ERP actions |
| Extension AI assistant | browser extension AI assistant |
| PWA control center | PWA install, update, sync, storage status |
| Background sync center | pending sync, failed sync, last sync, conflicts |
| Device capability center | camera, GPS, notifications, biometrics, NFC, Bluetooth |
| Offline command center | outbox, drafts, failed uploads, conflicts, replay queue |
| Mobile dashboard | role-aware mobile dashboard |
| Mobile quick actions | mobile quick actions (sale, purchase, product, etc.) |
| Mobile scan center | mobile barcode, QR, OCR, document scanning |
| Mobile inbox | mobile tasks, approvals, notifications, AI suggestions |
| Mobile AI assistant | mobile AI assistant |
| Mobile device security | mobile PIN, biometrics, device trust |
| Returns RMA center | Amazon-style RMA workflow |
| Return inspection | return inspection with photos and condition grading |
| Return disposition | return disposition (restock/refurbish/quarantine/destroy/return-to-vendor) |
| Customer self-service returns | customer-initiated returns from the storefront |
| Abandoned cart recovery | AI-driven abandoned cart recovery sequences |

### 7.6 Screens added in v3.2.1 and v3.2.2 — the configuration, experience, AI-control and routing family

**Registration status (2026-11-27).** These **29** screens are fully specified here and **none appears in `src/design-system/registry/screensRegistry.ts`**. They are therefore invisible to every completeness count in the repository. Registering them is tracked as `AUD-009` §6, phase `P0b`.

Twenty-nine screens make the Configuration Principle (`PRD 01 §0.3.1`, `§0.3.2`, `§0.3.3`) and the AI Control Centre (`PRD 01 §7.18.6`) real in the interface. They are the surface through which an owner runs the business without a developer, and their quality is what makes the platform resellable without maintaining forks.

**Added in v3.2.2 and v3.2.3 — three screens the 26 did not cover.** These are the only three new registrations here; `SCR-SET-OFFLINE`, `SCR-SET-CUSTOM` and `SCR-SET-CONFIG` were already specified in the settings family below and in `PRD 01 §7.26`, and are unchanged.

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| `SCR-CONFIG-PRESET` | **Preset library** | `/admin/configuration/presets` | OW | The installable preset packages with version, industry and signature; **preview the full effect before installing** — which settings change, which of the owner's own overrides survive, by count; conflicts refused with both package names; install, upgrade, roll back; and for every setting a preset wrote, the preset and version that wrote it plus a one-click override (`PRD 02 §0.12.14`) | P1 |
| `SCR-AUTH-WORKSPACE` | **Workspace choice after sign-in** | `/login/workspace` | All | The roles and workspaces resolved *after* authentication, each with its branch scope and business; a single entitlement lands directly with no interstitial; several entitlements are chosen here and remembered; a customer-and-supplier sees both; returning to the public site is offered from here and from every header (`PRD 01 §1.2.1` rules 6–7, `FR-AUTH-01`–`04`) | P0 |
| `SCR-UX-LAYOUT` | **Layout configurator** | `/admin/configuration/layout` | OW, MG | Rearrange navigation, panels, blocks and action sets per role and per surface **without code**: reorder, hide-with-reason, rename in three languages, set defaults and the block disclosure state each role starts with; preview as a role; publish as a version with rollback; the capabilities a theme ships stay installed and switchable (`ADR-010` §5, `GOV-009 §6a` navigation/panel/action keys) | P1 |

**The Business Configuration Studio (`SCR-CONFIG-*`)** — one surface, six sections, each a section with tabs, never one long scroll.

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| `SCR-CONFIG-STUDIO` | Configuration home | `/admin/configuration` | OW | Six sections with a one-line description and a live count of changes in draft; recent changes with actor and time; a search across every setting by the words a user would use, not the technical key; a "what changed recently and why" digest | P0 |
| `SCR-CONFIG-IDENTITY` | Business identity | `/admin/configuration/identity` | OW | Legal and trading names in three languages, logos, branding and colours, document watermark, custom domain, locale defaults, with a live preview of a receipt and an A4 invoice | P0 |
| `SCR-CONFIG-EXPERIENCE` | Experience profiles | `/admin/configuration/experience` | OW | The seven default profiles plus any custom ones; per profile the surfaces, landing route, widget set and arrangement, default columns, density, terminology set, permitted workspace modes and AI ceiling; a live side-by-side preview of two profiles | P0 |
| `SCR-CONFIG-EXPERIENCE-PREVIEW` | Profile preview | `/admin/configuration/experience/preview` | OW | A rendered shell of the chosen profile at desktop and mobile width, showing exactly what that role will see, with any hidden-by-permission item named as hidden rather than omitted silently | P0 |
| `SCR-CONFIG-EXPERIENCE-ASSIGN` | Profile assignment | `/admin/configuration/experience/assign` | OW | Roles and users against profiles; who is affected by a change and how many; bulk assignment; the override a user may hold over their role profile | P1 |
| `SCR-CONFIG-PROCESS` | Processes and policies | `/admin/configuration/process` | OW | Workflows, approval chains and thresholds, credit and stock policies, SLA targets, escalation rules, document numbering; each with current value, the level that supplied it and the default it overrides | P0 |
| `SCR-CONFIG-PEOPLE` | People and access | `/admin/configuration/people` | OW | Users, roles, the permission matrix, field-level visibility, device and lock policy, and the permission simulator answering "what can this person actually do, and where" | P0 |
| `SCR-CONFIG-AI` | AI Control Centre | `/admin/configuration/ai` | OW | The nine agents with activation, autonomy per role and task class, approval requirements, value and frequency limits, permissions, budget, notifications, activity and outcome reporting (`PRD 01 §7.18.6`) | P0 |
| `SCR-CONFIG-PLATFORM` | Platform and modules | `/admin/configuration/platform` | OW | Capabilities and modules enabled, jurisdictions and obligation rule sets, integrations and providers, print templates, language packs, currency, backup and continuity | P1 |
| `SCR-CONFIG-PREVIEW` | Impact preview | `/admin/configuration/preview` | OW | Before publishing: which screens, documents, roles and records change; an affected-record count; a rendered before/after of the most affected screen and document; the plain-language sentence stating what the owner is about to change | P0 |
| `SCR-CONFIG-VERSIONS` | Versions and rollback | `/admin/configuration/versions` | OW | Every change as a version with actor, timestamp, before and after; scheduled future changes; rollback as a new version; a diff view; export | P0 |
| `SCR-CONFIG-PRECEDENCE` | Precedence explorer | `/admin/configuration/precedence` | OW, MG | For any setting: the seven levels, the value at each, the level currently winning, and why; used to answer "why is this number what it is" without asking a developer | P1 |
| `SCR-SET-NAV` | Menu, terminology and columns | `/app/settings/navigation` | OW | Reorder, group, rename and hide menu entries; terminology overrides; default landing per role; default columns per role; a live preview of the resulting navigation | P1 |
| `SCR-SET-THEME` | Workspace modes and skins | `/app/settings/appearance` | OW, MG | Guided and Power mode availability per role, density and typography presets, skin selection, dark mode default, with a live preview | P1 |
| `SCR-CONFIG-PRESET` | **Preset library** | `/admin/configuration/presets` | OW | The installable preset packages with version, industry and signature; **preview the full effect before installing** (which settings change, which of the owner's own overrides survive, by count); conflicts refused with both package names; install, upgrade, roll back; and for every setting a preset wrote, the preset and version that wrote it plus a one-click override (`PRD 02 §0.12.14`) | P1 |
| `SCR-AUTH-WORKSPACE` | **Workspace choice after sign-in** | `/login/workspace` | All | The roles and workspaces resolved *after* authentication, each with the branch scope and the business it belongs to; a single entitlement lands directly with no interstitial; several entitlements are chosen here and remembered; a customer-and-supplier sees both; and **returning to the public site is offered from here and from every header** (`PRD 01 §1.2.1` rules 6-7, `FR-AUTH-01`-`04`) | P0 |
| `SCR-UX-LAYOUT` | **Layout configurator** | `/admin/configuration/layout` | OW, MG | Rearrange navigation, panels, blocks and action sets per role and per surface **without code**: reorder, hide-with-reason, rename in three languages, set defaults and the collapse state each role starts with; preview as a role; publish as a version with rollback; the capabilities a theme ships stay installed and switchable (`ADR-010` §5, `GOV-009 §6a` navigation/panel/action keys) | P1 |

**The AI screens visible to ordinary users (`SCR-AI-*`)** — the Control Centre governs; these are where a user meets the agents in their work.

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| `SCR-AI-SLOT` | Agent insight slot (component) | inline on every operational screen | all | One sourced insight with a one-sentence reason, the records it read, one primary action that opens a draft, and a dismiss; renders nothing at all when no actionable insight exists | P0 |
| `SCR-AI-PANEL` | Assist panel | right dock / bottom sheet | all | The same slot expanded: the reasoning, the cited records, the autonomy level in force, and the boundary statement of what the assistant can see | P0 |
| `SCR-AI-REVIEW` | Recommendation review | `/app/ai/recommendations` | MG, OW | Recommendations awaiting a human, grouped by module; accept, edit or reject with a reason; outcome recorded against the agent | P1 |
| `SCR-AI-ACTIVITY` | Agent activity | `/admin/configuration/ai/activity` | OW | Append-only log of every agent recommendation, the human decision, and the business effect; exportable | P1 |
| `SCR-AI-OUTCOMES` | Agent outcomes | `/admin/configuration/ai/outcomes` | OW | Per agent: recommendations made, accepted, rejected, and what changed — the loop that shows whether an agent is earning its place | P1 |
| `SCR-AI-LIMITS` | Agent limits | `/admin/configuration/ai/limits` | OW | Value, quantity and frequency ceilings per agent with a plain-language consequence, and the refusal message a user will see when a limit is hit | P1 |

**Rules these screens obey, without exception.** Every setting shows its current value, the precedence level that supplied it, and the default it overrides. Every setting explains itself in plain words and states its consequence in one sentence. Nothing publishes without a preview. Nothing publishes that would weaken an invariant, and the refusal names the invariant. Every change is reversible and attributed. No screen in this family is a code editor, a rule-expression language or a raw key-value grid.

---

## Part 8 — Offline, PWA and the update lifecycle

### 8.1 What the client does offline

| Layer | Behaviour |
| --- | --- |
| Reference data | catalogue, price lists, tax codes, units, customers for the user's scope, cached with version tags |
| Transactions | created locally, stored in the outbox, shown as pending, visible in the operational dock |
| Reads | served from the local store with an age label; a stale read says how stale |
| Writes the module forbids offline | blocked with a specific explanation, not a generic error |
| Conflict outcome | a plain-language explanation, both values, and a default resolution that the user confirms |

### 8.2 The outbox in the client

Every mutating action writes an outbox record with an identity, a type, a payload, dependencies and an idempotency key
before the user is told it succeeded. The UI reads the outbox for display, so a pending sale looks pending rather than
lost. A permanent failure is surfaced with the server's code and a path to support.

**Example — a two-hour outage, seen by three people.** The fibre link at the branch fails at 11:05 and returns at 13:10.

- **The cashier** keeps selling. Each bill is written to the device store and the outbox before the receipt prints, so the
  receipt is a promise the device has already kept. The badge shows 46 queued bills. Nothing on the screen says "error".
- **The branch manager** sees, in the operational dock, that this device has queued 46 operations, that none has failed,
  and that the last successful contact was at 11:04. She can see the queued bills themselves, not just a count.
- **The owner**, from home, sees the branch is online in the sense that matters: it is trading. He sees a staleness age on
  every figure sourced from the server, and he does not see a red banner implying money is being lost.

When the link returns, the outbox drains in order, the server deduplicates by operation identifier, and the manager's
count falls to zero. If two of the 46 were deliveries that a second device also recorded, the conflict surfaces exactly
once, to the person who can resolve it, with both values shown.

### 8.3 Installability

- Detect the platform: where the browser supports an install prompt, offer it non-intrusively after a meaningful action;
  where it does not, show instructions for the platform, specifically the iOS share-sheet path.
- Never assume a universal prompt, and never nag.
- Show install state, and offer an uninstall explanation rather than an uninstall button the platform cannot honour.

### 8.4 Update lifecycle

| Event | Behaviour |
| --- | --- |
| New version detected | a quiet indicator, with the details available |
| User chooses update now | unsaved drafts are preserved as drafts, the outbox is preserved, and the update applies at a safe point |
| User chooses later | the update waits, and the notice does not repeat more than once per session |
| A security update | the update is forced after the queued work has flushed, with a countdown and an explanation |
| Version mismatch between client and contract | the client states it must update and blocks only the operations the new contract removed |

The rule that governs this part: **an update must never destroy queued work**. That is why the outbox is durable and why
the update flow is specified in the frontend rather than left to the deploy process.

### 8.5 Mobile-native feel

Bottom navigation on phones, sheet patterns for detail, swipe actions only where they do not conflict with system
gestures, haptics where the platform supports them, large targets, and no hover-dependent affordance anywhere.

---

## Part 9 — Accessibility, literacy and language

| Requirement | Detail |
| --- | --- |
| WCAG 2.2 AA | automated axe checks in the pipeline plus a manual audit per wave |
| Focus | visible, not obscured by sticky headers or docks, with a logical order |
| Targets | 44 by 44 px minimum on touch |
| Contrast | token pairs verified per theme at build time |
| Motion | reduced-motion honoured; no meaning carried by animation alone |
| Screen reader | landmarks per region, live regions for async results, a caption on every table, a name on every control |
| Keyboard | every action reachable, shortcuts documented and discoverable |
| Low literacy | icon plus short label, plain-language mode, numerals and currency formatted, no idiom in a transactional path |
| Language | Urdu and English complete; RTL mirrored per locale; no concatenated strings; plurals resolved |
| Voice | dictation for search and quantity with a confirmation before commit |
| Error text | states what happened, what to do, and, where relevant, the code for support |

---

## Part 10 — Permissions in the interface

- The contract publishes the permission set; the client mirrors it for helpfulness and never relies on it for security.
- Three presentations, chosen deliberately per case: hidden (the existence is sensitive), disabled with the permission
  named (the user should know to ask), or present but read-only (the user can see but not change).
- Field-level policy hides or masks fields in forms, tables, detail panels, exports and aggregates.
- A permission change during a session invalidates the cached permission set on the next request and the UI reflects it
  within one navigation.
- Impersonation is always visible: a persistent banner, the impersonated identity, and an exit action.

---

## Part 11 — Backend integration

| Concern | Rule |
| --- | --- |
| Client | generated from the OpenAPI contract, with Zod validators derived from the same schemas |
| Errors | mapped to user-facing messages by code, never by string matching; unknown codes fall back to a generic message with the code shown |
| Optimistic updates | only where the server operation is idempotent and the failure is recoverable; the rollback is visible |
| Invalidation | targeted by entity and scope, never a blanket refetch |
| Retries | query retries with backoff; mutations retry only where idempotency is guaranteed |
| Polling | conditional requests with `If-None-Match`; the interval is adaptive to the last change rate |
| Long operations | the client starts a job, polls or streams progress, and survives a reload by resuming from the job identifier |
| Contract drift | a contract version mismatch is detected at load and reported rather than producing a silent misrender |
| Offline detection | network state is not trusted alone; a lightweight health check decides, and a failed request marks the client offline with evidence |

---

## Part 12 — Performance budgets

| Budget | Target |
| --- | --- |
| First contentful paint, cold, mid-range Android over 4G | under 2.5 s |
| Warm navigation between screens | under 400 ms perceived |
| Interaction to next paint on a table edit | under 200 ms |
| Screen bundle weight, initial route | under the configured budget per surface, enforced in CI |
| Memory ceiling on a 100,000-row table | stays flat thanks to virtualisation |
| POS keystroke to cart line | under 100 ms local |
| Offline sale commit | under 150 ms |
| Chart render on 10,000 points | under 300 ms with downsampling |

Techniques that are required rather than optional: route-level code splitting, per-surface entry bundles, image
lazy-loading with explicit dimensions, font subsetting for Urdu and Latin, virtualised lists, memoised derived data,
prefetch of the next likely route, and a service-worker cache strategy per asset class.

---

## Part 13 — Testing and delivery standard

### 13.1 Test layers

| Layer | Tool | What it covers |
| --- | --- | --- |
| Unit | Vitest 4 | pure functions, formatting, money and quantity, state machines |
| Component | Vitest with a DOM | states, accessibility names, keyboard interaction |
| Journey | Playwright 1.62 | each primary journey per wave, plus the primary failure path |
| Offline | Playwright with network control | offline sale, queue, reconnect, no duplicate |
| Visual | screenshot comparison per theme at six widths | no truncation, no overflow, alignment |
| Accessibility | axe plus manual audit | WCAG 2.2 AA |
| Contract | generated scenarios against a mock server | the client honours the contract |
| Performance | Lighthouse CI plus a bundle budget | the Part 12 budgets |

### 13.2 The six-width rule

Every finished screen is verified at 360, 768, 1024, 1280, 1440 and 1920 px. A screen that overflows, truncates text or
shrinks a target below the minimum at any width is not finished.

### 13.3 Deliverables per screen

A screen delivers: the route, the components, the states, the permissions, the validation, the offline behaviour, the
tests, the screenshot set and the entry in the screen inventory. The 195 screens are the authoring input; this document is
the standard the output is judged against.

---

## Part 14 — Interface findings and their resolution

The client requirements were reviewed the same way as the product's: every finding is either closed by a rule in this
document or scheduled as named work, and nothing is left as a silent assumption.

| ID | Finding | Status |
| --- | --- | --- |
| F-01 | Two earlier client proposals — a server-rendered bridge, and Vue 3 with Pinia — were evaluated and rejected (D-01, recorded as conflict XC-01). The state-management requirement they carried is met by TanStack Query plus Dexie | closed |
| F-02 | Five separate screen lists existed in the requirements. They are unioned into the 195-screen inventory (143 original plus 52 added in v3.2) with no screen dropped | closed, proven by Appendix A |
| F-03 | The prototype's service worker precaches a fixed asset list; the specification requires a per-asset cache strategy so an update cannot serve a stale shell | scheduled in the shell wave |
| F-04 | The revision 3.1 screens (channels, pricing, tracking, providers, quota) are additive: they do not yet exist as built routes | scheduled; each is listed in Appendix A with its required content and the operations it needs |

---

---

## Part 15 — Roles by surface

The matrix below is the **default** preset. Every cell is configurable per tenant, and the API is the authority; the
client mirrors it.

| Role | Main ERP | POS | Field Sales | Warehouse | Customer | Supplier | Driver | Messaging |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Owner / super admin | full | full | full | full | view | view | view | full |
| Tenant admin | full minus platform invariants | full | full | full | view | view | view | full |
| Branch manager | branch-scoped full | branch | branch | branch | - | - | - | branch |
| Accountant | finance, reports, read elsewhere | - | - | view | - | - | - | - |
| Auditor | read-only everywhere, including audit | read-only | - | read-only | - | - | - | read-only |
| Cashier | - | sell, hold, return, cash session | - | - | - | - | - | - |
| Senior cashier / counter supervisor | pricing view, approvals | all, plus void and discount approval | - | - | - | - | - | - |
| Salesman | own customers, own route | - | own route, orders, collections, consignment | stock view | - | - | - | own cases |
| Order taker | own orders | - | order entry | - | - | - | - | - |
| Recovery officer | receivables view | - | collections and promises | - | - | - | - | - |
| Storekeeper | stock, GRN, transfers, counts | - | - | all warehouse operations | - | - | - | - |
| Purchasing officer | catalogue read, purchasing full | - | - | view | - | supplier view | - | - |
| Marketing | campaigns, growth, reports | - | - | - | - | - | - | templates |
| Support agent | cases, customers read | - | - | - | - | - | - | full |
| Driver | - | - | - | - | - | - | own stops, proof | - |
| Customer (retail / wholesale / credit) | - | - | - | - | own orders, invoices, statements, demands | - | - | - |
| Supplier | - | - | - | - | - | own POs, invoices, confirmations | - | - |
| Platform operator | no tenant business data without a recorded, scoped authorisation | - | - | - | - | - | - | - |

### 15.1 Field-level defaults

Three fields are hidden from roles that do not need them, and the hiding is enforced in the API: **cost and margin** from
cashiers and salesmen, **other customers' balances** from everyone but finance and the owner, and **staff performance of
peers** from non-managers. The owner may grant any of them, and the grant is audited.

---

## Part 16 — Journeys, from the interface's point of view

Each of the eighteen journeys imposes specific interface obligations. This is what the frontend must deliver for each.

| Journey | Interface obligations |
| --- | --- |
| J-01 Counter sale | scanner-first entry, cart with inline quantity edit, one-key payment, receipt preview, change display, offline badge, post-success state with print or share |
| J-02 Demand to sale | demand creation from the product screen in two clicks, demand badge on the customer, demand panel in the POS at customer selection, promise date picker, arrival notification preview |
| J-03 Route order to delivery | one-hand order entry with the customer's price list, credit position visible, offline save, sync state per order, delivery board drag-and-drop |
| J-04 Outage | persistent offline badge, queue count, no dead buttons, deferred-action explanation, reconnect progress, per-item result |
| J-05 Pharmacy sale | prescription capture with camera, schedule indicator on the line, register fields inline, expiry warning, inspection view |
| J-06 Wholesale price | price shown with a trace affordance, tier and volume explanation, rejected-promotion explanation |
| J-07 Channel repricing | preview table with affected count and margin delta, apply with progress, rollback with a diff |
| J-08 Marketplace order | inbox with conflict markers, accept with one action, allocation screen, status timeline, flow-back confirmation |
| J-09 Salesman day | today list ordered by route, check-in with position, visit form, order shortcut, collection receipt, day-end summary the supervisor signs |
| J-10 Month end | period status banner, blockers list with links, valuation reconciliation report, tax summary with drill-through |
| J-11 Short delivery | GRN line with received-against-ordered, discrepancy panel, reason codes, supplier view of the same |
| J-12 Document extraction | capture, extraction review with per-field confidence, editable fields, confirm-to-create, original always visible |
| J-13 Campaign | segment builder with a consent count, exclusion preview, test send, schedule, attribution report |
| J-14 AI draft | proposal card showing exactly what will change, approve or edit, provenance, undo after execution |
| J-15 Failover | writer authority banner, restricted-operation notice, recovery progress, reconciliation result, conflict queue |
| J-16 Onboarding | country and jurisdiction selector, refused-capability explanation with the citation, verification task shown |
| J-17 Preset switch | preview of what changes, compatibility check, backup confirmation, rollback action |
| J-18 Customer scan-to-order | camera scan, product with the customer's own price, availability honesty, cart, credit option, tracking |

---

## Part 17 — State matrix, per screen type

Every screen type has the same state obligations. A screen that lacks one is unfinished.

| State | List screen | Detail screen | Form screen | POS | Map |
| --- | --- | --- | --- | --- | --- |
| Loading | skeleton rows, header stays | skeleton blocks | disabled submit with progress | instant local render | tiles with a spinner, markers absent |
| Empty | explanation plus a create action | "not found in your scope" with a route back | first-field focus | empty cart hint, shortcut list | "no active subjects" with a filter hint |
| Error | inline banner, retry, code | error card with correlation id | field-level plus a summary | the sale is preserved, error banner, retry | provider error with a fallback action |
| Offline | cached rows with age label | cached record with age label | local draft save, submit queues | full offline operation | last known positions, stale badge |
| Stale | age chip per row set | age chip plus refresh | warning on submit | last-sync time | per-subject age badge |
| Permission denied | the screen explains the missing permission | masked fields with a reason | read-only with the reason | the action is disabled with the reason | subjects outside scope are absent |
| Read-only | no bulk actions, no edit affordances | no edit, no delete | all fields read-only, submit hidden | sell-only mode stated | n/a |
| Bulk partial failure | per-row result list with retry | n/a | per-row errors anchored | per-item queue state | n/a |

---

## Part 18 — The design review

A screen passes review when a reviewer can answer all of these without asking the author:

1. What is this screen for, and what is the one obvious next action?
2. What happens when it is empty, failing, offline, stale, or forbidden?
3. Where does every number come from, and can I see the calculation?
4. Can I do this with the keyboard only, and do I see where the focus is?
5. Does it survive 360 px and 1920 px without truncation or overflow?
6. Does it work in Urdu and in RTL?
7. Who can see this, and is the field-level policy visible where it applies?
8. If it is a destructive action, does the confirmation name the consequence?
9. If it queues work offline, can I see the queue and its outcome?
10. Which test proves the primary journey, and which proves the primary failure?

A screen that a reviewer has to ask about is not finished, regardless of how it looks.

---

---

## Part 19 — Devices, hardware and printing

A counter is not a website with a touchscreen. It has a scanner, a printer, often a cash drawer, sometimes a scale, and a
connection that fails. This part is the contract between the client and that hardware, and it exists because the
difference between a demo and a shop is whether a barcode scan and a receipt work on a Tuesday afternoon.

### 19.1 The rule: hardware is an adapter, never a dependency

Every hardware capability sits behind an adapter with **two fallbacks**: a browser implementation where one exists, and a
manual entry path that needs no hardware at all. A screen must never be unusable because a device is missing, and a
cashier must never be blocked because a printer driver misbehaves.

| Capability | Adapter contract | Browser fallback | Manual fallback |
| --- | --- | --- | --- |
| Barcode input | subscribe to scans, with prefix, suffix and timing configuration | camera scanning where the browser supports it | type the code or name and pick from the catalogue |
| Receipt printing | render a server document, send to a print target | browser print to the operator's chosen printer | print later from the document, or share as a link |
| Cash drawer | open on a tender kind, with an audit entry | none: the drawer is opened by the printer's kick command | record the opening manually, with the reason |
| Weighing | read a weight, with a stable-reading rule | none | type the weight, which requires `pos.weight.manual` |
| Card payment | send an amount, receive a reference and an outcome | none | record the reference the terminal printed |
| Location | current position, accuracy and timestamp | browser geolocation | the address the operator selects |

**Why this rule exists.** Hardware is the least reliable part of any shop and the part we control least. A design that
requires a device is a design that stops a queue. The adapter gives one place to change when a new model arrives, and one
place to test.

### 19.2 Barcode scanning

Scanning is the primary interaction on the counter, in the warehouse and on the field van, so it gets rules rather than a
hope.

| Mode | How it behaves | What can go wrong | What the client must do |
| --- | --- | --- | --- |
| Keyboard-wedge scanner | the scanner types the code and presses Enter | a scan arrives while a text field has focus, or the code is split across two events | a global listener with a timing window, and a rule that a fast sequence ending in Enter is a scan, not typing |
| Bluetooth scanner | pairs as a keyboard, sometimes with a prefix | duplicated characters, or a stale pairing | sanity-check the code length and the prefix before lookup |
| Camera scanning | the browser decodes a live image | poor light, a damaged label, a mirrored code | a visible reticle, a torch control where available, and a typed-code escape |
| Manual entry | typed code or name search | a similar code chosen by mistake | show the item name and the price beside the code before adding |
| Offline scanning | the code is resolved from the cached catalogue | the item is not in the cache | say so plainly, offer a manual line with a reason and the permission required |

Scan outcomes, in the order the cashier experiences them: the item is added; the item is added with a substitution notice; a
quantity prompt appears because the same code was scanned twice within a configurable window; the code is unknown and the
screen offers search; the item is barred in this jurisdiction and the reason is shown; the item needs a prescription or a
batch pick before it may be sold.

### 19.3 Printing, and why it is not a browser problem

Receipts, invoices, delivery notes, statements, labels and reports are **rendered on the server** and opened in a print
preview. The client never composes a document from HTML fragments, because a document that differs by device is a document
that fails an audit.

| Document | Target | Rules |
| --- | --- | --- |
| Counter receipt | thermal, 58 mm or 80 mm | no font below the legibility floor; right-to-left and mixed-script lines render correctly; the total is never clipped |
| A4 invoice, statement | laser or inkjet | header, page numbers, and a printed footer identifying the document and its copy |
| Delivery note, packing list | A4 or thermal | a partial delivery prints its remaining quantities and says so |
| Label, price tag | label printer | the price and the barcode come from the same source as the screen |
| Report, export | A4 or a file | long tables break with a repeated header and a page count |

**Reprint rules.** A reprint is marked as a copy, records who reprinted it and why, and never changes the document. A
document printed after a failover carries the same reference as one printed before it, because the number is issued by the
server, not the printer.

**When the printer fails.** The sale still posts. The document is queued on the device, the operator is told in plain words
that the receipt is waiting, and the print can be repeated from the document later. A failed print is never allowed to
unwind a posted sale, because the sale already happened in the real world.

### 19.4 Cash drawer and shift

The drawer opens on a tender of a configured kind, and every opening is recorded — including a no-sale opening, which
requires a reason and a permission. A shift has a declared opening float, a recorded close and a variance; a variance beyond
the configured tolerance needs an approval before the shift is closed. Where the shop has no drawer, cash is still recorded,
and the shift report says the drawer was not used.

### 19.5 Scale and customer display

A scale reading is accepted only when it is stable for a configured interval; a fluctuating reading asks the operator to
wait rather than locking a wrong weight. Manual weight entry requires `pos.weight.manual` and writes the reason into the
line's trace. A customer display mirrors the current cart and the amount due, is read-only, and never shows another
customer's data — it is a second window on the same session, not a second session.

### 19.6 Card terminals and payment devices

The product never touches card data. The terminal belongs to the provider: the client sends an amount, the operator takes
the outcome, and the product records the reference, the tender kind and the outcome. Where a provider offers an integration,
it arrives through the provider registry and its adapter, and the reconciliation uses the provider's settlement reference.

| Situation | Behaviour |
| --- | --- |
| Terminal approves | the tender is recorded with the reference and the amount |
| Terminal declines | the sale stays open, with the decline visible and a way to try another tender |
| Terminal times out | the operator is asked to check the terminal before retrying, so a payment is not taken twice |
| Terminal reference missing | the tender is recorded as unverified and appears in the day's exceptions |
| Refund | never issued on the device without the original reference |

### 19.7 Location and mapping devices

A location is used for a visit, a delivery, a route or a proof of presence. It is never required to post a document. Where
permission is denied, the screen says so, offers the manual address, and records that the position was unavailable rather
than pretending it was captured. A stale or low-accuracy fix is shown as approximate, with the accuracy radius, and is never
presented as exact.

### 19.8 The offline rules for hardware

| Rule | Why |
| --- | --- |
| A scan must resolve from the cached catalogue when offline | a queue at the counter cannot wait for a connection |
| A receipt prints from the device's cached document when offline | the customer leaves with paper |
| Every queued print carries the document reference, so it is never printed twice | a duplicate receipt is a fraud risk |
| A card payment is never taken offline without the terminal's own approval | money must move before the goods do |
| A weigh reading is stamped with the device and the time | a weight dispute needs evidence |
| Hardware errors are recorded locally with the build number and the model | the same fault repeats, and it must be findable |

### 19.9 What a developer builds, and what proves it

The adapter interface is small on purpose: scan subscription with configuration, print a document reference to a target,
open the drawer, read a weight, read a position, and report capability. Each returns a result the screen can act on, never
an exception the screen must guess about.

Acceptance for this part:

1. A counter sale completes with a wedge scanner, a Bluetooth scanner, camera scanning and typed entry, and the four paths produce identical documents.
2. A receipt prints on 58 mm and 80 mm thermal paper without clipping, in English, in Urdu and in the mixed display mode.
3. A reprint is marked as a copy and appears in the audit trail.
4. A printer failure leaves the sale posted and the receipt queued, and the queue survives a reload.
5. A scale reading that is not stable is refused, and manual weight without the permission is refused with a plain reason.
6. Card data never enters the client: a review of the network log shows no card number, no track data and no PIN.
7. Location denied, stale and approximate are three visibly different states, and none of them blocks a document.
8. Every hardware capability is unusable in a browser-only environment and the screens still work, with the manual path.

---

## Part 20 — Plain words in the interface

Part 18 of the Comprehensive PRD sets the language requirement. This part is how a screen honours it. It applies to all
195 screens and to every string any of them renders.

### 20.1 What the standard means for one screen

| Element | Rule | Test |
| --- | --- | --- |
| Screen title | the name of the thing, not the action or the module path | a new user can say what the screen is for after reading the title |
| Buttons | a verb the staff say out loud, two words where possible | "Complete sale", not "Finalise transaction" |
| Field labels | the word used in the shop, above the field, never inside as a placeholder-only label | the label survives when the field is filled |
| Help text | one line, optional, under the field, plain | a user who ignores it still succeeds |
| Validation | what is wrong, where, and what to type — no code, no field name in snake case | "Phone number needs 11 digits" |
| Empty state | what this screen will show, and the one action that starts it | an empty screen is never a dead end |
| Success | what happened, in past tense, with the next step if there is one | "Bill saved. Print again from the bill list." |
| Danger action | the consequence named, and whether it can be undone | "This cancels the order. It cannot be undone." |
| Numbers | formatted, with units, never bare | "2 pcs", not "2" |
| Technical terms | not present, except where the term is the business's own word | the forbidden-term scan passes |

### 20.2 Four message patterns, used everywhere

Every message on every screen is one of these four shapes. The component is the same; only the words change.

| Pattern | Structure | Component | Copy example (English / Urdu / Roman Urdu) |
| --- | --- | --- | --- |
| **Blocked** — something stops the action | what is stopping it, then the way forward | inline under the control, red-free where possible, with the fix as the primary button | `Only 2 in stock. Reduce the quantity or order more.` / `اسٹاک میں صرف ۲ ہیں۔ تعداد کم کریں یا مزید منگوائیں۔` / `Stock mein sirf 2 hain. Tadaad kam karein ya mazeed mangwaein.` |
| **Saved, not sent** — work is safe, delivery is pending | what is safe, then what will happen | a quiet inline banner with the offline badge | `Saved on this device. It will send when the internet returns.` / `اس ڈیوائس پر محفوظ ہو گیا۔ انٹرنیٹ آنے پر خود بھیج دیا جائے گا۔` / `Is device par mahfooz ho gaya. Internet aane par khud bhej diya jayega.` |
| **Needs approval** — the user lacks the right | who can approve, and why | dialog with the approver named and a request action | `Discount is above your limit. The manager can approve it.` / `رعایت آپ کی حد سے زیادہ ہے۔ مینیجر منظوری دے سکتا ہے۔` / `Riayat aap ki hadd se zyada hai. Manager manzoori de sakta hai.` |
| **Failed** — something broke | what failed, what was not lost, what to do | inline panel with a retry action and a reference | `The printer did not respond. The bill is saved. Print again from the bill list.` / `پرنٹر نے جواب نہیں دیا۔ بل محفوظ ہے۔ بل کی فہرست سے دوبارہ پرنٹ کریں۔` / `Printer ne jawab nahi diya. Bill mahfooz hai. Bill list se dobara print karein.` |

A message that does not fit one of these four shapes needs a product decision before it is written, not a longer
paragraph.

### 20.3 The states that need words, per screen class

| State | What it says | What it must not say |
| --- | --- | --- |
| Loading | nothing, if under 300 ms; a skeleton after that | a spinner with the word "Loading" on an idle screen |
| Empty | what will appear here, and the one action that starts it | "No data found" |
| Empty because of a filter | that a filter is hiding rows, with a clear-filters action | the same empty message as a genuinely empty list |
| Offline | that work continues, and what is deferred | "You are offline" with no consequence stated |
| Permission denied | which permission is missing and who can grant it | "Access denied" |
| Stale data | the age of the figure | nothing at all, which is the dangerous option |
| Conflict | both values, and the default resolution | "Sync error" |
| Success | what happened, in the past tense | "Operation successful" |

### 20.4 Length, wrapping and the longest language

- Every label is designed against the **longest enabled language**, not English. A Hindi-speaking developer writing
  English labels and testing in English will produce a screen that breaks in Urdu.
- Labels wrap; they never truncate. Where space is genuinely fixed — a table cell, a tab, a button in a dense toolbar —
  the string is written short enough in all three languages, and the check in 21.9 measures it.
- A label is never built by concatenation, so word order is free to differ between languages.
- Numbers inside a sentence carry their own direction and are never part of the translatable value: the value has a
  placeholder, the number is formatted after.

### 20.5 The forbidden-word scan

A build check fails when a screen renders any of these, in any language:

| Category | Examples |
| --- | --- |
| System errors and codes shown raw | `500`, `Internal Server Error`, `SQLSTATE`, `null`, `undefined`, `NaN` |
| Developer vocabulary | payload, endpoint, idempotent, deserialise, transaction rollback, foreign key, cache, token expired, 403 |
| Formal synonyms of everyday words | utilise, commence, initiate, ascertain, terminate, remuneration, discrepancy, liquidation |
| Internal identifiers | `snake_case`, `camelCase`, `SCREAMING_CASE`, table names, column names |
| Blame | "you failed", "invalid user", "wrong input" |

The scan reads the rendered string table, not the source, so it catches a value in any language that slips a banned word
into a translation.

### 20.6 Where technical words are allowed

Admin-only and developer-only surfaces — API keys, webhook logs, the audit trail, the diagnostics panel, the translation
manager — may use precise technical language, because their users are technical. They still follow the four message
patterns, and a technical screen never appears inside a cashier's flow.

### 20.7 Explanation on demand, in plain words

Any computed number — a price, a tax line, a stock figure, a balance — explains itself in one click, in the reader's
language, in this order: the value, the rules that produced it, and the records behind it. The explanation uses the same
plain-word standard as the screen: "Rate from Wholesale list, then 5% volume discount" — not "price_rule_id 41 applied".

---

## Part 21 — Localisation in the client

### 21.1 The runtime

One translation runtime for every surface, with keys that are typed, so a missing key is a build failure rather than a
blank at runtime (D-80).

| Element | Choice | Why |
| --- | --- | --- |
| Library | i18next with a typed key layer | mature, small, plural and interpolation support, no framework lock-in |
| Message format | ICU-style placeholders and plural forms | word order differs between Urdu and English, so sentences must be whole |
| Key typing | keys generated from the translation key register into a TypeScript union | a key that does not exist fails `tsc`, not the cashier |
| Access in components | a single hook, never a global lookup scattered through files | one place to change, one place to test |
| Bundle source | `GET /v1/i18n/bundle`, cached with an `ETag` | no polling, no reload, works offline |
| Locale codes | `en`, `ur`, `ur-Latn` | Roman Urdu is its own locale code, not a variant of Urdu produced at runtime |
| Fallback | user locale, tenant default, `en`, then a neutral placeholder | the user never sees a key |

### 21.2 The no-literal rule, enforced

| Rule | Enforcement |
| --- | --- |
| No user-facing string literal in a component, template, style or config | lint rule on JSX text nodes and on the common string props (`title`, `aria-label`, `placeholder`, `alt`) |
| No string built from fragments | lint rule on template literals rendered into text |
| Every key has context | the type layer requires a context entry, so a translator is never guessing |
| Keys are namespaced by module | `pos.*`, `purchase.*`, `settings.*`, matching the module that owns the screen |
| Numbers and dates are formatted, not concatenated | currency, quantity and date helpers are the only way to render them |

### 21.3 Delivery and caching

```mermaid
flowchart LR
    A[App start] --> B{Bundle cached in IndexedDB?}
    B -- yes --> C{Version older than server?}
    C -- no --> D[Render from cache instantly]
    C -- yes --> E[Conditional GET with ETag]
    B -- no --> E
    E -- 304 --> D
    E -- 200 --> F[Store bundle for each enabled locale]
    F --> D
    D --> G[Render with mode: single or second line]
    G --> H[Format numbers, money, dates, digits]
    H --> I[Isolate codes and amounts for direction]
    I --> J[Screen ready]
```

- The bundle is cached in IndexedDB beside the catalogue, so a device that boots offline still renders in the right
  language.
- One conditional request per session; a `304` costs nothing.
- A far-future cached bundle is invalidated by the version in the response, never by a timer.

### 21.4 Formatting: the only permitted way to render a value

| Value | Helper | Rule |
| --- | --- | --- |
| Money | `formatMoney(amount, locale, currency)` | symbol and position per locale; stored amount unchanged |
| Quantity and units | `formatQuantity(qty, unit, locale)` | translated unit word, unchanged number |
| Date and time | `formatDate`, `formatTime` | locale-appropriate order, spelled month where ambiguity is possible |
| Percentage and tax | `formatPercent` | label translated, number untouched |
| Digits | `formatDigits(value, locale)` | Urdu digits only where the tenant enabled them; codes always Latin |
| Codes, part numbers, phone numbers | rendered as-is, never by a formatter | exactness is the point |

**Example.** `formatMoney(1850, 'ur', 'PKR')` yields `روپے ۱,۸۵۰.۰۰` with Urdu digits enabled and `Rs 1,850.00` with
Latin digits enabled. The stored value is `185000` minor units in both cases, and an invoice printed in either setting
totals identically.

### 21.5 Mixed direction: the part-number rule

| Rule | Implementation |
| --- | --- |
| A code inside a sentence is isolated | codes, amounts and Latin brand names render inside a `bdi` element with `dir="ltr"` |
| Numbers inside Urdu text | isolated the same way, so a decimal point cannot jump |
| Punctuation | follows the sentence language, not the document language |
| Iconography | chevrons, back arrows and progress arrows flip in Urdu; clocks, checkmarks, media controls, brand marks and the logo do not |
| Tables | columns mirror in Urdu, but numeric columns keep decimal alignment and codes stay left to right |
| Inputs | a code field is left-to-right even on a right-to-left screen, with the label mirrored |

### 21.6 Right-to-left with logical properties

Direction is a document-level fact, never a per-screen override (D-81):

- every layout uses logical properties — inline-start, inline-end, margin-inline, padding-inline, border-inline-start —
  so one stylesheet serves both directions;
- `dir` is set on the document root from the resolved locale, and on any subtree that renders different-direction text;
- no component ships a second, mirrored stylesheet; a component that needs a mirrored variant is a component with a
  bug;
- the direction of an icon is declared where the icon is defined, not by a global flip rule;
- the six-width visual check runs in both directions.

### 21.7 Switching language, without losing work

| Step | Behaviour |
| --- | --- |
| Change | the user changes language or second-language preference from the shell menu or settings |
| Persist | the choice is saved to the server and to the device, so it survives a reload and a reinstall |
| Apply | the bundle for the new locale is already cached, or is fetched; the screen re-renders without a reload |
| Preserve | unsaved form input, scroll position, open tabs and the outbox are untouched; nothing is re-created |
| Confirm | a quiet confirmation names the language, in the new language |
| Revert | a mode or language locked by tenant policy shows the locked state with the reason, rather than silently ignoring the choice |

### 21.8 Translation-aware layout

- Buttons, tabs and table headers size to content up to their budget, then wrap; a truncated label fails review.
- The second-language line increases row height; tables, lists and cards declare a bilingual variant rather than
  squeezing.
- Dialogs are measured against the longest language in the enabled set.
- Print templates are laid out per language, not scaled down.
- The visual regression suite keeps a screenshot per theme, per language and per width.

### 21.9 How localisation is tested

| Test | What it catches | Gate |
| --- | --- | --- |
| Missing-key detector | a key rendered without a value | build failure |
| Literal-intrusion lint | a string that never reached the key register | build failure |
| Pseudo-locale run | hardcoded text, truncation, layout overflow, concatenation | build failure |
| Pseudo-right-to-left run | unmirrored layout, wrong icon direction, code reversal | build failure |
| Coverage report | transactional strings missing in a locale | release gate per module |
| Placeholder and plural validation | a translation that drops or reorders a placeholder incorrectly | release gate |
| Native-speaker review | tone, register and wrong-word choices that a machine cannot judge | release sign-off per module |
| Themed screenshots in three languages at six widths | visual defects in any language | review per wave |

**Example — the pseudo-locale catches a real bug.** A developer writes `"Total: " + total` in a component. In English it
looks right. Under the pseudo-locale the label becomes accented and elongated, the colon moves to the wrong side in the
right-to-left run, and the test fails — before a cashier sees `Total: روپے` with the number on the wrong side.

### 21.10 Budgets

| Budget | Target |
| --- | --- |
| Bundle, transactional strings, one locale | under 90 KB gzipped |
| Bundle, two locales | under 150 KB gzipped |
| Language switch, cached bundle | under 300 ms, no reload |
| Language switch, fetch required | under 900 ms with the screen still usable |
| First render in a non-default locale | no measurable difference against the default locale |

---

## Part 22 — The four display modes in the interface

### 22.1 How each mode renders

| Mode | Label rendering | Height impact | Notes |
| --- | --- | --- | --- |
| English only | one line, English | baseline | the reference layout |
| Urdu only | one line, Urdu, right to left | baseline | the whole shell mirrors |
| English with Urdu | English on the first line, Urdu beneath in a smaller but legible size | rows taller by one line where space allows | the default for a mixed team |
| English with Roman Urdu | English first, Roman Urdu beneath | rows taller by one line | Roman Urdu is left to right even though it carries Urdu words |

### 22.2 The second-language line

| Rule | Requirement |
| --- | --- |
| Same key | both lines come from one key's values, never two separate strings |
| Hierarchy | the primary language is visually dominant; the second line is subordinate but not faint — it must pass contrast |
| Alignment | the second line follows its own script direction, inside the primary line's block |
| Overflow | the pair wraps together; a second line is never clipped |
| Screen readers | the accessible name is the primary language only, so the control is not read twice |
| Search and copy | copying a label copies the primary language only |
| Density option | a user may hide the second line for themselves if the policy allows, and the choice persists |

### 22.3 Where the user changes it

In the shell profile menu as two separate choices — language, and show second language — and in settings for the business
default. The current mode is always visible in the profile menu, never hidden behind a guess. A mode locked by policy
shows the lock and the reason.

### 22.4 Print and export follow the reader

Screens follow the operator's mode; documents follow the **customer's** language, and an explicit "print both languages"
option exists on any template that a customer keeps. An export states which language and release it used, in the file
metadata.

### 22.5 Accessibility in a bilingual interface

- Each control is announced once, in the primary language, with the second line `aria-hidden`.
- Language changes announce through a live region: "Language changed to Urdu".
- Right-to-left mode announces direction changes for screen-reader users where it matters.
- Contrast and target size are unchanged by mode; a second line never shrinks a target below the minimum.

---

## Part 23 — The language administration screens

Six new screens. They are additive to the 195 registered screens and are specified here with their labels in all three
languages, because a screen about language that is itself unclear would be an embarrassment.

| Screen | Purpose | Who uses it |
| --- | --- | --- |
| SCR-LAN-01 Language settings | choose enabled languages, display mode, default language, fallback order, digit style | owner, tenant administrator |
| SCR-LAN-02 Translation manager | browse keys by module, see values per language, edit, see context | translator, administrator |
| SCR-LAN-03 Coverage report | coverage per language per module, with gap lists and export | administrator, project lead |
| SCR-LAN-04 Review queue | values awaiting review, accept, edit-and-accept, reject with a reason | named reviewer |
| SCR-LAN-05 Import and export | bring a spreadsheet or pack in, take one out, with a dry run | administrator, translator |
| SCR-LAN-06 Preview and right-to-left check | see a screen in each language and mode, with the mirroring check result | administrator, QA |

### 23.1 Language settings (SCR-LAN-01)

| Element | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Title | Language settings | زبان کی سیٹنگز | Zubaan ki settings |
| Enable language | Enable language | زبان فعال کریں | Zubaan faal karein |
| Display mode | Display mode | دکھانے کا طریقہ | Dikhane ka tareeqa |
| Default language | Default language | پہلے سے طے زبان | Pehle se tay zubaan |
| If a word is missing | If a word is missing | اگر کوئی لفظ موجود نہ ہو | Agar koi lafz mojood na ho |
| Urdu digits | Use Urdu digits | اردو ہندسے استعمال کریں | Urdu hindse istemal karein |
| Let users choose | Let users choose their language | صارف کو اپنی زبان چننے دیں | User ko apni zubaan chunne dein |
| Save | Save | محفوظ کریں | Save karein |
| Saved | Language settings saved | زبان کی سیٹنگز محفوظ ہو گئیں | Zubaan ki settings mahfooz ho gayin |

**Validation and states.** At least one language must stay enabled — attempting to disable the last one shows
`One language must stay on.` / `کم از کم ایک زبان فعال رہنی چاہیے۔` / `Kam az kam ek zubaan faal rehni chahiye.` An empty
list of user-selectable languages is allowed and means users follow the business default, with the consequence stated on
screen. Success is a quiet inline confirmation, never a modal.

**Permissions.** `settings.language` to change; `i18n.publish` separately to publish a translation release.

### 23.2 Translation manager (SCR-LAN-02)

Left: modules and namespaces with their coverage. Centre: keys with the primary language and the second language side by
side. Right: the context note, where the key appears, its placeholders, and its history.

| Element | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Title | Translations | ترجمے | Tarjumay |
| Module | Module | ماڈیول | Module |
| Key | Key | شناختی نام | Pehchaan naam |
| Where it appears | Where it appears | کہاں دکھائی دیتا ہے | Kahan dikhai deta hai |
| Review | Review | جائزہ لیں | Jaiza lein |
| Publish | Publish | شائع کریں | Shayaa karein |
| Missing | Missing | موجود نہیں | Mojood nahi |
| Draft from AI | Draft with AI | اے آئی سے مسودہ | AI se musawwada |

**Rules.** A value cannot be published from this screen; publishing happens in the review flow (SCR-LAN-04) or a release
action with `i18n.publish`. Editing a value marks it `draft` until reviewed. A key with no value shows `Missing` rather
than falling back silently, so the gap is visible to the person who can fix it.

### 23.3 The remaining four screens, in brief

| Screen | Must contain | Empty and success states |
| --- | --- | --- |
| SCR-LAN-03 Coverage report | coverage per language and module, the gap list, a release-gate verdict, export | empty: "Nothing missing in this module." / `اس ماڈیول میں کچھ غائب نہیں۔` / `Is module mein kuch ghaib nahi.` |
| SCR-LAN-04 Review queue | the value, its context, the machine draft where one exists, accept, edit, reject with reason | success: "Reviewed. Ready to publish." / `جائزہ مکمل۔ شائع کرنے کے لیے تیار۔` / `Jaiza mukammal. Shayaa karne ke liye tayyar.` |
| SCR-LAN-05 Import and export | file choice, dry run with a diff, the errors before anything is written | dry run failure names the row and the reason; nothing is written |
| SCR-LAN-06 Preview and check | a screen rendered in each language and mode, the mirroring check result, the mixed-content test result | a failing check names the screen and the element, and blocks the release for that module |

### 23.4 What an owner actually does, in one example

The owner wants the shop in Urdu first, with English underneath, and wants to start on Roman Urdu next month.

1. In SCR-LAN-01 they enable Urdu, set the mode to English with Urdu and set Urdu digits on.
2. In SCR-LAN-03 they see Roman Urdu at 12 percent coverage, in the modules that matter most for a counter.
3. In SCR-LAN-05 they import a draft Roman Urdu pack a translator sent, run the dry run, fix two placeholder errors the
   report names, and import.
4. In SCR-LAN-04 a named reviewer accepts the counter strings and rejects eleven with reasons.
5. In SCR-LAN-06 they preview the counter screen in each mode and see the mirroring check pass.
6. They publish the counter module. The counter re-renders in the new language on the next load, offline devices
   included, with no deployment and no developer.

---

## Part 24 — The screen language register

### 24.1 How to read it

Appendix C of this document gives, for every one of the 195 registered screens: its simple-English purpose, who uses it,
its primary action in all three languages, and the standards that apply to it. The vocabulary in 24.2 is the shared
dictionary those screens draw on; a screen-specific label that differs from the vocabulary is listed in 24.3 or in the
screen's own specification.

The rule that makes this maintainable: **a label is written once in the vocabulary and used everywhere**. A developer who
needs "Save" uses `common.action.save`, not a new string, which is why three languages stay consistent across 195
screens.

### 24.2 The shared vocabulary

Left column is the key, then the three values. These are used verbatim across every screen.

| Key | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| `common.action.save` | Save | محفوظ کریں | Save karein |
| `common.action.cancel` | Cancel | منسوخ کریں | Cancel karein |
| `common.action.add` | Add | شامل کریں | Shamil karein |
| `common.action.edit` | Edit | تبدیل کریں | Tabdeel karein |
| `common.action.delete` | Delete | حذف کریں | Hazf karein |
| `common.action.close` | Close | بند کریں | Band karein |
| `common.action.back` | Back | واپس | Wapas |
| `common.action.next` | Next | آگے | Aage |
| `common.action.search` | Search | تلاش کریں | Talash karein |
| `common.action.filter` | Filter | فلٹر | Filter |
| `common.action.print` | Print | پرنٹ کریں | Print karein |
| `common.action.try_again` | Try again | دوبارہ کوشش کریں | Dobara koshish karein |
| `common.action.approve` | Approve | منظوری دیں | Manzoori dein |
| `common.action.reject` | Reject | مسترد کریں | Mustarad karein |
| `common.action.import` | Import | درآمد کریں | Import karein |
| `common.action.export` | Export | برآمد کریں | Export karein |
| `common.answer.yes` | Yes | ہاں | Haan |
| `common.answer.no` | No | نہیں | Nahi |
| `common.field.customer` | Customer | گاہک | Gaahak |
| `common.field.supplier` | Supplier | سپلائر | Supplier |
| `common.field.product` | Product | پروڈکٹ | Product |
| `common.field.quantity` | Quantity | تعداد | Tadaad |
| `common.field.rate` | Rate | ریٹ | Rate |
| `common.field.price` | Price | قیمت | Qeemat |
| `common.field.amount` | Amount | رقم | Raqam |
| `common.field.total` | Total | کل | Kul |
| `common.field.discount` | Discount | رعایت | Riayat |
| `common.field.tax` | Tax | ٹیکس | Tax |
| `common.field.date` | Date | تاریخ | Tareekh |
| `common.field.note` | Note | نوٹ | Note |
| `common.field.balance` | Balance | بقایا | Baqaya |
| `common.field.expiry` | Expiry | میعاد | Meyaad |
| `common.field.batch` | Batch | بیچ | Batch |
| `common.field.warranty` | Warranty | وارنٹی | Warranty |
| `common.field.reason` | Reason | وجہ | Wajah |
| `common.pay.cash` | Cash | نقد | Naqad |
| `common.pay.credit` | Credit | اُدھار | Udhaar |
| `common.pay.payment` | Payment | ادائیگی | Adaigi |
| `common.pay.refund` | Refund | رقم واپس | Raqam wapas |
| `common.pay.change` | Change | بقایا رقم | Baqaya raqam |
| `common.status.pending` | Pending | زیرِ التوا | Zair-e-iltawa |
| `common.status.approved` | Approved | منظور شدہ | Manzoor shuda |
| `common.status.paid` | Paid | ادا شدہ | Ada shuda |
| `common.status.unpaid` | Unpaid | غیر ادا شدہ | Ghair ada shuda |
| `common.status.open` | Open | کھلا | Khula |
| `common.status.closed` | Closed | بند | Band |
| `common.status.saved` | Saved | محفوظ ہو گیا | Mahfooz ho gaya |
| `common.status.offline` | Offline | آف لائن | Offline |
| `common.status.online` | Online | آن لائن | Online |
| `common.status.required` | Required | لازمی | Lazmi |
| `common.status.missing` | Missing | موجود نہیں | Mojood nahi |
| `common.word.stock` | Stock | اسٹاک | Stock |
| `common.word.warehouse` | Warehouse | گودام | Godown |
| `common.word.branch` | Branch | برانچ | Branch |
| `common.word.bill` | Bill | بل | Bill |
| `common.word.order` | Order | آرڈر | Order |
| `common.word.purchase` | Purchase | خریداری | Khareedari |
| `common.word.return` | Return | واپسی | Wapsi |
| `common.word.delivery` | Delivery | ڈیلیوری | Delivery |
| `common.word.driver` | Driver | ڈرائیور | Driver |
| `common.word.report` | Report | رپورٹ | Report |
| `common.word.settings` | Settings | سیٹنگز | Settings |
| `common.word.user` | User | صارف | User |
| `common.word.role` | Role | کردار | Role |
| `common.word.today` | Today | آج | Aaj |
| `common.word.yesterday` | Yesterday | گزشتہ کل | Guzishta kal |
| `common.auth.sign_in` | Sign in | لاگ اِن کریں | Login karein |
| `common.auth.sign_out` | Sign out | لاگ آؤٹ | Logout |
| `common.auth.password` | Password | پاس ورڈ | Password |
| `common.lang.language` | Language | زبان | Zubaan |
| `common.lang.english` | English | انگریزی | Angrezi |
| `common.lang.urdu` | Urdu | اردو | Urdu |
| `common.lang.roman_urdu` | Roman Urdu | رومن اردو | Roman Urdu |
| `common.lang.show_second` | Show second language | دوسری زبان دکھائیں | Doosri zubaan dikhaein |
| `common.lang.translate` | Translate | ترجمہ کریں | Tarjuma karein |
| `common.lang.review` | Review | جائزہ لیں | Jaiza lein |
| `common.lang.publish` | Publish | شائع کریں | Shayaa karein |
| `common.error.title` | Something went wrong | کچھ مسئلہ ہو گیا | Kuch masla ho gaya |
| `common.error.retry` | Try again | دوبارہ کوشش کریں | Dobara koshish karein |
| `common.empty.nothing_yet` | Nothing here yet | یہاں ابھی کچھ نہیں | Yahan abhi kuch nahi |
| `common.permission.blocked` | You do not have permission for this | آپ کو اس کی اجازت نہیں | Aap ko is ki ijazat nahi |

### 24.3 Five screens in full

These show the depth expected of every screen. The rest follow the same shape, drawn from the vocabulary above.

**Sell at the counter (SCR-POS-01)**

| Element | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Title | Sell | فروخت | Farokht |
| Add item | Add item | آئٹم شامل کریں | Item shamil karein |
| Scan | Scan barcode | بارکوڈ اسکین کریں | Barcode scan karein |
| Hold bill | Hold bill | بل روکیں | Bill rokein |
| New bill | New bill | نیا بل | Naya bill |
| Complete sale | Complete sale | فروخت مکمل کریں | Farokht mukammal karein |
| Empty cart | Scan or search to add items | شامل کرنے کے لیے اسکین یا تلاش کریں | Shamil karne ke liye scan ya talash karein |
| Offline notice | Saved on this device. It will send when the internet returns. | اس ڈیوائس پر محفوظ ہو گیا۔ انٹرنیٹ آنے پر خود بھیج دیا جائے گا۔ | Is device par mahfooz ho gaya. Internet aane par khud bhej diya jayega. |

**Invoice detail (SCR-INV-01)**

| Element | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Title | Bill | بل | Bill |
| Customer | Customer | گاہک | Gaahak |
| Items | Items | آئٹمز | Items |
| Subtotal | Subtotal | ذیلی میزان | Zaili miqdaar |
| Discount | Discount | رعایت | Riayat |
| Tax | Tax | ٹیکس | Tax |
| Total | Total | کل | Kul |
| Paid | Paid | ادا شدہ | Ada shuda |
| Balance | Balance | بقایا | Baqaya |
| Print again | Print again | دوبارہ پرنٹ کریں | Dobara print karein |

**Add a product (SCR-PROD-01)**

| Element | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Title | New product | نیا پروڈکٹ | Naya product |
| Name | Product name | پروڈکٹ کا نام | Product ka naam |
| Part number | Part number | پارٹ نمبر | Part number |
| Barcode | Barcode | بارکوڈ | Barcode |
| Unit | Unit | یونٹ | Unit |
| Purchase rate | Purchase rate | خریداری ریٹ | Khareedari rate |
| Sale rate | Sale rate | فروخت ریٹ | Farokht rate |
| Save | Save | محفوظ کریں | Save karein |
| Duplicate warning | This barcode is already used by another product. | یہ بارکوڈ پہلے سے کسی اور پروڈکٹ پر ہے۔ | Yeh barcode pehle se kisi aur product par hai. |

**Customer demand (SCR-DEM-01)**

| Element | English | Urdu | Roman Urdu |
| --- | --- | --- | --- |
| Title | Customer needs a part | گاہک کو پارٹ چاہیے | Gaahak ko part chahiye |
| Customer | Customer | گاہک | Gaahak |
| Wanted item | What is needed | کیا چاہیے | Kya chahiye |
| Promise date | Tell the customer by | گاہک کو کب بتائیں | Gaahak ko kab batayein |
| Arrange it | Arrange it | انتظام کریں | Intezam karein |
| Not available | Cannot arrange | انتظام ممکن نہیں | Intezam mumkin nahi |
| Tell customer | Tell the customer | گاہک کو بتائیں | Gaahak ko batayein |

**Language settings (SCR-LAN-01)** — see 23.1, which is the full set.

### 24.4 What every screen must therefore deliver

A finished screen delivers: its key set, with context; its three-language values; its message copies in the four patterns;
its empty, loading, error, offline and permission wording; its right-to-left rendering; its second-language rendering
where the mode requires it; the screenshots that prove none of them truncate; and its coverage in the release report.

---

## Part 25 — Appendices

The three appendices that follow are the interface's own registers: every screen with the content it must contain and
the endpoints it calls, the screen list with roles and priority, and the language register for every screen.

### Appendix A - Every screen, with its required content

**195 screens.** Each row states what the screen must contain, the roles that may open it and the endpoints it calls. Grouped by screen family.

#### SHELL - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SHELL | Global app shell | — | All | Business identity and logo; app switcher; branch/warehouse selector; global search entry; permission-driven quick-create; AI entry; notifications with unread count; online/offline/sync badge; help and shortcut guide; profile menu. Nav adapts: expanded or icon-only on desktop (persisted), off-canvas plus bottom bar on mobile. Active and parent states always visible. | P0 |

#### SEARCH - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SEARCH | Global search | `/search` | All | Unified results grouped by type (products, barcodes, customers, suppliers, invoices, orders, POs, documents, demands); recent and pinned; keyboard navigation; result opens the record with context preserved; permission-filtered. | P0 |

#### CMD - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CMD | Command palette | overlay | All | Fuzzy action search across create, navigate and recent records; shortcut hints; recent commands; disabled entries explain the missing permission. | P1 |

#### NOTIF - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-NOTIF | Notification centre | overlay | All | Grouped by type and severity; unread count; linked record; mark read / mark all; per-category channel preferences; empty state explaining what will notify. | P0 |

#### LOGIN - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LOGIN | Sign in | `/login` | All | Identifier and password; OTP or passkey option; remember device; error copy that never reveals account existence; lockout guidance; account help and reset entry; language switch; business branding. | P0 |

#### DASH - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DASH | Owner dashboard | `/app` | OW, MG, AC | Date range and compare control; KPI card grid (sales, gross profit, discounts, returns, tax, cash, receivables, payables); charts (revenue trend, sales vs purchases, category mix, payment mix); action queues (approvals, demands, low stock, overdue); top products and customers tables; alerts; every card drill-through. | P0 |
| SCR-DASH-ROLE | Role dashboards | `/app/home/{role}` | All | Cashier (session state, takings, held bills), salesperson (route, collections, target), warehouse (receiving, counts), accountant (cash/bank, due dates), support (open cases, SLA age). Same widget grammar, role-scoped data. | P1 |

#### POS - 7 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-POS | POS main | `/pos` | CA, MG | Always-focused scan/search field; cart table (product, unit, qty, price, discount, tax, line total, line actions); totals block (subtotal, discount, tax, rounding, grand total); customer chip with balance and credit state; quick product tiles by category; held-bill access; F-key hints; sync and fiscal badges; payment button. Keyboard-first: F1 help, F2 customer, F3 discount, F4 hold, F9 pay, F12 c | P0 |
| SCR-POS-CHOOSER | Ambiguous barcode chooser | `/pos/chooser` | CA, MG | Candidates with image, part number, brand, fitment, stock by location, price; select adds the line; "none of these" routes to demand capture or free search. Never silently picks one. | P0 |
| SCR-POS-CUSTOMER | Customer picker and quick create | `/pos/customer` | CA, MG | Search by name/phone/vehicle; result rows show balance, limit, available credit, price level, block state; create-inline form; "walk-in" option; after selection the POS shows the active price level. | P0 |
| SCR-POS-DEMANDS | Customer outstanding demands at checkout | `/pos/demands` | CA, MG | Unresolved demands for the selected customer with age, state, expected arrival and sourcing note; actions: add to current sale (if arrived), notify, open demand detail. | P1 |
| SCR-POS-HELD | Held bills | `/pos/held` | CA, MG | Cards or rows with label, customer, item count, value, age; search; resume returns to the POS with the cart intact; expiry warning for stale holds; delete with reason. | P0 |
| SCR-POS-PAY | Payment | `/pos/pay` | CA, MG | Amount due; method tiles (cash, card, bank transfer, cheque, JazzCash, Easypaisa, Raast, credit, loyalty, wallet); per-method fields; split payment rows; change calculation and denomination helper; remaining balance; credit-limit warning with approval route; complete sale (idempotent) with posting state. | P0 |
| SCR-POS-RECEIPT | Receipt, print and share | `/pos/receipt/{invoiceId}` | CA, MG | Formatted receipt preview at true width (58/80mm and A4); fiscal QR and number only when cleared; provisional marker for offline sales; print, reprint (marked), download PDF, share by WhatsApp/SMS/email; customer copy and shop copy. | P0 |

#### INV - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-INV-LIST | Invoice list | `/app/sales/invoices` | OW, MG, CA, AC | Filters (date, branch, customer, salesperson, status, payment, fiscal, amount, channel); configurable columns; totals footer; bulk actions; saved views; export; row drill to detail; fiscal badge per row. | P0 |
| SCR-INV-DETAIL | Invoice detail | `/app/sales/invoices/{id}` | OW, MG, CA, AC | Header with number, date, branch, cashier, customer, channel; lines with price provenance and discount reason; totals and tax breakdown by code; payments applied; credit effect; fiscal status, UIN and QR; attachments; notes; timeline; actions (print, share, reprint, return, void, duplicate, amend) shown only when legal with consequence text. | P0 |

#### WH - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-WH-LOC | Warehouses, bins, racks, lots, expiry | `/app/inventory/locations` | OW, MG, WH | Location hierarchy with capacity; put-away suggestions; lot/batch and serial tracking; expiry list with FEFO hints; move between bins. | P2 |
| SCR-WH-HOME | Warehouse mobile home | `/wh` | WH | Today's tasks (receiving, put-away, picks, counts, transfers); scan entry; offline badge; queued work count; large touch targets. | P1 |

#### PUR - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PUR-RETURN | Purchase returns | `/app/purchasing/returns` | OW, MG | Return from GRN or invoice; reason codes; quantity; refund, credit or replacement; stock and supplier-ledger effect preview; completion. | P1 |

#### PO - 3 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PO-LIST | Purchase order list | `/app/purchasing/orders` | OW, MG | Filters (supplier, status, date, branch, value); outstanding quantity; approval state; bulk actions; export; row drill to detail. | P0 |
| SCR-PO-DETAIL | Purchase order builder and detail | `/app/purchasing/orders/{id}` | OW, MG | Supplier with terms and lead time; delivery address; lines from search, scan, fitment or suggestion with last-price hint; quantities; discounts, tax, freight; expected date; notes; linked demands panel; totals and margin preview; actions save, submit for approval, approve, send, print, cancel, receive. | P0 |
| SCR-PO-MATCH | Purchase invoice matching | `/app/purchasing/match` | OW, AC | Supplier invoice against PO and GRN; price and quantity variance highlighting; tolerance rules; approval for mismatches; post to payables. | P2 |

#### GRN - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-GRN | Goods receipt (GRN) | `/app/purchasing/receipts` | OW, MG, WH | Load from PO; per-line ordered, received, accepted, short, damaged, rejected, remaining with reason codes; freight and charges; bin assignment; label print; partial receipt with correct remainder; complete posts stock and updates PO. | P0 |

#### SUP - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SUP-COMPARE | Supplier comparison | `/app/purchasing/suppliers/compare` | OW, MG | For a product or basket: last price, average price, lead time, fill rate, quality issues, payment terms; evidence-based choice; start a PO from the winner. | P2 |

#### CUS - 5 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CUS-LIST | Customer list | `/app/customers` | OW, MG, CA, SP | Search by name, phone, code, vehicle; filters type, price level, credit state, overdue, branch, salesperson; columns balance, limit, available, last purchase; bulk message, assign, statement. | P0 |
| SCR-CUS-DETAIL | Customer profile | `/app/customers/{id}` | OW, MG, CA, SP, SUP | Tabs: overview, ledger, invoices, orders, payments, demands, quotations, visits, messages, documents, tasks, notes, activity timeline; header with balance, limit, credit state and price level. | P0 |
| SCR-CUS-CREDIT | Credit and exposure | `/app/customers/{id}/credit` | OW, MG | Limit, days, exposure breakdown (open invoices, open orders, credit balance), available credit, warn/block thresholds, override with approval and reason, credit-hold state explanation. | P0 |
| SCR-CUS-STATEMENT | Statement of account | `/app/customers/{id}/statement` | OW, MG, AC, SUP | Period selector; opening balance, transactions, closing balance; print, download, share; reminder send with template and delivery status. | P1 |
| SCR-CUS-REORDER | Reorder suggestions | `/app/customers/{id}/reorder` | CUS, SP, OW | Suggested items from rhythm and history with rationale; editable draft quantities; create order draft; owner control over whether suggestions show to the customer. | P2 |

#### DEM - 7 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DEM-DASH | Demand dashboard | `/app/demands` | OW, MG, SP | Tiles: open demands, value, ageing, arrived awaiting customer, cannot-arrange, converted this period; "what to do today" action list; top requested parts; customers waiting longest. | P1 |
| SCR-DEM-LIST | Demand list | `/app/demands/list` | OW, MG, SP, SUP | Filters (state, customer, product, category, supplier, age, urgency, source); bulk actions assign supplier, draft PO, message, close; columns state, age, customer, request, ETA. | P1 |
| SCR-DEM-NEW | Demand capture | `/app/demands/new` | OW, MG, CA, SP | Free-text request plus photo; vehicle details; quantity; customer; urgency; price expectation; link to product when known; duplicate warning against open demands; batch multi-row entry mode. | P1 |
| SCR-DEM-DETAIL | Demand detail | `/app/demands/{id}` | OW, MG, SP, SUP | The customer's own words and photo; requester and time; state with allowed transitions and per-transition required fields; state history with actor, time, reason; sourcing attempts with supplier answers and prices; linked POs and GRNs; ETA; customer communications; fulfilment link. | P1 |
| SCR-DEM-FIND | Find It workflow | `/app/demands/{id}/find` | OW, MG, SP | Catalogue search, cross-reference and substitute match, other-branch stock, supplier query recording; each attempt logged with outcome; one-action conversion to order, transfer or PO. | P1 |
| SCR-DEM-SOURCE | Order It workflow | `/app/demands/{id}/source` | OW, MG | Supplier selection per demand (or split across suppliers), quantity and target price, delivery expectation, create PO draft with the demand linked; shows the resulting PO before creation. | P1 |
| SCR-DEM-ARRIVE | Arrival workflow | `/app/demands/{id}/arrival` | OW, MG, WH | Record full or partial arrival against the linked PO/GRN; reserve or hold for the customer; prepare the arrival notification with template and language; state updates. | P1 |

#### CASH - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CASH | Cash session | `/pos/session` | CA, MG, OW | Open session with float; live summary of cash in/out by source; expense and payout entry; expected versus counted at close; variance reason and approval; day report and print. | P0 |

#### RPT - 4 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-RPT-CATALOG | Report catalogue | `/app/reports` | All | Grouped directory with availability by permission, descriptions, last run, favourite; search. | P1 |
| SCR-RPT | Report runner | `/app/reports/{reportId}` | All | Controls (date, compare, branch, category, customer, supplier, salesperson, status, grouping, sort); output table with drill-through; charts; print; export; save configuration. | P1 |
| SCR-RPT-BUILDER | Report builder | `/app/reports/builder` | OW, MG | Field and table picker within permitted scope; filters; grouping and aggregates; preview; save and share privately or by role; clone. | P2 |
| SCR-RPT-SAVED | Saved views and schedules | `/app/reports/saved` | OW, MG | Named views; scheduled delivery with recipients and channel; export history with states and retry. | P2 |

#### PRN - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PRN | Print workspace | `/app/print` | OW, MG, CA | Printer and paper selection; margin and alignment calibration; test print; bulk print of selection or label sheet; reprint markers. | P1 |
| SCR-PRN-DESIGN | Template designer | `/app/print/designer` | OW, MG | Template families; drag-and-drop blocks; fonts, margins, alignment, conditional visibility, language variants; live preview with a real record at true paper size; duplicate template. | P1 |

#### DOC - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DOC-AI | Document intake with AI extraction | `/app/documents/intake` | OW, MG, WH, AC | Upload or camera capture; extraction with per-field confidence; correction UI; create draft purchase, GRN or expense from the result; never posts without review. | P2 |

#### MSG - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-MSG | Message composer | `/app/messages/compose` | OW, MG, SUP | Recipient(s), template, variables, language, channel, consent state, preview, send; scheduled send; delivery tracking. | P1 |

#### AI - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-AI | AI assistant panel | overlay | All | Context chip showing the current screen/record; conversation; suggested prompts; answer with cited records; read/draft/high-risk labelling; confirm or reject for actions; history; "what the AI can see" disclosure. | P2 |

#### SET - 18 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SET-CATALOG | Categories, brands, units, tax codes, price levels | `/app/settings/catalog` | OW, MG | CRUD for each reference list with hierarchy for categories, unit conversions and precision, deactivation that protects documents in use, and merge for duplicates. | P0 |
| SCR-SET-CUSTOMER | Customer types and pricing | `/app/settings/customers` | OW, MG | Types with default price level, discount rules, credit terms, tax treatment; assignment effect explained; deactivation protection. | P1 |
| SCR-SET-STORAGE | Storage and Drive administration | `/app/settings/storage` | OW | Provider connection; folder structure by document type; verification; usage; quota and permission failures explained; local fallback state. | P2 |
| SCR-SET-AI | AI settings | `/app/settings/ai` | OW | Mode (local, cloud, hybrid) with disclosure; providers and models with connection test and write-only secrets; per-task default model; tools and permissions; budget and usage; activity log; memory view and deletion. | P2 |
| SCR-SET-KB | Knowledge base | `/app/settings/knowledge` | OW, MG, SUP | Sources list; ingest with status and failures; edit answers; test the bot against a question; quality review. | P2 |
| SCR-SET | Settings centre | `/app/settings` | OW | Searchable categorised hub; every setting explains its effect and scope (business, branch, role, user); theme library: install a theme package, preview it, activate it for a scope, roll back to a previous revision, uninstall it while keeping its revisions archived; per-theme status and vendor shown; change history; safe defaults highlighted. | P0 |
| SCR-SET-BIZ | Business profile | `/app/settings/business` | OW | Legal and trade name, logo, address, contacts, tax and registration numbers, currency, timezone, fiscal year, document numbering, print header. | P0 |
| SCR-SET-BRANCH | Branches and locations | `/app/settings/branches` | OW, MG | Branch and warehouse CRUD; bins within warehouses; defaults per user and device; cross-branch visibility rules. | P0 |
| SCR-SET-NAV | Menu, terminology and columns | `/app/settings/navigation` | OW | Reorder, group, rename and hide menu entries; terminology overrides; default landing per role; default columns per role; live preview of the resulting navigation. | P1 |
| SCR-SET-TAX | Tax configuration | `/app/settings/tax` | OW, AC | Tax codes with rate, type, inclusive/exclusive, rounding, effective dates, branch/province variation; FBR and GST connector settings; preview of the effect on a sample invoice. | P0 |
| SCR-SET-PAY | Payment methods and gateways | `/app/settings/payments` | OW, AC | Method list with fee, rounding, reference requirements; provider connection with test and health; fallback order; no raw card data anywhere. | P2 |
| SCR-SET-MSG | Messaging and templates | `/app/settings/messaging` | OW, MG | Channels with connect and health; approved templates with variables and language variants; consent rules; quiet hours; delivery status. | P1 |
| SCR-SET-NOTIF | Notification rules | `/app/settings/notifications` | OW, MG | Event-to-recipient rules per channel; escalation and quiet hours; preview of who would receive a given event. | P2 |
| SCR-SET-OFFLINE | Offline policy | `/app/settings/offline` | OW | Per-device or per-role offline mode; validity and grace duration (2, 7, 30 days or custom); warning thresholds; expiry behaviour (warn, restrict, read-only, require online validation); allowed offline operations; the legal and financial consequence of each choice stated plainly; offline selling switch (on or off) with its resolved scope chain (business, branch, role, device), effective date, requi | P0 |
| SCR-SET-WORKFLOW | Workflow and status builder | `/app/settings/workflows` | OW | Per document type: statuses, allowed transitions, who may perform each, required fields per transition, approval thresholds, reminder timing; invalid configurations refused with explanation. | P1 |
| SCR-SET-CUSTOM | Custom fields | `/app/settings/custom-fields` | OW | Field definition per entity (type, options, required, default, visibility); placement in form, list, filter, report and print; usage count before deletion. | P1 |
| SCR-SET-PREF | Appearance, language and accessibility | `/app/settings/preferences` | All | Theme chooser limited to themes that are installed and permitted for the user's scope, with a live preview; colour mode, density, font scale, language, RTL preview, reduced motion, high contrast; per-user and per-business defaults. | P1 |
| SCR-SET-DATA | Data protection, retention and demo data | `/app/settings/data` | OW | Retention by record type; export controls; PII visibility; consent records; disclosure of what is stored where; demo-data load and reset with clear separation from live data. | P1 |

#### ADJUST - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ADJUST | Stock adjustment | `/app/inventory/adjustments` | OW, MG, WH | Product, location, direction, quantity, mandatory reason code, evidence attachment, approval threshold, cost effect preview, posting with audit. | P1 |

#### AGENT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-AGENT | Referral agents | `/app/growth/agents` | OW, MG, AGT | Agent list and detail; registration and approval; membership card designer and print preview; referral activity; reward catalogue; ledger; fraud and exception review. | P2 |

#### ANALYTICS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ANALYTICS | Analytics directory and drill-down | `/app/analytics` | OW, MG, AC | Category tiles (sales, purchasing, inventory, customers, growth, staff); every chart clickable to the record list and then to transactions; comparison periods; export; saved view. | P2 |

#### API - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-API | API control centre | `/app/settings/api` | OW | API clients with scopes, usage, rate limits; create, rotate secret (shown once), revoke; documentation; test console; version history. | P2 |

#### APPROVALS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-APPROVALS | Approval queue | `/app/approvals` | OW, MG | Items awaiting the current user with type, requester, amount, reason and age; approve or reject with mandatory comment; threshold explanation; full history. | P1 |

#### BACKUP - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-BACKUP | Backup and restore | `/app/settings/backup` | OW | Backup status, last success and size; manual backup trigger; restore with preview of what changes and explicit warnings; recovery-mode state. | P1 |

#### BANKREC - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-BANKREC | Bank reconciliation | `/app/finance/reconciliation` | AC | Statement entry or import; matching to payments and receipts; differences; unmatched carry-forward; finalise with variance report. | P2 |

#### BARCODE - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-BARCODE | Barcode and label workspace | `/app/products/barcodes` | OW, MG, CA, WH | Barcode list per product with duplicate and conflict detection; generate internal codes; label designer entry; print sheet preview; scan test. | P1 |

#### CAMPAIGN - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CAMPAIGN | Campaigns | `/app/growth/campaigns` | OW, MG | List with state and performance; builder (audience, offer, window, channels, budget, eligibility); preview of affected customers; publish, schedule, pause, end; conversion report. | P2 |

#### COA - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-COA | Chart of accounts | `/app/finance/accounts` | OW, AC | Tree of accounts with type, code, currency, opening balance, active state; add, edit, deactivate with in-use protection. | P1 |

#### COLLECT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-COLLECT | Collection recording | `/field/collections` | SP, CA, AC | Customer and outstanding invoices; amount; method; reference; photo of receipt or cheque; allocation preview; queue when offline. | P1 |

#### COMMISSION - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-COMMISSION | Commissions | `/app/growth/commissions` | OW, AC, AGT | Commission rules; eligible ledger; approval; settlement batches; payout records; reversals linked to the original entry. | P2 |

#### CONFLICT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CONFLICT | Conflict resolution | `/app/sync/conflicts` | MG, OW | Side-by-side server versus device values by field; which document is affected; legal resolutions (keep mine, keep theirs, merge, discard, escalate); consequence text; resolution audit. | P0 |

#### CONSIGN - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CONSIGN | Consignment stock | `/field/consignment` | OW, MG, SP | Stock issued, sold, returned and on hand per salesperson; issue and return actions; document references. | P2 |
| SCR-CONSIGN-SETTLE | Salesperson settlement | `/field/consignment/{id}/settle` | OW, MG, AC, SP | Expected cash and stock versus returned; variance entry with reason; approval; ledger effect; print settlement. | P2 |

#### CONV - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CONV | Conversation | `/app/inbox/{conversationId}` | SUP, OW, MG | Thread with attachments and language switch; customer and order context panel; templates; internal notes; assignment and priority; AI draft reply; delivery status per message. | P1 |

#### COUNT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-COUNT | Stock counts and audits | `/app/inventory/counts` | OW, MG, WH | Task list; count sheet; scan-to-count; blind or open mode; variance review with value impact; supervisor approval; posted adjustment; printable variance report. | P1 |

#### DATA - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DATA | Data tools and duplicates | `/app/settings/data/quality` | OW, MG | Duplicate candidates for products and customers with side-by-side fields and merge choices; data-quality dashboard with counts and one-click fix-up lists. | P1 |

#### DEALS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DEALS | Deals | `/app/crm/deals` | OW, MG, SP | Pipeline and list views; value, probability, expected close, products of interest, owner, next step; won/lost with reason. | P2 |

#### DEVICES - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DEVICES | Device management | `/app/settings/devices` | OW, MG | Device list with name, branch, assigned user, role, last seen, app version, offline state; enroll; suspend; revoke with pending-work handling explained; local-data clearing disclosure. | P1 |

#### DIAG - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DIAG | Diagnostics and health | `/app/diagnostics` | OW | App version and build; service health; integration health; sync health; queue backlog; failed jobs; storage; backup state; support bundle export excluding secrets. | P1 |

#### DOCS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DOCS | Document hub | `/app/documents` | All | Registry with type, linked record, uploader, date, size, scan status; filters; preview; download via signed URL; retention notice. | P1 |

#### DRIVER - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DRIVER | Driver app | `/driver` | DRV | Assignment list; route with navigation; order and customer detail with contact; proof of delivery (signature, photo, OTP); partial and failed delivery with reason; status sync and offline queue. | P2 |

#### EXPENSE - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-EXPENSE | Expenses | `/app/expenses` | OW, AC, MG | Category, amount, tax, method, attachment, approval state; recurring templates; effect on cash/bank and profit; list with filters and export. | P1 |

#### FBR - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-FBR | FBR fiscal console | `/app/settings/fbr` | OW, AC | Credentials and connection test; per-invoice submission state with UIN and QR; rejection reasons in plain language; retry and amend; daily submission summary; outage state with policy explanation. | P1 |

#### FIELD - 3 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-FIELD-HOME | Salesperson home | `/field` | SP | Today's route and customers; orders to collect; outstanding collections; assigned stock; targets versus achievement; follow-ups due; offline badge and queue count; bottom navigation (route, customers, orders, collections, more). | P1 |
| SCR-FIELD-ORDER | Field order capture | `/field/orders/new` | SP | Customer; items via search, scan or suggestion; honest availability per line; promised date; notes; submit or save; works offline and queues. | P1 |
| SCR-FIELD-CAMPAIGN | Visit campaigns | `/field/campaigns` | SP | Campaign list for the salesperson; eligible customers with collection status; share order link or QR; record per-customer result. | P2 |

#### FITMENT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-FITMENT | Vehicle and part finder | `/app/fitment` | CA, MG, SP | Vehicle selector (make, model, year, variant, engine) or free code entry; results with fitment, cross-references, substitutes, availability; usable standalone and embedded in POS, demand and purchasing. | P1 |

#### IMPORT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-IMPORT | Guided import | `/app/settings/import` | OW, MG | Type selection; template download; column mapping; validation with row-level errors; preview; import with rollback window. | P1 |

#### INBOX - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-INBOX | Messaging inbox | `/app/inbox` | SUP, OW, MG | Channel tabs (WhatsApp, SMS, email, portal, internal); filters unread, assigned, customer, age; list with preview and status; bulk assign. | P1 |

#### INTEGRATIONS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-INTEGRATIONS | Integration centre | `/app/settings/integrations` | OW | Provider directory by category; connect with scopes; health; mapping; test; reconnect; disconnect; failure history; primary and fallback selection per capability. | P1 |

#### JOURNAL - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-JOURNAL | Journal entries | `/app/finance/journals` | AC, OW | Debit/credit lines with balance enforcement, reference, attachment, approval and posting; reversal instead of edit; audit trail. | P1 |

#### LEAD - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LEAD-DETAIL | Lead and deal detail | `/app/crm/leads/{id}` | OW, MG, SP | Contact, vehicle and interest, activity timeline, notes, tasks, documents; stage rules with exit criteria; loss reason; convert to customer; create quotation or order. | P2 |

#### LEADS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LEADS | Leads | `/app/crm/leads` | OW, MG, SP | List with source, owner, stage, value, last contact, next action, age; bulk assign and convert; filters and saved views. | P2 |

#### LEDGER - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LEDGER | Ledgers and books | `/app/finance/ledgers` | AC, OW | Account ledger, customer and supplier ledgers, cash book, bank book; every balance drills to entries and documents. | P1 |

#### LOG - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LOG-DETAIL | Log detail | `/app/logs/{id}` | OW, AC | What changed with before and after; actor, device, IP, reason; links to affected records; immutable; exportable. | P1 |

#### LOGS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LOGS | Logs and activity | `/app/logs` | OW, MG, AC | Category tabs (business audit, security, API, webhook, sync, AI, integration, error); filters by user, record, date, severity; retention notice; export for auditors. | P0 |

#### LOYALTY - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-LOYALTY | Loyalty | `/app/growth/loyalty` | OW, MG, CA | Earn and burn rules; points ledger with entry types; redemption limits; customer balance lookup; expiry policy. | P2 |

#### MARKET - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-MARKET | Marketplace connections | `/app/settings/marketplaces` | OW, MG | Per-channel connection; product mapping with unmatched list; price and stock sync rules; order imports; fulfilment push; sync centre with per-channel health and errors. | P2 |

#### MODULES - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-MODULES | Modules and plugins | `/app/settings/modules` | OW | Directory of installed, available, disabled and uninstallable modules with version, dependencies and health; enable, disable, upgrade, uninstall with preflight impact summary; honest disabled states elsewhere in the app. | P1 |

#### MOVEMENTS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-MOVEMENTS | Movement ledger | `/app/inventory/movements` | OW, MG, WH, AC | Every quantity change with type, source document, in/out, running balance, actor, time, reason; filters and export; no unexplained row anywhere. | P0 |

#### MYWORK - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-MYWORK | My work queue | `/app/my-work` | All | Personal queue merging pending approvals, overdue tasks, unread conversations, sync failures, AI actions awaiting review, documents requiring attention; each row actionable in place. | P2 |

#### ONBOARD - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ONBOARD | First-time setup wizard | `/onboarding` | OW | Business details; industry template; branches; units and currency; tax; accounts basics; optional opening import; users and roles; devices; print setup; go-live checklist. Resumable, skippable, progress shown. | P0 |

#### ORDER - 3 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ORDER-NEW | Order capture | `/app/sales/orders/new` | OW, MG, CA, SP | Customer and delivery method; expected date; line entry via scan, search, fitment or suggestion; availability honesty per line; campaign and referral codes; notes; save draft or submit. | P1 |
| SCR-ORDER-LIST | Order list | `/app/sales/orders` | OW, MG, CA, SP | Status filters (draft, submitted, confirmed, held, partial, fulfilled, cancelled); source column (POS, field, web, phone); outstanding quantity; bulk actions; export. | P1 |
| SCR-ORDER-DETAIL | Order detail | `/app/sales/orders/{id}` | OW, MG, CA, SP | Lines with fulfilment state; reservations; deposits; linked demand, quotation and invoice; full timeline; actions confirm, hold, release, cancel, fulfil with consequences. | P1 |

#### PAYMENT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PAYMENT | Payments and receipts | `/app/payments` | CA, AC, MG, SP | List with method, status and allocation; entry form with method-specific fields; apply to invoices with auto or manual allocation; balance preview; refund action; cheque lifecycle states. | P0 |

#### PIPELINE - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PIPELINE | Pipeline board | `/app/crm/pipeline` | OW, MG, SP | Kanban by stage with totals and WIP; drag or explicit stage action with required fields; toggle to table. | P2 |

#### PROD - 4 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PROD-LIST | Product list | `/app/products` | OW, MG, WH | Dense table with image, part number, name, brand, category, fitment summary, stock, price, margin (permission), status; filters for category, brand, stock state, missing barcode/fitment; multi-select bulk actions (price, category, activate, label print, export); quality flags column. | P0 |
| SCR-PROD-DETAIL | Product detail and editor | `/app/products/{id}` | OW, MG | Tabs: identity (SKU, part number, OEM, brand, category, unit, HS code, item type), descriptions (English and Urdu), media, barcodes, cross-references and superseded chain, fitment, pricing across levels, stocking (reorder levels, default bin, serial/batch/expiry flags), suppliers, custom fields, documents, history. Save and duplicate actions. | P0 |
| SCR-PROD-PRICING | Pricing and price history | `/app/products/{id}/pricing` | OW, MG | Price levels per branch, customer-specific overrides, quantity breaks, cost and margin (field-permissioned), effective dates, and a full change history with actor, reason and prior values. | P0 |
| SCR-PROD-BULK | Bulk price and cost tools | `/app/products/bulk-price` | OW, MG | Selection or filter scope; percent or amount change; rounding rule; effective date; preview of every affected row with old and new values; approval if required; reversible change record. | P1 |

#### QUOTE - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-QUOTE | Quotations | `/app/sales/quotations` | OW, MG, SP | List plus builder (customer, validity, terms, lines with optional pricing); revision history with compare; send and share; accepted/rejected/expired states; convert to order preserving accepted prices. | P1 |

#### RECV - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-RECV | Receivables and payables | `/app/finance/receivables` | OW, AC | Ageing buckets; customer and supplier balances; due-date calendar; dunning list with reminder actions; drill to documents. | P1 |

#### REPLENISH - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-REPLENISH | Replenishment planning | `/app/inventory/replenishment` | OW, MG | Suggested reorder by velocity, lead time, reorder level, season and open demand; grouped by supplier; editable quantities; convert to PO draft; override with reason. | P1 |

#### REPORT - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-REPORT-SALES | Sales register and day book | `/app/reports/sales-register` | OW, AC, MG | Day-wise register with cash/credit split, cashier and branch breakdown, tax summary; reconciles to the cash session; printable day-end. | P1 |
| SCR-REPORT-TAX | Tax reports | `/app/reports/tax` | AC, OW | Output and input tax by period and rate; register tying to invoices; mismatch warnings; export in connector format. | P1 |

#### RETURN - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-RETURN | Return and exchange | `/app/returns` and `/pos/returns` | CA, MG, OW | Find original invoice (number, scan, customer, date); line selection with quantity caps; reason taxonomy; refund method; restock decision; exchange builder with difference settlement; approval route; completion summary of stock, ledger and fiscal effects. | P1 |

#### ROLES - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ROLES | Roles, permissions and field visibility | `/app/settings/roles` | OW | Role list; permission matrix by module and action with scopes; approval limits; field-level visibility per role; access preview showing exactly what a user of that role would see; permission audit. | P0 |

#### ROUTES - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ROUTES | Routes | `/field/routes` | OW, MG, SP | Route list with customer sequence, visit frequency and last visit; map or list toggle; reorder stops; open a stop. | P1 |

#### SCAN - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SCAN | Universal scan resolver | `/scan` | All | Camera scanner plus manual entry; identifies the code type (product, invoice, label, membership card, order, PO, demand slip, shelf label); routes to the matching action; unknown-code path offers create demand, search, or create product by permission. | P1 |

#### SECURITY - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SECURITY | Security centre | `/app/settings/security` | OW, All | Password policy; session lifetime; MFA per role; IP and device restrictions; active sessions with revoke; login history; permission change audit. | P1 |

#### SHOP - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SHOP | Customer storefront | `/shop` | CUS | Browse by category, brand and vehicle; search and scan; customer-specific price and offers; availability honesty; cart; order placement; order history and tracking; invoices and statements; reorder; support chat; profile and language. | P2 |
| SCR-SHOP-SCAN | Customer scan-to-order | `/shop/scan` | CUS | Camera scan; resolved product with price and availability; add to draft order; unknown code routes to a demand with photo and description; scan list becomes a draft order. | P2 |

#### STATEMENTS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-STATEMENTS | Financial statements | `/app/finance/statements` | OW, AC | Trial balance, profit and loss, balance sheet, cash flow; period comparison; print and export; reconciles to the day book. | P1 |

#### STOCK - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-STOCK | Stock overview | `/app/inventory/stock` | OW, MG, WH | Filters (branch, warehouse, bin, category, brand, supplier, stock state); columns on hand, reserved, available, incoming, on order, average cost, value; low-stock and out-of-stock flags; totals; bulk actions (transfer, adjust, count, label). | P0 |
| SCR-STOCK-DETAIL | Stock detail | `/app/inventory/stock/{productId}` | OW, MG, WH, AC | Location breakdown, movement history, reservations, purchase and sales history, transfers, cost trail, bin positions, availability promise; action buttons for transfer, adjust, count, reorder. | P0 |

#### SUPPORT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SUPPORT | Support cases and complaints | `/app/support/cases` | SUP, OW, MG | Case list with status, owner, SLA age, priority; case detail linking customer, invoices, orders, demands, deliveries and history; resolution note; follow-up task. | P1 |

#### SYNC - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SYNC | Sync centre | `/app/sync` | All | Connection state and history; queue with per-item state (queued, sending, accepted, conflict, rejected, retryable); last successful sync per entity; data freshness; storage usage; manual retry; failed-item detail. | P0 |

#### TASK - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-TASK-DETAIL | Task detail | `/app/tasks/{id}` | All | Fields (title, type, due, reminder, priority, assignee, linked record); outcome on completion; snooze with reason; attachments; timeline. | P1 |

#### TASKS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-TASKS | Tasks | `/app/tasks` | All | List, board and calendar views; filters assignee, due, priority, linked record, status; overdue highlighting; bulk complete, reassign, reschedule. | P1 |

#### TIMELINE - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-TIMELINE | Activity timeline | `/app/activity` | OW, MG, SP, SUP | Unified filterable stream of calls, visits, messages, quotes, orders, payments, tasks and notes per record or per business, with actor and time. | P2 |

#### TRANSFER - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-TRANSFER | Transfers | `/app/inventory/transfers` | OW, MG, WH | List with in-transit state; builder (from, to, lines, quantities); dispatch with picked quantities; receive with short/damaged variance; per-stage stock correctness; approval where configured. | P1 |

#### USERS - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-USERS | Users | `/app/settings/users` | OW | Directory with role, branch scope, status, last login, devices and sessions; invite, deactivate, reset, impersonation view (audited). | P0 |

#### VENDOR - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-VENDOR | Supplier portal | `/vendor` | VEN | Assigned purchase orders with lines and terms; confirm quantity or propose alternatives; respond with ETA or shortage; shared stock/sold data only if the business allows; upload invoice or delivery note; status. | P2 |

#### VISIT - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-VISIT | Visit record | `/field/visit/{customerId}` | SP | Check in; customer summary with balance and history; purpose; outcome; notes and photos; order or demand capture; collection entry; next follow-up date; check out with duration; offline-capable. | P1 |

#### WARRANTY - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-WARRANTY | Warranty claims | `/app/sales/warranty` | MG, SUP | Claim list and detail; part, serial/batch, purchase reference, failure description, photos; status through supplier submission, acceptance, replacement, rejection; linked replacement sale or return; customer communication. | P2 |

#### WEBHOOK - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-WEBHOOK | Webhook control centre | `/app/settings/webhooks` | OW | Endpoints with event subscriptions, secret, filters, pause/resume; test send; delivery log with event id, response, latency, attempts and failure reason; replay; event catalogue browser. | P2 |

#### DOMAIN - 5 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-DOMAIN-LIST | Domain list | `/app/settings/domains` | OW | List of all custom domains with status (pending/verifying/active/ssl-expiring/dns-broken/expired), primary domain marker, SSL expiry date, DNS health indicator, add domain button, per-domain actions (view DNS, manage SSL, remove). | P0 |
| SCR-DOMAIN-ADD | Add domain | `/app/settings/domains/new` | OW | Domain name input with validation, DNS record generation (A, CNAME, TXT), verification status, copy-to-clipboard for DNS records, help text explaining how to point DNS, cancel and verify buttons. | P0 |
| SCR-DOMAIN-DNS | DNS configuration | `/app/settings/domains/{domainId}/dns` | OW | List of DNS records (type, name, value, TTL), add/edit/delete record actions, propagation checker, last-checked timestamp, help text. | P0 |
| SCR-DOMAIN-SSL | SSL management | `/app/settings/domains/{domainId}/ssl` | OW | SSL certificate status (pending/issued/expiring/expired), issue date, expiry date, auto-renew toggle, manual renew button, certificate details, download certificate button. | P0 |
| SCR-DOMAIN-HEALTH | Domain health | `/app/settings/domains/{domainId}/health` | OW | Health timeline (last 30 days), DNS resolution status, SSL status, routing status, last-check timestamp, alert configuration. | P1 |

#### SLA - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SLA-POLICIES | SLA policies | `/app/settings/sla` | OW | List of SLA policies with name, scope, duration, calendar, escalation rules, priority, enabled state. Builder with name, scope (tenant/branch/customer tier/channel/document type), duration (hours/business hours/business days/calendar days/custom), calendar (24x7/business hours/custom), escalation rules (50%/80%/100% thresholds with actions), priority. | P0 |
| SCR-SLA-MONITOR | SLA monitor | `/app/sla-monitor` | OW, MG | Live SLA status across all time-bound promises: support cases, returns, demands, deliveries, vendor onboarding. Per-item status (on-track/at-risk/breached/resolved), time remaining, escalation status, filter by type/status/priority. | P1 |

#### WHITELABEL - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-WHITELABEL | White-label settings | `/app/settings/whitelabel` | OW | Logo upload (shell, login, PWA icon, splash screen), favicon upload, brand colour picker (extending theme), email sender domain configuration, PWA name and short name, login screen customisation (background, tagline), theme selection, preview, save, reset to defaults. | P1 |
| SCR-OEM-PACKAGE | OEM package (future) | `/app/settings/oem` | OW | Full OEM configuration: custom domain, custom support contact, custom legal entity, custom terms of service, custom privacy policy. (Future; not shipped in v3.2.) | P2 |

#### AI-GOV - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-AI-GOVERNANCE | AI governance | `/app/settings/ai/governance` | OW | AI autonomy level per role and per task class (View Only / Suggest / Suggest + Draft / Execute With Approval / Autonomous). Visual matrix with roles on one axis and task classes on the other, cell shows current level, click to change. Help text explaining each level. Save, reset to defaults. | P1 |
| SCR-AI-AUTONOMY-MATRIX | AI autonomy matrix | `/app/settings/ai/autonomy` | OW | Detailed view of AI permissions per role: read, suggest, draft, execute, autonomous. Per-module breakdown. Audit trail of changes. | P1 |

#### CURRENCY - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-CURRENCY-WIDGET-SETTINGS | Currency widget settings | `/app/settings/currency` | OW | List of currencies with enable/disable toggle, display order (drag to reorder), favourites (pin to start), base currency selector, FX source selector (free API / paid API / manual rate), FX provider configuration, test connection button, save. | P1 |

#### SECURITY-LOCK - 2 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-SECURITY-LOCK | Security & screen lock | `/app/settings/security/lock` | OW | Guided mode toggle, active operator display, idle countdown (live), lockout guard (tries to cooldown), enrolled staff / active sessions count. Terminal lock & quick PIN: set PIN (4-6 digits), lock screen now button, lock counter POS shortcut (Alt+L). Auto-lock timeouts: global ERP idle (off/30s/60s/120s/300s/600s/custom), counter POS idle (use global/15s/30s/60s/120s/custom). Auto-lock scope (all surfaces or specific). Required unlock credential (Quick PIN / full password / biometric). Max failed attempts + lockout cooldown. Event-based locks: drawer close, sale complete, tab hidden/blur, offline grace. Custom lock rules builder: name, surface, trigger, idle seconds, enabled/paused. Active terminal sessions: list with device, surface, state, revoke. Enrolled staff & PINs: list with status, role, suspend. Audit log: AUTH_LOGIN, AUTH_LOGOUT, TERMINAL_LOCKED, LOCKOUT, PIN_CHANGED, SESSION_REVOKED. | P0 |
| SCR-DEVICE-TRUST | Device trust | `/app/settings/security/trust` | OW, MG | Device trust rules (known device, new device challenge). List of trusted devices with name, fingerprint, last seen, trust level. Add trusted device, remove trusted device. New device challenge configuration. | P1 |

#### WORKFLOW - 3 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-WORKFLOW-BUILDER | Workflow builder | `/app/settings/workflows/builder` | OW | Visual workflow builder with named steps, responsible role/user per step, transitions with conditions, SLA timers per step, escalation rules, delegation rules, auto-approval rules, multi-level approval support, dynamic approvers (resolved at runtime), conditional routing. Sequential, parallel and conditional patterns. Save, test, activate. | P0 |
| SCR-WORKFLOW-RULES | Workflow rules | `/app/settings/workflows/{workflowId}/rules` | OW | Workflow rules: conditions, actions, escalation, delegation. Per-rule configuration. | P0 |
| SCR-WORKFLOW-MONITOR | Workflow monitor | `/app/workflows/monitor` | OW, MG | Live workflow status across all workflows. Per-workflow status (active/paused/completed), current step, time in step, SLA status, filter by workflow/status/assignee. | P1 |

#### VCE - 16 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-VCE-PORTAL | Vendor portal builder | `/app/vendor-ecosystem/portal` | OW | Dynamic section builder: list of sections (orders, products, inventory, payouts, analytics, customers, support, returns, marketing, documents, advertisements, campaigns, reviews, chat, warehouse stock, finance, settlement, API, AI assistant), per-section visibility (show/hide/read-only/editable/approval-required), per-vendor/group/type/category/country/plan/role/custom-rule configuration. Preview, save. | P0 |
| SCR-VCE-PERMS | Vendor permissions matrix | `/app/vendor-ecosystem/permissions` | OW | Visual matrix: vendors/vendor groups/vendor types/categories/countries/plans/roles on one axis, permissions on the other. Cell shows granted/denied, click to change. Custom rules builder. Save. | P0 |
| SCR-VCE-OWNERSHIP | Inventory ownership framework | `/app/vendor-ecosystem/ownership` | OW, VEN | Three-way ownership view: physical holder, financial owner, fulfilment owner. Per-record breakdown. Filter by ownership type. | P0 |
| SCR-VCE-FULFILL | Fulfilment engine | `/app/vendor-ecosystem/fulfilment` | OW, VEN | Fulfilment model selection (FBP/FBV/FBD/FBL/FBA/FBW/Dropship/Hybrid) per order/product/region. Rule-based routing builder. Preview, save. | P0 |
| SCR-VCE-WH-VIEW | Vendor warehouse visibility | `/app/vendor-ecosystem/warehouse` | VEN, OW | Vendor view of stock, reserved, available, picking, packing, in transit, returned, quarantined, damaged, lost, disposed, cycle count variance, ageing inventory, dead inventory. Configurable visibility per vendor. | P1 |
| SCR-VCE-PROD-GOV | Vendor product governance | `/app/vendor-ecosystem/product-governance` | OW, VEN | Per-vendor control: create product, edit product, clone product, upload images, change price, change SKU, change weight, change tax, publish listing, delete product, submit for review. Each toggle independently configurable. | P0 |
| SCR-VCE-PRICING | Vendor pricing control | `/app/vendor-ecosystem/pricing` | OW, VEN | Vendor pricing rules: cost plus, margin, markup, commission, channel pricing, region pricing, tier pricing, B2B pricing, B2C pricing, contract pricing, VIP pricing. Rules engine builder. Preview, save. | P0 |
| SCR-VCE-CUST-ACCESS | Vendor customer access control | `/app/vendor-ecosystem/customer-access` | OW, VEN | Per-vendor control: see customer name, see phone, see email, chat customer, call customer, see address, export customer, view order history. Sensitive data masking. | P1 |
| SCR-VCE-COMMS | Vendor communications hub | `/app/vendor-ecosystem/comms` | VEN, OW | Vendor chat, WhatsApp, SMS, email, tickets, announcements, broadcasts, AI-translated communication. Conversation list, conversation view, templates. | P1 |
| SCR-VCE-SETTLE | Vendor settlement engine | `/app/vendor-ecosystem/settlements` | OW, VEN, AC | Vendor settlements with ten fee types: commission, storage fees, fulfilment fees, advertising fees, penalty fees, return fees, subscription fees, reward credits, manual adjustments, tax deductions. Auto-generated statements. Per-settlement breakdown, approval, payment release. | P0 |
| SCR-VCE-PERF | Vendor performance center | `/app/vendor-ecosystem/performance` | OW, VEN | Vendor metrics: SLA, cancellation rate, defect rate, returns %, refund %, delivery time, review score, response time, inventory accuracy, late shipment %. Configurable scoring. Trend charts. | P1 |
| SCR-VCE-AI | Vendor AI copilot | `/app/vendor-ecosystem/ai` | VEN | Vendor AI with permission-gated capabilities: draft listings, generate SEO, generate descriptions, generate keywords, generate images, analyse pricing, analyse competitors, suggest reorders, suggest bundles, forecast demand, answer vendor questions. Chat interface. | P2 |
| SCR-VCE-APP-BUILDER | Vendor app builder | `/app/vendor-ecosystem/app-builder` | OW | Vendor mobile app feature selector: orders, inventory, products, analytics, messaging, returns, fulfilment, settlements, AI, custom modules. Per-feature enable/disable. Preview, save. | P2 |
| SCR-VCE-COMPLIANCE | Vendor compliance center | `/app/vendor-ecosystem/compliance` | OW, VEN | Vendor KYC, tax certificates, licenses, insurance, contracts, NDA. Expiry tracking, risk scoring, automatic suspension rules. Per-vendor compliance status. | P1 |
| SCR-VCE-TOWER | Vendor marketplace control tower | `/app/vendor-ecosystem/tower` | OW | Owner dashboard: total vendors, revenue, GMV, fulfilment mix, settlement risk, vendor SLA violations, commission earnings, marketplace health score, top vendors, top categories, vendor growth, vendor churn. Charts and tables. | P1 |
| SCR-VCE-POLICY | Vendor policy engine | `/app/vendor-ecosystem/policies` | OW | Visual policy builder for vendor rules. Rule examples: IF Vendor Type = Gold THEN Marketplace Fee = 3%; IF Category = Electronics THEN Require Product Approval; IF Return Rate > 20% THEN Suspend Listings; IF Rating < 2.5 THEN Manual Review; IF Vendor Country = Pakistan THEN Enable COD; IF Vendor Plan = Enterprise THEN Enable Customer Chat. Rule list, rule builder, test rule, save. | P0 |

#### EXT - 4 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-EXT-CAPTURE | Extension product capture | `extension://capture` | All | Capture product from any web page: title, description, images, price, URL. Send to ERP as draft product. | P1 |
| SCR-EXT-MONITOR | Extension price monitoring | `extension://monitor` | All | Monitor prices of selected products across marketplaces. Alerts on price changes. | P1 |
| SCR-EXT-ACTIONS | Extension quick actions | `extension://actions` | All | Quick ERP actions: create customer, create order, create demand, search product, search customer. | P1 |
| SCR-EXT-AI | Extension AI assistant | `extension://ai` | All | AI assistant in extension: ask questions, get suggestions, draft content. | P2 |

#### PWA - 4 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-PWA-CONTROL | PWA control center | `/app/pwa/control` | All | PWA install status, update status, sync status, storage usage, offline queue, connectivity state. | P1 |
| SCR-PWA-SYNC | Background sync center | `/app/pwa/sync` | All | Pending sync, failed sync, last sync, conflict count. Per-item status, retry. | P1 |
| SCR-PWA-DEVICES | Device capability center | `/app/pwa/devices` | All | Camera, GPS, notifications, biometrics, NFC, Bluetooth status and permissions. | P1 |
| SCR-PWA-OFFLINE | Offline command center | `/app/pwa/offline` | All | Outbox, drafts, failed uploads, conflicts, replay queue. Per-item status, retry, discard. | P1 |

#### MOBILE - 6 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-MOBILE-DASH | Mobile dashboard | `/mobile/dashboard` | All | Role-aware mobile dashboard with KPI cards, charts, action queues. | P1 |
| SCR-MOBILE-ACTIONS | Mobile quick actions | `/mobile/actions` | All | Mobile quick actions: sale, purchase, product, inventory, payment, collection. | P1 |
| SCR-MOBILE-SCAN | Mobile scan center | `/mobile/scan` | All | Mobile barcode, QR, OCR, document scanning, serial number scanning. | P1 |
| SCR-MOBILE-INBOX | Mobile inbox | `/mobile/inbox` | All | Mobile tasks, approvals, notifications, AI suggestions, messages. | P1 |
| SCR-MOBILE-AI | Mobile AI assistant | `/mobile/ai` | All | Mobile AI assistant: draft actions, product creation, stock recommendations, pricing recommendations, reports, insights. | P2 |
| SCR-MOBILE-SECURITY | Mobile device security | `/mobile/security` | All | Mobile PIN, biometrics, device trust, session control, active devices. | P1 |

#### RETURN-RMA - 4 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-RETURN-RMA | Returns RMA center | `/app/returns/rma` | OW, MG, CUS | Amazon-style RMA workflow: return request (original order lookup, item selection, reason taxonomy, photo/video evidence, preferred resolution, pickup/drop-off choice, auto-generated return label with QR, SLA timer). | P1 |
| SCR-RETURN-INSPECTION | Return inspection | `/app/returns/{returnId}/inspection` | OW, WH | Receive returned item, inspection checklist with photos, disposition decision (restock/refurbish/quarantine/destroy/return-to-vendor), condition grading (new/like-new/good/fair/damaged). | P1 |
| SCR-RETURN-DISPOSITION | Return disposition | `/app/returns/{returnId}/disposition` | OW, WH | Disposition execution: refund trigger / replacement dispatch / credit note. Customer notification at each step. | P1 |
| SCR-RETURN-SELF-SERVICE | Customer self-service returns | `/shop/returns` | CUS | Customer-initiated returns from storefront: eligible returns list, initiate return with reason + photos, track status, print label, choose refund method. | P2 |

#### ACR - 1 screens

| Screen | Name | Route | Roles | Must contain | Priority |
| --- | --- | --- | --- | --- | --- |
| SCR-ACR | Abandoned cart recovery | `/app/growth/abandoned-carts` | OW, MG | AI-driven abandoned cart recovery: detection, personalised message sequences (1h/24h/72h configurable), offer nudge (optional discount), sales team queue for high-value abandons, analytics (recovery rate, revenue recovered). | P2 |


### Appendix B - Every screen, with its route, roles and priority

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


### Appendix C - The language register for every screen

Every registered screen, with its simple-English purpose, the people who use it, and its primary action in all three languages. The purposes are written in the specification language; the actions are product strings, and are the values that live in the translation store. Wording is drawn from the shared vocabulary in Part 24.2, so the same word means the same thing on all 195 screens.

**195 screens in 103 families.**

| Screen | Name | Simple purpose | Who uses it | Primary action - English / Urdu / Roman Urdu |
| --- | --- | --- | --- | --- |
| SCR-ADJUST | Stock adjustment | correct stock with a reason, and keep the audit trail | OW, MG, WH | Save / محفوظ کریں / Save karein |
| SCR-AGENT | Referral agents | referral agents, memberships and what they earned | OW, MG, AGT | Save / محفوظ کریں / Save karein |
| SCR-AI | AI assistant panel | ask a question or get a draft, with a person deciding before anything is saved | All | Review / جائزہ لیں / Jaiza lein |
| SCR-ANALYTICS | Analytics directory and drill-down | compare periods and find where the money and the stock went | OW, MG, AC | View / دیکھیں / Dekhein |
| SCR-API | API control centre | API keys and access for systems that talk to the ERP | OW | Create / بنائیں / Banayein |
| SCR-APPROVALS | Approval queue | decide the things that need a second person: discounts, credit, adjustments | OW, MG | Approve / منظوری دیں / Manzoori dein |
| SCR-BACKUP | Backup and restore | backups: what was taken, where it is, and whether it restores | OW | Open / کھولیں / Kholain |
| SCR-BANKREC | Bank reconciliation | match the bank statement against what the books say | AC | Match / ملائیں / Milayein |
| SCR-BARCODE | Barcode and label workspace | print and assign labels so anything on the shelf can be scanned | OW, MG, CA, WH | Print / پرنٹ کریں / Print karein |
| SCR-CAMPAIGN | Campaigns | campaigns to the right customers, with consent respected | OW, MG | Send / بھیجیں / Bhejein |
| SCR-CASH | Cash session | open, close and reconcile the counter drawer | CA, MG, OW | Match / ملائیں / Milayein |
| SCR-CMD | Command palette | do anything from the keyboard without hunting through menus | All | Open / کھولیں / Kholain |
| SCR-COA | Chart of accounts | the chart of accounts: which head every posting lands in | OW, AC | Save / محفوظ کریں / Save karein |
| SCR-COLLECT | Collection recording | record money collected in the field and reconcile it | SP, CA, AC | Record collection / وصولی درج کریں / Wusooli darj karein |
| SCR-COMMISSION | Commissions | who earned what, and whether it has been settled | OW, AC, AGT | Approve / منظوری دیں / Manzoori dein |
| SCR-CONFLICT | Conflict resolution | settle two versions of the same record, with both values shown | MG, OW | Fix now / ابھی حل کریں / Abhi hal karein |
| SCR-CONSIGN | Consignment stock | track stock that sits with a salesman or a customer but is still yours | OW, MG, SP | View / دیکھیں / Dekhein |
| SCR-CONSIGN-SETTLE | Salesperson settlement | track stock that sits with a salesman or a customer but is still yours | OW, MG, AC, SP | View / دیکھیں / Dekhein |
| SCR-CONV | Conversation | one conversation in full, with its order or complaint attached | SUP, OW, MG | Send / بھیجیں / Bhejein |
| SCR-COUNT | Stock counts and audits | count what is actually on the shelf and reconcile the difference | OW, MG, WH | Start count / گنتی شروع کریں / Ginti shuru karein |
| SCR-CUS-LIST | Customer list | see the record of a customer: purchases, balance, credit and preferences | OW, MG, CA, SP | Save / محفوظ کریں / Save karein |
| SCR-CUS-DETAIL | Customer profile | see the record of a customer: purchases, balance, credit and preferences | OW, MG, CA, SP, SUP | Save / محفوظ کریں / Save karein |
| SCR-CUS-CREDIT | Credit and exposure | see the record of a customer: purchases, balance, credit and preferences | OW, MG | Save / محفوظ کریں / Save karein |
| SCR-CUS-STATEMENT | Statement of account | see the record of a customer: purchases, balance, credit and preferences | OW, MG, AC, SUP | Save / محفوظ کریں / Save karein |
| SCR-CUS-REORDER | Reorder suggestions | see the record of a customer: purchases, balance, credit and preferences | CUS, SP, OW | Save / محفوظ کریں / Save karein |
| SCR-DASH | Owner dashboard | the few numbers that tell you how the business is doing right now | OW, MG, AC | View / دیکھیں / Dekhein |
| SCR-DASH-ROLE | Role dashboards | the few numbers that tell you how the business is doing right now | All | View / دیکھیں / Dekhein |
| SCR-DATA | Data tools and duplicates | demo data, resets and exports, controlled by the owner | OW, MG | Export / برآمد کریں / Export karein |
| SCR-DEALS | Deals | a deal in progress: value, owner, next action and outcome | OW, MG, SP | Save / محفوظ کریں / Save karein |
| SCR-DEM-DASH | Demand dashboard | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG, SP | Create / بنائیں / Banayein |
| SCR-DEM-LIST | Demand list | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG, SP, SUP | Create / بنائیں / Banayein |
| SCR-DEM-NEW | Demand capture | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG, CA, SP | Create / بنائیں / Banayein |
| SCR-DEM-DETAIL | Demand detail | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG, SP, SUP | Create / بنائیں / Banayein |
| SCR-DEM-FIND | Find It workflow | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG, SP | Create / بنائیں / Banayein |
| SCR-DEM-SOURCE | Order It workflow | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG | Create / بنائیں / Banayein |
| SCR-DEM-ARRIVE | Arrival workflow | record what a customer needs even when it is not in stock, and chase it to the end | OW, MG, WH | Create / بنائیں / Banayein |
| SCR-DEVICES | Device management | a screen of the DEVICES area | OW, MG | Open / کھولیں / Kholain |
| SCR-DIAG | Diagnostics and health | the health of the system, in language an administrator can act on | OW | View / دیکھیں / Dekhein |
| SCR-DOC-AI | Document intake with AI extraction | one document in full, with versions and who can see it | OW, MG, WH, AC | View / دیکھیں / Dekhein |
| SCR-DOCS | Document hub | the document hub: scan, store and find any paper | All | Add / شامل کریں / Shamil karein |
| SCR-DRIVER | Driver app | the stops of the day, proof of delivery and cash collected | DRV | Mark delivered / ڈیلیوری درج کریں / Delivery darj karein |
| SCR-EXPENSE | Expenses | record a business expense with its receipt and category | OW, AC, MG | Save / محفوظ کریں / Save karein |
| SCR-FBR | FBR fiscal console | tax submission settings and the record of what was sent | OW, AC | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-FIELD-HOME | Salesperson home | the day of a salesman: route, visits, orders and collections | SP | Open / کھولیں / Kholain |
| SCR-FIELD-ORDER | Field order capture | the day of a salesman: route, visits, orders and collections | SP | Open / کھولیں / Kholain |
| SCR-FIELD-CAMPAIGN | Visit campaigns | the day of a salesman: route, visits, orders and collections | SP | Open / کھولیں / Kholain |
| SCR-FITMENT | Vehicle and part finder | record which vehicles a part fits, so the counter can sell by vehicle | CA, MG, SP | Save / محفوظ کریں / Save karein |
| SCR-GRN | Goods receipt (GRN) | receive what a supplier delivered and record what was short or damaged | OW, MG, WH | Save / محفوظ کریں / Save karein |
| SCR-IMPORT | Guided import | bring data in from a spreadsheet, with a dry run first | OW, MG | Import / درآمد کریں / Import karein |
| SCR-INBOX | Messaging inbox | one shared place for incoming messages from every channel | SUP, OW, MG | View / دیکھیں / Dekhein |
| SCR-INTEGRATIONS | Integration centre | the outside services this business uses, and their health | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-INV-LIST | Invoice list | see a bill or invoice in full, print it again, and follow what happened to it | OW, MG, CA, AC | Print / پرنٹ کریں / Print karein |
| SCR-INV-DETAIL | Invoice detail | see a bill or invoice in full, print it again, and follow what happened to it | OW, MG, CA, AC | Print / پرنٹ کریں / Print karein |
| SCR-JOURNAL | Journal entries | a journal entry in full, with its lines and its source document | AC, OW | Post / پوسٹ کریں / Post karein |
| SCR-LEAD-DETAIL | Lead and deal detail | one potential customer in full: history, needs and next step | OW, MG, SP | Save / محفوظ کریں / Save karein |
| SCR-LEADS | Leads | people who may become customers, and where each one stands | OW, MG, SP | Add / شامل کریں / Shamil karein |
| SCR-LEDGER | Ledgers and books | the account ledger: every posting on one head, in order | AC, OW | View / دیکھیں / Dekhein |
| SCR-LOG-DETAIL | Log detail | one audit record in full, with the before and after | OW, AC | View / دیکھیں / Dekhein |
| SCR-LOGIN | Sign in | sign in safely, and recover access without a support call | All | Open / کھولیں / Kholain |
| SCR-LOGS | Logs and activity | the audit trail: who changed what, when, and from where | OW, MG, AC | View / دیکھیں / Dekhein |
| SCR-LOYALTY | Loyalty | points, rewards and membership that customers can see | OW, MG, CA | Save / محفوظ کریں / Save karein |
| SCR-MARKET | Marketplace connections | marketplaces and channels: what is listed, what came in, what went back | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-MODULES | Modules and plugins | which capabilities this business has turned on | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-MOVEMENTS | Movement ledger | follow every movement of an item: in, out, and why | OW, MG, WH, AC | View / دیکھیں / Dekhein |
| SCR-MSG | Message composer | messages to customers on the channel they read | OW, MG, SUP | Send / بھیجیں / Bhejein |
| SCR-MYWORK | My work queue | your own queue: approvals, tasks and follow-ups waiting on you | All | View / دیکھیں / Dekhein |
| SCR-NOTIF | Notification centre | see what changed and what needs a decision today | All | View / دیکھیں / Dekhein |
| SCR-ONBOARD | First-time setup wizard | get a new business set up: country, taxes, branches, people and data | OW | Save / محفوظ کریں / Save karein |
| SCR-ORDER-NEW | Order capture | customer orders: take, confirm, allocate and deliver | OW, MG, CA, SP | Create / بنائیں / Banayein |
| SCR-ORDER-LIST | Order list | customer orders: take, confirm, allocate and deliver | OW, MG, CA, SP | Create / بنائیں / Banayein |
| SCR-ORDER-DETAIL | Order detail | customer orders: take, confirm, allocate and deliver | OW, MG, CA, SP | Create / بنائیں / Banayein |
| SCR-PAYMENT | Payments and receipts | record money in and out against the right document | CA, AC, MG, SP | Take payment / ادائیگی لیں / Adaigi lein |
| SCR-PIPELINE | Pipeline board | see every opportunity by stage and move it forward | OW, MG, SP | View / دیکھیں / Dekhein |
| SCR-PO-LIST | Purchase order list | a purchase order in full: lines, delivery, and what has arrived | OW, MG | Create / بنائیں / Banayein |
| SCR-PO-DETAIL | Purchase order builder and detail | a purchase order in full: lines, delivery, and what has arrived | OW, MG | Create / بنائیں / Banayein |
| SCR-PO-MATCH | Purchase invoice matching | a purchase order in full: lines, delivery, and what has arrived | OW, AC | Create / بنائیں / Banayein |
| SCR-POS | POS main | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-POS-CHOOSER | Ambiguous barcode chooser | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-POS-CUSTOMER | Customer picker and quick create | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-POS-DEMANDS | Customer outstanding demands at checkout | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-POS-HELD | Held bills | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-POS-PAY | Payment | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-POS-RECEIPT | Receipt, print and share | sell at the counter quickly, online or offline, and take payment | CA, MG | Complete sale / فروخت مکمل کریں / Farokht mukammal karein |
| SCR-PRN | Print workspace | design and print documents: bills, vouchers, labels and forms | OW, MG, CA | Print / پرنٹ کریں / Print karein |
| SCR-PRN-DESIGN | Template designer | design and print documents: bills, vouchers, labels and forms | OW, MG | Print / پرنٹ کریں / Print karein |
| SCR-PROD-LIST | Product list | add and maintain a product with its codes, prices and stock rules | OW, MG, WH | Save / محفوظ کریں / Save karein |
| SCR-PROD-DETAIL | Product detail and editor | add and maintain a product with its codes, prices and stock rules | OW, MG | Save / محفوظ کریں / Save karein |
| SCR-PROD-PRICING | Pricing and price history | add and maintain a product with its codes, prices and stock rules | OW, MG | Save / محفوظ کریں / Save karein |
| SCR-PROD-BULK | Bulk price and cost tools | add and maintain a product with its codes, prices and stock rules | OW, MG | Save / محفوظ کریں / Save karein |
| SCR-PUR-RETURN | Purchase returns | buy: what to order, from whom, and at what price | OW, MG | Create / بنائیں / Banayein |
| SCR-QUOTE | Quotations | give a customer a price in writing that can become an order | OW, MG, SP | Create / بنائیں / Banayein |
| SCR-RECV | Receivables and payables | record money received against the balance of a customer | OW, AC | Take payment / ادائیگی لیں / Adaigi lein |
| SCR-REPLENISH | Replenishment planning | see what is running out and what to order before it does | OW, MG | Create / بنائیں / Banayein |
| SCR-REPORT-SALES | Sales register and day book | one report in full, with its filters, totals and source records | OW, AC, MG | Export / برآمد کریں / Export karein |
| SCR-REPORT-TAX | Tax reports | one report in full, with its filters, totals and source records | AC, OW | Export / برآمد کریں / Export karein |
| SCR-RETURN | Return and exchange | take goods back, decide whether they go back to stock, and refund correctly | CA, MG, OW | Refund / رقم واپس کریں / Raqam wapas karein |
| SCR-ROLES | Roles, permissions and field visibility | what a role can see and do, field by field where needed | OW | Save / محفوظ کریں / Save karein |
| SCR-ROUTES | Routes | plan and assign the routes salesmen and drivers actually run | OW, MG, SP | Save / محفوظ کریں / Save karein |
| SCR-RPT-CATALOG | Report catalogue | the reports the business actually runs on, per role | All | Export / برآمد کریں / Export karein |
| SCR-RPT | Report runner | the reports the business actually runs on, per role | All | Export / برآمد کریں / Export karein |
| SCR-RPT-BUILDER | Report builder | the reports the business actually runs on, per role | OW, MG | Export / برآمد کریں / Export karein |
| SCR-RPT-SAVED | Saved views and schedules | the reports the business actually runs on, per role | OW, MG | Export / برآمد کریں / Export karein |
| SCR-SCAN | Universal scan resolver | do a job by scanning, without typing | All | Scan / اسکین کریں / Scan karein |
| SCR-SEARCH | Global search | find any record by name, code or number without knowing where it lives | All | Search / تلاش کریں / Talash karein |
| SCR-SECURITY | Security centre | sign-in rules, sessions, devices and suspicious activity | OW, All | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-CATALOG | Categories, brands, units, tax codes, price levels | every setting the owner can change without a developer | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-CUSTOMER | Customer types and pricing | every setting the owner can change without a developer | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-STORAGE | Storage and Drive administration | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-AI | AI settings | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-KB | Knowledge base | every setting the owner can change without a developer | OW, MG, SUP | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET | Settings centre | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-BIZ | Business profile | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-BRANCH | Branches and locations | every setting the owner can change without a developer | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-NAV | Menu, terminology and columns | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-TAX | Tax configuration | every setting the owner can change without a developer | OW, AC | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-PAY | Payment methods and gateways | every setting the owner can change without a developer | OW, AC | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-MSG | Messaging and templates | every setting the owner can change without a developer | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-NOTIF | Notification rules | every setting the owner can change without a developer | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-OFFLINE | Offline policy | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-WORKFLOW | Workflow and status builder | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-CUSTOM | Custom fields | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-PREF | Appearance, language and accessibility | every setting the owner can change without a developer | All | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SET-DATA | Data protection, retention and demo data | every setting the owner can change without a developer | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SHELL | Global app shell | the frame every screen sits in: who you are, which business and branch, and what needs your attention | All | Open / کھولیں / Kholain |
| SCR-SHOP | Customer storefront | the storefront: what customers see and can order | CUS | Publish / شائع کریں / Shayaa karein |
| SCR-SHOP-SCAN | Customer scan-to-order | the storefront: what customers see and can order | CUS | Publish / شائع کریں / Shayaa karein |
| SCR-STATEMENTS | Financial statements | what a customer or supplier owes, and what it was for | OW, AC | Print / پرنٹ کریں / Print karein |
| SCR-STOCK | Stock overview | see what is in stock, where it is, and what it is worth | OW, MG, WH | View / دیکھیں / Dekhein |
| SCR-STOCK-DETAIL | Stock detail | see what is in stock, where it is, and what it is worth | OW, MG, WH, AC | View / دیکھیں / Dekhein |
| SCR-SUP-COMPARE | Supplier comparison | see the record of a supplier: what we bought, what we owe, what is coming | OW, MG | View / دیکھیں / Dekhein |
| SCR-SUPPORT | Support cases and complaints | complaints and cases, with an owner and a promise date | SUP, OW, MG | Assign / تفویض کریں / Tafweez karein |
| SCR-SYNC | Sync centre | see what is waiting to be sent and whether it went | All | View / دیکھیں / Dekhein |
| SCR-TASK-DETAIL | Task detail | one task in full, with its notes and completion | All | Save / محفوظ کریں / Save karein |
| SCR-TASKS | Tasks | what has to be done, by whom and by when | All | Add / شامل کریں / Shamil karein |
| SCR-TIMELINE | Activity timeline | everything that happened with a record, in order | OW, MG, SP, SUP | View / دیکھیں / Dekhein |
| SCR-TRANSFER | Transfers | move stock between branches and warehouses with a record of it | OW, MG, WH | Transfer / منتقل کریں / Muntaqil karein |
| SCR-USERS | Users | the people who can sign in, and what each may do | OW | Save / محفوظ کریں / Save karein |
| SCR-VENDOR | Supplier portal | maintain supplier details, terms and the items they supply | VEN | Save / محفوظ کریں / Save karein |
| SCR-VISIT | Visit record | prove a visit happened, with time, place and what was discussed | SP | Save / محفوظ کریں / Save karein |
| SCR-WARRANTY | Warranty claims | claims and cover: what is under warranty and what it costs | MG, SUP | Save / محفوظ کریں / Save karein |
| SCR-WEBHOOK | Webhook control centre | which events are sent where, and whether the delivery succeeded | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-WH-LOC | Warehouses, bins, racks, lots, expiry | run the warehouse: put-away, picking, packing and dispatch | OW, MG, WH | Open / کھولیں / Kholain |
| SCR-WH-HOME | Warehouse mobile home | run the warehouse: put-away, picking, packing and dispatch | WH | Open / کھولیں / Kholain |
| SCR-ACR | Abandoned cart recovery | reach out to customers who left items in their cart, using consent-respecting sequences | OW, MG | Send / بھیجیں / Bhejein |
| SCR-AI-AUTONOMY-MATRIX | AI autonomy matrix | see and set what the AI can read, draft or run for each role | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-AI-GOVERNANCE | AI governance | choose how much independence the AI has per role and task | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-CURRENCY-WIDGET-SETTINGS | Currency widget settings | choose active currencies, base currency and exchange-rate source | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-DEVICE-TRUST | Device trust | manage trusted devices and challenge rules for new sign-ins | OW, MG | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-DOMAIN-ADD | Add domain | connect a custom web domain and verify its DNS records | OW | Save / محفوظ کریں / Save karein |
| SCR-DOMAIN-DNS | DNS configuration | check and manage DNS records needed for a custom domain | OW | Save / محفوظ کریں / Save karein |
| SCR-DOMAIN-HEALTH | Domain health | watch DNS, SSL and routing health for a connected domain | OW | View / دیکھیں / Dekhein |
| SCR-DOMAIN-LIST | Domain list | see all connected domains, their verification state and SSL expiry | OW | Add / شامل کریں / Shamil karein |
| SCR-DOMAIN-SSL | SSL management | issue, check and renew security certificates for custom domains | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-EXT-ACTIONS | Extension quick actions | create customers, orders or demands straight from any browser tab | All | Create / بنائیں / Banayein |
| SCR-EXT-AI | Extension AI assistant | ask the AI assistant or draft product text from the browser extension | All | Review / جائزہ لیں / Jaiza lein |
| SCR-EXT-CAPTURE | Extension product capture | save product details, photos and price from a web page as a draft product | All | Save / محفوظ کریں / Save karein |
| SCR-EXT-MONITOR | Extension price monitoring | watch competitor or marketplace prices and get alerts when they move | All | View / دیکھیں / Dekhein |
| SCR-MOBILE-ACTIONS | Mobile quick actions | start a sale, purchase, count, payment or collection from a phone | All | Open / کھولیں / Kholain |
| SCR-MOBILE-AI | Mobile AI assistant | ask questions, get stock or price ideas and review drafts on mobile | All | Review / جائزہ لیں / Jaiza lein |
| SCR-MOBILE-DASH | Mobile dashboard | see key shop numbers, charts and urgent tasks on a phone screen | All | View / دیکھیں / Dekhein |
| SCR-MOBILE-INBOX | Mobile inbox | handle tasks, approvals, alerts and customer messages from mobile | All | Open / کھولیں / Kholain |
| SCR-MOBILE-SCAN | Mobile scan center | scan barcodes, QR codes, serial numbers and bills with the phone camera | All | Scan / اسکین کریں / Scan karein |
| SCR-MOBILE-SECURITY | Mobile device security | manage mobile PIN, biometric unlock and active device sessions | All | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-OEM-PACKAGE | OEM package (future) | configure full OEM branding, legal terms and support identity | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-PWA-CONTROL | PWA control center | check app install state, updates, offline storage and connection health | All | Open / کھولیں / Kholain |
| SCR-PWA-DEVICES | Device capability center | see camera, GPS, notification, biometric and Bluetooth readiness | All | View / دیکھیں / Dekhein |
| SCR-PWA-OFFLINE | Offline command center | inspect queued writes, drafts and failed uploads waiting to sync | All | View / دیکھیں / Dekhein |
| SCR-PWA-SYNC | Background sync center | monitor pending sync items, retry failures and clear sync blocks | All | Try again / دوبارہ کوشش کریں / Dobara koshish karein |
| SCR-RETURN-DISPOSITION | Return disposition | execute refund, replacement or credit note after return inspection | OW, WH | Approve / منظوری دیں / Manzoori dein |
| SCR-RETURN-INSPECTION | Return inspection | inspect returned goods with photos, grade condition and pick next step | OW, WH | Save / محفوظ کریں / Save karein |
| SCR-RETURN-RMA | Returns RMA center | create and track formal customer return requests with QR return labels | OW, MG, CUS | Create / بنائیں / Banayein |
| SCR-RETURN-SELF-SERVICE | Customer self-service returns | let customers request a return, print a label and track their refund | CUS | Create / بنائیں / Banayein |
| SCR-SECURITY-LOCK | Security & screen lock | set idle timeouts, quick PIN, biometrics and event-based terminal locks | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-SLA-MONITOR | SLA monitor | watch live response and delivery timers before a promise is breached | OW, MG | View / دیکھیں / Dekhein |
| SCR-SLA-POLICIES | SLA policies | define response targets, business calendars and escalation thresholds | OW | Save / محفوظ کریں / Save karein |
| SCR-VCE-AI | Vendor AI copilot | help vendors draft listings, SEO text and reorder plans within permissions | VEN | Review / جائزہ لیں / Jaiza lein |
| SCR-VCE-APP-BUILDER | Vendor app builder | turn modules on or off for the dedicated vendor mobile app | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-VCE-COMMS | Vendor communications hub | handle vendor chats, tickets, announcements and translated messages | VEN, OW | Send / بھیجیں / Bhejein |
| SCR-VCE-COMPLIANCE | Vendor compliance center | track vendor KYC, tax certificates, licences and auto-suspension rules | OW, VEN | Approve / منظوری دیں / Manzoori dein |
| SCR-VCE-CUST-ACCESS | Vendor customer access control | decide which customer details a vendor may see or mask | OW, VEN | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-VCE-FULFILL | Fulfilment engine | choose how orders route across platform, vendor, dropship or hybrid models | OW, VEN | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-VCE-OWNERSHIP | Inventory ownership framework | see who physically holds, financially owns and fulfils every stock unit | OW, VEN | View / دیکھیں / Dekhein |
| SCR-VCE-PERF | Vendor performance center | track vendor SLA, defect rate, returns, ratings and fulfilment score | OW, VEN | View / دیکھیں / Dekhein |
| SCR-VCE-PERMS | Vendor permissions matrix | set what each vendor, group or plan may view or change | OW | Save / محفوظ کریں / Save karein |
| SCR-VCE-POLICY | Vendor policy engine | build rules that govern fees, approvals, suspensions and vendor eligibility | OW | Save / محفوظ کریں / Save karein |
| SCR-VCE-PORTAL | Vendor portal builder | show, hide or gate sections inside the vendor portal by rule | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-VCE-PRICING | Vendor pricing control | configure vendor markup, margin, tier and channel pricing rules | OW, VEN | Save / محفوظ کریں / Save karein |
| SCR-VCE-PROD-GOV | Vendor product governance | control whether vendors can add, edit, price or publish catalogue items | OW, VEN | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-VCE-SETTLE | Vendor settlement engine | calculate vendor payouts with fees, deductions, statements and approvals | OW, VEN, AC | Approve / منظوری دیں / Manzoori dein |
| SCR-VCE-TOWER | Vendor marketplace control tower | monitor marketplace GMV, active vendors, SLA breaches and payout risk | OW | View / دیکھیں / Dekhein |
| SCR-VCE-WH-VIEW | Vendor warehouse visibility | let vendors inspect stock, reserved, in-transit and ageing units by rule | VEN, OW | View / دیکھیں / Dekhein |
| SCR-WHITELABEL | White-label settings | customise logos, colours, login page, PWA name and sender domain | OW | Save settings / سیٹنگز محفوظ کریں / Settings save karein |
| SCR-WORKFLOW-BUILDER | Workflow builder | design multi-step approval workflows with SLA timers and escalation | OW | Save / محفوظ کریں / Save karein |
| SCR-WORKFLOW-MONITOR | Workflow monitor | track running approvals, current step, assignee and time remaining | OW, MG | View / دیکھیں / Dekhein |
| SCR-WORKFLOW-RULES | Workflow rules | set routing conditions, auto-approvals, escalation and delegation rules | OW | Save / محفوظ کریں / Save karein |

Every screen in this appendix must ship with: its key set with context, three-language values, copies for the four message patterns, empty and success wording, right-to-left rendering, the second-language line where the display mode requires it, and screenshots proving none of them truncate. That is the standard in Part 24.4.
