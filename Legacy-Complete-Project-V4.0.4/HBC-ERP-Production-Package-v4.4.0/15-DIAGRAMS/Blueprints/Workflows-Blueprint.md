# Workflows Blueprint Pack

8 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-WF-REQUEST` | Canonical Request Lifecycle (every write) | `Mermaid/Workflows/D-WF-REQUEST.mmd` | `Drawio/XML-Files/D-WF-REQUEST.drawio` | /06-API/Master-API-Specification.md |
| `D-WF-GRN` | 8-Stage Physical Receiving + GRN | `Mermaid/Workflows/D-WF-GRN.mmd` | `Drawio/XML-Files/D-WF-GRN.drawio` | /02-PRODUCT/Master-PRD.md |
| `D-WF-VAN` | Van Stock Custody - Issue to EOD Settlement | `Mermaid/Workflows/D-WF-VAN.mmd` | `Drawio/XML-Files/D-WF-VAN.drawio` | /02-PRODUCT/Master-PRD.md |
| `D-WF-DEMAND` | Customer Demand to Fulfilment - 9 Steps | `Mermaid/Workflows/D-WF-DEMAND.mmd` | `Drawio/XML-Files/D-WF-DEMAND.drawio` | /02-PRODUCT/Master-PRD.md |
| `D-WF-SYNC` | Offline Sync - Context-Aware Conflict Resolution | `Mermaid/Workflows/D-WF-SYNC.mmd` | `Drawio/XML-Files/D-WF-SYNC.drawio` | /08-MOBILE/Offline-Sync.md |
| `D-WF-BREAKGLASS` | Break-Glass Emergency Override | `Mermaid/Workflows/D-WF-BREAKGLASS.mmd` | `Drawio/XML-Files/D-WF-BREAKGLASS.drawio` | /13-SECURITY/Security-Architecture.md |
| `D-WF-POS` | POS Checkout Flow | `Mermaid/Workflows/D-WF-POS.mmd` | `Drawio/XML-Files/D-WF-POS.drawio` | /02-PRODUCT/Master-PRD.md |
| `D-WF-RETURN` | Return + Claim Channels | `Mermaid/Workflows/D-WF-RETURN.mmd` | `Drawio/XML-Files/D-WF-RETURN.drawio` | /02-PRODUCT/Master-PRD.md |

## D-WF-REQUEST - Canonical Request Lifecycle (every write)

Source document: `/06-API/Master-API-Specification.md`

```mermaid
graph TD;
    req(Request)
    tls[TLS termination + WAF]
    authn[Authenticate - Sanctum cookie / device token]
    ten[Resolve tenant, branch, warehouse scope]
    ent[Entitlement + quota check]
    authz[Policy check + field-level permission]
    val[Validate - schema, then domain rules]
    idem{Idempotency key seen}
    replay[Return stored response]
    tx[Begin transaction]
    dom[Domain service - pricing, stock, posting]
    evt[Write domain change + event row]
    out[Enqueue outbox - webhooks, notifications, search]
    com[Commit]
    resp[Response envelope + trace id]
    req --> tls
    tls --> authn
    authn --> ten
    ten --> ent
    ent --> authz
    authz --> val
    val --> idem
    idem -- "yes" --> replay
    idem -- "no" --> tx
    tx --> dom
    dom --> evt
    evt --> out
    out --> com
    com --> resp
```

**Note**: Backend PRD part 1.3 verbatim flow; every mutation passes through all gates, no exceptions for internal callers.

## D-WF-GRN - 8-Stage Physical Receiving + GRN

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
graph TD;
    po(PO #PO-* released for receipt)
    s1(1 Gate entry #GE-* - gate staff + vendor papers)
    s2(2 Receiving bay - physical staging)
    s3(3 PO matching - lines vs ordered)
    s4(4 Physical counting - units scanned)
    s5(5 Discrepancy recording - damaged to QUARANTINE_DAMAGED)
    s6(6 GRN draft #GRN-* - receiving officer)
    s7(7 Supervisor approval + posting - inventory credited)
    s8(8 Bin putaway - location assigned)
    part(PARTIAL_GRN - PO stays open for shortfall)
    qr(Quick receive - one click)
    po --> s1
    s1 --> s2
    s2 --> s3
    s3 --> s4
    s4 --> s5
    s5 --> s6
    s6 --> s7
    s7 --> s8
    s7 -- "short received" --> part
    qr -- "server silently replays stages 1-6" --> s7
```

**Note**: PRD-GRN-011 / D-101. Seven separated responsibilities from Procurement Officer to Inventory System; PO != GRN != Inventory != Supplier Invoice.

## D-WF-VAN - Van Stock Custody - Issue to EOD Settlement

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
graph TD;
    plan(1 Route planning)
    srq(2 Stock requisition #SRQ-*)
    resv(3 Stock reservation)
    pick(4 Picking + packing)
    siv(5 Stock issue voucher #SIV-*)
    gp(6 Delivery challan + gate pass #GP-*)
    hand(7 Salesman loading + handover sign-off)
    van(8 Van inventory updated - custody MAIN_WAREHOUSE to VAN_ROUTE_STOCK)
    sell(Route sales + collections (offline capable))
    ret(Customer returns + unsold returns intake)
    eod{EOD settlement - Expected Issued - Sold + Returns - Damaged}
    flag(Variance flagged - supervisor sign-off, never silent)
    plan --> srq
    srq --> resv
    resv --> pick
    pick --> siv
    siv --> gp
    gp --> hand
    hand --> van
    van --> sell
    sell --> ret
    sell --> eod
    ret --> eod
    eod -- "variance" --> flag
    eod -- "clean - custody closes" --> van
```

**Note**: PRD-VAN-012 / D-102. Custody transfer records zero revenue at issue time; settlement is deterministic and non-silent.

## D-WF-DEMAND - Customer Demand to Fulfilment - 9 Steps

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
graph TD;
    cd(1 Customer demand #CD-* - POS / field / portal)
    ver[2 Demand verification - Available / Partial / Not Available]
    pr(3 Purchase requisition #PR-*)
    po(4 Purchase order #PO-*)
    sup(5 Vendor supplies goods)
    grn(6 Goods receiving + GRN #GRN-*)
    inv(7 Inventory updated)
    sa(8 Stock allocation #SA-*)
    del(9 Delivery method - counter collection / home delivery)
    mp(Marketplace order #MP-* - isolated fulfilment)
    cd --> ver
    ver -- "not available" --> pr
    pr --> po
    po --> sup
    sup --> grn
    grn --> inv
    inv --> sa
    sa --> del
    ver -- "available now" --> del
    mp -- "fulfils from stock only - never auto-PO" --> inv
```

**Note**: PRD-ORD-010 / D-100. Four order categories never merge; demand closes only at 100% delivered quantity.

## D-WF-SYNC - Offline Sync - Context-Aware Conflict Resolution

Source document: `/08-MOBILE/Offline-Sync.md`

```mermaid
graph TD;
    ls(Local sale / capture on device)
    q[(Dexie outbox queue - device is source of record)]
    up[Batch upload on reconnect - local sales first]
    vld[Server validate + replay idempotency keys]
    ok[Post to kernel - change feed + outbox]
    cls{Entity class check}
    low[Low-risk metadata fields - LWW auto-resolve]
    high[High-risk stock / pricing / financial fields]
    q423(HTTP 423 Locked + quarantine queue)
    dash[Managerial dispute dashboard - Node A vs Node B evidence]
    hum{Human decides - winner / back-order / split}
    fix[Resolution posts + audit trail]
    ls --> q
    q -- "connection restored" --> up
    up --> vld
    vld -- "conflict detected" --> cls
    vld -- "no conflict" --> ok
    cls -- "low risk" --> low
    cls -- "critical entity" --> high
    high --> q423
    q423 --> dash
    dash --> hum
    hum --> fix
    ok -- "change feed back to device" --> q
```

**Note**: Expert adoption ADOPT-02 replaces blanket LWW: critical entity classes (stock qty, prices, financials) always require human-in-the-loop quarantine resolution. Quarantine processing and replay posting run under MariaDB-native row locks (SELECT ... FOR UPDATE, ADOPT-04) so high-concurrency replays cannot double-post or lose updates.

## D-WF-BREAKGLASS - Break-Glass Emergency Override

Source document: `/13-SECURITY/Security-Architecture.md`

```mermaid
graph TD;
    block(Operation blocked by policy - margin hidden / GRN steps pending)
    cond{Break-glass condition met}
    trig(Trigger register - VIP waiting 30 min, authority outage, physical emergency)
    step[Step-up auth - manager PIN + biometric]
    scope[Temporary elevated scope - e.g. margin view 15 min / skip GRN 3-6]
    act[Operation executes - business continues]
    alert[Immutable owner alert - who / when / why / what bypassed]
    audit[Red-flag audit entry + dashboard banner]
    rev(Post-incident review window)
    block --> cond
    cond -- "check register" --> trig
    cond -- "no - stays blocked" --> block
    trig -- "declared trigger" --> step
    step --> scope
    scope --> act
    act -- "same second, non-dismissable" --> alert
    alert --> audit
    audit --> rev
```

**Note**: Expert adoption ADOPT-03: the system halts business only through a governed bypass, never through silent rule bending.

## D-WF-POS - POS Checkout Flow

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
graph TD;
    scan(Scan / search - always-focused field)
    amb{Ambiguous barcode}
    cho[Chooser - candidates with fitment + stock]
    cart[Cart line add - 8 named carts, QTY*CODE multiplier]
    cust[Customer chip - balance + credit + price level]
    dem[Open demands shown at checkout]
    pay[Payment - method tiles + split + change helper]
    cred{Credit limit exceeded}
    appr[Supervisor approval route]
    post[Complete sale - idempotent, posts state]
    rec[Receipt - 58/80mm + A4, fiscal QR when cleared]
    off[Offline sale - provisional marker, sync later]
    scan --> amb
    amb -- "yes" --> cho
    amb -- "no" --> cart
    cho --> cart
    cart --> cust
    cust --> dem
    dem --> pay
    pay --> cred
    cred -- "yes" --> appr
    cred -- "no" --> post
    appr --> post
    post --> rec
    post -- "network down" --> off
    off -- "provisional" --> rec
```

**Note**: Cashier never leaves the scan field; every branch resolves inside the POS surface (Screen-Catalog SCR-POS family).

## D-WF-RETURN - Return + Claim Channels

Source document: `/02-PRODUCT/Master-PRD.md`

```mermaid
graph TD;
    custret(Customer return - counter or delivery)
    vanret(Unsold van stock return)
    dmg(Damaged stock - QUARANTINE_DAMAGED)
    claim(Vendor / customer claim)
    insp[Return inspection - disposition rules]
    restock[Restock to sellable location]
    scrap[Scrap / write-off approval]
    cred[Credit note / refund / exchange]
    led[(Ledger + movement rows posted)]
    custret --> insp
    vanret --> insp
    dmg --> insp
    claim --> insp
    insp -- "sellable" --> restock
    insp -- "unusable" --> scrap
    insp --> cred
    restock --> led
    scrap --> led
    cred --> led
```

**Note**: Four distinct return channels (PRD-VAN-012); every disposition ends in movements + ledger, never a silent edit.
