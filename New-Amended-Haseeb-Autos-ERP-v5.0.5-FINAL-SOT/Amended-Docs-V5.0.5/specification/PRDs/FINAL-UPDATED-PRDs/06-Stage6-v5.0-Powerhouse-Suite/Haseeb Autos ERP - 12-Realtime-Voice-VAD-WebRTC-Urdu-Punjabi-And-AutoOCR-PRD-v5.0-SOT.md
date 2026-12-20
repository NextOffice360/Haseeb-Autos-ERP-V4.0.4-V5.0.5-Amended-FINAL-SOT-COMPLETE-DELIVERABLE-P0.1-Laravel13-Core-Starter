# Haseeb Autos ERP — Real-Time Voice Pipeline (VAD / WebRTC / BVC / AEC), Adaptive Hardware Auto-Detect, Pakistani Urdu & Shahmukhi Punjabi Models & Auto-OCR Auto-Fill Form PRD

> **Version:** `5.0.0-FINAL-SOT` · **Stage-6 Supplement 12** · **Status: OWNER RATIFIED (December 18, 2026)**

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document ID** | `PRD-VOC-OCR-v5.0-FINAL-SOT` (Supplement 12) |
| **Requirement IDs** | `PRD-VOC-001..012`, `PRD-HW-001..005`, `PRD-OCR-001..003` |
| **Decisions & Amendments** | `D-121`, `D-122`, `D-123`, `AM-49`, `AM-50`, `AM-51`, `E-04`, `E-05`, `E-09`, `ADR-028` |
| **Amends / Extends** | `Stage-5 Supplement 05 (PRD-DEV-001)`, `Stage-5 Supplement 07 (PRD-UXV-001)`, `ADR-015`, `Master PRD §7.16, §7.31, §7.32`, `Frontend PRD §8, §19` |
| **Operating Posture** | **Online-First AI** (Zero heavy launch downloads; instant peak Pakistani Urdu/Punjabi accuracy) + **Automatic Seamless Offline / Shop-LAN Fallback** across PWA, Native Mobile (Capacitor 8 Android/iOS) & Desktop (Tauri 2) |
| **Official Reference URLs** | https://docs.livekit.io/agents/ · https://docs.livekit.io/agents/logic/turns/vad/ · https://www.youtube.com/watch?v=SPB2T-eLrOg · https://github.com/snakers4/silero-vad · https://huggingface.co/Qwen/Qwen3.5-0.8B · https://github.com/facebookresearch/omnilingual-asr · https://github.com/ggml-org/whisper.cpp · https://github.com/ggml-org/llama.cpp · https://github.com/ShayneP/local-voice-ai · https://github.com/altic-dev/FluidVoice · https://github.com/PaddlePaddle/PaddleOCR |
| **Configuration Law** | Zero hardcoded microphones, speakers, VAD pause thresholds, model downloads, or cloud API keys. Every audio device, VAD threshold, model pack, custom shop dictionary word, and Online/LAN/Local switch is configurable in `SCR-VOICE-MODELS` & Settings Gear Overlays. |

---

## 1. Real-Time Conversational Voice Pipeline (`<=500ms` Budget — Grounded in LiveKit `SPB2T-eLrOg` & `Ym6jT4Z3ydY`)

### 1.1 Why Modular Streaming (`VAD -> STT -> LLM -> TTS`) Beats Raw Speech-to-Speech
Direct speech-to-speech models suffer unpredictable latency, poor deterministic ERP tool-calling accuracy, and inconsistent Pakistani Urdu/English code-switching. Haseeb Autos ERP locks a **parallel, non-blocking cascaded streaming pipeline**:

```text
Mic (GUI Selected Device)
  ──► Hardware AEC + Background Noise & Background Voice Cancellation (BVC)
  ──► Silero VAD v6.2.3 (15–30ms, MIT) + Semantic End-of-Turn Detector
  ──► Streaming Multilingual STT (200–600ms: Online Cloud / Shop LAN PC / Local T1–T4)
  ──► Stage-2 Qwen3.5 Cleanup + Custom Auto-Parts Dictionary -> Dual Raw + Normalized Transcript
  ──► Streaming LLM + RBAC-Scoped MCP Tools (Zero execution on partial ASR!)
  ──► SpeechOnlyGraph Tool-Token & Reasoning Filter (Strips JSON / CoT from audio)
  ──► Sentence-Streamed TTS (100–300ms: ships Sentence 1 while LLM writes Sentence 2)
  ──► Speaker (with Full-Duplex Barge-In Cancellation Loop)
```

### 1.2 Target Conversational Latency Budget (`<= 500ms` End-to-End Target)
* **VAD Detection:** `15–30 ms` (`Silero VAD v6.2.3` runs `<1 ms` per 30ms chunk on 1 CPU thread).
* **Streaming STT Endpointing:** `200–600 ms`.
* **LLM First-Token (TTFT):** `100–400 ms` (streaming sentence boundaries immediately to TTS).
* **TTS First-Audio (TTFA):** `100–300 ms`.
* **Why 2-Second Latency Kills Adoption:** As verified in LiveKit production benchmarks (`SPB2T-eLrOg`), sequential 2-second pauses frustrate callers and counter staff within 2–3 turns. Every stage MUST stream asynchronously with zero blocking I/O.

### 1.3 Mandatory WebRTC over UDP Transport (Defeating TCP Head-of-Line Blocking)
* **HTTP/TCP and WebSockets/TCP Problem:** Both run over TCP, where a single dropped packet on shaky Pakistani 3G/4G or shop broadband freezes the entire audio stream for `200ms+` waiting for TCP retransmission (**Head-of-Line Blocking**).
* **Ratified Solution — LiveKit WebRTC over UDP:** Live conversational voice rooms use open-source self-hostable **LiveKit WebRTC over UDP** featuring:
  * **Opus** low-bitrate speech codec.
  * Per-packet timestamps for exact playback timing.
  * **Jitter Buffer** smoothing uneven network packet arrival.
  * **Adaptive Bitrate (ABR)** dynamically adjusting audio bitrate to live cellular/Wi-Fi signal quality, cleanly skipping a lost frame instead of stalling speech.

### 1.4 Silero VAD v6.2.3 + Semantic Turn Detection + Background Voice Cancellation (BVC)
1. **Silero VAD v6.2.3 (`MIT` License, ~2 MB, 6,000+ languages):** Runs locally on Web (ONNX Runtime Web), Android/iOS (Capacitor Native ONNX/C++), and Desktop (Tauri Rust/C++). Strips silence before STT to eliminate wasted transcription tokens and cost.
2. **Semantic End-of-Turn Detection (OSI default: `Silero VAD v6.2.3` + `Namo Turn Detector` Apache-2.0; proprietary LiveKit turn-detector model is optional/LiveKit-bound):** Silence-only timers cut operators off when they pause mid-thought (*"Corolla 2014 ke... [pause] ...10 brake pads"*). Configurable endpointing (`min_endpointing_delay` default `0.5s`, `max_delay` default `6.0s`) combined with semantic completeness detection waits gracefully until the thought is complete.
3. **Background Noise & Background Voice Cancellation (BVC):** LiveKit noise-cancellation / native DSP strips loud Pakistani spare-parts bazaar traffic, workshop air compressors, and nearby customers talking so ONLY the active operator's voice triggers VAD.

### 1.5 Full-Duplex Hardware AEC, Instant Barge-In & GUI Audio Device Picker
* **Platform Hardware AEC Law (Prevents Agent Self-Talking Loops):**
  * **Web / PWA:** WebRTC `echoCancellation: true` (AEC3), `noiseSuppression: true`, `autoGainControl: true`.
  * **Android (Capacitor 8 Native Plugin):** `AudioSource.VOICE_COMMUNICATION` + `AcousticEchoCanceler` (with device availability check).
  * **iOS (Capacitor 8 Native Plugin):** `AVAudioSession` category `.playAndRecord` mode `.voiceChat` **PLUS** `AVAudioEngine.inputNode.setVoiceProcessingEnabled(true)` (`VoiceProcessingIO`).
* **Barge-In & Cancellation Tokens:** ~200ms greeting ramp-up prevents accidental click noise; as soon as intentional user speech is detected during TTS playback, a **Cancellation Token** fires immediately to duck/stop speaker playback, abort in-flight LLM generation, flush queued TTS chunks, and process the new utterance.
* **GUI Audio Input / Output Device Picker:** Users select their exact Bluetooth headset, USB counter mic, or counter speaker via `<SearchableSelect />` inside the Voice Settings Gear Overlay — **never hardcoded to system default**.

---

## 2. FluidVoice-Grade Dictation UX, `SpeechOnlyGraph` & Dual Transcript Integrity

1. **`SpeechOnlyGraph` Tool-Token Filter (`Ym6jT4Z3ydY`):** Strictly strips intermediate LLM tool-call payloads, JSON arguments, and Chain-of-Thought thinking blocks before text reaches TTS so users NEVER hear raw technical narration spoken aloud.
2. **3 Mid-Speech Switchable Voice Modes (FluidVoice Pattern):** Users switch seamlessly without stopping recording:
   * **Dictation Mode:** Cleanly inserts spoken text into any active ERP form field, note, or chat composer with live streaming overlay.
   * **Edit Mode:** Rewrites highlighted text in place (*"is quotation ko polite Urdu mein badlo"*).
   * **Command Mode:** Triggers verified ERP workflows (routing ALL writes strictly through Auto-Fill Form Popup / Human Confirmation Gate).
3. **Hold-Space-to-Mute & Recovery Copy:** Holding Space mutes audio while talking to a walk-in customer (excluded from transcript), releasing resumes the same dictation; automatic Recovery Copy ensures transcribed text is never lost if focus changes.
4. **Custom Auto-Parts Dictionary & Pronunciation Learning (`custom_voice_dictionaries`):** Tenants add Pakistani workshop & bazaar terms (*tappet, kamaan, shocker, goli, ghari, chabi, Corolla, Mehran, Alto, Cultus, Civic, Suzuki, Honda*) plus customer shop names, injected directly into Stage-2 `Qwen3.5` cleanup.
5. **Dual Transcript Storage & Partial-ASR Non-Execution Law:** `voice_transcripts` permanently stores BOTH `raw_transcript` (verbatim spoken Urdu/Punjabi/Hinglish) AND `normalized_transcript` (clean SKUs + chosen script: Urdu Nastaliq, Shahmukhi Punjabi, Roman Urdu, or English). **NO tool or ERP action may EVER execute on partial streaming ASR output** until end-of-turn + human verification.
6. **Optional Local Meeting / Supplier-Call Recorder (`FluidMeet` Pattern):** Opt-in local recording with speaker diarization, segment replay, re-translate into another language, and structured summary (exposed to authorized MCP assistants only when permitted).

---

## 3. Adaptive Hardware Auto-Detection, Live Micro-Benchmark + Hysteresis & Shop LAN Offloading (`PRD-DEV-001 v2.0`)

### 3.1 Sub-50ms Cross-Platform Hardware Probe
Runs non-blocking at startup (`<50ms`) and caches `device_hardware_profiles`:
* **Web / PWA:** `navigator.hardwareConcurrency`, `navigator.deviceMemory` (floor estimate on Chromium), `navigator.gpu.requestAdapter()` (WebGPU + `maxBufferSize` VRAM proxy), `navigator.storage.estimate()` + `storage.persist()`, WASM SIMD/Threads, Network API, Chromium Battery API (manual Power Saver toggle fallback on Firefox/Safari).
* **Capacitor 8 Mobile (Android & iOS):** Authoritative native physical RAM, SoC/chipset, free disk, thermal state, battery/charging, Android NNAPI / Apple Neural Engine (CoreML).
* **Tauri 2 Desktop (Windows / macOS / Linux):** Native Rust probe reading CPU model/AVX2, total & free RAM, GPU vendor & dedicated VRAM (NVIDIA CUDA / Apple Silicon Unified Metal / AMD ROCm / Intel Arc), and free storage.

### 3.2 Live Local Micro-Benchmark + Hysteresis Cooldown (`Eco` / `Balanced` / `Performance`)
Static RAM checks alone fail when **ASR + LLM + TTS + ERP UI** run concurrently. Therefore:
1. Default posture is **Online-First** (zero forced downloads at install; instant full accuracy).
2. When a user opts into offline local AI packs, the advisor filters models by hardware tier + free disk + `LICENSE_AUDIT_GATE`, downloads the smallest compatible pack via **resumable chunked download** (preserving working models if an update fails), and runs a short local micro-benchmark measuring init time, ASR speed, LLM TTFT, TTS TTFA, and **peak combined RSS memory**.
3. Upgrades to the next tier ONLY if the full pipeline meets memory and latency envelopes.
4. On sustained thermal pressure, memory pressure, or `<20%` battery (not charging), the governor steps down cleanly to `Eco` (or Online/LAN) with **hysteresis cooldown** (auto-resumes at `>=30%` or charging) so models never rapidly flap — while **Core POS offline billing is NEVER suspended**. User always retains manual override.

### 3.3 Shop LAN Branch-PC AI Offloading (`ShayneP/local-voice-ai` Remote-Client Pattern)
If a shop deploys **1 capable Branch PC / Mac Mini (`T3`/`T4`)** alongside **5 budget 3–4 GB Android phones (`T0`/`T1`)**, mobile PWAs and Capacitor apps automatically discover the Branch PC over local Wi-Fi (`GET /v1/device-models/lan-discovery`) and offload Pakistani Urdu/Punjabi ASR + `Qwen3.5` inference to the Branch PC at **PKR 0 cloud cost** — continuing smoothly even when the shop's internet goes completely offline!

### 3.4 iOS Safari PWA vs Native Capacitor iOS Parity
* **iOS Safari PWA:** Strictly classified as `T0` for browser-tab local LLMs (never loads WebLLM inside Safari tabs to avoid WebKit's `<2 GB` aggressive tab eviction); uses Online-First Cloud or Shop LAN PC + shows clean iOS Share -> Add to Home Screen install guide.
* **Capacitor 8 Native iOS App:** Unlocks **WhisperKit (CoreML / Apple Neural Engine)** for fast on-device offline Urdu/multilingual ASR, native `AVAudioEngine` VoiceProcessingIO AEC, native Keychain, and APNs push.

---

## 4. Commercial License Gate (`LICENSE_AUDIT_GATE`) & Verified Pakistani Urdu / Shahmukhi Punjabi Model Catalog

### 4.1 Hard Compliance & Accuracy Blocks (Proven by COLING 2025 & 2026 Audits)
1. **Commercial License Gate:** Every row in `ai_model_catalog` carries `weights_license`, `commercial_allowed (bool)`, `sha256_checksum`, `size_bytes`, and `min_hardware_tier`. Models with **`CC-BY-NC-*` (Non-Commercial)** weights — including **`SPRING_F5` / base `SWivid/F5-TTS`** — are **HARD-BLOCKED** (`commercial_allowed = false`) from commercial ERP/SaaS bundles.
2. **Pakistani Urdu Benchmark Trap Blocked:** COLING 2025 (*"WER We Stand"*, tested across South/North Punjab, Sindh, KPK, Balochistan & Islamabad accents) proved vanilla `whisper-tiny` (**163.18% WER**) and `whisper-base` (**163.52% WER**) are unusable for conversational Urdu. They are **BANNED** from Urdu auto-suggestions.
3. **European-Only Models Blocked for Urdu/Punjabi:** `Fluid Speech Pro/Mini/Pico`, `NVIDIA Parakeet TDT v3` (25 European languages only), and `Kokoro-82M` (8 languages — English only in our stack) are NEVER mapped to Urdu/Punjabi slots.
4. **Pakistani Punjabi Shahmukhi (`pnb`) Normalization:** Because Pakistani Punjabi uses **Shahmukhi (Perso-Arabic)** and **Roman Punjabi** (whereas Indian Punjabi uses Gurmukhi), all ASR outputs pass through **Stage-2 `Qwen3.5` Normalization + Custom Shop Dictionary** to output exact user-chosen script (**Urdu Nastaliq**, **Shahmukhi Punjabi**, **Roman Urdu**, or **English**).

### 4.2 Verified 5-Tier Commercial-Safe Model Catalog (`T0` through `T4`)

| Tier | Hardware Profile | Default Mode | 100% Commercial-Safe Model Stack (Apache 2.0 / MIT / Native OS / Commercial Cloud) |
| :--- | :--- | :--- | :--- |
| **T0** | `<3 GB` Android / Legacy iPhone / **iOS Safari PWA** | **Online-First** (Cloud: `Qwen3.5-Omni` / `Gemini Native Audio` / `Uplift AI` / `Azure ur-PK`) OR **Shop LAN PC** | Optional `Silero VAD v6.2.3` (**MIT**, 2 MB) + `Tesseract.js WASM` (**Apache 2.0**) + Dexie offline search only |
| **T1** | `4–6 GB` Capacitor Mobile / `4–8 GB` CPU Laptop | Online-First + Light Offline Auto-Switch | **VAD:** `Silero VAD v6.2.3` (**MIT**) · **ASR:** Native OS `ur-PK` offline pack OR `Meta Omnilingual ASR 300M` (**Apache 2.0 weights; CC-BY 4.0 corpus attribution in NOTICE.md**, ~350MB — Urdu + Shahmukhi Punjabi `pnb` + Sindhi/Pashto) · **LLM/Translate:** `Qwen3.5-0.8B / 2B` (**Apache 2.0**, Q4) *(NLLB-200-distilled-600M HARD-BLOCKED: CC-BY-NC-4.0 — use Apache-2.0 Qwen3.5)* · **TTS:** Native OS TTS (0 MB, commercial-safe) |
| **T2** | `8–12 GB` Flagship Android / iPhone 15–17 Pro / Laptop | Hybrid Smart Switch | **VAD:** `Silero VAD v6.2.3` · **ASR:** `Qwen3-ASR 0.6B` (**Apache 2.0**, ~1 GB, 52 langs incl. Urdu & Punjabi) OR `Whisper Large v3 Turbo Urdu-FT` (**MIT**, CoreML/WhisperKit/Q4 ~800 MB) · **Unified LLM + Local Vision OCR + Cleanup:** **`Qwen3.5-4B`** (**Apache 2.0**, Gated DeltaNet 262K context, text+image!) · **TTS:** Native OS TTS + `Kokoro-82M` (**Apache 2.0**, EN) |
| **T3** | `16 GB` Branch PC / Apple Silicon Mac (M1–M5) / `6–8 GB` VRAM GPU | **Local-First + Shop LAN AI Server** | **ASR:** `Qwen3-ASR 1.7B` (**Apache 2.0**) + `Whisper Large v3 Urdu-FT` (**MIT**, 17.86% conv. Urdu WER) · **LLM/OCR:** `Qwen3.5-4B / 9B` (**Apache 2.0**) + `PaddleOCR PP-StructureV3` (**Apache 2.0**) · **Voice:** Self-hosted LiveKit + BVC |
| **T4** | `24–64+ GB` RAM + `12–24+ GB` VRAM GPU / VPS | **Full Self-Hosted Enterprise Voice + Multi-Agent Stack** | **ASR:** `SeamlessM4T-v2 Large Urdu-FT` + `Qwen3-ASR 1.7B` + `Omnilingual ASR 7B` (**Apache 2.0**) · **LLM:** **`Qwen3.5-27B`** / **`Qwen3.5-35B-A3B` MoE** (**Apache 2.0**) · **Voice:** LiveKit Cluster + Hybrid RAG |

*Optional opt-in pack: `AI4Bharat IndicConformer 600M` (**MIT**) offered ONLY when user explicitly locks pure-Urdu mode (documented limitations: no auto language ID, no standalone English code-switching, INT8 degrades WER).*

---

## 5. 3-Tier Self-Owned Auto-OCR & Voice -> Auto-Fill Form Popup (Zero Silent Ghost Actions)

1. **Trigger:** User scans/uploads a supplier bill, bilty, purchase invoice, or handwritten part list (or speaks a multi-line order/demand via Voice Bar).
2. **3-Tier Self-Owned OCR Execution (Background Task Tray — Non-Blocking):**
   * **Tier A (Device, PKR 0):** `Tesseract.js WASM` for clean printed barcodes/headers.
   * **Tier B (Branch PC / VPS, PKR 0):** `PaddleOCR PP-StructureV3` (**Apache 2.0**) for multi-column invoice tables & Urdu/English mixed bills.
   * **Tier C (Local Multimodal / Optional Cloud):** **`Qwen3.5-4B` Vision (`llama.cpp + mmproj`, Apache 2.0)** extracting messy handwritten/bilingual invoices into strict Zod JSON via `HbcZai.extract<Schema>()`.
3. **Mandatory In-Chat Preview + Auto-Filled Form Popup (`<AutoFillOcrPopup />` / `ui://forms/ocr-autofill-verify`):**
   * Renders an interactive summary card inside chat AND opens the target ERP form (`Supplier Invoice`, `GRN`, `Sales Order`, `Customer Demand`, `Expense`) with **every field pre-filled**.
   * Displays the **original scanned image (zoom/pan) or bilingual transcript side-by-side** with the form.
   * Color-codes every extracted field by confidence: **Green (`>=90%`)**, **Amber (`70–89%` — review suggested)**, **Red (`<70%` — mandatory attention)**.
4. **Explicit Human Verification & Provenance Commit:** User edits any field if needed and clicks **Verify & Save / Place Order** -> commits atomically to MariaDB (`ocr_extraction_jobs.verification_state = 'VERIFIED_COMMITTED'`), attaches the original scan permanently to the created document, and stamps the full ULID audit trail. **Zero silent DB writes ever occur.**

---

## 6. Functional Requirements Register (`PRD-VOC-001..012`, `PRD-HW-001..005`, `PRD-OCR-001..003`)

| ID | Requirement | Priority | Acceptance Verification |
| :--- | :--- | :---: | :--- |
| `PRD-VOC-001` | Online-First voice architecture with automatic seamless fallback to Shop LAN PC or local downloaded models when offline | P0 | Disconnect Wi-Fi mid-shift -> voice dictation auto-switches to LAN/local with honest badge |
| `PRD-VOC-002` | Cascaded streaming pipeline (`VAD -> STT -> LLM -> TTS`) targets `<=500ms` first-audio via parallel non-blocking streaming | P0 | Benchmark logs p95 time-to-first-audio across LiveKit sessions |
| `PRD-VOC-003` | Live conversational voice runs over **LiveKit WebRTC UDP** (Opus + Jitter Buffer + ABR), zero TCP Head-of-Line blocking | P0 | 5% simulated packet-loss test continues smooth voice without 200ms+ TCP stalls |
| `PRD-VOC-004` | `Silero VAD v6.2.3` (MIT) + Semantic End-of-Turn Detector strip silence & prevent mid-sentence cutoffs | P0 | Silence audio sends 0 STT tokens; mid-sentence 1.5s pause does not cut off speaker |
| `PRD-VOC-005` | Background Noise & Background Voice Cancellation (BVC) suppresses workshop/bazaar chatter | P1 | Noisy shop audio test isolates primary speaker accurately |
| `PRD-VOC-006` | Hardware AEC (WebRTC AEC3 / Android `AcousticEchoCanceler` / iOS `VoiceProcessingIO`) + Barge-In Cancellation Tokens | P0 | Speaking over TTS stops playback `<200ms` and cancels obsolete LLM stream with zero echo loop |
| `PRD-VOC-007` | `SpeechOnlyGraph` strips intermediate LLM tool JSON & reasoning tokens from TTS output | P0 | Multi-tool voice query speaks clean final answer only (0 raw JSON spoken) |
| `PRD-VOC-008` | FluidVoice 3-Mode Voice Bar (Dictation / Edit / Command) switchable mid-recording + Hold-Space-to-Mute + Recovery Copy | P1 | Hold Space mutes cleanly; focus loss retains Recovery Copy |
| `PRD-VOC-009` | GUI Audio Input/Output Device Picker (`<SearchableSelect />`) allows runtime mic/headset/speaker selection | P0 | Switching USB headset updates live audio stream without app restart |
| `PRD-VOC-010` | Stage-2 `Qwen3.5` cleanup + `custom_voice_dictionaries` normalize Pakistani Urdu, Shahmukhi Punjabi (`pnb`), Roman Urdu & EN auto-parts jargon | P0 | Golden test set ("Corolla 2014 de 10 brake pad") normalizes cleanly to chosen script |
| `PRD-VOC-011` | Dual transcript persistence (`raw_transcript` + `normalized_transcript`); strict prohibition on tool execution from partial ASR | P0 | Partial speech never invokes any MCP tool or ERP mutation |
| `PRD-VOC-012` | Optional local meeting/supplier-call recorder with diarization, replay & re-translation (`FluidMeet` pattern) | P2 | Recorded call exports diarized bilingual summary |
| `PRD-HW-001` | Sub-50ms cross-platform hardware probe (PWA, Capacitor 8, Tauri 2) caches exact CPU/RAM/GPU/VRAM/storage/thermal profile | P0 | Startup probe finishes `<50ms` without blocking POS interaction |
| `PRD-HW-002` | Live Micro-Benchmark + Hysteresis Cooldown (`Eco` / `Balanced` / `Performance`) tests full `ASR+LLM+TTS+UI` memory envelope | P0 | Thermal/battery `<20%` steps down cleanly with hysteresis; Core POS never suspends |
| `PRD-HW-003` | Shop LAN Branch-PC Remote-Client Offloading auto-discovers T3/T4 shop PC for low-end T0/T1 mobile devices | P1 | 3 GB Android phone offloads Urdu ASR+LLM to LAN PC with internet unplugged |
| `PRD-HW-004` | `LICENSE_AUDIT_GATE` enforces commercial-safe weights (`commercial_allowed=true`), SHA-256 checksums & resumable downloads; blocks `CC-BY-NC` & `whisper-tiny/base` Urdu | P0 | Attempting to register `CC-BY-NC` weight into commercial catalog fails gate |
| `PRD-HW-005` | iOS Safari PWA stays strictly Online/LAN (zero WebLLM tab crashes); Capacitor iOS unlocks WhisperKit CoreML + Native AEC | P0 | iOS Safari 20-minute session experiences 0 OOM reloads |
| `PRD-OCR-001` | 3-Tier Self-Owned OCR (`Tesseract.js` -> `PaddleOCR PP-StructureV3` -> Local `Qwen3.5-4B` Vision) runs non-blocking in Background Task Tray | P0 | Scanning 20-line supplier bill completes in background while operator bills POS |
| `PRD-OCR-002` | Auto-OCR & Voice commands render In-Chat Preview + Auto-Filled Popup Form with Green/Amber/Red confidence badges beside original scan | P0 | Low-confidence price field highlights Red and jumps to scan region |
| `PRD-OCR-003` | Explicit Human Verification & Commit gate records original scan attachment, reviewer user_id & ULID provenance (Zero Silent Ghost Actions) | P0 | Closing popup without clicking Verify & Save writes 0 rows to operational tables |
