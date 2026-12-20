# Document Metadata
Document ID: DOC-ARC-005
Title: Multi-Profile Deployment & Continuity Strategy (Shared Hosting, Linux VPS & Continuity Fallback)
Category: Architecture & Technical Alignment
Owner: Lead DevOps & Infrastructure Architect
Status: Active
Version: 4.0.0
Created Date: 2026-04-12
Last Updated: 2026-11-21
Related Documents: DOC-ADR-001, DOC-ADR-002, DOC-ADR-003, DOC-ARC-006

---

# Multi-Profile Deployment & Continuity Strategy (`v3.2-SOT`)

## 1. Production URL Routing & Server Rewrite Architecture (`ADR-003` v5.0)

In all production deployment profiles (Profile 1 Apache/LiteSpeed `.htaccess` on Shared Hosting; Profile 2 Caddy/Nginx reverse proxy on Linux VPS), the web server routes clean production URLs directly to the static Vite `8` surface builds while forwarding `/api/v1/*` to the root Laravel `13.x` kernel:

- **`/app/*` & `/admin/*`** → Main Enterprise ERP & Platform Governance SPA
- **`/pos/*`** → Counter POS & Cashier Terminal SPA
- **`/field/*`**, **`/wh/*`**, **`/shop/*`**, **`/supplier/*`**, **`/driver/*`**, **`/msg/*`**, **`/ext/*`** → Dedicated role surfaces (`Doc 03 Part 2.1`)
- **`/m/*` & `/apps/*`** → Dedicated Internal Mobile ERP, Isolated `/m/shop` B2B Portal, and Independent App Launchers
- **`/api/v1/*`** → **Laravel `13.x`** (`PHP 8.4`) `public/index.php` front controller (`TenantScopeMiddleware` reading `X-Business-Id` & `X-Branch-Id`, single **OpenAPI `3.1.0`** contract with `598` operations across `476` paths)

> **Unified Clean URL Routing (`ADR-003` v5.0)**: Both dev/preview (`server.ts` SPA fallback) and production deployments (Apache `FallbackResource /index.html` or Caddy/Nginx `try_files $uri $uri/ /index.html`) use identical clean History API URLs. Legacy `#/...` bookmarks automatically upgrade via `window.history.replaceState`.

---

## 2. Authoritative `v3.2-SOT` Deployment Profiles (`D-25`, `D-36`) & Continuity Fallback (`D-33`)

| Deployment Profile | Target Environment | Compute, PHP & Web Server | Database, Queue, Cache, Search & Realtime | Configuration & Security Rules |
| :--- | :--- | :--- | :--- | :--- |
| **Profile 1: Shared Hosting (Initial Production Host)** | **20i / StackCP** (or standard cPanel/Plesk Shared Hosting) | Apache / LiteSpeed + **`PHP 8.4`** (latest patch, `D-09`) running root **Laravel `13.x`** (`/app/Modules/*` — 15 modules) + static Vite `8` builds served from subdirectories | **MariaDB `10.11.19`** (`10.11.19-MariaDB-log`, `InnoDB`, `179` tables scoped by `business_id`); **Database Queue** drained by host `cron`; **Database Cache**; **MySQL FULLTEXT** search; **Conditional Polling** primary realtime transport (SSE where permitted) | `.user.ini` enforces `display_errors=Off`, `zlib.output_compression=Off`, `short_open_tag=Off`; secrets strictly in `.env` & hosting panel (`D-49`, never web installer); Sanctum cookie SPA (`__Host-`, `HttpOnly`, `Secure`, `SameSite=Lax`, `D-15`). |
| **Profile 2: Linux VPS (Docker Compose)** | Managed Linux VPS (DigitalOcean / Hetzner / AWS / Contabo) | **Caddy** reverse proxy + **`PHP-FPM 8.4`** + **Laravel `13.x`** (zero code rewrite from Profile 1) | **MariaDB `10.11`**, **MySQL `8.4 LTS`**, or **PostgreSQL `16`** (all 3 proven in CI, `D-11`, `D-37`); **Redis + Laravel Horizon** (`D-13`); **Redis Cache**; **Meilisearch + Laravel Scout** (`D-18`, AI embeddings `D-20`); **Laravel Reverb** WebSockets for chat (`D-16`) | Containerized compose stack behind Caddy automatic TLS; object storage via local/S3-compatible adapter (`D-29`, no mandatory Google Drive dependency). |
| **Continuity Fallback (`D-33`, Optional)** | Independent **Google Apps Script + Google Sheets** (`/deploy/fallback/`) | Serverless Apps Script webhook behind the platform's fallback-provider interface | Spreadsheet-backed continuity ledger during primary hosting outage | Controlled **writer authority**, **epoch fencing**, and mandatory supervised conflict reconciliation before primary failback (`Doc 02 Part 9`). |
| **Client Wrappers (`D-22`, `D-23`, `D-24`)** | Web PWA + Android/iOS + Windows/macOS | **`vite-plugin-pwa 2.0`** / Workbox + **Capacitor `8.6`** (Android/iOS) + **Tauri `2.12`** (Windows/macOS) | **Dexie `4`** over IndexedDB on web/PWA; **SQLite** inside native wrappers (`D-07`) with authored outbox + change feed (`D-08`) | Same Vite `8` surface bundles; native hardware (barcode scanner, thermal printer, cash drawer) behind adapters with browser fallbacks (`Doc 03 §0.15`). |

---

## 3. Three-Engine Database Portability CI Gate (`D-11`, `D-37`)

Per `02-Backend-PRD` (`§0.7`, `D-11`, `D-37`), every migration in `/database/migrations/` and every Pest `4` repository test must pass in CI across all three engines:
1. **MariaDB `10.11`** (Shared hosting baseline: `10.11.19-MariaDB-log`)
2. **MySQL `8.4 LTS`**
3. **PostgreSQL `16`**

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-12` | Lead DevOps Architect | Initial `DEPLOYMENT_STRATEGY.md` created in root. |
| `2.0.0` | `2026-04-12` | Lead DevOps Architect | Migrated to `DOCS/02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md`. |
| `3.0.0` | `2026-04-12` | Lead DevOps Architect | Added Production Thinking Rule URL rewrite table (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`). |
| `4.0.0` | `2026-11-21` | Principal Architect | Reconciled completely against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): replaced `PHP 8.3+`/`Laravel 12`/`backend/laravel/`/`/api/b2b/v1/*` with **Profile 1 Shared Hosting (`20i/StackCP`, PHP `8.4`, Laravel `13.x`, MariaDB `10.11.19`)**, **Profile 2 Linux VPS (Docker Compose + Caddy + Redis/Horizon + Meilisearch + Reverb)**, **3-Engine CI Portability**, **Optional Google Fallback (`D-33`)**, and **Capacitor `8.6` / Tauri `2.12`**. |
