# Document Metadata
Document ID: DOC-ARCH-STAGE5-PLAN
Title: Stage 5 Expert Alignment — Traceability Matrix, Governance Upgrades & Execution Plan (W25–W32)
Category: Architecture / Governance (Priority Rank 2 — binds immediately below the SOT PRDs, alongside the Stage 4 Freeze)
Owner: Chief Enterprise Architect
Status: Approved (Stage 5 Alignment — 2026-12-11)
Version: 1.0.0
Created Date: 2026-12-11
Related Documents: STAGE4_MASTER_SOT_FREEZE.md (v1.1.0), ADR-022/023/024/025, ADR_INDEX.md (v9.0.0),
/PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/ (PRD-DEV-001, PRD-ISL-001, PRD-UXV-001, PRD-PLS-001),
ENHANCEMENT_REGISTRY.md (v5.3.0), GAP_ANALYSIS.md (v4.4.0), CHANGELOG.md (v6.7.0)
Source Documents: Third Expert Panel Audit — 6 findings (Hardware & Performance; UX & Cognitive Load; Data Integrity
& Sync Conflicts; Security & Plugin Architecture; Documentation & Project Governance; Dev Status) + Executive
Summary Checklist.

---

## 0. Purpose

The third expert panel audited the platform against Pakistani operating reality (low-end hardware, unstable
connectivity, low digital literacy) and issued six findings with fixes. This plan: (1) traces every expert
recommendation to a concrete, researched artefact; (2) records which findings were **already satisfied** by the
Stage 4 Freeze and which required new modules; (3) sequences the new work as **Stage 5 (W25–W32) without
displacing the P0–P2 backend cutover**, which remains the #1 priority; and (4) upgrades governance where the
panel found process gaps. No expert recommendation was adopted unverified — every platform-limit claim was
researched first (§13 log of the Stage 4 Freeze, extended v1.1.0), and every number an Owner must set is marked
as an open decision, not guessed.

---

## 1. Traceability Matrix — expert finding → artefact

| # | Expert finding | Fix demanded | Artefact(s) created/aligned | Phase | Status |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Local WebLLM overload crashes 4 GB devices | Device-capability detection + hybrid local/cloud AI switching | **ADR-022** · **PRD-DEV-001** (T0–T3 tiers, silent cloud fallback, quota metering) · **FRZ-25** | S5-A (with Phase C shells) | Specified |
| 1.2 | Battery management; suspend heavy tasks < 20% | Resource governor; core POS never suspended | **FRZ-26** (governor; honest Battery-API limits: Chromium-only → manual Power Saver + native plugins) | S5-A | Specified |
| 1.3 | iOS/PWA feature disparity | Native shells for hardware features | **Already frozen** (FRZ-08/09, ADR-019: Capacitor for /field, /driver, /pos; PWA elsewhere) | Phase C | Frozen (Stage 4) |
| 2.1 | Complexity overkill → "Quick Receive" | Progressive disclosure over the 8-stage GRN | **PRD-UXV-001 Part A** (backend rigor unchanged, UI collapsed, discrepancy-only breakouts) · ENH-013 | S5-C | Specified |
| 2.2 | Voice-first Urdu input | ASR → intent parse → confirmation | **ADR-024** · **PRD-UXV-001 Part B** (capability-aware ASR chain; rule-first parser; One-Way Law confirmation) · **FRZ-30** · ENH-014 | S5-C (Urdu PoC gate first) | Specified |
| 2.3 | Overlay law (LIFO) preserves context | Keep it | **Already verified** (`ENH-007` `dismiss.ts` capture-phase LIFO stack, D-97) — no change | — | Done |
| 2.4 | Cognitive load budgets per role | Document budgets | **PRD-UXV-001 Part C** (POS 0 / Warehouse ≤3 / Field ≤2 / Manager full; analytics-enforced) · ENH-017 | S5-C | Specified |
| 3.1 | Webhook recovery storm → race conditions | State reconciliation middleware + quarantine sandbox | **ADR-023** · **PRD-ISL-001** (transactional inbox `channel_intake_queue`, dedup, 200-ACK, row-locked apply) · **FRZ-27** | S5-B (gate before connectors) | Specified |
| 3.2 | Local-first priority vs marketplace orders | Sync priority rules; conflict → manual review | **FRZ-28** (P0 replay → P4 outbound; `OUT_OF_STOCK_CONFLICT` decision card; oversell impossible by construction) | S5-B | Specified |
| 3.3 | Never auto-fix anomalies (fraud visibility) | Flag `needs_review`, never silently correct | **FRZ-29** (extends FRZ-19 import policy to integrations) · ENH-018 | S5-B | Specified |
| 4.1 | Plugin code-injection risk | Sandbox + read-only for unverified + UI slots only | **ADR-025** · **PRD-PLS-001** (VERIFIED/UNVERIFIED tiers, dual-layer scope enforcement, no-execute lint, sandboxed iframe slots, revocation list) · **FRZ-31** · ENH-016 | S5-D (before marketplace) | Specified |
| 4.2 | Decouple FBR/fitment into packs | Modular Country/Industry Packs | **Already architected** (15-module monolith + Country/Industry Packs in the SOT; Plugin SDK isolates packs, FRZ-21/D-103). Delta: pack manifests must declare the same permission scopes as plugins (PRD-PLS-001 §2 applies) | Phase C/D | Aligned |
| 5.1 | Branch divergence (17 vs 8 screens), version mismatches | One unified master SOT; one version per stack item | **Already executed** (Stage 4 Freeze v1.0.0: count ladder, FRZ-06/07/08 version pins, ADR registry v8→v9; repo is the merged master) | Done | Frozen |
| 5.2 | Backend only 10% built | Prioritize backend completion | **Phase A–D already backend-first** (W1–24); Stage-5 wave explicitly cannot displace it | Running | Frozen |
| 5.3 | Canonical domain setup | haseebautos.com canonical; separate URLs per surface | **ADR-003 URL topology governs** (`/app`, `/admin`, `/pos`, `/m`, storefront/portal host mapping) + Platform `domains/DNS` tables; Owner action: confirm registrable domain + DNS entries (§5 below) | S5-A | Owner action |
| 5.4 | Change Request Log with dual sign-off | Process upgrade | **§4 of this plan** (new CR process, recorded in CHANGELOG) | S5-A | Adopted |
| 5.5 | API Contract First | JSON/OpenAPI schemas before components | **Already frozen** (FRZ-07 `@hey-api/openapi-ts` + OpenAPI 3.1.0 CI conformance, contract-first CI) | Phase A | Frozen |
| 6 | Accelerate backend (bottleneck) | — | Phases A–D unchanged; Stage-5 wave slots only after their host phases produce the modules | Running | Governed |

---

## 2. What the panel asked that we deliberately modified (with reasons)

| Panel suggestion | Modification | Reason |
| --- | --- | --- |
| "Cloud API fallback" for low-end devices — full stop | Fallback is **silently automatic** and **metered in the quota ledger**, and only for generative AI; rules/vector tier stays local | Unbounded cloud calls on cheap devices recreate the margin-leak the messaging ladder (FRZ-12) was built to stop |
| Voice → "AI parses intent and fills the form instantly" | **Rule-first deterministic parser** (offline, zero-cost) with LLM escalation only for ambiguity, plus a mandatory confirmation screen | Voice ordering money-objects without a human confirmation violates the One-Way Intelligence Law (FRZ-23); browser ASR is cloud-backed and fails offline — only Android native packs and whisper.cpp WASM are offline (verified) |
| "New plugins read-only until security audit" | Adopted and hardened: **two trust tiers + enumerated scopes + dual-layer enforcement + CI no-execute lint + signed revocation list** | A single binary read/write switch is too coarse for a marketplace; scopes are enforceable, auditable and consentable |
| "Freeze frontend until PRDs reconciled" | No further freeze needed | The Stage 4 Freeze already reconciled versions/counts/IDs and set backend-first phasing; a second freeze would stall the GRN/van UX work the panel itself praises |
| "Merge AI Studio and Arena docs into one master version" | Already the operative rule | This repository is the merged master; Drive-side/chat-draft artefacts are void until filed (ADR Numbering Authority v9.0.0 §2) |

---

## 3. Stage-5 Execution Wave (W25–W32) — sequencing

- **S5-A (W25–26) Capability & Config:** Device Capability Detection Module (probe, tiers, registry columns);
  governor skeleton; Power Panel controls; canonical-domain DNS config with the Owner; CR process live.
- **S5-B (W27–28) Integration Safety Layer:** `channel_intake_queue` migration + dedup + ACK endpoint; apply
  pipeline with row-locked stock checks; quarantine sandbox UI + decision cards; storm drill (500 events) added to
  the go-live gate list. **Gate: no marketplace connector ships before this passes.**
- **S5-C (W29–30) Progressive Disclosure & Voice:** Quick Receive on GRN + van issuance; cognitive-load analytics;
  Urdu ASR PoC (Owner-recorded corpus → accuracy sign-off) → voice capture on Field Sales/Field Order.
- **S5-D (W31–32) Plugin Security:** scope registry + dual enforcement, sandboxed slot renderer + RPC bridge,
  verification pipeline + revocation list, malicious-plugin CI suite; marketplace remains deferred until
  PRD-PLS-001 acceptance passes.
- Dependency rule: S5-B depends on the Phase-D queue/Horizon contract; S5-C depends on Phase-C GRN/van modules and
  ADR-022 tiers; nothing in S5 may start before its Phase A–D host module exists — the backend cutover keeps
  priority one.

---

## 4. Governance upgrades adopted from the panel

1. **Change Request Log with dual sign-off:** any change to a frozen baseline (FRZ-##), a closed `v3.2-SOT`
   decision, or an ADR requires a CR entry in `DOCS/06-WORKLOGS/CHANGELOG.md` signed off by both the **Product
   Governance Lead** and the **Engineering Lead** before a dev ticket is created. Stage-5 supplements follow the
   same rule to be promoted into the next SOT revision.
2. **Single-source rule (restated):** this repository is the master SOT; chat/Drive drafts are void until filed.
3. **Contract-first CI (restated):** OpenAPI 3.1.0 conformance blocks merges (FRZ-07); UI components never hand-
   write payload types.
4. **Count/label rule (restated):** no document states a table/role/agent/screen count without its scope label
   (Stage 4 Freeze §2).

---

## 5. Owner decisions & actions required

| # | Decision | Default if not set |
| --- | --- | --- |
| 1 | Confirm registrable domain(s) (e.g. haseebautos.com) and per-surface DNS mapping (web ERP, POS host, app WMS, storefront) for the Platform domains/DNS tables per ADR-003 topology | Blocked until Owner confirms — no placeholder domain will be provisioned |
| 2 | Governor thresholds (suspend < 20%, resume ≥ 30%) and tier cut-offs | Defaults in PRD-DEV-001 |
| 3 | Urdu ASR PoC corpus (≈30 recorded utterances) and accuracy sign-off | Feature gates closed until PoC passes |
| 4 | Channel conflict default policy per marketplace (cancel+refund vs backorder) and quarantine TTLs | Conservative defaults in PRD-ISL-001 §7 |
| 5 | Plugin review SLA; whether UNVERIFIED plugins may ever get write scopes | Recommend: no write scopes for 12 months |
| 6 | T3 model ceiling (3B q4f16) and Ollama bridge eligibility | Defaults in ADR-022 |

---

## 6. Alignment with the go-live gate

The Stage 4 go-live gate (§5 of the Freeze) gains two items from the panel findings: the **500-event webhook storm
drill** (S5-B) and the **emulated-2GB-device offline-sale crash drill** (S5-A). Both are added to the drill list;
until run, status remains **NOT READY FOR PRODUCTION** — consistent with the panel's own conclusion that the
backend (GAP-BE-01–04) is the existential path.
