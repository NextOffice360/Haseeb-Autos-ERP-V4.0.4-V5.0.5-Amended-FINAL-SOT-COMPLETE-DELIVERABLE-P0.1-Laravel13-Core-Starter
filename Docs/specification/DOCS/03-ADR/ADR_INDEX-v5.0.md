# Haseeb Autos ERP — Unified Architecture Decision Record Index (`ADR-001` through `ADR-030`)

> **Version:** `5.0.0-FINAL-SOT` · **Date:** December 18, 2026 · **Zero Numbering Gaps** (Repairs legacy `ADR_INDEX.md` omissions of `ADR-013` and sequences all Stage-4, Stage-5 & Stage-6 decisions cleanly).

| ADR ID | Decision Title | Stage / Batch | Status |
| :--- | :--- | :--- | :--- |
| `ADR-001` | Production Backend Stack (PHP 8.4 + Laravel 13.x Modular Monolith + MariaDB 11.8/10.11 + OpenAPI 3.1.0) | Base SOT | Ratified |
| `ADR-002` | Mandatory Day-1 Multi-Tenancy (`business_id` + Composite Tenant Unique Keys `AM-38`) | Base SOT | Ratified |
| `ADR-003` | Offline-First Core Architecture (Dexie 4 + Dependency-Aware Outbox + Writer-Epoch Authority) | Base SOT | Ratified |
| `ADR-004` | Unified Single Inventory Engine & Unified Double-Entry Accounting Engine (4-Level COA) | Base SOT | Ratified |
| `ADR-005` | 4-Mode Trilingual RTL Language Architecture (`EN`, `UR Nastaliq`, `EN+UR`, `Roman UR`, 9 DB Tables) | Base SOT | Ratified |
| `ADR-006` | Single React 19 + TypeScript 5.9 Frontend Codebase with Surface Namespaces & Multiple Vite 8 Build Targets | Base SOT | Ratified |
| `ADR-007` | Database-Driven Configuration-Over-Hardcoding Principle & Non-Destructive Plugin Lifecycle (`D-103`) | Base SOT | Ratified |
| `ADR-008` | Platform Composition Boundaries & 8 Artifact Compatibility Contracts (`GOV-009`) | Base SOT | Ratified |
| `ADR-009` | Strict 7-Layer Composition Model (`Apps`, `Services`, `Modules`, `Plugins`, `Themes`, `Skins`, `Templates`) — Skins = CSS Tokens Only; Themes = Structural Layout | Base SOT | Ratified |
| `ADR-010` | Orthogonal Workspace Affordance Profiles (`Guided` / `Hybrid` / `Power`) Above Themes & Skins | Arena v3.2.1 | Ratified |
| `ADR-011` | `Enterprise Classic` Core Default Theme + GUI-Editable Role Landings + Additive Flagship Themes | Arena v3.2.1 | Ratified |
| `ADR-012` | Central Pure-JSON Access Policy & Field-Masking Engine (`D-93` Server-Side Stripping) | Arena v3.2.1 | Ratified |
| `ADR-013` | Durable Versioned Policy Store (`policy_versions` + Draft -> Preview -> Publish -> Rollback) | Arena v3.2.1 | Ratified |
| `ADR-014` | Embedded Context-Aware AI & Governed Human-Reviewed Knowledge Learning Loop | Stage 4 | Ratified |
| `ADR-015` | 3-Tier Self-Owned Invoice & Bill OCR (`Tesseract.js` -> `PaddleOCR` -> Local Multimodal Vision) | Stage 4 | Ratified |
| `ADR-016` | 3-Mode Contextual Messenger (Laravel Reverb Zero-Cost Core + Metered WhatsApp Cloud API + Amber Internal Notes) | Stage 4 | Ratified |
| `ADR-017` | Mandatory Shop Open/Close Shift Gate (`HTTP 423`), PKR Denomination Closing & Deleted-Line Audit | Stage 4 | Ratified |
| `ADR-018` | Pluggable Map Provider Adapter (MapLibre GL JS / OpenStreetMap Default + Opt-In Google Maps) | Stage 4 | Ratified |
| `ADR-019` | Continuous Device Telemetry Anti-Hijack Verification & Offline Operator Verifier PINs (`AM-39`) | Stage 4 | Ratified |
| `ADR-020` | 6-Layer Clean Modular Monolith (Laravel Delivery Host + Polyglot NestJS & ASP.NET Core Contract Parity) | Stage 4 | Ratified |
| `ADR-021` | Contextual Multi-Window Engine (10 Panel Types, 4-Level Disclosure, LIFO `useDismissLayer`, Sticky Panels) | Stage 4 | Ratified |
| `ADR-022` | Device Capability Detection & Hybrid AI Resource Governor (`PRD-DEV-001`) | Stage 5 | Ratified |
| `ADR-023` | Integration Safety Layer (`channel_intake_queue`), Sync Priority (`P0..P4`) & Anomaly Flagging (`PRD-ISL-001`) | Stage 5 | Ratified |
| `ADR-024` | Progressive Disclosure (`Quick Receive`), Voice Capture & Cognitive Load Budgets (`PRD-UXV-001`) | Stage 5 | Ratified |
| `ADR-025` | Plugin Security Standards: Trust Tiers (`OFFICIAL`/`VERIFIED`/`UNVERIFIED`), Read-Only Sandbox & UI Slots (`PRD-PLS-001`) | Stage 5 | Ratified |
| **`ADR-026`** | **Dual-Role Stateless MCP (`2026-07-28`, `laravel/mcp`), SHA-256 Hash Pinning, Offline `stdio` & MariaDB 11.8 Native Vector Hybrid RAG v2.0** | **Stage 6 (v5.0)** | **Ratified** |
| **`ADR-027`** | **Commercial 3-in-1 Visual + Conversational AI Agent Studio (`APP-AGENT-STUDIO`), `<HbcWebchat>` & Agentic In-Chat Commerce** | **Stage 6 (v5.0)** | **Ratified** |
| **`ADR-028`** | **Real-Time Voice Pipeline (LiveKit WebRTC UDP `<=500ms`, `Silero VAD v6.2.3`, BVC, Hardware AEC, Barge-In), `LICENSE_AUDIT_GATE` Urdu/Punjabi Models, Shop LAN Offload & Auto-OCR Auto-Fill Form Popup** | **Stage 6 (v5.0)** | **Ratified** |
| **`ADR-029`** | **3-Portal Security Governance, Owner-Only Stealth "Super Ghost" Control Plane (`404` Masking + mTLS + FIDO2) & `SCR-API-MCP-KEYS` Admin Token Center** | **Stage 6 (v5.0)** | **Ratified** |
| **`ADR-030`** | **Clean Feature-Rich UX Engine (`packages/ux-engine/`: Right-Click, Settings Gear Auto-Save, Real Dexie Auto-Draft, Background Tray, Inline Edit), 5 UX Audit Closures & 9-Step Controlled DB Migration** | **Stage 6 (v5.0)** | **Ratified** |
