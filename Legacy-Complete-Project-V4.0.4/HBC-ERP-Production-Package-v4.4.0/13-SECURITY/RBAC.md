# Document Metadata
Document ID: DOC-SEC-003
Title: RBAC + Permission Catalog
Category: 13-SECURITY / RBAC
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-SEC-001, DOC-PROD-005

---
# RBAC + Permission Catalog

## 1. Model

Roles are tenant-editable; the shipped presets organize nine role families. Permissions grant
**role + scope + optional field set**, so field-level visibility is a data row, not a code
branch; the Owner Power Panel edits grants through Draft -> Publish -> Rollback with the
server as the enforcement point (D-93).

## 2. Role families (presets)

| Family | Representative roles | May not |
| --- | --- | --- |
| Ownership and governance | owner, super admin, tenant admin | nothing inside their tenant, except the platform invariants |
| Counter | cashier, senior cashier, counter supervisor | change cost, post journals, approve their own discount beyond limit |
| Field | salesman, order taker, recovery officer, driver | see another salesperson's routes; change prices beyond policy |
| Warehouse | storekeeper, warehouse manager, receiving clerk | sell, approve purchases, alter a posted receipt |
| Commercial | purchasing officer, category manager, marketing | post financial documents |
| Finance | accountant, auditor | change product master data; delete a posted document |
| Customers | retail, wholesale, credit, walk-in | see another customer's prices or balance |
| Partners | supplier, driver, external agent | see internal margins or another partner's records |
| Platform | the software vendor's operator | read tenant business data without a recorded, scoped authorisation |

## 3. Permission catalog (mandated)

| Permission | Scope | Who | Enforced at |
| --- | --- | --- | --- |
| `sell.pos` | branch | CA, MG | POS endpoints |
| `discount.beyond.limit` | branch | MG, OW | pricing engine hold |
| `cost.view` / `margin.view` | business | OW, AC, MG (grant) | field-level denial (`auth.field_denied`) |
| `grn.approve` | branch | MG | GRN stage 7 gate |
| `stock.adjust` | location | WH, MG | adjustments endpoint + approval |
| `journal.post` | business | AC | balanced-only poster |
| `doc.void` | business | MG, AC | reversal-only path |
| `config.publish` | business | OW, admin | power panel publish |
| `breakglass.grant` | branch | MG+ (step-up) | override governor + owner alert |
| `plugin.install` | business | OW | R/W/X prompt |
| `audit.read` | business | OW, auditor | masked unless granted |
| `tenant.switch` | all | OW, admin | context resolver |
| `config.trace.read` | business | OW, admin, support-L2 | config-trace endpoints; masked attributes never reveal values (AM-03) |
| `saga.view` | business | MG, OW | saga monitor + detail endpoints (AM-02) |
| `saga.operate` | business | OW, admin | `POST /sagas/<built-in function id>/retry \| compensate`; immutable audit (AM-02) |

## 4. Field masking ledger

The sensitive field set (`costPrice`, `profitMargin`, `bankIban`, audit payloads, supplier
payment terms) masks by role, scope and surface simultaneously - a field visible in a
manager's report is still denied in a cashier's POS row; the ledger of denials is testable
because grants are rows. The Configuration Trace Tool (AM-03) respects the same ledger: a
masked attribute inside a traced chain renders as "denied by policy" with the layer name,
never with its value.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
