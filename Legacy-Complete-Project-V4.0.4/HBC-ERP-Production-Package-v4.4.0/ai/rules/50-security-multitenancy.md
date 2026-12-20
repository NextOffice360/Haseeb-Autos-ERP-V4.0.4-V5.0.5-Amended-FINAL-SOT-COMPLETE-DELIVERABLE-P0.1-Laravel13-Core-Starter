# Rule: Security, RBAC & Multi-Tenancy (load before any auth, permission or tenant work)

- **Server-side is the only control (PRD-AUTH-003):** every permission check enforced
  per object, per field, per action. The UI reflects permissions but never is the control.
  A forbidden field is absent from JSON, export, PDF, webhook, AI context and SSE.
- **Field-level visibility is configurable per role (PRD-AUTH-004)** for: cost, margin,
  supplier bank, CNIC, commission, internal notes. Masking is enforced in the API,
  including inside exports and aggregates (NFR-SEC-06, D-93).
- **Multi-tenancy:** shared MariaDB schema, `business_id` row scoping on every business
  table (AM-28/38); composite UKs per the registry. Every query, policy and export filters
  by the authenticated principal's tenant - the resolved principal carries tenant + branch
  scope + role (Backend PRD request model). Cross-tenant leakage is a P0 security defect.
- **Auth surfaces (PRD-AUTH-001/002):** all authentication server-side; browser storage
  must NOT contain access or refresh tokens; cookies are `__Host-`, HttpOnly, Secure,
  SameSite=Lax + CSRF. Passkeys (WebAuthn) supported; passwords remain; POS uses passkey +
  PIN unlock (<= 2 s, 5 failures -> 60 s lockout).
- **Shared terminals (PRD-AUTH-007):** auto-lock after configurable idle (default 120 s)
  and on drawer-close policy; instant switch (<= 3 s) via cached offline verifiers
  (AM-39, PRD-AUTH-011). Locked screen reveals no customer data.
- **Step-up (PRD-AUTH-005):** void, refund, discount above limit, price override, credit
  override, stock adjustment posting, journal posting, permission change, key rotation,
  restore, bulk export - re-auth + mandatory reason + actor/timestamp/before-after audit.
- **Separation of duties (PRD-AUTH-006):** the creator of a purchase order, expense,
  journal or credit override must not be its sole approver.
- **Device lifecycle (PRD-AUTH-008/010):** devices enroll with a device-generated keypair
  (MAC address is never identity); credentials revocable; revoked = 403 with human message,
  queued work retained. Device token hash stored (SHA-256 style at rest, per Sanctum
  practice - R-23).
- **Support mode (PRD-AUTH-009):** time-limited, consent-gated, read-only by default,
  banner-flagged, fully audited, auto-expiring.
- **Backup/restore scope (AM-43):** PITR/full-dump restore is Platform-Operator DR only
  (permission distinct from tenant roles; attempts audited). Tenant restore = logical export
  keyed by `(business_id, ulid)` + previewed, step-up-gated re-import/rollback
  (PRD-BKP-001/002). Restore drills quarterly, RTO recorded (Backend PRD 12.4).
- **High-risk audit:** every step-up action records actor, reason, timestamp, before/after
  (PRD-AUTH-005) - the audit trail is immutable.
- **Secrets:** never print, store or commit credentials/tokens; verifiers are
  Argon2id/PBKDF2 hashes only (PHP `password_hash`, R-24); sync tokens stored hashed.
