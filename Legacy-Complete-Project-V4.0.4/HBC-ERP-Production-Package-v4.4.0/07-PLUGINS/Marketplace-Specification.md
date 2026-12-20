# Document Metadata
Document ID: DOC-SDK-002
Title: Marketplace Specification
Category: 07-PLUGINS / Marketplace
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-SDK-001, DOC-SDK-003

---
# Marketplace Specification

## 1. Pipeline

Developer submits plugin + manifest -> static scan (permissions, API usage, secret patterns)
-> sandboxed test run against seeded data -> human review gate -> listing (versioned) ->
tenant install with R/W/X prompt -> update with version history. Rejection returns structured
feedback and a resubmit path; nothing skips the scan, including vendor-owned plugins.

## 2. Listing contract

Listings carry: id, name, publisher, version, compat range, screenshots, permission summary
in plain language, pricing model (free / one-time / subscription), ratings, and the install
base counter. Version history is public - a tenant can see what changed before updating, and
rollback to the previous version is one click on both the listing and the tenant side.

## 3. Economics and governance

Marketplace economics reuse the vendor commerce domain: plans, commission rules and
settlements already exist for marketplace sellers (Vendor module), so plugin monetization
settles through the same ledger. Governance rules: no exclusivity, no private APIs, no
bypassing the boundary test, and removal of a listing never disables installed plugins - they
keep running until the tenant removes them.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
