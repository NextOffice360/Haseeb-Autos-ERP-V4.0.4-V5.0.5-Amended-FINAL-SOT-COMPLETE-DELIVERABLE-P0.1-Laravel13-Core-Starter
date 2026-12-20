# Documentation & Commercial License Gate Patch (`v5.0.2-FINAL-SOT`)

Apply/drop this patch alongside **Supplement 12 (`PRD-VOC-OCR`)** and **`04-Verified-Official-Technology-References-And-URLs-v5.0.md`**:

1. **Commercial `LICENSE_AUDIT_GATE` — `NLLB-200-distilled-600M` HARD-BLOCKED:**
   - Online Hugging Face verification (Dec 19, 2026) confirmed `facebook/nllb-200-distilled-600M` carries **`CC-BY-NC-4.0`** (Non-Commercial).
   - **Action:** Permanently **REMOVED** from commercial Tier-1 offline bundle (`commercial_allowed = false`). Offline Urdu/Punjabi/English translation uses **100% Apache 2.0 `Qwen3.5-0.8B / 2B / 4B`** exclusively.
2. **Commercial `LICENSE_AUDIT_GATE` — LiveKit Turn Detector Proprietary License Guard:**
   - LiveKit Agents framework is **Apache 2.0**, but the LiveKit Turn Detector model weights (`v1`/`v1.1-mini`) ship under the proprietary **LiveKit Model License** (bound to LiveKit usage, not OSI-approved).
   - **Action:** Default 100% OSI open-source turn detection uses **`Silero VAD v6.2.3` (`MIT`)** + configurable endpointing (`min_endpointing_delay`) + optional **Apache 2.0 `Namo Turn Detector`** (`livekit-plugins-namo-turn-detector`). LiveKit proprietary turn-detector model is marked `OPTIONAL_LIVEKIT_BOUND` (never auto-bundled in OSI-only distributions).
3. **Omnilingual ASR Attribution Note:**
   - `facebookresearch/omnilingual-asr` code & model weights are **Apache 2.0**, while the training corpus uses **CC-BY 4.0**. Commercial distributions include standard CC-BY attribution in `NOTICE.md`.
4. **Updated Verified Package & Standard Pins (Dec 19, 2026):**
   - `dedoc/scramble`: updated from `^0.12` to **`^0.13`** (OpenAPI 3.1.0).
   - `Silero VAD`: updated from `v5` to **`v6.2.3` (`MIT`)** (drop-in ONNX upgrade, faster end-of-speech & higher noisy-shop accuracy).
   - **OAuth Standards Precision:** Core remote MCP security uses **OAuth 2.1 (`RFC 9700`)** paired with **OAuth 2.0 Protected Resource Metadata (`RFC 9728`)** and **OAuth 2.0 Resource Indicators (`RFC 8707`)**.
