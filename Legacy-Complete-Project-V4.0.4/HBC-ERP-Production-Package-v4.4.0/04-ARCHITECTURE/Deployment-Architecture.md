# Document Metadata
Document ID: DOC-ARCH-005
Title: Deployment Architecture
Category: 04-ARCHITECTURE / Deployment
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001, DOC-INF-002

---
# Deployment Architecture

## 1. Host reality

One box (on-prem or VPS) runs Caddy, php-fpm, the realtime channel (per PRD-RT-004/AM-09:
a separate event-loop process or hub for SSE - never php-fpm - plus Reverb as its own
daemon; ETag polling on shared hosting until Octane lands at P2), the worker daemon,
MariaDB and (from P2) Redis; nightly encrypted backups plus PITR land off-box. The host
cannot be forced to MySQL 8.4 on day one - MariaDB 10.11.19+ is the production source of
truth and PostgreSQL/MySQL remain CI-only portability engines (D-11). Version posture is
latest-patch-of-chosen-minor with worker mode deferred (D-14).

## 2. Environments and promotion

Local (docker or native), staging (data-shaped, anonymized), production. Promotion is by
tagged image/release bundle; migrations are forward-only with a tested rollback window;
feature flags ride the config engine rather than forks.

## 3. Tracing in deployment

The gateway mints the ULID and propagates it through php-fpm, workers, queue jobs and webhook
deliveries, so one box or many can be correlated on one screen - the deployment is a monolith
today, the trace contract is already service-ready (ADOPT-01).

### D-DEPLOY - Self-Hosted Deployment View

Source document: `/04-ARCHITECTURE/Deployment-Architecture.md`

```mermaid
graph TD;
    lan(LAN devices - POS, desktop, mobile, scanner)
    caddy[Caddy - TLS termination + WAF rules]
    fpm[PHP-FPM 8.4 - Laravel app]
    ssr[SSE hub (event-loop runtime, AM-09) + Reverb daemon - never php-fpm]
    wk[Queue worker daemon + scheduler]
    db[(MariaDB 10.11.19+ - source of truth)]
    redis[(Redis - queues, locks, cache (P2+))]
    bak[(Nightly encrypted backup target)]
    probe(ULID request-id propagation across all hops)
    lan --> caddy
    caddy --> fpm
    caddy --> ssr
    fpm --> db
    fpm --> redis
    wk --> db
    wk --> redis
    db -- "PITR + nightly" --> bak
    probe -- "X-Request-Id header" --> fpm
    probe -- "True" --> wk
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
