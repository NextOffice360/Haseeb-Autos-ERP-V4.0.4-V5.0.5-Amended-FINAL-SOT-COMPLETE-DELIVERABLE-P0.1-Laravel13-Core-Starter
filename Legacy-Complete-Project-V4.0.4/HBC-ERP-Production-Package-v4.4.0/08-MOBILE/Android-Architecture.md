# Document Metadata
Document ID: DOC-MOB-001
Title: Android Architecture
Category: 08-MOBILE / Android
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-MOB-003, DOC-ARCH-001

---
# Android Architecture

## 1. Shell

The Android client is the Capacitor 8 wrapper over the PWA: one codebase, native shell
responsibilities only - push notifications, camera/scanner intents, secure token storage via
the Android Keystore, background sync scheduling with WorkManager, and deep-link handlers for
documents (`#PO-*`, `#GRN-*`, `#SI-*`). The web layer stays the product; the shell adds
device capabilities, never business logic.

## 2. Device policy

The hybrid AI governor probes `navigator.gpu` + RAM: high-tier devices run local
WebLLM/Ollama for OCR and bulk AI; low-tier (<4GB) fall back silently to the cloud connector;
battery below 20% suspends OCR/bulk AI while POS core stays live. VCE voice capture uses the
mic with an explicit confirm step before any write. The expandable floating bottom tab bar
(PRD-MOB-05) is admin-configurable with the classic fixed bar preserved as a toggle.

## 3. Distribution and operations

Release via Play Store with staged rollout plus a direct-APK enterprise channel for the
warehouse fleet; crash reporting and ULID-tagged logs flow to the ops dashboard; forced
updates only for security fixes (PWA prompt pattern otherwise). Offline: IndexedDB via Dexie
4 with the sync kernel contract - local sales first, 423 quarantine on critical conflicts,
change-feed deltas back.

Diagram references: D-WF-SYNC (Context-Aware Conflict Resolution), D-SEQ-SALE-SYNC (Offline Sale Sequence).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
