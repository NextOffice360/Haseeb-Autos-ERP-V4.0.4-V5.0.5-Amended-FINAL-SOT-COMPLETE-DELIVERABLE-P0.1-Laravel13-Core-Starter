# Document Metadata
Document ID: DOC-API-002
Title: Endpoint Catalog + API Mapping
Category: 06-API / Endpoints
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-API-001, DOC-PROD-005

---
# Endpoint Catalog + API Mapping

## 1. Complete register (143 groups, 598 operations)

Route base (AM-07, canonical): every operation is served under `/api/v1` per
Master-API-Specification; groups below are shown unprefixed for readability.

| # | Resource group | Ops | Endpoints |
| --- | --- | --- | --- |
| 1 | `abandoned-carts` | 3 | `GET /abandoned-carts`, `GET /abandoned-carts`, `POST /abandoned-carts` |
| 2 | `accounts` | 5 | `GET /accounts`, `POST /accounts`, `GET /accounts`, `PATCH /accounts`, `POST /accounts` |
| 3 | `agent-approvals` | 3 | `GET /agent-approvals`, `POST /agent-approvals`, `POST /agent-approvals` |
| 4 | `agents` | 11 | `GET /agents`, `POST /agents`, `GET /agents`, `GET /agents`, `POST /agents`, `GET /agents`, `GET /agents`, `PATCH /agents`, `POST /agents`, `POST /agents`, `GET /agents` |
| 5 | `ai` | 13 | `POST /ai`, `POST /ai`, `GET /ai`, `GET /ai`, `POST /ai`, `POST /ai`, `POST /ai`, `POST /ai`, `GET /ai`, `PUT /ai`, `POST /ai`, `POST /ai`, `GET /ai` |
| 6 | `api-clients` | 4 | `GET /api-clients`, `POST /api-clients`, `POST /api-clients`, `POST /api-clients` |
| 7 | `assistant` | 2 | `POST /assistant`, `GET /assistant` |
| 8 | `audit-events` | 1 | `GET /audit-events` |
| 9 | `auth` | 9 | `POST /auth`, `POST /auth`, `POST /auth`, `POST /auth`, `POST /auth`, `POST /auth`, `POST /auth`, `POST /auth`, `POST /auth` |
| 10 | `backups` | 5 | `GET /backups`, `POST /backups`, `POST /backups`, `POST /backups`, `POST /backups` |
| 11 | `barcodes` | 2 | `GET /barcodes`, `GET /barcodes` |
| 12 | `brands` | 2 | `GET /brands`, `POST /brands` |
| 13 | `broadcasts` | 5 | `GET /broadcasts`, `POST /broadcasts`, `POST /broadcasts`, `GET /broadcasts`, `POST /broadcasts` |
| 14 | `business-templates` | 1 | `GET /business-templates` |
| 15 | `businesses` | 5 | `GET /businesses`, `PATCH /businesses`, `POST /businesses`, `GET /businesses`, `POST /businesses` |
| 16 | `campaigns` | 6 | `GET /campaigns`, `POST /campaigns`, `GET /campaigns`, `PATCH /campaigns`, `POST /campaigns`, `POST /campaigns` |
| 17 | `capabilities` | 1 | `GET /capabilities` |
| 18 | `carts` | 8 | `GET /carts`, `POST /carts`, `GET /carts`, `PATCH /carts`, `POST /carts`, `DELETE /carts`, `PATCH /carts`, `POST /carts` |
| 19 | `catalogue` | 4 | `GET /catalogue`, `GET /catalogue`, `GET /catalogue`, `GET /catalogue` |
| 20 | `categories` | 2 | `GET /categories`, `POST /categories` |
| 21 | `channel-orders` | 2 | `POST /channel-orders`, `POST /channel-orders` |
| 22 | `channels` | 6 | `GET /channels`, `POST /channels`, `PATCH /channels`, `GET /channels`, `POST /channels`, `POST /channels` |
| 23 | `commission-settlements` | 1 | `POST /commission-settlements` |
| 24 | `commissions` | 2 | `GET /commissions`, `POST /commissions` |
| 25 | `consignment` | 3 | `GET /consignment`, `POST /consignment`, `POST /consignment` |
| 26 | `conversations` | 19 | `GET /conversations`, `POST /conversations`, `GET /conversations`, `GET /conversations`, `PATCH /conversations`, `POST /conversations`, `POST /conversations`, `POST /conversations`, `POST /conversations`, `GET /conversations`, `POST /conversations`, `DELETE /conversations`, `PATCH /conversations`, `GET /conversations`, `POST /conversations`, `POST /conversations`, `POST /conversations`, `GET /conversations`, `POST /conversations` |
| 27 | `crm` | 12 | `GET /crm`, `GET /crm`, `POST /crm`, `GET /crm`, `PATCH /crm`, `POST /crm`, `GET /crm`, `POST /crm`, `GET /crm`, `PATCH /crm`, `POST /crm`, `POST /crm` |
| 28 | `custom-fields` | 2 | `GET /custom-fields`, `POST /custom-fields` |
| 29 | `customer-demands` | 5 | `GET /customer-demands`, `POST /customer-demands`, `GET /customer-demands`, `PATCH /customer-demands`, `POST /customer-demands` |
| 30 | `customers` | 12 | `GET /customers`, `POST /customers`, `GET /customers`, `POST /customers`, `GET /customers`, `PATCH /customers`, `GET /customers`, `GET /customers`, `POST /customers`, `GET /customers`, `GET /customers`, `GET /customers` |
| 31 | `dashboards` | 2 | `GET /dashboards`, `POST /dashboards` |
| 32 | `data-quality` | 1 | `GET /data-quality` |
| 33 | `deliveries` | 5 | `GET /deliveries`, `GET /deliveries`, `PATCH /deliveries`, `POST /deliveries`, `POST /deliveries` |
| 34 | `devices` | 12 | `GET /devices`, `POST /devices`, `POST /devices`, `POST /devices`, `POST /devices`, `GET /devices`, `POST /devices`, `GET /devices`, `GET /devices`, `POST /devices`, `POST /devices`, `POST /devices` |
| 35 | `document-templates` | 2 | `GET /document-templates`, `POST /document-templates` |
| 36 | `documents` | 3 | `GET /documents`, `POST /documents`, `GET /documents` |
| 37 | `domains` | 6 | `GET /domains`, `POST /domains`, `GET /domains`, `POST /domains`, `POST /domains`, `GET /domains` |
| 38 | `events` | 1 | `GET /events` |
| 39 | `expenses` | 3 | `GET /expenses`, `POST /expenses`, `POST /expenses` |
| 40 | `extension` | 4 | `POST /extension`, `GET /extension`, `POST /extension`, `POST /extension` |
| 41 | `files` | 5 | `POST /files`, `POST /files`, `DELETE /files`, `GET /files`, `POST /files` |
| 42 | `finance` | 5 | `GET /finance`, `POST /finance`, `GET /finance`, `GET /finance`, `GET /finance` |
| 43 | `fiscal` | 7 | `GET /fiscal`, `GET /fiscal`, `POST /fiscal`, `GET /fiscal`, `POST /fiscal`, `POST /fiscal`, `POST /fiscal` |
| 44 | `fx` | 3 | `GET /fx`, `GET /fx`, `PATCH /fx` |
| 45 | `goods-receipts` | 4 | `GET /goods-receipts`, `POST /goods-receipts`, `GET /goods-receipts`, `POST /goods-receipts` |
| 46 | `health` | 1 | `GET /health` |
| 47 | `imports` | 6 | `POST /imports`, `GET /imports`, `GET /imports`, `POST /imports`, `POST /imports`, `POST /imports` |
| 48 | `integrations` | 5 | `GET /integrations`, `POST /integrations`, `POST /integrations`, `POST /integrations`, `GET /integrations` |
| 49 | `inventory` | 17 | `POST /inventory`, `GET /inventory`, `GET /inventory`, `POST /inventory`, `POST /inventory`, `POST /inventory`, `GET /inventory`, `GET /inventory`, `POST /inventory`, `POST /inventory`, `DELETE /inventory`, `GET /inventory`, `GET /inventory`, `GET /inventory`, `POST /inventory`, `POST /inventory`, `POST /inventory` |
| 50 | `invoices` | 2 | `GET /invoices`, `GET /invoices` |
| 51 | `journals` | 4 | `GET /journals`, `POST /journals`, `POST /journals`, `POST /journals` |
| 52 | `knowledge` | 1 | `POST /knowledge` |
| 53 | `knowledge-sources` | 6 | `GET /knowledge-sources`, `POST /knowledge-sources`, `GET /knowledge-sources`, `POST /knowledge-sources`, `POST /knowledge-sources`, `GET /knowledge-sources` |
| 54 | `loyalty-ledger` | 1 | `GET /loyalty-ledger` |
| 55 | `me` | 4 | `GET /me`, `GET /me`, `GET /me`, `DELETE /me` |
| 56 | `message-channels` | 2 | `GET /message-channels`, `PATCH /message-channels` |
| 57 | `message-templates` | 2 | `GET /message-templates`, `POST /message-templates` |
| 58 | `messages` | 1 | `POST /messages` |
| 59 | `messaging` | 10 | `GET /messaging`, `POST /messaging`, `GET /messaging`, `POST /messaging`, `POST /messaging`, `GET /messaging`, `POST /messaging`, `DELETE /messaging`, `PATCH /messaging`, `POST /messaging` |
| 60 | `modules` | 6 | `GET /modules`, `POST /modules`, `POST /modules`, `GET /modules`, `POST /modules`, `POST /modules` |
| 61 | `notification-preferences` | 2 | `GET /notification-preferences`, `PATCH /notification-preferences` |
| 62 | `notification-rules` | 4 | `GET /notification-rules`, `POST /notification-rules`, `POST /notification-rules`, `PATCH /notification-rules` |
| 63 | `notifications` | 3 | `GET /notifications`, `POST /notifications`, `POST /notifications` |
| 64 | `oem` | 2 | `GET /oem`, `PATCH /oem` |
| 65 | `orders` | 10 | `GET /orders`, `POST /orders`, `GET /orders`, `PATCH /orders`, `POST /orders`, `POST /orders`, `POST /orders`, `POST /orders`, `POST /orders`, `GET /orders` |
| 66 | `payments` | 4 | `POST /payments`, `GET /payments`, `POST /payments`, `POST /payments` |
| 67 | `permissions` | 2 | `GET /permissions`, `GET /permissions` |
| 68 | `pos` | 11 | `POST /pos`, `POST /pos`, `GET /pos`, `POST /pos`, `PATCH /pos`, `POST /pos`, `POST /pos`, `GET /pos`, `POST /pos`, `POST /pos`, `GET /pos` |
| 69 | `price-authority` | 1 | `POST /price-authority` |
| 70 | `price-levels` | 1 | `GET /price-levels` |
| 71 | `print-profiles` | 5 | `GET /print-profiles`, `POST /print-profiles`, `PATCH /print-profiles`, `POST /print-profiles`, `POST /print-profiles` |
| 72 | `products` | 17 | `GET /products`, `POST /products`, `POST /products`, `GET /products`, `POST /products`, `POST /products`, `POST /products`, `GET /products`, `GET /products`, `PATCH /products`, `GET /products`, `POST /products`, `POST /products`, `POST /products`, `GET /products`, `GET /products`, `POST /products` |
| 73 | `public` | 2 | `GET /public`, `POST /public` |
| 74 | `purchase-orders` | 9 | `GET /purchase-orders`, `POST /purchase-orders`, `POST /purchase-orders`, `POST /purchase-orders`, `GET /purchase-orders`, `PATCH /purchase-orders`, `POST /purchase-orders`, `POST /purchase-orders`, `POST /purchase-orders` |
| 75 | `purchasing` | 1 | `GET /purchasing` |
| 76 | `pwa` | 4 | `GET /pwa`, `GET /pwa`, `GET /pwa`, `GET /pwa` |
| 77 | `quotations` | 10 | `GET /quotations`, `POST /quotations`, `GET /quotations`, `PATCH /quotations`, `POST /quotations`, `POST /quotations`, `POST /quotations`, `POST /quotations`, `GET /quotations`, `POST /quotations` |
| 78 | `reconciliation` | 5 | `GET /reconciliation`, `POST /reconciliation`, `POST /reconciliation`, `POST /reconciliation`, `POST /reconciliation` |
| 79 | `referral-agents` | 3 | `GET /referral-agents`, `POST /referral-agents`, `GET /referral-agents` |
| 80 | `referrals` | 2 | `POST /referrals`, `POST /referrals` |
| 81 | `report-schedules` | 2 | `GET /report-schedules`, `POST /report-schedules` |
| 82 | `reports` | 7 | `GET /reports`, `GET /reports`, `POST /reports`, `GET /reports`, `GET /reports`, `GET /reports`, `POST /reports` |
| 83 | `returns` | 3 | `POST /returns`, `POST /returns`, `POST /returns` |
| 84 | `returns-rma` | 5 | `GET /returns`, `POST /returns`, `GET /returns`, `POST /returns`, `POST /returns` |
| 85 | `rewards` | 1 | `POST /rewards` |
| 86 | `roles` | 5 | `GET /roles`, `POST /roles`, `GET /roles`, `PATCH /roles`, `GET /roles` |
| 87 | `routes` | 4 | `GET /routes`, `POST /routes`, `GET /routes`, `PATCH /routes` |
| 88 | `sales` | 2 | `POST /sales`, `GET /sales` |
| 89 | `sales-visits` | 3 | `GET /sales-visits`, `POST /sales-visits`, `POST /sales-visits` |
| 90 | `saved-views` | 3 | `GET /saved-views`, `POST /saved-views`, `POST /saved-views` |
| 91 | `settings` | 3 | `GET /settings`, `PUT /settings`, `GET /settings` |
| 92 | `sla-monitor` | 1 | `GET /sla-monitor` |
| 93 | `sla-policies` | 5 | `GET /sla-policies`, `POST /sla-policies`, `GET /sla-policies`, `PATCH /sla-policies`, `POST /sla-policies` |
| 94 | `stream` | 1 | `GET /stream` |
| 95 | `supplier-invoices` | 6 | `GET /supplier-invoices`, `POST /supplier-invoices`, `GET /supplier-invoices`, `PATCH /supplier-invoices`, `POST /supplier-invoices`, `POST /supplier-invoices` |
| 96 | `suppliers` | 4 | `GET /suppliers`, `POST /suppliers`, `GET /suppliers`, `GET /suppliers` |
| 97 | `support-cases` | 2 | `GET /support-cases`, `POST /support-cases` |
| 98 | `sync` | 7 | `GET /sync`, `GET /sync`, `GET /sync`, `POST /sync`, `POST /sync`, `GET /sync`, `POST /sync` |
| 99 | `system` | 3 | `POST /system`, `GET /system`, `GET /system` |
| 100 | `system-logs` | 1 | `GET /system-logs` |
| 101 | `tasks` | 7 | `GET /tasks`, `POST /tasks`, `GET /tasks`, `PATCH /tasks`, `POST /tasks`, `POST /tasks`, `POST /tasks` |
| 102 | `tax` | 1 | `GET /tax` |
| 103 | `tax-codes` | 2 | `GET /tax-codes`, `POST /tax-codes` |
| 104 | `themes` | 9 | `GET /themes`, `POST /themes`, `GET /themes`, `DELETE /themes`, `GET /themes`, `PATCH /themes`, `POST /themes`, `POST /themes`, `POST /themes` |
| 105 | `units` | 1 | `GET /units` |
| 106 | `users` | 6 | `GET /users`, `POST /users`, `GET /users`, `PATCH /users`, `POST /users`, `POST /users` |
| 107 | `vehicles` | 2 | `GET /vehicles`, `POST /vehicles` |
| 108 | `vendor` | 3 | `GET /vendor`, `GET /vendor`, `POST /vendor` |
| 109 | `vendor-ads` | 3 | `GET /vendor-ads`, `POST /vendor-ads`, `PATCH /vendor-ads` |
| 110 | `vendor-ai` | 3 | `POST /vendor-ai`, `POST /vendor-ai`, `GET /vendor-ai` |
| 111 | `vendor-analytics` | 2 | `GET /vendor-analytics`, `GET /vendor-analytics` |
| 112 | `vendor-api-keys` | 4 | `GET /vendor-api-keys`, `POST /vendor-api-keys`, `POST /vendor-api-keys`, `POST /vendor-api-keys` |
| 113 | `vendor-app` | 2 | `GET /vendor-app`, `PATCH /vendor-app` |
| 114 | `vendor-commissions` | 4 | `GET /vendor-commissions`, `POST /vendor-commissions`, `GET /vendor-commissions`, `PATCH /vendor-commissions` |
| 115 | `vendor-comms` | 4 | `GET /vendor-comms`, `POST /vendor-comms`, `GET /vendor-comms`, `POST /vendor-comms` |
| 116 | `vendor-compliance` | 4 | `GET /vendor-compliance`, `POST /vendor-compliance`, `GET /vendor-compliance`, `POST /vendor-compliance` |
| 117 | `vendor-customer-access` | 2 | `GET /vendor-customer-access`, `PATCH /vendor-customer-access` |
| 118 | `vendor-disputes` | 3 | `GET /vendor-disputes`, `POST /vendor-disputes`, `POST /vendor-disputes` |
| 119 | `vendor-documents` | 3 | `GET /vendor-documents`, `POST /vendor-documents`, `GET /vendor-documents` |
| 120 | `vendor-fulfilment` | 3 | `POST /vendor-fulfilment`, `GET /vendor-fulfilment`, `PATCH /vendor-fulfilment` |
| 121 | `vendor-inventory` | 3 | `GET /vendor-inventory`, `GET /vendor-inventory`, `GET /vendor-inventory` |
| 122 | `vendor-listings` | 4 | `GET /vendor-listings`, `POST /vendor-listings`, `GET /vendor-listings`, `PATCH /vendor-listings` |
| 123 | `vendor-notifications` | 3 | `GET /vendor-notifications`, `POST /vendor-notifications`, `POST /vendor-notifications` |
| 124 | `vendor-onboarding` | 1 | `POST /vendor-onboarding` |
| 125 | `vendor-orders` | 3 | `GET /vendor-orders`, `POST /vendor-orders`, `GET /vendor-orders` |
| 126 | `vendor-payouts` | 4 | `GET /vendor-payouts`, `POST /vendor-payouts`, `GET /vendor-payouts`, `POST /vendor-payouts` |
| 127 | `vendor-performance` | 2 | `GET /vendor-performance`, `GET /vendor-performance` |
| 128 | `vendor-permissions` | 3 | `GET /vendor-permissions`, `PATCH /vendor-permissions`, `GET /vendor-permissions` |
| 129 | `vendor-policies` | 4 | `GET /vendor-policies`, `POST /vendor-policies`, `GET /vendor-policies`, `PATCH /vendor-policies` |
| 130 | `vendor-portal` | 3 | `GET /vendor-portal`, `PATCH /vendor-portal`, `GET /vendor-portal` |
| 131 | `vendor-pricing` | 3 | `GET /vendor-pricing`, `PATCH /vendor-pricing`, `GET /vendor-pricing` |
| 132 | `vendor-product-governance` | 2 | `GET /vendor-product-governance`, `PATCH /vendor-product-governance` |
| 133 | `vendor-products` | 5 | `GET /vendor-products`, `POST /vendor-products`, `GET /vendor-products`, `PATCH /vendor-products`, `POST /vendor-products` |
| 134 | `vendor-reviews` | 2 | `GET /vendor-reviews`, `GET /vendor-reviews` |
| 135 | `vendor-settlements` | 5 | `GET /vendor-settlements`, `POST /vendor-settlements`, `GET /vendor-settlements`, `POST /vendor-settlements`, `POST /vendor-settlements` |
| 136 | `vendor-tower` | 2 | `GET /vendor-tower`, `GET /vendor-tower` |
| 137 | `vendor-warehouse` | 1 | `GET /vendor-warehouse` |
| 138 | `warehouses` | 2 | `GET /warehouses`, `POST /warehouses` |
| 139 | `webhook-deliveries` | 2 | `POST /webhook-deliveries`, `POST /webhook-deliveries` |
| 140 | `webhook-events` | 1 | `GET /webhook-events` |
| 141 | `webhooks` | 8 | `GET /webhooks`, `POST /webhooks`, `GET /webhooks`, `PATCH /webhooks`, `GET /webhooks`, `POST /webhooks`, `POST /webhooks`, `POST /webhooks` |
| 142 | `whitelabel` | 4 | `GET /whitelabel`, `PATCH /whitelabel`, `POST /whitelabel`, `POST /whitelabel` |
| 143 | `workflows` | 10 | `GET /workflows`, `POST /workflows`, `GET /workflows`, `PATCH /workflows`, `GET /workflows`, `POST /workflows`, `POST /workflows`, `POST /workflows`, `POST /workflows`, `GET /workflows` |

## 2. Screen-to-API mapping

Per-screen API mappings live in the Screen Catalog (`API mapping` line of every block) and
resolve to the group names above. The mapping generator matched every mapped family to
registered groups; a group may serve several screens, a screen may call several groups.

## 3. Webhook + realtime pointers

Outbound webhooks and the event envelope are specified in `Webhooks.md` and
`Event-Catalog.md`; realtime channels (SSE invalidation, Reverb chat) are specified in the
SAD and the messaging docs.

## 4. Amendment endpoints (v4.1.0 - additive, frozen base register)

The 143-group / 598-operation register above is the frozen baseline and is not renumbered.
Six diagnostic/ops endpoints join as amendments (full contract in
`Master-API-Specification.md` §4): `GET /config-trace`, `GET /config-trace/{path}/history`,
`GET /sagas`, `GET /sagas/{sagaId}`, `POST /sagas/{sagaId}/retry`,
`POST /sagas/{sagaId}/compensate`. The amendment screens `SCR-CFG-TRACE` and `SCR-SAGA-MON`
map to exactly these endpoints.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
