# Haseeb Autos ERP — Plugin Security Standards & Permission Tiers PRD

> Version 3.3.5-SOT-Stage5 · Supplement 08 · **Ratified Dec 18, 2026 (`AM-58`, `E-07`: UNVERIFIED plugins strictly read-only for first 12 months)**

---

## Document control

| Field | Value |
| --- | --- |
| Document | Plugin Security Standards: Trust Tiers, Permission Scopes, Sandboxing, Verification Pipeline |
| Requirement IDs | `PRD-PLS-001` … `PRD-PLS-010` |
| Status | Ratified (Stage 5 Expert Alignment) — extends `FRZ-21` (declarative plugin.json + 4-stage lifecycle) and `D-39` (no arbitrary code execution) |
| Date | 2026-12-11 (Ratified 2026-12-18) |
| Traceability | Expert Panel Area 4 (Security & Plugin Architecture) → `ADR-025` → `FRZ-31`; composition invariants per `ADR-008/009` |
| Audience | platform engineers, security reviewer, future marketplace operators |

## 1. Problem statement

A public marketplace invites third-party code into a system that holds multi-tenant financial data. The existing controls (signed manifests, scoped tokens, namespaced data, no PHP/JS upload) define *what* plugins are; this PRD defines *how much they may do*, enforced twice (API scope + UI sandbox), so unverified plugins are structurally read-only viewers with slot-rendered UI only.

## 2. Trust tiers

| Tier | Meaning | Default scopes | UI |
| --- | --- | --- | --- |
| **VERIFIED** | identified vendor, Ed25519-signed release, marketplace security review passed | read + approved write scopes | badge + scope list visible |
| **UNVERIFIED** | community plugin | **read-only scopes only** (locked first 12 months per E-07); no write scopes | "Unverified" badge, read-only notice |

## 3. Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| PRD-PLS-001 | Enumerated permission scopes (`catalogue:read`, `inventory:read`, `orders:read`, `orders:write`, `customers:read`, `reports:read`, …) — least privilege; consent UI lists every scope in plain Urdu/English at install | P0 |
| PRD-PLS-002 | Scope enforcement is dual-layer: API bearer-token scope check **and** API resource-layer filtering (server-side, D-93-aligned) — a client-side check alone is never trusted | P0 |
| PRD-PLS-003 | **No `execute` scope for web plugins**: no `eval`, no `new Function`, no dynamic imports outside the bundler manifest — enforced by CI lint on plugin bundles and rejected at install | P0 |
| PRD-PLS-004 | Optional server-side plugin workers run in isolated queue processes with CPU/memory/time caps; no direct DB credentials (internal SDK service calls only, tenant-scoped) | P0 |
| PRD-PLS-005 | UI integration is slots-only: declarative `should_render` slots render in a sandboxed iframe (`allow-scripts allow-forms`, strict CSP) over a typed postMessage RPC bridge; core DOM mutation, top-level navigation and arbitrary styling are impossible | P0 |
| PRD-PLS-006 | Data isolation: `plg_<appId>_*` Dexie namespaces + server-side key prefixes; cross-namespace access requires an explicit, auditable grant; `purge_data` deletes plugin namespaces only (FRZ-21/D-103 invariants hold) | P0 |
| PRD-PLS-007 | Verification pipeline: signature verify → manifest lint (CI) → sandbox smoke tests → human security review (write scopes) → signed release; a signed **revocation list** is checked at boot; revoked = disabled (not uninstalled) | P0 |
| PRD-PLS-008 | Every plugin API call is logged (`plg_appId`, scope, resource, result) and visible to the Admin per plugin ("what did this plugin read/write?") | P0 |
| PRD-PLS-009 | Malicious-plugin test suite (CI): stolen-token cross-tenant read, namespace escape, DOM mutation attempt, direct fetch with forged scope → all denied **and** logged with alert | P0 |
| PRD-PLS-010 | Marketplace listing page shows tier badge, scope list, verification date and signer identity | P1 |

## 4. Acceptance criteria

1. An UNVERIFIED plugin with only `catalogue:read` cannot create an order even with a forged UI state; the write attempt is rejected server-side and logged.
2. A plugin bundle containing `eval` or a dynamic import is rejected in CI before signing.
3. The revocation of a signed release disables the plugin at next boot without data loss; uninstall remains non-destructive (unsynced offline transactions preserved).
4. The sandboxed iframe cannot reach `window.top`, cannot navigate the host, and cannot read core Dexie stores.

## 5. Open Owner decisions

- Marketplace review SLA and reviewer identity (internal vs contracted security review).
- UNVERIFIED plugins write scopes: **Ratified `E-07` — strictly read-only for first 12 months**.

## 6. Research citations (verified 2026-12-11)

shopify.dev Admin UI Extensions (declarative extension API surface; host-controlled mounting) · Shopify community documentation on the remote-DOM sandbox (arbitrary CSS/DOM stripped) · OWASP iframe-sandbox/CSP guidance.
