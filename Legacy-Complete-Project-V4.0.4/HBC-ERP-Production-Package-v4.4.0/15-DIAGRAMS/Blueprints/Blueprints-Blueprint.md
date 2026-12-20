# Blueprints Blueprint Pack

12 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-MASTER` | Master System Blueprint | `Mermaid/Blueprints/D-MASTER.mmd` | `Drawio/XML-Files/D-MASTER.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-MODMONO` | Modular Monolith - 15 Domain Modules | `Mermaid/Blueprints/D-MODMONO.mmd` | `Drawio/XML-Files/D-MODMONO.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-MICRO` | Extraction Seams - Future Microservice Cut | `Mermaid/Blueprints/D-MICRO.mmd` | `Drawio/XML-Files/D-MICRO.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-DEPLOY` | Self-Hosted Deployment View | `Mermaid/Blueprints/D-DEPLOY.mmd` | `Drawio/XML-Files/D-DEPLOY.drawio` | /04-ARCHITECTURE/Deployment-Architecture.md |
| `D-PLUGIN` | Plugin Security Law - Sandbox Runtime | `Mermaid/Blueprints/D-PLUGIN.mmd` | `Drawio/XML-Files/D-PLUGIN.drawio` | /07-PLUGINS/Plugin-SDK.md |
| `D-MULTITENANT` | Multi-Tenant Isolation View | `Mermaid/Blueprints/D-MULTITENANT.mmd` | `Drawio/XML-Files/D-MULTITENANT.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-WL` | White-Label + Theming View | `Mermaid/Blueprints/D-WL.mmd` | `Drawio/XML-Files/D-WL.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-MKT` | Marketplace Governance View | `Mermaid/Blueprints/D-MKT.mmd` | `Drawio/XML-Files/D-MKT.drawio` | /07-PLUGINS/Marketplace-Specification.md |
| `D-EVENTBUS` | Event Bus - 64 Catalogue Events | `Mermaid/Blueprints/D-EVENTBUS.mmd` | `Drawio/XML-Files/D-EVENTBUS.drawio` | /06-API/Event-Catalog.md |
| `D-ULID` | ULID Correlation - Global Transaction Tracing | `Mermaid/Blueprints/D-ULID.mmd` | `Drawio/XML-Files/D-ULID.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-SAGA` | Saga Orchestration - Compensating Transactions | `Mermaid/Blueprints/D-SAGA.mmd` | `Drawio/XML-Files/D-SAGA.drawio` | /04-ARCHITECTURE/Master-SAD.md |
| `D-CFGTRACE` | Configuration Trace - 10-Scope Inheritance Resolution | `Mermaid/Blueprints/D-CFGTRACE.mmd` | `Drawio/XML-Files/D-CFGTRACE.drawio` | /04-ARCHITECTURE/Master-SAD.md |

## D-MASTER - Master System Blueprint

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph TD;
    pwa(PWA client - React 19 + react-table v9)
    desk(Desktop shell - Tauri 2.x)
    mob(Mobile shell - Capacitor 8)
    localai(Local AI runtime - WebLLM / Ollama)
    ux(4-layer UX stack + 10 SURF surfaces)
    vce(VCE voice-first Urdu intent parsing)
    auth(Identity + RBAC - server-enforced)
    item(Catalogue + Pricing)
    stock(Inventory ledger - stock_movements only)
    sale(Sales + POS engine)
    jrn(Finance journal - balanced-only posting)
    syn(Sync kernel - outbox + change feed + 423 quarantine)
    aud(Audit trail - append-only)
    proc(Purchasing + GRN 8-stage)
    van(Field + Van custody)
    packs(Country / Industry / Plugin packs)
    db[(MariaDB 10.11+ source of truth)]
    redis[(Redis queues + locks (from P2))]
    idb[(IndexedDB per device - Dexie 4)]
    pwa --> ux
    desk --> ux
    mob --> ux
    localai -- "device probe gate" --> pwa
    ux --> vce
    vce --> sale
    sale --> stock
    sale --> jrn
    proc --> stock
    van --> stock
    stock --> syn
    syn --> db
    sale -- "idempotent write" --> db
    auth --> aud
    packs -- "manifest permissions" --> auth
    item -- "price resolution" --> sale
    jrn --> db
    stock --> db
    pwa -- "offline first" --> idb
    idb -- "sync on reconnect" --> syn
```

**Note**: One page orientation map of the whole platform; every /04-ARCHITECTURE section cites a deeper cut.

## D-MODMONO - Modular Monolith - 15 Domain Modules

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph LR;
    gw[Caddy TLS + WAF]
    api[Laravel 13 modular monolith]
    m1(Identity)
    m2(Catalogue)
    m3(Pricing)
    m4(Inventory)
    m5(Purchasing)
    m6(Sales)
    m7(Customers)
    m8(Field)
    m9(Finance)
    m10(Growth)
    m11(Messaging)
    m12(AI)
    m13(Platform)
    m14(Integrations)
    m15(Vendor)
    bus[(Outbox + event rows (same TX))]
    gw --> api
    m1 -- "published interface only" --> api
    m2 --> api
    m3 --> api
    m4 --> api
    m5 --> api
    m6 --> api
    m7 --> api
    m8 --> api
    m9 --> api
    m10 --> api
    m11 --> api
    m12 --> api
    m13 --> api
    m14 --> api
    m15 --> api
    m6 -- "domain events" --> bus
    m5 --> bus
    m4 --> bus
    m9 --> bus
```

**Note**: Boundary enforced by an architecture test: importing another module's model class fails the build.

## D-MICRO - Extraction Seams - Future Microservice Cut

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph LR;
    gw(API gateway)
    id(Identity svc)
    inv(Inventory svc)
    sal(Sales svc)
    pur(Purchasing svc)
    fin(Finance svc)
    syn(Sync svc)
    ai(AI svc)
    msg(Messaging svc)
    bus[(Event bus)]
    gw --> id
    gw --> inv
    gw --> sal
    gw --> pur
    sal --> bus
    pur --> bus
    inv --> bus
    bus --> fin
    bus --> syn
    bus --> msg
    bus --> ai
```

**Note**: Planned, not runtime. Each seam corresponds to one module already isolated behind a published interface (D-MODMONO).

## D-DEPLOY - Self-Hosted Deployment View

Source document: `/04-ARCHITECTURE/Deployment-Architecture.md`

```mermaid
graph TD;
    lan(LAN devices - POS, desktop, mobile, scanner)
    caddy[Caddy - TLS termination + WAF rules]
    fpm[PHP-FPM 8.4 - Laravel app]
    ssr[SSE + Reverb realtime channel]
    wk[Queue worker daemon + scheduler]
    db[(MariaDB 10.11.19+ - source of truth)]
    redis[(Redis - queues, locks, cache (P2+))]
    bak[(Nightly encrypted backup target)]
    probe(ULID request-id propagation across all hops)
    lan --> caddy
    caddy --> fpm
    caddy --> ssr
    fpm --> db
    fpm --> redis
    wk --> db
    wk --> redis
    db -- "PITR + nightly" --> bak
    probe -- "X-Request-Id header" --> fpm
    probe -- "True" --> wk
```

**Note**: Host reality: shared hosting constrains MySQL day one - MariaDB is the locked source of truth (D-11).

## D-PLUGIN - Plugin Security Law - Sandbox Runtime

Source document: `/07-PLUGINS/Plugin-SDK.md`

```mermaid
graph TD;
    mkt(Marketplace / local plugin zip)
    man(10-field manifest - declared permissions)
    scan[Static scan + sandboxed test run]
    vet{Verified}
    san[Sandbox runtime - no direct DB]
    perm(Permission contract - R / W / X scopes)
    slot(UI slot injection - predefined slots only)
    view[(Read-only DB view for unverified plugins)]
    bus[(Event bus subscription)]
    hist[Historical transaction protection - uninstall never deletes]
    mkt --> man
    man --> scan
    scan --> vet
    vet -- "approved" --> san
    vet -- "rejected: feedback" --> mkt
    san --> perm
    san --> slot
    san --> view
    san --> bus
    san -- "lifecycle rule" --> hist
```

**Note**: Owner customizations and authorization are separate (D-93): plugins never bypass server-side policy.

## D-MULTITENANT - Multi-Tenant Isolation View

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph TD;
    req(Request)
    res[Tenant resolver - domain / header]
    ctx[Tenant context - business + branch + warehouse]
    scope[Row scope - business_id on every business table]
    quota[Entitlement + quota check]
    pack(Pack + theme activation per tenant)
    own[3-way inventory ownership - holder / financial / fulfilment]
    db[(Shared schema - scoped queries only)]
    req --> res
    res --> ctx
    ctx --> scope
    scope --> db
    ctx --> quota
    ctx --> pack
    scope --> own
```

**Note**: Tenancy and isolation rules: Backend PRD part 2.4; cross-tenant leak is a P0 defect by definition.

## D-WL - White-Label + Theming View

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph LR;
    core[Neutral core - no hardcoded brand]
    tok(Design tokens - 3 structural themes x 8 skins)
    typo(Typography studio - 16px+ mobile / 14px+ desktop floors)
    dom(Domain mapping - custom domains + SSL)
    lic(Pack licensing on / off per tenant)
    t1(Tenant brand A)
    t2(Tenant brand B)
    hbc(haseebautos.com - canonical)
    core --> tok
    tok --> typo
    core --> dom
    core --> lic
    tok --> t1
    tok --> t2
    dom --> hbc
```

**Note**: Themes are additive packages (D-94): installing one never destroys another.

## D-MKT - Marketplace Governance View

Source document: `/07-PLUGINS/Marketplace-Specification.md`

```mermaid
graph LR;
    dev(Developer)
    sub(Submit plugin + manifest)
    scan[Static scan + sandboxed test run]
    rev{Approved}
    pub(Marketplace listing)
    fb(Feedback + resubmit)
    inst(Tenant install - R/W/X prompt)
    slot(UI slot injection only)
    up(Update + version history)
    dev --> sub
    sub --> scan
    scan --> rev
    rev -- "yes" --> pub
    rev -- "no" --> fb
    fb --> sub
    pub --> inst
    inst --> slot
    pub --> up
```

**Note**: Non-destructive lifecycle (D-103): install / enable / disable / update / uninstall* / delete* - historical transactions always survive.

## D-EVENTBUS - Event Bus - 64 Catalogue Events

Source document: `/06-API/Event-Catalog.md`

```mermaid
graph LR;
    e1(sales.invoice.posted)
    e2(inventory.stock.moved)
    e3(purchasing.grn.posted)
    e4(field.van.custody)
    e5(sync.conflict.quarantined)
    e6(money.journal.posted)
    e7(agent.approval.requested)
    e8(fiscal.cleared)
    out[(Outbox dispatcher - signed webhooks, retry + backoff + dead-letter)]
    wh(Subscriber webhooks per tenant)
    ntf(Notification dispatcher)
    aud(Audit sinker)
    bi(Analytics rollup)
    ai2(AI agent triggers)
    e1 --> out
    e2 --> out
    e3 --> out
    e4 --> out
    e5 --> out
    e6 --> out
    e7 --> out
    e8 --> out
    out -- "signed + replayable" --> wh
    out --> ntf
    out --> aud
    out --> bi
    out --> ai2
```

**Note**: 64 event types in 13 families; a type is never renamed inside an API version (Backend PRD Appendix B).

## D-ULID - ULID Correlation - Global Transaction Tracing

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph LR;
    gw[Gateway - mint one ULID per request]
    hdr[X-Request-Id header propagation]
    m1(Identity)
    m6(Sales)
    m4(Inventory)
    m9(Finance)
    m5(Purchasing)
    log[(Structured log rows - sorted by ULID timestamp)]
    trk[Single-screen transaction trace - demand to dispatch]
    saga[(Saga state rows for multi-step flows)]
    gw --> hdr
    hdr --> m1
    hdr --> m6
    hdr --> m4
    hdr --> m9
    hdr --> m5
    m6 --> log
    m4 --> log
    m9 --> log
    m5 --> log
    log -- "filter by one ULID" --> trk
    m6 -- "step 7 failed show owner" --> saga
```

**Note**: Expert adoption ADOPT-01: ULIDs replace raw UUIDs so logs sort chronologically and one ID reconstructs the full lifecycle.

## D-SAGA - Saga Orchestration - Compensating Transactions

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph TD;
    start[Saga started - cross-module workflow (9-step demand chain)]
    s1(Step A - GRN created (Purchasing))
    s2(Step B - Inventory update via event bus)
    ok{Success}
    c1(Compensate - GRN auto-reverts to PENDING_SYNC (held, not posted))
    lock[Retry under MariaDB row lock - SELECT ... FOR UPDATE]
    done(Saga completed - GRN posted + inventory consistent)
    hold(Max attempts reached - saga HELD + ops alert + no partial state)
    row[(Saga instance + step rows track every state change)]
    start --> s1
    s1 --> s2
    s2 --> ok
    ok -- "yes" --> done
    ok -- "no - step B failed" --> c1
    c1 --> lock
    lock -- "re-execute step B" --> s2
    lock -- "attempts exhausted" --> hold
    done -- "audit" --> row
    c1 --> row
    hold --> row
```

**Note**: ADOPT-05 (D-105): every cross-module step codes its undo. Compensation is automatic, bounded and never leaves a posted document contradicted by its own event.

## D-CFGTRACE - Configuration Trace - 10-Scope Inheritance Resolution

Source document: `/04-ARCHITECTURE/Master-SAD.md`

```mermaid
graph LR;
    q[Inspect any field / price / visibility value]
    l1(1 GLOBAL)
    l2(2 BUSINESS)
    l3(3 BRANCH)
    l4(4 MODULE)
    l5(5 PAGE_COMPONENT)
    l6(6 ROLE)
    l7(7 USER)
    l8(8 DEVICE)
    l9(9 WORKFLOW)
    l10(10 RECORD)
    res{Effective value + winning layer}
    why[Reason text, set-by, set-at, version]
    ui[Trace panel in Owner Power Panel (read-only)]
    q --> l1
    l1 --> l2
    l2 --> l3
    l3 --> l4
    l4 --> l5
    l5 --> l6
    l6 --> l7
    l7 --> l8
    l8 --> l9
    l9 --> l10
    l10 --> res
    res --> why
    why --> ui
```

**Note**: ADOPT-06 (D-106): the first override in the chain wins; the trace tool walks all ten scopes and answers why any value is what it is - in one read-only panel.
