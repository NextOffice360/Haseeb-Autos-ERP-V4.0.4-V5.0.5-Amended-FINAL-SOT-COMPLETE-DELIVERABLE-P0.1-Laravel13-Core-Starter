# Audit Verification Register — Batch 6 (Cross-Check of `ARENA Audit RND — 2026-12-19`)

> **Document ID:** `DOC-GOV-017` · **Version:** `5.0.2-FINAL-SOT` · **Date:** December 19, 2026  
> **Method:** Per Owner's No-Blind-Adoption Rule (`Audit-Verification-Register.md §1`), EVERY claim in the December 19 ARENA Audit RND was verified directly against actual repository files and live official online sources before acceptance or rejection.

---

## 1. Confirmed Findings — 100% FIXED in Phase P0.2 & v5.0.2 Docs

| Audit ID | Claim Verified Against Actual Files | Verdict | Resolution Shipped in Phase P0.2 |
| :--- | :--- | :---: | :--- |
| **`C-1` / `R-1`** | `MCP_ALLOWED_ORIGINS` existed in `config/erp.php` but no middleware enforced `Origin` header validation (MCP `2026-07-28` requires `403` on invalid Origin) | **CONFIRMED** | Added `ValidateMcpOrigin` middleware applied to `/mcp/erp` AND `/mcp/client/{clientUlid}` + Feature test asserting `403`. |
| **`C-2` / `R-2`** | `IssueApiClientKeyAction` emitted `/mcp/client/{ulid}`, while `routes/ai.php` only registered `/mcp/erp` | **CONFIRMED** | Registered `/mcp/client/{clientUlid}` in `routes/ai.php` with `EnsureMcpClientMatchesRoute` + `ValidateMcpOrigin` + Feature test. |
| **`H-1` & `H-2` / `R-4`** | `api_clients` stored `ip_allowlist_json` & `rate_limit_per_min` without enforcement in `AuthenticateApiClientKey` | **CONFIRMED** | Enforced CIDR IP allowlist via Symfony `IpUtils::checkIp()` (`403`) + per-key `RateLimiter` (`429` + `Retry-After`) + Feature tests. |
| **`H-3` / `R-6`** | `AuditLogger` docstring claimed hash-chained audit, but `audit_events` lacked `prev_hash_sha256` & `chain_seq` | **CONFIRMED** | Added `chain_seq` + `prev_hash_sha256` to `audit_events`, chained writes in `AuditLogger::record()`, added `erp:audit:verify-chain` command + tamper-detection test. |
| **`H-4` / `R-5`** | No working Auth/Login/Device-PAT endpoints existed in P0.1, making `/api-clients` unreachable | **CONFIRMED** | Shipped `AuthController` (`/v1/auth/login`, `/v1/me`, `/v1/auth/logout`, `/v1/devices/enroll` + `AM-39` operator PINs) + Sanctum `User` model. |
| **`M-1` / `R-7`** | `OutboxPublisher` inserted `PENDING` rows with no drainer, retry, or dead-letter queue | **CONFIRMED** | Shipped `OutboxDrainerService`, `php artisan erp:outbox:process`, `webhook_endpoints`, `dead_letter_events`, HMAC-SHA256 signing + Feature test. |
| **`M-2` / `R-8`** | `McpSchemaHashPinService` was tested in isolation but not wired to `mcp_tool_hash_pins` | **CONFIRMED** | Shipped `McpPinVerificationService::verifyOrQuarantine()` wired to `mcp_tool_hash_pins` & `mcp_servers_external` (fail-closed auto-quarantine + audit + outbox) + test. |
| **`M-3` / `R-10`** | `config/database_snippet_am23.php` set Postgres `sslmode => prefer` (plaintext downgrade risk) | **CONFIRMED** | Changed default to `env('DB_PGSQL_SSLMODE', 'require')` with local dev note. |
| **`M-4` / `R-9`** | `PropagateUlidTrace` & `ResolveLocaleAndDisplayMode` were not wired to API routes | **CONFIRMED** | Auto-attached to all 15 module route groups in `ModulesServiceProvider` + `bootstrap/app_middleware_snippet.php` + Feature test asserting non-null 26-char `meta.request_ulid`. |
| **`M-5` / `R-3`** | `BelongsToTenant` had zero Eloquent consumers and raw `DB::table()` lacked an automated guard | **CONFIRMED** | Created `BelongsToTenant` Eloquent models (`User`, `ApiClient`, `SettingValue`), `TenantDb::table()` helper (with `A-5` dedicated-DB routing), AND `tools/scripts/lint-tenant-queries.php` CI gate! |
| **`B-2` / `R-8`** | `DiscoverToolsTool` used a hardcoded PHP array + legacy `handle(array)` signature | **CONFIRMED** | Created DB-backed `mcp_tool_catalog` table + `McpToolCatalogService` + updated `DiscoverToolsTool` to official `laravel/mcp` v1.x `Request`/`Response` signature! |
| **`R-11..R-14`, `R-17..R-19`, `R-22`, `R-23`** | Missing `config/cors.php`, pagination, `MoneyDecimal` multiply/divide, Settings API, Scramble `^0.13`, 15-module Deptrac, OpenAPI CI export, Super Ghost enabled test, honest P0.2 scope | **CONFIRMED** | ALL 9 closed in Phase P0.2! |
| **`F-licensing` / `R-12`** | **VERIFIED ONLINE:** `facebook/nllb-200-distilled-600M` is `CC-BY-NC-4.0` (violates our own `LICENSE_AUDIT_GATE`!); `LiveKit turn-detector` uses proprietary LiveKit Model License; `Silero VAD` latest is `v6.2.3`; `Omnilingual ASR` corpus is `CC-BY 4.0`; `RFC 9728/8707` are OAuth 2.0 specs (`OAuth 2.1 = RFC 9700`) | **CONFIRMED (EXCELLENT CATCH!)** | Fixed in `docs-audit-patch/LICENSE-GATE-AND-STACK-PATCH-v5.0.2.md` — NLLB-200 hard-blocked, Apache-2.0 `Qwen3.5` handles offline translation, Apache-2.0 `Namo Turn Detector` + `Silero VAD v6.2.3` (`MIT`) replace proprietary LiveKit turn-detector default! |

---

## 2. Rejected / Hallucinated Auditor Claims (Proved False by Codebase Grep — Zero Blind Adoption)

| Audit Claim | Forensic Evidence in Actual `haseeb-autos-erp-p0-laravel13/` | Verdict |
| :--- | :--- | :---: |
| `config/mcp.php` & `SM_LOG_LEVEL` (`C-1`, `B-6`) | File `config/mcp.php` does not exist (0 hits for `SM_LOG_LEVEL`). Config lives in `config/erp.php`. | **REJECTED (Auditor Hallucination)** |
| `06-CONTRACTS/02-MCP-Contract` says *"Origin rules apply to hosted deployments only"* (`C-1`, `B-5`) | File does not exist; our actual `contract/mcp/02-MCP-...md` and Supplement 09 (`PRD-MCP-006`) explicitly mandate Origin validation on all HTTP MCP requests. | **REJECTED (Misattributed)** |
| `StoreAudit` no-op controller (`L-3`), `SideEffects` interface (`L-2`), `SettingsValue::getBool/getInt` (`E-6`), `ProbeNetworkTool`, `GetAuthContextTool`, `SuperGhostArchitectureTest`, `McpServer::server()` | **0 grep hits across all 60 files** — none of these classes/files existed in our codebase. | **REJECTED (Auditor Hallucination)** |
| `ResolveTenantContext` trusts `x-business-id` header (`E-2`, `R-5`) | **0 hits for `x-business-id`** — our `ResolveTenantContext.php` strictly resolves `business_id` from authenticated `$request->user()` or `api_client.business_id` and NEVER trusts client tenant headers. | **REJECTED (Factually False)** |
| Missing tables named `mcp_tool_inventory` / `mcp_schema_pins` (`B-3`) and `api_client_keys` / `revoked_api_client_keys` (`H-1`, `E-4`) | Our actual tables are `mcp_tool_hash_pins` and `api_clients` (already in Migration #3). Added `mcp_tool_catalog` in P0.2 for data-driven tool discovery. | **REJECTED (Wrong Table Names)** |
| Module names `api_client_center`, `audit`, `system_settings`, `accounts`, `workshop`, `fleet`, `aftersales` (`A-1`) | Our actual 15 modules follow exact `AM-04` canonical names (`Identity..Vendor`). | **REJECTED (Wrong Module List)** |
