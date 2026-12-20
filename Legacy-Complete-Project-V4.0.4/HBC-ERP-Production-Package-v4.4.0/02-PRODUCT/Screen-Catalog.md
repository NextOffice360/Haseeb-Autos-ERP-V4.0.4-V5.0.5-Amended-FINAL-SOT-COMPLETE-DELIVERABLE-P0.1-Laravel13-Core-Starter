# Document Metadata
Document ID: DOC-PROD-005
Title: Screen Catalog (195 implementation specs)
Category: 02-PRODUCT / Screens
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-PROD-001, DOC-UX-001, DOC-UX-002, DOC-API-002, DOC-DB-003

---

# Screen Catalog

## 1. What this catalog guarantees

All 195 screens from the authoritative inventory (103 families)
carry the mandated implementation spec: identity (ID, name, family, priority), module and
submodule, platform set, purpose and business objective, roles and permission posture,
navigation (path, route, breadcrumb), layout and responsive behavior per breakpoint, offline
behavior, component inventory, table specification, forms, modals, buttons, filters/search,
API mapping, database mapping, notifications, related reports, workflows, automations and
diagrams. A UI/UX designer, frontend developer, backend developer and QA engineer can
implement any screen from its block plus the shared standards without further clarification.

## 2. Governed defaults (apply to every screen unless overridden in its block)

- **Components**: the DataAwareTable is the standard list surface; every overlay joins the
  single LIFO dismissal stack (`dismiss.ts`); every select uses `<SearchableSelect />` - raw
  `<select>` is banned (PRD-OVL-007).
- **Buttons**: every mutating action confirms through the standard dialog grammar, carries a
  permission gate and lands an audit row when it creates money, stock or a document.
- **Tables**: sortable/filterable/searchable by default; column default visibility and user
  customization via saved views; export + bulk actions where the data is tabular; pagination
  server-driven (25/50/100); virtualization on lists over 500 rows.
- **Forms**: zod schema on the client, identical rules server-side; field-level permissions
  mask denied fields; validation catalog in `03-UX/UX-Standards.md` section 8.
- **APIs**: endpoints resolve to the 143 registered resource groups
  (598 operations); every mutation needs `Idempotency-Key` when it creates money, stock
  or a document; every response carries the ULID trace id (ADOPT-01).
- **Roles**: `OW` Owner, `MG` Manager, `CA` Cashier, `AC` Accountant, `WH` Warehouse staff,
  `SP` Salesperson, `SUP` Support, `CU` Customer, `All` all roles.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.

---



## Family `ACR` - 1 screen(s) - module: Sales

### SCR-ACR - Abandoned cart recovery  `P2`

- **Identity**: screen `SCR-ACR` | family `ACR` | module Sales | submodule acr | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: AI-driven abandoned cart recovery: detection, personalised message sequences (1h/24h/72h configurable), offer nudge (optional discount), sales team queue for high-value abandons, analytics (recovery rate, revenue recovered).
- **Business objective**: Abandoned cart recovery exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/growth/abandoned-carts` | breadcrumb `Home / Home / Growth / Abandoned Carts` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Conversation thread; Approval queue with bulk actions
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`
- **Database mapping**: domains - Abandoned cart (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `ADJUST` - 1 screen(s) - module: Inventory

### SCR-ADJUST - Stock adjustment  `P1`

- **Identity**: screen `SCR-ADJUST` | family `ADJUST` | module Inventory | submodule adjust | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Product, location, direction, quantity, mandatory reason code, evidence attachment, approval threshold, cost effect preview, posting with audit.
- **Business objective**: Stock adjustment exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/adjustments` | breadcrumb `Home / Home / Inventory / Adjustments` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Upload / attachment area
- **Modals**: Adjustment reason (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-RETURN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-RETURN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `AGENT` - 1 screen(s) - module: AI

### SCR-AGENT - Referral agents  `P2`

- **Identity**: screen `SCR-AGENT` | family `AGENT` | module AI | submodule agent | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Agent list and detail; registration and approval; membership card designer and print preview; referral activity; reward catalogue; ledger; fraud and exception review.
- **Business objective**: Referral agents exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, AGT
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/growth/agents` | breadcrumb `Home / Home / Growth / Agents` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width
- **Modals**: Agent approval (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `agents`, `referral-agents`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `AI` - 1 screen(s) - module: AI

### SCR-AI - AI assistant panel  `P2`

- **Identity**: screen `SCR-AI` | family `AI` | module AI | submodule ai | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Context chip showing the current screen/record; conversation; suggested prompts; answer with cited records; read/draft/high-risk labelling; confirm or reject for actions; history; "what the AI can see" disclosure.
- **Business objective**: AI assistant panel exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `overlay` | breadcrumb `Home / Overlay` | reachable via shell nav, command palette and global search
- **Layout**: Overlay surface rendered above the shell in the LIFO dismissal stack; edge-resizable panel with Escape/X/topmost outside-click close semantics.
- **Responsive**: Desktop/Tablet: centered panel 480-960px resizable; Mobile: full-height sheet; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Timeline / history list; Status badges / chips; Conversation thread; Approval queue with bulk actions
- **Modals**: ContextualAiModal (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `ai`, `campaigns`, `domains`, `vendor-ai`, `assistant`, `agents`, `referral-agents`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `AI-GOV` - 2 screen(s) - module: AI

### SCR-AI-GOVERNANCE - AI governance  `P1`

- **Identity**: screen `SCR-AI-GOVERNANCE` | family `AI-GOV` | module AI | submodule ai-gov | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: AI autonomy level per role and per task class (View Only / Suggest / Suggest + Draft / Execute With Approval / Autonomous). Visual matrix with roles on one axis and task classes on the other, cell shows current level, click to change. Help text explaining each level. Save, reset to defaults.
- **Business objective**: AI governance exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/ai/governance` | breadcrumb `Home / Home / Settings / Ai / Governance` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Provider test; Approval review (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `ai`, `campaigns`, `domains`, `vendor-ai`, `agents`, `referral-agents`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-AI-AUTONOMY-MATRIX - AI autonomy matrix  `P1`

- **Identity**: screen `SCR-AI-AUTONOMY-MATRIX` | family `AI-GOV` | module AI | submodule ai-gov | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Detailed view of AI permissions per role: read, suggest, draft, execute, autonomous. Per-module breakdown. Audit trail of changes.
- **Business objective**: AI autonomy matrix exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/ai/autonomy` | breadcrumb `Home / Home / Settings / Ai / Autonomy` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Provider test; Approval review (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `ai`, `campaigns`, `domains`, `vendor-ai`, `agents`, `referral-agents`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `ANALYTICS` - 1 screen(s) - module: Reporting

### SCR-ANALYTICS - Analytics directory and drill-down  `P2`

- **Identity**: screen `SCR-ANALYTICS` | family `ANALYTICS` | module Reporting | submodule analytics | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Category tiles (sales, purchasing, inventory, customers, growth, staff); every chart clickable to the record list and then to transactions; comparison periods; export; saved view.
- **Business objective**: Analytics directory and drill-down exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/analytics` | breadcrumb `Home / Home / Analytics` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: EnterpriseAnalyticsChart (stacked, abs/percent toggle, table fallback D-83); Export action (CSV/XLSX/PDF)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`, `dashboards`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `API` - 1 screen(s) - module: Platform

### SCR-API - API control centre  `P2`

- **Identity**: screen `SCR-API` | family `API` | module Platform | submodule api | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: API clients with scopes, usage, rate limits; create, rotate secret (shown once), revoke; documentation; test console; version history.
- **Business objective**: API control centre exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/api` | breadcrumb `Home / Home / Settings / Api` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware); Timeline / history list
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `api-clients`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `APPROVALS` - 1 screen(s) - module: Platform

### SCR-APPROVALS - Approval queue  `P1`

- **Identity**: screen `SCR-APPROVALS` | family `APPROVALS` | module Platform | submodule approvals | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Items awaiting the current user with type, requester, amount, reason and age; approve or reject with mandatory comment; threshold explanation; full history.
- **Business objective**: Approval queue exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/approvals` | breadcrumb `Home / Home / Approvals` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Approval queue with bulk actions
- **Modals**: Approval confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Approve | Primary action | `approve` | confirmation dialog with reason | append-only audit row |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `agent-approvals`
- **Database mapping**: domains - Workflow engine (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-GRN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-GRN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `BACKUP` - 1 screen(s) - module: Platform

### SCR-BACKUP - Backup and restore  `P1`

- **Identity**: screen `SCR-BACKUP` | family `BACKUP` | module Platform | submodule backup | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Backup status, last success and size; manual backup trigger; restore with preview of what changes and explicit warnings; recovery-mode state. Restore scope law (AM-43): full-dump/PITR restore is Platform-Operator disaster recovery only; the tenant-visible path is logical export + previewed re-import/rollback keyed by `business_id` + `ulid`, so one tenant can never overwrite another on the shared schema.
- **Business objective**: Backup and restore exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/backup` | breadcrumb `Home / Home / Settings / Backup` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Restore preview (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `backups`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `BANKREC` - 1 screen(s) - module: Finance

### SCR-BANKREC - Bank reconciliation  `P2`

- **Identity**: screen `SCR-BANKREC` | family `BANKREC` | module Finance | submodule bankrec | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Statement entry or import; matching to payments and receipts; differences; unmatched carry-forward; finalise with variance report.
- **Business objective**: Bank reconciliation exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Accountant
- **Permissions**: finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/finance/reconciliation` | breadcrumb `Home / Home / Finance / Reconciliation` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Match confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `journals`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `BARCODE` - 1 screen(s) - module: Catalogue

### SCR-BARCODE - Barcode and label workspace  `P1`

- **Identity**: screen `SCR-BARCODE` | family `BARCODE` | module Catalogue | submodule barcode | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Barcode list per product with duplicate and conflict detection; generate internal codes; label designer entry; print sheet preview; scan test.
- **Business objective**: Barcode and label workspace exists to make catalogue operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/products/barcodes` | breadcrumb `Home / Home / Products / Barcodes` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Scan capture (camera or scanner input); Print preview at true width
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Label print dialog (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `barcodes`, `products`, `vendor-products`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `CAMPAIGN` - 1 screen(s) - module: Growth

### SCR-CAMPAIGN - Campaigns  `P2`

- **Identity**: screen `SCR-CAMPAIGN` | family `CAMPAIGN` | module Growth | submodule campaign | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List with state and performance; builder (audience, offer, window, channels, budget, eligibility); preview of affected customers; publish, schedule, pause, end; conversion report.
- **Business objective**: Campaigns exists to make growth operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/growth/campaigns` | breadcrumb `Home / Home / Growth / Campaigns` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Audience preview (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Publish | Primary action | `publish` | diff preview + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `campaigns`, `broadcasts`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `CASH` - 1 screen(s) - module: Finance

### SCR-CASH - Cash session  `P0`

- **Identity**: screen `SCR-CASH` | family `CASH` | module Finance | submodule cash | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Open session with float; live summary of cash in/out by source; expense and payout entry; expected versus counted at close; variance reason and approval; day report and print.
- **Business objective**: Cash session exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager, Owner
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/session` | breadcrumb `Home / POS / Session` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: Print preview at true width
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Shift close confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `CMD` - 1 screen(s) - module: Platform

### SCR-CMD - Command palette  `P1`

- **Identity**: screen `SCR-CMD` | family `CMD` | module Platform | submodule cmd | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Fuzzy action search across create, navigate and recent records; shortcut hints; recent commands; disabled entries explain the missing permission.
- **Business objective**: Command palette exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `overlay` | breadcrumb `Home / Overlay` | reachable via shell nav, command palette and global search
- **Layout**: Overlay surface rendered above the shell in the LIFO dismissal stack; edge-resizable panel with Escape/X/topmost outside-click close semantics.
- **Responsive**: Desktop/Tablet: centered panel 480-960px resizable; Mobile: full-height sheet; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Search entry with grouped results; Form panel (validated, permission-aware)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `capabilities`
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-SHELL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-SHELL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `COA` - 1 screen(s) - module: Finance

### SCR-COA - Chart of accounts  `P1`

- **Identity**: screen `SCR-COA` | family `COA` | module Finance | submodule coa | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Tree of accounts with type, code, currency, opening balance, active state; add, edit, deactivate with in-use protection.
- **Business objective**: Chart of accounts exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/finance/accounts` | breadcrumb `Home / Home / Finance / Accounts` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `accounts`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `COLLECT` - 1 screen(s) - module: Field

### SCR-COLLECT - Collection recording  `P1`

- **Identity**: screen `SCR-COLLECT` | family `COLLECT` | module Field | submodule collect | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Customer and outstanding invoices; amount; method; reference; photo of receipt or cheque; allocation preview; queue when offline.
- **Business objective**: Collection recording exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Salesperson, Cashier, Accountant
- **Permissions**: own route/order data only; counter operations; cost/margin masked by policy; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/collections` | breadcrumb `Home / Field / Collections` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Approval queue with bulk actions; Online/offline/sync status badge
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `payments`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-VAN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-VAN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `COMMISSION` - 1 screen(s) - module: Growth

### SCR-COMMISSION - Commissions  `P2`

- **Identity**: screen `SCR-COMMISSION` | family `COMMISSION` | module Growth | submodule commission | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Commission rules; eligible ledger; approval; settlement batches; payout records; reversals linked to the original entry.
- **Business objective**: Commissions exists to make growth operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant, AGT
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/growth/commissions` | breadcrumb `Home / Home / Growth / Commissions` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `commissions`, `vendor-commissions`, `commission-settlements`
- **Database mapping**: domains - Vendor Commerce Ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `CONFLICT` - 1 screen(s) - module: Platform

### SCR-CONFLICT - Conflict resolution  `P0`

- **Identity**: screen `SCR-CONFLICT` | family `CONFLICT` | module Platform | submodule conflict | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Side-by-side server versus device values by field; which document is affected; legal resolutions (keep mine, keep theirs, merge, discard, escalate); consequence text; resolution audit.
- **Business objective**: Conflict resolution exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Manager, Owner
- **Permissions**: operational approvals, overrides per policy; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sync/conflicts` | breadcrumb `Home / Home / Sync / Conflicts` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Online-first; shows queue state and change-feed health
- **Components**: Timeline / history list
- **Modals**: Dispute resolution (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Merge | Primary action | `write` | confirm + preview | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `sync`, `audit-events`
- **Database mapping**: domains - Sync and continuity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-SYNC, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-SYNC`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `CONSIGN` - 2 screen(s) - module: Field

### SCR-CONSIGN - Consignment stock  `P2`

- **Identity**: screen `SCR-CONSIGN` | family `CONSIGN` | module Field | submodule consign | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Stock issued, sold, returned and on hand per salesperson; issue and return actions; document references.
- **Business objective**: Consignment stock exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/consignment` | breadcrumb `Home / Field / Consignment` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `consignment`
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-CONSIGN-SETTLE - Salesperson settlement  `P2`

- **Identity**: screen `SCR-CONSIGN-SETTLE` | family `CONSIGN` | module Field | submodule consign | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Expected cash and stock versus returned; variance entry with reason; approval; ledger effect; print settlement.
- **Business objective**: Salesperson settlement exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Accountant, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; finance read + posting; no master-data edits; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/consignment/{id}/settle` | breadcrumb `Home / Field / Consignment / Settle` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Print preview at true width
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `consignment`
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `CONV` - 1 screen(s) - module: Sales

### SCR-CONV - Conversation  `P1`

- **Identity**: screen `SCR-CONV` | family `CONV` | module Sales | submodule conv | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Thread with attachments and language switch; customer and order context panel; templates; internal notes; assignment and priority; AI draft reply; delivery status per message.
- **Business objective**: Conversation exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Support, Owner, Manager
- **Permissions**: support conversations; masked financials; tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inbox/{conversationId}` | breadcrumb `Home / Home / Inbox` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Side drawer / detail panel (edge-resizable); Upload / attachment area; Conversation thread
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `quotations`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `COUNT` - 1 screen(s) - module: Inventory

### SCR-COUNT - Stock counts and audits  `P1`

- **Identity**: screen `SCR-COUNT` | family `COUNT` | module Inventory | submodule count | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Task list; count sheet; scan-to-count; blind or open mode; variance review with value impact; supervisor approval; posted adjustment; printable variance report.
- **Business objective**: Stock counts and audits exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/counts` | breadcrumb `Home / Home / Inventory / Counts` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Scan capture (camera or scanner input); Print preview at true width
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Count variance confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Adjust | Primary action | `write` | reason + approval | append-only audit row |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `accounts`
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `CURRENCY` - 1 screen(s) - module: Finance

### SCR-CURRENCY-WIDGET-SETTINGS - Currency widget settings  `P1`

- **Identity**: screen `SCR-CURRENCY-WIDGET-SETTINGS` | family `CURRENCY` | module Finance | submodule currency | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List of currencies with enable/disable toggle, display order (drag to reorder), favourites (pin to start), base currency selector, FX source selector (free API / paid API / manual rate), FX provider configuration, test connection button, save.
- **Business objective**: Currency widget settings exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/currency` | breadcrumb `Home / Home / Settings / Currency` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `fx`
- **Database mapping**: domains - FX (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `CUS` - 5 screen(s) - module: Customers

### SCR-CUS-LIST - Customer list  `P0`

- **Identity**: screen `SCR-CUS-LIST` | family `CUS` | module Customers | submodule cus | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Search by name, phone, code, vehicle; filters type, price level, credit state, overdue, branch, salesperson; columns balance, limit, available, last purchase; bulk message, assign, statement.
- **Business objective**: Customer list exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/customers` | breadcrumb `Home / Home / Customers` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Search entry with grouped results; Filter bar + saved views; Conversation thread
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Quick create customer; Merge duplicates (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customers`, `customer-demands`
- **Database mapping**: domains - Customers and suppliers; CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-CUS-DETAIL - Customer profile  `P0`

- **Identity**: screen `SCR-CUS-DETAIL` | family `CUS` | module Customers | submodule cus | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Tabs: overview, ledger, invoices, orders, payments, demands, quotations, visits, messages, documents, tasks, notes, activity timeline; header with balance, limit, credit state and price level.
- **Business objective**: Customer profile exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Salesperson, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; own route/order data only; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/customers/{id}` | breadcrumb `Home / Home / Customers` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Conversation thread
- **Modals**: Quick create customer; Merge duplicates (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customers`, `customer-demands`
- **Database mapping**: domains - Customers and suppliers; CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-CUS-CREDIT - Credit and exposure  `P0`

- **Identity**: screen `SCR-CUS-CREDIT` | family `CUS` | module Customers | submodule cus | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Limit, days, exposure breakdown (open invoices, open orders, credit balance), available credit, warn/block thresholds, override with approval and reason, credit-hold state explanation.
- **Business objective**: Credit and exposure exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/customers/{id}/credit` | breadcrumb `Home / Home / Customers / Credit` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Quick create customer; Merge duplicates (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customers`, `customer-demands`
- **Database mapping**: domains - Customers and suppliers; CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-CUS-STATEMENT - Statement of account  `P1`

- **Identity**: screen `SCR-CUS-STATEMENT` | family `CUS` | module Customers | submodule cus | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Period selector; opening balance, transactions, closing balance; print, download, share; reminder send with template and delivery status.
- **Business objective**: Statement of account exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Accountant, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; finance read + posting; no master-data edits; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/customers/{id}/statement` | breadcrumb `Home / Home / Customers / Statement` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width; Export action (CSV/XLSX/PDF)
- **Modals**: Quick create customer; Merge duplicates (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Share | Primary action | `share` | channel picker | action log |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
  | Download | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customers`, `customer-demands`
- **Database mapping**: domains - Customers and suppliers; CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-CUS-REORDER - Reorder suggestions  `P2`

- **Identity**: screen `SCR-CUS-REORDER` | family `CUS` | module Customers | submodule cus | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Suggested items from rhythm and history with rationale; editable draft quantities; create order draft; owner control over whether suggestions show to the customer.
- **Business objective**: Reorder suggestions exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: CUS, Salesperson, Owner
- **Permissions**: own route/order data only; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/customers/{id}/reorder` | breadcrumb `Home / Home / Customers / Reorder` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware); Timeline / history list
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Quick create customer; Merge duplicates (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customers`, `customer-demands`
- **Database mapping**: domains - Customers and suppliers; CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DASH` - 2 screen(s) - module: Reporting

### SCR-DASH - Owner dashboard  `P0`

- **Identity**: screen `SCR-DASH` | family `DASH` | module Reporting | submodule dash | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Date range and compare control; KPI card grid (sales, gross profit, discounts, returns, tax, cash, receivables, payables); charts (revenue trend, sales vs purchases, category mix, payment mix); action queues (approvals, demands, low stock, overdue); top products and customers tables; alerts; every card drill-through.
- **Business objective**: Owner dashboard exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app` | breadcrumb `Home / Home` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); EnterpriseAnalyticsChart (stacked, abs/percent toggle, table fallback D-83); KPI card grid with drill-through; Notification surface with unread count; Approval queue with bulk actions
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `dashboards`, `reports`, `audit-events`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-UJ-OWNER; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-UJ-OWNER` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DASH-ROLE - Role dashboards  `P1`

- **Identity**: screen `SCR-DASH-ROLE` | family `DASH` | module Reporting | submodule dash | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Cashier (session state, takings, held bills), salesperson (route, collections, target), warehouse (receiving, counts), accountant (cash/bank, due dates), support (open cases, SLA age). Same widget grammar, role-scoped data.
- **Business objective**: Role dashboards exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/home/{role}` | breadcrumb `Home / Home / Home` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Map view; Held-bill access
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `dashboards`, `reports`, `audit-events`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-UJ-OWNER; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-UJ-OWNER` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `DATA` - 1 screen(s) - module: Platform

### SCR-DATA - Data tools and duplicates  `P1`

- **Identity**: screen `SCR-DATA` | family `DATA` | module Platform | submodule data | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Duplicate candidates for products and customers with side-by-side fields and merge choices; data-quality dashboard with counts and one-click fix-up lists.
- **Business objective**: Data tools and duplicates exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/data/quality` | breadcrumb `Home / Home / Settings / Data / Quality` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Import preview (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Merge | Primary action | `write` | confirm + preview | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `imports`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DEALS` - 1 screen(s) - module: Customers

### SCR-DEALS - Deals  `P2`

- **Identity**: screen `SCR-DEALS` | family `DEALS` | module Customers | submodule deals | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Pipeline and list views; value, probability, expected close, products of interest, owner, next step; won/lost with reason.
- **Business objective**: Deals exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/crm/deals` | breadcrumb `Home / Home / Crm / Deals` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `crm`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DEM` - 7 screen(s) - module: Sales

### SCR-DEM-DASH - Demand dashboard  `P1`

- **Identity**: screen `SCR-DEM-DASH` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Tiles: open demands, value, ageing, arrived awaiting customer, cannot-arrange, converted this period; "what to do today" action list; top requested parts; customers waiting longest.
- **Business objective**: Demand dashboard exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands` | breadcrumb `Home / Home / Demands` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Convert | Primary action | `write` | confirm target document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEM-LIST - Demand list  `P1`

- **Identity**: screen `SCR-DEM-LIST` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Filters (state, customer, product, category, supplier, age, urgency, source); bulk actions assign supplier, draft PO, message, close; columns state, age, customer, request, ETA.
- **Business objective**: Demand list exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands/list` | breadcrumb `Home / Home / Demands / List` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Conversation thread
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEM-NEW - Demand capture  `P1`

- **Identity**: screen `SCR-DEM-NEW` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Free-text request plus photo; vehicle details; quantity; customer; urgency; price expectation; link to product when known; duplicate warning against open demands; batch multi-row entry mode.
- **Business objective**: Demand capture exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands/new` | breadcrumb `Home / Home / Demands / New` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEM-DETAIL - Demand detail  `P1`

- **Identity**: screen `SCR-DEM-DETAIL` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: The customer's own words and photo; requester and time; state with allowed transitions and per-transition required fields; state history with actor, time, reason; sourcing attempts with supplier answers and prices; linked POs and GRNs; ETA; customer communications; fulfilment link.
- **Business objective**: Demand detail exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands/{id}` | breadcrumb `Home / Home / Demands` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEM-FIND - Find It workflow  `P1`

- **Identity**: screen `SCR-DEM-FIND` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Catalogue search, cross-reference and substitute match, other-branch stock, supplier query recording; each attempt logged with outcome; one-action conversion to order, transfer or PO.
- **Business objective**: Find It workflow exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands/{id}/find` | breadcrumb `Home / Home / Demands / Find` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Search entry with grouped results
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEM-SOURCE - Order It workflow  `P1`

- **Identity**: screen `SCR-DEM-SOURCE` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Supplier selection per demand (or split across suppliers), quantity and target price, delivery expectation, create PO draft with the demand linked; shows the resulting PO before creation.
- **Business objective**: Order It workflow exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands/{id}/source` | breadcrumb `Home / Home / Demands / Source` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEM-ARRIVE - Arrival workflow  `P1`

- **Identity**: screen `SCR-DEM-ARRIVE` | family `DEM` | module Sales | submodule dem | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Record full or partial arrival against the linked PO/GRN; reserve or hold for the customer; prepare the arrival notification with template and language; state updates.
- **Business objective**: Arrival workflow exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/demands/{id}/arrival` | breadcrumb `Home / Home / Demands / Arrival` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Notification surface with unread count
- **Modals**: Demand resolve (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `customer-demands`, `purchase-orders`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `DEVICES` - 1 screen(s) - module: Platform

### SCR-DEVICES - Device management  `P1`

- **Identity**: screen `SCR-DEVICES` | family `DEVICES` | module Platform | submodule devices | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Device list with name, branch, assigned user, role, last seen, app version, offline state; enroll; suspend; revoke with pending-work handling explained; local-data clearing disclosure.
- **Business objective**: Device management exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/devices` | breadcrumb `Home / Home / Settings / Devices` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Online/offline/sync status badge
- **Modals**: Device pairing (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DIAG` - 1 screen(s) - module: Platform

### SCR-DIAG - Diagnostics and health  `P1`

- **Identity**: screen `SCR-DIAG` | family `DIAG` | module Platform | submodule diag | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: App version and build; service health; integration health; sync health; queue backlog; failed jobs; storage; backup state; support bundle export excluding secrets.
- **Business objective**: Diagnostics and health exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/diagnostics` | breadcrumb `Home / Home / Diagnostics` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Export action (CSV/XLSX/PDF); Approval queue with bulk actions
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `health`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DOC` - 1 screen(s) - module: Platform

### SCR-DOC-AI - Document intake with AI extraction  `P2`

- **Identity**: screen `SCR-DOC-AI` | family `DOC` | module Platform | submodule doc | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Upload or camera capture; extraction with per-field confidence; correction UI; create draft purchase, GRN or expense from the result; never posts without review.
- **Business objective**: Document intake with AI extraction exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/documents/intake` | breadcrumb `Home / Home / Documents / Intake` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware); Upload / attachment area
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `documents`, `vendor-documents`, `files`, `print-profiles`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DOCS` - 1 screen(s) - module: Platform

### SCR-DOCS - Document hub  `P1`

- **Identity**: screen `SCR-DOCS` | family `DOCS` | module Platform | submodule docs | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Registry with type, linked record, uploader, date, size, scan status; filters; preview; download via signed URL; retention notice.
- **Business objective**: Document hub exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/documents` | breadcrumb `Home / Home / Documents` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Scan capture (camera or scanner input); Filter bar + saved views; Export action (CSV/XLSX/PDF); Upload / attachment area
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Download | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `documents`, `vendor-documents`, `files`, `print-profiles`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `DOMAIN` - 5 screen(s) - module: Platform

### SCR-DOMAIN-LIST - Domain list  `P0`

- **Identity**: screen `SCR-DOMAIN-LIST` | family `DOMAIN` | module Platform | submodule domain | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List of all custom domains with status (pending/verifying/active/ssl-expiring/dns-broken/expired), primary domain marker, SSL expiry date, DNS health indicator, add domain button, per-domain actions (view DNS, manage SSL, remove).
- **Business objective**: Domain list exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/domains` | breadcrumb `Home / Home / Settings / Domains` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `domains`
- **Database mapping**: domains - Domain & tenant routing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DOMAIN-ADD - Add domain  `P0`

- **Identity**: screen `SCR-DOMAIN-ADD` | family `DOMAIN` | module Platform | submodule domain | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Domain name input with validation, DNS record generation (A, CNAME, TXT), verification status, copy-to-clipboard for DNS records, help text explaining how to point DNS, cancel and verify buttons.
- **Business objective**: Add domain exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/domains/new` | breadcrumb `Home / Home / Settings / Domains / New` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `domains`
- **Database mapping**: domains - Domain & tenant routing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DOMAIN-DNS - DNS configuration  `P0`

- **Identity**: screen `SCR-DOMAIN-DNS` | family `DOMAIN` | module Platform | submodule domain | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List of DNS records (type, name, value, TTL), add/edit/delete record actions, propagation checker, last-checked timestamp, help text.
- **Business objective**: DNS configuration exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/domains/{domainId}/dns` | breadcrumb `Home / Home / Settings / Domains / Dns` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Delete | Primary action | `delete` | reason + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `domains`
- **Database mapping**: domains - Domain & tenant routing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DOMAIN-SSL - SSL management  `P0`

- **Identity**: screen `SCR-DOMAIN-SSL` | family `DOMAIN` | module Platform | submodule domain | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: SSL certificate status (pending/issued/expiring/expired), issue date, expiry date, auto-renew toggle, manual renew button, certificate details, download certificate button.
- **Business objective**: SSL management exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/domains/{domainId}/ssl` | breadcrumb `Home / Home / Settings / Domains / Ssl` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Export action (CSV/XLSX/PDF)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Download | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `domains`
- **Database mapping**: domains - Domain & tenant routing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DOMAIN-HEALTH - Domain health  `P1`

- **Identity**: screen `SCR-DOMAIN-HEALTH` | family `DOMAIN` | module Platform | submodule domain | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Health timeline (last 30 days), DNS resolution status, SSL status, routing status, last-check timestamp, alert configuration.
- **Business objective**: Domain health exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/domains/{domainId}/health` | breadcrumb `Home / Home / Settings / Domains / Health` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Notification surface with unread count
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `domains`
- **Database mapping**: domains - Domain & tenant routing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `DRIVER` - 1 screen(s) - module: Field

### SCR-DRIVER - Driver app  `P2`

- **Identity**: screen `SCR-DRIVER` | family `DRIVER` | module Field | submodule driver | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Assignment list; route with navigation; order and customer detail with contact; proof of delivery (signature, photo, OTP); partial and failed delivery with reason; status sync and offline queue.
- **Business objective**: Driver app exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: DRV
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/driver` | breadcrumb `Home / Driver` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Map view; Approval queue with bulk actions; Online/offline/sync status badge
- **Modals**: POD capture (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `deliveries`, `webhook-deliveries`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-VAN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-VAN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `EXPENSE` - 1 screen(s) - module: Finance

### SCR-EXPENSE - Expenses  `P1`

- **Identity**: screen `SCR-EXPENSE` | family `EXPENSE` | module Finance | submodule expense | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Category, amount, tax, method, attachment, approval state; recurring templates; effect on cash/bank and profit; list with filters and export.
- **Business objective**: Expenses exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant, Manager
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/expenses` | breadcrumb `Home / Home / Expenses` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Export action (CSV/XLSX/PDF); Upload / attachment area
- **Modals**: Expense approval (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `expenses`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `EXT` - 4 screen(s) - module: Integrations

### SCR-EXT-CAPTURE - Extension product capture  `P1`

- **Identity**: screen `SCR-EXT-CAPTURE` | family `EXT` | module Integrations | submodule ext | priority P1
- **Platform**: Extension (desktop browser)
- **Purpose**: Capture product from any web page: title, description, images, price, URL. Send to ERP as draft product.
- **Business objective**: Extension product capture exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `extension://capture` | breadcrumb `Home / Extension: / Capture` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Modals**: Capture draft queue (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Browser extension (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-EXT-MONITOR - Extension price monitoring  `P1`

- **Identity**: screen `SCR-EXT-MONITOR` | family `EXT` | module Integrations | submodule ext | priority P1
- **Platform**: Extension (desktop browser)
- **Purpose**: Monitor prices of selected products across marketplaces. Alerts on price changes.
- **Business objective**: Extension price monitoring exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `extension://monitor` | breadcrumb `Home / Extension: / Monitor` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Notification surface with unread count
- **Modals**: Capture draft queue (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Browser extension (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-EXT-ACTIONS - Extension quick actions  `P1`

- **Identity**: screen `SCR-EXT-ACTIONS` | family `EXT` | module Integrations | submodule ext | priority P1
- **Platform**: Extension (desktop browser)
- **Purpose**: Quick ERP actions: create customer, create order, create demand, search product, search customer.
- **Business objective**: Extension quick actions exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `extension://actions` | breadcrumb `Home / Extension: / Actions` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Search entry with grouped results; Form panel (validated, permission-aware)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Capture draft queue (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Browser extension (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-EXT-AI - Extension AI assistant  `P2`

- **Identity**: screen `SCR-EXT-AI` | family `EXT` | module Integrations | submodule ext | priority P2
- **Platform**: Extension (desktop browser)
- **Purpose**: AI assistant in extension: ask questions, get suggestions, draft content.
- **Business objective**: Extension AI assistant exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `extension://ai` | breadcrumb `Home / Extension: / Ai` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Modals**: Capture draft queue (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Browser extension (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `FBR` - 1 screen(s) - module: Finance

### SCR-FBR - FBR fiscal console  `P1`

- **Identity**: screen `SCR-FBR` | family `FBR` | module Finance | submodule fbr | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Credentials and connection test; per-invoice submission state with UIN and QR; rejection reasons in plain language; retry and amend; daily submission summary; outage state with policy explanation.
- **Business objective**: FBR fiscal console exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/fbr` | breadcrumb `Home / Home / Settings / Fbr` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Approval queue with bulk actions
- **Modals**: Fiscal retry (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `fiscal`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `FIELD` - 3 screen(s) - module: Field

### SCR-FIELD-HOME - Salesperson home  `P1`

- **Identity**: screen `SCR-FIELD-HOME` | family `FIELD` | module Field | submodule field | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Today's route and customers; orders to collect; outstanding collections; assigned stock; targets versus achievement; follow-ups due; offline badge and queue count; bottom navigation (route, customers, orders, collections, more).
- **Business objective**: Salesperson home exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Salesperson
- **Permissions**: own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field` | breadcrumb `Home / Field` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Map view; Status badges / chips; Approval queue with bulk actions; Online/offline/sync status badge
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `routes`, `sales-visits`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-VAN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-VAN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-FIELD-ORDER - Field order capture  `P1`

- **Identity**: screen `SCR-FIELD-ORDER` | family `FIELD` | module Field | submodule field | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Customer; items via search, scan or suggestion; honest availability per line; promised date; notes; submit or save; works offline and queues.
- **Business objective**: Field order capture exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Salesperson
- **Permissions**: own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/orders/new` | breadcrumb `Home / Field / Orders / New` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Search entry with grouped results; Scan capture (camera or scanner input); Approval queue with bulk actions; Online/offline/sync status badge
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `routes`, `sales-visits`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-VAN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-VAN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-FIELD-CAMPAIGN - Visit campaigns  `P2`

- **Identity**: screen `SCR-FIELD-CAMPAIGN` | family `FIELD` | module Field | submodule field | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Campaign list for the salesperson; eligible customers with collection status; share order link or QR; record per-customer result.
- **Business objective**: Visit campaigns exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Salesperson
- **Permissions**: own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/campaigns` | breadcrumb `Home / Field / Campaigns` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Share | Primary action | `share` | channel picker | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `routes`, `sales-visits`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-VAN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-VAN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `FITMENT` - 1 screen(s) - module: Catalogue

### SCR-FITMENT - Vehicle and part finder  `P1`

- **Identity**: screen `SCR-FITMENT` | family `FITMENT` | module Catalogue | submodule fitment | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vehicle selector (make, model, year, variant, engine) or free code entry; results with fitment, cross-references, substitutes, availability; usable standalone and embedded in POS, demand and purchasing.
- **Business objective**: Vehicle and part finder exists to make catalogue operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager, Salesperson
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/fitment` | breadcrumb `Home / Home / Fitment` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `products`, `vendor-products`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `GRN` - 1 screen(s) - module: Purchasing

### SCR-GRN - Goods receipt (GRN)  `P0`

- **Identity**: screen `SCR-GRN` | family `GRN` | module Purchasing | submodule grn | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Load from PO; per-line ordered, received, accepted, short, damaged, rejected, remaining with reason codes; freight and charges; bin assignment; label print; partial receipt with correct remainder; complete posts stock and updates PO.
- **Business objective**: Goods receipt (GRN) exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/purchasing/receipts` | breadcrumb `Home / Home / Purchasing / Receipts` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width; Approval queue with bulk actions
- **Modals**: Discrepancy record; Quick receive confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
  | Print | Primary action | `print` | none | action log |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `goods-receipts`, `purchase-orders`
- **Database mapping**: domains - Purchasing; Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-GRN, D-SF-GRN, D-SEQ-GRN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-GRN`, `D-SF-GRN`, `D-SEQ-GRN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `IMPORT` - 1 screen(s) - module: Platform

### SCR-IMPORT - Guided import  `P1`

- **Identity**: screen `SCR-IMPORT` | family `IMPORT` | module Platform | submodule import | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Type selection; template download; column mapping; validation with row-level errors; preview; import with rollback window.
- **Business objective**: Guided import exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/import` | breadcrumb `Home / Home / Settings / Import` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Export action (CSV/XLSX/PDF)
- **Modals**: Import preview (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Rollback | Primary action | `publish` | confirm + version list | append-only audit row |
  | Download | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `imports`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `INBOX` - 1 screen(s) - module: Messaging

### SCR-INBOX - Messaging inbox  `P1`

- **Identity**: screen `SCR-INBOX` | family `INBOX` | module Messaging | submodule inbox | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Channel tabs (WhatsApp, SMS, email, portal, internal); filters unread, assigned, customer, age; list with preview and status; bulk assign.
- **Business objective**: Messaging inbox exists to make messaging operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Support, Owner, Manager
- **Permissions**: support conversations; masked financials; tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inbox` | breadcrumb `Home / Home / Inbox` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `conversations`, `notifications`, `vendor-notifications`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `INTEGRATIONS` - 1 screen(s) - module: Integrations

### SCR-INTEGRATIONS - Integration centre  `P1`

- **Identity**: screen `SCR-INTEGRATIONS` | family `INTEGRATIONS` | module Integrations | submodule integrations | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Provider directory by category; connect with scopes; health; mapping; test; reconnect; disconnect; failure history; primary and fallback selection per capability.
- **Business objective**: Integration centre exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/integrations` | breadcrumb `Home / Home / Settings / Integrations` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Channel test (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `integrations`, `channels`, `message-channels`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `INV` - 2 screen(s) - module: Sales

### SCR-INV-LIST - Invoice list  `P0`

- **Identity**: screen `SCR-INV-LIST` | family `INV` | module Sales | submodule inv | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Filters (date, branch, customer, salesperson, status, payment, fiscal, amount, channel); configurable columns; totals footer; bulk actions; saved views; export; row drill to detail; fiscal badge per row.
- **Business objective**: Invoice list exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/invoices` | breadcrumb `Home / Home / Sales / Invoices` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Status badges / chips; Export action (CSV/XLSX/PDF)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Void reason; Print share (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `payments`, `fiscal`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-INV-DETAIL - Invoice detail  `P0`

- **Identity**: screen `SCR-INV-DETAIL` | family `INV` | module Sales | submodule inv | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Header with number, date, branch, cashier, customer, channel; lines with price provenance and discount reason; totals and tax breakdown by code; payments applied; credit effect; fiscal status, UIN and QR; attachments; notes; timeline; actions (print, share, reprint, return, void, duplicate, amend) shown only when legal with consequence text.
- **Business objective**: Invoice detail exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/invoices/{id}` | breadcrumb `Home / Home / Sales / Invoices` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Print preview at true width; Upload / attachment area
- **Modals**: Void reason; Print share (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Share | Primary action | `share` | channel picker | action log |
  | Void | Primary action | `post` | reason + confirm | append-only audit row |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
  | Reprint | Primary action | `print` | marked as reprint | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `payments`, `fiscal`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `JOURNAL` - 1 screen(s) - module: Finance

### SCR-JOURNAL - Journal entries  `P1`

- **Identity**: screen `SCR-JOURNAL` | family `JOURNAL` | module Finance | submodule journal | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Debit/credit lines with balance enforcement, reference, attachment, approval and posting; reversal instead of edit; audit trail.
- **Business objective**: Journal entries exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Accountant, Owner
- **Permissions**: finance read + posting; no master-data edits; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/finance/journals` | breadcrumb `Home / Home / Finance / Journals` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Upload / attachment area
- **Modals**: Balanced-post guard (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `journals`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `LEAD` - 1 screen(s) - module: Customers

### SCR-LEAD-DETAIL - Lead and deal detail  `P2`

- **Identity**: screen `SCR-LEAD-DETAIL` | family `LEAD` | module Customers | submodule lead | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Contact, vehicle and interest, activity timeline, notes, tasks, documents; stage rules with exit criteria; loss reason; convert to customer; create quotation or order.
- **Business objective**: Lead and deal detail exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/crm/leads/{id}` | breadcrumb `Home / Home / Crm / Leads` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware); Timeline / history list
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Lead convert (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
  | Convert | Primary action | `write` | confirm target document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `crm`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `LEADS` - 1 screen(s) - module: Customers

### SCR-LEADS - Leads  `P2`

- **Identity**: screen `SCR-LEADS` | family `LEADS` | module Customers | submodule leads | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List with source, owner, stage, value, last contact, next action, age; bulk assign and convert; filters and saved views.
- **Business objective**: Leads exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/crm/leads` | breadcrumb `Home / Home / Crm / Leads` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Convert | Primary action | `write` | confirm target document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `crm`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `LEDGER` - 1 screen(s) - module: Finance

### SCR-LEDGER - Ledgers and books  `P1`

- **Identity**: screen `SCR-LEDGER` | family `LEDGER` | module Finance | submodule ledger | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Account ledger, customer and supplier ledgers, cash book, bank book; every balance drills to entries and documents.
- **Business objective**: Ledgers and books exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Accountant, Owner
- **Permissions**: finance read + posting; no master-data edits; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/finance/ledgers` | breadcrumb `Home / Home / Finance / Ledgers` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `loyalty-ledger`, `journals`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `LOG` - 1 screen(s) - module: Platform

### SCR-LOG-DETAIL - Log detail  `P1`

- **Identity**: screen `SCR-LOG-DETAIL` | family `LOG` | module Platform | submodule log | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: What changed with before and after; actor, device, IP, reason; links to affected records; immutable; exportable.
- **Business objective**: Log detail exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/logs/{id}` | breadcrumb `Home / Home / Logs` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Export action (CSV/XLSX/PDF)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `audit-events`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-ULID; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-ULID` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `LOGIN` - 1 screen(s) - module: Identity

### SCR-LOGIN - Sign in  `P0`

- **Identity**: screen `SCR-LOGIN` | family `LOGIN` | module Identity | submodule login | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Identifier and password; OTP or passkey option; remember device; error copy that never reveals account existence; lockout guidance; account help and reset entry; language switch; business branding.
- **Business objective**: Sign in exists to make identity operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/login` | breadcrumb `Home / Login` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: OTP verify; Passkey challenge; Password reset (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `auth`, `price-authority`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `LOGS` - 1 screen(s) - module: Platform

### SCR-LOGS - Logs and activity  `P0`

- **Identity**: screen `SCR-LOGS` | family `LOGS` | module Platform | submodule logs | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Category tabs (business audit, security, API, webhook, sync, AI, integration, error); filters by user, record, date, severity; retention notice; export for auditors.
- **Business objective**: Logs and activity exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/logs` | breadcrumb `Home / Home / Logs` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Timeline / history list; Export action (CSV/XLSX/PDF)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `audit-events`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-ULID; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-ULID` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `LOYALTY` - 1 screen(s) - module: Growth

### SCR-LOYALTY - Loyalty  `P2`

- **Identity**: screen `SCR-LOYALTY` | family `LOYALTY` | module Growth | submodule loyalty | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Earn and burn rules; points ledger with entry types; redemption limits; customer balance lookup; expiry policy.
- **Business objective**: Loyalty exists to make growth operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/growth/loyalty` | breadcrumb `Home / Home / Growth / Loyalty` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `loyalty-ledger`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `MARKET` - 1 screen(s) - module: Integrations

### SCR-MARKET - Marketplace connections  `P2`

- **Identity**: screen `SCR-MARKET` | family `MARKET` | module Integrations | submodule market | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Per-channel connection; product mapping with unmatched list; price and stock sync rules; order imports; fulfilment push; sync centre with per-channel health and errors.
- **Business objective**: Marketplace connections exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/marketplaces` | breadcrumb `Home / Home / Settings / Marketplaces` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Channel order accept (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `channels`, `message-channels`, `channel-orders`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `MOBILE` - 6 screen(s) - module: Platform

### SCR-MOBILE-DASH - Mobile dashboard  `P1`

- **Identity**: screen `SCR-MOBILE-DASH` | family `MOBILE` | module Platform | submodule mobile | priority P1
- **Platform**: Mobile, Tablet
- **Purpose**: Role-aware mobile dashboard with KPI cards, charts, action queues.
- **Business objective**: Mobile dashboard exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/mobile/dashboard` | breadcrumb `Home / Mobile / Dashboard` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: EnterpriseAnalyticsChart (stacked, abs/percent toggle, table fallback D-83); Approval queue with bulk actions
- **Modals**: Bottom-bar style switch (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`, `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-MOBILE-ACTIONS - Mobile quick actions  `P1`

- **Identity**: screen `SCR-MOBILE-ACTIONS` | family `MOBILE` | module Platform | submodule mobile | priority P1
- **Platform**: Mobile, Tablet
- **Purpose**: Mobile quick actions: sale, purchase, product, inventory, payment, collection.
- **Business objective**: Mobile quick actions exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/mobile/actions` | breadcrumb `Home / Mobile / Actions` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Modals**: Bottom-bar style switch (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`, `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-MOBILE-SCAN - Mobile scan center  `P1`

- **Identity**: screen `SCR-MOBILE-SCAN` | family `MOBILE` | module Platform | submodule mobile | priority P1
- **Platform**: Mobile, Tablet
- **Purpose**: Mobile barcode, QR, OCR, document scanning, serial number scanning.
- **Business objective**: Mobile scan center exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/mobile/scan` | breadcrumb `Home / Mobile / Scan` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Scan capture (camera or scanner input)
- **Modals**: Bottom-bar style switch (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`, `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-MOBILE-INBOX - Mobile inbox  `P1`

- **Identity**: screen `SCR-MOBILE-INBOX` | family `MOBILE` | module Platform | submodule mobile | priority P1
- **Platform**: Mobile, Tablet
- **Purpose**: Mobile tasks, approvals, notifications, AI suggestions, messages.
- **Business objective**: Mobile inbox exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/mobile/inbox` | breadcrumb `Home / Mobile / Inbox` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Notification surface with unread count; Conversation thread
- **Modals**: Bottom-bar style switch (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`, `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-MOBILE-AI - Mobile AI assistant  `P2`

- **Identity**: screen `SCR-MOBILE-AI` | family `MOBILE` | module Platform | submodule mobile | priority P2
- **Platform**: Mobile, Tablet
- **Purpose**: Mobile AI assistant: draft actions, product creation, stock recommendations, pricing recommendations, reports, insights.
- **Business objective**: Mobile AI assistant exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/mobile/ai` | breadcrumb `Home / Mobile / Ai` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Modals**: Bottom-bar style switch (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`, `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-MOBILE-SECURITY - Mobile device security  `P1`

- **Identity**: screen `SCR-MOBILE-SECURITY` | family `MOBILE` | module Platform | submodule mobile | priority P1
- **Platform**: Mobile, Tablet
- **Purpose**: Mobile PIN, biometrics, device trust, session control, active devices.
- **Business objective**: Mobile device security exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/mobile/security` | breadcrumb `Home / Mobile / Security` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Modals**: Bottom-bar style switch (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `devices`, `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `MODULES` - 1 screen(s) - module: Platform

### SCR-MODULES - Modules and plugins  `P1`

- **Identity**: screen `SCR-MODULES` | family `MODULES` | module Platform | submodule modules | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Directory of installed, available, disabled and uninstallable modules with version, dependencies and health; enable, disable, upgrade, uninstall with preflight impact summary; honest disabled states elsewhere in the app.
- **Business objective**: Modules and plugins exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/modules` | breadcrumb `Home / Home / Settings / Modules` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Install confirm; Uninstall guard (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Install | Primary action | `admin` | permission prompt (R/W/X) | append-only audit row |
  | Uninstall | Primary action | `admin` | historical-transaction guard | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `modules`
- **Database mapping**: domains - Vendor Commerce Ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-PLUGIN, D-MKT; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-PLUGIN`, `D-MKT` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `MOVEMENTS` - 1 screen(s) - module: Inventory

### SCR-MOVEMENTS - Movement ledger  `P0`

- **Identity**: screen `SCR-MOVEMENTS` | family `MOVEMENTS` | module Inventory | submodule movements | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Every quantity change with type, source document, in/out, running balance, actor, time, reason; filters and export; no unexplained row anywhere.
- **Business objective**: Movement ledger exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/movements` | breadcrumb `Home / Home / Inventory / Movements` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Export action (CSV/XLSX/PDF)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `MSG` - 1 screen(s) - module: Messaging

### SCR-MSG - Message composer  `P1`

- **Identity**: screen `SCR-MSG` | family `MSG` | module Messaging | submodule msg | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Recipient(s), template, variables, language, channel, consent state, preview, send; scheduled send; delivery tracking.
- **Business objective**: Message composer exists to make messaging operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/messages/compose` | breadcrumb `Home / Home / Messages / Compose` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `conversations`, `messages`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `MYWORK` - 1 screen(s) - module: Platform

### SCR-MYWORK - My work queue  `P2`

- **Identity**: screen `SCR-MYWORK` | family `MYWORK` | module Platform | submodule mywork | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Personal queue merging pending approvals, overdue tasks, unread conversations, sync failures, AI actions awaiting review, documents requiring attention; each row actionable in place.
- **Business objective**: My work queue exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/my-work` | breadcrumb `Home / Home / My Work` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Conversation thread; Approval queue with bulk actions
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `tasks`
- **Database mapping**: domains - Workflow engine (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `NOTIF` - 1 screen(s) - module: Messaging

### SCR-NOTIF - Notification centre  `P0`

- **Identity**: screen `SCR-NOTIF` | family `NOTIF` | module Messaging | submodule notif | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Grouped by type and severity; unread count; linked record; mark read / mark all; per-category channel preferences; empty state explaining what will notify.
- **Business objective**: Notification centre exists to make messaging operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `overlay` | breadcrumb `Home / Overlay` | reachable via shell nav, command palette and global search
- **Layout**: Overlay surface rendered above the shell in the LIFO dismissal stack; edge-resizable panel with Escape/X/topmost outside-click close semantics.
- **Responsive**: Desktop/Tablet: centered panel 480-960px resizable; Mobile: full-height sheet; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `notifications`, `vendor-notifications`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-EVENTBUS; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-EVENTBUS` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `ONBOARD` - 1 screen(s) - module: Identity

### SCR-ONBOARD - First-time setup wizard  `P0`

- **Identity**: screen `SCR-ONBOARD` | family `ONBOARD` | module Identity | submodule onboard | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Business details; industry template; branches; units and currency; tax; accounts basics; optional opening import; users and roles; devices; print setup; go-live checklist. Resumable, skippable, progress shown.
- **Business objective**: First-time setup wizard exists to make identity operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/onboarding` | breadcrumb `Home / Onboarding` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Print preview at true width
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `business-templates`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `ORDER` - 3 screen(s) - module: Sales

### SCR-ORDER-NEW - Order capture  `P1`

- **Identity**: screen `SCR-ORDER-NEW` | family `ORDER` | module Sales | submodule order | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Customer and delivery method; expected date; line entry via scan, search, fitment or suggestion; availability honesty per line; campaign and referral codes; notes; save draft or submit.
- **Business objective**: Order capture exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/orders/new` | breadcrumb `Home / Home / Sales / Orders / New` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Search entry with grouped results; Scan capture (camera or scanner input)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `deliveries`, `webhook-deliveries`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-ORDER-LIST - Order list  `P1`

- **Identity**: screen `SCR-ORDER-LIST` | family `ORDER` | module Sales | submodule order | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Status filters (draft, submitted, confirmed, held, partial, fulfilled, cancelled); source column (POS, field, web, phone); outstanding quantity; bulk actions; export.
- **Business objective**: Order list exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/orders` | breadcrumb `Home / Home / Sales / Orders` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Export action (CSV/XLSX/PDF); Held-bill access
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `deliveries`, `webhook-deliveries`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-ORDER-DETAIL - Order detail  `P1`

- **Identity**: screen `SCR-ORDER-DETAIL` | family `ORDER` | module Sales | submodule order | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Lines with fulfilment state; reservations; deposits; linked demand, quotation and invoice; full timeline; actions confirm, hold, release, cancel, fulfil with consequences.
- **Business objective**: Order detail exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/orders/{id}` | breadcrumb `Home / Home / Sales / Orders` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `deliveries`, `webhook-deliveries`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `PAYMENT` - 1 screen(s) - module: Finance

### SCR-PAYMENT - Payments and receipts  `P0`

- **Identity**: screen `SCR-PAYMENT` | family `PAYMENT` | module Finance | submodule payment | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List with method, status and allocation; entry form with method-specific fields; apply to invoices with auto or manual allocation; balance preview; refund action; cheque lifecycle states.
- **Business objective**: Payments and receipts exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Accountant, Manager, Salesperson
- **Permissions**: counter operations; cost/margin masked by policy; finance read + posting; no master-data edits; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/payments` | breadcrumb `Home / Home / Payments` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `payments`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `PIPELINE` - 1 screen(s) - module: Customers

### SCR-PIPELINE - Pipeline board  `P2`

- **Identity**: screen `SCR-PIPELINE` | family `PIPELINE` | module Customers | submodule pipeline | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Kanban by stage with totals and WIP; drag or explicit stage action with required fields; toggle to table.
- **Business objective**: Pipeline board exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/crm/pipeline` | breadcrumb `Home / Home / Crm / Pipeline` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Kanban board
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `crm`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `PO` - 3 screen(s) - module: Purchasing

### SCR-PO-LIST - Purchase order list  `P0`

- **Identity**: screen `SCR-PO-LIST` | family `PO` | module Purchasing | submodule po | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Filters (supplier, status, date, branch, value); outstanding quantity; approval state; bulk actions; export; row drill to detail.
- **Business objective**: Purchase order list exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/purchasing/orders` | breadcrumb `Home / Home / Purchasing / Orders` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Export action (CSV/XLSX/PDF)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: PO line add; Approval confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `purchase-orders`, `suppliers`, `agent-approvals`
- **Database mapping**: domains - Purchasing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND, D-SF-GRN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND`, `D-SF-GRN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-PO-DETAIL - Purchase order builder and detail  `P0`

- **Identity**: screen `SCR-PO-DETAIL` | family `PO` | module Purchasing | submodule po | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Supplier with terms and lead time; delivery address; lines from search, scan, fitment or suggestion with last-price hint; quantities; discounts, tax, freight; expected date; notes; linked demands panel; totals and margin preview; actions save, submit for approval, approve, send, print, cancel, receive.
- **Business objective**: Purchase order builder and detail exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/purchasing/orders/{id}` | breadcrumb `Home / Home / Purchasing / Orders` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Search entry with grouped results; Scan capture (camera or scanner input); Side drawer / detail panel (edge-resizable); Print preview at true width; Approval queue with bulk actions
- **Modals**: PO line add; Approval confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Approve | Primary action | `approve` | confirmation dialog with reason | append-only audit row |
  | Print | Primary action | `print` | none | action log |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `purchase-orders`, `suppliers`, `agent-approvals`
- **Database mapping**: domains - Purchasing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND, D-SF-GRN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND`, `D-SF-GRN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-PO-MATCH - Purchase invoice matching  `P2`

- **Identity**: screen `SCR-PO-MATCH` | family `PO` | module Purchasing | submodule po | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Supplier invoice against PO and GRN; price and quantity variance highlighting; tolerance rules; approval for mismatches; post to payables.
- **Business objective**: Purchase invoice matching exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/purchasing/match` | breadcrumb `Home / Home / Purchasing / Match` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: PO line add; Approval confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `purchase-orders`, `suppliers`, `agent-approvals`
- **Database mapping**: domains - Purchasing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-DEMAND, D-SF-GRN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-DEMAND`, `D-SF-GRN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `POS` - 7 screen(s) - module: Sales

### SCR-POS - POS main  `P0`

- **Identity**: screen `SCR-POS` | family `POS` | module Sales | submodule pos | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Always-focused scan/search field; cart table (product, unit, qty, price, discount, tax, line total, line actions); totals block (subtotal, discount, tax, rounding, grand total); customer chip with balance and credit state; quick product tiles by category; held-bill access; F-key hints; sync and fiscal badges; payment button. Keyboard-first: F1 help, F2 customer, F3 discount, F4 hold, F9 pay, F12 c
- **Business objective**: POS main exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos` | breadcrumb `Home / POS` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Search entry with grouped results; Scan capture (camera or scanner input); Status badges / chips; Held-bill access; Keyboard shortcut layer
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-POS-CHOOSER - Ambiguous barcode chooser  `P0`

- **Identity**: screen `SCR-POS-CHOOSER` | family `POS` | module Sales | submodule pos | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Candidates with image, part number, brand, fitment, stock by location, price; select adds the line; "none of these" routes to demand capture or free search. Never silently picks one.
- **Business objective**: Ambiguous barcode chooser exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/chooser` | breadcrumb `Home / POS / Chooser` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: Search entry with grouped results
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-POS-CUSTOMER - Customer picker and quick create  `P0`

- **Identity**: screen `SCR-POS-CUSTOMER` | family `POS` | module Sales | submodule pos | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Search by name/phone/vehicle; result rows show balance, limit, available credit, price level, block state; create-inline form; "walk-in" option; after selection the POS shows the active price level.
- **Business objective**: Customer picker and quick create exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/customer` | breadcrumb `Home / POS / Customer` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Search entry with grouped results; Form panel (validated, permission-aware)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-POS-DEMANDS - Customer outstanding demands at checkout  `P1`

- **Identity**: screen `SCR-POS-DEMANDS` | family `POS` | module Sales | submodule pos | priority P1
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Unresolved demands for the selected customer with age, state, expected arrival and sourcing note; actions: add to current sale (if arrived), notify, open demand detail.
- **Business objective**: Customer outstanding demands at checkout exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/demands` | breadcrumb `Home / POS / Demands` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: Primary content panel per must-contain spec
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Resolve | Primary action | `write` | decision + note | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-POS-HELD - Held bills  `P0`

- **Identity**: screen `SCR-POS-HELD` | family `POS` | module Sales | submodule pos | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Cards or rows with label, customer, item count, value, age; search; resume returns to the POS with the cart intact; expiry warning for stale holds; delete with reason.
- **Business objective**: Held bills exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/held` | breadcrumb `Home / POS / Held` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Search entry with grouped results
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
  | Resume | Primary action | `write` | none | action log |
  | Delete | Primary action | `delete` | reason + confirm | append-only audit row |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-POS-PAY - Payment  `P0`

- **Identity**: screen `SCR-POS-PAY` | family `POS` | module Sales | submodule pos | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Amount due; method tiles (cash, card, bank transfer, cheque, JazzCash, Easypaisa, Raast, credit, loyalty, wallet); per-method fields; split payment rows; change calculation and denomination helper; remaining balance; credit-limit warning with approval route; complete sale (idempotent) with posting state.
- **Business objective**: Payment exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/pay` | breadcrumb `Home / POS / Pay` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Map view; Payment method tiles + split rows
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Post | Primary action | `post` | validation summary + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-POS-RECEIPT - Receipt, print and share  `P0`

- **Identity**: screen `SCR-POS-RECEIPT` | family `POS` | module Sales | submodule pos | priority P0
- **Platform**: Web, Desktop, Tablet (POS-primary), Mobile
- **Purpose**: Formatted receipt preview at true width (58/80mm and A4); fiscal QR and number only when cleared; provisional marker for offline sales; print, reprint (marked), download PDF, share by WhatsApp/SMS/email; customer copy and shop copy.
- **Business objective**: Receipt, print and share exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/pos/receipt/{invoiceId}` | breadcrumb `Home / POS / Receipt` | reachable via shell nav, command palette and global search
- **Layout**: Two-pane register: left cart table + quick tiles, right totals/payment rail. Keyboard-first with persistent scan field.
- **Responsive**: Desktop 1440+: full two-pane; Tablet 768-1024: condensed rail with larger touch targets; Mobile 390: stacked cart-first with sticky pay bar; 360px floor without horizontal scroll.
- **Offline**: Full offline selling; provisional receipts marked; syncs local-sales-first on reconnect
- **Components**: Print preview at true width; Export action (CSV/XLSX/PDF); Online/offline/sync status badge
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: MultiCustomerInvoiceModal; Credit-limit warning; Split payment; Held-bill resume (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Share | Primary action | `share` | channel picker | action log |
  | Reprint | Primary action | `print` | marked as reprint | action log |
  | Download | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `abandoned-carts`, `carts`, `payments`, `barcodes`, `customer-demands`, `agent-approvals`
- **Database mapping**: domains - Sales, returns and orders; Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-POS, D-SF-POS, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-POS`, `D-SF-POS`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `PRN` - 2 screen(s) - module: Platform

### SCR-PRN - Print workspace  `P1`

- **Identity**: screen `SCR-PRN` | family `PRN` | module Platform | submodule prn | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Printer and paper selection; margin and alignment calibration; test print; bulk print of selection or label sheet; reprint markers.
- **Business objective**: Print workspace exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Cashier
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; counter operations; cost/margin masked by policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/print` | breadcrumb `Home / Home / Print` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width
- **Modals**: Print preview (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Reprint | Primary action | `print` | marked as reprint | action log |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `files`, `print-profiles`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-PRN-DESIGN - Template designer  `P1`

- **Identity**: screen `SCR-PRN-DESIGN` | family `PRN` | module Platform | submodule prn | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Template families; drag-and-drop blocks; fonts, margins, alignment, conditional visibility, language variants; live preview with a real record at true paper size; duplicate template.
- **Business objective**: Template designer exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/print/designer` | breadcrumb `Home / Home / Print / Designer` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Print preview (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `files`, `print-profiles`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `PROD` - 4 screen(s) - module: Catalogue

### SCR-PROD-LIST - Product list  `P0`

- **Identity**: screen `SCR-PROD-LIST` | family `PROD` | module Catalogue | submodule prod | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Dense table with image, part number, name, brand, category, fitment summary, stock, price, margin (permission), status; filters for category, brand, stock state, missing barcode/fitment; multi-select bulk actions (price, category, activate, label print, export); quality flags column.
- **Business objective**: Product list exists to make catalogue operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/products` | breadcrumb `Home / Home / Products` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Filter bar + saved views; Print preview at true width; Export action (CSV/XLSX/PDF)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Bulk price apply; Price history diff (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `products`, `vendor-products`, `custom-fields`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-PRODUCT; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-PRODUCT` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-PROD-DETAIL - Product detail and editor  `P0`

- **Identity**: screen `SCR-PROD-DETAIL` | family `PROD` | module Catalogue | submodule prod | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Tabs: identity (SKU, part number, OEM, brand, category, unit, HS code, item type), descriptions (English and Urdu), media, barcodes, cross-references and superseded chain, fitment, pricing across levels, stocking (reorder levels, default bin, serial/batch/expiry flags), suppliers, custom fields, documents, history. Save and duplicate actions.
- **Business objective**: Product detail and editor exists to make catalogue operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/products/{id}` | breadcrumb `Home / Home / Products` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Bulk price apply; Price history diff (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `products`, `vendor-products`, `custom-fields`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-PRODUCT; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-PRODUCT` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-PROD-PRICING - Pricing and price history  `P0`

- **Identity**: screen `SCR-PROD-PRICING` | family `PROD` | module Catalogue | submodule prod | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Price levels per branch, customer-specific overrides, quantity breaks, cost and margin (field-permissioned), effective dates, and a full change history with actor, reason and prior values.
- **Business objective**: Pricing and price history exists to make catalogue operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/products/{id}/pricing` | breadcrumb `Home / Home / Products / Pricing` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Bulk price apply; Price history diff (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `products`, `vendor-products`, `custom-fields`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-PRODUCT; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-PRODUCT` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-PROD-BULK - Bulk price and cost tools  `P1`

- **Identity**: screen `SCR-PROD-BULK` | family `PROD` | module Catalogue | submodule prod | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Selection or filter scope; percent or amount change; rounding rule; effective date; preview of every affected row with old and new values; approval if required; reversible change record.
- **Business objective**: Bulk price and cost tools exists to make catalogue operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/products/bulk-price` | breadcrumb `Home / Home / Products / Bulk Price` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Modals**: Bulk price apply; Price history diff (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `products`, `vendor-products`, `custom-fields`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-PRODUCT; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-PRODUCT` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `PUR` - 1 screen(s) - module: Purchasing

### SCR-PUR-RETURN - Purchase returns  `P1`

- **Identity**: screen `SCR-PUR-RETURN` | family `PUR` | module Purchasing | submodule pur | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Return from GRN or invoice; reason codes; quantity; refund, credit or replacement; stock and supplier-ledger effect preview; completion.
- **Business objective**: Purchase returns exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/purchasing/returns` | breadcrumb `Home / Home / Purchasing / Returns` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `suppliers`
- **Database mapping**: domains - Purchasing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `PWA` - 4 screen(s) - module: Platform

### SCR-PWA-CONTROL - PWA control center  `P1`

- **Identity**: screen `SCR-PWA-CONTROL` | family `PWA` | module Platform | submodule pwa | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: PWA install status, update status, sync status, storage usage, offline queue, connectivity state.
- **Business objective**: PWA control center exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/pwa/control` | breadcrumb `Home / Home / Pwa / Control` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Approval queue with bulk actions; Online/offline/sync status badge
- **Modals**: Update prompt (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Sync | Primary action | `write` | none | action log |
  | Install | Primary action | `admin` | permission prompt (R/W/X) | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-PWA-SYNC - Background sync center  `P1`

- **Identity**: screen `SCR-PWA-SYNC` | family `PWA` | module Platform | submodule pwa | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Pending sync, failed sync, last sync, conflict count. Per-item status, retry.
- **Business objective**: Background sync center exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/pwa/sync` | breadcrumb `Home / Home / Pwa / Sync` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Update prompt (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-PWA-DEVICES - Device capability center  `P1`

- **Identity**: screen `SCR-PWA-DEVICES` | family `PWA` | module Platform | submodule pwa | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Camera, GPS, notifications, biometrics, NFC, Bluetooth status and permissions.
- **Business objective**: Device capability center exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/pwa/devices` | breadcrumb `Home / Home / Pwa / Devices` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Notification surface with unread count
- **Modals**: Update prompt (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-PWA-OFFLINE - Offline command center  `P1`

- **Identity**: screen `SCR-PWA-OFFLINE` | family `PWA` | module Platform | submodule pwa | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Outbox, drafts, failed uploads, conflicts, replay queue. Per-item status, retry, discard.
- **Business objective**: Offline command center exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/pwa/offline` | breadcrumb `Home / Home / Pwa / Offline` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Upload / attachment area; Approval queue with bulk actions
- **Modals**: Update prompt (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Replay | Primary action | `admin` | confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `pwa`
- **Database mapping**: domains - PWA ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `QUOTE` - 1 screen(s) - module: Sales

### SCR-QUOTE - Quotations  `P1`

- **Identity**: screen `SCR-QUOTE` | family `QUOTE` | module Sales | submodule quote | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List plus builder (customer, validity, terms, lines with optional pricing); revision history with compare; send and share; accepted/rejected/expired states; convert to order preserving accepted prices.
- **Business objective**: Quotations exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/quotations` | breadcrumb `Home / Home / Sales / Quotations` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Approval queue with bulk actions
- **Modals**: Quote convert (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
  | Share | Primary action | `share` | channel picker | action log |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
  | Convert | Primary action | `write` | confirm target document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `quotations`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `RECV` - 1 screen(s) - module: Purchasing

### SCR-RECV - Receivables and payables  `P1`

- **Identity**: screen `SCR-RECV` | family `RECV` | module Purchasing | submodule recv | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Ageing buckets; customer and supplier balances; due-date calendar; dunning list with reminder actions; drill to documents.
- **Business objective**: Receivables and payables exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/finance/receivables` | breadcrumb `Home / Home / Finance / Receivables` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Calendar view
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `goods-receipts`
- **Database mapping**: domains - Purchasing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-GRN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-GRN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `REPLENISH` - 1 screen(s) - module: Inventory

### SCR-REPLENISH - Replenishment planning  `P1`

- **Identity**: screen `SCR-REPLENISH` | family `REPLENISH` | module Inventory | submodule replenish | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Suggested reorder by velocity, lead time, reorder level, season and open demand; grouped by supplier; editable quantities; convert to PO draft; override with reason.
- **Business objective**: Replenishment planning exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/replenishment` | breadcrumb `Home / Home / Inventory / Replenishment` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Convert | Primary action | `write` | confirm target document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `REPORT` - 2 screen(s) - module: Reporting

### SCR-REPORT-SALES - Sales register and day book  `P1`

- **Identity**: screen `SCR-REPORT-SALES` | family `REPORT` | module Reporting | submodule report | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Day-wise register with cash/credit split, cashier and branch breakdown, tax summary; reconciles to the cash session; printable day-end.
- **Business objective**: Sales register and day book exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant, Manager
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/reports/sales-register` | breadcrumb `Home / Home / Reports / Sales Register` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`, `report-schedules`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-REPORT-TAX - Tax reports  `P1`

- **Identity**: screen `SCR-REPORT-TAX` | family `REPORT` | module Reporting | submodule report | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Output and input tax by period and rate; register tying to invoices; mismatch warnings; export in connector format.
- **Business objective**: Tax reports exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Accountant, Owner
- **Permissions**: finance read + posting; no master-data edits; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/reports/tax` | breadcrumb `Home / Home / Reports / Tax` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Export action (CSV/XLSX/PDF)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`, `report-schedules`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `RETURN` - 1 screen(s) - module: Sales

### SCR-RETURN - Return and exchange  `P1`

- **Identity**: screen `SCR-RETURN` | family `RETURN` | module Sales | submodule return | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Find original invoice (number, scan, customer, date); line selection with quantity caps; reason taxonomy; refund method; restock decision; exchange builder with difference settlement; approval route; completion summary of stock, ledger and fiscal effects.
- **Business objective**: Return and exchange exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Cashier, Manager, Owner
- **Permissions**: counter operations; cost/margin masked by policy; operational approvals, overrides per policy; tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/returns and /pos/returns` | breadcrumb `Home / Home / Returns And  / POS / Returns` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Scan capture (camera or scanner input); Map view
- **Modals**: Return inspection (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `returns`, `returns-rma`
- **Database mapping**: domains - Returns RMA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-RETURN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-RETURN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `RETURN-RMA` - 4 screen(s) - module: Sales

### SCR-RETURN-RMA - Returns RMA center  `P1`

- **Identity**: screen `SCR-RETURN-RMA` | family `RETURN-RMA` | module Sales | submodule return-rma | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Amazon-style RMA workflow: return request (original order lookup, item selection, reason taxonomy, photo/video evidence, preferred resolution, pickup/drop-off choice, auto-generated return label with QR, SLA timer).
- **Business objective**: Returns RMA center exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, CUS
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/returns/rma` | breadcrumb `Home / Home / Returns / Rma` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Disposition decision (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `returns`, `returns-rma`, `vendor-performance`
- **Database mapping**: domains - Returns RMA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-RETURN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-RETURN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-RETURN-INSPECTION - Return inspection  `P1`

- **Identity**: screen `SCR-RETURN-INSPECTION` | family `RETURN-RMA` | module Sales | submodule return-rma | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Receive returned item, inspection checklist with photos, disposition decision (restock/refurbish/quarantine/destroy/return-to-vendor), condition grading (new/like-new/good/fair/damaged).
- **Business objective**: Return inspection exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/returns/{returnId}/inspection` | breadcrumb `Home / Home / Returns / Inspection` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Disposition decision (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `returns`, `returns-rma`, `vendor-performance`
- **Database mapping**: domains - Returns RMA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-RETURN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-RETURN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-RETURN-DISPOSITION - Return disposition  `P1`

- **Identity**: screen `SCR-RETURN-DISPOSITION` | family `RETURN-RMA` | module Sales | submodule return-rma | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Disposition execution: refund trigger / replacement dispatch / credit note. Customer notification at each step.
- **Business objective**: Return disposition exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/returns/{returnId}/disposition` | breadcrumb `Home / Home / Returns / Disposition` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Notification surface with unread count
- **Modals**: Disposition decision (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `returns`, `returns-rma`, `vendor-performance`
- **Database mapping**: domains - Returns RMA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-RETURN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-RETURN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-RETURN-SELF-SERVICE - Customer self-service returns  `P2`

- **Identity**: screen `SCR-RETURN-SELF-SERVICE` | family `RETURN-RMA` | module Sales | submodule return-rma | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Customer-initiated returns from storefront: eligible returns list, initiate return with reason + photos, track status, print label, choose refund method.
- **Business objective**: Customer self-service returns exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: CUS
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/shop/returns` | breadcrumb `Home / Shop / Returns` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Print preview at true width
- **Modals**: Disposition decision (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `returns`, `returns-rma`, `vendor-performance`
- **Database mapping**: domains - Returns RMA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-RETURN; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-RETURN` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `ROLES` - 1 screen(s) - module: Identity

### SCR-ROLES - Roles, permissions and field visibility  `P0`

- **Identity**: screen `SCR-ROLES` | family `ROLES` | module Identity | submodule roles | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Role list; permission matrix by module and action with scopes; approval limits; field-level visibility per role; access preview showing exactly what a user of that role would see; permission audit.
- **Business objective**: Roles, permissions and field visibility exists to make identity operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/roles` | breadcrumb `Home / Home / Settings / Roles` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Field-policy editor (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `roles`, `permissions`, `vendor-permissions`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `ROUTES` - 1 screen(s) - module: Field

### SCR-ROUTES - Routes  `P1`

- **Identity**: screen `SCR-ROUTES` | family `ROUTES` | module Field | submodule routes | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Route list with customer sequence, visit frequency and last visit; map or list toggle; reorder stops; open a stop.
- **Business objective**: Routes exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/routes` | breadcrumb `Home / Field / Routes` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Map view
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `routes`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `RPT` - 4 screen(s) - module: Reporting

### SCR-RPT-CATALOG - Report catalogue  `P1`

- **Identity**: screen `SCR-RPT-CATALOG` | family `RPT` | module Reporting | submodule rpt | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Grouped directory with availability by permission, descriptions, last run, favourite; search.
- **Business objective**: Report catalogue exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/reports` | breadcrumb `Home / Home / Reports` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Search entry with grouped results
- **Modals**: Export dialog (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-RPT - Report runner  `P1`

- **Identity**: screen `SCR-RPT` | family `RPT` | module Reporting | submodule rpt | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Controls (date, compare, branch, category, customer, supplier, salesperson, status, grouping, sort); output table with drill-through; charts; print; export; save configuration.
- **Business objective**: Report runner exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/reports/{reportId}` | breadcrumb `Home / Home / Reports` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); EnterpriseAnalyticsChart (stacked, abs/percent toggle, table fallback D-83); Print preview at true width; Export action (CSV/XLSX/PDF)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Export dialog (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-RPT-BUILDER - Report builder  `P2`

- **Identity**: screen `SCR-RPT-BUILDER` | family `RPT` | module Reporting | submodule rpt | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Field and table picker within permitted scope; filters; grouping and aggregates; preview; save and share privately or by role; clone.
- **Business objective**: Report builder exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/reports/builder` | breadcrumb `Home / Home / Reports / Builder` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: DataAwareTable (TanStack v9: multi-sort, drag reorder, group subtotals, range select, bulk/inline edit); Filter bar + saved views
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Export dialog (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Share | Primary action | `share` | channel picker | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-RPT-SAVED - Saved views and schedules  `P2`

- **Identity**: screen `SCR-RPT-SAVED` | family `RPT` | module Reporting | submodule rpt | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Named views; scheduled delivery with recipients and channel; export history with states and retry.
- **Business objective**: Saved views and schedules exists to make reporting operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/reports/saved` | breadcrumb `Home / Home / Reports / Saved` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Export action (CSV/XLSX/PDF)
- **Modals**: Export dialog (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`
- **Database mapping**: domains - Reporting, data and operations (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `SCAN` - 1 screen(s) - module: Platform

### SCR-SCAN - Universal scan resolver  `P1`

- **Identity**: screen `SCR-SCAN` | family `SCAN` | module Platform | submodule scan | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Camera scanner plus manual entry; identifies the code type (product, invoice, label, membership card, order, PO, demand slip, shelf label); routes to the matching action; unknown-code path offers create demand, search, or create product by permission.
- **Business objective**: Universal scan resolver exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/scan` | breadcrumb `Home / Scan` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Works on cached catalogue; unresolved scans queue offline
- **Components**: Search entry with grouped results; Scan capture (camera or scanner input); Form panel (validated, permission-aware)
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Scan resolver (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `catalogue`, `barcodes`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-SHELL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-SHELL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `SEARCH` - 1 screen(s) - module: Platform

### SCR-SEARCH - Global search  `P0`

- **Identity**: screen `SCR-SEARCH` | family `SEARCH` | module Platform | submodule search | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Unified results grouped by type (products, barcodes, customers, suppliers, invoices, orders, POs, documents, demands); recent and pinned; keyboard navigation; result opens the record with context preserved; permission-filtered.
- **Business objective**: Global search exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/search` | breadcrumb `Home / Search` | reachable via shell nav, command palette and global search
- **Layout**: Overlay surface rendered above the shell in the LIFO dismissal stack; edge-resizable panel with Escape/X/topmost outside-click close semantics.
- **Responsive**: Desktop/Tablet: centered panel 480-960px resizable; Mobile: full-height sheet; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Filter bar + saved views; Keyboard shortcut layer
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `catalogue`
- **Database mapping**: domains - Catalogue and pricing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-SHELL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-SHELL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `SECURITY` - 1 screen(s) - module: Platform

### SCR-SECURITY - Security centre  `P1`

- **Identity**: screen `SCR-SECURITY` | family `SECURITY` | module Platform | submodule security | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Password policy; session lifetime; MFA per role; IP and device restrictions; active sessions with revoke; login history; permission change audit.
- **Business objective**: Security centre exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, All roles
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/security` | breadcrumb `Home / Home / Settings / Security` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Break-glass step-up (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `audit-events`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-BREAKGLASS, D-SEQ-BREAKGLASS; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-BREAKGLASS`, `D-SEQ-BREAKGLASS` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `SECURITY-LOCK` - 2 screen(s) - module: Platform

### SCR-SECURITY-LOCK - Security & screen lock  `P0`

- **Identity**: screen `SCR-SECURITY-LOCK` | family `SECURITY-LOCK` | module Platform | submodule security-lock | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Guided mode toggle, active operator display, idle countdown (live), lockout guard (tries to cooldown), enrolled staff / active sessions count. Terminal lock & quick PIN: set PIN (4-6 digits), lock screen now button, lock counter POS shortcut (Alt+L). Auto-lock timeouts: global ERP idle (off/30s/60s/120s/300s/600s/custom), counter POS idle (use global/15s/30s/60s/120s/custom). Auto-lock scope (all surfaces or specific). Required unlock credential (Quick PIN / full password / biometric). Max failed attempts + lockout cooldown. Event-based locks: drawer close, sale complete, tab hidden/blur, offline grace. Custom lock rules builder: name, surface, trigger, idle seconds, enabled/paused. Active terminal sessions: list with device, surface, state, revoke. Enrolled staff & PINs: list with status, role, suspend. Audit log: AUTH_LOGIN, AUTH_LOGOUT, TERMINAL_LOCKED, LOCKOUT, PIN_CHANGED, SESSION_REVOKED.
- **Business objective**: Security & screen lock exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/security/lock` | breadcrumb `Home / Home / Settings / Security / Lock` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Side drawer / detail panel (edge-resizable); Timeline / history list; Online/offline/sync status badge
- **Modals**: Break-glass step-up (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-BREAKGLASS, D-SEQ-BREAKGLASS; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-BREAKGLASS`, `D-SEQ-BREAKGLASS` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-DEVICE-TRUST - Device trust  `P1`

- **Identity**: screen `SCR-DEVICE-TRUST` | family `SECURITY-LOCK` | module Platform | submodule security-lock | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Device trust rules (known device, new device challenge). List of trusted devices with name, fingerprint, last seen, trust level. Add trusted device, remove trusted device. New device challenge configuration.
- **Business objective**: Device trust exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/security/trust` | breadcrumb `Home / Home / Settings / Security / Trust` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Break-glass step-up (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-BREAKGLASS, D-SEQ-BREAKGLASS; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-BREAKGLASS`, `D-SEQ-BREAKGLASS` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `SET` - 18 screen(s) - module: Platform

### SCR-SET-CATALOG - Categories, brands, units, tax codes, price levels  `P0`

- **Identity**: screen `SCR-SET-CATALOG` | family `SET` | module Platform | submodule set | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: CRUD for each reference list with hierarchy for categories, unit conversions and precision, deactivation that protects documents in use, and merge for duplicates.
- **Business objective**: Categories, brands, units, tax codes, price levels exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/catalog` | breadcrumb `Home / Home / Settings / Catalog` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Merge | Primary action | `write` | confirm + preview | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-CUSTOMER - Customer types and pricing  `P1`

- **Identity**: screen `SCR-SET-CUSTOMER` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Types with default price level, discount rules, credit terms, tax treatment; assignment effect explained; deactivation protection.
- **Business objective**: Customer types and pricing exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/customers` | breadcrumb `Home / Home / Settings / Customers` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-STORAGE - Storage and Drive administration  `P2`

- **Identity**: screen `SCR-SET-STORAGE` | family `SET` | module Platform | submodule set | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Provider connection; folder structure by document type; verification; usage; quota and permission failures explained; local fallback state.
- **Business objective**: Storage and Drive administration exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/storage` | breadcrumb `Home / Home / Settings / Storage` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-AI - AI settings  `P2`

- **Identity**: screen `SCR-SET-AI` | family `SET` | module Platform | submodule set | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Mode (local, cloud, hybrid) with disclosure; providers and models with connection test and write-only secrets; per-task default model; tools and permissions; budget and usage; activity log; memory view and deletion.
- **Business objective**: AI settings exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/ai` | breadcrumb `Home / Home / Settings / Ai` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-KB - Knowledge base  `P2`

- **Identity**: screen `SCR-SET-KB` | family `SET` | module Platform | submodule set | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Sources list; ingest with status and failures; edit answers; test the bot against a question; quality review.
- **Business objective**: Knowledge base exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/knowledge` | breadcrumb `Home / Home / Settings / Knowledge` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET - Settings centre  `P0`

- **Identity**: screen `SCR-SET` | family `SET` | module Platform | submodule set | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Searchable categorised hub; every setting explains its effect and scope (business, branch, role, user); theme library: install a theme package, preview it, activate it for a scope, roll back to a previous revision, uninstall it while keeping its revisions archived; per-theme status and vendor shown; change history; safe defaults highlighted.
- **Business objective**: Settings centre exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings` | breadcrumb `Home / Home / Settings` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Install | Primary action | `admin` | permission prompt (R/W/X) | append-only audit row |
  | Uninstall | Primary action | `admin` | historical-transaction guard | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-BIZ - Business profile  `P0`

- **Identity**: screen `SCR-SET-BIZ` | family `SET` | module Platform | submodule set | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Legal and trade name, logo, address, contacts, tax and registration numbers, currency, timezone, fiscal year, document numbering, print header.
- **Business objective**: Business profile exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/business` | breadcrumb `Home / Home / Settings / Business` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-BRANCH - Branches and locations  `P0`

- **Identity**: screen `SCR-SET-BRANCH` | family `SET` | module Platform | submodule set | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Branch and warehouse CRUD; bins within warehouses; defaults per user and device; cross-branch visibility rules.
- **Business objective**: Branches and locations exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/branches` | breadcrumb `Home / Home / Settings / Branches` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-NAV - Menu, terminology and columns  `P1`

- **Identity**: screen `SCR-SET-NAV` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Reorder, group, rename and hide menu entries; terminology overrides; default landing per role; default columns per role; live preview of the resulting navigation.
- **Business objective**: Menu, terminology and columns exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/navigation` | breadcrumb `Home / Home / Settings / Navigation` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-TAX - Tax configuration  `P0`

- **Identity**: screen `SCR-SET-TAX` | family `SET` | module Platform | submodule set | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Tax codes with rate, type, inclusive/exclusive, rounding, effective dates, branch/province variation; FBR and GST connector settings; preview of the effect on a sample invoice.
- **Business objective**: Tax configuration exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/tax` | breadcrumb `Home / Home / Settings / Tax` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-PAY - Payment methods and gateways  `P2`

- **Identity**: screen `SCR-SET-PAY` | family `SET` | module Platform | submodule set | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Method list with fee, rounding, reference requirements; provider connection with test and health; fallback order; no raw card data anywhere.
- **Business objective**: Payment methods and gateways exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/payments` | breadcrumb `Home / Home / Settings / Payments` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-MSG - Messaging and templates  `P1`

- **Identity**: screen `SCR-SET-MSG` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Channels with connect and health; approved templates with variables and language variants; consent rules; quiet hours; delivery status.
- **Business objective**: Messaging and templates exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/messaging` | breadcrumb `Home / Home / Settings / Messaging` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Approval queue with bulk actions
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Approve | Primary action | `approve` | confirmation dialog with reason | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-NOTIF - Notification rules  `P2`

- **Identity**: screen `SCR-SET-NOTIF` | family `SET` | module Platform | submodule set | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Event-to-recipient rules per channel; escalation and quiet hours; preview of who would receive a given event.
- **Business objective**: Notification rules exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/notifications` | breadcrumb `Home / Home / Settings / Notifications` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-OFFLINE - Offline policy  `P0`

- **Identity**: screen `SCR-SET-OFFLINE` | family `SET` | module Platform | submodule set | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Per-device or per-role offline mode; validity and grace duration (2, 7, 30 days or custom); warning thresholds; expiry behaviour (warn, restrict, read-only, require online validation); allowed offline operations; the legal and financial consequence of each choice stated plainly; offline selling switch (on or off) with its resolved scope chain (business, branch, role, device), effective date, requi
- **Business objective**: Offline policy exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/offline` | breadcrumb `Home / Home / Settings / Offline` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Online/offline/sync status badge
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
  | Resolve | Primary action | `write` | decision + note | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-WORKFLOW - Workflow and status builder  `P1`

- **Identity**: screen `SCR-SET-WORKFLOW` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Per document type: statuses, allowed transitions, who may perform each, required fields per transition, approval thresholds, reminder timing; invalid configurations refused with explanation.
- **Business objective**: Workflow and status builder exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/workflows` | breadcrumb `Home / Home / Settings / Workflows` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-CUSTOM - Custom fields  `P1`

- **Identity**: screen `SCR-SET-CUSTOM` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Field definition per entity (type, options, required, default, visibility); placement in form, list, filter, report and print; usage count before deletion.
- **Business objective**: Custom fields exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/custom-fields` | breadcrumb `Home / Home / Settings / Custom Fields` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Form panel (validated, permission-aware); Print preview at true width
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-PREF - Appearance, language and accessibility  `P1`

- **Identity**: screen `SCR-SET-PREF` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Theme chooser limited to themes that are installed and permitted for the user's scope, with a live preview; colour mode, density, font scale, language, RTL preview, reduced motion, high contrast; per-user and per-business defaults.
- **Business objective**: Appearance, language and accessibility exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/preferences` | breadcrumb `Home / Home / Settings / Preferences` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Install | Primary action | `admin` | permission prompt (R/W/X) | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SET-DATA - Data protection, retention and demo data  `P1`

- **Identity**: screen `SCR-SET-DATA` | family `SET` | module Platform | submodule set | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Retention by record type; export controls; PII visibility; consent records; disclosure of what is stored where; demo-data load and reset with clear separation from live data.
- **Business objective**: Data protection, retention and demo data exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/data` | breadcrumb `Home / Home / Settings / Data` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Export action (CSV/XLSX/PDF)
- **Modals**: Publish diff; Rollback confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `businesses`, `settings`, `custom-fields`, `themes`, `modules`
- **Database mapping**: domains - Tenancy and identity; Themes (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `SHELL` - 1 screen(s) - module: Platform

### SCR-SHELL - Global app shell  `P0`

- **Identity**: screen `SCR-SHELL` | family `SHELL` | module Platform | submodule shell | priority P0
- **Platform**: Web, Desktop, Tablet, Mobile (shell-level)
- **Purpose**: Business identity and logo; app switcher; branch/warehouse selector; global search entry; permission-driven quick-create; AI entry; notifications with unread count; online/offline/sync badge; help and shortcut guide; profile menu. Nav adapts: expanded or icon-only on desktop (persisted), off-canvas plus bottom bar on mobile. Active and parent states always visible.
- **Business objective**: Global app shell exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `—` | breadcrumb `Shell (always present)` | reachable via shell nav, command palette and global search
- **Layout**: Overlay surface rendered above the shell in the LIFO dismissal stack; edge-resizable panel with Escape/X/topmost outside-click close semantics.
- **Responsive**: Desktop/Tablet: centered panel 480-960px resizable; Mobile: full-height sheet; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Search entry with grouped results; Form panel (validated, permission-aware); Status badges / chips; Notification surface with unread count; Online/offline/sync status badge
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: App switcher (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
  | Sync | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `capabilities`, `notifications`, `vendor-notifications`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SF-SHELL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SF-SHELL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `SHOP` - 2 screen(s) - module: Customers

### SCR-SHOP - Customer storefront  `P2`

- **Identity**: screen `SCR-SHOP` | family `SHOP` | module Customers | submodule shop | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Browse by category, brand and vehicle; search and scan; customer-specific price and offers; availability honesty; cart; order placement; order history and tracking; invoices and statements; reorder; support chat; profile and language.
- **Business objective**: Customer storefront exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: CUS
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/shop` | breadcrumb `Home / Shop` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Search entry with grouped results; Scan capture (camera or scanner input); Timeline / history list; Conversation thread
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `catalogue`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SHOP-SCAN - Customer scan-to-order  `P2`

- **Identity**: screen `SCR-SHOP-SCAN` | family `SHOP` | module Customers | submodule shop | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Camera scan; resolved product with price and availability; add to draft order; unknown code routes to a demand with photo and description; scan list becomes a draft order.
- **Business objective**: Customer scan-to-order exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: CUS
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/shop/scan` | breadcrumb `Home / Shop / Scan` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Scan capture (camera or scanner input)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Resolve | Primary action | `write` | decision + note | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `catalogue`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `SLA` - 2 screen(s) - module: Messaging

### SCR-SLA-POLICIES - SLA policies  `P0`

- **Identity**: screen `SCR-SLA-POLICIES` | family `SLA` | module Messaging | submodule sla | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List of SLA policies with name, scope, duration, calendar, escalation rules, priority, enabled state. Builder with name, scope (tenant/branch/customer tier/channel/document type), duration (hours/business hours/business days/calendar days/custom), calendar (24x7/business hours/custom), escalation rules (50%/80%/100% thresholds with actions), priority.
- **Business objective**: SLA policies exists to make messaging operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/sla` | breadcrumb `Home / Home / Settings / Sla` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Calendar view
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `sla-monitor`, `sla-policies`
- **Database mapping**: domains - SLA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-SLA-MONITOR - SLA monitor  `P1`

- **Identity**: screen `SCR-SLA-MONITOR` | family `SLA` | module Messaging | submodule sla | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Live SLA status across all time-bound promises: support cases, returns, demands, deliveries, vendor onboarding. Per-item status (on-track/at-risk/breached/resolved), time remaining, escalation status, filter by type/status/priority.
- **Business objective**: SLA monitor exists to make messaging operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sla-monitor` | breadcrumb `Home / Home / Sla Monitor` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Resolve | Primary action | `write` | decision + note | append-only audit row |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `sla-monitor`, `sla-policies`
- **Database mapping**: domains - SLA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `STATEMENTS` - 1 screen(s) - module: Finance

### SCR-STATEMENTS - Financial statements  `P1`

- **Identity**: screen `SCR-STATEMENTS` | family `STATEMENTS` | module Finance | submodule statements | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Trial balance, profit and loss, balance sheet, cash flow; period comparison; print and export; reconciles to the day book.
- **Business objective**: Financial statements exists to make finance operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/finance/statements` | breadcrumb `Home / Home / Finance / Statements` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Print preview at true width; Export action (CSV/XLSX/PDF)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
  | Print | Primary action | `print` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `reports`
- **Database mapping**: domains - Payments, cash and finance (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `STOCK` - 2 screen(s) - module: Inventory

### SCR-STOCK - Stock overview  `P0`

- **Identity**: screen `SCR-STOCK` | family `STOCK` | module Inventory | submodule stock | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Filters (branch, warehouse, bin, category, brand, supplier, stock state); columns on hand, reserved, available, incoming, on order, average cost, value; low-stock and out-of-stock flags; totals; bulk actions (transfer, adjust, count, label).
- **Business objective**: Stock overview exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/stock` | breadcrumb `Home / Home / Inventory / Stock` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Adjust | Primary action | `write` | reason + approval | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-STOCK-DETAIL - Stock detail  `P0`

- **Identity**: screen `SCR-STOCK-DETAIL` | family `STOCK` | module Inventory | submodule stock | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Location breakdown, movement history, reservations, purchase and sales history, transfers, cost trail, bin positions, availability promise; action buttons for transfer, adjust, count, reorder.
- **Business objective**: Stock detail exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/stock/{productId}` | breadcrumb `Home / Home / Inventory / Stock` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Adjust | Primary action | `write` | reason + approval | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `SUP` - 1 screen(s) - module: Purchasing

### SCR-SUP-COMPARE - Supplier comparison  `P2`

- **Identity**: screen `SCR-SUP-COMPARE` | family `SUP` | module Purchasing | submodule sup | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: For a product or basket: last price, average price, lead time, fill rate, quality issues, payment terms; evidence-based choice; start a PO from the winner.
- **Business objective**: Supplier comparison exists to make purchasing operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/purchasing/suppliers/compare` | breadcrumb `Home / Home / Purchasing / Suppliers / Compare` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `suppliers`, `supplier-invoices`
- **Database mapping**: domains - Purchasing (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `SUPPORT` - 1 screen(s) - module: Messaging

### SCR-SUPPORT - Support cases and complaints  `P1`

- **Identity**: screen `SCR-SUPPORT` | family `SUPPORT` | module Messaging | submodule support | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Case list with status, owner, SLA age, priority; case detail linking customer, invoices, orders, demands, deliveries and history; resolution note; follow-up task.
- **Business objective**: Support cases and complaints exists to make messaging operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Support, Owner, Manager
- **Permissions**: support conversations; masked financials; tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/support/cases` | breadcrumb `Home / Home / Support / Cases` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `conversations`, `support-cases`
- **Database mapping**: domains - Documents, messaging, support (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `SYNC` - 1 screen(s) - module: Platform

### SCR-SYNC - Sync centre  `P0`

- **Identity**: screen `SCR-SYNC` | family `SYNC` | module Platform | submodule sync | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Connection state and history; queue with per-item state (queued, sending, accepted, conflict, rejected, retryable); last successful sync per entity; data freshness; storage usage; manual retry; failed-item detail.
- **Business objective**: Sync centre exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sync` | breadcrumb `Home / Home / Sync` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Online-first; shows queue state and change-feed health
- **Components**: Timeline / history list; Approval queue with bulk actions
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
  | Sync | Primary action | `write` | none | action log |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `sync`
- **Database mapping**: domains - Sync and continuity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WF-SYNC, D-SEQ-SALE-SYNC; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WF-SYNC`, `D-SEQ-SALE-SYNC` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `TASK` - 1 screen(s) - module: Customers

### SCR-TASK-DETAIL - Task detail  `P1`

- **Identity**: screen `SCR-TASK-DETAIL` | family `TASK` | module Customers | submodule task | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Fields (title, type, due, reminder, priority, assignee, linked record); outcome on completion; snooze with reason; attachments; timeline.
- **Business objective**: Task detail exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/tasks/{id}` | breadcrumb `Home / Home / Tasks` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Upload / attachment area
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `tasks`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `TASKS` - 1 screen(s) - module: Customers

### SCR-TASKS - Tasks  `P1`

- **Identity**: screen `SCR-TASKS` | family `TASKS` | module Customers | submodule tasks | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List, board and calendar views; filters assignee, due, priority, linked record, status; overdue highlighting; bulk complete, reassign, reschedule.
- **Business objective**: Tasks exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: All roles
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/tasks` | breadcrumb `Home / Home / Tasks` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Calendar view
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `tasks`
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `TIMELINE` - 1 screen(s) - module: Customers

### SCR-TIMELINE - Activity timeline  `P2`

- **Identity**: screen `SCR-TIMELINE` | family `TIMELINE` | module Customers | submodule timeline | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Unified filterable stream of calls, visits, messages, quotes, orders, payments, tasks and notes per record or per business, with actor and time.
- **Business objective**: Activity timeline exists to make customers operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Salesperson, Support
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; own route/order data only; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/activity` | breadcrumb `Home / Home / Activity` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views; Conversation thread
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - CRM, tasks and growth (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `TRANSFER` - 1 screen(s) - module: Inventory

### SCR-TRANSFER - Transfers  `P1`

- **Identity**: screen `SCR-TRANSFER` | family `TRANSFER` | module Inventory | submodule transfer | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: List with in-transit state; builder (from, to, lines, quantities); dispatch with picked quantities; receive with short/damaged variance; per-stage stock correctness; approval where configured.
- **Business objective**: Transfers exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/transfers` | breadcrumb `Home / Home / Inventory / Transfers` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Transfer post confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `USERS` - 1 screen(s) - module: Identity

### SCR-USERS - Users  `P0`

- **Identity**: screen `SCR-USERS` | family `USERS` | module Identity | submodule users | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Directory with role, branch scope, status, last login, devices and sessions; invite, deactivate, reset, impersonation view (audited).
- **Business objective**: Users exists to make identity operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/users` | breadcrumb `Home / Home / Settings / Users` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list
- **Modals**: Invite user (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `users`
- **Database mapping**: domains - Tenancy and identity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `VCE` - 16 screen(s) - module: AI

### SCR-VCE-PORTAL - Vendor portal builder  `P0`

- **Identity**: screen `SCR-VCE-PORTAL` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Dynamic section builder: list of sections (orders, products, inventory, payouts, analytics, customers, support, returns, marketing, documents, advertisements, campaigns, reviews, chat, warehouse stock, finance, settlement, API, AI assistant), per-section visibility (show/hide/read-only/editable/approval-required), per-vendor/group/type/category/country/plan/role/custom-rule configuration. Preview, save.
- **Business objective**: Vendor portal builder exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/portal` | breadcrumb `Home / Home / Vendor Ecosystem / Portal` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Conversation thread
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-PERMS - Vendor permissions matrix  `P0`

- **Identity**: screen `SCR-VCE-PERMS` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Visual matrix: vendors/vendor groups/vendor types/categories/countries/plans/roles on one axis, permissions on the other. Cell shows granted/denied, click to change. Custom rules builder. Save.
- **Business objective**: Vendor permissions matrix exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/permissions` | breadcrumb `Home / Home / Vendor Ecosystem / Permissions` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-OWNERSHIP - Inventory ownership framework  `P0`

- **Identity**: screen `SCR-VCE-OWNERSHIP` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Three-way ownership view: physical holder, financial owner, fulfilment owner. Per-record breakdown. Filter by ownership type.
- **Business objective**: Inventory ownership framework exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/ownership` | breadcrumb `Home / Home / Vendor Ecosystem / Ownership` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Hold | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-FULFILL - Fulfilment engine  `P0`

- **Identity**: screen `SCR-VCE-FULFILL` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Fulfilment model selection (FBP/FBV/FBD/FBL/FBA/FBW/Dropship/Hybrid) per order/product/region. Rule-based routing builder. Preview, save.
- **Business objective**: Fulfilment engine exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/fulfilment` | breadcrumb `Home / Home / Vendor Ecosystem / Fulfilment` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-WH-VIEW - Vendor warehouse visibility  `P1`

- **Identity**: screen `SCR-VCE-WH-VIEW` | family `VCE` | module AI | submodule vce | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor view of stock, reserved, available, picking, packing, in transit, returned, quarantined, damaged, lost, disposed, cycle count variance, ageing inventory, dead inventory. Configurable visibility per vendor.
- **Business objective**: Vendor warehouse visibility exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: VEN, Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/warehouse` | breadcrumb `Home / Home / Vendor Ecosystem / Warehouse` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-PROD-GOV - Vendor product governance  `P0`

- **Identity**: screen `SCR-VCE-PROD-GOV` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Per-vendor control: create product, edit product, clone product, upload images, change price, change SKU, change weight, change tax, publish listing, delete product, submit for review. Each toggle independently configurable.
- **Business objective**: Vendor product governance exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/product-governance` | breadcrumb `Home / Home / Vendor Ecosystem / Product Governance` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Form panel (validated, permission-aware); Upload / attachment area
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Create | Primary action | `write` | confirm if money/stock document | append-only audit row |
  | Delete | Primary action | `delete` | reason + confirm | append-only audit row |
  | Publish | Primary action | `publish` | diff preview + confirm | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-PRICING - Vendor pricing control  `P0`

- **Identity**: screen `SCR-VCE-PRICING` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor pricing rules: cost plus, margin, markup, commission, channel pricing, region pricing, tier pricing, B2B pricing, B2C pricing, contract pricing, VIP pricing. Rules engine builder. Preview, save.
- **Business objective**: Vendor pricing control exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/pricing` | breadcrumb `Home / Home / Vendor Ecosystem / Pricing` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-CUST-ACCESS - Vendor customer access control  `P1`

- **Identity**: screen `SCR-VCE-CUST-ACCESS` | family `VCE` | module AI | submodule vce | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Per-vendor control: see customer name, see phone, see email, chat customer, call customer, see address, export customer, view order history. Sensitive data masking.
- **Business objective**: Vendor customer access control exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/customer-access` | breadcrumb `Home / Home / Vendor Ecosystem / Customer Access` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Timeline / history list; Export action (CSV/XLSX/PDF); Conversation thread
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Export | Primary action | `export` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-COMMS - Vendor communications hub  `P1`

- **Identity**: screen `SCR-VCE-COMMS` | family `VCE` | module AI | submodule vce | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor chat, WhatsApp, SMS, email, tickets, announcements, broadcasts, AI-translated communication. Conversation list, conversation view, templates.
- **Business objective**: Vendor communications hub exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: VEN, Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/comms` | breadcrumb `Home / Home / Vendor Ecosystem / Comms` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Conversation thread
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-SETTLE - Vendor settlement engine  `P0`

- **Identity**: screen `SCR-VCE-SETTLE` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor settlements with ten fee types: commission, storage fees, fulfilment fees, advertising fees, penalty fees, return fees, subscription fees, reward credits, manual adjustments, tax deductions. Auto-generated statements. Per-settlement breakdown, approval, payment release.
- **Business objective**: Vendor settlement engine exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN, Accountant
- **Permissions**: tenant-wide authority inside platform invariants; finance read + posting; no master-data edits; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/settlements` | breadcrumb `Home / Home / Vendor Ecosystem / Settlements` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
  | Adjust | Primary action | `write` | reason + approval | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-PERF - Vendor performance center  `P1`

- **Identity**: screen `SCR-VCE-PERF` | family `VCE` | module AI | submodule vce | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor metrics: SLA, cancellation rate, defect rate, returns %, refund %, delivery time, review score, response time, inventory accuracy, late shipment %. Configurable scoring. Trend charts.
- **Business objective**: Vendor performance center exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/performance` | breadcrumb `Home / Home / Vendor Ecosystem / Performance` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: EnterpriseAnalyticsChart (stacked, abs/percent toggle, table fallback D-83); KPI card grid with drill-through
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-AI - Vendor AI copilot  `P2`

- **Identity**: screen `SCR-VCE-AI` | family `VCE` | module AI | submodule vce | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor AI with permission-gated capabilities: draft listings, generate SEO, generate descriptions, generate keywords, generate images, analyse pricing, analyse competitors, suggest reorders, suggest bundles, forecast demand, answer vendor questions. Chat interface.
- **Business objective**: Vendor AI copilot exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: VEN
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/ai` | breadcrumb `Home / Home / Vendor Ecosystem / Ai` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Conversation thread
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-APP-BUILDER - Vendor app builder  `P2`

- **Identity**: screen `SCR-VCE-APP-BUILDER` | family `VCE` | module AI | submodule vce | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor mobile app feature selector: orders, inventory, products, analytics, messaging, returns, fulfilment, settlements, AI, custom modules. Per-feature enable/disable. Preview, save.
- **Business objective**: Vendor app builder exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/app-builder` | breadcrumb `Home / Home / Vendor Ecosystem / App Builder` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-COMPLIANCE - Vendor compliance center  `P1`

- **Identity**: screen `SCR-VCE-COMPLIANCE` | family `VCE` | module AI | submodule vce | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Vendor KYC, tax certificates, licenses, insurance, contracts, NDA. Expiry tracking, risk scoring, automatic suspension rules. Per-vendor compliance status.
- **Business objective**: Vendor compliance center exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, VEN
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/compliance` | breadcrumb `Home / Home / Vendor Ecosystem / Compliance` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-TOWER - Vendor marketplace control tower  `P1`

- **Identity**: screen `SCR-VCE-TOWER` | family `VCE` | module AI | submodule vce | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Owner dashboard: total vendors, revenue, GMV, fulfilment mix, settlement risk, vendor SLA violations, commission earnings, marketplace health score, top vendors, top categories, vendor growth, vendor churn. Charts and tables.
- **Business objective**: Vendor marketplace control tower exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/tower` | breadcrumb `Home / Home / Vendor Ecosystem / Tower` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: EnterpriseAnalyticsChart (stacked, abs/percent toggle, table fallback D-83)
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-VCE-POLICY - Vendor policy engine  `P0`

- **Identity**: screen `SCR-VCE-POLICY` | family `VCE` | module AI | submodule vce | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Visual policy builder for vendor rules. Rule examples: IF Vendor Type = Gold THEN Marketplace Fee = 3%; IF Category = Electronics THEN Require Product Approval; IF Return Rate > 20% THEN Suspend Listings; IF Rating < 2.5 THEN Manual Review; IF Vendor Country = Pakistan THEN Enable COD; IF Vendor Plan = Enterprise THEN Enable Customer Chat. Rule list, rule builder, test rule, save.
- **Business objective**: Vendor policy engine exists to make ai operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/vendor-ecosystem/policies` | breadcrumb `Home / Home / Vendor Ecosystem / Policies` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Conversation thread
- **Modals**: Voice confirm (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `assistant`, `ai`, `campaigns`, `domains`, `vendor-ai`
- **Database mapping**: domains - Channels, integrations and AI (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `VENDOR` - 1 screen(s) - module: Vendor

### SCR-VENDOR - Supplier portal  `P2`

- **Identity**: screen `SCR-VENDOR` | family `VENDOR` | module Vendor | submodule vendor | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Assigned purchase orders with lines and terms; confirm quantity or propose alternatives; respond with ETA or shortage; shared stock/sold data only if the business allows; upload invoice or delivery note; status.
- **Business objective**: Supplier portal exists to make vendor operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: VEN
- **Permissions**: per role matrix (13-SECURITY/RBAC.md); field-level masking enforced server-side (D-93)
- **Navigation**: route `/vendor` | breadcrumb `Home / Vendor` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Upload / attachment area
- **Modals**: Settlement approve (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Share | Primary action | `share` | channel picker | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `vendor-products`, `commission-settlements`, `vendor-settlements`, `commissions`, `vendor-commissions`
- **Database mapping**: domains - Vendor Commerce Ecosystem (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `VISIT` - 1 screen(s) - module: Field

### SCR-VISIT - Visit record  `P1`

- **Identity**: screen `SCR-VISIT` | family `VISIT` | module Field | submodule visit | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Check in; customer summary with balance and history; purpose; outcome; notes and photos; order or demand capture; collection entry; next follow-up date; check out with duration; offline-capable.
- **Business objective**: Visit record exists to make field operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Salesperson
- **Permissions**: own route/order data only; field-level masking enforced server-side (D-93)
- **Navigation**: route `/field/visit/{customerId}` | breadcrumb `Home / Field / Visit` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; write drafts queued
- **Components**: Timeline / history list; Online/offline/sync status badge
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `sales-visits`
- **Database mapping**: domains - Sales, returns and orders (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `WARRANTY` - 1 screen(s) - module: Sales

### SCR-WARRANTY - Warranty claims  `P2`

- **Identity**: screen `SCR-WARRANTY` | family `WARRANTY` | module Sales | submodule warranty | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Claim list and detail; part, serial/batch, purchase reference, failure description, photos; status through supplier submission, acceptance, replacement, rejection; linked replacement sale or return; customer communication.
- **Business objective**: Warranty claims exists to make sales operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Manager, Support
- **Permissions**: operational approvals, overrides per policy; support conversations; masked financials; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/sales/warranty` | breadcrumb `Home / Home / Sales / Warranty` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Approval queue with bulk actions
- **Modals**: Claim decision (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Reject | Primary action | `approve` | reason required | append-only audit row |
  | Return | Primary action | `write` | reason + inspection | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: per resource-group register (06-API/Endpoint-Catalog.md)
- **Database mapping**: domains - Returns RMA (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `WEBHOOK` - 1 screen(s) - module: Integrations

### SCR-WEBHOOK - Webhook control centre  `P2`

- **Identity**: screen `SCR-WEBHOOK` | family `WEBHOOK` | module Integrations | submodule webhook | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Endpoints with event subscriptions, secret, filters, pause/resume; test send; delivery log with event id, response, latency, attempts and failure reason; replay; event catalogue browser.
- **Business objective**: Webhook control centre exists to make integrations operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/webhooks` | breadcrumb `Home / Home / Settings / Webhooks` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Table spec**: DataAwareTable | columns per must-contain | sortable, filterable, searchable, saved views, export CSV/XLSX, bulk actions per permission, pagination 25/50/100, virtualized over 500 rows, group-by subtotals where sums matter
- **Modals**: Webhook replay; Delivery detail (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Resume | Primary action | `write` | none | action log |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
  | Replay | Primary action | `admin` | confirm | append-only audit row |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `webhooks`
- **Database mapping**: domains - Sync and continuity (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-SEQ-WEBHOOK; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-SEQ-WEBHOOK` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `WH` - 2 screen(s) - module: Inventory

### SCR-WH-LOC - Warehouses, bins, racks, lots, expiry  `P2`

- **Identity**: screen `SCR-WH-LOC` | family `WH` | module Inventory | submodule wh | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Location hierarchy with capacity; put-away suggestions; lot/batch and serial tracking; expiry list with FEFO hints; move between bins.
- **Business objective**: Warehouses, bins, racks, lots, expiry exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager, Warehouse staff
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/inventory/locations` | breadcrumb `Home / Home / Inventory / Locations` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `vendor-warehouse`, `warehouses`, `accounts`
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-WH-HOME - Warehouse mobile home  `P1`

- **Identity**: screen `SCR-WH-HOME` | family `WH` | module Inventory | submodule wh | priority P1
- **Platform**: Tablet, Mobile (scanner)
- **Purpose**: Today's tasks (receiving, put-away, picks, counts, transfers); scan entry; offline badge; queued work count; large touch targets.
- **Business objective**: Warehouse mobile home exists to make inventory operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Warehouse staff
- **Permissions**: receiving, counts, transfers; no selling; field-level masking enforced server-side (D-93)
- **Navigation**: route `/wh` | breadcrumb `Home / Warehouse` | reachable via shell nav, command palette and global search
- **Layout**: Single column, native-feeling lists, floating expandable bottom tab bar (configurable per PRD-MOB-05).
- **Responsive**: Tablet 768+: two-column where content benefits; Mobile 390-430: single column, 44px+ tap targets; 360px floor without horizontal scroll.
- **Offline**: Offline capture, post online (receiving/counting tolerant of drops)
- **Components**: Scan capture (camera or scanner input); Status badges / chips; Approval queue with bulk actions; Online/offline/sync status badge
- **Forms**: inline create/edit per must-contain; zod + server dual validation; conditional fields shown only when dependency satisfied; tooltips + help text on non-obvious fields; denied fields masked
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `vendor-warehouse`, `warehouses`, `accounts`
- **Database mapping**: domains - Inventory and warehouse (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


## Family `WHITELABEL` - 2 screen(s) - module: Platform

### SCR-WHITELABEL - White-label settings  `P1`

- **Identity**: screen `SCR-WHITELABEL` | family `WHITELABEL` | module Platform | submodule whitelabel | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Logo upload (shell, login, PWA icon, splash screen), favicon upload, brand colour picker (extending theme), email sender domain configuration, PWA name and short name, login screen customisation (background, tagline), theme selection, preview, save, reset to defaults.
- **Business objective**: White-label settings exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/whitelabel` | breadcrumb `Home / Home / Settings / Whitelabel` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Status badges / chips; Upload / attachment area
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Send | Primary action | `write` | confirm recipients | append-only audit row |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `themes`
- **Database mapping**: domains - White label (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-OEM-PACKAGE - OEM package (future)  `P2`

- **Identity**: screen `SCR-OEM-PACKAGE` | family `WHITELABEL` | module Platform | submodule whitelabel | priority P2
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Full OEM configuration: custom domain, custom support contact, custom legal entity, custom terms of service, custom privacy policy. (Future; not shipped in v3.2.)
- **Business objective**: OEM package (future) exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/oem` | breadcrumb `Home / Home / Settings / Oem` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `themes`
- **Database mapping**: domains - White label (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: D-WL; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`
- **Diagrams**: `D-WL` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)


## Family `WORKFLOW` - 3 screen(s) - module: Platform

### SCR-WORKFLOW-BUILDER - Workflow builder  `P0`

- **Identity**: screen `SCR-WORKFLOW-BUILDER` | family `WORKFLOW` | module Platform | submodule workflow | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Visual workflow builder with named steps, responsible role/user per step, transitions with conditions, SLA timers per step, escalation rules, delegation rules, auto-approval rules, multi-level approval support, dynamic approvers (resolved at runtime), conditional routing. Sequential, parallel and conditional patterns. Save, test, activate.
- **Business objective**: Workflow builder exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/workflows/builder` | breadcrumb `Home / Home / Settings / Workflows / Builder` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Approval queue with bulk actions
- **Modals**: Stage editor (full specs: `03-UX/Modal-Catalog.md`)
- **Buttons**:

  | Button | Purpose | Permission | Confirmation | Audit |
  | --- | --- | --- | --- | --- |
  | Approve | Primary action | `approve` | confirmation dialog with reason | append-only audit row |
  | Resolve | Primary action | `write` | decision + note | append-only audit row |
  | Test | Primary action | `write` | none | action log |
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `workflows`
- **Database mapping**: domains - Workflow engine (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-WORKFLOW-RULES - Workflow rules  `P0`

- **Identity**: screen `SCR-WORKFLOW-RULES` | family `WORKFLOW` | module Platform | submodule workflow | priority P0
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Workflow rules: conditions, actions, escalation, delegation. Per-rule configuration.
- **Business objective**: Workflow rules exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner
- **Permissions**: tenant-wide authority inside platform invariants; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/settings/workflows/{workflowId}/rules` | breadcrumb `Home / Home / Settings / Workflows / Rules` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Primary content panel per must-contain spec
- **Modals**: Stage editor (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `workflows`
- **Database mapping**: domains - Workflow engine (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`

### SCR-WORKFLOW-MONITOR - Workflow monitor  `P1`

- **Identity**: screen `SCR-WORKFLOW-MONITOR` | family `WORKFLOW` | module Platform | submodule workflow | priority P1
- **Platform**: Web, Desktop, Tablet
- **Purpose**: Live workflow status across all workflows. Per-workflow status (active/paused/completed), current step, time in step, SLA status, filter by workflow/status/assignee.
- **Business objective**: Workflow monitor exists to make platform operations fast, correct and auditable; the must-contain spec above is the acceptance contract.
- **User roles**: Owner, Manager
- **Permissions**: tenant-wide authority inside platform invariants; operational approvals, overrides per policy; field-level masking enforced server-side (D-93)
- **Navigation**: route `/app/workflows/monitor` | breadcrumb `Home / Home / Workflows / Monitor` | reachable via shell nav, command palette and global search
- **Layout**: Content canvas max 1440px, sidebar navigation (expanded or icon-only, persisted), DataAwareTable primary, contextual action menu, filter rail.
- **Responsive**: Desktop 1440+: full sidebar + table; Tablet 768-1024: icon sidebar, table adapts to card grid under 768; Mobile 390: off-canvas nav + bottom bar, stacked cards; 360px floor without horizontal scroll.
- **Offline**: Read-heavy offline from cache; writes become drafts where policy allows
- **Components**: Filter bar + saved views
- **Modals**: Stage editor (full specs: `03-UX/Modal-Catalog.md`)
- **Filters/search**: quick filters + saved filters where tabular; search respects permission filtering and Urdu/English normalization
- **API mapping**: `workflows`
- **Database mapping**: domains - Workflow engine (tables: `05-DATABASE/Data-Dictionary.md`)
- **Notifications**: events consumed per Event-Catalog; user channels per role matrix (in-app always; WhatsApp/SMS where configured)
- **Workflows/automations**: none specific; approval + notification automations per `11-AUTOMATION/Automation-Rules.md`


---


## 3. Coverage proof

| Metric | Value |
| --- | --- |
| Screens specified | 195 |
| Families | 103 |
| Screens with API mapping resolved to registered groups | see per-block lines |
| Screens with diagrams | POS, GRN, receiving, shell, catalogue, sync, conflict, security families |

The generator printed any family missing from the mapping table at build time; the build
fails governance review if any screen lacks a spec block.


---

## 4. Amendment screens (v4.1.0 - additive; the 195-screen baseline above is frozen)

Two screens join the inventory as amendment additions (AM-02/AM-03). They do not renumber the
frozen baseline; family codes `SAGA` and `CFGTRACE` are new namespaces.

### SCR-CFG-TRACE - Configuration Trace Inspector  `P1 (amendment)` [ARCH-UPDATE]

- **Identity**: screen `SCR-CFG-TRACE` | family `CFGTRACE` | module Platform | submodule config-governance | amendment AM-03 (PRD-TRACE-001..002)
- **Platform**: Web, Desktop (admin surfaces)
- **Purpose**: read-only inspection of any configurable attribute's effective value across all 10 governance scopes - the answer to "which layer hid this field / changed this price?" (ADOPT-06, D-106)
- **Business objective**: convert configuration flexibility from a black box into transparent, auditable logic; cut L2 config-ticket resolution time
- **User roles**: Owner, admin, support-L2 (`config.trace.read`)
- **Permissions**: read-only by construction; masked attributes render as "denied by policy" with the layer name, never the value; every trace query is audited
- **Navigation**: route `/app/settings/config-trace` | breadcrumb Home / Settings / Configuration Trace | also invoked inline from Owner Power Panel fields ("Why is this value X?" affordance)
- **Layout**: single inspector column - search/select attribute path, then the resolution ladder; trace drawer for inline invocation
- **Responsive**: desktop 1440+ two-column (picker + chain); tablet stacked; mobile single column, chain as accordion; 360px floor without horizontal scroll
- **Offline**: online-only (reads live configuration authority); cached read-only traces available for recently inspected paths
- **Components**: attribute picker (SearchableSelect over config paths), 10-layer resolution ladder (presence/absence per scope), winning-layer highlight, provenance panel (reason, set-by, set-at, config version), history toggle, export trace-as-JSON
- **Forms**: none (read-only tool)
- **Modals**: none (inline drawer pattern; full-screen ladder is the surface)
- **Buttons**: Inspect (resolve), Show history, Export JSON - all read-only; no mutation controls exist on this screen
- **Filters/search**: attribute path search; scope filter; recent-traces list per user
- **API mapping**: `GET /config-trace?path={attributePath}`, `GET /config-trace/{attributePath}/history` (amendment endpoints, `Master-API-Specification.md` §4)
- **Database mapping**: configuration rows (all 10 scopes), config versions, audit log (read)
- **Notifications**: none
- **Workflows/automations**: trace usage audit (query-level audit row per AM-03)
- **Diagrams**: `D-CFGTRACE` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)

### SCR-SAGA-MON - Saga Operations Monitor  `P1 (amendment)` [ARCH-UPDATE]

- **Identity**: screen `SCR-SAGA-MON` | family `SAGA` | module Platform | submodule saga-operations | amendment AM-02 (PRD-SAGA-001)
- **Platform**: Web, Desktop (ops + owner surfaces)
- **Purpose**: live view of cross-module saga instances (running / compensating / held) with step-level drill-down, so partial failures are visible and recoverable within minutes (ADOPT-05, D-105)
- **Business objective**: no cross-module inconsistency survives unnoticed; held sagas get human attention with full evidence
- **User roles**: Owner, Manager (`saga.view`); retry/compensate actions additionally `saga.operate` (Owner, admin)
- **Permissions**: list + detail under `saga.view`; `POST retry|compensate` under `saga.operate` with immutable audit; masked fields respect the field-level ledger
- **Navigation**: route `/app/ops/sagas` | breadcrumb Home / Operations / Sagas | linked from Monitoring saga board and SCR-CONFLICT (when a dispute originates inside a saga)
- **Layout**: board by state (running/compensating/held) with age and money sorting; detail drawer with step timeline
- **Responsive**: desktop 1440+ board + drawer; tablet board only; mobile single-column list; 360px floor without horizontal scroll
- **Offline**: online-only (server-authoritative orchestration state)
- **Components**: state board, saga table (type, source doc, ULID, age, current step, attempts), step timeline (per-step state, attempts, last error code), linked-documents panel (ULID trace), action bar (Retry, Compensate) gated by `saga.operate`
- **Table spec**: DataAwareTable - sortable by age/money/type, filterable by state/module/workflow, saved views, export CSV, pagination 25/50/100
- **Forms**: none; actions are confirmations
- **Modals**: MDL-11 Saga Step Detail; retry/compensate confirm with reason (standard grammar, `03-UX/UX-Standards.md` §7)
- **Buttons**: Retry (runs failed step under ADOPT-04 row lock), Compensate (runs compensating action), Open trace (jumps to ULID transaction trace) - each with confirmation + audit
- **Filters/search**: state, workflow type, module, age threshold, source document number; search by ULID or document number
- **API mapping**: `GET /sagas`, `GET /sagas/{sagaId}`, `POST /sagas/{sagaId}/retry`, `POST /sagas/{sagaId}/compensate` (amendment endpoints)
- **Database mapping**: `saga_instances`, `saga_steps` (Data-Dictionary §4); linked documents via ULID
- **Notifications**: saga held alert (owner + ops, immediate); compensating-count baseline alert (Monitoring §3)
- **Workflows/automations**: saga orchestration (Workflow-Engine §2 rows "Saga orchestration", "Saga hold review")
- **Diagrams**: `D-SAGA`, `D-SEQ-SAGA` in `/15-DIAGRAMS/` (mermaid + drawio + svg + png)
