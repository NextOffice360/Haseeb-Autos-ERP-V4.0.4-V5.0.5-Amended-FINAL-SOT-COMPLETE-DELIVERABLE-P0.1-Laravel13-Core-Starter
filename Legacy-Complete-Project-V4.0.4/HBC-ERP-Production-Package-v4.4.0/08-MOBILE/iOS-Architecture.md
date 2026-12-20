# Document Metadata
Document ID: DOC-MOB-002
Title: iOS Architecture
Category: 08-MOBILE / iOS
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-MOB-003, DOC-ARCH-001

---
# iOS Architecture

## 1. Shell

Capacitor 8 on iOS wraps the same PWA inside WKWebView; shell duties: Keychain-backed token
storage, push via APNs, camera + scanner permissions with purpose strings, background app
refresh for sync, share-sheet handoff for documents and receipts. WKWebView constraints are
treated as product facts: no persistent background execution (sync compensates on foreground),
storage quota respected via Dexie-managed eviction priorities.

## 2. Platform rules

App Store review constraints shape honest behavior: no hidden features, all capability usage
declared in permission strings, payment flows avoid external-purchase patterns. Voice capture
(VCE) requests mic permission at first use with an explanation, and every parsed intent shows
a confirm step before any write - the iOS privacy review and the product philosophy agree.

## 3. Distribution and parity

TestFlight for beta, App Store for release; feature parity with Android is the standard -
platform exceptions are recorded per requirement in the traceability register, never
discovered in QA. The 44px+ tap targets, 16px+ body floors and RTL Urdu support apply
unchanged.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
