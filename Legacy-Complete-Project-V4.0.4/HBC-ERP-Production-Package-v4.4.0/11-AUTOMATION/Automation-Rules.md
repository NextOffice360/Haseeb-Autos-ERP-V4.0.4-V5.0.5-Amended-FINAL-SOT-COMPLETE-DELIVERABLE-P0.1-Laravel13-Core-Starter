# Document Metadata
Document ID: DOC-AUT-002
Title: Automation Rules
Category: 11-AUTOMATION / Rules
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-AUT-001, DOC-API-003

---
# Automation Rules

## 1. Rule register

| Rule | Trigger | Action | Guard |
| --- | --- | --- | --- |
| Reorder suggestion | `inventory.below.reorder` | suggest PO lines from lead-time + velocity | owner confirms before PO |
| Demand auto-link | demand verified not-available | draft PR per supplier policy | purchaser review |
| Quick Receive | GRN quick button | server replays stages 1-6 silently, posts at 7 | discrepancy routes to manual path |
| Van EOD settlement | route close | compute `Expected = Issued - Sold + Returns - Damaged`; flag variance | supervisor sign-off required |
| Channel import | channel webhook | create `#MP-*` order; stockout -> exception/back-order/cancel | never auto-PO |
| Fiscal queue | invoice posted | submit to authority; handle cleared/rejected/amended | no reissue without amendment |
| Loyalty accrual | `sales.invoice.posted` | accrue points per campaign rules | consent checked |
| Backup verify | nightly | backup + restore-preview + verify | alert on failure |
| AI bulk OCR | user action + battery gate | device-probed local/cloud execution | <20% battery suspends; POS unaffected |
| ULID trace assembly | any audit/log write | index by `request_ulid` | no PII in trace payload |
| **Saga retry (AM-02)** | saga step failure | auto-retry with exponential backoff under `FOR UPDATE` row lock | `saga.retry.max_attempts` (5), `saga.retry.backoff` cap 300 s |
| **Saga hold alert (AM-02)** | attempts exhausted | park saga `held`; alert owner + ops dashboard | no partial posting; resume via `saga.operate` |
| **Config trace (AM-03)** | admin/support query | resolve effective value across 10 scopes, return winning layer + provenance | `config.trace.read`; read-only; query itself audited |
| **Reconciliation lock assert (AM-01)** | production health check | assert `sync.locking.strategy = native_mariadb`; fail boot otherwise | `portable_fallback` is CI-only by definition |

## 2. New configuration keys (v4.1.0 amendments)

| Key | Default | Scope | Purpose |
| --- | --- | --- | --- |
| `sync.locking.strategy` | `native_mariadb` | GLOBAL (read-only to tenants) | ADOPT-04 locking contract; CI-only alternative is `portable_fallback` |
| `saga.retry.max_attempts` | `5` | GLOBAL + BUSINESS | AM-02 retry budget before `held` |
| `saga.retry.backoff_ms` | `exponential, cap 300000` | GLOBAL | AM-02 backoff curve |
| `saga.hold.alert_channel` | `owner + ops` | BUSINESS | AM-02 held-saga alert routing |
| `config.trace.enabled` | `true` | GLOBAL (read-only) | AM-03 trace tool availability |
| `config.trace.allowlist_roles` | `OW, admin, support-L2` | GLOBAL | AM-03 who may read traces (masked attributes never reveal values) |

## 3. Editing rules

Automations are tenant-editable where they are policy (thresholds, SLA, recipients) and
platform-fixed where they are invariants (document lineage, balanced journals, the existence
of saga compensations - PRD-SAGA-002 is CI-enforced, not a knob). The Owner Power Panel
exposes the editable set with Draft -> Publish -> Rollback; an automation that would bypass a
security control is not in the editable set by definition.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
