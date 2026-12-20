# Document Metadata
Document ID: DOC-DSK-001
Title: Windows Architecture
Category: 09-DESKTOP / Windows
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-ARCH-001, DOC-MOB-003

---
# Windows Architecture

## 1. Shell

Tauri 2 wraps the PWA with WebView2: the product remains the web app; the shell adds Windows
jobs - thermal printer access (58/80mm ESC/POS), barcode-scanner keyboard-wedge handling,
tray presence with sync state, auto-start at login for counter machines, and native update
dialog honoring the active-cart guard (update only when no cart is active, or at explicit
operator confirm).

## 2. Distribution and data

Windows ships as signed MSI/NSIS installers with auto-update via the Tauri updater
(signature-verified); enterprise deployments install per-machine with the tenant URL
preconfigured. Local data is IndexedDB inside the WebView2 profile; backups ride the server,
not the desktop. POS hardware profiles (printers, cash drawers, scanners) are per-counter
rows in the POS hardware domain, not INI files.

## 3. Performance posture

Counter machines are frequently the weakest hardware on site: the desktop shell enforces the
same 360px-floor responsiveness, virtualized tables, and lazy surfaces so a 4GB till keeps up;
local AI is probed the same way as mobile (ADOPT governor) and falls back silently.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
