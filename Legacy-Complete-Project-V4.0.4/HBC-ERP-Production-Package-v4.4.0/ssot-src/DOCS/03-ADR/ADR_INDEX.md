# Document Metadata
Document ID: DOC-ADR-000
Title: Architecture Decision Records (ADR) Master Index (ADR-001 through ADR-025)
Category: Architecture Decision Records (ADR)
Owner: Chief Enterprise Architect
Status: Active
Version: 9.0.0
Created Date: 2026-04-12
Last Updated: 2026-12-11
Related Documents: DOC-ADR-001..DOC-ADR-009 (Approved), DOC-ADR-013, DOC-ADR-015, DOC-ADR-018, DOC-ADR-019, DOC-ADR-021 (Proposed, Stage 4 Freeze), DOC-ADR-022..DOC-ADR-025 (Proposed, Stage 5 Expert Alignment)
Source Documents: /DOCS/03-ADR/ADR-001.md .. ADR-025.md, /PRDs/FINAL-UPDATED-PRDs/ (v3.2-SOT), /DOCS/02-ARCHITECTURE/STAGE4_MASTER_SOT_FREEZE.md, /DOCS/02-ARCHITECTURE/STAGE5_EXPERT_ALIGNMENT_PLAN.md

---

# Architecture Decision Records (ADR) Master Index

This index registers all binding Architecture Decision Records (`ADR-001` through `ADR-025`) governing **Haseeb Autos ERP**. Under [`/DECISION_HIERARCHY.md`](../../DECISION_HIERARCHY.md), ADRs hold **Priority Rank 2** immediately below the authoritative **`v3.2-SOT` PRDs** in `/PRDs/FINAL-UPDATED-PRDs/`.

---

## 1. Authoritative ADR Registry

| ADR ID | Canonical File | Title | Status | Last Updated |
| :--- | :--- | :--- | :--- | :--- |
| **ADR-001** | [`ADR-001.md`](./ADR-001.md) | Primary Backend (`Laravel 13.x` + `PHP 8.4`), Database (`MariaDB 10.11.19` + 3-Engine Portability) & Continuity Fallback (`D-33`) vs. AI Studio Preview Runtime (`server.ts`) | Approved & Locked | `2026-11-21` |
| **ADR-002** | [`ADR-002.md`](./ADR-002.md) | Authoritative Tenancy Discriminator Column (`business_id`) & Multi-Mode Tenancy (`D-35`) | Approved & Enforced | `2026-11-15` |
| **ADR-003** | [`ADR-003.md`](./ADR-003.md) | Canonical Production URL Format, Typed Deep Links, Contextual Query State & Legacy Redirects | Accepted (v5.0) | `2026-11-21` |
| **ADR-004** | [`ADR-004.md`](./ADR-004.md) | Separation of `.env` Secrets (`D-49`) from First-Time GUI Business Onboarding Wizard (`/app/onboarding`) | Approved & Active | `2026-11-15` |
| **ADR-005** | [`ADR-005.md`](./ADR-005.md) | Dedicated Native-Style Mobile Application Ecosystem (`/m/*`) & Multi-Signal Smart Experience Switching | Approved & Active | `2026-11-15` |
| **ADR-006** | [`ADR-006.md`](./ADR-006.md) | Zero-Frontend-Rewrite Decoupled State Store (`ErpContext` + Dexie `4`/SQLite) & Offline Static Build Preservation | Approved & Locked | `2026-11-21` |
| **ADR-007** | [`ADR-007.md`](./ADR-007.md) | Enterprise Documentation Governance & 10-Pillar Repository Hierarchy (`DOCS/00-INDEX`..`09-AUDITS`) | Approved & Enforced | `2026-11-15` |
| **ADR-008** | [`ADR-008.md`](./ADR-008.md) | Platform Composition Strategy (`Apps`, `Modules`, `Plugins`, `Themes`, `Skins`, `Templates`, `Surfaces`, `Services`) & 5-Mode Device Experience | Accepted & Enforced | `2026-04-12` |
| **ADR-009** | [`ADR-009.md`](./ADR-009.md) | Platform Composition & Enterprise Theming Architecture (`Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates`) | Accepted & Enforced | `2026-04-12` |
| **ADR-010** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-011** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-012** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-013** | [`ADR-013.md`](./ADR-013.md) | AccessPolicyConfig Persistence — DB `policy_versions` + Redis cache; disk JSON demoted to bootstrap fallback (resolves GAP-DB-02) | Proposed (Stage 4 Freeze) | `2026-12-11` |
| **ADR-014** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-015** | [`ADR-015.md`](./ADR-015.md) | Three-Tier Hybrid OCR Pipeline (`Tesseract.js` → `PaddleOCR PP-StructureV3/PP-OCRv6` → `Qwen3-VL`/`PaddleOCR-VL` for Urdu/handwritten) with mandatory human review | Proposed (Stage 4 Freeze) | `2026-12-11` |
| **ADR-016** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-017** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-018** | [`ADR-018.md`](./ADR-018.md) | Three-Way DB Engine & 9-Step Controlled Migration Studio; MongoDB Replica-Set-Only gate for non-GL workloads | Proposed (Stage 4 Freeze) — double-assignment collision resolved (GAP-ADR-01) | `2026-12-11` |
| **ADR-019** | [`ADR-019.md`](./ADR-019.md) | Device Identity & Hardware Attestation (`Tauri` device-info/HWID, `Capacitor` App Attest / Play Integrity; revoked device sync → 403) | Proposed (Stage 4 Freeze) | `2026-12-11` |
| **ADR-020** | — | *Reserved — slot pending filing from Stage 1–3 review drafts; number not reusable* | Reserved | `2026-12-11` |
| **ADR-021** | [`ADR-021.md`](./ADR-021.md) | Universal Document Output & Google Sheets Sync (`D-33`) — reassigned here from the ADR-018 double-assignment | Proposed (Stage 4 Freeze) | `2026-12-11` |
| **ADR-022** | [`ADR-022.md`](./ADR-022.md) | Hybrid AI Execution & Device Capability Tiering (`T0`–`T3` device tiers, silent cloud fallback, battery/memory Resource Governor) | Proposed (Stage 5 Alignment) | `2026-12-11` |
| **ADR-023** | [`ADR-023.md`](./ADR-023.md) | Integration Safety Layer & Quarantine Inbox (transactional inbox, sync-priority rules, oversell-impossible-by-construction, no-auto-fix policy) | Proposed (Stage 5 Alignment) | `2026-12-11` |
| **ADR-024** | [`ADR-024.md`](./ADR-024.md) | Voice-First Urdu Order Capture (ASR chain: Android native offline pack → Web Speech cloud → `whisper.cpp` WASM → VPS; rule-first parser; mandatory confirmation) | Proposed (Stage 5 Alignment) | `2026-12-11` |
| **ADR-025** | [`ADR-025.md`](./ADR-025.md) | Plugin Security Standards & Permission Tiers (`VERIFIED`/`UNVERIFIED` trust tiers, read-only default, sandboxed UI slots, signed releases + revocation list) | Proposed (Stage 5 Alignment) | `2026-12-11` |

---

## 2. ADR Numbering Authority (GAP-ADR-01/02 resolution)

- New ADR numbers are issued **only from this index**; the next free slot is **ADR-026**.
- An ADR referenced in chat drafts or Drive-side documents is **void** until it exists as `DOCS/03-ADR/ADR-NNN.md` and a registry row above — no topic may cite an unfiled ADR number in a PRD.
- `ADR-010, 011, 012, 014, 016, 017, 020` are reserved placeholders for topics referenced by the Stage 1–3 review whose draft bodies have not yet been filed; file them (or formally delete the slot) before Milestone 3.
- `ADR-018` was previously double-assigned (Backend Portability/Multi-DB **and** Universal Document Output/Sheets Sync). Resolution: **ADR-018 = Three-Way DB Engine & Migration Studio**; Universal Document Output & Google Sheets Sync = **ADR-021**.

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-12` | Chief Enterprise Architect | Initial ADR index covering `ADR-001` through `ADR-007`. |
| `5.0.0` | `2026-04-12` | Chief Enterprise Architect | Added `ADR-008`. |
| `6.0.0` | `2026-04-12` | Chief Enterprise Architect | Updated `ADR-003` and `ADR-008` for `/apps/*` Platform Composition and added `ADR-009`. |
| `7.0.0` | `2026-11-21` | Principal Architect | Synchronized all 9 ADR titles with actual `ADR-001.md`..`ADR-009.md` files and reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`, Laravel `13.x` + PHP `8.4` + MariaDB `10.11.19`). |
| `8.0.0` | `2026-12-11` | Principal Architect | Stage 4 SOT Freeze: registered `ADR-010`..`ADR-021` (5 Proposed with files, 7 Reserved), resolved the `ADR-018` double-assignment (`ADR-018` = DB Engine/Migration Studio; Universal Document Output/Sheets → `ADR-021`), and added the ADR Numbering Authority rule (GAP-ADR-01/02). |
| `9.0.0` | `2026-12-11` | Principal Architect | Stage 5 Expert Alignment: filed `ADR-022`..`ADR-025` (Hybrid AI & Device Tiering, Integration Safety Layer & Quarantine Inbox, Voice-First Urdu Capture, Plugin Security Standards) with canonical files and PRD supplements in `/PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/`. |
