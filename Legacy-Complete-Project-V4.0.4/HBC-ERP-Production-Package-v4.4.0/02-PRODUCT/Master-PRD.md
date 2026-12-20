# Document Metadata
Document ID: DOC-PROD-001
Title: Master PRD (consolidated)
Category: 02-PRODUCT / Requirements
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-PROD-002, DOC-PROD-003, DOC-REQ-001, DOC-REQ-002

---
# Master PRD (consolidated)

## 1. Scope

This document is the authoritative product register: 182 requirement rows
(`PRD-*`, `SUC-*`, `NFR-*`), 362 features in 42 families (`FR-*`), the
15-document transaction lineage and the module-by-module functional map. It merges the four
source-of-truth PRDs (Master, Backend, Frontend, Implementation) with the v3.3.5 addenda
without loss: every requirement row is carried verbatim in Appendix A; where the four source
PRDs restated the same capability, the clearest formulation survives here and the others are
preserved in `/99-SOURCE-ARCHIVE/`.

## 2. The four order categories and the 15-document lineage

Four order/document categories never merge into one generic order row (D-100): Customer
Demand `#CD-*`, Purchase Order `#PO-*` (raised from Purchase Requisition `#PR-*`), Sales
Order `#SO-*`, and Marketplace Order `#MP-*`. Marketplace orders fulfil strictly from
existing inventory - on stockout they enter `OUT_OF_STOCK_EXCEPTION`, `BACKORDER` or
`CANCELLED` and never auto-convert into purchase orders.

The demand workflow is nine steps: `1. Customer Demand Received (#CD)` -> `2. Demand
Verification (Available / Partially Available / Not Available)` -> `3. Purchase Requisition
(#PR)` -> `4. Purchase Order (#PO)` -> `5. Vendor Supplies Goods` -> `6. Goods Receiving and
GRN (#GRN)` -> `7. Inventory Updated` -> `8. Customer Stock Allocation (#SA)` -> `9. Delivery
Method` (counter collection or home delivery), with partial delivery tracking so a demand
closes only when 100% of required quantity is delivered. The van issue chain adds `#SRQ ->
#SIV -> #DC -> #GP` with zero revenue at custody transfer.

## 3. Module-by-module functional map

| Module | Owns | May call | Must not |
| --- | --- | --- | --- |
| Identity | businesses, branches, users, roles, permissions, sessions, devices | notifications | read sales tables directly |
| Catalogue | products, codes, fitment, attributes, media | pricing | post stock |
| Pricing | price lists, rules, promotions, traces | catalogue (read interface) | post documents |
| Inventory | locations, stock, movements, transfers, counts, batches | catalogue, documents | change a posted movement |
| Purchasing | suppliers, purchase orders, GRN, landed cost | inventory, pricing, documents | post journals directly |
| Sales | carts, sales, returns, quotations, orders | pricing, inventory, customers | edit a posted invoice |
| Customers | customers, credit, CRM, deals, tasks | sales (read) | post payments |
| Field | routes, visits, consignment, collections | sales, customers, inventory | bypass credit rules |
| Finance | payments, cash, journals, ledger, tax | documents from every module | create a journal without a source document |
| Growth | campaigns, loyalty, referral, commission | sales, messaging | bypass consent |
| Messaging | templates, messages, notifications, cases | customers, providers | send without a consent check |
| AI | providers, prompts, tools, knowledge, usage | every module through registered tools | write without human confirmation |
| Platform | settings, jurisdiction, audit, backups, modules, themes | all (read) | alter posted business documents |
| Integrations | providers, quotas, channels, webhooks | modules through interfaces | call a module's internals |
| Vendor (new) | vendors, vendor products, vendor listings, vendor settlements, vendor performance, vendor compliance, vendor policies | Catalogue (read), Inventory (read), Sales (read), Finance (read), Messaging | post journals directly; change a posted document |

## 4. Functional requirement families (362 features)

`ACC` (8), `ACR` (2), `AI` (11), `API` (5), `CAT` (12), `CRM` (7), `CUS` (10), `DASH` (12), `DAT` (5), `DEM` (15), `DOC` (8), `DOM` (5), `EXT` (4), `FLD` (9), `FX` (3), `GRW` (9), `INV` (12), `LNG` (6), `LOG` (6), `MSG` (8), `NFR` (7), `OFF` (15), `ORD` (7), `PAY` (10), `PLG` (8), `POS` (17), `PRN` (6), `PUR` (12), `PWA` (4), `RPT` (6), `SAL` (9), `SEC` (8), `SET` (12), `SHELL` (22), `SLA` (4), `SURF` (4), `TAX` (5), `TSK` (5), `UNI` (4), `VCE` (30), `WFE` (6), `WL` (4)

Each family's rows are carried verbatim in Appendix B below. The 24 verified `FTR-*` platform
rows (with implementation status) live in `Feature-Catalog.md`.

## 5. Success criteria

- **SUC-01** - SUCCESS
- **SUC-02** - SUCCESS
- **SUC-03** - SUCCESS
- **SUC-04** - SUCCESS
- **SUC-05** - SUCCESS
- **SUC-06** - SUCCESS
- **SUC-07** - SUCCESS

## 6. Non-functional targets

- **NFR-PERF-01** - NFR | POS local search (20k SKUs, offline) | P0
- **NFR-PERF-02** - NFR | Barcode resolve / product search (server) | P0
- **NFR-PERF-03** - NFR | Checkout commit (idempotent) | P0
- **NFR-PERF-04** - NFR | List screen (50 rows) | P0
- **NFR-PERF-05** - NFR | Dashboard (rollups) | P0
- **NFR-PERF-06** - NFR | DB queries per screen | P0
- **NFR-PERF-07** - NFR | POS route JS | P0
- **NFR-PERF-08** - NFR | LCP / INP / CLS (mid Android, 4G) | P0
- **NFR-PERF-09** - NFR | Offline package (20k SKUs, no images) | P0
- **NFR-PERF-10** - NFR | Reconnect sync acceptance | P0
- **NFR-AVL-01** - NFR | Cloud availability | P0
- **NFR-DR-01** - NFR | RPO / RTO | P0
- **NFR-DEV-01** - NFR | Support matrix | P0
- **NFR-SEC-01** - NFR | Security standard | P0
- **NFR-SEC-02** - NFR | Rate limits | P0
- **NFR-RET-01** - NFR | Retention | P0

Non-functional classes cover performance budgets (POS scan-to-cart under 200 ms local,
list interactions under 100 ms), availability (offline-first degradation, not downtime),
security (server-enforced policy, append-only audit), scalability (multi-tenant row scoping,
queue-based fan-out), maintainability (architecture boundary test, token-driven theming) and
portability (MariaDB source of truth, CI portability engines per D-11).

## 7. Platform stack, in one table

| Side | Locked choice |
| --- | --- |
| Frontend | React 19 + TypeScript 5.9, Vite 8, TanStack Router v1, TanStack Query 5, TanStack Table v9, Tailwind 4, Dexie 4, zod |
| PWA | vite-plugin-pwa 2.0 (`registerType: 'prompt'` + active-cart guard) |
| Desktop | Tauri 2.x (Windows/macOS shells) |
| Mobile | Capacitor 8 (Android/iOS shells) |
| Extension | Manifest V3 across Chrome, Edge, Brave, Opera and Firefox (D-92) |
| Backend | Laravel 13 modular monolith, PHP 8.4, php-fpm behind Caddy |
| Database | MariaDB 10.11.19+ production source of truth (D-11) |
| Realtime | SSE for invalidation + Reverb for chat |
| Queues | Database queue at P0, Redis + Horizon from P2 |
| Auth | Sanctum cookie SPA + device tokens + Fortify passkeys |

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.

## Appendix A - Complete requirement register (verbatim, 184 rows)

| ID | Class | Requirement | Priority | Acceptance |
| --- |
| SUC-01 | SUCCESS | Bill-to-receipt time for a 5-line cash sale | P0 | ≤ 20 s median, ≤ 35 s p90 |
| SUC-02 | SUCCESS | Sales completed during a 4-hour internet outage | P0 | 100% (policy-permitting), with 0 duplicates |
| SUC-03 | SUCCESS | Offline-sale reconciliation accuracy at day close | P0 | 100% of bills matched, difference = 0 |
| SUC-04 | SUCCESS | Fiscal invoice clearance success (online) | P0 | ≥ 99.5% first attempt; 100% eventually cleared or explicitly failed |
| SUC-05 | SUCCESS | Stock accuracy (physical vs system) after first full count | P0 | ≥ 98% |
| SUC-06 | SUCCESS | Owner time to answer "how did we trade today?" | P0 | ≤ 60 s from login |
| SUC-07 | SUCCESS | Support tickets caused by UI confusion in month 1 | P0 | ≤ 2 per user |
| PRD-AUTH-001 | AUTH | All authentication MUST be server-side; browser storage MUST NOT contain access or refresh tokens. Cookie sessions (__Host-, HttpOnly, Secure, SameSite=Lax) + CSRF for the web app; device-bound tokens for terminals. | P0 | Token absent from localStorage/IndexedDB; CSRF rejected without token |
| PRD-AUTH-002 | AUTH | Passkeys (WebAuthn) MUST be supported for staff login; password login MUST remain available. POS terminals SHOULD use passkey + PIN unlock. | P0 | Login with passkey succeeds; PIN unlock ≤ 2 s; 5 failures → lockout 60 s |
| PRD-AUTH-003 | AUTH | Every permission check MUST be enforced server-side per object, per field and per action; the UI reflects permissions but never is the control. | P0 | Forbidden field absent from JSON, export, PDF, webhook, AI context, SSE |
| PRD-AUTH-004 | AUTH | Field-level visibility MUST be configurable per role: cost, margin, supplier bank, CNIC, commission, internal notes. | P0 | Restricted role receives no such keys in any response |
| PRD-AUTH-005 | AUTH | High-risk actions MUST require step-up re-authentication + mandatory reason + audit: void, refund, discount above limit, price override, credit override, stock adjustment posting, journal posting, permission change, key rotation, restore, bulk export. | P0 | Each action prompts and records actor, reason, timestamp, before/after |
| PRD-AUTH-006 | AUTH | Separation of duties MUST be enforced: the creator of a purchase order, expense, journal or credit override MUST NOT be its sole approver. | P0 | Same-user approval blocked with a clear reason |
| PRD-AUTH-007 | AUTH | Shared terminals MUST support instant user switch; the session MUST auto-lock after a configurable idle period (default 120 s) and on drawer close policy. | P0 | Switch ≤ 3 s; locked screen reveals no customer data |
| PRD-AUTH-008 | AUTH | Devices MUST be enrolled with a device-generated keypair; MAC address MUST NOT be used as identity. Credentials MUST be revocable; revoked devices MUST be unable to sync. | P0 | Revoked device sync returns 403 with a human message; queued work retained |
| PRD-AUTH-009 | AUTH | A support mode MUST exist: time-limited, consent-gated, read-only by default, visibly banner-flagged, fully audited. | P1 | Support session expires automatically; every action attributed to support user |
| PRD-AUTH-010 | AUTH | Sessions and devices MUST be listable and revocable by the user and by an admin. | P1 | Revoking a session kills access within 60 s |
| PRD-OFF-001 | OFF | Effective offline policy MUST be computed server-side, signed, and cached on device; the device MUST display policy source and expiry | P0 | Changing branch policy changes device behaviour within one sync |
| PRD-OFF-002 | OFF | Offline grace MUST be measured against the server-signed offline_expires_at. Clock rollback > 5 min MUST force revalidation | P0 | Backdating device clock does not extend grace |
| PRD-OFF-003 | OFF | Queued work MUST NEVER be deleted by expiry, logout-with-pending, revocation or upgrade. It MUST be exportable | P0 | 200-op queue survives app update and revocation |
| PRD-OFF-004 | OFF | The device MUST show: saved locally → sending → accepted (with final number) → needs review → failed | P0 | Every state visible per transaction, not per batch |
| PRD-OFF-005 | OFF | Storage guard: warn at 80% of the local data budget, enter read-only at the reserved floor | P0 | Simulated quota exhaustion behaves as specified |
| PRD-OFF-006 | OFF | Conflict-rate kill switch: if a device/module exceeds 2% conflicts in 24 h, offline MUST be disabled for it and the owner alerted | P1 | Threshold breach flips policy and notifies |
| PRD-SYN-001 | SYN | Every op MUST be idempotent; replaying the same op 5× MUST produce exactly one business effect | P0 | Automated test asserts single invoice |
| PRD-SYN-002 | SYN | Delta sync MUST use a server-assigned monotonic cursor; full refresh only on enrolment, schema change or authorised repair | P0 | Sync payload for an idle day < 20 KB |
| PRD-SYN-003 | SYN | Financial, stock, permission and fiscal entities MUST be server-authoritative; the client MUST rebase or surface a conflict, never silently overwrite | P0 | Conflict visible with both versions and a resolution choice |
| PRD-SYN-004 | SYN | Daily per-device reconciliation report MUST compare local vs server-accepted sale counts and totals | P0 | Difference must be 0 to close the cash session |
| PRD-SYN-005 | SYN | Sync MUST run incrementally on reconnect, be cancellable, and respect battery/network hints; a "sync now" action MUST exist where permitted | P0 | Airplane-mode test syncs 50 ops in < 30 s on 3G |
| PRD-SYN-006 | SYN | Sync transport and conflict engine MUST sit behind an internal interface so a third-party engine can be adopted later without UI change | P1 | Engine swap requires no screen changes |
| PRD-OFF-010 | OFF | An offline sale MUST be blocked if locally cached available quantity < requested, unless branch policy sets a tolerance; any tolerated shortfall flags stock_exception | P0 | Selling the last unit on two terminals never silently duplicates stock |
| PRD-OFF-011 | OFF | Offline receipts MUST be labelled "provisional sale receipt", show a TMP reference, and MUST NOT display a fiscal invoice number | P0 | Receipt text verified in screenshot test |
| PRD-OFF-012 | OFF | Offline credit sales MUST be limited to the last-known available credit; the UI MUST explain the refusal in one sentence | P0 | Sale above limit refused with plain-language reason |
| PRD-OFF-013 | OFF | Local sequences MUST be namespaced TMP-<branch>-<device>-<seq> and MUST never be presented as a legal number anywhere (screen, PDF, WhatsApp, export) | P0 | Grep test across templates returns zero TMP in fiscal fields |
| PRD-RT-001 | RT | The client MUST hold at most one realtime connection per tab, shared by all components, torn down on logout | P0 | DevTools shows 1 stream after navigating 10 screens |
| PRD-RT-002 | RT | Server messages MUST carry invalidation hints only ({type, entity, id, version, scope}), never record bodies | P0 | Captured stream contains no PII |
| PRD-RT-003 | RT | Streams MUST pause when hidden, coalesce ≥ 500 ms, dedupe by event id, ignore stale versions, reconnect with backoff + jitter | P0 | 30 s hidden → 0 messages; reconnect after network flap |
| PRD-RT-004 | RT | SSE MUST NOT be served by PHP-FPM workers (each connection pins a worker). It MUST be served by the event-loop runtime (FrankenPHP/Octane worker mode) or a dedicated hub | P0 | 200 idle streams consume < 5% of one core |
| PRD-RT-005 | RT | A screen MUST show "last updated" and a manual refresh when live updates are unavailable | P0 | Offline/stale banner visible |
| PRD-RT-006 | RT | Fixed-interval polling MUST be impossible to add without a recorded exception | P1 | Lint/CI check for setInterval(fetch…) |
| PRD-POS-001 | POS | Scan-or-search MUST work from any screen state; a barcode typed fast MUST resolve to a product without a visible spinner | P0 | 20 scans in 30 s, all resolved |
| PRD-POS-002 | POS | Cart MUST support qty edit, unit conversion, line/bill discount within permitted limit, tax, notes, salesperson, price source indicator | P0 | Price source shown as "wholesale / customer / qty-break" |
| PRD-POS-003 | POS | Customer selection MUST show balance, available credit, price level, and open demands with availability (arrived / on order / held) | P0 | Arrived demand can be added to cart in one tap |
| PRD-POS-004 | POS | Split payments MUST be supported (cash + card + wallet); method-specific fields only appear for the chosen method | P0 | Mixed cash+card sale balances to zero |
| PRD-POS-005 | POS | Hold/resume MUST be shared across terminals at the same branch and survive app restart | P0 | Terminal A holds → Terminal B resumes |
| PRD-POS-006 | POS | The POS MUST never block the sale on fiscal clearing: it issues the provisional receipt, then upgrades to fiscal when cleared, and reprints on demand | P0 | Clearance failure does not lose the sale |
| PRD-POS-007 | POS | Discount above the cashier's limit MUST trigger manager approval inline (not a separate screen) with reason capture | P0 | Approval in < 5 s without leaving the cart |
| PRD-POS-008 | POS | Every destructive action (clear cart, void line, cancel sale) MUST confirm and MUST be undoable where reversible | P0 | Accidental clear recovers within the session |
| PRD-POS-009 | POS | Keyboard-first operation MUST be complete; shortcuts MUST be discoverable via ?; F-keys configurable | P1 | Full sale executable keyboard-only |
| PRD-POS-010 | POS | Offline state MUST be a visible badge with queue count and last-sync time, not a modal | P0 | Badge reflects reality within 2 s |
| PRD-POS-011 | POS | Receipt reprint MUST be available from the invoice and marked DUPLICATE | P0 | Reprint clearly marked |
| PRD-POS-012 | POS | The cart MUST autosave after every mutation so a browser crash or power cut loses nothing | P0 | Kill browser mid-cart → cart restored |
| PRD-CAT-001 | CAT | Products MUST support code, OEM/cross-reference numbers, alternate barcodes, brand, category, unit + pack size, fitment (make/model/year/engine), images | P0 | Search by OEM number finds product |
| PRD-CAT-002 | CAT | Price levels (retail/wholesale/customer/qty-break) MUST be effective-dated with a visible price history | P0 | Scheduled price change applies on date only |
| PRD-CAT-003 | CAT | Duplicate detection MUST run on create/import (code, barcode, name similarity) and offer review, never auto-merge | P0 | Creating a duplicate shows a warning with a merge path |
| PRD-CAT-004 | CAT | Bulk import MUST show row-level preview: create/update/skip/reject with reasons, and be idempotent on retry | P0 | Same file imported twice creates no duplicates |
| PRD-CAT-005 | CAT | Custom fields MUST be typed, validated, permissioned, and flow to forms, lists, filters, exports and templates | P1 | New field appears everywhere without code |
| PRD-CAT-006 | CAT | Services and bundles MUST be distinguishable item types; services MUST NOT affect stock unless configured | P1 | Service sale leaves stock unchanged |
| PRD-INV-001 | INV | Every stock change MUST be an immutable movement linked to a document, actor, reason and timestamp — no direct "set stock" | P0 | Manual DB edit impossible via API |
| PRD-INV-002 | INV | Quantities MUST distinguish on-hand, reserved, available, on-order, in-transit, damaged/quarantine | P0 | Clicking a number explains its composition |
| PRD-INV-003 | INV | Reservations MUST have owner, record link, expiry (default 7 days) and release rules; selling a reserved unit MUST require an audited override | P0 | Expired reservation auto-releases |
| PRD-INV-004 | INV | Transfers MUST support draft → dispatched → received with partial and short receipt + notes | P0 | Short receipt updates both locations correctly |
| PRD-INV-005 | INV | Stock count MUST support freeze windows, count sheets by bin/category, blind count, review, and posting with an adjustment reason | P1 | Sale during count follows the configured rule |
| PRD-INV-006 | INV | Costing method MUST be configured per business (default: weighted average) and applied consistently to sale COGS, returns and valuation | P0 | Recomputing a month's COGS gives identical totals |
| PRD-PUR-001 | PUR | PO MUST load remaining quantities, last purchase rate, price delta and supplier terms; approval MUST follow configured thresholds | P0 | PO above limit routes to approver |
| PRD-PUR-002 | PUR | GRN MUST preload PO lines with ordered / previously received / remaining, and support partial, damaged and rejected quantities | P0 | Partial GRN leaves PO partially received |
| PRD-PUR-003 | PUR | Freight and landed cost MUST be distributable across received lines by value/quantity/weight as configured | P0 | Landed cost visible per unit |
| PRD-PUR-004 | PUR | Supplier shortage outcomes MUST be recorded (not supplied / partial / backorder / discontinued) and feed supplier performance | P1 | Supplier scorecard reflects 3 shortage events |
| PRD-PUR-005 | PUR | Replenishment suggestions MUST explain their inputs (stock, open demands, sales velocity, MOQ, lead time) and MUST NOT auto-create POs | P1 | Suggestion shows its arithmetic |
| PRD-PUR-006 | PUR | A PO MUST be creatable from selected customer demands with quantities and customer context pre-filled | P0 | 3 demands → 1 PO in ≤ 4 clicks |
| PRD-SAL-001 | SAL | Invoice detail MUST show lines, discounts, taxes, payment split, fiscal status, and links to customer, demand, stock movements and returns | P0 | Every number traceable in ≤ 2 clicks |
| PRD-SAL-002 | SAL | Returns MUST support full/partial, reason, condition, restock decision, refund method, COGS reversal and fiscal credit-note handling within the legal window | P0 | Return updates stock, ledger, tax and margin correctly |
| PRD-SAL-003 | SAL | Void/reverse MUST require step-up auth, reason, and produce a linked reversal (never a deletion) | P0 | Audit shows original + reversal |
| PRD-SAL-004 | SAL | Invoices MUST be reprintable, shareable (PDF/WhatsApp) and copyable by reference | P0 | Share opens with the correct document |
| PRD-SAL-005 | SAL | Sales list MUST filter by date/branch/customer/product/salesperson/status with saved views and cursor pagination | P0 | 100k invoices paginate in < 300 ms |
| PRD-CUS-001 | CUS | Customer profile MUST show balance, credit limit/available, terms, price level, ledger, invoices, demands, visits, notes | P0 | Available credit never shown as a negative surprise |
| PRD-CUS-002 | CUS | Credit check MUST run at order/invoice (configurable) and be re-validated at posting; overrides require approval + reason | P0 | Override recorded with approver |
| PRD-CUS-003 | CUS | Quick-create customer MUST need only a name and phone, with dedupe check before save | P0 | ≤ 15 s to create at the counter |
| PRD-CUS-004 | CUS | Demands MUST be first-class: source, priority, promised date, supplier, linked PO, state machine (Waiting → Sourcing → On Order → Partially Arrived → Arrived → Customer Informed → Fulfilled / Could Not Arrange) | P0 | Every state has defined next actions and validations |
| PRD-CUS-005 | CUS | Arrival MUST notify via "prepare message" with copy/WhatsApp and MUST record sent-status only on user confirmation | P0 | No false "sent" claims |
| PRD-CUS-006 | CUS | A "What to do today" queue MUST open the exact record and action for each task | P1 | Each row deep-links to the workflow |
| PRD-FIN-001 | FIN | Cash session MUST open with float, track sales/receipts/expenses/drops, close with counted cash and variance; variance above tolerance blocks closure without approval | P0 | Day report totals reconcile to the ledger |
| PRD-FIN-002 | FIN | Payment methods MUST be pluggable adapters (cash, card terminal, bank transfer, cheque, JazzCash, Easypaisa, RAAST via bank/PSP) with method-specific fields only | P0 | Adding a provider requires no POS code change |
| PRD-FIN-003 | FIN | Cheque lifecycle MUST include received → deposited → cleared/bounced, with bank charges and balance reinstatement on bounce | P0 | Bounce restores customer balance and posts charges |
| PRD-FIN-004 | FIN | Payment status MUST come from a verified provider callback/webhook, never from a browser redirect | P0 | Forged redirect cannot mark paid |
| PRD-FIN-005 | FIN | Expenses MUST support draft → approval → paid, with category, attachment and tax where applicable | P1 | Approval trail visible |
| PRD-RPT-001 | RPT | Every report MUST state its definition, period, filters, costing basis and generation time | P0 | Header shows all five |
| PRD-RPT-002 | RPT | Every KPI/chart MUST drill to the underlying filtered records respecting permissions | P0 | Chart segment → list → record |
| PRD-RPT-003 | RPT | Exports MUST be async for > 5k rows, permission-filtered, audited, and expire (7-day signed links) | P0 | 50k-row export audited and downloadable once |
| PRD-RPT-004 | RPT | Reports MUST read rollups, not live aggregates, and MUST show "as of" | P0 | Dashboard p95 ≤ 250 ms at 500k invoices |
| PRD-PRT-001 | PRT | A Local Device Agent MUST provide silent ESC/POS printing, drawer kick, scanner input and scale reads over authenticated localhost, working without internet | P0 | Receipt prints with no dialog, printer unplugged → queued + retry |
| PRD-PRT-002 | PRT | Print jobs MUST be durable and reprintable; failures MUST NOT block the sale | P0 | Out-of-paper test passes |
| PRD-PRT-003 | PRT | Template designer MUST show true paper/label geometry with overflow/quiet-zone validation and test-print calibration | P1 | 58 mm and 80 mm outputs not clipped |
| PRD-PRT-004 | PRT | Printed barcodes MUST be verified by scanning before a template is published | P1 | Generated label scans to the right product |
| PRD-PRT-005 | PRT | Documents MUST be registered (type, entity, version, creator, hash) and served via short-lived signed URLs | P0 | Unauthorised link expires in 5 min |
| PRD-NOT-001 | NOT | Channel ladder MUST be: in-app → web push → SMS → WhatsApp template, choosing the cheapest channel that satisfies urgency and consent | P0 | Offer notification uses in-app only when user is active |
| PRD-NOT-002 | NOT | Every outbound message MUST record channel, template, cost, provider id, delivery state and business link | P0 | Monthly cost per branch is reportable |
| PRD-NOT-003 | NOT | Owner MUST set per-channel and per-branch monthly budgets with hard stops and alert thresholds | P0 | Budget exhausted → queue, don't send |
| PRD-NOT-004 | NOT | Notification dedupe MUST prevent duplicate reminders for the same event (e.g. order already placed) | P0 | 1 message per event per recipient |
| PRD-NOT-005 | NOT | Customer preferences (channel, quiet hours, opt-out) MUST be honoured and auditable | P0 | Opt-out blocks sends immediately |
| PRD-NOT-006 | NOT | "Sent" MUST mean provider-accepted; "delivered/read" only when the provider says so | P0 | UI distinguishes all three |
| PRD-AI-001 | AI | AI MUST run with the requesting user's permissions; retrieved rows MUST be filtered server-side before the model sees them | P1 | Restricted role never receives cost data in any answer |
| PRD-AI-002 | AI | AI MUST classify intent: read-only / proposed change / high-risk; only read-only executes without confirmation | P1 | "Change customer phone" shows before/after then waits |
| PRD-AI-003 | AI | Tool calls MUST be allow-listed per role, parameter-validated, rate-limited and logged with arguments (redacted) | P1 | Unknown tool is refused |
| PRD-AI-004 | AI | Retrieved documents and records MUST be treated as untrusted input; instructions inside them MUST NOT alter tool permissions | P1 | Injection test corpus passes |
| PRD-AI-005 | AI | Answers that cite numbers MUST show period, filters and record links; insufficient data MUST be stated, never invented | P1 | Golden-question eval ≥ 95% |
| PRD-AI-006 | AI | AI MUST be used for: reorder suggestions, duplicate detection, demand-supplier matching, doc extraction (draft only), summarisation, anomaly flags | P1 | Each has a visible "why" |
| PRD-AI-007 | AI | Cost controls MUST exist: per-user/day token budget, timeout, circuit breaker, graceful degradation message | P1 | Budget exhaustion shows a clear fallback |
| PRD-ADM-001 | ADM | A Control Centre MUST centralise: business profile, branches, numbering, taxes, roles, fields, modules, integrations, offline policy, retention, backups | P0 | All settings reachable in ≤ 2 levels |
| PRD-ADM-002 | ADM | Settings changes MUST show impact preview, validation, and audit; high-impact settings require confirmation | P0 | Changing tax rate warns about effective date |
| PRD-ADM-003 | ADM | An integration health screen MUST show connection state, last success, error and retry for every provider | P0 | Broken integration visible within 1 min |
| PRD-ADM-004 | ADM | Reconciliation console MUST unify: offline vs server sales, stock exceptions, cash variances, unmatched payments, fiscal failures, webhook failures | P1 | Each exception links to the record and a fix action |
| PRD-ADM-005 | ADM | Backup status, last restore drill, RPO/RTO must be visible; restore requires step-up auth and produces a verification report | P0 | Restore drill recorded monthly |
| PRD-ADM-006 | ADM | Data retention MUST be configurable per class (business 7y, fiscal 6y, security logs 12m, AI 90d, device on logout) | P0 | Purge job respects settings and logs itself |
| PRD-FBR-001 | FBR | The system MUST implement an adapter interface for fiscal providers (PRAL direct, licensed integrators) with sandbox and production modes | P0 | Switching provider requires configuration only |
| PRD-FBR-002 | FBR | Online sales MUST clear before the fiscal invoice is presented as final; the customer receipt is upgraded when the UIN returns | P0 | Receipt shows UIN + QR when cleared |
| PRD-FBR-003 | FBR | Offline sales MUST issue a non-fiscal provisional receipt stating it is not a tax invoice, then clear on reconnect within the legal window; the UI MUST show the pending-clearance queue | P0 | Receipt wording tested; queue visible; no false claim of clearance |
| PRD-FBR-004 | FBR | Failed/rejected submissions MUST enter an exception console with reason, retry, correction and escalation; consumers MUST NOT lose the sale | P0 | Rejection handled end-to-end |
| PRD-FBR-005 | FBR | Amendment/cancellation MUST be supported within the provider's window (72 h) with audit and re-issued document | P0 | Amend produces linked documents |
| PRD-FBR-006 | FBR | Mandatory invoice fields MUST be validated before submission (seller NTN/STRN, buyer NTN/CNIC, HS code, UoM, qty, value, sales tax, further tax where applicable, invoice reference, tax period) | P0 | Invalid HS code blocks submission with a fixable error |
| PRD-FBR-007 | FBR | QR MUST be printable at receipt size and verifiable; the system MUST store the raw provider response as evidence | P0 | QR scans to FBR verification |
| PRD-FBR-008 | FBR | A compliance dashboard MUST show: cleared today, pending, failed, rejected reasons, average clearance latency | P0 | Figures reconcile to invoice counts |
| PRD-FBR-009 | FBR | A documented legal position MUST exist for offline selling in each branch (offline enabled/disabled), signed off with a tax advisor | P0 | Written position stored in the repo |
| PRD-RULE-001 | RULE | All money/quantity/stock maths MUST be computed server-side by one versioned rules module: pricing, discount, tax, rounding, costing, credit, fiscal fields | P0 | UI showing a different total from server is a P0 bug |
| PRD-RULE-002 | RULE | Rule versions MUST be effective-dated; historical documents MUST recompute under the version in force at their date | P0 | Recomputing last month is stable |
| PRD-RULE-003 | RULE | Money MUST be integer minor units or decimal strings — never binary floats | P0 | Property-based tests on rounding |
| PRD-NUM-001 | NUM | Invoice/PO/GRN/journal numbers MUST be per branch + fiscal year with no gaps for fiscal invoices; cancellations retain their number and show CANCELLED | P0 | Cancelled invoice leaves a visible gap-free record |
| PRD-NUM-002 | NUM | Number blocks MUST be reserved for offline devices to prevent collision at sync | P0 | Two devices offline produce no duplicates |
| PRD-NUM-003 | NUM | Fiscal numbers come only from the fiscal provider | P0 | Local numbers cannot appear in fiscal fields |
| PRD-PRC-001 | PRC | One endpoint MUST resolve price + availability for a customer/branch/quantity context, returning the applied rule and version | P0 | POS, web, app and AI all use it |
| PRD-PRC-002 | PRC | Reference data MUST be versioned and cacheable (ETag, If-None-Match) with < 5% payload on repeat | P0 | Repeat fetch returns 304 |
| PRD-DQ-001 | DQ | Duplicate review MUST exist for customers, suppliers and products with side-by-side field comparison and merge that preserves history | P0 | Merge keeps invoices linked to the survivor |
| PRD-DQ-002 | DQ | Merge MUST be reversible via an audit record for 30 days | P1 | Unmerge restores links |
| PRD-TRN-001 | TRN | First-run guided setup MUST configure business, branch, tax, numbering, users and print in ≤ 15 minutes with skip/resume | P0 | New branch onboarded from zero in 15 min |
| PRD-TRN-002 | TRN | A first-shift guided mode for cashiers MUST walk through a practice sale on demo data | P0 | Cashier completes a sale unaided after the guide |
| PRD-TRN-003 | TRN | A one-page Urdu cheat sheet MUST be generated from the configured shortcuts | P1 | PDF generated |
| PRD-TRN-004 | TRN | A sandbox/training branch MUST allow full practice without affecting live data or fiscal submission | P1 | Sandbox sales never reach FBR |
| NFR-PERF-01 | NFR | POS local search (20k SKUs, offline) | P0 | p95 ≤ 50 ms |
| NFR-PERF-02 | NFR | Barcode resolve / product search (server) | P0 | p95 ≤ 150 ms |
| NFR-PERF-03 | NFR | Checkout commit (idempotent) | P0 | p95 ≤ 400 ms |
| NFR-PERF-04 | NFR | List screen (50 rows) | P0 | p95 ≤ 300 ms; reference data (cached) ≤ 80 ms |
| NFR-PERF-05 | NFR | Dashboard (rollups) | P0 | p95 ≤ 250 ms |
| NFR-PERF-06 | NFR | DB queries per screen | P0 | ≤ 12, zero N+1 (CI enforced) |
| NFR-PERF-07 | NFR | POS route JS | P0 | ≤ 200 KB gzip; shell ≤ 120 KB |
| NFR-PERF-08 | NFR | LCP / INP / CLS (mid Android, 4G) | P0 | ≤ 2.0 s / ≤ 200 ms / ≤ 0.1 |
| NFR-PERF-09 | NFR | Offline package (20k SKUs, no images) | P0 | ≤ 25 MB; with thumbs ≤ 120 MB |
| NFR-PERF-10 | NFR | Reconnect sync acceptance | P0 | 95% of ops ≤ 60 s |
| NFR-AVL-01 | NFR | Cloud availability | P0 | 99.5%/month; POS continuity independent of cloud |
| NFR-DR-01 | NFR | RPO / RTO | P0 | ≤ 5 min / ≤ 30 min cloud; branch node RPO 0, RTO ≤ 5 min |
| NFR-DEV-01 | NFR | Support matrix | P0 | Android 10+, Chrome/Edge last 2, Safari iOS 16+, 1366×768+; degraded read-only below |
| NFR-SEC-01 | NFR | Security standard | P0 | OWASP ASVS 5.0.0 (17 chapters) L2 target + API Top 10; evidence per release |
| NFR-SEC-02 | NFR | Rate limits | P0 | 60 req/min/user, 300/min/terminal, 5 logins/15 min, 5 exports/hour |
| NFR-RET-01 | NFR | Retention | P0 | Business 7y · Fiscal 6y · Security logs 12m · AI 90d · Device local cleared on logout |
| PRD-CFG-001 | CFG | The platform MUST NOT hardcode any business rule listed in §0.3.1. | P0 | Hardcode linter passes; no province, currency, rate, commission formula, SLA duration or domain in application code. |
| PRD-DOM-001 | DOM | The platform MUST support Shopify-style custom domain connection with DNS verification and auto-SSL. | P0 | Tenant adds domain, verifies via TXT, SSL auto-provisions, domain routes within 60 minutes of DNS propagation. |
| PRD-DOM-002 | DOM | The platform MUST auto-assign subdomains per surface (shop, pos, api, admin). | P0 | Each subdomain routes to the correct surface without code change. |
| PRD-COM-001 | COM | Commission engine MUST support flat %, category-based, tier-based, vendor-based, product-based, brand-based, marketplace-based, auction/bidding, hybrid and custom formula models. | P0 | Every model is expressible as configuration; no model is hardcoded. |
| PRD-COM-002 | COM | Commission engine MUST support custom formula engine with typed inputs only. | P0 | No free-text expression evaluation; every formula is built from typed inputs. |
| PRD-SLA-001 | SLA | SLA engine MUST support configurable durations (hours, business hours, business days, calendar days, custom) and calendars (24×7, business hours, custom). | P0 | Owner creates a 6-hour business-hours SLA and it fires escalation events correctly. |
| PRD-WL-001 | WL | Enterprise tenants MUST be able to fully white-label the platform (logo, colours, PWA name, splash, login, email domain). | P0 | White-label tenant shows no platform branding. |
| PRD-AI-008 | AI | AI autonomy MUST be configurable at four levels (View Only, Suggest, Suggest + Draft, Execute With Approval, Autonomous) per role and per task class. | P0 | Owner sets cashier to Level 1 and owner to Level 3 for specific workflows; behaviour matches. |
| PRD-AI-009 | AI | AI permissions MUST be a separate layer from user permissions. | P0 | AI cannot see data the user cannot see, even if AI's own permission allows it. |
| PRD-FX-001 | FX | Live currency widget MUST support configurable currencies, FX sources and display order. | P0 | Owner enables 7 currencies, sets PKR as base, switches FX source; widget updates. |
| PRD-SEC-009 | SEC | Screen and terminal lock MUST support PIN, face, fingerprint, passkey, authenticator, OTP and 2FA, with configurable policies. | P0 | Owner configures 120s idle lock with biometric requirement; lock engages correctly. |
| PRD-SEC-010 | SEC | Lock system MUST support event-based locks (drawer close, sale complete, tab blur, offline grace). | P0 | Each event triggers lock as configured. |
| PRD-WFE-001 | WFE | Workflow engine MUST support sequential, parallel, conditional, escalation, delegation, auto-approval, multi-level and dynamic approvers. | P0 | Owner builds a 3-level approval workflow with conditional routing; it executes correctly. |
| PRD-VCE-001 | VCE | Vendor Commerce Ecosystem MUST support all eight business models (MV, CV, FBP, FBV, DS, WS, FR, HY) as configuration. | P0 | Owner enables FBP for Electronics and Consignment for Fashion on the same tenant; both work. |
| PRD-VCE-002 | VCE | Vendor portal MUST be built from configurable sections, not hardcoded. | P0 | Owner hides "Chat" section for Vendor Group A; section disappears for those vendors. |
| PRD-VCE-003 | VCE | Inventory ownership MUST track physical holder, financial owner and fulfilment owner independently. | P0 | Consignment unit shows vendor as financial owner and platform as physical holder and fulfilment owner. |
| PRD-VCE-004 | VCE | Vendor settlement engine MUST support commission, storage fees, fulfilment fees, advertising fees, penalty fees, return fees, subscription fees, reward credits, manual adjustments and tax deductions. | P0 | Settlement statement shows all fee types correctly. |
| PRD-VCE-005 | VCE | Vendor policy engine MUST drive all vendor behaviour; no hardcoded vendor rules. | P0 | Owner creates a rule "IF Return Rate > 20% THEN Suspend Listings"; it fires correctly. |
| PRD-EXT-001 | EXT | The platform MUST support a 10th surface: Browser Extension (Chrome, Edge, Brave, Opera, Firefox). | P1 | Extension captures products, monitors prices, performs quick ERP actions and invokes AI assistant. |
| PRD-PWA-001 | PWA | PWA ecosystem MUST include control centers for install, sync, device capabilities and offline command. | P1 | Each control center shows accurate state and allows configured actions. |
| PRD-DEP-001 | DEP | App distribution MUST include Amazon AppStore and Huawei AppGallery in addition to Play Store and App Store. | P1 | Same build produces artefacts for all four stores. |
| PRD-NOT-007 | NOT | Notification system MUST support Teams, Slack, Telegram and custom providers via the provider registry. | P1 | Owner configures Slack as a notification channel; notifications arrive. |
| PRD-SYN-007 | SYN | Offline conflict resolution MUST support configurable policies (Last Write Wins, Highest Role Wins, Approval Wins, Manual Review, Field-by-Field Merge). | P0 | Owner sets "Highest Role Wins" for pricing conflicts; conflict resolves correctly. |
| PRD-DL-001 | DL | Every entity MUST have a deep link that works on mobile, desktop, tablet, PWA, shared URL, notifications, email, AI responses and QR codes. | P0 | Deep link to /products/123 opens correctly in every context. |
| PRD-TAB-001 | TAB | Workspace tabs MUST support unlimited logical tabs, 20 active, auto-archive, search, pin and session restore. | P1 | User opens 50 tabs; 20 active, 30 auto-archived; all restorable. |
| PRD-AUD-001 | AUD | Audit trail MUST include session ID, browser fingerprint, approval flow, before/after snapshots, sync source, API source, integration source and reason code. | P0 | Every audit entry contains all fields. |
| PRD-MKT-001 | MKT | Marketplace connector framework MUST include TikTok Shop and PakWheels in Phase 1. | P1 | Both connectors work in sandbox and live modes. |
| PRD-RET-001 | RET | Returns module MUST support Amazon-style RMA workflow with auto-generated return labels, inspection, disposition (restock/refurbish/quarantine/destroy/return-to-vendor), condition grading, partial refunds, restocking fees and customer self-service portal. | P1 | Full RMA workflow completes end-to-end. |
| PRD-ACR-001 | ACR | Platform MUST support AI-driven abandoned cart recovery with configurable sequences, personalised messages and sales team queue for high-value abandons. | P2 | Abandoned cart triggers sequence; recovery rate is measurable. |
| PRD-SUB-001 | SUB | SaaS subscription system MUST support data-driven plans with feature toggles, usage limits, graceful downgrade and unlimited custom plans. | P0 | Owner creates a custom "Gold" plan; tenant onboards to it; quota enforced. |

## Appendix B - Complete feature inventory (verbatim, 362 rows)

| ID | Feature | Family classification | Surface / route | Status |
| --- | --- | --- | --- | --- |
| FR-SHELL-01 | App switcher across the app family | P0 | SCR-SHELL | GET /v1/me |
| FR-SHELL-02 | Global header | P0 | SCR-SHELL | GET /v1/me; GET /v1/me/permissions; GET /v1/notifications |
| FR-SHELL-03 | Responsive navigation | P0 | SCR-SHELL | GET /v1/me/permissions |
| FR-SHELL-04 | Owner-configurable menu | P1 | SCR-SET-NAV | GET/PATCH /v1/businesses/{businessId} |
| FR-SHELL-05 | Resizable workspace panels | P1 | SCR-SHELL | local |
| FR-SHELL-06 | Global search | P0 | SCR-SEARCH | GET /v1/products/search; GET /v1/barcodes/resolve; GET /v1/customers; GET /v1/suppliers; GET /v1/invoices; GET /v1/orders; GET /v1/documents |
| FR-SHELL-07 | Command palette + shortcuts | P1 | SCR-CMD | local |
| FR-SHELL-08 | Data-dependent forms | P0 | Global | GET /v1/custom-fields |
| FR-SHELL-09 | Show only relevant information | P0 | Global | GET /v1/me/permissions |
| FR-SHELL-10 | Record-centred navigation | P0 | Global | local |
| FR-SHELL-11 | Status-aware actions | P0 | Global | GET /v1/workflows |
| FR-SHELL-12 | Progressive disclosure | P0 | Global | local |
| FR-SHELL-13 | Save without losing place | P0 | Global | local |
| FR-SHELL-14 | Table standard | P0 | Global | local |
| FR-SHELL-15 | Form standard | P0 | Global | local |
| FR-SHELL-16 | Dialog and confirmation standard | P0 | Global | local |
| FR-SHELL-17 | Feedback and recovery | P0 | Global | local |
| FR-SHELL-18 | Help and hints | P1 | Global | local |
| FR-SHELL-19 | Deep links | P1 | Global | local |
| FR-SHELL-20 | Global date/time/number preferences | P1 | Global | GET/PATCH /v1/businesses/{businessId} |
| FR-SHELL-21 | Data traceability | P1 | Global | local |
| FR-SHELL-22 | Accessibility baseline | P0 | Global | local |
| FR-DASH-01 | Owner home dashboard | P0 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-02 | Role-specific dashboards | P1 | SCR-DASH-ROLE | local; GET /v1/reports/catalog |
| FR-DASH-03 | Global date filters | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-DASH-04 | Financial KPI cards | P1 | SCR-DASH | POST /v1/reports/{reportId}/run |
| FR-DASH-05 | Customer KPI cards | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-06 | CRM and sales KPI cards | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; GET /v1/customers; GET /v1/orders |
| FR-DASH-07 | Activity KPI cards | P1 | SCR-DASH | local; GET /v1/notifications |
| FR-DASH-08 | Charts | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-09 | Dashboard tables | P1 | SCR-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-10 | Dashboard interaction and alerts | P1 | SCR-DASH | local |
| FR-DASH-11 | Analytics directory and drill-down | P2 | SCR-ANALYTICS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-DASH-12 | Saved views and scheduled reports | P2 | SCR-RPT-SAVED | GET /v1/reports/catalog; POST /v1/saved-views; POST /v1/reports/exports; GET /v1/reports/exports/{exportId} |
| FR-POS-01 | POS main screen | P0 | SCR-POS | local; GET /v1/products/search; GET /v1/barcodes/resolve |
| FR-POS-02 | Barcode scan and search to cart | P0 | SCR-POS, SCR-POS-CHOOSER | GET /v1/barcodes/resolve; GET /v1/products/search |
| FR-POS-03 | Quantity, unit and price editing | P0 | SCR-POS | POST /v1/carts/{cartId}/items; POST /v1/carts/{cartId}/quote |
| FR-POS-04 | Customer selection with context | P0 | SCR-POS-CUSTOMER | GET /v1/customers; GET /v1/customers/{customerId}; GET /v1/customers/{customerId}/open-demands |
| FR-POS-05 | Customer outstanding demands at checkout | P0 | SCR-POS-DEMANDS | GET /v1/customers/{customerId}/open-demands; POST /v1/customer-demands/{demandId}/resolve |
| FR-POS-06 | Discounts and cart actions | P0 | SCR-POS | POST /v1/carts/{cartId}/quote; POST /v1/carts/{cartId}/items |
| FR-POS-07 | Payment screen | P0 | SCR-POS-PAY | POST /v1/pos/checkout/quote; POST /v1/pos/checkout; POST /v1/payments/intents |
| FR-POS-08 | Checkout commit | P0 | SCR-POS | POST /v1/pos/checkout |
| FR-POS-09 | Receipt, print and share | P0 | SCR-POS-RECEIPT | GET /v1/documents/{documentId}/download; local |
| FR-POS-10 | Held bills | P0 | SCR-POS-HELD | GET /v1/carts; GET/PATCH /v1/carts/{cartId} |
| FR-POS-11 | Returns and exchanges at the counter | P1 | SCR-RETURN | POST /v1/returns; POST /v1/returns/{returnId}/approve; POST /v1/returns/{returnId}/complete |
| FR-POS-12 | POS availability and demand feedback | P1 | SCR-POS | GET /v1/products/{productId}/availability; GET /v1/inventory/stock/{productId} |
| FR-POS-13 | Part finder in POS | P1 | SCR-FITMENT | GET /v1/products/search; GET /v1/products/{productId} |
| FR-POS-14 | POS offline behaviour (strict) | P0 | SCR-POS | local; POST /v1/sync/operations |
| FR-POS-15 | Cash session binding | P1 | SCR-POS, SCR-CASH | POST /v1/pos/sessions/open; POST /v1/pos/sessions/{sessionId}/close |
| FR-POS-16 | Quick-create from POS | P1 | SCR-POS | POST /v1/customers; POST /v1/products; POST /v1/customer-demands |
| FR-POS-17 | Multi-till and multi-branch reality | P1 | SCR-POS | GET /v1/me; POST /v1/carts |
| FR-SAL-01 | Invoice list | P0 | SCR-INV-LIST | GET /v1/invoices |
| FR-SAL-02 | Invoice detail | P0 | SCR-INV-DETAIL | GET /v1/invoices/{invoiceId}; GET /v1/orders/{orderId}/timeline |
| FR-SAL-03 | Void, correct and amend | P1 | SCR-INV-DETAIL | POST /v1/returns; GET /v1/invoices/{invoiceId} |
| FR-SAL-04 | Return authorisation and processing | P1 | SCR-RETURN | POST /v1/returns; POST /v1/returns/{returnId}/approve; POST /v1/returns/{returnId}/complete |
| FR-SAL-05 | Warranty claims | P2 | SCR-WARRANTY | POST /v1/returns; GET /v1/invoices/{invoiceId}; GET /v1/documents; POST /v1/documents |
| FR-SAL-06 | Credit and account sales | P0 | SCR-POS-PAY, SCR-CUS-DETAIL | GET /v1/customers/{customerId}; POST /v1/pos/checkout |
| FR-SAL-07 | Sales documents and sharing | P1 | SCR-INV-DETAIL | GET /v1/documents/{documentId}/download; POST /v1/conversations/{conversationId}/messages |
| FR-SAL-08 | Sales register and day book | P1 | SCR-REPORT-SALES | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports; GET /v1/pos/sessions/{sessionId}/summary |
| FR-SAL-09 | Salesperson attribution | P2 | SCR-INV-DETAIL, SCR-COMMISSION | POST /v1/referrals/attribute; GET /v1/commissions |
| FR-CAT-01 | Product list | P0 | SCR-PROD-LIST | GET /v1/products; GET /v1/products/search |
| FR-CAT-02 | Product detail and editor | P0 | SCR-PROD-DETAIL | GET/PATCH /v1/products/{productId}; POST /v1/products/{productId}/barcodes |
| FR-CAT-03 | Item types: product and service | P1 | SCR-PROD-DETAIL | GET/POST /v1/products |
| FR-CAT-04 | Pricing and price history | P0 | SCR-PROD-PRICING | GET /v1/products/{productId}/price; GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-CAT-05 | Bulk price and cost tools | P1 | SCR-PROD-BULK | GET /v1/products/{productId}; PATCH /v1/products/{productId} |
| FR-CAT-06 | Categories, brands, units, tax codes, price levels | P0 | SCR-SET-CATALOG | GET/POST /v1/categories; GET /v1/units; GET /v1/tax-codes; GET /v1/price-levels |
| FR-CAT-07 | Barcodes and code generation | P1 | SCR-BARCODE | POST /v1/products/{productId}/barcodes; GET /v1/barcodes/resolve |
| FR-CAT-08 | Vehicle fitment and part finder | P1 | SCR-FITMENT | GET /v1/products/search; GET /v1/products/{productId} |
| FR-CAT-09 | Cross-references and substitutes | P1 | SCR-PROD-DETAIL, SCR-POS | GET /v1/products/{productId} |
| FR-CAT-10 | Import, export and duplicate review | P1 | SCR-DATA | POST /v1/products/{productId}/barcodes; POST /v1/files/upload-sessions; GET /v1/files/{fileId}; POST /v1/reports/exports |
| FR-CAT-11 | Catalogue quality tools | P2 | SCR-PROD-LIST | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-CAT-12 | Slow-moving and non-moving analysis | P2 | SCR-ANALYTICS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-INV-01 | Stock overview | P0 | SCR-STOCK | GET /v1/inventory/summary; GET /v1/inventory/stock |
| FR-INV-02 | Stock detail per product | P0 | SCR-STOCK-DETAIL | GET /v1/inventory/stock/{productId}; GET /v1/inventory/movements |
| FR-INV-03 | Movement ledger | P0 | SCR-MOVEMENTS | GET /v1/inventory/movements |
| FR-INV-04 | Stock transfers | P1 | SCR-TRANSFER | POST /v1/inventory/transfers; POST /v1/inventory/transfers/{transferId}/dispatch; POST /v1/inventory/transfers/{transferId}/receive |
| FR-INV-05 | Stock adjustments | P1 | SCR-ADJUST | POST /v1/inventory/adjustments |
| FR-INV-06 | Stock counting and audits | P1 | SCR-COUNT | POST /v1/inventory/adjustments; local |
| FR-INV-07 | Bins, racks, shelves, lots, serials, expiry | P2 | SCR-WH-LOC | GET /v1/warehouses; GET /v1/inventory/stock; POST /v1/inventory/adjustments |
| FR-INV-08 | Warehouse mobile app | P1 | SCR-WH-HOME | local; POST /v1/sync/operations |
| FR-INV-09 | Reservations and customer holds | P2 | SCR-STOCK | POST /v1/inventory/reservations; DELETE /v1/inventory/reservations/{reservationId} |
| FR-INV-10 | Replenishment planning | P1 | SCR-REPLENISH | GET /v1/purchasing/suggestions; POST /v1/purchase-orders/drafts/replenishment |
| FR-INV-11 | Availability breakdown | P1 | SCR-STOCK-DETAIL | GET /v1/products/{productId}/availability |
| FR-INV-12 | Multi-location consistency | P1 | SCR-STOCK | GET /v1/inventory/stock; POST /v1/inventory/adjustments |
| FR-PUR-01 | Purchase order list | P0 | SCR-PO-LIST | GET /v1/purchase-orders |
| FR-PUR-02 | Purchase order builder | P0 | SCR-PO-DETAIL | POST /v1/purchase-orders; GET /v1/suppliers/{supplierId}/price-history |
| FR-PUR-03 | Create PO from customer demand | P1 | SCR-DEM-SOURCE, SCR-PO-DETAIL | POST /v1/purchase-orders/drafts/from-demands |
| FR-PUR-04 | AI-suggested purchase draft | P2 | SCR-PO-DETAIL | POST /v1/ai/drafts/purchase-orders |
| FR-PUR-05 | Approval workflow | P1 | SCR-APPROVALS | POST /v1/purchase-orders/{poId}/approve; GET /v1/workflows |
| FR-PUR-06 | Send to supplier | P1 | SCR-PO-DETAIL | POST /v1/purchase-orders/{poId}/send; POST /v1/conversations/{conversationId}/messages |
| FR-PUR-07 | Goods receipt (GRN) | P0 | SCR-GRN | GET /v1/goods-receipts/from-purchase-order/{poId}; POST /v1/goods-receipts; POST /v1/goods-receipts/{grnId}/complete |
| FR-PUR-08 | Purchase invoice matching | P2 | SCR-PO-MATCH | POST /v1/purchase-orders/{poId}/approve; POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-PUR-09 | Purchase returns | P1 | SCR-PUR-RETURN | POST /v1/returns |
| FR-PUR-10 | Supplier comparison and purchase assistance | P2 | SCR-SUP-COMPARE | GET /v1/suppliers/{supplierId}/performance; GET /v1/suppliers/{supplierId}/price-history |
| FR-PUR-11 | Supplier shortage and market intelligence | P2 | SCR-DEM-DETAIL | POST /v1/customer-demands/{demandId}/resolve |
| FR-PUR-12 | Purchase order printing and portal | P2 | SCR-PO-DETAIL, SCR-VENDOR | POST /v1/purchase-orders/{poId}/send; GET /v1/documents; POST /v1/documents |
| FR-CUS-01 | Customer list | P0 | SCR-CUS-LIST | GET /v1/customers |
| FR-CUS-02 | Customer profile | P0 | SCR-CUS-DETAIL | GET /v1/customers/{customerId}; GET /v1/customers/{customerId}/orders; GET /v1/customers/{customerId}/open-demands |
| FR-CUS-03 | Credit control | P0 | SCR-CUS-CREDIT | GET /v1/customers/{customerId}; POST /v1/customers/{customerId}/order-drafts |
| FR-CUS-04 | Customer types and pricing | P1 | SCR-SET-CUSTOMER | GET/PATCH /v1/customers/{customerId} |
| FR-CUS-05 | Customer statement and reminder | P1 | SCR-CUS-STATEMENT | GET /v1/documents; POST /v1/documents; POST /v1/conversations/{conversationId}/messages |
| FR-CUS-06 | Customer import and deduplication | P1 | SCR-DATA | POST /v1/customers |
| FR-CUS-07 | Customer app and web store | P2 | SCR-SHOP | deferred; GET /v1/products; GET /v1/customers/{customerId}/orders |
| FR-CUS-08 | Scan-to-order and stock audit from customer | P2 | SCR-SHOP-SCAN | GET /v1/barcodes/resolve; POST /v1/customer-demands |
| FR-CUS-09 | Customer portal permissions | P2 | SCR-SHOP | deferred |
| FR-CUS-10 | Reorder suggestions | P2 | SCR-CUS-REORDER | GET /v1/customers/{customerId}/reorder-suggestions; POST /v1/customers/{customerId}/order-drafts; POST /v1/ai/suggestions/reorder |
| FR-ORD-01 | Order capture | P1 | SCR-ORDER-NEW | POST /v1/orders |
| FR-ORD-02 | Order list and filters | P1 | SCR-ORDER-LIST | GET /v1/orders |
| FR-ORD-03 | Order detail and timeline | P1 | SCR-ORDER-DETAIL | GET/PATCH /v1/orders/{orderId}; GET /v1/orders/{orderId}/timeline |
| FR-ORD-04 | Order state changes | P1 | SCR-ORDER-DETAIL | POST /v1/orders/{orderId}/confirm; POST /v1/orders/{orderId}/hold; POST /v1/orders/{orderId}/release; POST /v1/orders/{orderId}/cancel; POST /v1/orders/{orderId}/fulfill |
| FR-ORD-05 | Order-to-sale conversion | P1 | SCR-POS | POST /v1/pos/checkout |
| FR-ORD-06 | Partial fulfilment and backorders | P2 | SCR-ORDER-DETAIL | POST /v1/orders/{orderId}/fulfill |
| FR-ORD-07 | Quotations and estimates | P1 | SCR-QUOTE | GET /v1/quotations; POST /v1/quotations; POST /v1/orders |
| FR-DEM-01 | Demand capture | P1 | SCR-DEM-NEW | POST /v1/customer-demands |
| FR-DEM-02 | Batch demand entry | P2 | SCR-DEM-NEW | POST /v1/customer-demands |
| FR-DEM-03 | Demand dashboard | P1 | SCR-DEM-DASH | GET /v1/customer-demands |
| FR-DEM-04 | Demand list | P1 | SCR-DEM-LIST | GET /v1/customer-demands |
| FR-DEM-05 | Demand detail | P1 | SCR-DEM-DETAIL | GET/PATCH /v1/customer-demands/{demandId} |
| FR-DEM-06 | Demand states | P1 | SCR-DEM-DETAIL | GET /v1/workflows; PATCH /v1/customer-demands/{demandId} |
| FR-DEM-07 | Contextual action contract | P1 | SCR-DEM-DETAIL | PATCH /v1/customer-demands/{demandId} |
| FR-DEM-08 | Find It workflow | P1 | SCR-DEM-FIND | GET /v1/products/search; GET /v1/inventory/stock/{productId}; GET /v1/suppliers |
| FR-DEM-09 | Order It workflow | P1 | SCR-DEM-SOURCE | POST /v1/purchase-orders/drafts/from-demands |
| FR-DEM-10 | Arrival workflow | P1 | SCR-DEM-ARRIVE | POST /v1/goods-receipts/{grnId}/complete; PATCH /v1/customer-demands/{demandId} |
| FR-DEM-11 | Cannot-arrange workflow | P1 | SCR-DEM-DETAIL | PATCH /v1/customer-demands/{demandId} |
| FR-DEM-12 | Customer communication and arrival notice | P1 | SCR-MSG | POST /v1/conversations/{conversationId}/messages |
| FR-DEM-13 | Demand fulfilment into sale | P1 | SCR-POS | POST /v1/pos/checkout; POST /v1/customer-demands/{demandId}/resolve |
| FR-DEM-14 | Demand intelligence | P2 | SCR-DEM-DASH | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-DEM-15 | Status compatibility with existing data | P1 | SCR-DEM-DETAIL | local; PATCH /v1/customer-demands/{demandId} |
| FR-FLD-01 | Salesperson home | P1 | SCR-FIELD-HOME | GET /v1/routes; GET /v1/sales-visits; GET /v1/orders |
| FR-FLD-02 | Routes and route planning | P1 | SCR-ROUTES | GET/POST /v1/routes |
| FR-FLD-03 | Visit recording | P1 | SCR-VISIT | POST /v1/sales-visits |
| FR-FLD-04 | Consignment stock issue | P2 | SCR-CONSIGN | POST /v1/inventory/transfers; GET /v1/inventory/movements |
| FR-FLD-05 | Salesperson settlement | P2 | SCR-CONSIGN-SETTLE | POST /v1/inventory/transfers; POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-FLD-06 | Collection recording | P1 | SCR-COLLECT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-FLD-07 | Order taking without stock | P1 | SCR-FIELD-ORDER | POST /v1/orders; POST /v1/customer-demands |
| FR-FLD-08 | Location privacy | P2 | SCR-FIELD-HOME | GET/PATCH /v1/businesses/{businessId} |
| FR-FLD-09 | Delivery and proof of delivery | P2 | SCR-DRIVER | GET /v1/deliveries; POST /v1/deliveries/{deliveryId}/proof |
| FR-PAY-01 | Payment recording | P0 | SCR-PAYMENT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-PAY-02 | Method-specific fields | P0 | SCR-PAYMENT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-PAY-03 | Payment status and follow-up | P1 | SCR-PAYMENT | GET /v1/payments/{paymentId}; POST /v1/payments/{paymentId}/refunds |
| FR-PAY-04 | Refunds | P1 | SCR-RETURN | POST /v1/payments/{paymentId}/refunds |
| FR-PAY-05 | Expenses | P1 | SCR-EXPENSE | GET /v1/expenses; POST /v1/expenses |
| FR-PAY-06 | Cash sessions | P0 | SCR-CASH | POST /v1/pos/sessions/open; POST /v1/pos/sessions/{sessionId}/close; GET /v1/pos/sessions/{sessionId}/summary |
| FR-PAY-07 | Cash variance and approvals | P1 | SCR-CASH | POST /v1/pos/sessions/{sessionId}/close |
| FR-PAY-08 | Wallets and payment gateways | P2 | SCR-SET-PAY | POST /v1/integrations/{integrationId}/connect; GET /v1/integrations/{integrationId}/health |
| FR-PAY-09 | Receivables and payables ageing | P1 | SCR-RECV | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-PAY-10 | Cheque lifecycle | P2 | SCR-PAYMENT | POST /v1/payments/intents; POST /v1/payments/{paymentId}/confirm |
| FR-ACC-01 | Chart of accounts | P1 | SCR-COA | GET /v1/accounts; POST /v1/accounts |
| FR-ACC-02 | Journal entries | P1 | SCR-JOURNAL | GET /v1/journals; POST /v1/journals |
| FR-ACC-03 | Ledger and books | P1 | SCR-LEDGER | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-ACC-04 | Financial statements | P1 | SCR-STATEMENTS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-ACC-05 | Bank reconciliation | P2 | SCR-BANKREC | GET /v1/reconciliation/sessions; POST /v1/reconciliation/sessions/{sessionId}/match |
| FR-ACC-06 | Costing and valuation | P1 | SCR-STOCK-DETAIL | GET /v1/inventory/stock; POST /v1/inventory/adjustments; GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-ACC-07 | Tax reports | P1 | SCR-REPORT-TAX | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports; GET /v1/fiscal/submissions; POST /v1/fiscal/submissions |
| FR-ACC-08 | AI finance overview | P2 | SCR-DASH | POST /v1/ai/assistant/messages |
| FR-RPT-01 | Report catalogue | P1 | SCR-RPT-CATALOG | GET /v1/reports/catalog |
| FR-RPT-02 | Report controls | P1 | SCR-RPT | POST /v1/reports/{reportId}/run |
| FR-RPT-03 | Report output | P1 | SCR-RPT | POST /v1/reports/exports; GET /v1/reports/exports/{exportId} |
| FR-RPT-04 | Report builder | P2 | SCR-RPT-BUILDER | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run |
| FR-RPT-05 | Business monitoring reports | P1 | SCR-RPT | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-RPT-06 | Report safety | P1 | SCR-RPT | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports; GET /v1/audit-events |
| FR-PRN-01 | Template families | P1 | SCR-PRN-DESIGN | GET/POST /v1/document-templates |
| FR-PRN-02 | Visual designer | P1 | SCR-PRN-DESIGN | GET /v1/document-templates; POST /v1/document-templates |
| FR-PRN-03 | Live preview with real data | P1 | SCR-PRN-DESIGN | local; GET /v1/documents |
| FR-PRN-04 | Correct physical output | P1 | SCR-PRN | local |
| FR-PRN-05 | Print, download and share | P1 | SCR-PRN | GET /v1/documents/{documentId}/download |
| FR-PRN-06 | Barcode/QR generation and testing | P1 | SCR-BARCODE | POST /v1/products/{productId}/barcodes |
| FR-DOC-01 | Document hub | P1 | SCR-DOCS | GET/POST /v1/documents |
| FR-DOC-02 | Attach to any record | P1 | Global | POST /v1/documents |
| FR-DOC-03 | Upload with safety | P1 | SCR-DOCS | POST /v1/files/upload-sessions; POST /v1/files/{fileId}/complete |
| FR-DOC-04 | Document relationships | P2 | SCR-DOCS | GET /v1/documents; GET /v1/orders/{orderId}/timeline |
| FR-DOC-05 | AI document reading | P2 | SCR-DOC-AI | POST /v1/files/upload-sessions; POST /v1/ai/assistant/messages |
| FR-DOC-06 | Universal QR/barcode resolution hub | P1 | SCR-SCAN | GET /v1/barcodes/resolve |
| FR-DOC-07 | Storage administration (Drive and providers) | P2 | SCR-SET-STORAGE | POST /v1/integrations/{integrationId}/connect; GET /v1/integrations/{integrationId}/health |
| FR-DOC-08 | Retention and deletion | P1 | SCR-SET-STORAGE | DELETE /v1/files/{fileId}; GET /v1/audit-events |
| FR-MSG-01 | Central messaging inbox | P1 | SCR-INBOX | GET /v1/conversations |
| FR-MSG-02 | Conversation view | P1 | SCR-CONV | GET/POST /v1/conversations/{conversationId}/messages; POST /v1/messages/{messageId}/read |
| FR-MSG-03 | Template library and consent | P1 | SCR-SET-MSG | GET/PATCH /v1/businesses/{businessId}; POST /v1/conversations/{conversationId}/messages |
| FR-MSG-04 | Support workspace and complaints | P1 | SCR-SUPPORT | GET /v1/conversations; GET /v1/customers/{customerId} |
| FR-MSG-05 | AI support assistant | P2 | SCR-CONV | POST /v1/ai/assistant/messages |
| FR-MSG-06 | Notification centre | P0 | SCR-NOTIF | GET /v1/notifications; POST /v1/notifications/{notificationId}/read; POST /v1/notifications/read-all |
| FR-MSG-07 | Notification rules and escalation | P2 | SCR-SET-NOTIF | GET /v1/notifications; GET /v1/notification-rules |
| FR-MSG-08 | Delivery status honesty | P1 | SCR-CONV | GET /v1/conversations; deferred |
| FR-CRM-01 | Leads list | P2 | SCR-LEADS | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-02 | Pipeline board | P2 | SCR-PIPELINE | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-03 | Lead detail and stage rules | P2 | SCR-LEAD-DETAIL | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-04 | Lead conversion | P2 | SCR-LEAD-DETAIL | POST /v1/customers; GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-05 | Deals and opportunities | P2 | SCR-DEALS | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities; POST /v1/orders |
| FR-CRM-06 | CRM-to-ERP relationships | P2 | Global | GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-CRM-07 | Activity and follow-up timeline | P2 | SCR-TIMELINE | GET /v1/orders/{orderId}/timeline; GET /v1/crm/leads; GET /v1/crm/deals; GET /v1/crm/activities |
| FR-TSK-01 | Task list, board and calendar | P1 | SCR-TASKS | GET /v1/tasks; POST /v1/tasks/{taskId}/complete |
| FR-TSK-02 | Task fields and context | P1 | SCR-TASK-DETAIL | GET /v1/tasks; POST /v1/tasks/{taskId}/complete |
| FR-TSK-03 | Task actions and completion | P1 | SCR-TASKS | GET /v1/tasks; POST /v1/tasks/{taskId}/complete |
| FR-TSK-04 | Reminders and notifications | P1 | SCR-NOTIF | GET /v1/notifications; GET /v1/notification-rules |
| FR-TSK-05 | My work queue | P2 | SCR-MYWORK | local; GET /v1/notifications |
| FR-GRW-01 | Campaign builder | P2 | SCR-CAMPAIGN | GET/POST /v1/campaigns |
| FR-GRW-02 | Publish, pause and measure | P2 | SCR-CAMPAIGN | POST /v1/campaigns/{campaignId}/publish; POST /v1/campaigns/{campaignId}/pause |
| FR-GRW-03 | Campaign application at POS and customer app | P2 | SCR-POS, SCR-SHOP | POST /v1/carts/{cartId}/quote; POST /v1/orders |
| FR-GRW-04 | Visit campaigns for field staff | P2 | SCR-FIELD-CAMPAIGN | GET /v1/campaigns; POST /v1/orders |
| FR-GRW-05 | Loyalty points | P2 | SCR-LOYALTY | GET /v1/customers/{customerId}/rewards; GET /v1/loyalty-ledger; POST /v1/rewards/redemptions |
| FR-GRW-06 | Referral agents and membership | P2 | SCR-AGENT | GET/POST /v1/referral-agents; POST /v1/referrals/resolve; POST /v1/referrals/attribute |
| FR-GRW-07 | Commission and payout | P2 | SCR-COMMISSION | GET /v1/commissions; POST /v1/commissions/{commissionId}/approve; POST /v1/commission-settlements |
| FR-GRW-08 | Responsible incentive guardrails | P2 | SCR-CAMPAIGN | GET/PATCH /v1/businesses/{businessId} |
| FR-GRW-09 | Growth analytics | P2 | SCR-ANALYTICS | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-AI-01 | Assistant workspace | P2 | SCR-AI | POST /v1/ai/assistant/messages; GET /v1/ai/assistant/conversations |
| FR-AI-02 | Read, draft, high-risk classification | P2 | SCR-AI | POST /v1/ai/actions/{actionId}/confirm; POST /v1/ai/actions/{actionId}/reject |
| FR-AI-03 | Screen-aware help | P2 | SCR-AI | POST /v1/ai/assistant/messages |
| FR-AI-04 | Business insights and suggestions | P2 | SCR-DASH | POST /v1/ai/assistant/messages; GET /v1/ai/activity |
| FR-AI-05 | AI drafts for real work | P2 | SCR-AI | POST /v1/ai/drafts/orders; POST /v1/ai/drafts/purchase-orders; POST /v1/ai/drafts/reports; POST /v1/ai/suggestions/reorder |
| FR-AI-06 | Local, cloud and hybrid modes | P2 | SCR-SET-AI | GET/PATCH /v1/businesses/{businessId} |
| FR-AI-07 | Provider and model management | P2 | SCR-SET-AI | GET /v1/ai/activity; POST /v1/integrations/{integrationId}/connect |
| FR-AI-08 | AI permissions and safety | P2 | SCR-SET-AI | GET /v1/ai/activity |
| FR-AI-09 | Knowledge base management | P2 | SCR-SET-KB | GET/POST /v1/knowledge-sources; POST /v1/knowledge-sources/{sourceId}/ingest; GET /v1/knowledge-sources/{sourceId}/status |
| FR-AI-10 | AI memory and disclosure | P2 | SCR-SET-AI | GET /v1/ai/activity; POST /v1/ai/assistant/messages; GET /v1/audit-events |
| FR-AI-11 | AI cost and usage control | P2 | SCR-SET-AI | GET /v1/ai/activity |
| FR-LNG-01 | Language modes | P1 | SCR-SET-PREF | GET/PATCH /v1/businesses/{businessId} |
| FR-LNG-02 | RTL integrity | P1 | Global | local |
| FR-LNG-03 | Terminology and plain language | P1 | SCR-SET-NAV | GET/PATCH /v1/businesses/{businessId} |
| FR-LNG-04 | Recognition over reading | P1 | SCR-POS, SCR-SHOP | local |
| FR-LNG-05 | Voice input | P2 | Global | local |
| FR-LNG-06 | Mixed digits and codes | P1 | Global | local |
| FR-OFF-01 | Offline-first operation (strict) | P0 | Global | local; POST /v1/sync/operations |
| FR-OFF-02 | Local data package and bootstrap | P0 | SCR-SYNC | GET /v1/sync/changes; GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-03 | Sync status badge and centre | P0 | SCR-SYNC | GET /v1/sync/changes; POST /v1/sync/operations |
| FR-OFF-04 | Pending and provisional indicators | P0 | Global | POST /v1/sync/operations |
| FR-OFF-05 | Conflict and failure handling | P0 | SCR-CONFLICT | GET /v1/sync/changes; POST /v1/sync/operations |
| FR-OFF-06 | Owner offline policy | P0 | SCR-SET-OFFLINE | GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-07 | Device registration and revocation | P1 | SCR-DEVICES | GET /v1/devices; GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-08 | Offline expiry behaviour | P0 | SCR-SYNC | local; GET /v1/devices/{deviceId}/offline-policy |
| FR-OFF-09 | Data freshness and staleness | P1 | Global | local; GET /v1/sync/changes |
| FR-OFF-10 | PWA install and app switching | P1 | SCR-SHELL | local |
| FR-OFF-11 | Storage health | P1 | SCR-SYNC | local |
| FR-OFF-12 | Live updates without polling load | P1 | Global | GET /v1/stream; GET /v1/sync/changes; POST /v1/sync/operations |
| FR-OFF-13 | Responsive integrity | P0 | Global | local |
| FR-OFF-14 | Platform continuity | P1 | Global | local |
| FR-OFF-15 | Owner-switched offline selling | P0 | SCR-SET-OFFLINE; SCR-POS; SCR-POS-PAY; SCR-POS-RECEIPT; SCR-DEVICES | GET /v1/settings/offline-selling-policy; PUT /v1/settings/offline-selling-policy; GET /v1/settings/offline-selling-policy/history |
| FR-SET-01 | Settings centre | P0 | SCR-SET | GET/PATCH /v1/businesses/{businessId} |
| FR-SET-02 | Business profile and identity | P0 | SCR-SET-BIZ | GET/PATCH /v1/businesses/{businessId} |
| FR-SET-03 | Branches, warehouses, locations | P0 | SCR-SET-BRANCH | GET/POST /v1/businesses/{businessId}/branches; GET/POST /v1/warehouses |
| FR-SET-04 | User directory and profiles | P0 | SCR-USERS | GET /v1/users; POST /v1/users; GET /v1/me/sessions |
| FR-SET-05 | Roles and permission matrix | P0 | SCR-ROLES | GET /v1/roles; GET /v1/permissions; GET /v1/me/permissions |
| FR-SET-06 | Field-level visibility | P0 | SCR-ROLES | GET /v1/roles; GET /v1/permissions |
| FR-SET-07 | Custom fields | P1 | SCR-SET-CUSTOM | GET/POST /v1/custom-fields |
| FR-SET-08 | Workflow and status builder | P1 | SCR-SET-WORKFLOW | GET/POST /v1/workflows; GET/PATCH /v1/workflows/{workflowId} |
| FR-SET-09 | First-time setup wizard | P0 | SCR-ONBOARD | POST /v1/businesses/{businessId}/apply-template |
| FR-SET-10 | Appearance and density | P1 | SCR-SET-PREF | local |
| FR-SET-11 | Diagnostics and activity | P1 | SCR-DIAG | GET /v1/integrations/{integrationId}/health; GET /v1/system-logs |
| FR-SET-12 | Configurable everything rule | P0 | SCR-SET | GET/PATCH /v1/businesses/{businessId} |
| FR-PLG-01 | Module manager | P1 | SCR-MODULES | GET /v1/modules; POST /v1/modules/{moduleId}/enable; POST /v1/modules/{moduleId}/disable; POST /v1/modules/{moduleId}/upgrade; POST /v1/modules/{moduleId}/uninstall; GET /v1/modules/{moduleId}/health |
| FR-PLG-02 | Honest module states | P1 | Global | GET /v1/modules |
| FR-PLG-03 | Industry templates | P1 | SCR-ONBOARD | GET /v1/business-templates; POST /v1/businesses/{businessId}/apply-template |
| FR-PLG-04 | Integration centre | P1 | SCR-INTEGRATIONS | GET/POST /v1/integrations; POST /v1/integrations/{integrationId}/connect; POST /v1/integrations/{integrationId}/disconnect; GET /v1/integrations/{integrationId}/health |
| FR-PLG-05 | Marketplace connectors | P2 | SCR-MARKET | GET/POST /v1/integrations |
| FR-PLG-06 | Provider selection and fallback | P2 | SCR-INTEGRATIONS | GET/PATCH /v1/businesses/{businessId} |
| FR-PLG-07 | Themes and layout options | P2 | SCR-SET-PREF | local |
| FR-PLG-08 | Plugin safety and core protection | P2 | SCR-MODULES | GET /v1/modules/{moduleId}/health; GET /v1/audit-events |
| FR-API-01 | API client management | P2 | SCR-API | GET/POST /v1/api-clients; POST /v1/api-clients/{clientId}/rotate-secret; POST /v1/api-clients/{clientId}/revoke |
| FR-API-02 | Webhook endpoints | P2 | SCR-WEBHOOK | GET /v1/webhooks; POST /v1/webhooks |
| FR-API-03 | Delivery log and replay | P2 | SCR-WEBHOOK | GET /v1/webhooks/{webhookId}/deliveries; POST /v1/webhook-deliveries/{deliveryId}/replay |
| FR-API-04 | Event catalogue | P2 | SCR-WEBHOOK | GET /v1/webhook-events |
| FR-API-05 | Signature and security settings | P2 | SCR-WEBHOOK | GET /v1/webhooks; POST /v1/webhooks |
| FR-TAX-01 | Tax setup | P0 | SCR-SET-TAX | GET/PATCH /v1/businesses/{businessId} |
| FR-TAX-02 | FBR integration (Pakistan) | P1 | SCR-FBR | GET /v1/fiscal/health; GET /v1/fiscal/submissions |
| FR-TAX-03 | Fiscal failure handling | P1 | SCR-INV-DETAIL | GET /v1/fiscal/submissions; POST /v1/fiscal/submissions |
| FR-TAX-04 | India GST (where used) | P2 | SCR-SET-TAX | GET /v1/fiscal/submissions; POST /v1/fiscal/submissions |
| FR-TAX-05 | Tax reporting and reconciliation | P1 | SCR-REPORT-TAX | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-SEC-01 | Sign in | P0 | SCR-LOGIN | POST /v1/auth/login; POST /v1/auth/otp/request; POST /v1/auth/otp/verify |
| FR-SEC-02 | Session expiry and re-authentication | P0 | Global | POST /v1/auth/refresh; GET /v1/me/sessions |
| FR-SEC-03 | Password reset and account help | P0 | SCR-LOGIN | POST /v1/auth/password-reset; POST /v1/auth/password-reset/confirm; POST /v1/users/{userId}/reset-credentials |
| FR-SEC-04 | Session and device management | P1 | SCR-SECURITY | GET /v1/me/sessions; DELETE /v1/me/sessions/{sessionId}; GET /v1/devices; GET /v1/devices/{deviceId}/offline-policy |
| FR-SEC-05 | Security centre | P1 | SCR-SECURITY | GET /v1/audit-events |
| FR-SEC-06 | Backup and restore | P1 | SCR-BACKUP | GET /v1/backups; POST /v1/backups |
| FR-SEC-07 | Data protection settings | P1 | SCR-SET-DATA | GET/PATCH /v1/businesses/{businessId} |
| FR-SEC-08 | Security UX requirements | P0 | Global | POST /v1/auth/login; POST /v1/auth/logout |
| FR-LOG-01 | Activity and audit log | P0 | SCR-LOGS | GET /v1/audit-events |
| FR-LOG-02 | Log detail | P1 | SCR-LOG-DETAIL | GET /v1/audit-events |
| FR-LOG-03 | Log categories | P1 | SCR-LOGS | GET /v1/audit-events; GET /v1/system-logs |
| FR-LOG-04 | Monitoring dashboard | P2 | SCR-DIAG | GET /v1/health |
| FR-LOG-05 | Alerts | P2 | SCR-NOTIF | GET /v1/notifications; GET /v1/notification-rules |
| FR-LOG-06 | Auditability of the audit | P1 | SCR-LOGS | GET /v1/audit-events |
| FR-DAT-01 | Guided import | P1 | SCR-IMPORT | POST /v1/files/upload-sessions; GET /v1/files/{fileId}; POST /v1/imports; POST /v1/imports/{importId}/commit |
| FR-DAT-02 | Export | P1 | Global | POST /v1/reports/exports; GET /v1/reports/exports/{exportId} |
| FR-DAT-03 | Duplicate review | P1 | SCR-DATA | GET /v1/products/duplicates; GET /v1/customers/duplicates |
| FR-DAT-04 | Demo data and reset | P2 | SCR-SET-DATA | POST /v1/businesses/{businessId}/apply-template |
| FR-DAT-05 | Data quality dashboard | P2 | SCR-DATA | GET /v1/reports/catalog; POST /v1/reports/{reportId}/run; POST /v1/reports/exports |
| FR-UNI-01 | Not auto-parts-only | P1 | SCR-ONBOARD | GET /v1/business-templates |
| FR-UNI-02 | Units and conversions | P1 | SCR-SET-CATALOG | GET /v1/units |
| FR-UNI-03 | Configurable tables and forms | P2 | SCR-SET-NAV | GET /v1/custom-fields; POST /v1/custom-fields |
| FR-UNI-04 | Isolation and safe extension | P1 | SCR-MODULES | GET /v1/modules; POST /v1/modules/{moduleId}/enable |
| FR-SURF-01 | Customer storefront | P2 | SCR-SHOP | deferred; GET /v1/products |
| FR-SURF-02 | Supplier portal | P2 | SCR-VENDOR | GET /v1/purchase-orders; POST /v1/purchase-orders/{poId}/approve; GET /v1/documents; POST /v1/documents |
| FR-SURF-03 | Driver app | P2 | SCR-DRIVER | GET /v1/deliveries; POST /v1/deliveries/{deliveryId}/proof |
| FR-SURF-04 | Portal identity isolation | P2 | Portal | deferred |
| FR-NFR-01 | Perceived performance | P0 | Global | local |
| FR-NFR-02 | Non-disruptive live updates | P1 | Global | GET /v1/stream |
| FR-NFR-03 | Efficient refresh rules | P1 | Global | GET /v1/sync/changes; POST /v1/sync/operations; GET /v1/stream |
| FR-NFR-04 | Connectivity honesty | P0 | Global | local; GET /v1/sync/changes |
| FR-NFR-05 | Error copy standard | P0 | Global | local |
| FR-NFR-06 | Accessibility and inclusive use | P0 | Global | local |
| FR-NFR-07 | Trust and transparency | P0 | Global | local |
| FR-DOM-01 | Domain list and health | P0 | SCR-DOMAIN-LIST | GET /v1/domains |
| FR-DOM-02 | Domain add and verify | P0 | SCR-DOMAIN-ADD, SCR-DOMAIN-DNS | POST /v1/domains; POST /v1/domains/{domainId}/verify |
| FR-DOM-03 | SSL auto-provisioning | P0 | SCR-DOMAIN-SSL | POST /v1/domains/{domainId}/ssl |
| FR-DOM-04 | Domain routing | P0 | SCR-DOMAIN-HEALTH | local |
| FR-DOM-05 | Domain health monitoring | P1 | SCR-DOMAIN-HEALTH | GET /v1/domains/{domainId}/health |
| FR-SLA-01 | SLA policy builder | P0 | SCR-SLA-POLICIES | GET/POST /v1/sla-policies |
| FR-SLA-02 | SLA evaluation | P0 | local | local |
| FR-SLA-03 | SLA escalation | P1 | local | POST /v1/sla-policies/{policyId}/escalate |
| FR-SLA-04 | SLA monitoring | P1 | SCR-SLA-MONITOR | GET /v1/sla-monitor |
| FR-WFE-01 | Workflow builder | P0 | SCR-WORKFLOW-BUILDER | GET/POST /v1/workflows |
| FR-WFE-02 | Workflow rules | P0 | SCR-WORKFLOW-RULES | GET/POST /v1/workflows/{workflowId}/rules |
| FR-WFE-03 | Workflow execution | P0 | local | POST /v1/workflows/{workflowId}/execute |
| FR-WFE-04 | Workflow monitoring | P1 | SCR-WORKFLOW-MONITOR | GET /v1/workflows/monitor |
| FR-WFE-05 | Workflow escalation | P1 | local | POST /v1/workflows/{workflowId}/escalate |
| FR-WFE-06 | Workflow delegation | P1 | local | POST /v1/workflows/{workflowId}/delegate |
| FR-VCE-01 | Vendor portal builder | P0 | SCR-VCE-PORTAL | GET/PATCH /v1/vendor-portal |
| FR-VCE-02 | Vendor permissions matrix | P0 | SCR-VCE-PERMS | GET/PATCH /v1/vendor-permissions |
| FR-VCE-03 | Inventory ownership framework | P0 | SCR-VCE-OWNERSHIP | GET /v1/vendor-inventory |
| FR-VCE-04 | Fulfilment engine | P0 | SCR-VCE-FULFILL | POST /v1/vendor-fulfilment/route |
| FR-VCE-05 | Vendor warehouse visibility | P1 | SCR-VCE-WH-VIEW | GET /v1/vendor-warehouse/{vendorId} |
| FR-VCE-06 | Vendor product governance | P0 | SCR-VCE-PROD-GOV | GET/PATCH /v1/vendor-product-governance |
| FR-VCE-07 | Vendor pricing control | P0 | SCR-VCE-PRICING | GET/PATCH /v1/vendor-pricing |
| FR-VCE-08 | Vendor customer access control | P1 | SCR-VCE-CUST-ACCESS | GET/PATCH /v1/vendor-customer-access |
| FR-VCE-09 | Vendor communications hub | P1 | SCR-VCE-COMMS | GET/POST /v1/vendor-comms |
| FR-VCE-10 | Vendor settlement engine | P0 | SCR-VCE-SETTLE | POST /v1/vendor-settlements |
| FR-VCE-11 | Vendor performance center | P1 | SCR-VCE-PERF | GET /v1/vendor-performance |
| FR-VCE-12 | Vendor AI copilot | P2 | SCR-VCE-AI | POST /v1/vendor-ai/assist |
| FR-VCE-13 | Vendor app builder | P2 | SCR-VCE-APP-BUILDER | GET/PATCH /v1/vendor-app |
| FR-VCE-14 | Vendor compliance center | P1 | SCR-VCE-COMPLIANCE | GET/POST /v1/vendor-compliance |
| FR-VCE-15 | Vendor marketplace control tower | P1 | SCR-VCE-TOWER | GET /v1/vendor-tower |
| FR-VCE-16 | Vendor policy engine | P0 | SCR-VCE-POLICY | GET/POST /v1/vendor-policies |
| FR-VCE-17 | Vendor onboarding workflow | P1 | SCR-VCE-COMPLIANCE | POST /v1/vendor-onboarding |
| FR-VCE-18 | Vendor commission rules | P0 | SCR-VCE-POLICY, SCR-VCE-SETTLE | GET/POST /v1/vendor-commissions |
| FR-VCE-19 | Vendor product approval | P1 | SCR-VCE-PROD-GOV | POST /v1/vendor-products/{productId}/approve |
| FR-VCE-20 | Vendor listing management | P1 | SCR-VCE-PROD-GOV | GET/POST /v1/vendor-listings |
| FR-VCE-21 | Vendor order routing | P0 | SCR-VCE-FULFILL | POST /v1/vendor-orders/route |
| FR-VCE-22 | Vendor payout management | P0 | SCR-VCE-SETTLE | POST /v1/vendor-payouts |
| FR-VCE-23 | Vendor dispute resolution | P1 | SCR-VCE-COMMS, SCR-VCE-SETTLE | POST /v1/vendor-disputes |
| FR-VCE-24 | Vendor advertising | P2 | SCR-VCE-PORTAL | GET/POST /v1/vendor-ads |
| FR-VCE-25 | Vendor reviews and ratings | P1 | SCR-VCE-PERF | GET /v1/vendor-reviews |
| FR-VCE-26 | Vendor analytics | P1 | SCR-VCE-TOWER, SCR-VCE-PERF | GET /v1/vendor-analytics |
| FR-VCE-27 | Vendor API access | P2 | SCR-VCE-PORTAL | GET/POST /v1/vendor-api-keys |
| FR-VCE-28 | Vendor documents | P1 | SCR-VCE-COMPLIANCE | GET/POST /v1/vendor-documents |
| FR-VCE-29 | Vendor notifications | P1 | SCR-VCE-COMMS | GET/POST /v1/vendor-notifications |
| FR-VCE-30 | Vendor AI insights | P2 | SCR-VCE-AI | POST /v1/vendor-ai/insights |
| FR-FX-01 | Currency widget | P1 | SCR-SHELL | GET /v1/fx/rates |
| FR-FX-02 | Currency configuration | P1 | SCR-CURRENCY-WIDGET-SETTINGS | GET/PATCH /v1/fx/settings |
| FR-FX-03 | FX provider | P1 | SCR-INTEGRATIONS | POST /v1/integrations/{integrationId}/connect |
| FR-WL-01 | White-label settings | P1 | SCR-WHITELABEL | GET/PATCH /v1/whitelabel |
| FR-WL-02 | Custom branding | P1 | SCR-WHITELABEL | POST /v1/whitelabel/branding |
| FR-WL-03 | Custom email domain | P2 | SCR-WHITELABEL | POST /v1/whitelabel/email-domain |
| FR-WL-04 | OEM package (future) | P2 | SCR-OEM-PACKAGE | GET/PATCH /v1/oem |
| FR-EXT-01 | Product capture | P1 | SCR-EXT-CAPTURE | POST /v1/extension/capture |
| FR-EXT-02 | Price monitoring | P1 | SCR-EXT-MONITOR | GET /v1/extension/monitor |
| FR-EXT-03 | Quick ERP actions | P1 | SCR-EXT-ACTIONS | POST /v1/extension/actions |
| FR-EXT-04 | AI assistant in extension | P2 | SCR-EXT-AI | POST /v1/extension/ai |
| FR-PWA-01 | PWA control center | P1 | SCR-PWA-CONTROL | GET /v1/pwa/status |
| FR-PWA-02 | Background sync center | P1 | SCR-PWA-SYNC | GET /v1/pwa/sync |
| FR-PWA-03 | Device capability center | P1 | SCR-PWA-DEVICES | GET /v1/pwa/capabilities |
| FR-PWA-04 | Offline command center | P1 | SCR-PWA-OFFLINE | GET /v1/pwa/offline |
| FR-ACR-01 | Abandoned cart detection | P2 | SCR-ACR | GET /v1/abandoned-carts |
| FR-ACR-02 | AI-driven recovery sequences | P2 | SCR-ACR | POST /v1/abandoned-carts/{cartId}/recover |

Diagram references: D-WF-DEMAND (Customer Demand to Fulfilment), D-WF-GRN (8-Stage GRN), D-WF-VAN (Van Custody), D-ERD-DOMAINMAP (Domain Ownership Map).
