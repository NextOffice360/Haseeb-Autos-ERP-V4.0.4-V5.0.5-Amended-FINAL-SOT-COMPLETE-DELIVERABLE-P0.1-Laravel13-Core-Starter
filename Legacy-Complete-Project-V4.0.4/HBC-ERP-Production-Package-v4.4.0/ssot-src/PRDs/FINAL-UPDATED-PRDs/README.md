# The four Source-of-Truth PRDs — v3.2-SOT

| # | Document | Folder | Governs |
| --- | --- | --- | --- |
| 01 | Comprehensive PRD | `01-Master-PRD/` | product, scope, 184 requirements, 362 features, 195 screens, 92 decisions |
| 02 | Backend Technical PRD | `02-Backend-PRD/` | the backend stack, 15 modules, 179 tables, 598 API operations, 64 events |
| 03 | Frontend Technical PRD | `03-Frontend-PRD/` | the frontend stack, 10 apps, 195 screens, the design system, language, offline |
| 04 | Implementation, Integration and Acceptance | `04-Implementation-Specification/` | 13 phases (P0–P9 including P3b, P3c, and P8b), exit gates, testing, release |

## Three editions, one source

In the full distribution workflow, every document exists as **`.md`, `.docx` and `.pdf`**, with the **Markdown file as authoritative** and the other two generated from it via:

```bash
pnpm prd:build     # regenerate every .docx and .pdf from the .md
pnpm prd:verify    # fail if any edition has drifted (run before archiving or release)
```

> **Workspace note:** In this workspace, only the four authoritative `.md` source files (retaining their `...-v3.1-SOT-PRD.md` filenames for reference continuity) are present; no `.docx` / `.pdf` files and no `pnpm prd:build` or `pnpm prd:verify` scripts exist in this repository. Cross-document parity for `v3.2-SOT` is verified directly against the `.md` files.

## Which stack lives in which document

The three stack views are deliberate and do not overlap. A reader never has to guess which half a row belongs to:

| View | Where | Audience |
| --- | --- | --- |
| **Complete platform** — every layer, browser to backup | Document 01, "The complete platform stack" | the owner, an architect, anyone choosing a team |
| **Backend stack** — PHP, Laravel, MariaDB, the contract, queues, storage, deployment | Document 02, "The backend stack, in one table" + §0.7 | a backend or fullstack developer, a DBA, the host |
| **Frontend stack** — React, Vite, routing, tables, forms, tokens, Dexie, PWA, wrappers | Document 03, "The frontend stack, in one table" + §0.7 | a frontend developer, a UI/UX designer, a design agency |

Document 02 does not specify a UI framework; Document 03 does not specify a database. Document 04 makes **no stack
decisions** — it consumes them as delivery constraints.

## Change rule

A change is made in the `.md` first. In environments that distribute derived `.docx` and `.pdf` editions, `pnpm prd:build` regenerates them and `pnpm prd:verify` proves they agree; in this workspace (`.md`-only), cross-document counts, ID registers, and self-containment checks are verified directly on the Markdown files.

## Correction log

| Date | Change |
| --- | --- |
| 2026-11-12 | `vite-plugin-pwa` version corrected from **8** to **2.0** in Documents 01 and 03. No `8.x` has ever been published; the registry's latest is `2.0.0`. Recorded in Document 03 §0.7. |
| 2026-11-12 | `.docx` and `.pdf` regenerated for all four documents. The previous `.docx` of Document 03 opened with the 49-row **platform** stack table instead of the scoped 21-row **frontend** table, which is the confusion this set now prevents. |
| 2026-11-12 | Added an explicit reading note to Document 01's platform table splitting frontend, backend and shared rows. |
| 2026-11-14 | Aligned all four Source-of-Truth PRDs to **v3.2-SOT** from the v3.2 Qwen-Delta Pack3 while preserving 100% of existing v3.1 content and retaining original `...-v3.1-SOT-PRD.md` filenames. Reconciled exact v3.2 baseline across all documents: **184** requirements (including `PRD-DOM-002` and `PRD-COM-002` in both Doc 01 App A and Doc 04 App A), **362** features in **42** families, **195** screens in **103** families, **598** API operations across **476** paths in **143** areas, **64** catalogue events in **13** families, **179** tables / **1,971** columns, **92** architectural decisions (`D-01`–`D-92`), **10** surfaces (adding Browser Extension `SURF-EXT`), **15** backend modules, **13** delivery phases (`P0`–`P9` including `P3b`, `P3c`, and `P8b`), and **40** language requirements (`L-01`–`L-40`, Doc 01 `Part 18.16`). `.docx`/`.pdf` regeneration and `pnpm prd:build`/`prd:verify` were not run because those derived files and scripts do not exist in this workspace. |
| 2026-12-04 | Appended non-destructive **v3.3.5-SOT Owner Modernization & Business Process Architecture Addenda** across all four Source-of-Truth PRDs (`Doc 01 Appendix D`, `Doc 02 Appendix C`, `Doc 03 Appendix B`, `Doc 04 Appendix C`) reconciling verbatim Owner directives `RAW-21` through `RAW-25` (`DOCS/06-WORKLOGS/RAW_INPUT_LOG.md`). Preserves 100% of the `v3.2-SOT` baseline (`184` core requirements, `362` features, `195` screens, `179` tables, `598` API ops, `D-01`–`D-92`) while formally registering **12** additive modernization & business process requirements (`PRD-OPP-001`, `PRD-THM-003`, `PRD-MKT-004`, `PRD-MOB-005`, `PRD-AUD-006`, `PRD-OVL-007`, `PRD-AI-008`, `PRD-DEMO-009`, `PRD-ORD-010`, `PRD-GRN-011`, `PRD-VAN-012`, `PRD-ARC-013`), **11** architectural decisions (`D-93`–`D-103`), screen-free V1/V2 Design Token exports, industry-standard small-screen typography floors (`16px+` mobile body, `450+` mobile/dark weight), live verified test/QA gates (`135/135` unit tests), and explicit `WORKING` vs. `NEEDS ENHANCEMENT` / `PLANNED` separation. |
