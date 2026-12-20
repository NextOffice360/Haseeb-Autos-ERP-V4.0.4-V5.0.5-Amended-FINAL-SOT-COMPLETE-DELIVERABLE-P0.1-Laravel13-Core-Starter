# Multi-Tenant SaaS Activation & Scaling Roadmap (`DOCS/02-ARCHITECTURE/SAAS_ACTIVATION_ROADMAP.md`)

Document ID: ARCH-006
Version: 3.7.0
Status: Approved & Active
Owner: Product Governance & Chief Enterprise Architect
Created: 2026-11-15
Last Updated: 2026-11-21
Last Modified By: Enterprise Architecture & Governance Engine
Category: 02-ARCHITECTURE / SaaS Strategy
Source of Truth: `01-Master-PRD` (§2.4, §2.5, §7.35, `D-35`, `A-02`), `02-Backend-PRD` (§2.1, §2.4, §4.2), `04-Implementation-Specification` (`Phase P8`)
Related Documents: `DOCS/03-ADR/ADR-002.md`, `DOCS/09-AUDITS/MULTITENANCY_AUDIT.md`, `DOCS/02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md`

---

## 1. The "One Product, Three Operating Modes" Principle (`D-35`)

Per `01-Master-PRD` Part 2.4 (lines 728–760), the platform is engineered as a **single unified codebase with zero forks**, controlled by `TENANCY_MODE` in `/config/tenancy.php`:

1. **Mode 1: `single_tenant_multi_branch` (Phase 1 Default per `A-02`):**
   - Self-hosted by a single business owner across multiple branches and warehouses (`business_id = 1`).
   - Subscription billing gates remain invisible/non-blocking.
2. **Mode 2: `multi_tenant_saas` (Phase 3 Pure SaaS):**
   - Multiple independent customer businesses hosted on a shared deployment, isolated by `business_id`, governed by data-driven subscription plans, resource quotas (`quota.exceeded`), and white-label custom domains.
3. **Mode 3: `hybrid` (Owner + Paying Tenants):**
   - The platform owner's own multi-branch trading business (`business_id = 1`) operates alongside external paying SaaS tenants (`business_id = 2..N`) on the same deployment.

---

## 2. Phased Architecture & Infrastructure Evolution Roadmap

### Phase 1 — Profile 1 Shared Hosting: Laravel `13.x` Modular Monolith + MariaDB `10.11.19` (`single_tenant_multi_branch`)
- **Target Host (`v3.2-SOT` Profile 1):** Standard Shared PHP Hosting (`20i/StackCP` — Apache/LiteSpeed + **PHP `8.4`** + **Laravel `13.x`** + **MariaDB `10.11.19`**, no Redis, `.user.ini` with `display_errors=Off` & `short_open_tag=Off`, DB queue drained via 1-minute cron, DB cache, MySQL FULLTEXT search, conditional polling / SSE where permitted with `zlib.output_compression=Off`).
- **Database Model & Portability (`D-11`, `D-35`, `D-37`):** Shared Database / Shared Schema with `business_id BIGINT UNSIGNED NOT NULL` indexed on all `179` tables (`/database/migrations/*`), verified via 3-engine CI portability across **MariaDB `10.11`**, **MySQL `8.4 LTS`**, and **PostgreSQL `16`**.
- **Frontend Asset Integration (`Doc 03 §0.7`):** The **React `19` + TypeScript `5.9`+ + Vite `8` + Tailwind `4.3` + TanStack Router `1.x`/Query `5`/Table `v9` + Dexie `4`/SQLite** SPA (`src/**`) compiles to static assets (`dist/`) served by Laravel with zero frontend rewrite.
- **Optional Outage Continuity (`D-33`):** Independent **Google Apps Script + Google Sheets** fallback (`/deploy/fallback/`) with writer authority & epoch fencing for disaster survival.

### Phase 2 — Profile 2 Linux VPS: Docker Compose + Caddy + Redis/Horizon + Meilisearch + Reverb
- **Target Host (`v3.2-SOT` Profile 2):** Linux VPS running **Docker Compose behind Caddy** (`PHP-FPM 8.4` + **Laravel `13.x`** + **MariaDB `10.11.19`** / MySQL `8.4 LTS` / PostgreSQL `16` + **Redis + Laravel Horizon** + **Meilisearch + Laravel Scout (`D-18`, `D-20`)** + **Laravel Reverb (`D-16`)**).
- **Zero-Rewrite Upgrade (`01-Master-PRD §2.5`):** Switching `.env` `CACHE_STORE=redis`, `QUEUE_CONNECTION=redis`, `SCOUT_DRIVER=meilisearch`, and `BROADCAST_CONNECTION=reverb` upgrades FBR fiscalization retries, WhatsApp dispatches, full-text part/fitment search, and real-time POS/inventory sync with zero codebase changes.

### Phase 3 — Multi-Tenant SaaS Activation (`Phase P8`)
- **Switch Activation:** Set `TENANCY_MODE=multi_tenant_saas` or `hybrid` in `.env` with server-side `quota.exceeded` gates, ACME TLS via Caddy, and Super-Admin provisioning.
- **Architectural Discipline:** All transactional ERP state, accounting ledgers, stock movements, and API contracts (`/api/v1/*`, OpenAPI `3.1.0`) remain strictly inside the **Laravel `13.x` 15-module Modular Monolith** (`/app/Modules/*`); `server.ts` is never deployed to production.

---

## 3. SaaS Capability Registry & Implementation Status

| Capability ID | Source | Date | Status | Priority | Affected Screens | Related Modules | Current Implementation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`SAAS-001`** | `02-Backend-PRD §2.1 & §2.4` | 2026-11-15 | **Approved** | `P0` | Backend Schema & Middleware | `MOD-PLATFORM` | **Remediated in Code:** `config/tenancy.php`, `TenantScopeMiddleware.php`, and migrations standardized on `business_id` and `X-Business-Id`. |
| **`SAAS-002`** | `01-Master-PRD §7.31` (`FR-SET-09`) | 2026-11-15 | **Approved** | `P0` | `/app/onboarding` (`SCR-ONBOARD`) | `MOD-PLATFORM` | **Implemented in Frontend:** 6-step `OnboardingWizardView.tsx` mounted at `/onboarding` and `/app/onboarding`. |
| **`SAAS-003`** | `01-Master-PRD §2.4` (`PRD-SUB-001`) | 2026-11-14 | **Approved** | `P1` | `/admin/whitelabel` (`SCR-WHITELABEL`) | `MOD-PLATFORM` | **UI Implemented (`SaasAndWhiteLabelView`):** Plan tiers (`Starter`, `Growth`, `Enterprise`, `Custom OEM`) & quota bars built; backend `quota.exceeded` gate scheduled for Phase 3. |
| **`SAAS-004`** | `01-Master-PRD §7.35.4` (`PRD-WL-001`) | 2026-11-14 | **Approved** | `P1` | `/admin/whitelabel`, `/admin/themes` | `MOD-PLATFORM` | **UI Implemented:** Brand name, colors, logo text, custom login banner, and 4 runtime theme packages (`Atlas`, `Aurora`, `Bazaar`, `Classic Pro`). |
| **`SAAS-005`** | `01-Master-PRD §7.35.3` (`PRD-DOM-001`) | 2026-11-14 | **Approved** | `P2` | `/admin/whitelabel`, `/admin/settings` | `MOD-PLATFORM` | **UI Implemented; DNS/ACME Backend Scheduled for Phase 3:** Subdomain & custom CNAME configuration UI active; live Let's Encrypt ACME verification scheduled for Phase 3 VPS. |
| **`SAAS-006`** | `01-Master-PRD §2.4` (Graceful Downgrade) | 2026-11-15 | **Planned (Phase 3)** | `P2` | `/admin/whitelabel` | `MOD-PLATFORM` | **Scheduled for Phase 3:** Automated transition to read-only mode on non-payment after grace period with 100% data export preserved. |
| **`SAAS-007`** | Owner Governance Review | 2026-11-15 | **Future Candidate (Phase 3)** | `P2` | `/admin/tenants` *(Future Super-Admin Console)* | `MOD-PLATFORM` | **Scheduled for Phase 3:** Cross-tenant Super-Admin directory to list, provision, suspend, and monitor multiple tenant organizations (`business_id = 1..N`). |

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-15 | 3.5.0 | Initial creation of `/SAAS_ACTIVATION_ROADMAP.md`. |
| 2026-11-15 | 3.6.0 | Migrated to `DOCS/02-ARCHITECTURE/SAAS_ACTIVATION_ROADMAP.md` with Rule 4 provenance, Rule 5 metadata header, and Rule 6 revision history. |
| 2026-11-21 | 3.7.0 | Reconciled against `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`): aligned Profile 1 (`20i/StackCP`, PHP `8.4`, Laravel `13.x`, MariaDB `10.11.19`), Profile 2 (Linux VPS Docker Compose + Caddy + Redis/Horizon + Meilisearch + Reverb), 3-engine CI portability, and `D-33` Continuity Fallback. |
