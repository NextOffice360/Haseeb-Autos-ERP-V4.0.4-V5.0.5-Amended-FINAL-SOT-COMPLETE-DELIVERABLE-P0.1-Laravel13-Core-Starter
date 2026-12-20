# Rule: Testing & Definition of Done (load before writing any test or declaring a task done)

- **Acceptance is the contract:** every PRD row has an acceptance column (Master-PRD);
  every screen has a must-contain list plus empty/loading/error states (Screen-Catalog).
  A task is done when those specific statements are demonstrated - "it works" is not done.
- **Test levels (Backend PRD 21 / CI-CD):**
  - **Unit (PHPUnit):** domain rules - pricing order, tax, rounding allocation, state
    machines, credit position, numbering.
  - **Property tests (required by the spec):** largest-remainder allocation - any
    combination of partial line returns sums exactly to the invoice total (PRD-RND-001);
    oversell races - guarded stock update rejects negative availability under concurrency
    (PRD-STK-001); ledger reconciliation - SUM(movements.delta) == qty_on_hand after any
    interleaving (PRD-STK-003).
  - **Feature/integration:** idempotent writes (replay returns stored response;
    key-reuse-with-different-payload -> 409), permission filtering (forbidden fields absent
    from JSON/export/PDF/webhook/SSE/AI), tenant isolation (no cross-tenant rows anywhere).
  - **Replay tests:** 50-op outbox storm with op #3 parked (423) -> ops #4..#50 complete,
    #3's dependents held, released on resolution (PRD-SYN-003); 7-day offline replay with
    zero 401s (PRD-AUTH-010); ULID chain customer -> credit sale -> payment in one batch
    (PRD-SYN-004); v1 record replays after a v2 contract deploy (PRD-OFF-017); destructive
    local migration retains and upcasts 30 queued sales (PRD-OFF-018).
  - **Portability:** migrations run green on MariaDB 10.11, MySQL 8.4, PostgreSQL in CI
    (D-37).
- **CI gates (CI-CD):** lint + static analysis, unit/feature suites, `migrate --pretend`
  review (AM-37), tenant-scope `->unique()` lint (AM-38), OpenAPI conformance (contract
  tests), diagram 1:1 regeneration check when blueprints change.
- **No-loss checks:** after amending any spec file, the patch script must print OK/SKIP per
  edit (idempotent), and the originals must exist in `99-SOURCE-ARCHIVE`/backups. Never
  delete rows; annotate in place.
- **Definition of done checklist:** requirement acceptance demonstrated -> screen states
  implemented -> idempotency + permission filtering + audit verified -> schema lint +
  portability green -> tests written at the named level -> amendment registered if the spec
  itself changed -> Traceability-Matrix row updated.
