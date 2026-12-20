# Document Metadata
Document ID: DOC-REQ-003
Title: Platform Enhancement & Addition Registry
Category: Requirements & Traceability
Owner: Product Governance Lead / Principal UX Architect
Status: Active
Version: 5.3.0
Created Date: 2026-04-11
Last Updated: 2026-12-11
Related Documents: DOC-REQ-001, DOC-REQ-002, DOC-UX-001, DOC-ADR-008, DOC-ARCH-STAGE5-PLAN, DOC-ADR-022, DOC-ADR-023, DOC-ADR-024, DOC-ADR-025

---

# Platform Enhancement & Addition Registry

## 1. Master Register of Enhancements, Additions, Future Candidates & Experimental Ideas

| Enhancement ID | Title | 5-Tier Classification | Target Surface / Route | Status | Linked Requirement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ENH-001** | Full-Width Chat UI with Auto-Selected Tables, Cards, Timelines & Paragraphs | **Enhancement** | `/m/shop` (Support), `/app/dashboard` | Verified (100%) | `REQ-UI-001` |
| **ENH-002** | Distraction-Free Support Conversation Screen (Hidden Basket/Cart Block) | **Enhancement** | `/m/shop` (Support) | Verified (100%) | `REQ-UI-002` |
| **ENH-003** | Dynamic RBAC Field Masking (`costPrice`, `profitMargin`, `creditLimit`, `taxBreakdown`, `auditLogs`, `warehouseStockLevels`) | **Enhancement** | `/admin/policies`, `/app/*`, `/pos/*`, `/m/*` | Verified (100%) | `REQ-SEC-001` |
| **ENH-004** | Multi-Format Print Studio (`80mm Thermal`, `A4`, `Picklist`, `Delivery Note`, `Barcode Labels`) with Block Toggles | **Enhancement** | `/app/print-center`, `/pos/*`, `/m/*` | Verified (100%) | `REQ-PRT-001` |
| **ENH-005** | Non-Overlapping Quick Basket Manager Dock at `bottom-[60px]` Above Mobile Navigation Bar | **Enhancement** | `/m/shop` | Verified (100%) | `REQ-MOB-001` |
| **ENH-006** | Identical Product Card Design Across `/m/shop` Overview, Catalog, Offers, and Reorder Tabs | **Enhancement** | `/m/shop` | Verified (100%) | `REQ-MOB-002` |
| **ENH-007** | Centralized LIFO Overlay Dismissal Stack (`src/lib/dismiss.ts`), `ContextualActionMenu`, SVG `<BrandIcons />` & `<ContactQuickBar />` | **Enhancement** | All Surfaces | Verified (`WORKING / TESTED`) | `REQ-OVL-007` |
| **ENH-008** | 8 Independent POS Carts, `QTY*CODE` Multiplier Scan & `MultiCustomerInvoiceModal` | **Enhancement** | `/pos/*` | Verified (`WORKING / TESTED`) | `REQ-OVL-007` |
| **ENH-009** | Calibrated WebAudio SFX Studio (`0–100%` Master Gain) & Centralized Status Colors *(custom audio upload/playlist planned)* | **Enhancement** | `/app/settings`, All Surfaces | Verified Core (`NEEDS ENHANCEMENT` upload) | `REQ-AUD-006` |
| **ENH-010** | Context-Aware Staged AI Modal (`ContextualAiModal`: Generate → Preview → Edit → Compare → Approve → Apply) & OpenRouter-Inspired BI (`D-83` Table Toggle) | **Enhancement** | `/app/dashboard`, `/app/reports`, All Surfaces | Verified (`WORKING / TESTED`) | `REQ-AI-008` |
| **ENH-011** | Configurable Native Expandable Floating Bottom Tab Bar (`LazyMotion` + Tailwind) Preserving Classic Fixed Bar Toggle in Admin Panel & `/m/settings` (`RAW-23`) | **Enhancement** | `/m/*`, `/m/field-sales`, `/m/warehouse`, `/app/settings/devices` | Verified (`WORKING / TESTED`) | `REQ-MOB-005` |
| **ENH-012** | Device Capability Detection Module & Hybrid AI Governor (`T0`–`T3` tiers, silent cloud fallback, quota-ledger metering, battery/memory governor) | **Enhancement** | All AI containers, `/app/settings/devices` | Proposed (Stage 5 — `PRD-DEV-001`) | `PRD-DEV-001` |
| **ENH-013** | "Quick Receive" Progressive Disclosure over the 8-Stage GRN & Van Issuance (backend audit depth unchanged; discrepancy-only breakouts) | **Enhancement** | `/m/warehouse`, `/app/purchasing` | Proposed (Stage 5 — `PRD-UXV-001`) | `PRD-UXV-001` |
| **ENH-014** | Voice-First Urdu Order Capture (ASR chain per `ADR-024`, rule-first parser, mandatory confirmation gate) | **Enhancement** | `/m/field-sales`, `/m/field-order` | Proposed (Stage 5 — `PRD-UXV-001`; Urdu PoC gate) | `PRD-UXV-001` |
| **ENH-015** | Integration Safety Layer & Quarantine Inbox (transactional inbox, dedup, sync-priority rules, oversell-impossible-by-construction) | **Addition** | Backend integrations module, `/app/channels` review queue | Proposed (Stage 5 — `PRD-ISL-001`; release gate before connectors) | `PRD-ISL-001` |
| **ENH-016** | Plugin Security Standards (`VERIFIED`/`UNVERIFIED` trust tiers, enumerated scopes, sandboxed UI slots, signed releases + revocation list) | **Addition** | Plugin runtime, future marketplace | Proposed (Stage 5 — `PRD-PLS-001`) | `PRD-PLS-001` |
| **ENH-017** | Cognitive Load Budgets per Role (POS 0 / Warehouse ≤3 / Field ≤2 / Manager full) with usage-analytics enforcement | **Enhancement** | All surfaces | Proposed (Stage 5 — `PRD-UXV-001`) | `PRD-UXV-001` |
| **ENH-018** | Anomaly Flagging Policy — `needs_review` statuses; silent auto-fix banned in imports & integrations alike | **Addition** | Imports, integrations, Owner review queue | Proposed (Stage 5 — `PRD-ISL-001`) | `PRD-ISL-001` |
| **ADD-001** | Canonical Production URL Topology (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`) with Legacy Redirects (`ADR-003`) | **Addition** | `src/App.tsx` | Verified (100%) | `REQ-ARC-003` |
| **ADD-002** | Dedicated Internal Mobile ERP Suite (`/m/dashboard`, `/m/orders`, `/m/customers`, `/m/profile`, `/m/inventory`, `/m/sales`, `/m/delivery`, `/m/warehouse`, `/m/settings`) | **Addition** | `MobileWorkspaceSurface.tsx` (`/m/*`) | Verified (100%) | `REQ-MOB-003` |
| **ADD-003** | 5-Mode Adaptive & Admin-Configurable Device Experience Strategy (`Desktop`, `Mobile`, `Tablet`, `Kiosk`, `POS` — `ADR-008`) | **Addition** | `/admin/settings`, `/m/settings`, `src/App.tsx` | Verified (100%) | `REQ-ARC-008` |
| **ADD-004** | 10-Pillar `DOCS/` Governance Architecture + 8-File Repository Root Governance Layer + Static Prototype Preservation | **Addition** | `/`, `/DOCS/*`, `/prototypes/`, `/exports/` | Verified (100%) | `REQ-GOV-001`..`003` |
| **ADD-005** | `HBC Branded Enterprise` Experience Theme (6 Single-Plane Context-Aware Screens, `HbcContextDock`, Chrome Tabs) & Live Typography Studio (`RAW-21`, `RAW-22`) | **Addition** | `/themes/hbc-branded-enterprise/*`, `/app/settings/themes` | Verified (`WORKING / TESTED`) | `REQ-THM-003` |
| **ADD-006** | 10-Scope Owner Power Panel, Symmetric Server RBAC/ABAC Masking & Dynamic Custom Field Builder (`6` types; `file`/`image`/`calculated` planned) | **Addition** | `/app/settings/power-panel`, `server.ts` | Verified Core (`NEEDS ENHANCEMENT` 3 types) | `REQ-OPP-001` |
| **ADD-007** | Marketplace Reverse-Pricing Profitability Engine (10 Selling Channels) | **Addition** | `/app/channels`, `/app/pricing` | Verified (`WORKING / TESTED`) | `REQ-MKT-004` |
| **ADD-008** | Standalone `file://` Offline Static Demo HTML + Pure-Node Downloadable ZIP Deliverable (`/api/demo/download`, `RAW-24`) | **Addition** | `/prototypes/`, `scripts/build-static-demo.mjs`, `server.ts` | Verified (`WORKING / TESTED`) | `REQ-DEMO-009` |
| **FUT-001** | Production Cutover from `server.ts` Preview Simulator to **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19`** (3-engine CI portable) + Optional `D-33` Continuity Fallback | **Future Candidate** | `/app/Modules/*`, `/database/migrations/`, `/deploy/` | Scaffolded (`15` modules) | `REQ-FUT-001` |
| **FUT-002** | Direct WebUSB ESC/POS Thermal Streaming & Live ZATCA / FBR Cryptographic Clearance | **Future Candidate** | `/pos/*`, `/app/accounting` | Planned (Horizon 3) | `REQ-FUT-002` |
| **EXP-001** | Voice-to-Order Chat Transcription, AR Shelf-Tag Margin Overlay & Autonomous AMR Routing | **Experimental Idea** | `/m/*`, `/m/shop` | Logged | `REQ-EXP-001` |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-11` | Principal UX Architect | Initial enhancement log in `PRD_ENHANCEMENT_AND_FEATURE_TRACEABILITY.md`. |
| `4.0.0` | `2026-04-12` | Principal UX Architect | Standardized into `DOCS/04-REQUIREMENTS/ENHANCEMENT_REGISTRY.md`. |
| `5.0.0` | `2026-04-12` | Principal UX Architect | Added 5-Tier Classification (`Enhancement`, `Addition`, `Future Candidate`, `Experimental Idea`) and registered `ADD-002`, `ADD-003`, `ADD-004`, `FUT-001..002`, and `EXP-001`. |
| `5.1.0` | `2026-11-21` | Principal Architect | Reconciled `FUT-001` against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): updated `Laravel 12` & `backend/laravel/` to **PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19`** at `/app/Modules/*`. |
| `5.2.0` | `2026-12-04` | Principal Full-Stack Architect | Registered `ENH-007`–`ENH-011` and `ADD-005`–`ADD-008` covering all verified `v3.3.5-SOT` Owner directives (`RAW-21`–`RAW-24`). |
| `5.3.0` | `2026-12-11` | Principal Architect | Stage 5 Expert Alignment: registered `ENH-012`–`ENH-018` (Device Governor, Quick Receive, Voice-First Urdu, Integration Safety Layer, Plugin Security, Cognitive Load Budgets, Anomaly Flagging) linked to `PRD-DEV/UXV/ISL/PLS-001` supplements and `ADR-022`–`ADR-025`; statuses are `Proposed` until their ratification gates pass. |
