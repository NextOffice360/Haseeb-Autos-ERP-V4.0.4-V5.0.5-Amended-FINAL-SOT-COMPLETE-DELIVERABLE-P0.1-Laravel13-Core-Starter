# Document Metadata
Document ID: DOC-API-003
Title: Event Catalog + Notification Catalog
Category: 06-API / Events
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-API-001, DOC-API-004

---
# Event Catalog + Notification Catalog

## 1. Event architecture

64 event types in 13 families, one stable envelope (event id, type,
occurred-at ULID timestamp, business/branch scope, payload, schema version). Events are
written in the same transaction as the change (outbox), delivered as signed webhooks with
retry + backoff + dead-letter + replay, and consumed internally for notifications, analytics
rollups and AI agent triggers. A type is never renamed within an API version; adding fields is
backward compatible.

## 2. Families

| Family | Count | Types (first four) |
| --- | --- | --- |
| `agent` | 3 | `agent.run.completed`, `agent.approval.requested`, `agent.approval.decided` |
| `catalog` | 4 | `catalog.product.created`, `catalog.product.updated`, `catalog.price.changed`, `catalog.barcode.added` |
| `crm` | 4 | `crm.customer.created`, `crm.customer.updated`, `crm.lead.converted`, `crm.deal.won` |
| `fiscal` | 4 | `fiscal.submitted`, `fiscal.cleared`, `fiscal.rejected`, `fiscal.amended` |
| `inventory` | 7 | `inventory.stock.moved`, `inventory.stock.adjusted`, `inventory.level.changed`, `inventory.count.posted` ... |
| `messaging` | 4 | `messaging.message.received`, `messaging.message.delivered`, `messaging.message.failed`, `messaging.opt_out.recorded` |
| `money` | 7 | `money.payment.received`, `money.payment.refunded`, `money.cheque.cleared`, `money.cheque.bounced` ... |
| `platform` | 6 | `platform.sync.conflict.created`, `platform.device.revoked`, `platform.backup.completed`, `platform.import.completed` ... |
| `purchasing` | 5 | `purchasing.po.issued`, `purchasing.po.approved`, `purchasing.receipt.posted`, `purchasing.supplier_invoice.captured` ... |
| `sales` | 10 | `sales.invoice.posted`, `sales.invoice.voided`, `sales.return.posted`, `sales.quotation.sent` ... |
| `vendor` | 7 | `vendor.created`, `vendor.approved`, `vendor.suspended`, `vendor.listing.published` ... |
| `fulfilment` | 2 | `fulfilment.assigned`, `fulfilment.completed` |
| `commission` | 1 | `commission.accrued` |

## 3. Complete event catalogue (mandated)

| Event | Fires when | Payload keys | Sync |
| --- | --- | --- | --- |
| `agent.run.completed` | A run finishes and produces its result | run_id, agent_id, state, tokens, cost_pkr | no |
| `agent.approval.requested` | An agent proposes a write that needs a person | approval_id, run_id, action_kind, expires_at | no |
| `agent.approval.decided` | A person confirms or rejects a proposal | approval_id, decision, decided_by | no |
| `catalog.product.created` | A product is created | product_id, sku, name, category_id | yes |
| `catalog.product.updated` | A product's descriptive fields change | product_id, changed_fields | yes |
| `catalog.price.changed` | A price row changes for a level or a customer class | product_id, price_level_id, old_value, new_value, effective_at | yes |
| `catalog.barcode.added` | A barcode is bound to a product or a pack | product_id, barcode, pack_size | yes |
| `crm.customer.created` | A customer record is created | customer_id, name, customer_class | yes |
| `crm.customer.updated` | Contact, credit or class changes | customer_id, changed_fields | yes |
| `crm.lead.converted` | A lead becomes a customer or a demand | lead_id, customer_id, source | yes |
| `crm.deal.won` | A deal closes | deal_id, value, owner_user_id | yes |
| `fiscal.submitted` | An invoice enters the fiscal submission queue | invoice_id, provider, attempt | yes |
| `fiscal.cleared` | The authority clears the invoice, returning a reference | invoice_id, reference, qr_payload_hash | yes |
| `fiscal.rejected` | The authority rejects it, with a code | invoice_id, error_code, error_message | yes |
| `fiscal.amended` | An amendment is accepted | invoice_id, amendment_id, reference | yes |
| `inventory.stock.moved` | Any movement posts: sale, return, adjustment, transfer | product_id, location_id, delta, unit, reason_code, movement_id | yes |
| `inventory.stock.adjusted` | An adjustment is approved and posted | adjustment_id, product_id, delta, approved_by, cost_effect | yes |
| `inventory.level.changed` | A level crosses a reorder point or a zero boundary | product_id, location_id, level, threshold_kind | yes |
| `inventory.count.posted` | A stock count is posted with its variance | count_id, variance_value, lines_counted | yes |
| `inventory.transfer.dispatched` | Stock leaves one location for another | transfer_id, from_location, to_location, lines | yes |
| `inventory.transfer.received` | Stock arrives at its destination | transfer_id, received_lines, short_lines | yes |
| `inventory.reservation.expired` | A reservation expires and releases its quantity | reservation_id, order_id, quantity | yes |
| `messaging.message.received` | An inbound message arrives on any channel | conversation_id, message_id, channel_type | yes |
| `messaging.message.delivered` | The provider confirms delivery | message_id, conversation_id, delivered_at | no |
| `messaging.message.failed` | A send fails after the ladder | message_id, failure_code, attempts | no |
| `messaging.opt_out.recorded` | A customer refuses to be messaged | address_hash, channel_type, source | yes |
| `money.payment.received` | A payment is applied to a document | payment_id, document_type, document_id, amount, method | yes |
| `money.payment.refunded` | Money goes back to a customer | payment_id, amount, reason_code | yes |
| `money.cheque.cleared` | A cheque is marked cleared by the bank | cheque_id, cleared_on | yes |
| `money.cheque.bounced` | A cheque bounces, reversing its allocation | cheque_id, reason_code, reversal_id | yes |
| `money.credit.limit_reached` | A customer crosses the credit limit or the overdue rule | customer_id, outstanding, limit, rule_key | yes |
| `money.expense.posted` | An expense posts to a category and a branch | expense_id, category_id, amount | yes |
| `money.journal.posted` | A manual journal posts | journal_id, lines, narration | yes |
| `platform.sync.conflict.created` | A pushed operation conflicts with the server | conflict_id, entity_type, device_id | yes |
| `platform.device.revoked` | A device is revoked and must stop trading | device_id, reason_code, revoked_by | yes |
| `platform.backup.completed` | A backup finished and was checksummed | backup_id, size_bytes, location_kind | no |
| `platform.import.completed` | A bulk import finished with its error count | import_id, rows, errors | no |
| `platform.report.export.ready` | A queued export is downloadable | export_id, rows, expires_at | no |
| `platform.job.dead_lettered` | A queued job exhausted its attempts | queue, job_class, failed_job_id | no |
| `purchasing.po.issued` | A purchase order is issued to a supplier | po_number, supplier_id, total, expected_at | yes |
| `purchasing.po.approved` | A purchase order passes its approval threshold | po_number, approved_by, threshold_kind | yes |
| `purchasing.receipt.posted` | Goods are received, with or without a supplier invoice | grn_number, po_id, lines_received, landed_cost_effect | yes |
| `purchasing.supplier_invoice.captured` | A supplier invoice is captured against a receipt | supplier_invoice_id, supplier_id, total, due_date | yes |
| `purchasing.supplier_invoice.matched` | A three-way match completes or fails | supplier_invoice_id, match_state, variance_value | yes |
| `sales.invoice.posted` | An invoice commits inside its transaction | invoice_number, total, currency, customer_id, payment_state, fiscal_required | yes |
| `sales.invoice.voided` | An invoice is voided with a reason and an approver | invoice_number, reason_code, approved_by | yes |
| `sales.return.posted` | A customer return is accepted | return_number, invoice_id, total, restock | yes |
| `sales.quotation.sent` | A quotation is issued to a customer | quotation_number, customer_id, expires_at, total | yes |
| `sales.quotation.accepted` | A customer accepts, creating a demand or an order | quotation_number, order_id | yes |
| `sales.order.confirmed` | An order is confirmed and reserves stock | order_number, reserved_total, expected_at | yes |
| `sales.order.held` | An order is held with a label | order_number, label, held_by | yes |
| `sales.order.released` | A held order is released | order_number | yes |
| `sales.order.fulfilled` | An order is fully or partly delivered | order_number, fulfilled_lines, delivery_id | yes |
| `sales.order.cancelled` | An order is cancelled and its reservations released | order_number, reason_code | yes |
| `vendor.created` | A vendor is created | vendor_id, vendor_type, plan_id | yes |
| `vendor.approved` | A vendor is approved | vendor_id, approved_by | yes |
| `vendor.suspended` | A vendor is suspended | vendor_id, reason_code, suspended_by | yes |
| `vendor.listing.published` | A vendor listing is published | listing_id, vendor_id, product_id | yes |
| `vendor.listing.suspended` | A vendor listing is suspended | listing_id, reason_code | yes |
| `vendor.settlement.created` | A vendor settlement is created | settlement_id, vendor_id, total | yes |
| `vendor.settlement.paid` | A vendor settlement is paid | settlement_id, paid_at | yes |
| `fulfilment.assigned` | A fulfilment is assigned | order_id, fulfilment_model, assignee | yes |
| `fulfilment.completed` | A fulfilment is completed | order_id, completed_at | yes |
| `commission.accrued` | A commission is accrued | line_id, vendor_id, amount, rule_id | yes |

## 4. Notification Catalog (mandated)

| Notification | Trigger (event) | Channels | Template variables | Recipients | Retry | Audit |
| --- | --- | --- | --- | --- | --- | --- |
| Approval needed | `*.approval.requested` | in-app, push, WhatsApp (opt) | doc, requester, amount, age | approver role queue | queue retry | notification row |
| Conflict quarantined | `sync.conflict.quarantined` | in-app + dashboard banner, email digest | entity, node A/B, age | MG, OW | immediate + digest | resolution trail |
| Break-glass granted | `security.breakglass.granted` | owner push (non-dismissable) + dashboard banner | who, when, why, what bypassed | OW | synchronous | immutable red-flag |
| Credit hold | `sales.credit.hold` | in-app at POS + email | customer, exposure, limit | CA, MG | none (inline) | hold row |
| Fiscal rejected | `fiscal.rejected` | in-app + email | invoice, error code | AC, OW | manual retry | fiscal row |
| Low stock / reorder | `inventory.below.reorder` | in-app digest | product, location, qty | OW, WH | digest batching | suggestion row |
| Demand arrived | demand resolved | WhatsApp/SMS (consent) | customer, doc, ETA | customer | provider retry | message row |
| Sync health degraded | feed stale | email to admin | device, last epoch | admin | hourly max | ops log |

Every notification inherits consent checks (Messaging module must not send without consent)
and per-category channel preferences set in the Notification Centre.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
