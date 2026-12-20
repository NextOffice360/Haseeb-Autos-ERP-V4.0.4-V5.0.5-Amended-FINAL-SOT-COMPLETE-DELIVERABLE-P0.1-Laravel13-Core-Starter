# 04 — Domain Events, Signed Webhooks & Realtime Channels Contract (74 Events / 15 Families)

## 1. Transactional Outbox Envelope (Every Write = Guaranteed Atomic Event)
Every state-changing transaction writes to `domain_outbox_events` inside the **exact same SQL transaction** as the business mutation:
```json
{
  "event_id": "01J...",
  "event_type": "sales.invoice.posted",
  "schema_version": "1.0",
  "occurred_at": "2026-12-18T17:15:00Z",
  "business_id": 1,
  "branch_id": 2,
  "actor_user_id": 14,
  "correlation_ulid": "01J...",
  "payload": {}
}
```
* **Webhook Signing:** Outbound webhooks include `X-HBC-Signature: t=<unix>,v1=<HMAC-SHA256>` with exponential backoff retry, dead-letter queue, and 1-click Admin replay.

---

## 2. All 15 Event Families (74 Authoritative Events — Zero Legacy Drops)
1. **Sales (10):** `sales.invoice.posted`, `sales.invoice.voided`, `sales.return.posted`, `sales.quotation.sent`, `sales.quotation.accepted`, `sales.order.confirmed`, `sales.order.held`, `sales.order.released`, `sales.order.fulfilled`, `sales.order.cancelled`
2. **Inventory (7):** `inventory.stock.moved`, `inventory.stock.adjusted`, `inventory.level.changed`, `inventory.count.posted`, `inventory.transfer.dispatched`, `inventory.transfer.received`, `inventory.reservation.expired`
3. **Purchasing & Demand (7):** `demand.created`, `demand.arrived`, `purchasing.po.issued`, `purchasing.po.approved`, `purchasing.receipt.posted`, `purchasing.supplier_invoice.captured`, `purchasing.supplier_invoice.matched`
4. **Catalogue (4):** `catalog.product.created`, `catalog.product.updated`, `catalog.price.changed`, `catalog.barcode.added`
5. **CRM & Customers (4):** `crm.customer.created`, `crm.customer.updated`, `crm.lead.converted`, `crm.deal.won`
6. **Money & Finance (7):** `money.payment.received`, `money.payment.refunded`, `money.cheque.cleared`, `money.cheque.bounced`, `money.credit.limit_reached`, `money.expense.posted`, `money.journal.posted`
7. **Fiscal / Tax (4):** `fiscal.submitted`, `fiscal.cleared`, `fiscal.rejected`, `fiscal.amended`
8. **Messaging (4):** `messaging.message.received`, `messaging.message.delivered`, `messaging.message.failed`, `messaging.opt_out.recorded`
9. **Vendor Ecosystem (7):** `vendor.created`, `vendor.approved`, `vendor.suspended`, `vendor.listing.published`, `vendor.listing.suspended`, `vendor.settlement.created`, `vendor.settlement.paid`
10. **Fulfilment & Commissions (3):** `fulfilment.assigned`, `fulfilment.completed`, `commission.accrued`
11. **Platform & Sync (6):** `platform.sync.conflict.created`, `platform.device.revoked`, `platform.backup.completed`, `platform.import.completed`, `platform.report.export.ready`, `platform.job.dead_lettered`
12. **AI Agents & Studio (4):** `agent.run.completed`, `agent.approval.requested`, `agent.approval.decided`, `agent.budget.threshold_reached`
13. **MCP & Security (3):** `mcp.schema_pin.tamper_detected`, `security.breakglass.granted`, `security.api_key.revoked`
14. **Hybrid RAG Sync (2):** `rag.chunk.indexed`, `rag.chunk.tombstoned`
15. **Voice & OCR Auto-Fill (2):** `ocr.extraction.ready_for_verify`, `voice.session.escalated_to_human`

---

## 3. Realtime Delivery Channels
* **Laravel Reverb WebSockets (Profile 2/3):** `private-tenant.{business_id}.chat.{conversation_id}`, `private-tenant.{business_id}.approvals`, `private-tenant.{business_id}.tasks.{user_id}` (Background Process Tray live progress).
* **SSE Invalidation Stream (`GET /v1/stream` — Profile 1/2/3):** Lightweight cursor invalidation triggering TanStack Query refetch without polling storms.
* **LiveKit WebRTC over UDP (Real-Time Voice):** Dedicated low-latency media rooms (`Opus + Jitter Buffer + ABR`) for interactive Voice AI Agents & HITL Call Escalation.
