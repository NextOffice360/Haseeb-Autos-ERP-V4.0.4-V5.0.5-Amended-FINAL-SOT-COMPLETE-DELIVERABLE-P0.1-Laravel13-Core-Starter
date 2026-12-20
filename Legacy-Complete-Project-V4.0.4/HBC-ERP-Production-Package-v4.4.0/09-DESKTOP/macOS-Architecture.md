# Document Metadata
Document ID: DOC-DSK-002
Title: macOS Architecture
Category: 09-DESKTOP / macOS
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-DSK-001

---
# macOS Architecture

## 1. Shell

The same Tauri 2 shell on macOS with WKWebView: menu-bar integration for quick actions,
notarized .app + .dmg distribution, Gatekeeper-clean updates through the signed updater,
Keychain-backed tokens, AirPrint + ESC/POS via USB/serial adapters for receipts, and the same
active-cart update guard. Dock badge mirrors unsynced queue depth so a manager sees sync
health at a glance.

## 2. Parity rule

macOS is a first-class counter/manager surface, not a port: feature parity with Windows
except where the OS genuinely differs (printing stack, updater), and those differences are
registered as platform exceptions in the traceability register. All UX floors, the LIFO
overlay stack and the ULID-traced audit apply unchanged.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
