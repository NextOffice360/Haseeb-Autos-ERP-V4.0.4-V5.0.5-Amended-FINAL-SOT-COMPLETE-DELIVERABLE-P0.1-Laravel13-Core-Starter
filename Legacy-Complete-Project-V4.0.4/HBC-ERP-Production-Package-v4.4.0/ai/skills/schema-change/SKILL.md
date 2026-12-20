# Skill: Schema Change (migration)

Use for any table, column, index or enum change.

1. **Load** `ai/rules/20-schema-migrations.md`. Check the Data-Dictionary
   (`pkg/05-DATABASE/Data-Dictionary.md`) and the ERD blueprint
   (`pkg/15-DIAGRAMS/Blueprints/ERD-Blueprint.md`) for the current canonical shape.
2. **Draft the migration:**
   - New tables: BIGINT AI PK + `ulid CHAR(26)` + `business_id` (if business-owned).
   - Unique keys: consult the UK registry (section 5) - composite with `business_id`
     leading; the CI lint rejects otherwise.
   - Additive first (expand); destructive renames/drops only in a later contract migration
     (AM-35), reviewed with `migrate --pretend` (AM-37).
   - Keep it portable: no MariaDB-only DDL outside the documented optimization layer.
3. **Update the docs in the same change:** Data-Dictionary row(s) (annotate `[AM-xx]` for
   amendments; register genuinely new tables in section 5), ERD blueprint entity (+ diagram
   note), and any affected PRD acceptance rows.
4. **Add the tests the spec names:** tenant isolation, property tests for money/stock
   invariants (`ai/rules/70-testing-do.md`), portability matrix.
5. **Register the amendment** (next AM number), update Change-Log + Traceability-Matrix,
   and verify zero-loss (original preserved in `99-SOURCE-ARCHIVE`/backups, patch script
   idempotent).
