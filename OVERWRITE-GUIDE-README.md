# Haseeb Autos ERP — Complete Unified Overwrite Package (`v5.0.3-FINAL-SOT`)

Extract this ZIP directly over your existing parent folder (**Replace files in destination**). Both exact folder names are preserved so **zero duplicate folders** are created and your **6 large verbatim baseline files** (`01..04` 1.12 MB + `Architecture-Amendments.md` 95 KB + `Audit-Verification-Register.md` 45 KB) remain **100% safe & untouched**:

1. **`Haseeb-Autos-ERP-v5.0-FINAL-SOT-COMPLETE/`** *(65 clean UTF-8 files)*
   - Includes **ALL 10 `specification/DOCS/` pillars + `_ARCHIVE`** (`DOC-GOV-015`, `DOC-GOV-016`, `DOC-GOV-017`, `04-API-And-Core-Engine-Folder-Naming-Map.md`, `ADR-001..030`, 356-feature catalog, 225+ screens, lock sheet, UX spec).
   - Includes **ALL 4 Stage-5 Ratified Supplements (`05–08`) 100% VERBATIM** right inside `specification/PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/` (no manual copy needed!).
   - Includes **ALL 6 Stage-6 Powerhouse PRDs (`09–14`)** + `LICENSE-GATE-AND-STACK-PATCH-v5.0.2.md`.
   - Includes **ALL 6 restored `.mmd` Mermaid diagrams**, **restored `.csproj`**, **Scramble `^0.13` boilerplate**, **222-table inventory & updated portable SQL DDL**, and **4 contracts (`contract/`)**.

2. **`haseeb-autos-erp-p0-laravel13/`** *(Complete Phase P0.1 + P0.2 Audit-Hardened Laravel 13 API / Core Engine)*
   - **Answers "where is `api/`?"** — See `README-FOLDER-NAMING-MAP.md` (this folder IS the `core-api` backend; `app/Core/` IS the Core Engine; routes live per-module in `app/Modules/*/routes.php` auto-mounted under `/api/v1/*`!).
   - **Fixed in `v5.0.3`:**
     - Restored `.env.example` (Profile 1 shared-hosting defaults — zero Docker/Redis/Postgres required), `Dockerfile`, and `.github/workflows/ci-p0-gates.yml`.
     - Added **`config/auth.php`** (`Modules\Identity\Models\User::class`), **`routes/api.php`**, **`tests/Pest.php`** (`RefreshDatabase`).
     - Added clean **`0001_01_01_000000_create_users_table.php`** replacement (prevents duplicate `users` table crash on fresh Laravel 13 overlay!) + **`2026_12_18_000000_create_personal_access_tokens_table.php`** (Sanctum PAT table).
     - Fixed `ResolveTenantContext` (`api_client.business_id` precedence), `PhaseP02HardenedCoreTest.php` (`auth()->forgetGuards()` & MCP `allowed_origins`), and `lint-migrations-unique.php` Laravel infrastructure table allowlist.
     - Added `.gitkeep` in all 15 canonical `AM-04` module folders so every empty layer directory survives extraction.

3. **`README-FOLDER-NAMING-MAP.md`** — Plain-English map of `core-api`, `app/Core/`, `app/Modules/`, `routes/api.php`, `contract/`, and `haseeb-autos-erp-p0-laravel13/`.
4. **`merge-drive-baselines.ps1`** — Optional 1-click PowerShell helper ONLY if extracting into a brand-new folder instead of overwriting.

*(Delete old `haseeb-autos-erp-p0-laravel13/README-SETUP-WINDOWS.md` if still sitting from P0.1.)*
