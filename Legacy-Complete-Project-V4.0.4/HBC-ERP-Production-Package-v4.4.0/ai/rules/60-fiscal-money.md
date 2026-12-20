# Rule: Money, Costing & Fiscal (load before any pricing, tax, COGS, journal or FBR work)

- **Currency:** one base currency (PKR) plus an optional document currency with a stored
  rate (XC-11). All money is DECIMAL - never floats.
- **Price resolution order (fixed, deterministic):** base list, contract price, tier,
  volume, promotion, channel, manual, tax, rounding (Backend PRD 2.1). Round **once, at
  document level, with a visible rounding line** (XC-11); `sales.rounding.mode` is a
  versioned config key.
- **Line allocation (AM-42):** at posting, document-level discounts and the rounding
  adjustment distribute to `sales_invoice_lines` by **largest-remainder (Hamilton)
  allocation in fixed line order** so `SUM(net_refundable_total) == grand_total` exactly.
  Partial returns and FBR credit notes refund proportionally from `net_refundable_total` x
  qty (PRD-RND-001/002). Property-test every split: any combination of line returns sums
  back to the invoice total to the decimal.
- **Costing (Backend PRD 3.4, PRD-INV-006):** weighted moving average per warehouse
  (configured per business), cost layers for traceable items; landed cost writes into the
  layer (PRD-PUR-003: distributable by value/quantity/weight). Valuation report must
  reconcile to the inventory ledger account - a difference **raises an incident**, never
  absorbed.
- **Offline/late arrivals (AM-41):** COGS is authoritative at server replay commit
  (PRD-COG-001); device provisional cost -> `settled_unit_cost`, delta posts as a **COGS
  variance journal**; posted invoices and past journals are **never mutated** (PRD-COG-002).
  Landed costs on a consumed layer split: on-hand portion -> inventory asset; consumed
  portion -> COGS landed-cost variance journal (PRD-COG-003).
- **Journals:** immutable (Backend PRD 3.4). Corrections = new journals. `journals.balanced`
  enforced; journal posting is a step-up action (PRD-AUTH-005) with SoD (PRD-AUTH-006).
- **Numbering:** gapless per branch, per document type, configurable prefix, per business
  inside the fiscal year; gap policy per spec (Backend PRD 2.5); fiscal-year token in the
  series prefix where the series resets (AM-38 - no fiscal_year_id columns).
- **FBR (PRD-FBR-001..006):** adapter interface (PRAL direct or integrator; sandbox +
  production; switching = configuration only). Online sales clear before the fiscal invoice
  is final; receipt upgrades when the UIN returns (FBR-002). Offline = non-fiscal
  provisional receipt, cleared within the legal window, pending-queue visible, never a false
  claim of clearance (FBR-003). Failed submissions -> exception console with retry/correction
  (FBR-004). Amendment/cancellation within the 72 h window, linked documents (FBR-005).
  Validate mandatory fields pre-submission: seller NTN/STRN, buyer NTN/CNIC, HS code, UoM,
  qty, value, sales tax, further tax where applicable, invoice reference, tax period
  (FBR-006).
- **Jurisdiction:** tax rules are versioned, effective-dated rule sets (D-52, XC-12) - FBR
  is one adapter, GST one rule set; nothing hardcoded.
- **Credit control (Backend PRD 3.5):** position = open invoices + unapplied credits +
  unposted payments; over-limit refused or escalated; offline sales use cached limits, are
  provisional, and queue into approval - never silently accepted.
