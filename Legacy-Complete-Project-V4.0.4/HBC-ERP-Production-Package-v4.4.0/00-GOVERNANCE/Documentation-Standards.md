# Document Metadata
Document ID: DOC-GOV-001
Title: Documentation Standards
Category: 00-GOVERNANCE / Standards
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-GOV-002, DOC-GOV-003, DOC-GOV-006

---
# Documentation Standards

## 1. Purpose and authority

This suite is the single authoritative source of truth for the Haseeb Autos ERP platform. It
consolidates the `v3.2-SOT` baseline (184 requirements, 362 features, 195 screens in 103 families, 179 tables / 1,971 columns, 598 API operations across 476 paths in 143 groups, 64 events in 13 families, 103 decisions, 10 surfaces, 15 backend modules) with the `v3.3.5-SOT` Owner Modernization Addenda and the Stage-5 expert alignment. A developer, architect, project manager, investor, founder, QA engineer, UX designer or DevOps engineer must be able to navigate this suite without meeting duplication, contradiction or dead links. Where this suite and any archived source disagree, this suite governs; the disagreement is recorded in `Change-Log.md` and `Traceability-Matrix.md`.

## 2. Document metadata

Every file opens with the same metadata block: `Document ID`, `Title`, `Category`, `Owner`,
`Status`, `Version`, `Created Date`, `Last Updated`, `Related Documents`. Document IDs use the
namespace `DOC-<FOLDER>-<nn>` (for example `DOC-GOV-001` for this file). A document without its
metadata block is not allowed to ship; the release checklist verifies it.

## 3. Identifier namespaces

| Namespace | Meaning | Authoritative catalog in this suite |
| --- | --- | --- |
| `PRD-<AREA>-nn` | product requirement | `02-PRODUCT/Master-PRD.md` Appendix A |
| `FR-<FAMILY>-nn` | feature (362 in 42 families) | `02-PRODUCT/Feature-Catalog.md` |
| `FTR-<AREA>-nn` | verified platform feature row | `02-PRODUCT/Feature-Catalog.md` |
| `SCR-<NAME>` | screen (195 screens) | `02-PRODUCT/Screen-Catalog.md` |
| `SUC-nn` | measurable success criterion | `02-PRODUCT/Master-PRD.md` |
| `NFR-<CLASS>-nn` | non-functional target | `02-PRODUCT/Master-PRD.md` |
| `D-nn` | architectural decision (D-01..D-103) | `00-GOVERNANCE/Architecture-Principles.md` Appendix |
| `ADR-nn` | heavyweight decision record | `04-ARCHITECTURE/Master-SAD.md` |
| `FRZ-nn` | Stage-4 freeze item | `00-GOVERNANCE/Change-Log.md` |
| `RAW-nn` | verbatim owner directive | `99-SOURCE-ARCHIVE` (RAW_INPUT_LOG) |
| `DOC-<TYPE>-nn` | transaction document (`#CD`, `#PO`, `#GRN`...) | `02-PRODUCT/Master-PRD.md` |
| `EVT` | catalogue event (`sales.invoice.posted`) | `06-API/Event-Catalog.md` |
| `SURF-<NAME>` | surface | `01-EXECUTIVE/Executive-Summary.md` |
| `AGT-nn` | AI agent | `12-AI/AI-Agent-Framework.md` |
| `UXD-nn` / `WFD-nn` | UX / workflow decision | `03-UX/UX-Standards.md` |

## 4. Mandated output catalogs and where they live

The governance directive mandates twelve implementation catalogs. They are embedded in the
mandated folder structure as follows (one home each, no duplicates):

| Mandated catalog | Authoritative file |
| --- | --- |
| Screen Catalog | `02-PRODUCT/Screen-Catalog.md` |
| Modal Catalog | `03-UX/Modal-Catalog.md` |
| Field Catalog | `03-UX/Design-System.md` (section 6) |
| Button Catalog | `03-UX/UX-Standards.md` (section 7) |
| Workflow Catalog | `11-AUTOMATION/Workflow-Engine.md` |
| Report Catalog | `02-PRODUCT/Feature-Catalog.md` (section 4) |
| Notification Catalog | `06-API/Event-Catalog.md` (section 4) |
| Validation Catalog | `03-UX/UX-Standards.md` (section 8) |
| Permission Catalog | `13-SECURITY/RBAC.md` (section 5) |
| API Mapping Catalog | `06-API/Endpoint-Catalog.md` + per-screen mapping in the Screen Catalog |
| Database Mapping Catalog | `05-DATABASE/Data-Dictionary.md` + per-screen mapping in the Screen Catalog |
| User Story Catalog | `02-PRODUCT/User-Stories.md` |

## 5. Diagram rule

Every architecture section references its diagrams by ID; every diagram file (`.mmd`, `.drawio`,
`.svg`, `.png`) references its source document in a header comment or metadata block; every
Mermaid file has a matching Draw.io file generated from the same structured model - the pair is
guaranteed 1:1 by the generator, and the release checklist re-verifies the counts. Every
business process carries a workflow diagram, a sequence diagram and a user journey diagram
(for example GRN: `D-WF-GRN` + `D-SEQ-GRN` + `D-UJ-PROCUREMENT`).

## 6. Writing rules

Paragraphs carry one idea in three to five sentences; every section has at least 150 words of
body content; lists are left-aligned, one item per line. Tables are used for registries and
matrices, never for narrative. Numbers come from the registries, never from memory, and every
count in this suite was recomputed by the generator that produced it.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.

## 8. Versioning

Suite version `4.0.0` marks the governance consolidation: one suite, one registry per concept,
the three expert adoptions incorporated. Semantic versioning applies: major for consolidation
or philosophy changes, minor for additive requirements, patch for corrections. The change log
is append-only.
