# Haseeb Autos ERP — Device Capability Detection & Hybrid AI Resource Governor PRD

> Version 3.3.5-SOT-Stage5 · Supplement 05 · **Ratified Dec 18, 2026 (`AM-58`, extended by `AM-50` in Supplement 12)**

---

## Document control

| Field | Value |
| --- | --- |
| Document | Device Capability Detection & Hybrid AI Resource Governor |
| Requirement IDs | `PRD-DEV-001` … `PRD-DEV-012` |
| Status | Ratified (Stage 5 Expert Alignment) — extends into `AM-50` (Supplement 12 live micro-benchmark + hysteresis + LAN PC offloading) |
| Date | 2026-12-11 (Ratified 2026-12-18) |
| Traceability | Expert Panel Area 1 (Hardware & Performance) → `ADR-022` → `FRZ-25`, `FRZ-26` |
| Audience | frontend engineers, AI integration engineer, Owner Power Panel product owner |

## 1. Problem statement (why this module exists)

The platform's zero-cost AI chain (local vectors → in-browser WebLLM → VPS Ollama → cloud) assumed capable devices. In Pakistan the dominant devices are low-end Android phones with ≤4 GB RAM; loading a 2 GB WebLLM model in a browser tab evicts memory and can crash the tab **during an offline sale**, which is precisely the failure an offline-first ERP may never have. Additionally, `navigator.getBattery()` exists only in Chromium browsers (Firefox removed it for fingerprinting reasons; Safari never shipped it), so any battery governor must degrade gracefully on Firefox/Safari web and prefer the authoritative battery plugins inside the Capacitor 8.x native shells.

## 2. Device tier taxonomy (canonical)

| Tier | Probe profile | AI behaviour | OCR | Voice ASR (ADR-024) |
| --- | --- | --- | --- | --- |
| **T0** | effective RAM < 2 GB · ≤ 2 cores · no WebGPU · persist() not granted | Rules + local vectors only; all generative AI silently routes to cloud; no WebLLM/WASM models | Tesseract.js WASM only | Web Speech (online) only |
| **T1** | 2–4 GB · ≥ 4 cores · WebGPU | WebLLM 0.5B q4f16 in Web Worker only | + PaddleOCR tier via VPS | + whisper.cpp tiny (WASM) *(Superseded for Urdu by AM-50: Qwen3.5 / Omnilingual / LAN PC)* |
| **T2** | 4–8 GB · ≥ 6 cores · WebGPU | 1.5B q4f16; full zero-cost chain | full ADR-015 chain | whisper.cpp base (WASM) *(Superseded for Urdu by AM-50: Qwen3-ASR / Whisper Large v3 Turbo Urdu-FT)* |
| **T3** | ≥ 8 GB / desktop Tauri with discrete GPU | 3B q4f16; optional VPS Ollama bridge | full chain, batch jobs allowed | all tiers |

Probe signals (no single API is trusted): `navigator.hardwareConcurrency` (universal) · `navigator.deviceMemory` (**Chromium-only, rounded down to a power of 2, capped at 8** — treated as a floor estimate) · `navigator.gpu.requestAdapter()` (WebGPU presence + adapter limits) · `navigator.storage.estimate()` · `navigator.getBattery()` (Chromium-only; otherwise `unknown`) · native shell battery/device plugins (authoritative on iOS/Android).

## 3. Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| PRD-DEV-001 | Capability probe runs at startup in < 50 ms, never blocks interaction; result cached in the device registry with `capability_json` + `tier_code`; re-probe on app update, WebView/UA change, or manual refresh in settings | P0 |
| PRD-DEV-002 | Hybrid AI routing is capability-aware: tier below the model's floor silently skips local steps and calls the cloud tier (Laravel AI connector) with an identical response schema; no user prompt | P0 |
| PRD-DEV-003 | Every cloud fallback writes a metered row to the AI quota ledger (module, agent, device tier, tokens/cost estimate) | P0 |
| PRD-DEV-004 | WebLLM runs exclusively inside a Web Worker that the host may terminate; the offline sale commit path never allocates to the AI runtime | P0 |
| PRD-DEV-005 | Resource Governor: when battery < 20% **or** OS power-saver is detected **or** battery is `unknown` and the user enables the manual Power Saver toggle → suspend background-heavy classes (OCR batch, bulk inventory sync, vector index rebuilds, WebLLM pre-warm, report re-aggregation) | P0 |
| PRD-DEV-006 | Core POS / offline sale / offline capture paths are **never suspended** by the governor | P0 |
| PRD-DEV-007 | Suspended-state notice is bilingual, non-blocking, dismissible; tasks auto-resume at ≥ 30% or while charging | P1 |
| PRD-DEV-008 | Memory-pressure listener purges caches in fixed order (vector index → AI conversation cache → OCR preview) before the tab can become unresponsive | P1 |
| PRD-DEV-009 | Owner Power Panel: per-device tier override (force cloud-only / local-only), governor thresholds configurable (defaults: suspend < 20%, resume ≥ 30%) | P1 |
| PRD-DEV-010 | Diagnostics screen shows detected tier, each probe signal's raw value and availability, and governor state | P1 |
| PRD-DEV-011 | Tier code travels as optional `X-Device-Tier` header for server-side AI cost routing and analytics | P2 |
| PRD-DEV-012 | In the Capacitor shells, battery and device info come from the native plugins and override web probes | P1 |

## 4. Acceptance criteria

1. On an emulated 2 GB device profile (Chrome DevTools CPU/RAM throttling), an offline sale completes with zero AI allocation and zero crashes; the AI panel shows the cloud-routed badge.
2. With simulated battery < 20%, background sync pauses within one polling interval, notice is shown, and resume on charge is observed; POS is unaffected throughout.
3. On Firefox/Safari (no Battery API), the governor respects the manual Power Saver toggle and the settings card explains why auto-detection is unavailable.
4. Quota ledger rows appear for every cloud fallback in all four tiers.

## 5. Data / API / UI deltas

- **Data:** `devices` table gains `capability_json` (JSON), `tier_code` (T0–T3), `tier_probed_at`, `power_saver_until`; all tenant-scoped.
- **API:** `POST /api/v1/device/capability` (probe persist), `PATCH /api/v1/admin/devices/{id}` (tier override, Power Panel), optional `X-Device-Tier` header contract.
- **UI:** `Devices & Offline` settings sub-tab: tier card + probe detail + Power Saver toggle; bilingual governor toast component (reuses `dismiss.ts` LIFO stack, ENH-007).

## 6. Open Owner decisions (placeholders — not guesses)

- Exact tier cut-offs (defaults above are industry-typical, configurable via Power Panel).
- T3 model size ceiling (3B q4f16 default) and whether to allow Ollama bridging from desktop only.

## 7. Research citations (verified 2026-12-11)

caniuse.com/battery-status (Firefox 52+ removed; Safari unsupported) · MDN `Navigator.deviceMemory` (approximate, capped at 8) · MDN WebGPU `requestAdapter()` · Capacitor device/battery plugin docs.
