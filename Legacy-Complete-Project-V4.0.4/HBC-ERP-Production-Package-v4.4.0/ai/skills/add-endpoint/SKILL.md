# Skill: Add an Endpoint

Use for any new API operation.

1. **Search Endpoint-Catalog** (`pkg/06-API/Endpoint-Catalog.md`) and the PRD FR-XXX rows -
   if the operation exists, use it; do not create parallel endpoints.
2. **Define it in Master-API-Specification** (OpenAPI 3.1): path under `/api/v1/`, method,
   permission name (object.action), request/response schema, error codes **only** from the
   error model (`ai/rules/30-api-contract.md`).
3. **Mandatory behaviors:** writes take `Idempotency-Key` (+ optimistic concurrency via
   `If-Match` where the spec names it); reads support ETag/If-None-Match -> 304; responses
   are permission-filtered server-side per object/field/action (forbidden fields absent,
   not null); high-risk actions demand step-up (PRD-AUTH-005).
4. **Sync/device paths:** authenticate the device credential + `X-Writer-Epoch`
   (`ai/rules/40-sync-offline.md`), never the operator cookie; support N-1 upcasters if the
   payload is versioned.
5. **Cross-cutting:** emit the named events (13 families), audit high-risk actions with
   before/after, tenant-scope every query.
6. **Register:** catalog row, spec section, amendment record if the spec changed, then
   contract tests (OpenAPI conformance) + permission-filter tests.
