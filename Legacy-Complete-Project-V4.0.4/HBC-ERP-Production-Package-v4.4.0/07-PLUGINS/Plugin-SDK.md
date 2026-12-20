# Document Metadata
Document ID: DOC-SDK-001
Title: Plugin SDK Specification
Category: 07-PLUGINS / SDK
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-SDK-002, DOC-SDK-003, DOC-SEC-001

---
# Plugin SDK Specification

## 1. Manifest and lifecycle

A plugin ships as a signed zip with a 10-field manifest (id, name, version, publisher,
compat range, permission scopes, UI slots, event subscriptions, settings schema, signature).
The lifecycle is WordPress/Shopify-style and **non-destructive** (D-103): Install -> Enable ->
Disable -> Update -> Uninstall* -> Delete* with Version History at every step; uninstalling or
disabling a module never deletes its historical transactions or ledger rows - records survive
with the module's marker so reports stay complete.

## 2. Permission contract

Plugins declare scopes in the manifest at three levels - **R** read (scoped views),
**W** write (through domain service endpoints only, never direct DB), **X** execute
(workflow triggers). The tenant sees the R/W/X prompt at install; the runtime enforces the
grants; unverified plugins run against read-only views. Server-side policy always wins over
plugin expectations (D-93) - a plugin cannot grant itself a field the role may not see.

## 3. UI injection and events

Injection happens only into **predefined UI slots** (dashboard widget rail, record detail
side panel, list toolbar, print footer); a plugin cannot redraw the shell. Events are
consumed from the 64-event catalogue via subscription; writes request the platform's
idempotent endpoints. The sandbox runs with no network egress except declared API origins,
no eval, and a per-plugin resource budget.

## 4. SDK surfaces

TypeScript types for the event envelope and API client (generated with
`@hey-api/openapi-ts` from the same OpenAPI source as the platform clients), a local dev
harness with seeded data (v2 token package), a test runner with the sandbox policy applied,
and a packaging CLI that signs the zip and validates the manifest against the schema.

Diagram references: D-PLUGIN (Plugin Security Law), D-MKT (Marketplace Governance).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
