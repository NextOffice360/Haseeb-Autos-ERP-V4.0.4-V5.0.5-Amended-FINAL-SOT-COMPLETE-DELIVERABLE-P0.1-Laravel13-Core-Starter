# Document Metadata
Document ID: DOC-INF-002
Title: Hosting
Category: 14-INFRASTRUCTURE / Hosting
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-INF-001

---
# Hosting

## 1. The host contract

Production hosts MariaDB 10.11.19+ (MySQL 8.4 cannot be required day one - D-11), PHP 8.4
latest patch (D-14), php-fpm behind Caddy with TLS and WAF rules, and a worker daemon.
Realtime follows PRD-RT-004 (AM-09): SSE is never served by php-fpm workers - shared hosting
serves realtime with ETag polling until the P2 Octane/FrankenPHP step, then SSE comes from
the event-loop runtime or a dedicated hub; Reverb runs as its own long-running daemon. Vertical growth first (bigger box), then separation (DB box, worker
box), then the extraction seams - in that order, with load numbers, not fashion.

## 2. Domains and multi-tenancy

Tenant custom domains route through the domains domain (domains, DNS records, SSL
certificates, health checks) with white-label branding per tenant; `haseebautos.com` remains
the canonical host. Domain health checks surface expiring certificates before customers do.

## 3. Environments as products

Staging is not an afterthought: it runs the same image, anonymized data of production shape,
and the full test gate - because the platform's promises (offline sync, fiscal submission,
webhook contracts) cannot be validated on fixtures alone.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
