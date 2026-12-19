# Where Is the `api/` Folder? — Core Engine, `core-api`, & Naming Map (`v5.0.3-FINAL-SOT`)

This quick reference eliminates all naming confusion across our **PRDs**, **architecture diagrams**, and **Laravel 13 code folder**:

| Term You See in Docs / Chat | Exact Folder / Path on Disk | Plain-English Meaning |
| :--- | :--- | :--- |
| **`core-api` / Backend API / Server** | **`haseeb-autos-erp-p0-laravel13/`** *(the whole Laravel 13 project — overlays onto a fresh `laravel/laravel "^13.0"` repo)* | There is **no separate folder named `api/`** in Laravel 13. The entire Laravel app **IS** our API server (served at `https://api.haseebautos.com/v1/*`). |
| **Core Engine (`Ring 1` Kernel)** | **`app/Core/`** | **Yes — `app/Core/` IS the Core Engine!** It holds the immutable, non-business infrastructure shared by every module: `ApiEnvelope`, `MoneyDecimal` (`AM-05`), `TenantDb` + `BelongsToTenant`, `AccessPolicyEvaluator`, `FieldMasker` (`D-93`), `SequenceGeneratorService`, `AuditLogger` (SHA-256 hash-chained), `OutboxPublisher` + `OutboxDrainerService`, and `CanonicalSchemaHasher`. |
| **API Entry / Routes (`/api/v1/*`)** | **`routes/api.php`** *(index comment)* + **`app/Modules/{Module}/routes.php`** *(actual routes!)* | Per **`AM-20`**, we intentionally do **NOT** dump 660 endpoints into one giant `routes/api.php` or `app/Http/Controllers/`. `App\Providers\ModulesServiceProvider` auto-mounts every module's `routes.php` under **`/api/v1/*`** automatically! |
| **15 Canonical Business Modules (`AM-04`)** | **`app/Modules/Identity/` … `app/Modules/Vendor/`** | Each of the 15 modules owns its own `Http/Controllers/`, `Http/Requests/`, `Http/Resources/`, `Actions/`, `Services/`, `Models/`, `Contracts/`, `Data/`, `Policies/`, `Events/`, `Tests/`, and `routes.php`. |
| **Cross-Cutting API Middleware** | **`app/Http/Middleware/`** | Shared guards only: `PropagateUlidTrace`, `ResolveLocaleAndDisplayMode`, `AuthenticateSanctumOrApiKey`, `AuthenticateApiClientKey`, `ResolveTenantContext`, `EnforceIdempotencyKey`, `EnsureShopSessionOpen` (`423`), `ValidateMcpOrigin` (`403`), `EnsureMcpClientMatchesRoute` (`403`). |
| **MCP Endpoints (`/mcp/*` & `stdio`)** | **`routes/ai.php`** + **`app/Mcp/`** | Thin `laravel/mcp` adapters (`/mcp/erp`, `/mcp/client/{clientUlid}`, and offline `stdio` `erp-local`). Zero raw SQL inside `app/Mcp/`. |
| **Super Ghost Owner Plane (Isolated)** | **`routes/ghost.php`** + **`app/SuperGhost/`** | Completely isolated from tenant modules; `OFF` by default (`SUPER_GHOST_ENABLED=false`) with byte-identical `404` masking. |
| **API Contract Specs (OpenAPI 3.1 / MCP)** | **`Haseeb-Autos-ERP-v5.0-FINAL-SOT-COMPLETE/contract/`** | Documentation & generated contracts: `openapi/`, `mcp/`, `events/`, `developer-handoff/` (note: Scramble exports live `contract/openapi/openapi-v1.yaml` via `composer openapi:export`). |
| **Frontend Client Apps (Future Phase P1)** | **`apps/*`** *(single React 19 + Vite 8 codebase)* | Not in this P0 backend starter yet — will talk strictly to `/api/v1/*` on `haseeb-autos-erp-p0-laravel13/`. |

### Why Did Earlier Docs Mention Different Names?
* **`01-laravel-13-core-monolith/`** -> the reference boilerplate preview inside `Haseeb-Autos-ERP-v5.0-FINAL-SOT-COMPLETE/boilerplates/`.
* **`core-api`** -> architectural shorthand in the roadmap/diagrams for the **Laravel 13 backend project** (`haseeb-autos-erp-p0-laravel13/`).
* **`haseeb-autos-erp-p0-laravel13/`** -> the actual working **Phase P0.1 + P0.2 Laravel 13 API project folder** on your disk (kept identical so overwriting never makes duplicate folders).
* **`04-API-AND-MCP-CONTRACTS/`** -> old v5.0 Master Blueprint folder name; in the unified `v5.0-FINAL-SOT` 10-pillar tree, it lives at **`contract/`**.
