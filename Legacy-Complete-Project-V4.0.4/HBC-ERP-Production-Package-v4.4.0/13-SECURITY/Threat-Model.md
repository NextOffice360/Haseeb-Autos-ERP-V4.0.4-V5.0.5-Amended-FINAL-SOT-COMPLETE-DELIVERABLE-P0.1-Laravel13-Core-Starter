# Document Metadata
Document ID: DOC-SEC-002
Title: Threat Model
Category: 13-SECURITY / Threats
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-SEC-001, DOC-SEC-003

---
# Threat Model

## 1. Method

STRIDE per surface, with the offline-first property treated as a first-class threat surface
rather than an afterthought. Each row names the threat, the control, and the mechanism that
proves the control worked (audit/ULID/queue evidence).

## 2. Register

| Surface | Threat (STRIDE) | Control | Evidence mechanism |
| --- | --- | --- | --- |
| Auth | credential stuffing (S) | rate limits + lockout guidance + OTP/passkey | auth audit rows |
| Auth | token theft (S/E) | short-lived refresh, device tokens revocable, Keystore/Keychain | `/api-clients` revoke/rotate |
| API | privilege escalation (E) | policy engine + field-level denials; 403 families distinct | auth.forbidden/field_denied logs |
| API | replay (S/T) | `Idempotency-Key` + stored response replay | idempotency table |
| API | stale writes (T) | `If-Match` optimistic concurrency | 412 version.stale |
| Sync | silent data loss (T/R) | no blanket LWW; 423 quarantine for critical classes (ADOPT-02); codes `sync.conflict.quarantined` / `record.period_closed` (AM-31) | quarantine_disputes rows |
| Sync | rogue device (S/E) | writer epoch fencing; device deauthorization | sync_shared_keys, device registry |
| Webhooks | spoofed delivery (S/T) | HMAC signature + timestamp window; never direct DB | webhook delivery log |
| Webhooks | secret leak (I) | per-endpoint secret, rotation, dead-letter inspection | delivery rows |
| POS | margin snooping (I) | field masking + break-glass grants only (ADOPT-03) | immutable red-flag rows |
| Payments | partial-payment drift (T) | invoice allocations, balanced journals | journal drill-through |
| Fiscal | forged clearance (S) | provider reference + `qr_payload_hash` verification | fiscal queue rows |
| Multi-tenant | cross-tenant read (I/E) | `business_id` scope in repository layer; 404 indistinguishable | tenancy audit, leak tests |
| Plugins | supply chain (T/E) | signed manifests, static scan, sandbox, no remote code | marketplace pipeline |
| Extension | malicious page context (S) | least permissions, no remote code, origin allow-list | store review + CSP |
| AI | prompt injection via records (E) | tools scoped, writes only via approvals, min-context | agent audit |
| Availability | outage chaos (D) | offline-first degradation; queues with backoff | sync centre health |
| Backup | restore failure (D) | nightly + restore-preview + verify | backup verify rows |

## 3. Residual risks (honest)

Two risks remain explicitly accepted at freeze: shared-hosting constraints bound WAF depth
(compensated by Caddy rules + rate limits), and offline devices hold unencrypted-at-rest
business caches within the OS sandbox (compensated by device policies and remote
deauthorization). Both are revisited at each architecture review.

## 4. Amendment threat rows (v4.1.0 - AM-01..03)

| Surface | Threat (STRIDE) | Control | Evidence mechanism |
| --- | --- | --- | --- |
| Config trace tool (AM-03) | information disclosure via inspection (I) | read-only, `config.trace.read` allowlist, masked attributes return "denied by policy" without values, query itself audited | trace audit rows |
| Config trace tool (AM-03) | policy probing (I) | ten-layer resolution returns layer names, never denied values; rate-limited like admin surfaces | rate-limit + audit |
| Saga ops (AM-02) | malicious compensation (E/T) | `saga.operate` Owner/admin-only; compensations logged as immutable audit rows; retry/compensate ride `FOR UPDATE` locks | saga_steps + audit trail |
| Reconciliation (AM-01) | race-condition duplicate posting (T/I) | `SELECT ... FOR UPDATE` row locks; idempotency + double-post guard tests CI-enforced | double-post guard suite, lock adapter logs |

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
