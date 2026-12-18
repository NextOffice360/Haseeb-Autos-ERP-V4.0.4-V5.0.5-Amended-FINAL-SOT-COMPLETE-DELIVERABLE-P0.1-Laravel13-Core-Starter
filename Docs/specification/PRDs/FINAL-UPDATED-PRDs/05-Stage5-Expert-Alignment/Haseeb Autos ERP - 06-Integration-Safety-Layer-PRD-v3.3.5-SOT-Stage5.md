# Haseeb Autos ERP — Integration Safety Layer & Quarantine Inbox PRD

> Version 3.3.5-SOT-Stage5 · Supplement 06 · **Proposed — pending Owner ratification**

---

## Document control

| Field | Value |
| --- | --- |
| Document | Integration Safety Layer (Transactional Inbox), Sync Priority & Anomaly Flagging Policy |
| Requirement IDs | `PRD-ISL-001` … `PRD-ISL-0xx` |
| Status | Proposed (Stage 5 Expert Alignment) — ratification is a **release gate before any marketplace connector goes live** |
| Date | 2026-12-11 |
| Traceability | Expert Panel Area 3 (Data Integrity & Sync Conflicts) → `ADR-023` → `FRZ-27`, `FRZ-28`, `FRZ-29`; complements `D-62` (polling backstop), `D-100` (#MP reservation), transactional outbox (Backend PRD §8.2) |
| Audience | backend engineers, integrations engineer, Admin dashboard product owner |

## 1. Problem statement

Verified industry behaviour (2026-12-11): webhook providers deliver **at-least-once, unordered, and duplicated**.
When connectivity returns after an outage, hundreds of queued Daraz/Shopify/Amazon/TikTok webhooks arrive together
with the device fleet's offline-sale replay. Direct webhook-to-database writes would race the replay engine and
cause double orders or overselling. Separately, the panel mandates that data anomalies are **flagged, never
silently auto-fixed** — a "fix" can hide supplier fraud.

## 2. Architecture (inbound counterpart of the transactional outbox)

```
Provider webhook ──► verify signature ──► INSERT raw into channel_intake_queue (unique dedup key)
                 └─► HTTP 200 ACK (< 200 ms)
queued job (DB queue on Profile 1 / Horizon on Profile 2):
  schema validate → tenant scope → replay/idempotency check
  → authoritative stock check (SELECT … FOR UPDATE on SKU stock rows)
  → APPLY  or  QUARANTINE(reason)  or  DUPLICATE (zero side effects)
  → decision card in Admin Dashboard for quarantined documents
```

- **Dedup key:** `provider + topic + external_event_id + payload_hash` — unique index; duplicates recorded, never
  reprocessed.
- **Backpressure:** while the offline replay for a business is incomplete, channel-intake jobs are held above a
  configurable cap; per-SKU processing is sequential under row locks.

## 3. Sync Priority Rules (canonical)

| Priority | Stream | Rationale |
| --- | --- | --- |
| P0 | Local offline-sale replay | physical reality happened first |
| P1 | Counter/POS writes | immediate cash-and-carry truth |
| P2 | Inbound channel inventory adjustments | platform-of-record signals |
| P3 | Marketplace order intake | reserves existing stock only (#MP model) |
| P4 | Outbound postings & webhooks | derivable, replayable |

## 4. Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| PRD-ISL-001 | Every inbound third-party event persists raw (signed payload) before any processing; ACK p95 < 200 ms | P0 |
| PRD-ISL-002 | Idempotent apply: identical event applied twice → one effect; second ingest recorded `duplicate` | P0 |
| PRD-ISL-003 | Apply-time authoritative stock check under row lock; no webhook-time stock mutation | P0 |
| PRD-ISL-004 | Sync Priority Rules §3 enforced during storm recovery (P0 drains before P3 intake resumes per backpressure cap) | P0 |
| PRD-ISL-005 | Conflict outcome: marketplace order for stock consumed offline → `OUT_OF_STOCK_CONFLICT` quarantine + Admin decision card (cancel+refund [default per channel policy] · backorder #PO · substitute). **Never auto-oversell, never auto-cancel** | P0 |
| PRD-ISL-006 | Anomaly Flagging Policy: wholesale > retail, cost > price, negative stock, price drift > Owner threshold → status `needs_review`, affected document blocked, everything else proceeds. No silent auto-correction anywhere in imports or integrations | P0 |
| PRD-ISL-007 | Quarantine sandbox UI: full payload + diff, reason code, TTL countdown (Owner-configurable), one-click decisions, full audit trail of who decided what | P0 |
| PRD-ISL-008 | Retry with exponential backoff; dead-letter queue + replay from UI; poller (D-62) reconciles events never delivered | P0 |
| PRD-ISL-009 | Per-provider and per-topic observability: intake rate, apply rate, quarantine rate, duplicate rate, oldest-pending age | P1 |
| PRD-ISL-010 | Storm drill: simulated 500-event burst + offline replay produces zero oversells and a bounded decision queue | P0 |
| PRD-ISL-011 | Bilingual decision cards with plain-Urdu summaries of each option's financial effect | P1 |
| PRD-ISL-012 | All quarantine/review state transitions tenant-scoped and written to `audit_events` (hash-chained) | P0 |

## 5. Data / API deltas

- **Data:** new table `channel_intake_queue` (`id`, `business_id`, `provider`, `topic`, `external_event_id`,
  `payload_hash` UNIQUE, `raw_payload`, `status` ENUM[pending, applied, quarantined, duplicate, rejected,
  dead_letter], `quarantine_reason`, `attempts`, `received_at`, `processed_at`); `needs_review` + review-reason
  columns on affected product/price rows (extends the import anomaly classes of GAP-DAT-01).
- **API:** `POST /api/v1/integrations/{provider}/webhook` (signature + dedup + ACK); `GET /api/v1/admin/intake`
  (filters), `POST /api/v1/admin/intake/{id}/decision` (card actions), `POST …/replay`.

## 6. Acceptance criteria

1. Duplicate delivery of the same Daraz order → single stock effect, second row `duplicate`.
2. 500-event storm while offline replay is pending → P0 replay completes first; zero oversells; bounded quarantine
   queue; every quarantined order resolvable from the dashboard.
3. An anomalous supplier bill (cost > price) enters `needs_review` and is **not** applied automatically.

## 7. Open Owner decisions

- Default channel conflict policy per marketplace (cancel+refund vs backorder) — configurable, defaults conservative.
- Quarantine TTL per provider (default 72 h) and backpressure cap (default: P3 intake paused while replay pending).

## 8. Research citations (verified 2026-12-11)

webhooks.fyi (at-least-once + duplicate semantics) · svix.com delivery-guarantee guide (no ordering) ·
prismatic.io idempotent webhook processing · hookdeck.com idempotency guide · xorosoft.com duplicate-webhook ERP
incident analysis.
