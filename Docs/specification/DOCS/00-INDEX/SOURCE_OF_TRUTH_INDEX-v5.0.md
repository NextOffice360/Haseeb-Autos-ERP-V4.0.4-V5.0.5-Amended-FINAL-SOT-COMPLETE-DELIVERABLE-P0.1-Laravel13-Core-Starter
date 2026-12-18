# Haseeb Autos ERP — Master Source of Truth Index (`v5.0-FINAL-SOT`)

> **Document ID:** `IDX-003-v5.0` · **Version:** `5.0.0-FINAL-SOT` · **Date:** December 18, 2026  
> **Status:** Authoritative & Owner-Ratified (Zero-Loss Additive Architecture)

---

## 1. Authority & Precedence Ladder (Highest to Lowest)

When any two documents touch the same topic, authority resolves strictly in this order:
1. **Ratified Owner Lock Sheet & Batch 5 Amendments (`DOC-GOV-016`: `AM-46..AM-60` + `05-Final-Master-Lock-Sheet-v5.0-RATIFIED.md`)** — Latest ratified decisions (`D-118..D-132`, `FIX-1..FIX-7`).
2. **Master Project Hierarchy & Naming Constitution (`DOC-GOV-015`)** — Authoritative 7-Layer Model (`ADR-009`), Canonical 15 Modules (`AM-04`/`AM-20`), 4 Unified Folder Trees, and 45 Naming Rules.
3. **Closed Batch 1–4 Architecture Amendments (`Architecture-Amendments.md`: `AM-01..AM-45`) & Ratified Stage-5 Supplements (`05–08`)**.
4. **Full-Length Stage-6 Powerhouse PRDs (`Supplements 09–14` in `specification/PRDs/FINAL-UPDATED-PRDs/06-Stage6-v5.0-Powerhouse-Suite/`)**.
5. **The Four Closed Base Master SOT PRDs (`v3.2.1-SOT` — 1.12 MB Verbatim in `01-Master-PRD/` through `04-Implementation-Specification/`)**.
6. **Architecture Decision Records (`ADR-001` through `ADR-030` in `specification/DOCS/03-ADR/`)**.
7. **Contracts, Executable SQL DDL, Mermaid Diagrams & Polyglot Boilerplates (`contract/`, `database/`, `diagrams/`, `boilerplates/`)**.

---

## 2. Exact 10-Pillar `specification/DOCS/` Map (Zero Missing Folders)

| Pillar Folder | Purpose | Key Files in Package (or Drop-In Baseline) |
| :--- | :--- | :--- |
| **`00-INDEX/`** | Master navigation & document registry | `SOURCE_OF_TRUTH_INDEX-v5.0.md`, `DOCUMENT_REGISTRY-v5.0.md` |
| **`01-GOVERNANCE/`** | Constitutional rules, naming, hierarchy & formal amendments | `DOC-GOV-015` (Hierarchy & 45 Naming Rules), `DOC-GOV-016` (`AM-46..AM-60`), `03-Domain-Lock-And-Plain-English-Role-Glossary-v5.0.md`, + drop-in `Architecture-Amendments.md` (`AM-01..AM-45`) |
| **`02-ARCHITECTURE/`** | Verified tech stack URLs, system/polyglot architecture | `04-Verified-Official-Technology-References-And-URLs-v5.0.md` (+ `diagrams/mermaid/*.mmd`) |
| **`03-ADR/`** | Complete Architecture Decision Record index (`ADR-001..ADR-030`) | `ADR_INDEX-v5.0.md`, `ADR-026-TO-ADR-030-v5.0-POWERHOUSE-ADRS.md` |
| **`04-REQUIREMENTS/`** | Preserved Owner Vision & 356-Item Master Feature Catalog | `01-Preserved-Raw-Owner-Vision-And-Constitutional-Rules-v5.0.md`, `02-Complete-Master-Feature-Catalog-1Line-2Line-v5.0.md` |
| **`05-IMPLEMENTATION/`** | Core Engine First strategy & Phase `P0–P9` execution order | `01-Development-Strategy-And-Phase-P0-To-P9-Build-Order-v5.0.md` |
| **`06-WORKLOGS/`** | Owner ratification register & decision freezes | `05-Final-Master-Lock-Sheet-v5.0-RATIFIED.md` |
| **`07-UX-UI/`** | 225+ Screen Inventory & Clean UX Micro-Interactions Spec | `01-Complete-225-Screen-By-Screen-Inventory-Fields-And-Actions-v5.0.md`, `02-UX-Micro-Interactions-RightClick-AutoSave-And-Grid-Spec-v5.0.md` |
| **`08-PRODUCT/`** | Platform capabilities matrix, release roadmap & parked plugin backlog | `PLATFORM_CAPABILITIES_AND_ROADMAP-v5.0.md`, `FUTURE_FEATURE_BACKLOG-v5.0.md` |
| **`09-AUDITS/`** | Audit index, 7 regression fixes & UX audit closure verification | `AUDIT_INDEX_AND_v5.0_REGRESSION_CLOSURE_REGISTER.md` + drop-in `Audit-Verification-Register.md` (`v4.4.0`) |
| **`_ARCHIVE/`** | Read-only historical preservation policy | `README-ARCHIVE-POLICY.md` |
