# Document Metadata
Document ID: DOC-ARCH-004
Title: Component Architecture (C4 Level 3)
Category: 04-ARCHITECTURE / Components
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001

---
# Component Architecture (C4 Level 3)

## 1. Kernel components inside the API

Tenant context resolver; policy + field-level permission engine; pricing resolution; tax
resolution; stock posting service; journal poster (balanced-only); sync ingest + conflict
classifier (ADOPT-02); quarantine manager; break-glass governor (ADOPT-03); audit recorder;
notification dispatcher; plugin host (declared scopes only); ULID trace middleware (ADOPT-01).
Each component is addressable through a module interface and has its failure modes registered
in the threat model.

## 2. Frontend component kernels

`src/core/*` pure domain helpers (pricing, analytics, reverse pricing, typography, audio,
mobile bottom bar, PWA update guard) with unit tests; `src/state/*` context providers;
`src/router/*` permission-checked routes; `src/surfaces/*` the ten surfaces; `src/lib/*`
shared mechanisms (dismiss stack). Components duplicate nothing the core already owns.

### D-C4-L3 - C4 Components - Level 3 (inside the API)

Source document: `/04-ARCHITECTURE/Component-Architecture.md`

```mermaid
graph TD;
    ten[Tenant context resolver]
    authz[Policy + field-level permission engine]
    price[Pricing resolution service]
    tax[Tax resolution service]
    stock[Stock posting service]
    post[Journal poster - balanced only]
    sync[Sync ingest + conflict classifier]
    qar[Quarantine manager - 423 disputes]
    bg[Break-glass governor]
    aud[Audit recorder]
    ntf[Notification dispatcher]
    plug[Plugin host]
    trc[ULID trace middleware]
    ten --> authz
    authz --> price
    authz --> stock
    authz --> post
    stock --> sync
    sync --> qar
    qar -- "escalation path" --> bg
    post --> aud
    plug -- "declared scopes" --> authz
    trc -- "mints + propagates X-Request-Id" --> ten
```


### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
