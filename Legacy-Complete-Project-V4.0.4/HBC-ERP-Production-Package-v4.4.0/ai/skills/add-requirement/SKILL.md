# Skill: Add a Requirement (PRD row)

Use when the product needs a requirement that no existing PRD-XXX-NNN row covers.

1. **Search first:** `grep` the family in `pkg/02-PRODUCT/Master-PRD.md` (rows like
   `| PRD-AUTH-007 | AUTH | ...`). Requirements are grouped by family (AUTH, INV, SAL,
   PUR, FBR, OFF, SYN, TEN, COG, RND, BKP, STK, ...). If a row exists, amend it via
   `register-amendment` instead of adding a duplicate.
2. **Take the next ID in the family** (e.g. PRD-AUTH-013 after 012). Never renumber or
   reorder existing rows.
3. **Write the row** matching the table shape exactly:
   `| PRD-FAM-NNN | FAM | SHALL statement (MUST/SHOULD, one behaviour) | P0/P1/P2 | Acceptance: concrete, testable |`
   - The **acceptance column must be demonstrable** (numbers, states, observable outputs).
   - One row = one behaviour; split compound requirements.
4. **Wire it:** if it needs an endpoint, add it (`ai/skills/add-endpoint`); if a screen must
   expose it, update the screen's must-contain list (`ai/skills/add-screen`); if it implies
   schema, follow `ai/rules/20-schema-migrations.md`.
5. **Register it:** create/extend an amendment record (Architecture-Amendments.md) with
   rationale + affected docs; add a Traceability-Matrix row; bump the suite version in
   `00-GOVERNANCE/Change-Log.md`.
6. **Verify:** the row renders in the table, the ID is unique (`grep -c`), and
   `99-SOURCE-ARCHIVE` still holds the pre-change original.
