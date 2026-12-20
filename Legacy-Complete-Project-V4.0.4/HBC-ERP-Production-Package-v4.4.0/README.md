# Haseeb Autos ERP - Single Source of Truth Blueprint Suite (v4.4.0)

**Generated**: 2026-12-11 - **Baseline**: v3.2-SOT + v3.3.5-SOT + Stage-4 Freeze + Stage-5
Expert Alignment + Documentation Governance Consolidation (v4.0.0) + Architecture
Amendments (v4.1.0: ADOPT-04/05/06; v4.2.0 audit-driven alignment batch 2: ADOPT-07..ADOPT-10,
AM-04..AM-23; v4.3.0 audit batch 3: ADOPT-11..ADOPT-13, AM-24..AM-37; v4.4.0 Pre-P0 integrity batch 4:
ADOPT-14..ADOPT-16, AM-38..AM-45 - see
00-GOVERNANCE/Audit-Verification-Register.md).

## What this package is

The complete, governed, implementation-ready documentation ecosystem for the platform:
184 requirements, 362 features,
195 screens (each with a full implementation spec block) + 2
amendment screens,
179 tables across 24 domains,
598 API operations in 143 groups + 6
amendment endpoints,
64 events in 13 families,
103 + 14 amendment decisions (D-104..D-117), 10 surfaces,
15 backend modules - plus 40 blueprint diagrams rendered as
Mermaid + Draw.io + SVG + PNG (1:1 guaranteed) and six expert adoptions incorporated
throughout: ULID tracing (ADOPT-01), conflict quarantine (ADOPT-02), break-glass override
(ADOPT-03), MariaDB-native reconciliation locking (ADOPT-04), saga pattern with
compensating transactions (ADOPT-05), and the Configuration Trace Tool (ADOPT-06), operational-integrity and evolution laws
(ADOPT-11..ADOPT-13, batch 3), and the Pre-P0 integrity laws (ADOPT-14..ADOPT-16, batch 4).
Zero
information loss: the complete prior package ships unmodified in `/99-SOURCE-ARCHIVE/`.

## Navigation (who reads what)

| Role | Start here | Then |
| --- | --- | --- |
| **AI coding agent** | `/AGENTS.md`, `START-HERE.md` | `ai/rules/*.md` (topic rules), `ai/skills/*/SKILL.md` (workflows) |
| Founder / investor | `/01-EXECUTIVE/Executive-Summary.md`, `Business-Case.md` | `Vision-and-Roadmap.md` |
| Project manager | `/00-GOVERNANCE/Traceability-Matrix.md` | `Vision-and-Roadmap.md`, `CI-CD.md` |
| Architect | `/00-GOVERNANCE/Architecture-Principles.md` | `/04-ARCHITECTURE/*`, `/05-DATABASE/Master-DDD.md`, `/15-DIAGRAMS/INDEX.md` |
| Backend dev | `/06-API/Master-API-Specification.md`, `Endpoint-Catalog.md` | `/05-DATABASE/*`, `/04-ARCHITECTURE/Master-SAD.md` |
| Frontend dev | `/02-PRODUCT/Screen-Catalog.md` | `/03-UX/*`, `/06-API/Endpoint-Catalog.md` |
| Mobile dev | `/08-MOBILE/*` | `Offline-Sync.md`, `/04-ARCHITECTURE/Container-Architecture.md` |
| Desktop dev | `/09-DESKTOP/*` | same sync contract |
| Extension dev | `/10-EXTENSIONS/*` | `/07-PLUGINS/Plugin-SDK.md` |
| QA engineer | `/02-PRODUCT/Screen-Catalog.md` (acceptance contracts) | `/03-UX/UX-Standards.md` section 8, `/13-SECURITY/Threat-Model.md` |
| UI/UX designer | `/03-UX/Design-System.md`, `Modal-Catalog.md` | `/02-PRODUCT/Screen-Catalog.md` layout lines |
| Security | `/13-SECURITY/*` | `/08-MOBILE/Offline-Sync.md` (ADOPT-02), break-glass (ADOPT-03) |
| DevOps | `/14-INFRASTRUCTURE/*` | `/04-ARCHITECTURE/Deployment-Architecture.md` |
| Plugin/extension builder | `/07-PLUGINS/*` | `/12-AI/MCP-Architecture.md` |

## Folder map

| Folder | Contents |
| --- | --- |
| `/00-GOVERNANCE` | standards, naming, principles, philosophy audit (ADOPT-01..06), **Architecture-Amendments (AM-01..03)**, change log, traceability |
| `/01-EXECUTIVE` | executive summary, business case, vision + roadmap |
| `/02-PRODUCT` | master PRD (verbatim registers), stories (+ `[ARCH-UPDATE]` criteria), journeys, **Screen-Catalog (195 specs + 2 amendment screens)**, feature + report catalog |
| `/03-UX` | standards (+ button/validation catalogs), navigation, screen flows, **Modal-Catalog (11)**, design system (+ field catalog) |
| `/04-ARCHITECTURE` | master SAD (incl. **Error Handling Matrix** §5.1), C4 context/container/component, deployment |
| `/05-DATABASE` | master DDD, entity catalog, data dictionary (+ **saga tables**), ERDs |
| `/06-API` | master API spec (+ **6 amendment endpoints**), **Endpoint-Catalog (598 ops, frozen)**, **Event-Catalog (64) + Notification Catalog**, webhooks |
| `/07-PLUGINS` | SDK, marketplace, module boundaries |
| `/08-MOBILE` | Android, iOS, offline sync (ADOPT-02 + **ADOPT-04 locking**) |
| `/09-DESKTOP` | Windows, macOS |
| `/10-EXTENSIONS` | Chrome, Firefox |
| `/11-AUTOMATION` | workflow engine (workflow catalog + **saga rows**), automation rules (+ **v4.1.0 config keys**) |
| `/12-AI` | agent framework, MCP, copilot |
| `/13-SECURITY` | security architecture, threat model (+ **amendment rows**), RBAC (+ `config.trace.read` / `saga.*` permissions), audit strategy |
| `/14-INFRASTRUCTURE` | DevOps, hosting, monitoring (+ **saga/locking alerts**), CI-CD (+ **compensation gate**) |
| `/15-DIAGRAMS` | Mermaid (7 folders), Drawio XML, Blueprints, SVG, PNG, INDEX.md (40 diagrams) |
| `/99-SOURCE-ARCHIVE` | the complete prior v3.3.5-SOT production package (ZIP), untouched |

## The six expert adoptions

1. **ADOPT-01 - ULID Global Transaction Tracing**: one ULID per request, minted at the
   gateway, propagated via `X-Request-Id` through all modules, queues, webhooks, audit;
   blueprint `D-ULID`, sequence `D-SEQ-GRN`, policy in `Monitoring.md`.
2. **ADOPT-02 - Context-Aware Conflict Resolution**: no blanket LWW; critical entity classes
   (stock, pricing, financial) resolve only through HTTP 423 + quarantine + managerial
   dispute dashboard; workflow `D-WF-SYNC`, sequence `D-SEQ-SALE-SYNC`, ERD `D-ERD-SYNC`,
   law in `Offline-Sync.md`.
3. **ADOPT-03 - Break-Glass Emergency Override**: declared triggers, step-up auth, narrow
   time-boxed grants, synchronous immutable owner alerts; workflow `D-WF-BREAKGLASS`,
   sequence `D-SEQ-BREAKGLASS`, governance in `Security-Architecture.md` + `RBAC.md`.
4. **ADOPT-04 - MariaDB-Native Reconciliation Locking (AM-01)**: schema portable,
   transactional behavior MariaDB-optimized; `SELECT ... FOR UPDATE` on quarantine apply,
   idempotent replay, stock/journal posting, saga compensation; `sync.locking.strategy`
   knob (CI-only fallback); PRD-LOCK-001..003; law in `Offline-Sync.md` §3.
5. **ADOPT-05 - Saga Pattern with Compensating Transactions (AM-02)**: every cross-module
   step codes its undo; `saga_instances`/`saga_steps`; Error Handling Matrix in
   `Master-SAD.md` §5.1; `D-SAGA`/`D-SEQ-SAGA`; `SCR-SAGA-MON`; PRD-SAGA-001..003.
6. **ADOPT-06 - Configuration Trace Tool (AM-03)**: read-only effective-value resolution
   across the 10 governance scopes (winning layer, reason, set-by/at, version);
   `GET /config-trace`; `SCR-CFG-TRACE`; `config.trace.read` (masked values stay masked);
   PRD-TRACE-001..003; support-SLA linkage.

The formal amendment register with section-by-section PRD references, the `[ARCH-UPDATE]`
story tag table, the risk mitigation plan and the developer briefing lives in
`/00-GOVERNANCE/Architecture-Amendments.md`.

## Diagram rule compliance

Every architecture section references its diagrams by ID; every diagram file references its
source document in its header; every Mermaid file has a matching Draw.io file (both generated
from one structured model); every business process carries workflow + sequence + user-journey
diagrams. `CI-CD.md` re-verifies the counts on every build.
