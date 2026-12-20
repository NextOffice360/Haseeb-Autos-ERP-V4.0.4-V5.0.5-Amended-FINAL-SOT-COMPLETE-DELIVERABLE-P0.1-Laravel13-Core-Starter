# Document Metadata
Document ID: DOC-ARCH-003
Title: Container Architecture (C4 Level 2)
Category: 04-ARCHITECTURE / Containers
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001

---
# Container Architecture (C4 Level 2)

## 1. Containers

Five client containers (PWA, Tauri desktop, Capacitor mobile, browser extension, and the local
AI runtime on high-tier devices) share one IndexedDB store per device (Dexie 4); three server
containers (the Laravel API with REST + SSE + Reverb, the AI connector abstraction, and the
queue worker + scheduler) share MariaDB and Redis. Every container speaks the same REST
contract, the same permission model and the same event envelope - that is what makes a
surface cheap to add.

## 2. Local-first data flow

The PWA/mobile/desktop shells write to IndexedDB first (source of record until sync), render
from cache, and reconcile through the sync kernel: batch upload with idempotency keys, epoch
fencing, change-feed deltas back. The extension queues capture drafts offline by design
(SURF-EXT).

### D-C4-L2 - C4 Containers - Level 2

Source document: `/04-ARCHITECTURE/Container-Architecture.md`

```mermaid
graph TD;
    spa[PWA - React 19 + vite-plugin-pwa 2.0]
    tau[Tauri desktop shell]
    cap[Capacitor mobile shell]
    ext[Browser extension - Chrome / Edge / Brave / Opera / Firefox]
    idb[(IndexedDB - Dexie 4 local store)]
    ll[(Local AI - WebLLM / Ollama)]
    api[Laravel 13 API - REST + SSE + Reverb]
    aic[AI connector - provider abstraction]
    wk[Queue worker + scheduler]
    db[(MariaDB - source of truth)]
    rd[(Redis - queues + locks)]
    spa --> api
    tau --> api
    cap --> api
    ext --> api
    spa --> idb
    tau --> idb
    cap --> idb
    ext -- "queued drafts" --> idb
    spa -- "high-tier devices" --> ll
    aic --> api
    wk --> api
    api --> db
    api --> rd
    wk --> db
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
