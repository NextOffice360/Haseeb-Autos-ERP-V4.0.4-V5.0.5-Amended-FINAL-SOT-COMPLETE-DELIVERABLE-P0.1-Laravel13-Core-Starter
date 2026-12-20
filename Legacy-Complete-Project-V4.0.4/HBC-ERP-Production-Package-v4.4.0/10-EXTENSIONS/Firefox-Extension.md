# Document Metadata
Document ID: DOC-EXT-002
Title: Firefox Extension
Category: 10-EXTENSIONS / Firefox
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-EXT-001

---
# Firefox Extension

## 1. Port contract

Firefox receives the same feature set through the WebExtension APIs: same capture, monitoring,
quick actions and assistant; same manifest with the Firefox-specific keys; same
least-permission posture. Firefox differences (background scripts vs MV3 workers, storage
quotas, WebRequest nuances) are handled in the build pipeline, not by forking product logic -
one codebase compiles per-store artifacts.

## 2. Distribution and parity

AMO for public release plus self-distributed signed builds for the enterprise channel;
version parity with the Chromium build is the standard and exceptions are registered. The
sync, audit and permission behavior is byte-for-byte the platform contract.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
