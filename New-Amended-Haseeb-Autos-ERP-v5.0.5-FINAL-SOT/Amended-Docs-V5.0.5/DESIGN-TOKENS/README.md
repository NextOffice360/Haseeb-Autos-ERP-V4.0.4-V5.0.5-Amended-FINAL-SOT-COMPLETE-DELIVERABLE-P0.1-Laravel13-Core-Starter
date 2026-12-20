# Haseeb Autos ERP — Canonical Screen-Free Design Tokens (`v5.0.4-FINAL-SOT`)

* **Standards Compliant:** W3C Design Tokens Format Module `2025.10` (`tokens.dtcg.json`) · Tailwind CSS v4 (`@theme inline`) · WCAG 2.2 AA (288/288 contrast pairs verified!) · Google Material Design 3 Adaptive Classes · Apple iOS HIG Safe Areas & `44pt`/`48dp` Touch Floors · `D-99` / `AM-11` Typography & Weight Floors.
* **Screen-Free Rule (`D-99` / `ADR-009`):** This package styles surfaces; it NEVER contains business logic or screens. Ready to mount directly as `packages/tokens/` in Phase P1.
* **Contents:**
  * `tokens.dtcg.json` — Machine-readable W3C DTCG `2025.10` tokens (colors, typography, spacing, M3 breakpoints, LIFO z-index ladder, motion).
  * `tokens.css` — Drop-in Tailwind v4 `@theme inline` + canonical `--hbc-*` RGB triplets + iOS/Android safe areas + `>=16px` mobile input floor + legacy `--surface-*` / `--brand-*` compatibility bridge.
  * `tokens.ts` — Strict TypeScript 5.9 token runtime (`HBC_SHELLS`, `clampTypographyFloors()`, `applyHbcTokensToDom()`).
  * `skins/*.json` — All 12 WCAG-verified drop-in skins (8 Flagship `-HBC-` + 4 Preserved Enterprise Skins).
  * `contrast-verify.mjs` — Run `node DESIGN-TOKENS/contrast-verify.mjs` in CI to fail any PR that introduces low contrast.
