# Document Metadata
Document ID: DOC-UX-004
Title: Modal Catalog
Category: 03-UX / Overlays
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-UX-001, DOC-PROD-005, DOC-API-001

---
# Modal Catalog

## 1. Overlay law

Every modal joins the single LIFO dismissal stack: Escape, X and topmost outside-click close
the topmost overlay only; edge-resizable via `ResizablePanel`; focus trapped and restored;
state loss on navigation is a defect. The catalog below specifies each modal independently -
trigger, purpose, permissions, open/close conditions, sections, validations, buttons, success
and failure flows, audit, API, database writes, notifications - per the governance mandate.

## 2. Catalog

| ID | Modal | Trigger | Purpose | Permissions | Open conditions | Close conditions | Sections | Validations | Buttons | Success flow | Failure flow | Audit | API | DB writes | Notifications | Events |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MDL-01 | ContextualAiModal | AI entry on any surface | Staged AI proposal with human approval | write scope on target entity | Opens on AI action; closes on Apply/Discard | Generate, Preview, Edit, Compare, Approve, Apply | field-mapped validations per proposal | Generate, Edit, Compare, Approve/Reject, Apply, Discard | Apply -> target updated + audit | Reject -> nothing written, proposal archived | proposal + decision rows | POST /ai/actions/{id}/confirm|reject | AI proposal store | none by default | ai.approval.requested/decided |
| MDL-02 | MultiCustomerInvoiceModal | POS cart with mixed buyers | Split one cart across customers at checkout | CA/MG | opens on multi-customer toggle | customer rows + line assignment | credit check per customer | Add customer, Assign lines, Confirm | splits posted per customer | validation failure keeps cart intact | sale split rows | carts + sales-invoices | carts, sales_invoice_lines | receipt per customer | sales.invoice.posted |
| MDL-03 | Barcode Chooser | ambiguous scan | Resolve one scan to one product, never silently | CA/MG | on ambiguous barcode | candidates: image, part no, brand, fitment, stock by location, price | none | Select, None of these | adds line | routes to demand capture/free search | scan event | GET /catalogue/scan | barcodes, products | none | none |
| MDL-04 | Credit-Limit Warning | checkout with exposure | Surface exposure + approval route | CA (view), MG (approve) | on credit breach | exposure, limit, pending approvals | none | Request approval, Change payment, Cancel | approval queued | sale blocked until resolved | credit review row | approvals | customers | notification to MG/OW | approval events |
| MDL-05 | Dispute Resolution (Quarantine) | SCR-CONFLICT | Human decision on a critical-field conflict | MG/OW | on 423 quarantine | Node A claim, Node B claim, evidence, age | decision + note required | Honour A, Honour B, Split/Back-order, Escalate | resolution posts + device converges | stays quarantined | resolution row (immutable) | quarantine resolve endpoint | quarantine_disputes | MG/OW alert | sync.conflict.quarantined |
| MDL-06 | Break-Glass Step-Up | blocked operation | Governed emergency override | MG+ (step-up) | declared trigger only | trigger, scope, duration, reason | PIN + biometric + reason required | Grant, Cancel | temporary scope granted + owner alerted same second | denied - nothing changes | immutable red-flag row | override grant endpoint | break_glass_grants | owner push + dashboard banner | security.breakglass.granted |
| MDL-07 | Void / Delete Reason | posted or destructive ops | Force explicit reason | per action | on void/delete | reason picker + note | reason required | Confirm, Cancel | reversal/tombstone row | none | audit row | action endpoint | target table | notification to MG/OW | document events |
| MDL-08 | Publish Diff (Power Panel) | config changes | Show exactly what changes before publish | OW/admin | on publish | JSON diff, scope list, affected surfaces | none | Publish, Cancel | new version + rollback point | stays draft | version row | config publish endpoint | config versions | none | config.published |
| MDL-09 | Import Preview | bulk imports | Validate before commit | write | on file upload | row errors, column map, dry-run result | errors block commit | Commit valid rows, Cancel | import job runs | nothing written | import run row | imports | imports, import_errors | completion notification | import.completed |
| MDL-10 | Return Inspection | SCR-RETURN / RETURN-RMA | Disposition decision per returned unit | MG/WH | on return intake | unit state, photos, disposition options | disposition required | Restock, Scrap, Claim, Exchange | movements + credit note | intake draft kept | inspection row | returns endpoints | return_inspections, return_dispositions | credit issued notification | return.disposition.set |
| MDL-11 | Saga Step Detail | SCR-SAGA-MON | Inspect a saga step: attempts, last error, compensation state, linked documents | MG/OW view; OW/admin operate | on step row click | step timeline, last error code, linked docs by ULID | reason required for retry/compensate | Retry, Compensate, Open trace, Close | retry under FOR UPDATE lock; compensation logged | modal stays open with error shown | saga audit row (immutable) | saga endpoints (amendment) | saga_steps | saga held alert updates | saga.state.changed |

## 3. Drawers and side panels

Slide-out panels (detail quick views, filter rails, print preview, ULID trace viewer) follow
the same law minus the modal blocker: they render above content, dismiss on route change, and
keep their state while the surface persists. Displayed information, actions, permissions and
contextual links for drawers are specified in their owning screens' blocks
(`02-PRODUCT/Screen-Catalog.md`).

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
