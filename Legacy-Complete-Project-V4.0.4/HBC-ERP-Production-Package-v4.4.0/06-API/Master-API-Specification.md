# Document Metadata
Document ID: DOC-API-001
Title: Master API Specification
Category: 06-API / Contract
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-API-002, DOC-API-003, DOC-API-004

---
# Master API Specification

## 1. Contract basics

REST under `/api/v1/*`, 598 operations across 476 paths in 143 resource groups. The
envelope is stable: data, meta (pagination, epoch, writer authority), and the ULID trace id.
Required headers: `Authorization` (bearer/API key/device token), `X-Request-Id` (the ULID,
propagated through every hop - ADOPT-01), `Idempotency-Key` (mandatory on every mutation that
creates money, stock or a document), `If-Match` (optimistic concurrency), `If-None-Match`
(304 polling), `X-Business-Id` / `X-Branch-Id` (explicit scope for admin clients), `X-Client`
+ `X-Client-Version` (rate limits and deprecation reports). Response headers include
`X-Writer-Epoch` and `Retry-After` on 429/503.

## 2. Error model

| HTTP | Code family | Meaning |
| --- | --- | --- |
| 400 | `validation.failed` | payload violates a rule, with field map |
| 401 | `auth.unauthenticated` / `auth.token_expired` | no/invalid credentials |
| 403 | `auth.forbidden` / `auth.scope_denied` / `auth.field_denied` | not permitted (field-level denials distinct) |
| 404 | `resource.not_found` | absent or invisible in caller's scope - deliberately indistinguishable |
| 409 | `conflict.*`, `concurrency.stale_version`, `idempotency.in_progress`, `idempotency.key_reused_with_different_payload` | state conflict or stock race; optimistic-concurrency failure without If-Match; same key mid-flight (responds with Retry-After); same key with a different payload (AM-31) |
| 412 | `version.stale` | If-Match precondition failed (RFC 9110 15.5.13); the same stale write without If-Match is a 409 `concurrency.stale_version` - one client behaviour, two entry paths (AM-31) |
| 422 | `business.hold` | rule hold (credit) with approval route |
| 423 | `sync.conflict.quarantined` (sync paths) / `record.period_closed` (period or approval lock) | critical-entity conflict parked for human resolution (ADOPT-02); distinct machine code for record/period locks (Backend PRD 4.4; AM-31) |
| 429 | `rate.limited` | quota/rate, with Retry-After |
| 503 | `availability.*` | maintenance/dependency, retryable |

`425 Too Early` (RFC 8470) is reserved for TLS 1.3 early-data replay and is **not** used
for idempotency signalling; an in-flight duplicate of a write waits on the 409
`idempotency.in_progress` + Retry-After contract above (AM-31).

`/api/v1/sync/operations` and every device-originated write authenticate with the
revocable device credential (device token / keypair, PRD-AUTH-008) plus
`X-Writer-Epoch` - never with an operator's browser session cookie; operator identity is
carried per outbox row for attribution (AM-39/AM-40).

## 3. Versioning and pagination

Versioning is URL-major; a catalogue event type is never renamed inside a version; adding a
field never breaks readers. Pagination is cursor-based (`meta.next_cursor`), stable ordering
by created ULID - which is also why list endpoints sort naturally by creation time
(ADOPT-01).

## 4. Amendment endpoints (v4.1.0 - additive, planned)

The base register (143 groups / 598 operations) is frozen and untouched by the amendment
round; the following diagnostic/ops endpoints are **additions** under the same contract:

| Endpoint | Purpose | Permission | Amendment |
| --- | --- | --- | --- |
| `GET /config-trace?path={attributePath}` | Effective value + full 10-layer inheritance chain (value, winning layer, reason, set-by, set-at, version) | `config.trace.read` | AM-03 |
| `GET /config-trace/{attributePath}/history` | Publish history of the attribute | `config.trace.read` | AM-03 |
| `GET /sagas` | Saga instance list with state filters (running/compensating/held) | `saga.view` | AM-02 |
| `GET /sagas/{sagaId}` | Saga detail: step rows, attempts, last errors, linked documents by ULID | `saga.view` | AM-02 |
| `POST /sagas/{sagaId}/retry` | Re-run the failed step under ADOPT-04 row locks | `saga.operate` | AM-02 |
| `POST /sagas/{sagaId}/compensate` | Run the compensating action for the failed step | `saga.operate` | AM-02 |

All six ride the standard envelope, propagate `X-Request-Id`, and are audited. `saga.operate`
is restricted to Owner/admin - compensation is a privileged operation with an immutable audit
trail.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
