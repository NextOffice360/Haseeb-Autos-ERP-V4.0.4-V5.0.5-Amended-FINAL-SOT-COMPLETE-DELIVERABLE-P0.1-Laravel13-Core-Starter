# Document Metadata
Document ID: DOC-GOV-003
Title: Requirements Governance & 5-Tier Classification Standard
Category: Governance & Standards
Owner: Product Governance Lead
Status: Active
Version: 3.1.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: DOC-REQ-001, DOC-REQ-002, DOC-REQ-003, DOC-REQ-004, AI_RULES.md, DECISION_HIERARCHY.md

---

# Requirements Governance & 5-Tier Classification Standard

## 1. Mandatory 5-Tier Requirement Classification Taxonomy

Whenever new requirements, user prompts, architectural refinements, or product ideas are discussed, they **must be automatically classified** into one of the following five canonical categories:

| Classification Category | Definition & Scope | Target Registry Files |
| :--- | :--- | :--- |
| **1. Original SOT Requirement** | Baseline functional, domain, schema, or security requirement defined in `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`, 4 Markdown SOT PRDs). | `REQUIREMENTS_MASTER.md`, `FEATURE_REGISTRY.md`, `REQUIREMENTS_TRACEABILITY.md` |
| **2. Enhancement** | Functional, ergonomic, layout, or performance enrichment of an existing SOT feature (e.g., full-width structured chat, Quick Basket dock at `bottom-[60px]`, `/m/shop` card parity). | `REQUIREMENTS_MASTER.md`, `ENHANCEMENT_REGISTRY.md`, `UI_UX_DECISION_LOG.md` |
| **3. Addition** | Net-new capability introduced to strengthen operational governance, multi-surface coverage, or workflow completeness (e.g., 8-file Root Governance Layer, `ADR-008` 5-mode Device Strategy, `/m/delivery` & `/m/warehouse` Mobile ERP hubs). | `REQUIREMENTS_MASTER.md`, `FEATURE_REGISTRY.md`, `ENHANCEMENT_REGISTRY.md` |
| **4. Future Candidate** | Approved post-prototype capability scheduled for Horizons 2–4 (e.g., live MariaDB cutover, ZATCA Phase 2 cryptographic signing, multi-draft B2B baskets). | `REQUIREMENTS_MASTER.md`, `FUTURE_FEATURE_BACKLOG.md`, `GAP_ANALYSIS.md` |
| **5. Experimental Idea** | Exploratory concept or long-term innovation candidate (e.g., AR shelf-tag margin overlay, voice-to-order chat transcription, autonomous AMR warehouse routing). | `REQUIREMENTS_MASTER.md`, `UI_UX_DECISION_LOG.md` (Stage 5), `VISION.md` |

---

## 2. Mandatory 10-Attribute Capture Standard (`Rule 10`)

Every requirement registered in `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md` and `REQUIREMENTS_TRACEABILITY.md` must record all 10 mandatory attributes without losing historical context:
1. **`ID`** (`REQ-{DOMAIN}-{NNN}`)
2. **`Source`** (SOT PRD reference or User Directive session)
3. **`Date`** (`YYYY-MM-DD`)
4. **`Category`** (`Original SOT Requirement` | `Enhancement` | `Addition` | `Future Candidate` | `Experimental Idea`)
5. **`Description`** (Clear, testable specification)
6. **`Priority`** (`P0-Critical` | `P1-High` | `P2-Medium` | `P3-Future`)
7. **`Status`** (`Implemented` | `Enhanced` | `Partial (Scaffolded)` | `Planned` | `Experimental`)
8. **`Related Modules`** (`Catalog`, `Inventory`, `Sales`, `POS`, `B2B Portal`, `Mobile ERP`, `Admin`, `Print`, `Governance`)
9. **`Related Routes`** (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`, `/m/shop`)
10. **`Verification Status`** (`Verified (Build + Lint + Playwright)` | `Verified (Schema/Code)` | `Pending Cutover`)

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-12` | Product Governance Lead | Initial requirements governance standard (`Rule 10`). |
| `3.0.0` | `2026-04-12` | Product Governance Lead | Added mandatory 5-tier Requirement Classification Taxonomy (`Original SOT Requirement`, `Enhancement`, `Addition`, `Future Candidate`, `Experimental Idea`). |
| `3.1.0` | `2026-11-21` | Principal Architect | Corrected authoritative SOT PRD location to `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`). |
