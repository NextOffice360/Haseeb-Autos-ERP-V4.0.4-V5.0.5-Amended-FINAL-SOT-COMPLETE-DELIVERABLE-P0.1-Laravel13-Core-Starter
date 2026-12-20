# Haseeb Autos ERP — Complete Unified Overwrite Package (`v5.0.4-FINAL-SOT`)

Extract this ZIP directly over your existing Git repo / parent folder (**Replace files in destination**), then run `git add -A && git commit -m "Upgrade to v5.0.4 Enterprise Design System + DTCG Tokens" && git push`.

### Exact Contents (Zero Duplicate Folders Created):
1. **`Haseeb-Autos-ERP-v5.0-FINAL-SOT-COMPLETE/`** *(88 clean UTF-8 files)*
   - **NEW `DESIGN-TOKENS/` (17 files):** W3C DTCG `2025.10` `tokens.dtcg.json`, Tailwind v4 `tokens.css` (with safe-area & `>=16px` mobile input guards + legacy alias bridge), `tokens.ts`, `contrast-verify.mjs` CI gate, and **12 WCAG 2.2 AA verified drop-in skins** (`skins/*.json` — 288/288 contrast pairs verified!).
   - **NEW `specification/DOCS/07-UX-UI/` Enterprise Design System Suite (6 new docs + 2 existing = 8 docs):** `DESIGN.md`, `DESIGN_PRINCIPLES.md`, `DESIGN-SYSTEM/01-TOKENS-THEMING-AND-WHITE-LABEL.md`, `02-COMPONENT-CATALOG-AND-PRIMITIVES.md`, `03-NATIVE-MOBILE-PWA-AND-DESKTOP-ADAPTIVE-SPEC.md`, `04-STAY-IN-PLACE-FLOWS-DATA-AWARE-UX-AND-MOTION.md`, `01-Complete-225-Screen-...md`, and `02-UX-Micro-Interactions-...md`.
   - **All 10 `specification/DOCS/` pillars + `_ARCHIVE`**, **all 4 Stage-5 Supplements (`05–08`) verbatim**, **all 6 Stage-6 PRDs (`09–14`)**, **all 6 Mermaid `.mmd` diagrams**, **222-table SQL DDL**, **4 contracts**, and **Polyglot boilerplates**.
2. **`haseeb-autos-erp-p0-laravel13/`** *(Complete Re-Audit Verified Phase P0.2 Laravel 13 API / Core Engine)*
   - Includes all `v5.0.3` Laravel 13 boot/test fixes PLUS **Re-Audit `R-21` closure** (`php artisan erp:api-clients:prune-revoked --days=90` + Pest test).
3. **`README-FOLDER-NAMING-MAP.md`** & **`merge-drive-baselines.ps1`**.
