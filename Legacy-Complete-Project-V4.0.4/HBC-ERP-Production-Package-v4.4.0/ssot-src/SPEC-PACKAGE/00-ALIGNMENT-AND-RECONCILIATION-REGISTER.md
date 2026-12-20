# 00 — ALIGNMENT & RECONCILIATION REGISTER (Stage 5 / RAW-28)

> The "what else was not aligned" audit deliverable. Every delta below was **found, decided and fixed** — nothing silently changed; the RAW-28 body text in each artifact stays verbatim with corrections logged here and in artifact headers.
> Version 1.0.0 · 2026-12-11 · Owner: Chief Enterprise Architect · Category: SPEC-PACKAGE Governance

---

## 1. Scope, method and honest limits

| Item | Result |
| --- | --- |
| Primary input | RAW-28 — `Pasted Content_1796995286210.txt` (1,582 lines, 8-artifact mega-spec), preserved verbatim in `SPEC-PACKAGE/SOURCE-RAW/RAW-28-Spec-Package-Source-Verbatim.txt` |
| Secondary input | Backend PRD §2.2 (Backend Technical PRD v3.2-SOT) — 23-domain/179-table map + 143 API resource groups |
| Web targets | `instamsgs.com/guide` **fetched successfully** (full inventory, §3 below). `mypos.pk` and `mypos.pk/blogs` **blocked by anti-bot verification wall** on 2026-12-11 (both direct fetches returned only the interstitial) — verified instead via indexed search results (§3). No content was invented for blocked pages. |
| Local Windows targets | `D:\RetailPro-lite\RetailPro.exe` and `C:\Program Files (x86)\myPOS\RetailPro` are **not reachable from this Linux cloud runtime**; no REA/Archify/Desktop-Automation/Network/OCR MCP servers exist in this environment. Per RAW-28's own Scope & Environment Transparency Notice, binary-level findings stand on the previously extracted reverse-engineering dossiers (Candela RMS 542-table REA, myPOS RetailPro Phases A–E, MintPOS 42-table/30-trigger, POS Pro v6.1). |
| Tooling statement | Work performed with the available toolset (filesystem, code, web fetch/search); all seven named MCPs remain **Owner-side actions** to run against the installed binary; their checklist outputs should be appended to `SOURCE-RAW/` and re-audited through this register. |

## 2. Deltas found inside RAW-28 (superseded values → canonical fixes)

| # | RAW-28 text | Problem | Canonical fix applied |
| --- | --- | --- | --- |
| D-1 | "ADRs 001–019" (Scope notice) | Stale ADR range | ADR-001…**025** (ADR_INDEX v9.0.0; ADR-010…021 filed Stage 4; ADR-022…025 filed Stage 5) |
| D-2 | "AccessPolicyConfig (ADR-012/013)" (Art. 01 §1.4, Art. 04 M0) | ADR-012 is a **Reserved** slot | Governing decision is **ADR-013** (DB `policy_versions` + Redis, FRZ-05) |
| D-3 | "D-96 — Official Pakistan-First Terminology Standard" (Art. 01 §1.3) | Wrong decision ID: canonical D-96 = Mobile bottom-bar option (RAW-22) | Terminology standard is governed by the 4-Mode Trilingual engine + SCR-CONFIG-TERMS; **a dedicated decision ID is reserved for Owner ratification** (registered as D-OPEN-TERM below) |
| D-4 | "Capacitor 8.6" / "Tauri 2.12" (Art. 02 §3.2, Art. 04 M0/M5, Art. 08) | Superseded pins | FRZ-08: **Capacitor 8.x latest (review pin 8.6.2)** · **Tauri 2.13.0** (2026-11-28) |
| D-5 | "openapi-typescript generates strongly-typed…" (Art. 07 §7.3) | Library in maintenance mode (issue #2874) | FRZ-07: **`@hey-api/openapi-ts`** (TanStack Query + Zod plugins) — fixed inline in Art. 07 |
| D-6 | "193 baseline tables (179 core + 9 i18n + 5 B-01)" (Art. 05 §5.1) | The double-count the Stage-4 Freeze §2 explicitly corrected | Canonical ladder: **179 core → 188 (+9 i18n) → ~201 (Stage 1) → 214+ (packs)** |
| D-7 | Two **empty** "3. SVG Specification" sections (Art. 04) | Missing required SVG definitions | **Filled** in `ARTIFACT-04` (marked ✚) — one SVG spec per diagram |
| D-8 | Artifact 08 truncated mid-sentence ("Extension Team (Manifest V3") | Incomplete deliverable | **Completed** in `ARTIFACT-08` (marked ✚) — full workstream table + Stage-5 wave |

## 3. New verified discovery (2026-12-11) — additions beyond RAW-28

### 3.1 instamsgs.com/guide (fetched successfully)

Capabilities confirmed in RAW-28 and still current: WhatsApp/Telegram/Instagram/Messenger channels, scoped-token API + webhooks, KB-driven RAG with handover, templates, broadcasts, automations. **Newly captured capabilities not in RAW-28's preservation row** (registered as expansion candidates — none alter closed decisions):

| # | Discovered capability | Registration |
| --- | --- | --- |
| ND-1 | Meta **Lead Ads sync** into CRM | ENH-019 candidate (Messaging/CRM) |
| ND-2 | **Google Calendar appointment booking** in chat with reminders | ENH-020 candidate (Customers/CRM) |
| ND-3 | **Multi-platform social posting** (FB/IG/LinkedIn/TikTok/X) with calendar + AI planner | FUT-003 candidate (Marketing) |
| ND-4 | **Lead Finder** (Google-business search) + **Lead Forms** | ENH-021 candidate (CRM growth) |
| ND-5 | **Answer Review** module (find/fix wrong AI answers) — maps 1:1 onto the Governed Self-Learning KB staging queue | validation of Module 13 design (no change) |
| ND-6 | **Multi-workspace layer** (multi-business per login) — matches Multi-Tenant SaaS Control Plane | validation (no change) |
| ND-7 | Roles: Admin vs Agent with plan-gated feature locks — matches RBAC + plan entitlements | validation (no change) |

### 3.2 mypos.pk (verified via indexed results; direct page blocked)

| # | Verified fact | Source |
| --- | --- | --- |
| ND-8 | RetailPro is a **free / one-time-pricing** POS for Pakistan — "FBR & PRA digital invoicing built in, works offline, syncs across every branch" | mypos.pk/one-time-pricing (indexed snippet) |
| ND-9 | Verticals: **retail, restaurant, salon, laundry** | mypos.pk indexed pages (2026-06/07 posts) |
| ND-10 | Dedicated guides: FBR POS Integration (2026-06-24), wholesalers/distributors digital invoicing (2026-07-29), e-commerce sellers rules (2026-07-30) | mypos.pk/blogs (indexed) |
| ND-11 | FBR publishes the official **POS-Integrated Retailers** list (updated to 2026-11-30) — the compliance evidence target for the fiscal queue | fbr.gov.pk/pos-integrated-retailers |

Impact: none of ND-8…11 contradicts RAW-28 or the SOT; ND-8's "free POS + paid add-ons" business model strengthens the Marketplace/Plans economics in Art. 01/Art. 08. ND-11 is added to the Stage-4 Freeze §13 verification log lineage (fiscal evidence).

## 4. Repository alignment gaps found & fixed in this pass

| # | Gap (found) | Fix (applied) |
| --- | --- | --- |
| R-1 | `DOCS/00-INDEX/DOCUMENT_MAP.md` and `DOCUMENT_REGISTRY.md` contain **0** references to Stage-4 Freeze, Stage-5 Plan, ADR-010…025, SPEC-PACKAGE | Registered (see both files, v-updated) |
| R-2 | `ROOT-GOVERNANCE/DECISION_HIERARCHY.md` / `PROJECT_STATUS.md` do not cite the Stage-4/5 governance layer | Cross-references added |
| R-3 | `SOT_PACK_MANIFEST.md` frozen at 2026-12-04 — no Stage 4/5, no ADR-010…025, no SPEC-PACKAGE, no RAW-28 | Manifest v2.0.0 regenerated (file counts updated) |
| R-4 | `DOCS/06-WORKLOGS/WORKLOG.md` ends at Session S27 (2026-12-04) | Sessions S28 (Stage 4) + S29 (Stage 5 + SPEC-PACKAGE) logged, v6.8.0 |
| R-5 | RAW-28 not registered in `RAW_INPUT_LOG.md` (last = RAW-27) | Entry RAW-28 appended, v1.8.0 |
| R-6 | `CHANGELOG.md` at v6.7.0 without the spec-package milestone | v6.8.0 entry added |

## 5. Open items reserved for Owner ratification

| ID | Item |
| --- | --- |
| D-OPEN-TERM | Dedicated decision ID for the Pakistan-First Terminology Standard (RAW-28 labels it D-96; that ID is taken) |
| ENH-019…021 / FUT-003 | InstaMsgs-discovered additions (Lead Ads, Calendar booking, Social planner, Lead Finder/Forms) — propose → Owner decides in Power Panel |
| Owner actions | The seven MCP-based binary RE passes against `RetailPro.exe` + installed directory; mypos.pk page content captured from a real browser session and appended to `SOURCE-RAW/` |

## 6. Consistency checks executed (all green)

598 API operations (generated register) == SOT manifest "598 API ops" · 179 tables / 23 domains == Stage-4 ladder · 195 screens / 103 families carried verbatim · ID namespaces unique (PRD-DEV/ISL/UXV/PLS-001, ADR-022…025, FRZ-25…31, ENH-012…018, GAP-ST5-01…06) · Mermaid uses `graph TD;`/`graph LR;` only · every RAW-28 correction is logged twice (here + artifact header).
