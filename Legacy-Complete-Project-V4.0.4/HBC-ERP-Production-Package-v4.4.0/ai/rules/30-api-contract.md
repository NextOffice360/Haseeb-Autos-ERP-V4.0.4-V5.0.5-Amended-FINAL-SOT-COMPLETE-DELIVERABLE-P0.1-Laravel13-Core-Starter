# Rule: API Contract & Errors (load before any endpoint, controller or client work)

- **Contract:** OpenAPI 3.1.0 (D-21). Every route exists in `pkg/06-API/Endpoint-Catalog.md`
  (598 operations / 143 groups + 6 amendment endpoints). New endpoint => catalog row +
  spec section + amendment record (see `ai/skills/add-endpoint/SKILL.md`).
- **Base path:** `/api/v1/`. Versioning: additive within v1; breaking changes require a new
  contract version and N-1 upcasters on the sync path (AM-44).
- **Error model** (Master-API-Specification section 2 - copy, do not invent codes):

| HTTP | Code family | Meaning |
| --- | --- | --- |
| 400 | `validation.failed` | payload violates a rule, with field map |
| 401 | `auth.unauthenticated` / `auth.token_expired` | no/invalid credentials |
| 403 | `auth.forbidden` / `auth.scope_denied` / `auth.field_denied` | not permitted (field-level denials distinct) |
| 404 | `resource.not_found` | absent **or** invisible in caller's scope - deliberately indistinguishable |
| 409 | `conflict.*`, `concurrency.stale_version`, `idempotency.in_progress` (+ Retry-After), `idempotency.key_reused_with_different_payload` | state conflict; optimistic-concurrency failure without If-Match; same key mid-flight; same key, different payload |
| 412 | `version.stale` | If-Match precondition failed (RFC 9110 15.5.13) |
| 422 | `business.hold` | rule hold (credit) with approval route |
| 423 | `sync.conflict.quarantined` (sync paths) / `record.period_closed` | critical conflict parked for human resolution (ADOPT-02) / period-approval lock |
| 429 | `rate.limited` (+ Retry-After) | quota/rate |
| 503 | `availability.*` | maintenance/dependency, retryable |

  `425 Too Early` (RFC 8470) is reserved for TLS early data and is **not** used for
  idempotency signalling (AM-31).
- **Auth per surface:** web/PWA = HttpOnly session cookie + CSRF (PRD-AUTH-001 - no tokens
  in localStorage/IndexedDB, ever). Devices/integrations = revocable device credential
  (PRD-AUTH-008) with expiry >= `max_offline_days` (AM-39). Sync writes additionally carry
  `X-Writer-Epoch` (AM-39/40). Refresh tokens rotate on use and revoke on reuse; a password
  change revokes other sessions (Backend PRD 5.1).
- **Every write is idempotent:** client sends `Idempotency-Key`; replays return the stored
  response (`idempotency.in_progress` waits with Retry-After).
- **Permission filtering is server-side per object/field/action (PRD-AUTH-003/004):** a
  forbidden field is absent from JSON, exports, PDFs, webhooks, SSE payloads and AI context
  - not null, absent. `404` is used to hide existence.
- **Conditional reads:** ETag / If-None-Match -> 304 on polling endpoints (adaptive
  polling, D-16); change feed is cursor-based (Backend PRD 8.3).
- **High-risk actions** (void, refund, discount above limit, price override, credit
  override, stock adjustment posting, journal posting, permission change, key rotation,
  restore, bulk export) require step-up re-auth + reason + before/after audit
  (PRD-AUTH-005).
