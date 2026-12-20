# Haseeb Autos ERP — Phase P0.1 Laravel 13 Core Engine Starter (`v5.0-FINAL-SOT`)

## What Is Included in This Phase P0.1 Production Starter Package
1. **100% SOT-Compliant Architecture:**
   - **15 Canonical `AM-04` Modules** (`app/Modules/Identity` .. `app/Modules/Vendor`) with per-module `Http/` (`AM-20`).
   - **Core Engine Kernel (`app/Core/`):** `ApiEnvelope`, `MoneyDecimal` (`AM-05`), `BelongsToTenant` (`AM-28`/`AM-38`), `FieldMasker` (`D-93`), `AccessPolicyEvaluator`, `SequenceGeneratorService`, `AuditLogger` (`AM-27`), `OutboxPublisher` (`AM-44`).
   - **Cross-Cutting Middleware (`app/Http/Middleware/`):** `PropagateUlidTrace`, `ResolveTenantContext` (`AM-16` Octane-safe), `EnforceIdempotencyKey` (`AM-25` INSERT-first), `EnsureShopSessionOpen` (`HTTP 423`), `AuthenticateApiClientKey` (`AM-53`), `ResolveLocaleAndDisplayMode`.
   - **Working Phase P0.1 Modules:**
     - `Platform`: `/api/v1/health`, `/api/v1/locales/{en|ur|ur-Latn}/bundle` (with ETag/304), `SaasEntitlementService` (Module #1 `SaaS-Control`).
     - `Identity`: **`SCR-API-MCP-KEYS`** (`/api/v1/api-clients`, issue/list/revoke + Claude Desktop & Cursor MCP config generator).
     - `Inventory`: `StockLockService` (`AM-26` canonical ascending locks + deadlock retry).
   - **Dual-Role Stateless MCP (`app/Mcp/*`, `routes/ai.php`):** `ErpOperationalServer`, `DiscoverToolsTool`, `McpSchemaHashPinService` (SHA-256 anti-rug-pull), and offline POS `stdio` registration.
   - **Isolated Super Ghost Skeleton (`app/SuperGhost/*`, `routes/ghost.php`):** `ZeroEnumeration404Middleware` (OFF by default).
   - **3 ANSI-Portable Migrations + Seeder:** Explicit `utf8mb4_unicode_ci` (`AM-23`), composite tenant UKs (`AM-38`), zero SQL `ENUM`, `DECIMAL(18,4)` money (`AM-05`), `device_operator_verifiers` (`AM-39`), `sync_outbox_quarantine` (`AM-40`), `channel_intake_queue` (`PRD-ISL-001`).
   - **Automated CI Gates:** `docker-compose.yml` (MariaDB 11.8 + MySQL 8.4 + PostgreSQL 16 + Redis), `.github/workflows/ci-p0-gates.yml`, `deptrac.yaml`, `tools/scripts/lint-migrations-unique.php`, and Pest 4 Arch + Feature tests.

---

## 5-Minute Setup on Windows 11 (Overlay onto Fresh Laravel 13 Skeleton)

Because Composer creates Laravel's framework bootstrap files (`artisan`, `public/index.php`, `bootstrap/app.php`), run these 5 commands in PowerShell:

```powershell
# 1. Create a fresh Laravel 13 project
composer create-project laravel/laravel haseeb-autos-erp "^13.0"
cd haseeb-autos-erp

# 2. Extract THIS ZIP directly over the haseeb-autos-erp folder (Replace existing files when asked)

# 3. Install pinned Phase P0 dependencies (laravel/mcp, sanctum, passport, scramble, pest 4, deptrac)
composer update

# 4. Copy .env and start MariaDB 11.8 + Redis via Docker Desktop
copy .env.example .env
docker compose up -d mariadb redis
php artisan key:generate

# 5. Run the AM-38 migration lint, migrate + seed, and execute Pest 4 Arch + Feature tests!
php tools/scripts/lint-migrations-unique.php
php artisan migrate --seed
vendor/bin/pest
```

### Run the Full 3-Engine SQL Portability Matrix Locally (MariaDB 11.8 + MySQL 8.4 + PostgreSQL 16)
```powershell
docker compose --profile ci-matrix up -d
```
