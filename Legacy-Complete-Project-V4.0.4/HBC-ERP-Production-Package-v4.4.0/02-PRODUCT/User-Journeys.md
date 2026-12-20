# Document Metadata
Document ID: DOC-PROD-004
Title: User Journeys
Category: 02-PRODUCT / Journeys
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-PROD-003, DOC-UX-003

---
# User Journeys

## 1. Journey method

Journeys are scored walks through real days, not marketing personas: each task carries a
friction score (5 = effortless) and maps to named screens, so a UX fix has a location and a QA
plan has steps. Every business process mandated by the governance rule carries three diagrams -
workflow (`D-WF-*`), sequence (`D-SEQ-*`) and the journey here.

## 2. Journeys

## D-UJ-CASHIER - Cashier Day Journey

Source document: `/02-PRODUCT/User-Journeys.md`

```mermaid
journey
    title Cashier Day Journey
    section Opening
        Open shift session (SCR-CASH): 5: Cashier
        Count opening float + verify: 4: Cashier
    section Selling
        Scan-driven sale (SCR-POS): 5: Cashier
        Resolve ambiguous barcode in chooser: 3: Cashier
        Pick customer + check credit: 4: Cashier
        Hold bill for waiting customer: 4: Cashier
    section Closing
        Split payment + receipt: 5: Cashier
        Offline sale mode during outage: 3: Cashier
        EOD Z-report + cash declare: 4: Cashier
```

## D-UJ-PROCUREMENT - Procurement Officer Journey

Source document: `/02-PRODUCT/User-Journeys.md`

```mermaid
journey
    title Procurement Officer Journey
    section Demand intake
        Review open customer demands (#CD): 4: Purchaser
        Raise purchase requisition (#PR): 4: Purchaser
    section Ordering
        Compare suppliers (SCR-SUP-COMPARE): 4: Purchaser
        Release PO (#PO): 5: Purchaser
    section Receiving
        Track gate entry (#GE): 4: Purchaser
        Review GRN discrepancies: 3: Purchaser
        Match supplier invoice: 3: Purchaser
```

## D-UJ-VAN - Van Salesman Journey

Source document: `/02-PRODUCT/User-Journeys.md`

```mermaid
journey
    title Van Salesman Journey
    section Morning
        Sign custody handover (#SIV + #GP): 4: Van Salesman
        Load verify by bin: 4: Van Salesman
    section Route
        Sell offline at shop stops: 5: Van Salesman
        Collect payments offline: 4: Van Salesman
        Capture customer returns: 4: Van Salesman
    section Evening
        Return unsold stock intake: 3: Van Salesman
        EOD reconciliation vs formula: 3: Van Salesman
        Sign variance report: 3: Van Salesman
```

## D-UJ-OWNER - Owner Oversight Journey

Source document: `/02-PRODUCT/User-Journeys.md`

```mermaid
journey
    title Owner Oversight Journey
    section Morning
        KPI dashboard review (SCR-DASH): 5: Owner
        Approval queue triage: 4: Owner
    section Exceptions
        Resolve quarantined sync disputes: 3: Owner
        Review break-glass red flags: 3: Owner
        Drill into ULID transaction trace: 4: Owner
    section Evening
        Scheduled report review: 4: Owner
        Tenant / branch health check: 4: Owner
```

## 3. Journey-to-catalog wiring

| Journey | Screens touched | Workflows | Sequence diagrams |
| --- | --- | --- | --- |
| Cashier day | SCR-CASH, SCR-POS, SCR-POS-CHOOSER, SCR-POS-CUSTOMER, SCR-POS-HELD, SCR-POS-PAY, SCR-POS-RECEIPT | D-WF-POS, D-SF-POS | D-SEQ-SALE-SYNC |
| Procurement officer | SCR-PO-LIST, SCR-PO-DETAIL, SCR-APPROVALS, SCR-GRN, SCR-PO-MATCH, SCR-SUP-COMPARE | D-WF-DEMAND, D-WF-GRN | D-SEQ-GRN |
| Van salesman | SCR-FIELD family, SCR-VISIT, SCR-COLLECT, SCR-RETURN, van settlement screens | D-WF-VAN | D-SEQ-SALE-SYNC |
| Owner oversight | SCR-DASH, SCR-APPROVALS, SCR-CONFLICT, break-glass review, SCR-ANALYTICS | D-WF-BREAKGLASS, D-WF-SYNC | D-SEQ-BREAKGLASS |

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
