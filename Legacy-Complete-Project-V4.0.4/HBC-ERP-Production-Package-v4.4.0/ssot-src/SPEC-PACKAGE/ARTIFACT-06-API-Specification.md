# ARTIFACT 06 — API Specification (OpenAPI 3.1.0)

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 06 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- Base URL api.haseebautos.com is the canonical-domain pattern of ADR-003 URL topology; DNS registration remains an Owner action (STAGE5 plan §5).
- Stage-5 endpoints added to the contract: POST /api/v1/integrations/{provider}/webhook + intake decision/replay APIs (PRD-ISL-001); device capability APIs (PRD-DEV-001).

---

ARTIFACT 06: API SPECIFICATION (OPENAPI 3.1.0)
6.1 Global OpenAPI 3.1.0 Contract Rules
Base URL: [https://api.haseebautos.com/v1](https://api.haseebautos.com/v1) (598+ operations across 476+ paths + Stage 1 Expansion Groups).

Standard Response Envelope: { "data": {...}, "meta": { "cursor": "...", "has_more": true, "policy_revision": "sha256:..." }, "error": null }.

Mandatory Headers: Authorization: Bearer <JWT|hbc_live_*>, X-Business-Id, X-Branch-Id, X-Device-Id, Idempotency-Key (mandatory on all POST/PUT financial/stock mutations), If-Match / If-None-Match (optimistic locking & ETag 304), X-HBC-Api-Version: 2026-12-01.

Error Contract: RFC 7807 JSON Problem Details + machine-readable remediation (e.g., HTTP 423 Locked { "code": "SHOP_SESSION_CLOSED", "remediation": "OPEN_SHOP" }).

Webhook Signing: All 64 outbound events across 13 families signed with X-HBC-Signature: t=<unix>,v1=HMAC_SHA256(secret, timestamp + "." + raw_body) with exponential backoff (10s, 60s, 5m, 30m, 2h) and Dead Letter Queue replay.

6.2 Exhaustive Endpoint Specifications (Full API Documentation Rule)
API 01: Commit POS Sale (Online & Offline Replay)
Endpoint: /api/v1/pos/sales

Method: POST

Headers: Authorization, X-Business-Id, X-Branch-Id, X-Device-Id, Idempotency-Key (required), Content-Type: application/json

Request:

JSON
{
  "shop_session_id": "01JEX9A1B2C3D4E5F6G7H8J9K0",
  "offline_temp_ref": "TMP-MC-POS01-00042",
  "customer_id": "01JEX000000000000000000012",
  "referral_mechanic_id": "01JEX000000000000000000088",
  "lines": [
    { "product_id": "01JEXPROD001", "qty": 2, "unit_code": "PC", "unit_price_minor": 185000, "discount_minor": 5000 }
  ],
  "payments": [
    { "method": "CASH", "amount_minor": 200000 },
    { "method": "JAZZCASH", "amount_minor": 165000, "reference": "JC-998123" }
  ],
  "override_token": null
}
Response (201 Created):

JSON
{
  "data": {
    "invoice_id": "01JEXINV0001",
    "invoice_no": "INV-MC-26-00412",
    "offline_temp_ref": "TMP-MC-POS01-00042",
    "net_total_minor": 365000,
    "fiscal_status": "QUEUED",
    "fbr_uin": null,
    "warranty_qr_url": "https://haseebautos.com/w/01JEXINV0001",
    "commission_accrued_minor": 7300
  },
  "meta": { "idempotent_replay": false },
  "error": null
}
Validation: Active OPEN shop session; sum(payments) >= net_total; product blocked_for_sale == false; margin floor & discount guardrails unless valid override_token; customer credit limit check for KHATA payment leg.

Errors: 401 Unauthorized, 403 Forbidden (missing pos.sell or discount ceiling breach), 422 Unprocessable Entity (validation/stock shortage), 423 Locked (SHOP_SESSION_CLOSED), 409 Conflict (idempotency payload mismatch).

Permissions: pos.sell (+ optional pos.override_discount_ceiling via override_token).

Events: SaleCompleted, StockLevelChanged, ReferralCommissionAccrued, FiscalInvoiceQueued.

Rate Limits: 300 req/min per enrolled POS terminal.

Usage: Called by WEB-POS on checkout and by Dexie 4 outbox worker during offline O1 reconnect replay.

API 02: Auto-Load PO into Physical GRN & Post
Endpoint: /api/v1/grns

Method: POST

Headers: Authorization, X-Business-Id, X-Branch-Id, Idempotency-Key

Request:

JSON
{
  "purchase_order_id": "01JEXPO00045",
  "gate_entry_id": "01JEXGE00019",
  "supplier_bill_no": "SUP-INV-7741",
  "landed_costs": { "freight_minor": 450000, "loading_minor": 100000, "other_minor": 50000, "allocation_basis": "VALUE" },
  "lines": [
    { "po_line_id": "01JEXPOL01", "accepted_qty": 170, "damaged_qty": 5, "short_qty": 10, "bonus_qty": 10, "damage_reason": "CRUSHED_BOX", "bin_id": "01JEXBIN_A04" }
  ]
}
Response (201 Created): Returns grn_no, status (PARTIAL_GRN / COMPLETED), updated weighted_avg_cost_minor per SKU, quarantine_movement_ids, and matched_demand_ids ready for bilingual WhatsApp arrival alerts.

Validation: PO must be APPROVED/SENT/PARTIAL_GRN; damaged_qty > 0 requires damage_reason; bin_id must belong to branch MAIN_WAREHOUSE.

Errors: 403 Forbidden, 404 Not Found, 409 Conflict (PO already fully received), 422 Unprocessable Entity.

Permissions: purchasing.grn.receive, purchasing.grn.post.

Events: GrnPosted, LandedCostAllocated, DemandStockArrived, StockLevelChanged.

Rate Limits: 60 req/min per user.

Usage: Called by SCR-PUR-WORKSPACE (Auto-Load GRN tab) and /wh/receive mobile app.

API 03: Submit Non-Silent Van End-of-Day Settlement
Endpoint: /api/v1/field/eod-settlement/{vanSessionId}/submit

Method: POST

Headers: Authorization, X-Business-Id, X-Branch-Id, Idempotency-Key

Request: { "counted_lines": [{ "product_id": "01JEXPROD001", "physical_closing_qty": 185 }], "cash_handed_over_minor": 14200000, "discrepancy_disposition": "INVESTIGATION_REQUIRED", "supervisor_override_token": "..." }

Response (200 OK): Returns immutable #DS settlement ID, exact formula breakdown (Expected 205 vs Counted 185 = -20 SHORTAGE_DISCREPANCY), cash variance, and net route profitability.

Validation: All offline field transactions synced; if any stock or cash discrepancy exists, discrepancy_disposition + supervisor token mandatory.

Errors: 403 Forbidden, 409 Conflict (pending offline sync), 422 Unprocessable Entity (unexplained shortage).

Permissions: field.eod.reconcile, field.eod.approve_discrepancy.

Events: VanEodSettled, VanShortageFlagged.

Rate Limits: 30 req/min per user.

Usage: Called by SCR-VAN-EOD to close daily supply van sessions.

API 04: Invoke Embedded Contextual AI (4-Step Zero-Cost Router)
Endpoint: /api/v1/ai/invoke

Method: POST

Headers: Authorization, X-Business-Id, X-Branch-Id

Request: { "touchpoint": "INV_PRICING_CALC", "entity_type": "product", "entity_id": "01JEXPROD001", "prompt": "Suggest competitive Daraz FBD price keeping 18% net margin", "preferred_tier": "ZERO_COST_FIRST" }

Response (200 OK): Returns { "draft_id": "01JEXDRF01", "tier_executed": "LOCAL_OLLAMA", "cost_pkr_minor": 0, "confidence": 0.94, "citations": ["marketplace_fee_schedules:daraz_2026", "competitor_price_feeds:01JEX..."], "draft_payload": { "suggested_daraz_price_minor": 295000, "net_margin_pct": 18.2 } }.

Validation: Prompt injection sanitizer; strips cost_price from context if caller lacks catalogue.view_cost_margin; checks monthly token/PKR cap.

Errors: 403 Forbidden, 429 Too Many Requests (AI budget cap reached), 503 Service Unavailable (fallback to Step 1 deterministic rules).

Permissions: ai.use_inline.

Events: AiDraftGenerated.

Rate Limits: 60 req/min per user (subject to tenant token ledger).

Usage: Invoked by all 17 inline ✨ AI touchpoints across the ERP.

API 05: Live Marketplace Fee, Tax & Net Margin Calculator
Endpoint: /api/v1/pricing/marketplace-margin

Method: POST

Headers: Authorization, X-Business-Id, X-Branch-Id

Request: { "cost_price_minor": 120000, "target_margin_pct": 20.0, "channel": "DARAZ_FBD", "category_id": "01JEXCAT_BRAKES", "is_atl_filer": true, "province": "PUNJAB" }

Response (200 OK): Returns exact breakdown: commission_pct, fbd_pick_pack_minor, provincial_gst_pct (16%), fbr_sec6a_wht_pct, suggested_selling_price_minor, net_profit_minor, competitor_lowest_minor, and undercut_warning.

Validation: cost_price_minor >= 0; valid channel enum (DARAZ_FBM, DARAZ_FBD, SHOPIFY, WOOCOMMERCE, AMAZON_FBA, PAKWHEELS, OLX).

Errors: 403 Forbidden (if caller lacks catalogue.view_cost_margin), 422 Unprocessable Entity.

Permissions: catalogue.view_cost_margin.

Events: None (stateless read calculation).

Rate Limits: 120 req/min per user.

Usage: Called live inside SCR-PROD-DETAIL and SCR-INV-PRICING.
