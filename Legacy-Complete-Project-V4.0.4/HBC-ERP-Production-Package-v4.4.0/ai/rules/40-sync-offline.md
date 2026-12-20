# Rule: Offline & Sync Protocol (load before any outbox, Dexie, replay or device work)

The outbox is **authored** (D-08, XC-09) - exactly-once replay is a design requirement, not
a library feature. Read `pkg/08-MOBILE/Offline-Sync.md` (all 12 sections) first.

**Outbox record (Backend PRD 8.2 + AM-40/44):** identifier (client ULID), type, payload,
local version, **dependency set** (client ULIDs of parents), **idempotency key**,
**contract_version + client_schema_version**, **operator_user_id** (+ shift ref).

Laws:

1. **Durability before acknowledgement** (PRD-OFF-003): an action is acknowledged only
   after its outbox record is durably stored. The outbox survives reload, update, browser
   restart.
2. **Dependency-aware replay:** replay order respects dependencies (a sale before its
   payment). An op parked by `423 sync.conflict.quarantined` or `422 business.hold` pauses
   **only its transitive dependents** - unrelated operations continue immediately
   (PRD-SYN-003). Parked ops land in `sync_outbox_quarantine` (aggregate_key,
   depends_on_ulid, status) and surface to the supervisor UI (ADOPT-02 decision cards),
   never silently dropped.
3. **Client ULIDs resolve in-batch** (PRD-SYN-004): offline chain customer -> credit sale
   -> partial payment replays in one batch; the server maps client_ulid -> server_id
   in-memory before FK resolution. Dependency edges are declared per record type
   (PRD-SYN-005); a dangling edge surfaces with its name.
4. **Versioning:** every item carries `contract_version` + `client_schema_version`; the
   server supports **N-1 payload upcasters** so a backend deploy never 400-rejects queued
   v1 work (PRD-OFF-017). Local schema bumps **migrate or upcast, never discard** unsynced
   work; app updates that alter local storage gate on outbox flush (PRD-OFF-018, FP 8.4).
5. **Identity split (AM-39):** sync authenticates the **device credential** + `X-Writer-Epoch`
   - never the operator's session cookie. Device credential expiry >= `max_offline_days`
   (default 7) or unset; revocable from the device registry (revoked = 403, queue retained -
   PRD-AUTH-008). Offline operator switch (<= 3 s) verifies against cached
   `device_operator_verifiers` (Argon2id/PBKDF2); PWA secrets live in WebCrypto
   non-extractable keys; wrappers use Keychain/Keystore. Every replayed row attributes to the
   captured `operator_user_id` (PRD-AUTH-012).
6. **Money offline:** COGS is recomputed **server-side at replay commit** (PRD-COG-001);
   the device's provisional cost is retained, deltas post as variance journals (PRD-COG-002).
   Offline credit checks use the cached limit and mark the sale provisional; over-limit
   sales queue into the approval flow (Backend PRD 3.5) - never silently accepted. FBR:
   offline = non-fiscal provisional receipt, cleared on reconnect (PRD-FBR-003).
7. **Writer authority:** epochs + fencing tokens (D-08); a fenced writer stops on epoch
   mismatch. Change feed + cursors power catch-up (Backend PRD 8.3).
8. **Update lifecycle (FP 8.4):** the outbox is preserved across updates; security updates
   apply only after the queue flushed; a contract mismatch blocks only operations the new
   contract removed.
