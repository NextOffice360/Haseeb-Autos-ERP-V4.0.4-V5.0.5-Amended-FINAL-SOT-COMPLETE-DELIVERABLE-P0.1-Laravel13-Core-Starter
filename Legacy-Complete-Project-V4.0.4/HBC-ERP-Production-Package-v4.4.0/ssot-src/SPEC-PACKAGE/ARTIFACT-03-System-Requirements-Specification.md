# ARTIFACT 03 — System Requirements Specification (SRS)

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 03 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- 193-baseline language avoided: canonical table ladder is the Stage-4 Freeze §2 (179 core → 188 +i18n → ~201 Stage 1 → 214+ packs).
- Offline classes, conflict policies and the >2% kill-switch remain identical to FRZ-22/GAP-OFF-01 baselines.

---

ARTIFACT 03: SYSTEM REQUIREMENTS SPECIFICATION (SRS)
3.1 Canonical Functional Requirements Register (184 Core + 12 v3.3.5 + Stage 1 Additions)
Success Criteria (SUC-01..07): 5-line cash checkout ≤20s median / ≤35s p90; 4-hour offline outage 100% survivability with 0 duplicate invoices; daily shift cash reconciliation 0 unexplained diff; fiscal clearance ≥99.5%; stock accuracy ≥98%; Owner daily business answer ≤60s; UI confusion tickets ≤2/user/mo.

Auth & Zero-Trust (PRD-AUTH-001..010): Server-side __Host- HttpOnly/Secure/SameSite=Lax cookies + CSRF for web; RS256 JWT/OIDC & scoped hbc_live_* tokens for mobile/API/plugins; WebAuthn Passkeys + 2s PIN switch (5 fails → 60s lock); server-side object/field/action RBAC (D-93); step-up auth + reason + audit; 120s auto-lock; silent device telemetry & approval (Tauri HWID/MAC, Capacitor App Attest, WebAuthn); ≤60s session/device revocation.

Offline-First & Sync (PRD-OFF-001..013, PRD-SYN-001..007): 4 per-module offline classes (O1/FULL, O2/CAPTURE, O3/READ, O4/ONLINE); server-signed offline policy bundle; clock rollback >5min forces revalidation; Dexie 4 (web) + SQLite (Capacitor/Tauri) with navigator.storage.persist() & 80% storage guard; TMP-{BRANCH}-{DEVICE}-{SEQ} provisional receipts never written into fiscal fields; 5x idempotent replay = 1 effect; monotonic cursor delta (<20KB idle day); >2% 24h conflict kill-switch; 5 configurable conflict policies (LWW, Highest Role, Approval, Manual, Field Merge); optional Google Apps Script/Sheets continuity failover (D-33) with epoch fencing.

Four Isolated Order Categories (PRD-ORD-010, D-100):

#CD Customer Demand: Zero immediate stock move; optional Bayana advance.

#PO Purchase Order (via #PR): Increments incoming_qty and AP expectation.

#SO / #INV Sales Order / Invoice: Deducts physical stock (RETAIL_COUNTER or MAIN_WAREHOUSE or VAN_ROUTE_STOCK), posts revenue & AR/Khata.

#MP Marketplace Order: Strictly reserves existing physical stock (available -> reserved) with zero automatic PO creation on out-of-stock SKUs.

15-Document Immutable Lineage (PRD-ARC-013, D-103): #CD-1001 (Demand) → #PR-1001 (Requisition) → #PO-1001 (Purchase Order) → #GE-1001 (Gate Entry) → #GRN-1001 (Goods Receipt) → #PUT-1001 (Bin Putaway) → #SO-1001 (Sales Order) → #PKW-1001 (Pick Wave) → #PCK-1001 (Pack QC) → #INV-1001 (Invoice) → #DC-1001 (Delivery Challan) → #GP-1001 (Gate Pass) → #POD-1001 (Proof of Delivery) → #RMA-1001 (Return & Inspection) → #DS-1001 (Daily/Van Settlement).

3.2 Contextual Multi-Window UI Engine & Adaptive Frontend Standards
5 Zero-Context-Loss Laws: Users inspect related records, edit inline, discuss with staff (💬), invoke AI (✨), and run actions without abandoning their active screen.

10 Supported Window & Panel Types: Mini Modal, Standard Modal, Large Detail Modal, Pop-up Window, Left Slide-In Panel, Right Slide-In Drawer (200ms ease-out), Bottom Sheet, Top-Down Panel, Expandable Contextual Panel, Nested Detail View—all managed by one central capture-phase LIFO dismiss.ts stack (Esc + outside-click with unsaved-data warning + Dexie auto-draft).

4 Structural Themes × 8 Flagship Skins (17 Total in tokens.ts):

Themes (Structure Only): -HBC-Core-OS (desktop/Electron movable panels, side/bottom docks, Chrome-style multi-tabs, 3-state left rail, Ctrl+K, 9-dot switcher), -HBC-Classic-Desk (multi-tab/split-view), -HBC-Touch-Flow (POS/tablet), -HBC-Focus-Zen (minimal).

Flagship Skins (Visuals Only, Light/Dark): -HBC-Core-Slate (default), -HBC-Auto-Carbon, -HBC-Bazaar-Gold, -HBC-Aurora-AI, -HBC-Emerald-Ledger, -HBC-Industrial-Steel, -HBC-Midnight-Pro, -HBC-Minimal-Paper.

Typography & Motion Floors: Mandatory ≥16px mobile body / ≥14px desktop body / ≥450 weight mobile & dark; subtle Google/Gemini-style activity-aware edge animations governed by Owner/User sliders (0–100%, zero hardcoding).

Capability-Driven Adaptive PWA + Native Handoff: Progressive enhancement via viewport/touch/feature detection (not UA-only). Explicit iOS Safari vs. Android Chrome PWA boundaries: Capacitor 8.6 handles guaranteed background GPS, Bluetooth/USB ESC-POS printing, continuous high-FPS barcode scanning, and hardware device attestation; Tauri 2.12 handles desktop HWID/MAC telemetry, dual-printer ESC-POS/A4 routing, and local SQLite cache.

3.3 Non-Functional Requirements (NFRs) & Performance SLO Budgets
Metric / Category	Strict Production Target	Enforcement / Verification
Local POS Search (20k SKUs)	≤ 50 ms p95	Dexie 4 indexed prefix/trigram search
Server Search (50k SKUs)	≤ 150 ms p95 (≤ 300 ms complex filter)	MySQL FULLTEXT (Profile 1) / Meilisearch (Profile 2)
POS Checkout Commit	≤ 250 ms p95 online / ≤ 150 ms offline	Single-transaction ledger + async fiscal/webhook outbox
40-Line Pricing Evaluation	≤ 150 ms p95	In-memory Laravel PromotionsEvaluator / Dexie bundle
List Views (100k rows)	≤ 300 ms API / > 55 fps UI scroll	Cursor pagination + virtualized TanStack Table
Dashboard Rollups (500k invoices)	≤ 250 ms p95	Pre-aggregated kpi_rollups_daily materialized rollups
JS Bundle Budgets	≤ 200 KB POS gzip / ≤ 120 KB Shell	Vite 8 (Rolldown) route-level code splitting
Core Web Vitals	LCP ≤ 2.0s, INP ≤ 200ms, CLS ≤ 0.1	Lighthouse CI gate
Security Standard	OWASP ASVS 5.0.0 Level 2 (183 L2 + 70 L1)	Argon2id, AES-256 vault, WAF, HMAC webhooks, daily hash-chained audit_events
Rate Limits	60 req/min user, 300/min terminal, 5 logins/15m, 5 exports/hr	Query-cost point throttler + Redis/DB sliding window
Availability & DR	99.5% uptime; Cloud RPO ≤ 5m / RTO ≤ 30m; Branch RPO 0 / RTO ≤ 5m	Multi-target AES-256 backups (Local/NAS/Drive/Dropbox/OneDrive/S3)
Compliance Retention	7y Business, 6y Fiscal, 12m Security, 90d AI Logs	WORM-capable archival & automated retention jobs
