# Haseeb Autos ERP — Phase P0.2 Audit-Hardened Laravel 13 Core Engine (`v5.0.2-FINAL-SOT`)

## Honest Scope Statement (`R-23`)
This exact folder (`haseeb-autos-erp-p0-laravel13/`) is the **merged Phase P0.1 + P0.2 Production Core Engine Kernel** — strictly Layer 1 foundation, security, multi-tenancy, Sanctum auth, offline device PATs (`AM-39`), `SCR-API-MCP-KEYS`, MCP Origin Guard (`403`), `/mcp/client/{clientUlid}`, DB-backed `mcp_tool_catalog`, wired `McpPinVerificationService`, truly hash-chained `audit_events` + `erp:audit:verify-chain`, Transactional Outbox Drainer (`erp:outbox:process`) + HMAC webhooks + `dead_letter_events`, 7-Level Settings API + `AM-03` Config Trace, `AM-40` Offline Sync Partial-Pause Quarantine API, `AM-42` Hamilton Rounding `MoneyDecimal`, `AM-26` `StockLockService`, `AM-52` Super Ghost Zero-Enum `404` + WORM Audit, 15-Module Deptrac, and **17 combined Pest 4 Feature tests + Arch tests** (`PhaseP0CoreEngineTest.php` + `PhaseP02HardenedCoreTest.php`).

* **Bugs Caught & Fixed in This Unified Overwrite Build (`v5.0.2`):**
  1. Added `business_id` scope to `McpPinVerificationService` `mcp_tool_hash_pins` update so `lint-tenant-queries.php` passes 100%.
  2. Added `App\Http\Middleware\AuthenticateSanctumOrApiKey` so `/v1/api-clients`, `/v1/settings`, `/v1/config-trace`, and `/v1/sync/*` cleanly accept BOTH Sanctum sessions/Bearer tokens AND scoped `hbc_*` API keys (and return `401` to anonymous callers).
  3. Moved canonical SHA-256 hashing into `App\Core\Security\CanonicalSchemaHasher` so `ModuleIntegrations -> Core` and `App\Mcp -> Core` have **zero Deptrac cross-layer violations**.
* **What Is NOT Yet Implemented (Phases P1–P9):** React 19 Frontend/PWA/Mobile apps (P1), ERP Business Modules (Catalogue/POS/Inventory/Purchasing/GRN/Van/Accounting in P2–P5), Hybrid RAG Vector Search & LiveKit Voice/OCR runtime (P7), and Commercial Agent Studio UI (P8).

---

## Run on Windows 11 / WSL WITHOUT Docker (Shared-Hosting-First Profile 1)
*(Note: `Dockerfile` and `docker-compose.yml` are preserved strictly as optional local CI-matrix / future VPS helpers — NOT required for Profile 1 PHP hosting or Windows Laragon/WSL!)*

```powershell
# 1. Fresh Laravel 13 skeleton (PHP 8.4 + Composer 2)
composer create-project laravel/laravel haseeb-autos-erp "^13.0"
cd haseeb-autos-erp

# 2. Copy contents of THIS folder (haseeb-autos-erp-p0-laravel13/) over haseeb-autos-erp
# 3. Install dependencies (Scramble ^0.13, laravel/mcp, sanctum, pest 4, deptrac)
composer update

# 4. Copy .env.example -> .env and set local MariaDB (WSL/Laragon/XAMPP) or PostgreSQL credentials
#    (Zero Docker, zero Redis needed on Profile 1!)
copy .env.example .env
php artisan key:generate

# 5. Run ALL CI gates + fresh migrate/seed + Pest 4 suite!
php tools/scripts/lint-migrations-unique.php
php tools/scripts/lint-tenant-queries.php
php artisan migrate:fresh --seed
vendor/bin/pest
php artisan erp:audit:verify-chain 1
php artisan erp:outbox:process
```
