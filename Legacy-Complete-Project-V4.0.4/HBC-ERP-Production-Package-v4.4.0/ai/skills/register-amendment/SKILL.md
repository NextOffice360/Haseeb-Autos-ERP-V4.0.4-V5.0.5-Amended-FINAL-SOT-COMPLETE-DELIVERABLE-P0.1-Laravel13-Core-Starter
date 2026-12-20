# Skill: Register an Amendment

Use whenever reality and the spec diverge, or a new audit/expert finding lands. This is how
the suite has absorbed 4 audit batches (AM-01..AM-45) without breaking.

1. **Verify before writing.** Check every claim against the actual documents (file + line).
   External facts need official sources (fetch the doc; record the URL in
   `Tech-Stack-Research-Briefs.md` as an R-xx brief). Historical pattern: audits contain
   wrong premises - batch 4 corrected 4 of 8 claims' assertions while keeping their fixes.
2. **Record the verdict** in `Audit-Verification-Register.md` (`Ax-n` row: claim, evidence
   with file:line, verdict CONFIRMED / PARTIALLY CONFIRMED / REFUTED, disposition). Corrected
   assertions stay visible - never silently adopt.
3. **Register the amendment** in `Architecture-Amendments.md`: next AM number, one-line
   problem, **verified** problem (with evidence), **amended standard**, requirement rows
   (next IDs in existing families), acceptance, task rows, linked decision (D-xx) +
   adoption (ADOPT-xx) if architectural.
4. **Patch mechanically and additively:** write a persisted script (`scripts/apply_vNNN_*.py`)
   that annotates in place with `[AM-xx]`, prints OK/SKIP/NOMATCH per edit, and is
   idempotent. Originals go to a dated backup folder; `99-SOURCE-ARCHIVE` is untouched.
5. **Propagate:** Change-Log entry, Traceability-Matrix section, README count bumps,
   governance copies under `download/governance-vN.N.N/`, then the alignment report
   (DOCX + PDF) with verification matrix and visual check.
6. **Non-destruction check:** grep for deleted requirement IDs, renumbered rows, broken
   tables; confirm the archive still matches the prior version.
