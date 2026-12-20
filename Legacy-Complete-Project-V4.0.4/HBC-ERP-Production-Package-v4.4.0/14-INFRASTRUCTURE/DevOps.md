# Document Metadata
Document ID: DOC-INF-001
Title: DevOps
Category: 14-INFRASTRUCTURE / DevOps
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-INF-002, DOC-INF-003, DOC-INF-004

---
# DevOps

## 1. Environments and topology

Local (native or containerized), staging (data-shaped, anonymized), production (one box:
Caddy + php-fpm + realtime channel + worker daemon + MariaDB + Redis-from-P2). The topology
is deliberately boring - the platform's reliability comes from offline-first clients and
queued writes, not from exotic infrastructure. Scaling paths are registered (read replicas,
worker sharding, extraction seams) without speculative complexity.

## 2. Release and rollback

Releases are tagged bundles; migrations are forward-only with tested down-paths where safe
and explicit no-down markers where not; config changes ride the Power Panel publish/rollback
rather than deployments; feature enablement is a config row, not a code branch. A release
that fails its health checks (below) rolls back before the next business day.

## 3. Data operations

Nightly encrypted backups + PITR to off-box storage, restore-preview and verify as first-class
endpoints (`/backups/{id}/restore-preview`, `/verify`), and a quarterly restore drill. Import/
export operations run through jobs with preview-and-commit grammar so bulk data never skips
validation.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
