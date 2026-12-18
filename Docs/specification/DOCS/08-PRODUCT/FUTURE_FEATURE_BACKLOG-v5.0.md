# Haseeb Autos ERP — Parked Optional Plugin Backlog (`C-04` Scope Boundary)

Per Owner Ratification **`C-04`**, the following heavy vertical domains are explicitly kept **OUT of the Core Engine MVP** so Core remains lean, fast, and maintainable — and are reserved as future installable declarative plugins (`plugins/plugin-*/plugin.json`) that attach cleanly via OpenAPI 3.1, Events, and UI Slots without editing Core code:

| Plugin Slot | Scope Parked for Future Installable Plugin | Core Hook Already Ready |
| :--- | :--- | :--- |
| `plugin-hr-payroll-future` | Full HR, biometric attendance, shift rosters, full payroll engine, EOBI/Provident Fund/income tax slabs (Note: basic Staff Advances & Salesman Commissions ARE already in Core!) | `Identity` users + `Finance` journal posting contract + `sidebar.nav` UI slot |
| `plugin-manufacturing-bom` | Multi-stage Bill of Materials (BOM), shop-floor work orders, raw-material consumption, WIP accounting | `Inventory` stock movements + `Catalogue` bundle/kit primitives |
| `plugin-restaurant-kds` | Table maps, Kitchen Display System (KDS), recipe costing, split-table dine-in | `WEB-POS` multi-cart & thermal print profiles |
| `plugin-weigh-scale-hardware` | Direct serial/USB weigh-scale & specialized hardware integrations | Tauri 2 Rust bridge & Capacitor plugin interface |
| `plugin-tourism-booking` | Hospitality / booking calendar reservations | Generic `Workflow` & `Calendar` extension slots |
