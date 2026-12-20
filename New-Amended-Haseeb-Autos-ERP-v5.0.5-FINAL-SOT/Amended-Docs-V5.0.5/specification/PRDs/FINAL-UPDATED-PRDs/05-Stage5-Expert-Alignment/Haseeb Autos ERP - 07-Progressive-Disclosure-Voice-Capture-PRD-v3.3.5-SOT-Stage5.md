# Haseeb Autos ERP — Progressive Disclosure & Voice-First Capture PRD

> Version 3.3.5-SOT-Stage5 · Supplement 07 · **Ratified Dec 18, 2026 (`AM-58`, extended by `AM-49` in Supplement 12)**

---

## Document control

| Field | Value |
| --- | --- |
| Document | Progressive Disclosure (Quick Receive), Voice-First Urdu Capture, Cognitive Load Budgets |
| Requirement IDs | `PRD-UXV-001` … `PRD-UXV-012` |
| Status | Ratified (Stage 5 Expert Alignment) — does not amend the 8-stage GRN or the 14-step van issuance; it hides them behind a fast default path |
| Date | 2026-12-11 (Ratified 2026-12-18) |
| Traceability | Expert Panel Area 2 (UX & Cognitive Load) → `ADR-024` → `FRZ-30`; overlay law already verified (`ENH-007`, `dismiss.ts` LIFO) |
| Audience | UX architects, mobile engineers, warehouse/field product owners |

## 1. Problem statement

162 screens and multi-stage validations are correct for **auditors and managers** but produce paper-register regression for warehouse workers and field salesmen if every step is a click. The panel's directive: keep the backend rigor, collapse the frontend to a happy path, and let workers speak instead of type.

## 2. Part A — "Quick Receive" (progressive disclosure over the 8-stage GRN)

| ID | Requirement | Priority |
| --- | --- | --- |
| PRD-UXV-001 | Warehouse GRN screen offers **Quick Receive**: scan item → (qty defaults 1, editable) → confirm once → the backend executes all 8 validation stages server-side using Owner default policy (bin assignment, quarantine rules, landed-cost spreading) | P0 |
| PRD-UXV-002 | Success path shows a single bilingual toast ("175 received · 5 to quarantine · 10 short") — no intermediate screens | P0 |
| PRD-UXV-003 | Any discrepancy (qty mismatch, quarantine item, short count, unknown SKU) breaks out to the full staged screen for that item only | P0 |
| PRD-UXV-004 | Every Quick Receive is logged through the same 8-stage audit trail — the audit depth is identical, only the UI is collapsed; no new backend bypass | P0 |
| PRD-UXV-005 | "Expert Mode" toggle (role × affordance profile) restores the full staged pipeline; default for Warehouse role is Quick | P1 |
| PRD-UXV-006 | The same pattern applies to van issuance (#SIV): worker scans → default custody transfer; discrepancies surface the 5-state controls | P1 |

## 3. Part B — Voice-first Urdu order capture

| ID | Requirement | Priority |
| --- | --- | --- |
| PRD-UXV-007 | Field Sales and Field Order surfaces provide a push-to-talk capture that fills the order draft; ASR chain per ADR-024 + **AM-49 / AM-50** (LiveKit WebRTC UDP + Silero VAD v6.2.3 + Android native `ur-PK` offline pack / Qwen3-ASR / Omnilingual / Whisper Large v3 Turbo Urdu-FT / Shop LAN PC) | P0 |
| PRD-UXV-008 | Parsing is **rule-first** (qty × product patterns, catalogue fuzzy match, customer-name match, `en-PK`/Urdu code-switching) — offline and zero-cost; LLM only for ambiguous parses via server, under user RBAC | P0 |
| PRD-UXV-009 | Mandatory confirmation screen: parsed lines with per-field confidence; one tap commits into the normal order flow; nothing voice-parsed commits directly (One-Way Intelligence Law) | P0 |
| PRD-UXV-010 | Microphone permission is explicit; audio is processed in-memory, never persisted; failed parses queue as editable drafts | P0 |
| PRD-UXV-011 | Offline voice capture is documented as Android-shell-only; web surfaces show "voice needs connectivity" honestly (unless Shop LAN PC or local model pack is enabled per AM-50) | P0 |
| PRD-UXV-012 | PoC gate: Urdu ASR accuracy sign-off on recorded sample audio (city-accent Urdu + code-switched item lists) before this feature ships | P0 |

## 4. Part C — Cognitive load budgets (per role, measurable)

| Role | Budget (happy path) | Enforcement |
| --- | --- | --- |
| Counter POS | 0 extra taps on scan-to-receipt | existing sub-20s journey, unchanged |
| Warehouse staff | ≤ 3 decisions per task screen; ≤ 2 taps per receive | Quick Receive default; staged UI on exception only |
| Field salesman | ≤ 2 taps per order line (voice = 1 confirm) | voice-first draft + confirmation |
| Manager/Auditor | full depth preserved (approvals, reconciliation, blind EOD) | no collapse for these roles |

Usage analytics track taps/keystrokes/time-on-screen per journey; a journey exceeding its budget twice in a release cycle is a UX defect ticket, not a training problem.

## 5. Acceptance criteria

1. A warehouse worker receives a 40-line GRN in ≤ 60 s using Quick Receive, with a complete 8-stage audit trail.
2. A spoken Urdu order ("Haseeb Autos ko 10 brake pads aur 5 oil filters") produces a confirmed draft in ≤ 3 s parse + 1 confirm tap, offline on an Android shell with the language pack.
3. Blind EOD and multi-stage approvals for managers are demonstrably unchanged.

## 6. Open Owner decisions

- Urdu sample-audio corpus for the PoC (Owner records ~30 real utterances).
- Whether van drivers also get voice capture in the first release (recommend: no — safety).

## 7. Research citations (verified 2026-12-11)

MDN `SpeechRecognition` (language availability + on-device pack installation APIs) · micdrop.dev browser support matrix (Chrome/Safari transcribe via Google/Apple cloud) · ggml.ai whisper.cpp WASM browser example · OpenAI Whisper multilingual training data (includes Urdu).
