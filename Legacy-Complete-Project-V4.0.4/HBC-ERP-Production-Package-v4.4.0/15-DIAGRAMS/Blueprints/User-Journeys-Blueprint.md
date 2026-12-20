# User-Journeys Blueprint Pack

4 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-UJ-CASHIER` | Cashier Day Journey | `Mermaid/User-Journeys/D-UJ-CASHIER.mmd` | `Drawio/XML-Files/D-UJ-CASHIER.drawio` | /02-PRODUCT/User-Journeys.md |
| `D-UJ-PROCUREMENT` | Procurement Officer Journey | `Mermaid/User-Journeys/D-UJ-PROCUREMENT.mmd` | `Drawio/XML-Files/D-UJ-PROCUREMENT.drawio` | /02-PRODUCT/User-Journeys.md |
| `D-UJ-VAN` | Van Salesman Journey | `Mermaid/User-Journeys/D-UJ-VAN.mmd` | `Drawio/XML-Files/D-UJ-VAN.drawio` | /02-PRODUCT/User-Journeys.md |
| `D-UJ-OWNER` | Owner Oversight Journey | `Mermaid/User-Journeys/D-UJ-OWNER.mmd` | `Drawio/XML-Files/D-UJ-OWNER.drawio` | /02-PRODUCT/User-Journeys.md |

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

**Note**: Scores are friction ratings (5 = effortless). Every task maps to a screen in the Screen-Catalog.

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

**Note**: Covers the demand-to-PO-to-GRN chain (D-WF-DEMAND, D-WF-GRN, D-SEQ-GRN).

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

**Note**: Mirrors D-WF-VAN; any variance is an explicit supervisor sign-off, never a silent adjustment.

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

**Note**: Owner interventions concentrate in the three exception queues: demands, conflicts, break-glass.
