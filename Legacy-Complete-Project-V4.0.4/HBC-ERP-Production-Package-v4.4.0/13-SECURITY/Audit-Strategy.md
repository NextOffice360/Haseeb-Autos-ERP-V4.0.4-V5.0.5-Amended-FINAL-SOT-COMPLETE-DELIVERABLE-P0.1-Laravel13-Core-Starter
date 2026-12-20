# Document Metadata
Document ID: DOC-SEC-004
Title: Audit Strategy
Category: 13-SECURITY / Audit
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-SEC-001, DOC-GOV-003

---
# Audit Strategy

## 1. Law

The audit trail is **append-only** and answers who / when / what / why for every state
change of a business document, permission grant, config version, break-glass grant and
quarantine resolution. Rows carry the actor, entity, action, before/after snapshots (JSON),
the originating ULID (ADOPT-01) and the business/branch scope - so one request reconstructs
end to end and one entity reconstructs its full history.

## 2. What is audited

Business documents (create/post/void/reverse), money and stock postings, permission and role
changes, config publishes and rollbacks, module lifecycle (install/enable/disable/uninstall),
plugin grants, break-glass grants with the bypassed control named, quarantine resolutions
with the human decision, fiscal submissions, and auth events (login, OTP, passkey, refresh,
revoke). Reads of masked fields are logged when the surface requires provable access
(margin view under grant).

## 3. Retention and review

Ledger-relevant audit rows keep forever (they are part of the books); security events keep
per policy; reviews run monthly via the Audit + Access Review report (RPT-09) with the
break-glass heat list, denied-access patterns and quarantine resolution quality. Audit
export is permissioned and every export is itself audited.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
