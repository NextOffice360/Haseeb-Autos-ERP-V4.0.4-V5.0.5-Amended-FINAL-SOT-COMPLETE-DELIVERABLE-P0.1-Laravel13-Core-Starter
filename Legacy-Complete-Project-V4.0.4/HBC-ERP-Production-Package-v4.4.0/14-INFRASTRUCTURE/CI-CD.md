# Document Metadata
Document ID: DOC-INF-004
Title: CI-CD
Category: 14-INFRASTRUCTURE / Pipelines
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-INF-001

---
# CI-CD

## 1. Gates

Every PR runs: unit tests (frontend `src/core` suites - 127/127 at freeze, 135/135 after
Stage-5; backend Pest suites), the **architecture boundary test** (a module importing another
module's model class fails the build), schema/migration checks against MariaDB (PostgreSQL/
MySQL portability engines run in CI per D-11), the OpenAPI diff (breaking-change detection
against the endpoint catalog), token/typography floor tests (16px+/14px+, weight floors), and
Playwright smoke on the surfaces (desktop, dark, mobile 390x844, RTL). Amendment gates
(v4.1.0): the **compensation gate** (a workflow PR adding a cross-module step without a
compensating action fails - PRD-SAGA-002), the **double-post guard suite** (concurrent replay
of one idempotency key under `FOR UPDATE` produces exactly one posting - PRD-LOCK-001/003),
a **kill-test** per saga workflow (consumer killed mid-step must hold, compensate or retry -
never half-post), and the **locking-mode matrix** (both `native_mariadb` and
`portable_fallback` run in CI; production asserts native).

## 2. Delivery

Main builds a tagged bundle; staging deploys automatically with anonymized data; production
deploys by manual promotion with health checks (Monitoring) and the rollback window
(DevOps). Destructive schema changes follow the expand-and-contract law (AM-35): the
replacement structure ships first, backfills asynchronously, and the old structure is
contracted only in a later verified release - a rollback window never restores data a
contract step already removed. Production migrations run only after a
`migrate --pretend` review (AM-37). The migration lint also rejects any `->unique()` on
a tenant-owned table whose leading column is not `business_id` (AM-38). The offline demo bundle (PRD-DEMO-009) builds and CRC-verifies in CI so the
standalone `file://` deliverable never ships broken.

## 3. Documentation as code

This suite participates in CI: the diagram generator re-verifies Mermaid/Draw.io 1:1 counts,
the registries re-mine from the archive so counts are recomputed (never asserted), and the
hygiene scan (no unfinished markers, no placeholder brackets, no blank sections, and - AM-12 -
no raw build-macro tokens such as NO_LOSS_RULE / diagram_refs( / {len( outside fenced code
samples) gates the
release. A docs drift is a build failure - that is what makes a single source of truth stay true.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
