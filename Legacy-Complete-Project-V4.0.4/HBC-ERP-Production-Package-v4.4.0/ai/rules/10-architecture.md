# Rule: Architecture & Stack (load before any service, module or transport work)

Frozen decisions - do not relitigate without a registered amendment:

- **Frontend:** React 19 + TypeScript + Vite, TanStack Query for server state, Dexie
  (IndexedDB) for the offline store (D-01). No server-rendered bridge (Inertia rejected -
  XC-01). One build; wrappers add native capability only: **Capacitor 8** (Android),
  **Tauri 2** (Windows WebView2 / macOS WKWebView) - `pkg/08-MOBILE/`, `pkg/09-DESKTOP/`.
- **Backend:** PHP 8.4 / Laravel (D-10, XC-07). 15 backend modules per
  `pkg/04-ARCHITECTURE/Master-SAD.md`; module boundaries follow the 24 database domains
  (`pkg/15-DIAGRAMS/Blueprints/ERD-Blueprint.md` D-ERD-DOMAINMAP). Purchasing/inventory
  post journals through services - no module writes another module's tables directly.
- **Database:** MariaDB 10.11 in production; MySQL 8.4 + PostgreSQL proven in CI (D-11,
  D-37, XC-05). Portability is tested, not promised: no MariaDB-only SQL outside the
  documented optimization layer (ADOPT-04 locking hints are MariaDB-optimized but the
  schema stays portable). Partitioning and PKs are create-time decisions (ADD PRIMARY KEY
  rebuilds; PARTITION BY is COPY - R-22).
- **Realtime transport:** SSE where the host permits streaming; adaptive conditional
  polling (ETag / If-None-Match -> 304, cursor-based change feed) is the declared primary
  on the shared profile (D-16, XC-04). Payload contract is transport-independent.
- **API contract:** OpenAPI 3.1.0 is generated/verified in CI (D-21, XC-03). One product,
  several surfaces, one contract (D-41).
- **Events:** 64 events in 13 families (`pkg/04-ARCHITECTURE/` + Endpoint-Catalog); webhooks
  signed and permission-filtered like every other response (PRD-AUTH-003).
- **Plugins:** the plugin marketplace and Google-fallback are optional modules behind
  provider interfaces (D-29 storage adapter, D-33 fallback provider, XC-10, XC-14). A
  tenant may run with none.
- **AI features** are permission-scoped context consumers: they see the same field-level
  visibility the role sees (PRD-AUTH-003/004) - `pkg/12-AI/`.
- **Diagrams:** 40 blueprints with 1:1 Mermaid/Draw.io/SVG/PNG render. If you change a
  blueprint, regenerate all four renderings; never hand-edit rendered output.
  `tools/emit_diagrams.py` regenerates diagram assets from `tools/diagrams_data.py`.
