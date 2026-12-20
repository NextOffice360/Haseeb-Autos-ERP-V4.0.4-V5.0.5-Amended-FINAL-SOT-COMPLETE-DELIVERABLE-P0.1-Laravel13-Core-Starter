# Stage 5 — Expert Alignment PRD Supplements (v3.3.5-SOT-Stage5)

| Field | Value |
| --- | --- |
| Folder | `PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/` |
| Status | **Proposed** — pending Owner ratification; **supplements**, never amends, the closed four-document `v3.2-SOT` set |
| Date | 2026-12-11 |
| Source | Third Expert Panel Audit (Hardware, UX, Data Integrity, Security, Governance) — 6 findings |
| Governed by | `DOCS/02-ARCHITECTURE/STAGE5_EXPERT_ALIGNMENT_PLAN.md` (traceability), `DOCS/02-ARCHITECTURE/STAGE4_MASTER_SOT_FREEZE.md` (FRZ-25…31), `DOCS/03-ADR/ADR-022…025` |

## Relationship to the closed four-document set

The `v3.2-SOT` set (Docs 01–04) is **complete and closed** and is not edited. These supplements are additive module
PRDs in the house style; wherever they touch a closed decision they point to the governing ADR/FRZ instead of
restating it. A supplement is promoted into the next full SOT revision only by the Change-Request process
(dual sign-off: Product Governance Lead + Engineering Lead) recorded in `DOCS/06-WORKLOGS/CHANGELOG.md`.

## Supplements

| File | PRD ID | Expert finding it resolves | ADR | Freeze |
| --- | --- | --- | --- | --- |
| `Haseeb Autos ERP - 05-Device-Capability-Hybrid-AI-Governor-PRD-v3.3.5-SOT-Stage5.md` | `PRD-DEV-001` | Local WebLLM overload on 4 GB devices; iOS/PWA feature disparity; battery management | ADR-022 | FRZ-25/26 |
| `Haseeb Autos ERP - 06-Integration-Safety-Layer-PRD-v3.3.5-SOT-Stage5.md` | `PRD-ISL-001` | Internet-recovery webhook storm; race conditions; overselling; silent auto-fixes | ADR-023 | FRZ-27/28/29 |
| `Haseeb Autos ERP - 07-Progressive-Disclosure-Voice-Capture-PRD-v3.3.5-SOT-Stage5.md` | `PRD-UXV-001` | Complexity overkill; Quick Receive; voice-first Urdu; cognitive load | ADR-024 | FRZ-30 |
| `Haseeb Autos ERP - 08-Plugin-Security-Standards-PRD-v3.3.5-SOT-Stage5.md` | `PRD-PLS-001` | Open plugin ecosystem threat; read-only sandbox; UI slots; trust tiers | ADR-025 | FRZ-31 |

## Non-negotiable invariants carried from the SOT (do not relax for these modules)

One-Way Intelligence Law · offline sale commit path never depends on AI or network · `business_id` scoping from
migration #1 · no arbitrary code execution (D-39) · non-destructive plugin lifecycle (D-103/FRZ-21) · server-side
RBAC/masking (D-93) · bilingual (Urdu/English) user-facing text · Profile 1 shared-hosting viability (DB queues,
no daemons).
