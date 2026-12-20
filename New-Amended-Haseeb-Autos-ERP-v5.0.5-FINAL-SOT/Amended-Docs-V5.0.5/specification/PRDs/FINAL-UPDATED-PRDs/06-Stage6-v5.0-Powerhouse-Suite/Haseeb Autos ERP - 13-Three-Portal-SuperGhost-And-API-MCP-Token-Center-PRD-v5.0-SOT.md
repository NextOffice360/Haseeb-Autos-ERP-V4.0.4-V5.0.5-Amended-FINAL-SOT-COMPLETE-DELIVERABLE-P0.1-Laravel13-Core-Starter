# Haseeb Autos ERP — 3-Portal Security Governance, Owner-Only "Super Ghost" Control Plane & Admin API/MCP Token Center (`SCR-API-MCP-KEYS`) PRD

> **Version:** `5.0.0-FINAL-SOT` · **Stage-6 Supplement 13** · **Status: OWNER RATIFIED (December 18, 2026)**

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document ID** | `PRD-GHOST-KEYS-v5.0-FINAL-SOT` (Supplement 13) |
| **Requirement IDs** | `PRD-GHOST-001` through `PRD-GHOST-005`, `PRD-KEY-001` through `PRD-KEY-004` |
| **Decisions & Amendments** | `D-124`, `D-125`, `AM-52`, `AM-53`, `E-06`, `ADR-029` |
| **Amends / Extends** | `Security-Architecture.md`, `RBAC.md`, `Backend PRD §5, §11`, `Master PRD §7.24, §7.28` |
| **Security Baseline** | **OWASP ASVS 5.0.0 Level 2** · **Sanctum `__Host-` Cookie Core Auth + Offline PAT (`AM-39`)** · **OAuth 2.1 (`RFC 9700`) + OAuth 2.0 (`RFC 9728`/`8707`)** · **FIDO2/WebAuthn + mTLS** |
| **Official Reference URLs** | https://asvs.owasp.org/ · https://laravel.com/docs/sanctum · https://laravel.com/docs/passport · https://datatracker.ietf.org/doc/html/rfc9728 · https://datatracker.ietf.org/doc/html/rfc8707 |
| **Configuration Law** | Every delegated Regular Admin right, API key scope, MCP tool whitelist, IP allowlist, rate limit, session timeout, and kill switch is dynamically managed in GUI without editing code. |

---

## 1. Strict 3-Portal Governance & Isolation Architecture

To protect the platform against both external attackers and insider privilege escalation while empowering day-to-day operations, Haseeb Autos ERP enforces cryptographic and build-level separation across **3 distinct security portals**:

| Portal Tier | Audience & Scope | Build & Routing Boundary | Auth & Session Standard | Visibility & Power Boundaries |
| :--- | :--- | :--- | :--- | :--- |
| **Portal 1 — Operational User Panels** | Cashiers, Storekeepers, Field Salesmen, Delivery Drivers, Support Agents, Shop Customers (`PORTAL-CUSTOMER`), External Vendors (`PORTAL-VENDOR`), SaaS Agent Studio Subscribers | `apps/main`, `apps/pos`, `apps/store`, `apps/warehouse`, `apps/field`, `apps/delivery`, `apps/chat`, `apps/customer`, `apps/vendor`, `apps/agent-studio` | **Laravel Sanctum `__Host-` cookies** (web) + revocable **Device PATs (`AM-39`)** (7-day offline POS/mobile) + OTP/TOTP + `device_operator_verifiers` (PIN) | Strictly scoped to `business_id`, assigned branches/warehouses, and server-side **Field Masking (`D-93`)** stripping `cost_amount`, `profit_margin`, `bank_iban`. |
| **Portal 2 — Delegated Regular Admin Panel** | Tenant Business Admins & Delegated Branch Managers (`/admin/*` inside `WEB-ERP`) | Standard `apps/main` admin routes gated by `ghost_delegations` & Pure-JSON RBAC | Sanctum session + mandatory MFA (TOTP / Passkey) + Step-Up Auth for financial/key/backup writes | Operates ONLY within granular rights explicitly delegated by Owner/Super Ghost. **Physically blind** to Super Ghost origin, URL, routes, platform secrets, other SaaS tenants, and Super Ghost WORM logs. |
| **Portal 3 — Owner-Only "Super Ghost" Control Plane** | Platform Owner (`super_ghost`) **ONLY** | **Completely Separate Isolated Frontend Build (`apps/super-ghost-console/`)** + Isolated Backend (`app/SuperGhost/`, `routes/ghost.php`) on a Private Masked Origin | **FIDO2 / WebAuthn Hardware Passkey** + **mTLS Client Certificate (or Cloudflare Zero-Trust / WireGuard VPN)** + 15-min rotating ephemeral session (Passwords Permanently Disabled!) | Supreme platform customization, multi-tenant SaaS landlord control, Regular Admin permission delegation, Multi-DB & 9-Step Migration cutover authority, Platform PITR Disaster Recovery (`AM-43`), Global AI/MCP/Payment Kill Switches, and Immutable WORM Audit Explorer. |

---

## 2. "Super Ghost" Control Plane — 5-Layer Stealth + Zero-Trust Engineering Spec

**Critical Security Principle:** Relying solely on a secret or obscured URL (*"security by obscurity"*) fails against bundle scraping, DNS logs, and automated scanners. Therefore, **Super Ghost** pairs **Stealth Masking** with **Cryptographic Zero-Trust**:

### Layer 1 — Zero Footprint in All Public, Staff & Regular Admin Builds
* `apps/super-ghost-console/` has its own isolated Vite build and deployment artifact.
* **ZERO** routes, links, strings, icons, API paths, or JS chunks referencing Super Ghost exist in `apps/main`, `apps/pos`, `apps/store`, `apps/customer`, `apps/vendor`, `apps/agent-studio`, or any mobile/desktop wrapper.
* **CI Release Gate (`tools/scripts/super-ghost-leak-scan.mjs`):** Automatically scans compiled JS/HTML bundles of all public/tenant apps on every build and FAILS the release if any Super Ghost route, header name, or string appears.

### Layer 2 — Edge-Enforced Zero-Enumeration `404 Not Found` Masking
* At the reverse-proxy / WAF edge (`deploy/gateway/caddy-super-ghost.conf` / Nginx / Cloudflare Zero-Trust), every request targeting the masked Super Ghost origin or path is evaluated BEFORE hitting Laravel:
  * Missing valid **mTLS Client Certificate** (matching `ghost_principals.mtls_cert_sha256`), OR outside allowed WireGuard/Zero-Trust tunnel, OR missing valid stealth routing token -> Edge immediately serves a **standard, byte-for-byte indistinguishable `404 Not Found`** response with normalized latency.
  * **NEVER returns `401 Unauthorized`, `403 Forbidden`, `302 Redirect`, or a login form** to unauthorized visitors — scanners cannot even confirm the control plane exists.

### Layer 3 — Hardware-Backed Owner Authentication & Offline Recovery
* Even after passing mTLS + Edge Stealth, authentication requires a registered **FIDO2 / WebAuthn Hardware Passkey** (YubiKey / Platform Biometric Hardware Enclave) + optional secondary TOTP.
* Password-only login is **permanently disabled** for `ghost_principals`.
* **Offline Owner Break-Glass Recovery:** During initial setup, Owner enrolls **at least 2 independent hardware passkeys** (Primary + Fire-Safe Backup Key) + encrypted offline recovery kit so the Owner is never permanently locked out if a device is lost.

### Layer 4 — Granular Delegation to Regular Admins (`ghost_delegations`)
* Super Ghost delegates exact, time-bound or standing permissions to Regular Admins per tenant (`business_id`), e.g.:
  * *Admin A (Operations Admin):* Can manage staff, roles, themes, numbering, and catalogue — CANNOT touch DB migrations, API keys, or tenant backups.
  * *Admin B (Integrations Admin):* Can issue scoped `catalog:read` API keys — CANNOT enable external write MCP tools or adjust AI budget ceilings.
* Super Ghost can revoke any delegated Regular Admin right instantaneously (invalidating active admin sessions within 2 seconds).

### Layer 5 — Immutable Hash-Chained WORM Audit (`ghost_audit_worm`) & Emergency Kill Switches
* Every Super Ghost action (delegation change, tenant impersonation with mandatory reason + 30-min auto-expiry, DB cutover, kill-switch flip) writes an append-only SHA-256 hash-chained row into `ghost_audit_worm`.
* **1-Click Global Emergency Kill Switches (`ghost_kill_switches`):** Instantly pause (a) All External MCP Traffic, (b) All AI Agent Executions, (c) All Outbound Marketplace/Webhook Traffic, (d) Specific Compromised Tenant or API Client — without bringing down offline POS trading.

---

## 3. Admin API Key, OAuth 2.1 & MCP Token Center (`SCR-API-MCP-KEYS`)

External apps (`.NET` services, `Node.js` apps, partner mobile apps, Claude Desktop, Cursor, custom MCP clients, Zapier/Make) receive **ZERO access by default** until an Owner or delegated Regular Admin explicitly creates credentials in **`SCR-API-MCP-KEYS`**:

### 3.1 Scoped Key & OAuth 2.1 Client Issuance Workflow
1. **Create Client Form (Tabbed Modal):**
   * **Identity:** Client Name, Description, Target Type (`REST API Client`, `External MCP Client`, `OAuth 2.1 Confidential App`, `Webhook Consumer`, `Plugin Addon`).
   * **Exact Permission Scopes (Checkbox Matrix — Least Privilege):** e.g., `catalog:read`, `inventory:read`, `orders:draft`, `orders:create`, `customers:read`, `rag:query`, `mcp:tools:read`, `mcp:tools:draft`, `webhooks:manage`. (Never allows wildcard `*` on unverified external clients.)
   * **Explicit MCP Tool Whitelist & Virtual Endpoint:** Assigns exact allowed MCP tools (e.g., ONLY `inventory.search_parts` and `commerce.recommend_and_prepare_order`) bound to `/mcp/client/{client_ulid}`.
   * **Network & Abuse Controls:** Rate limit (`req/min` + daily quota), optional CIDR IP Allowlist (`203.x.x.x/32`), allowed `Origin` headers, and mandatory Expiry Date (e.g., 90 / 180 / 365 days).
2. **One-Time Cryptographic Reveal & Hashed Vault:**
   * Generates prefixed key (`hbc_live_...`, `hbc_test_...`, or `hbc_mcp_...`) or OAuth 2.1 `client_secret`.
   * Displayed **exactly once** on creation with 1-click Copy button; stored in `api_clients` strictly as **SHA-256 / Argon2id hash** (plain secret is never persisted or retrievable again).
3. **Plug-and-Play Config Generator (Zero Friction for Developers & AI Hosts):**
   * Immediately outputs copy-ready JSON / `.env` snippets pre-filled with the new client's virtual endpoint, `RFC 9728` metadata URL, and `RFC 8707` resource audience for:
     * **Claude Desktop (`claude_desktop_config.json`)**
     * **Cursor IDE (`.cursor/mcp.json`)**
     * **Generic Streamable HTTP MCP Client**
     * **Laravel / PHP SDK · Node.js / TypeScript SDK · C# / ASP.NET Core SDK**
4. **Live Observability, Zero-Downtime Rotation & Instant Kill:**
   * Real-time per-key ULID request & MCP tool-call log (`api_client_logs`) showing HTTP status, tool invoked, latency, IP, and anomaly spikes.
   * **Dual-Key Overlap Rotation:** Generate new key with configurable 24h/72h grace window so partners rotate credentials with zero downtime.
   * **1-Click Instant Revoke / Kill:** Immediately terminates all access and logs an immutable audit event (`security.api_key.revoked`).

---

## 4. Functional Requirements Register (`PRD-GHOST-001..005` & `PRD-KEY-001..004`)

| ID | Requirement | Priority | Acceptance Verification |
| :--- | :--- | :---: | :--- |
| `PRD-GHOST-001` | Strict 3-Portal separation isolating Operational Users, Delegated Regular Admins, and Owner-Only Super Ghost Control Plane | P0 | Regular Admin account cannot list, inspect, or call any Super Ghost endpoint |
| `PRD-GHOST-002` | Super Ghost ships as an isolated frontend build (`apps/super-ghost-console/`); CI scan proves 0 Super Ghost routes/strings exist in public/tenant bundles | P0 | `super-ghost-leak-scan` CI gate returns 0 matches across all other apps |
| `PRD-GHOST-003` | Unauthorized requests to Super Ghost edge return byte-identical `404 Not Found` (zero `401/403`/login leak) | P0 | Pen-test without mTLS cert receives indistinguishable `404` with identical timing |
| `PRD-GHOST-004` | Super Ghost enforces FIDO2 Hardware Passkey + mTLS/VPN + 15-min rotating session; passwords permanently disabled | P0 | Attempting password auth on `ghost_principals` is impossible / returns `404` |
| `PRD-GHOST-005` | Super Ghost manages Regular Admin granular delegations (`ghost_delegations`), global kill switches (`ghost_kill_switches`), and immutable WORM audit (`ghost_audit_worm`) | P0 | Revoking a Regular Admin delegation blocks action within 2 seconds and writes WORM hash chain |
| `PRD-KEY-001` | `SCR-API-MCP-KEYS` issues scoped API keys & OAuth 2.1 clients with exact scope matrix, MCP tool whitelist, rate limits, IP allowlist & expiry | P0 | External app calling non-whitelisted MCP tool receives `403` |
| `PRD-KEY-002` | Raw API keys/secrets reveal exactly once on creation and store strictly as SHA-256/Argon2id hashes in `api_clients` | P0 | Database inspection confirms zero plaintext keys stored |
| `PRD-KEY-003` | Auto-generates valid plug-and-play JSON/SDK configs for Claude Desktop, Cursor, MCP Clients, Laravel, Node.js & ASP.NET Core | P1 | Pasting generated JSON into MCP Inspector connects & authenticates on first try |
| `PRD-KEY-004` | Provides live ULID per-key logs, zero-downtime overlap rotation, and 1-click instant revocation | P0 | Clicking Revoke causes next API/MCP call to fail with `401` immediately |
