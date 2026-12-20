# Screen-Flows Blueprint Pack

4 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-SF-POS` | Screen Flow - POS Family | `Mermaid/Screen-Flows/D-SF-POS.mmd` | `Drawio/XML-Files/D-SF-POS.drawio` | /03-UX/Screen-Flows.md |
| `D-SF-PRODUCT` | Screen Flow - Catalogue Family | `Mermaid/Screen-Flows/D-SF-PRODUCT.mmd` | `Drawio/XML-Files/D-SF-PRODUCT.drawio` | /03-UX/Screen-Flows.md |
| `D-SF-SHELL` | Screen Flow - Shell + Navigation | `Mermaid/Screen-Flows/D-SF-SHELL.mmd` | `Drawio/XML-Files/D-SF-SHELL.drawio` | /03-UX/Navigation-Architecture.md |
| `D-SF-GRN` | Screen Flow - Receiving Family | `Mermaid/Screen-Flows/D-SF-GRN.mmd` | `Drawio/XML-Files/D-SF-GRN.drawio` | /03-UX/Screen-Flows.md |

## D-SF-POS - Screen Flow - POS Family

Source document: `/03-UX/Screen-Flows.md`

```mermaid
graph TD;
    pos(SCR-POS main)
    cho(SCR-POS-CHOOSER)
    cus(SCR-POS-CUSTOMER)
    dem(SCR-POS-DEMANDS)
    held(SCR-POS-HELD)
    pay(SCR-POS-PAY)
    rec(SCR-POS-RECEIPT)
    ret(SCR-RETURN)
    ses(SCR-CASH session)
    pos -- "ambiguous scan" --> cho
    pos -- "F2" --> cus
    pos -- "outstanding" --> dem
    pos -- "F4" --> held
    pos -- "F9" --> pay
    pay --> rec
    pos --> ret
    ses -- "open shift" --> pos
    rec -- "close shift" --> ses
```

**Note**: F-keys: F1 help, F2 customer, F3 discount, F4 hold, F9 pay, F12 complete - keyboard-first by design.

## D-SF-PRODUCT - Screen Flow - Catalogue Family

Source document: `/03-UX/Screen-Flows.md`

```mermaid
graph TD;
    list(SCR-PROD-LIST)
    det(SCR-PROD-DETAIL)
    pri(SCR-PROD-PRICING)
    bulk(SCR-PROD-BULK)
    bar(SCR-BARCODE)
    set(SCR-SET-CATALOG)
    fit(SCR-FITMENT)
    list -- "row click" --> det
    det -- "pricing tab" --> pri
    det -- "labels" --> bar
    list -- "bulk tools" --> bulk
    set -- "categories / brands / units" --> list
    list -- "vehicle finder" --> fit
```

**Note**: Every screen row in the catalog cites its endpoints; this flow is the approved navigation order.

## D-SF-SHELL - Screen Flow - Shell + Navigation

Source document: `/03-UX/Navigation-Architecture.md`

```mermaid
graph TD;
    login(SCR-LOGIN)
    shell(SCR-SHELL app shell)
    search(SCR-SEARCH)
    cmd(SCR-CMD palette)
    notif(SCR-NOTIF)
    sync(SCR-SYNC centre)
    conf(SCR-CONFLICT resolution)
    scan(SCR-SCAN universal scanner)
    myw(SCR-MYWORK queue)
    dash(SCR-DASH owner dashboard)
    login --> shell
    shell -- "global" --> search
    shell --> cmd
    shell --> notif
    shell --> sync
    sync -- "MG + OW only" --> conf
    shell --> scan
    shell --> myw
    shell --> dash
```

**Note**: Nav adapts: expanded / icon-only desktop (persisted), off-canvas + bottom bar mobile; disabled experiences show the reason, never hide.

## D-SF-GRN - Screen Flow - Receiving Family

Source document: `/03-UX/Screen-Flows.md`

```mermaid
graph TD;
    polist(SCR-PO-LIST)
    podet(SCR-PO-DETAIL)
    grn(SCR-GRN receiving)
    match(SCR-PO-MATCH invoice matching)
    appr(SCR-APPROVALS queue)
    pret(SCR-PUR-RETURN)
    cmp(SCR-SUP-COMPARE)
    polist --> podet
    podet -- "release to receiving" --> grn
    grn -- "supervisor approval" --> appr
    grn -- "supplier invoice" --> match
    polist --> pret
    polist --> cmp
```

**Note**: Procurement (PO) and Warehouse Receiving (GRN) are role-separated; approvals route by policy, not by memory.
