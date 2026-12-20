# ARTIFACT 08 — Implementation Roadmap

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 08 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- Artifact 08 was truncated mid-sentence in RAW-28 ("Extension Team (Manifest V3"); the workstream table is COMPLETED in this file (marked ✚ Expansion).
- Milestone 0/5 pins reconciled to FRZ-08 (Tauri 2.13.0, Capacitor 8.x review pin 8.6.2) and FRZ-07 (@hey-api/openapi-ts).
- Go-live gate extended with the Stage-5 drills: 500-event webhook storm + emulated-2GB offline-sale crash drill (STAGE5 plan §6).

---

ARTIFACT 08: IMPLEMENTATION ROADMAP
8.1 Phased Delivery Plan & Verified Execution Order
Phase / Milestone	Duration	Exact Deliverables & Modules Built	Mandatory Exit Quality Gate
Milestone 0: Core Engine & Multi-Tenant Foundation	Weeks 1–3	Layer 1 Laravel 13.x 15-Module Skeleton; Day-1 business_id Tenant Isolation + Hybrid DB Connection Resolver; Stateless RS256 JWT + __Host- Cookie Auth; Pure-JSON AccessPolicyConfig (ADR-012/013); Immutable Hash-Chained audit_events; Auto-Numbering Engine; OpenAPI 3.1.0 Scramble CI Pipeline; MariaDB 10.11 + PG 16 + MySQL 8.4 CI Portability Suite.	Cross-Tenant Isolation CI Test Gate (Tenant A vs. Tenant B returns 404/0 rows across 100% of endpoints); Pest Architecture Test blocking cross-module Model imports.
Milestone 1: Theme/Skin Engine & Core UI Primitives	Weeks 4–6	-HBC- Theme/Skin Token Engine (4 Structural Themes × 8 Flagship Skins Light/Dark + 4 Language Modes + <bdi dir="ltr"> + 16px+ mobile floors + Motion Sliders); Core Primitives (DataAwareTable, SearchableMultiSelect, DedicatedBulkScanner, QuickViewDrawer 200ms, ActionGuardModal LIFO dismiss.ts, ActionButton, CopyableValue, ContactActionPopover, HoverActionTrigger ⌄/⋮, DirtyStatusBar + Dexie 4 Auto-Draft, UniversalOutputBar).	A1–A15 Playwright shell & primitive conformance tests; ≤120KB shell JS budget; WCAG 2.2 AA contrast verification on all 8 skins.
Milestone 2: Zero-Trust Shell, Shop Gate & Module #1 SaaS	Weeks 7–9	-HBC-Core-OS Shell (movable panels, docks, Chrome-style multi-tabs, Ctrl+K, 9-dot switcher) + switchable -HBC-Classic-Desk; Zero-Trust Login, Silent Device Telemetry (SCR-SEC-DEVICES), Terminal Lock; Mandatory Shop Open/Close Gate (SCR-SHOP-GATE, SCR-SHOP-SUMMARY with PKR blind denomination count); 10-Scope Owner Power Panel; Module #1 SaaS-Control (Business -> Plan -> PlanSubscribe).	HTTP 423 Shop Gate verified across all write endpoints; Blind variance Manager step-up verified; Policy Draft→Diff→Publish→Rollback verified.
Milestone 3: Core Operational Workspaces & Real Data	Weeks 10–14	Real 423-SKU + 445-barcode clean seeding (sci-notation fixed); Unified Inventory Workspace (SCR-STOCK + Item 360° + Adjust/Transfer + Live Daraz/GST/Sec 6A Margin Calculator); Counter POS Terminal (SCR-POS 8-tab multi-cart, F2–F10, Split Payment, Offline O1 TMP- queue, Mechanic Referral QR, pos_deleted_line_logs, 80mm receipt); Connected Demand → Bulk PO → Auto-Load GRN (SCR-PUR-WORKSPACE + 8-stage physical GRN + Landed Cost).	5-line POS checkout ≤20s; 4-hour offline outage 100% replay with 0 duplicates; Concurrent Coupon SELECT FOR UPDATE lock test; 180-unit GRN canonical split test (170 good / 5 quarantine / 10 short).
Milestone 4: WMS, Field Vans, Finance, Tax & Design Studios	Weeks 15–19	Dedicated Mobile-First /wh/* App (4-stage flow + Empty-Start 2-Col Pick Gate); Field Sales & Supply Van Management (/field/*, /driver/*, 14-step Custody Issue, Pluggable Map Adapter, 10-step Non-Silent Van EOD Settlement #DS); Finance & Double-Entry GL (4-Level COA BS/P&L notes, Bank Recon, PDC Bounce→Khata Reopen, GMROI); Pakistan Country Pack (FBR/PRA/KPRA/SRB offline queue); 12-Output Visual Design Studios (SCR-STD-*); Backup Hub & OpenSpout Import/Export.	Canonical Van EOD test (320-120+10-5=205 vs 185 = explicit 20 SHORTAGE_DISCREPANCY); PDC bounce auto-reopens Khata; 50k-row CSV import runs in O(1) memory; FBR QR verified.
Milestone 5: Storefront, 10-Channel Sync, Messenger, 15-Agent AI & OCR	Weeks 20–24	Decoupled WEB-STORE (My Garage Fitment, Stateless Guest Cart Merge) + PORTAL-VENDOR + 10-Channel Marketplace Connectors (#MP no-auto-PO) + Competitor Price-Tracking MV3 Extension; 3-Mode Contextual Messenger (Amber Internal vs. Blue External lane isolation, WhatsApp/IG API, Visual Automation Canvas); 15-Agent AI Control Center (SCR-AI-CONTROL + 4-Step Zero-Cost Router + ERP MCP Server + Self-Learning KB) + 3-Tier Hybrid OCR; Schema Intelligence & 9-Step Controlled DB Migration Studio; Capacitor 8.6 & Tauri 2.12 native builds.	Zero internal-note leak across API serializers; 15 agents pass One-Way Intelligence Law audit; Tier C OCR extracts Urdu/handwritten supplier chits; 9-step MariaDB→PostgreSQL controlled migration verified with 0 row loss; all 82 Acceptance Sentences green.
8.2 Deployment Profiles & Team Workstream Ownership
Profile 1 (Shared Hosting / Low-Spec Local Shop): PHP 8.4 + MariaDB 10.11.19 + DB Queue (cron) + DB Cache + MySQL FULLTEXT + Conditional Polling/SSE + Tier A WASM OCR + Step 1–2 Zero-Cost AI (Local Vector + WebLLM).

Profile 2 (Enterprise SaaS Linux VPS): Docker Compose behind Caddy + Redis & Laravel Horizon + Meilisearch & Scout + Laravel Reverb WebSockets + Local Ollama + PaddleOCR PP-StructureV3/Qwen3-VL + Linux auditd & eBPF FIM + Automated Multi-Target AES-256 Backups.

Workstream Ownership: Backend Core Team (Laravel 13 + OpenAPI + Multi-DB) · Frontend & Design Systems Team (React 19 + -HBC-Core-OS + Dexie 4) · Mobile/Desktop Team (Capacitor 8.x review pin 8.6.2 + Tauri 2.13.0 + Local Device Agent) · Extension Team (Manifest V3 — MV3 service worker, Chrome storage sync, competitor price trackers, contextual record mention)

✚ **Expansion (Stage-5 completion — RAW-28 was truncated at this point):**

| Workstream | Ownership scope | Key exit gate |
| --- | --- | --- |
| QA & Conformance Team | Pest unit + architecture tests (Deptrac boundaries), Playwright A1–A15 shell/primitive conformance, WCAG 2.2 AA RTL parity, the eight go-live drills + the two Stage-5 drills (500-event webhook storm; emulated-2GB offline-sale crash) | 100% drill pass with evidence, screenshots never accepted as evidence |
| DevOps / Platform Team | Profile 1 + Profile 2 deployment, CI/CD (OpenAPI conformance, JS bundle budgets, Lighthouse), multi-target AES-256 backups, restore-inside-RTO rehearsal | RPO ≤ 5 m / RTO ≤ 30 m cloud; branch RPO 0 |
| Security Team | OWASP ASVS 5.0 L2 suite, cross-tenant attack tests, plugin sandbox malicious-plugin CI suite, hash-chain audit verification, secret-vault review | 6 cross-tenant tests + 4 malicious-plugin tests green |
| Data & Migration Team | Candela/MintPOS/CSV import adapters (sci-notation barcode lock), 9-Step Controlled DB Migration Studio runs, schema-intelligence diffs | 0-row-loss controlled migration MariaDB→PostgreSQL |
| AI/Agent Team | 15-Agent roster + One-Way Intelligence Law audit, 4-step router + Stage-5 device tiers, Urdu ASR PoC gate, hybrid OCR accuracy | Tier C Urdu/handwritten extraction signed off |
| Change Control | Any change to FRZ-##, closed SOT decisions, or ADRs requires CR Log dual sign-off (Product Governance Lead + Engineering Lead) before a dev ticket exists | CR log 100% coverage of baseline changes |

**Stage-5 wave (W25–W32)** rides on Milestones 3–5 and cannot displace the backend cutover: Device Capability & Governor (S5-A), Integration Safety Layer — release gate before the first marketplace connector (S5-B), Quick Receive + Voice-First Urdu behind the PoC gate (S5-C), Plugin Security Standards before any marketplace opening (S5-D). Full sequencing: `DOCS/02-ARCHITECTURE/STAGE5_EXPERT_ALIGNMENT_PLAN.md`.
