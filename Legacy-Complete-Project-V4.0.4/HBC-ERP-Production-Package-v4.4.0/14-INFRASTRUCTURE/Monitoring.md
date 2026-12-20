# Document Metadata
Document ID: DOC-INF-003
Title: Monitoring
Category: 14-INFRASTRUCTURE / Observability
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-INF-001, DOC-GOV-003

---
# Monitoring

## 1. Tracing (ADOPT-01)

Every request carries one ULID from the gateway through php-fpm, queue jobs, webhook
deliveries and audit rows; logs are structured and ULID-sortable, so the transaction-trace
view reconstructs a demand-to-dispatch lifecycle on one screen without a distributed-tracing
vendor. The saga state rows for multi-step flows (demand chain, GRN, van settlement) expose
step-level health.

## 2. Health surfaces

Ops dashboard panels: queue depth and age (webhooks, notifications, exports), sync centre
health (per-device last epoch, quarantine count), fiscal queue status, backup verify results,
certificate expiry, error-rate by endpoint family, and job failure boards. Business health:
approval queue age, demand aging, EOD settlement variances - the ops and business views share
one ULID spine so an anomaly drills to documents. Amendment panels (v4.1.0): **saga board**
(running / compensating / held counts with age, per workflow type - SCR-SAGA-MON), **locking
health** (row-lock wait times on reconciliation paths, `sync.locking.strategy` assertion),
and **trace tool usage** (query volume by role, AM-03 audit feed).

## 3. Alerting

Alerts fire on symptoms (queue age, quarantine growth, backup verify failure, cert expiry)
with runbooks naming the exact endpoint/screen; alert fatigue is controlled by digesting
non-urgent classes (low stock, sync slowness) into scheduled digests. Every alert carries the
trace id pattern to start from. Amendment alerts (v4.1.0): saga held > 0 (immediate, owner +
ops - AM-02), saga compensating count above baseline (early warning), reconciliation lock
wait p95 above budget (AM-01), and any attempt to boot production with
`sync.locking.strategy != native_mariadb` (fatal).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
