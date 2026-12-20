# Document Metadata
Document ID: DOC-UX-001
Title: UX Standards
Category: 03-UX / Standards
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-UX-002, DOC-UX-003, DOC-UX-005, DOC-SEC-003

---
# UX Standards

## 1. Best-practice rules every screen must follow

Every screen in the Screen Catalog inherits these rules; a screen that cannot follow one
documents the exception in its block. **Minimal clicks**: the primary task completes within
the surface - the POS scan field never loses focus, the command palette reaches any action in
three keystrokes, held bills resume in one click. **Role-based visibility**: navigation and
actions render only what the policy grants, but a disabled experience states the reason
(permission, not installed, not subscribed) instead of hiding - a hidden capability cannot be
bought or explained. **Mobile first**: layouts are designed at 390px and up, never the
reverse; the 360px floor is verified without horizontal scrolling. **Progressive disclosure**:
Quick Receive proves the pattern - one click for the operator while the server still replays
all eight GRN stages with full evidence. **Fast data entry**: scan-first, `QTY*CODE` multiplier
syntax, 8 named POS carts, inline editing, bulk operations, saved filters. **Keyboard
shortcuts**: F1 help, F2 customer, F3 discount, F4 hold, F9 pay, F12 complete on POS; palette
on Ctrl/Cmd+K everywhere. **Undo/audit**: destructive actions confirm with reason; postings
reverse by document, never by edit; the audit trail records the actor, the entity and the
ULID.

## 2. Typography and readability floors

Body text 16px+ on mobile, 14px+ on desktop, weight 450+ on mobile and dark themes, zero
weights below 400, tabular numerals for money and quantities, `<bdi dir="ltr">` isolation for
codes inside RTL text. The Typography Studio exposes mobile/desktop/table/label/Urdu-Nastaliq
sliders with dark compensation and JSON export; its engine ships with its unit tests and the
floors are enforced in the token packages, not by convention (D-99).

## 3. Interaction grammar

Overlays join one capture-phase LIFO stack - Escape, X and outside-click close only the
topmost overlay reliably across navigation and tab switches (D-97). Selection uses
`<SearchableSelect />`; raw `<select>` is banned. Status colors come from one centralized
token system. Audio feedback follows the calibrated SFX studio gain curve, muted by default,
autoplay-safe.

## 4. Accessibility, literacy and language

Contrast per WCAG AA on all 4 structural themes x 8 flagship skins; touch targets 44px+
mobile; icon-only actions carry labels or tooltips; error copy never reveals account
existence; literacy-supporting icons paired with text in cashier- and warehouse-facing
surfaces. Four display modes (en, ur RTL, en_ur, en_ur_latn) cover the 40 language
requirements; Urdu Nastaliq renders with the dedicated typography profile.

## 5. Fast-paced operations overlay

Retail, wholesale, POS, warehousing, procurement, logistics and customer service share one
ergonomic claim: the cost of a task is measured in clicks, keystrokes and seconds. Therefore:
scan-first inputs where a scanner exists; quick-create inline instead of modal hops; bulk
edit/reprice/label/print as first-class; queue surfaces (approvals, demands, conflicts) sorted
by age and money; every list keeps its filters across navigation; power users get keyboard
paths for every frequent action.

## 6. Field Catalog (mandated)

Fields are governed at three levels: **identity** (label, input type, placeholder, required,
default), **behavior** (validation rules from section 8, dependencies, conditional logic,
permission mask), and **mapping** (database column, API field, tooltip/help). The Field
Catalog rows for each form live with their screens in `02-PRODUCT/Screen-Catalog.md` (Forms
line); this section defines the shared field classes so screens stay consistent:

| Field class | Input type | Standard validation | Mapping rule |
| --- | --- | --- | --- |
| Money | numeric input, tabular numerals | >= 0 unless credit/refund; 2dp PKR; no scientific notation | `decimal` column; API string-serialized |
| Quantity | numeric + UOM switch | > 0; UOM multiplier respected; FEFO batch required where tracked | `decimal` + `unit` |
| Phone | tel | PK mobile/landline patterns; uniqueness on customers | `varchar(24)` normalized |
| CNIC/NIC | formatted text | 13-digit pattern, masked display | `varchar(15)` |
| Barcode | text/scan | uniqueness per business; resolve via `/barcodes/resolve` | `barcodes.barcode` UK |
| Document number | system-generated | prefix + sequence, immutable | per document registry |
| Date/datetime | date picker | business-calendar aware; no future posting dates on ledgers | `date`/`timestamp` |
| Enum state | read-only badge | values from Data Dictionary only | `varchar` + registry |
| Reference ULID | read-only | ULID format (26 chars) | `request_ulid` column |
| Custom fields | 6 types (text/number/currency/select/boolean/date) | schema-driven from Power Panel | `custom_fields` JSON store |

## 7. Button Catalog (mandated)

The global action grammar (every screen may add rows, never contradict these):

| Button | Permission | Confirmation | API behavior | Audit |
| --- | --- | --- | --- | --- |
| Save/Create | write | silent when valid; error map on failure | POST with `Idempotency-Key` when money/stock/doc | create row |
| Approve | approve | confirm + optional reason | POST `{id}/approve` | decision row |
| Reject | approve | reason required | POST `{id}/reject` | decision row |
| Post/Finalize | post | validation summary + confirm | POST `{id}/post`; balanced-only for journals | posting row |
| Void/Cancel | post | reason + confirm | POST `{id}/void`; reversal document | reversal row |
| Delete | delete | reason + confirm; blocked for posted docs | DELETE (tombstone) | tombstone row |
| Export | export | none | GET export job | action log |
| Print/Reprint | print | none; reprint marked | print job create | print row (reprint flag) |
| Share | share | channel picker | WhatsApp/SMS/email deep link | share row |
| Publish/Rollback | publish | diff preview + confirm | config engine publish | version row |
| Resolve (dispute) | write | decision + note | quarantine resolution endpoint | resolution row |
| Break-glass | override | step-up (PIN + biometric) + reason | override grant endpoint | immutable red-flag row |

## 8. Validation Catalog (mandated)

| Rule class | Client behavior | Server behavior | Error shape |
| --- | --- | --- | --- |
| Schema (zod) | inline field errors, submit blocked | 400 `validation.failed` + field map | `{ field, code, message }[]` |
| Domain (business) | shown on submit | 400 with rule code | field map + rule id |
| Permission | control hidden/disabled with reason | 403 `auth.forbidden` / `field_denied` | explanation, never silent |
| Credit/limit | warning before submit | 422 hold + approval route | approver link |
| Stock availability | live check in POS | reservation + 409 on race | conflict details |
| Idempotency replay | transparent | stored response replayed | identical envelope |
| Offline queue | optimistic UI, provisional badge | 423 on critical conflict | quarantine link |
| Optimistic concurrency | If-Match precheck | 412 on stale version | refresh prompt |

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
