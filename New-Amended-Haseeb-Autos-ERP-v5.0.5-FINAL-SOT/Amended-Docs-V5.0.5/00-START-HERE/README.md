# Haseeb Autos ERP — Complete Unified Overwrite Documentation Suite (`v5.0.5-FINAL-SOT`)

**Release Date:** December 19, 2026 · **Status:** ALL 37 DECISIONS RATIFIED · RE-AUDIT VERIFIED · ENTERPRISE DESIGN SYSTEM `v5.0.4` + SMART GRACE-BAND CI (`AM-61`) COMPLETE  
**Canonical Domain:** `https://haseebautos.com`  

* **What's New in `v5.0.5` (`AM-61` Smart Dependency Grace-Band & CI Gatekeeper Policy):**
  - **`DOC-GOV-019` (`specification/DOCS/01-GOVERNANCE/05-Dependency-Grace-Band-And-CI-Gatekeeper-Policy-v5.0.md`):** Replaces rigid exact-pinning bureaucracy with SemVer Caret Grace Bands (`^X.Y.Z` for stable `>=1.0`, `^0.Y` for `0.x`), committed deterministic lockfiles, 72-hour supply-chain soak (`0 days` for CVEs), range-based runtime/DB parity, and 3-tier automated CI decisions (Auto-Merge Patch/Minor/Security on green CI; Manual Architecture Gate on Major upgrades).
  - **Production CI Automation (`../haseeb-autos-erp-p0-laravel13/`):** Added `.github/renovate.json`, `.github/dependabot.yml`, `.github/workflows/auto-merge-grace-band.yml`, `tools/scripts/lint-dependency-grace-bands.php` (`composer lint:deps`), and `composer audit` inside `ci-p0-gates.yml`.
* **Included from `v5.0.4`:** Complete Enterprise Design System (`DESIGN.md`, `DESIGN_PRINCIPLES.md`, `DESIGN-SYSTEM/01..04`), Runnable W3C DTCG `2025.10` `DESIGN-TOKENS/` (12 WCAG 2.2 AA verified skins — 288/288 pairs), and Re-Audit `R-21` `erp:api-clients:prune-revoked`.
* **Preserved Safe & Untouched on Overwrite:** Your 6 large verbatim Drive baseline files (`01..04` 1.12 MB + `Architecture-Amendments.md` 95 KB + `Audit-Verification-Register.md` 45 KB) stay 100% untouched.
