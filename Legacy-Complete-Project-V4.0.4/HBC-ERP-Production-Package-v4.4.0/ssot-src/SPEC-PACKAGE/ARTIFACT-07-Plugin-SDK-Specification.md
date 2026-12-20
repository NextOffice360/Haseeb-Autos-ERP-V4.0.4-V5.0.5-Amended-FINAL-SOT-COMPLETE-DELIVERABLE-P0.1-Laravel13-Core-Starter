# ARTIFACT 07 — Plugin SDK Specification

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 07 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- "openapi-typescript generates strongly-typed…" → superseded by FRZ-07: @hey-api/openapi-ts (openapi-typescript officially in maintenance mode, issue #2874).
- Plugin trust tiers VERIFIED/UNVERIFIED + read-only default + no-execute lint now mandatory per FRZ-31/PRD-PLS-001 (supersedes the single-tier read of RAW-28).

---

ARTIFACT 07: PLUGIN SDK SPECIFICATION
7.1 Declarative Plugin Manifest (plugin.json)
Every internal optional module, Country Pack (e.g., Pakistan FBR/PRA/KPRA/SRB), Industry Pack (e.g., Haseeb Autos Auto-Parts), external marketplace connector, and third-party addon registers via a signed plugin.json manifest:

JSON
{
  "plugin_id": "hbc.pack.pakistan-fiscal",
  "name": "Pakistan Multi-Authority Fiscal Pack (FBR / PRA / KPRA / SRB)",
  "version": "1.2.0",
  "type": "country_pack",
  "min_core_version": "3.3.5",
  "author": "Haseeb Autos Platform Team",
  "signature_ed25519": "base64:...",
  "required_permissions": ["finance.tax.configure", "sales.invoices.read"],
  "api_token_scopes": ["fiscal:write", "invoices:read"],
  "events_subscribed": ["SaleCompleted", "RmaCompleted"],
  "events_emitted": ["FiscalInvoiceCleared", "FiscalInvoiceRejected"],
  "dexie_namespace": "plg_pk_fiscal_",
  "ui_slots": [
    {
      "slot_id": "pos.receipt.footer",
      "component": "FbrQrFooterBlock",
      "should_render": { "policy": "tax.fbr_enabled == true" }
    },
    {
      "slot_id": "settings.tax.tabs",
      "component": "PakistanTaxAuthoritiesTab",
      "should_render": { "permission": "finance.tax.configure" }
    }
  ],
  "settings_schema": {
    "type": "object",
    "properties": {
      "authority": { "type": "string", "enum": ["FBR", "PRA", "KPRA", "SRB"] },
      "pos_id": { "type": "string" },
      "pct_default": { "type": "string" },
      "offline_max_hours": { "type": "integer", "default": 24 }
    }
  }
}
7.2 4-Stage Non-Destructive Plugin Lifecycle & Security Sandbox
Install (POST /api/v1/plugins/install): Verifies Ed25519 bundle signature, checks min_core_version & SaaS plan entitlements, provisions App ID + scoped hbc_live_* Bearer token (shown once, stored SHA-256 hashed) + HMAC-SHA256 webhook secret, runs isolated plugin migrations (plg_* tables), and registers UI slots.

Disable (POST /api/v1/plugins/{id}/disable): Immediately revokes active routes, UI slots, and webhook subscriptions while 100% preserving all historical transactions, invoices, and ledgers (D-103).

Uninstall (DELETE /api/v1/plugins/{id}): Removes runtime registration and tokens while retaining archived business data for 7-year compliance.

Purge Data (Owner Step-Up Only): Explicitly drops plg_* isolated tables only after 2FA Owner confirmation and pre-purge AES-256 backup snapshot.

Zero Arbitrary Code Execution (D-39): Admin GUI plugins render strictly from declarative settings_schema, JSON workflow rules, and pre-compiled signed UI slot bundles—no eval() or raw PHP injection.

7.3 Official TypeScript Client & Plugin SDK (packages/api-client & packages/plugin-sdk)
Auto-Generated OpenAPI Client: **`@hey-api/openapi-ts`** (Stage-5 correction per FRZ-07; the RAW-28 text cited `openapi-typescript`, which is officially in maintenance mode — issue #2874) generates strongly-typed fetch/TanStack Query hooks (+ Zod validation plugins) from Laravel Scramble's OpenAPI 3.1.0 schema in CI.

Plugin SDK Primitives: Exports defineHbcPlugin(), useHbcSlotContext(), useHbcPolicy(), createPluginDexieStore('plg_<appId>_'), and verifyHbcWebhookSignature(rawBody, header, secret).
