# Document Metadata
Document ID: DOC-GOV-003
Title: Architecture Principles
Category: 00-GOVERNANCE / Principles
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001, DOC-SEC-001, DOC-MOB-003

---
# Architecture Principles

## 1. The five mandatory rules (D-103)

1. **Every transaction is a typed document** in the 15-document lineage; no free-form money or
   stock writes.
2. **Stock truth lives in the ledger** - every quantity change lands in `stock_movements` and
   nothing else mutates stock.
3. **Procurement, receiving and invoicing are separate documents** - `PO != GRN != Inventory
   != Supplier Invoice`, enforced by data, not by convention.
4. **Custody is not sale** - issuing stock to a van transfers location, records zero revenue,
   and settles by formula at end of day.
5. **Modules are non-destructively removable** - install / enable / disable / update /
   uninstall preserve every historical transaction and ledger row.

## 2. Configuration over hardcoding (D-95)

One central, scoped configuration engine (the Owner Power Panel) drives appearance, feature
gates, workflow knobs, table defaults, mobile navigation policy, notification settings and
custom fields across ten scopes (`GLOBAL > BUSINESS > BRANCH > MODULE > PAGE_COMPONENT > ROLE >
USER > DEVICE > WORKFLOW > RECORD`) with Draft -> Validate -> Diff Preview -> Publish ->
Rollback. Hardcoding any of these in code is a defect. Customization and authorization are
separate (D-93): the panel may hide a field from view, but sensitive data access is always
enforced server-side by policies.

## 3. Modular monolith with published interfaces (D-09)

The platform ships as one Laravel deployable with 15 domain modules.
A module may use another module's behavior only through that module's published interface; an
architecture test fails the build if a module imports another module's model class. Extraction
into services (D-MICRO) is a seam map, not a runtime state: each module already owns its data,
so a future cut requires interfaces, not rewrites.

## 4. Offline-first with server authority

Local capture is the source of record until sync; the server replays with idempotency keys,
fences writers by epoch, and publishes change-feed deltas back. Conflicts in critical entity
classes (stock quantities, prices, financial amounts) are **never** auto-resolved: they return
HTTP 423 and wait in the quarantine queue for a human decision (ADOPT-02). Low-risk metadata
may resolve last-write-wins.

## 5. Traceability by ULID (ADOPT-01)

One ULID is minted at the gateway per request and propagated via `X-Request-Id` through every
module, queue job, webhook delivery and audit row. ULIDs sort chronologically, so a single ID
reconstructs a transaction's full lifecycle on one screen without bloat or random-write index
penalties.

## 6. Security that bends through a governed bypass, not around it (ADOPT-03)

Strict RBAC/ABAC stays the default. When a declared emergency condition is met, a manager may
escalate through step-up authentication to a narrow, time-boxed override; the owner alert is
synchronous, immutable and non-dismissable. Silent rule-bending has no code path.

## 7. Tenancy, consent and audit as data

`business_id` scoping, field-level permission grants, consent checks and the append-only audit
trail are all rows, not code branches - which is what makes them testable, portable and
provable.

## 8. Operational reliability amendments (v4.1.0 - D-104..D-106)

Three decisions extend the register this round, each registered formally in
`Architecture-Amendments.md` (AM-01..AM-03):

- **D-104 (ADOPT-04)** - *MariaDB-native transactional locking*: the schema stays portable,
  but reconciliation-critical paths (quarantine apply, idempotent replay, stock/journal
  posting, saga compensation) run under `SELECT ... FOR UPDATE` in production.
  `portable_fallback` is CI-only. This amends the interpretation of D-11/D-37 and §11.6
  (portability is tested at the schema level; transactional behavior is MariaDB-optimized).
- **D-105 (ADOPT-05)** - *Saga pattern with compensating transactions*: every cross-module
  workflow runs under saga orchestration; every step codes its undo; retries run under
  D-104 locks; a held saga is the only legal intermediate state. Amends D-08's sync approach
  with an atomicity layer ULID alone did not provide.
- **D-106 (ADOPT-06)** - *Configuration Trace Tool*: read-only resolution of any value
  across the ten governance scopes with winning layer, reason and provenance; audited and
  permission-gated; masked values never revealed. Extends PRD-OPP-001's governance stack
  with transparency.

## Appendix - decision register (baseline extract)

| ID | Layer | Decision | Reversibility |
| --- | --- | --- | --- |
| D-01 | Application framework | React 19 + TypeScript 5.9 | Q-01 |
| D-02 | Build tooling | Vite 8 + @vitejs/plugin-react 6 | no |
| D-03 | Routing | TanStack Router v1 | no |
| D-04 | Server state | TanStack Query 5.101.x | no |
| D-05 | Tables | TanStack Table v9 | no |
| D-06 | Styling | Tailwind 4.3 with Atlas tokens, SPA only | Q-05 |
| D-07 | Local database | Dexie 4 on web, SQLite in wrappers | no |
| D-08 | Sync approach | Authored outbox + change feed + epoch fencing | not needed |
| D-09 | Server framework | Laravel 13.x modular monolith | not needed |
| D-10 | Language runtime | PHP 8.4 latest patch | not needed |
| D-11 | Primary database | MariaDB 10.11.19+ as production source of truth (Stage 4 SOT Freeze corrected this register row, which had drifted to "MySQL 8.4 LTS"; body §0.5 and Backend PRD §2 lock MariaDB) | Q-03 |
| D-12 | Application server | php-fpm behind Caddy; FrankenPHP later | not needed |
| D-13 | Queues | Database queue at P0, Redis + Horizon from P2 | not needed |
| D-14 | Security patching posture | latest patch of chosen minor; worker mode deferred | not needed |
| D-15 | Auth | Sanctum cookie SPA + device tokens + Fortify passkeys | not needed |
| D-16 | Realtime | SSE for invalidation and job progress, Reverb for chat | not needed |
| D-17 | Eventing | Transactional outbox + relay, signed webhooks with DLQ | not needed |
| D-18 | Search | Meilisearch with Scout, MySQL FULLTEXT fallback | not needed |
| D-19 | AI access | Laravel AI SDK with provider adapters, self-host optional | not needed |
| D-20 | Embeddings and retrieval | Provider embeddings indexed in Meilisearch | not needed |
| D-21 | Contract | OpenAPI 3.1 generated by Scramble, typed client, Zod mirror | Q-06 |
| D-22 | Mobile wrapper | Capacitor 8.6 | not needed |
| D-23 | Desktop wrapper | Tauri 2.12 | not needed |
| D-24 | PWA layer | vite-plugin-pwa / Workbox with authored update flow | not needed |

The full register (D-01..D-103 with alternatives, plus amendments D-104..D-106) is carried in
`Traceability-Matrix.md` and verbatim in `/99-SOURCE-ARCHIVE/`.
