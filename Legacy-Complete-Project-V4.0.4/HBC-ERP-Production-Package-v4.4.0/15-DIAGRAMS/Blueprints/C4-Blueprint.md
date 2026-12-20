# C4 Blueprint Pack

3 diagram(s). Every Mermaid file has a matching Draw.io XML, SVG and PNG rendition generated from one model. Each diagram cites the document it belongs to.

| Diagram | Title | Mermaid | Draw.io | Source document |
| --- | --- | --- | --- | --- |
| `D-C4-L1` | C4 Context - Level 1 | `Mermaid/C4/D-C4-L1.mmd` | `Drawio/XML-Files/D-C4-L1.drawio` | /04-ARCHITECTURE/System-Context.md |
| `D-C4-L2` | C4 Containers - Level 2 | `Mermaid/C4/D-C4-L2.mmd` | `Drawio/XML-Files/D-C4-L2.drawio` | /04-ARCHITECTURE/Container-Architecture.md |
| `D-C4-L3` | C4 Components - Level 3 (inside the API) | `Mermaid/C4/D-C4-L3.mmd` | `Drawio/XML-Files/D-C4-L3.drawio` | /04-ARCHITECTURE/Component-Architecture.md |

## D-C4-L1 - C4 Context - Level 1

Source document: `/04-ARCHITECTURE/System-Context.md`

```mermaid
graph TD;
    ow(Owner)
    ca(Cashier)
    po(Purchaser)
    van(Van salesman)
    ac(Accountant)
    wh(Warehouse staff)
    sup(Support)
    cu(Customer / B2B buyer)
    fbr(Fiscal authority - FBR)
    sms(SMS / WhatsApp provider)
    ai(Cloud AI provider - fallback only)
    mkt(Marketplace channels)
    erp[Haseeb Autos ERP - offline-first platform]
    ow --> erp
    ca --> erp
    po --> erp
    van --> erp
    ac --> erp
    wh --> erp
    sup --> erp
    cu --> erp
    erp -- "fiscal submission" --> fbr
    erp --> sms
    erp -- "device-probed fallback" --> ai
    mkt -- "channel orders in" --> erp
    erp -- "listings out" --> mkt
```

**Note**: System context: ten SURF surfaces inside one platform box; all external systems on the right.

## D-C4-L2 - C4 Containers - Level 2

Source document: `/04-ARCHITECTURE/Container-Architecture.md`

```mermaid
graph TD;
    spa[PWA - React 19 + vite-plugin-pwa 2.0]
    tau[Tauri desktop shell]
    cap[Capacitor mobile shell]
    ext[Browser extension - Chrome / Edge / Brave / Opera / Firefox]
    idb[(IndexedDB - Dexie 4 local store)]
    ll[(Local AI - WebLLM / Ollama)]
    api[Laravel 13 API - REST + SSE + Reverb]
    aic[AI connector - provider abstraction]
    wk[Queue worker + scheduler]
    db[(MariaDB - source of truth)]
    rd[(Redis - queues + locks)]
    spa --> api
    tau --> api
    cap --> api
    ext --> api
    spa --> idb
    tau --> idb
    cap --> idb
    ext -- "queued drafts" --> idb
    spa -- "high-tier devices" --> ll
    aic --> api
    wk --> api
    api --> db
    api --> rd
    wk --> db
```

**Note**: One contract for every container: same REST + SSE surface, same permission model, same event envelope.

## D-C4-L3 - C4 Components - Level 3 (inside the API)

Source document: `/04-ARCHITECTURE/Component-Architecture.md`

```mermaid
graph TD;
    ten[Tenant context resolver]
    authz[Policy + field-level permission engine]
    price[Pricing resolution service]
    tax[Tax resolution service]
    stock[Stock posting service]
    post[Journal poster - balanced only]
    sync[Sync ingest + conflict classifier]
    qar[Quarantine manager - 423 disputes]
    bg[Break-glass governor]
    aud[Audit recorder]
    ntf[Notification dispatcher]
    plug[Plugin host]
    trc[ULID trace middleware]
    ten --> authz
    authz --> price
    authz --> stock
    authz --> post
    stock --> sync
    sync --> qar
    qar -- "escalation path" --> bg
    post --> aud
    plug -- "declared scopes" --> authz
    trc -- "mints + propagates X-Request-Id" --> ten
```

**Note**: Every component is addressable through the module interface table (SAD part: Component Architecture).
