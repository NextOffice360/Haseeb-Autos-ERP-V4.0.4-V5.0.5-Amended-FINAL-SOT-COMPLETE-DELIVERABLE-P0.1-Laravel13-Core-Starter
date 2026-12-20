# Document Metadata
Document ID: DOC-EXT-001
Title: Chrome Extension
Category: 10-EXTENSIONS / Chrome
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-EXT-002, DOC-ARCH-003

---
# Chrome Extension (and Chromium family)

## 1. Purpose and scope

`SURF-EXT` serves owners, buyers, merchandisers and staff across Chrome, Edge, Brave and
Opera (Chromium family, Manifest V3 - D-92): product capture from supplier and marketplace
pages, price monitoring, quick ERP actions (create demand, check stock/price, open document
by number), and the AI assistant panel with the same server-side isolation as the platform
(`/api/ai/*`). The extension is a thin client of the same contract - no private APIs, no
parallel business logic.

## 2. Offline and security

Capture drafts queue offline in the extension's IndexedDB and sync through the standard
endpoints with idempotency keys. MV3 service-worker constraints are design facts: no
persistent background polling (alarms + event-driven refresh), least-permission manifest
(activeTab + storage + host permissions limited to configured origins), no remote code,
CSP-clean bundles, tokens in `chrome.storage.local` encrypted with a device key and rotated
through `/auth/refresh`.

## 3. UX

The extension popup mirrors the platform grammar: SearchableSelect, the same status colors,
the same disabled-with-reason rule, and 360px-safe layout inside the popup; the full-panel
mode reuses the PWA shell. Every action lands in the same audit trail with the ULID minted in
the extension and propagated.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
