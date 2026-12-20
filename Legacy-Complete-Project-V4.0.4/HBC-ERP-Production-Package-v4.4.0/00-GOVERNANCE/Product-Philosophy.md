# Document Metadata
Document ID: DOC-GOV-004
Title: Product Philosophy (Audit + Adopted Standards)
Category: 00-GOVERNANCE / Philosophy
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-GOV-003, DOC-PROD-001, DOC-SEC-001

---
# Product Philosophy

## 1. What this document is

The philosophy audit answers one question: after every expert recommendation, critique,
architecture review and owner directive, **what does this platform believe, and is every belief
actually written down where an implementer will read it?** Each area below is recorded in the
mandated four-step format: Original State, Issue, Recommended Alignment, Final Adopted
Standard. Items marked `ADOPT-01..03` are the three expert adoptions incorporated in this
consolidation; every other row reconciles philosophy that existed across the source corpora
but was scattered or unstated.

## 2. Audit table

| # | Area | Original state | Issue | Recommended alignment | Final adopted standard |
| --- | --- | --- | --- | --- | --- |
| 1 | Observability | Modules isolated behind port-and-adapter; logs per module | A demand-to-dispatch journey crosses many modules with no correlation id; debugging step 7+ is guesswork | ULID correlation + saga state rows | **ADOPT-01**: one ULID per request, minted at the gateway, propagated in `X-Request-Id` through all modules, queues, webhooks, audit; ULID timestamps keep logs sortable; transaction-trace screen filters by one ID |
| 2 | Data sync | Blanket last-write-wins on conflict | A late-syncing field sale can overwrite a valid counter sale of the last unit - silent financial loss | Context-aware conflict resolution with human-in-the-loop for critical classes | **ADOPT-02**: LWW only for low-risk metadata; stock qty, prices, financial amounts are Critical Entity Classes - conflicts return HTTP 423, park in the quarantine queue, and the Managerial Dispute Dashboard shows both node claims for a human decision |
| 3 | Security UX | Strict RBAC/ABAC always on | Emergencies (VIP waiting, authority outage) halt business; staff invent workarounds | Break-glass emergency protocols | **ADOPT-03**: declared trigger conditions unlock a step-up (PIN + biometric) temporary, narrow, time-boxed override; synchronous immutable owner red-flag alert (who/when/why/what); post-incident review |
| 4 | Maintainability | 15 isolated modules | Isolation alone hides the business flow | Publish interfaces + event bus + traceability | Interfaces stay the only door; the outbox publishes the 64-event catalogue; ULID tracing restores cross-module visibility without coupling |
| 5 | UX floor | Legacy 11.5px typography floor | Unreadable on small screens; below industry norms | Industry-standard floors | 16px+ mobile body, 14px+ desktop body, 450+ weight on mobile/dark, zero <400 thin weights, 44px+ tap targets, Urdu Nastaliq RTL support |
| 6 | Fast-paced operations | Generic ERP ergonomics | POS/warehouse users lose time to clicks | Minimal-clicks, keyboard-first | Scan-field-never-loses-focus POS, F-key map, 8 named carts, `QTY*CODE` multiplier scan, bulk operations, inline editing, saved filters |
| 7 | Progressive disclosure | Everything visible at once | Cognitive overload for novices, friction for experts | Layered surfaces | Quick Receive (one click; server still replays all 8 GRN stages), expandable bottom tab bar, command palette, role dashboards |
| 8 | Voice-first | Typing on the shop floor | Hands-busy users abandon capture | VCE Urdu intent parsing | 16 VCE surfaces: voice demand capture, voice lookup, voice collections notes - parsed intents show a confirm step before any write |
| 9 | AI partnership | AI suggestions auto-applied in early drafts | Unreviewed AI writes corrupt business data | Human-in-the-loop staging | `Generate -> Preview -> Edit -> Compare -> Approve -> Apply` (ContextualAiModal); agents write only through approval events (`ai.approval.requested`); hybrid runtime: local WebLLM/Ollama on high-tier devices, silent cloud fallback below 4GB RAM, battery <20% suspends OCR/bulk AI while POS stays live |
| 10 | Business resilience | Rigid 8-step GRN | Urgent receipts blocked by process | Governed bypass | Quick Receive replays stages server-side; Break-Glass (ADOPT-03) for genuine emergencies; variance and partial flows are first-class, not exceptions |
| 11 | Platform economics | Modules bolted on | Uninstalling broke history | Non-destructive package lifecycle | D-103: uninstall/disable preserve transactions; version history + rollback everywhere (tokens, power panel, modules) |
| 12 | Truth over convenience | Editing posted documents was possible in early drafts | Audits impossible | Immutable postings | Posted invoices/receipts are corrected by reversal documents; journals post only balanced; the movement ledger is append-only |
| 13 | Operational reliability over generic purity | Portability posture rejected engine-specific SQL everywhere | Generic-SQL reconciliation risks race conditions in offline replay under high concurrency | Native features where they matter | **ADOPT-04 (D-104)**: reconciliation-critical paths (quarantine apply, idempotent replay, stock/journal posting, saga compensation) run under MariaDB-native `SELECT ... FOR UPDATE`; schema stays portable; `portable_fallback` is CI-only |
| 14 | Self-healing workflows | ULID gave tracking, not atomicity, across the 9-stage chain | Partial failures left inconsistent states (goods received, never stocked) | Saga + compensating transactions | **ADOPT-05 (D-105)**: every cross-module step codes its undo; Error Handling Matrix is authoritative; retries run under row locks; held sagas alert - no partial posting, ever |
| 15 | Transparent configuration | 10-scope governance was powerful but a black box | Support could not answer "which layer hid this field?" | Traceability of configuration | **ADOPT-06 (D-106)**: read-only Configuration Trace Tool resolves effective value, winning layer, reason, set-by/at, version across all 10 scopes; audited; masked values stay masked |

## 3. Where each philosophy item is enforced

Each adopted standard is not a poster on a wall: it lands in a mechanism an engineer can point
to. ADOPT-01 lands in the gateway middleware and the log schema (`request_ulid` on
`stock_movements`, `sales_invoices`, journals). ADOPT-02 lands in the sync kernel's entity-class
classifier and the `quarantine_disputes` table. ADOPT-03 lands in the break-glass governor
component, the step-up challenge endpoints and the owner alert schema. ADOPT-04 lands in the
locking adapter and the double-post guard test suite; ADOPT-05 lands in the
`saga_instances`/`saga_steps` tables, the Error Handling Matrix and the CI compensation gate;
ADOPT-06 lands in `GET /config-trace`, the SCR-CFG-TRACE panel and the `config.trace.read`
permission. The UX floors land in
the Typography Studio and its 122-test suite. The five mandatory rules land in the architecture
test that fails the build. If a future change removes a mechanism, the philosophy row must be
re-visited in the same pull request - that is the governance contract.

## 4. Business goals the philosophy serves

The philosophy exists to serve measurable outcomes: the owner sees truth on one dashboard
(sales, margin, discounts, returns, tax, cash, receivables, payables); cashiers close a
counter sale in seconds with full offline capability; field salesmen sell and settle without
connectivity; procurement proves every unit from gate entry to bin; accountants get balanced
books by construction; and the platform scales from one shop to a multi-tenant marketplace
without re-architecture. Every principle above can be traced to at least one of these outcomes
and to the success criteria registered in `02-PRODUCT/Master-PRD.md`.
