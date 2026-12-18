# 03 — External Frontend, Theme & Plugin Developer Handoff Contract (`v5.0-FINAL-SOT`)

**Purpose:** Hand this exact contract + `07-POLYGLOT-BOILERPLATES/04-frontend-theme-plugin-kit/` to ANY external frontend developer, UI agency, theme author, or plugin developer so what they deliver **drops straight into Haseeb Autos ERP Admin Panel and works immediately with ZERO core code modifications**.

---

## 1. Theme Developer Contract (CSS-Token-Only Plug-and-Play Themes)

### 1.1 Hard Rules for Theme Authors
1. **Zero Business Logic / Zero JS Overrides:** A Theme Package contains ONLY `theme.json`, `tokens.css`, optional webfont files (self-hosted `.woff2`), and preview thumbnails. It NEVER edits React components, routes, or API calls.
2. **Must Support Both Light & Dark + Urdu RTL:** Every theme MUST declare both `light` and `dark` token maps passing **WCAG 2.2 AA (`>= 4.5:1` text contrast)** and test cleanly with `dir="rtl"` (`Noto Nastaliq Urdu` / `Noto Sans Arabic` fallback) + `<BdiCode>` LTR isolation.
3. **Typography Safety Floors (`D-99`):** `--hbc-font-size-body-mobile >= 16px`, `--hbc-font-size-input-mobile >= 16px`, `--hbc-font-size-body-desktop >= 14px`, `--hbc-font-weight-body >= 450` on mobile/dark.

### 1.2 Required Package Structure (`themes/your-theme-slug/`)
```text
your-theme-slug/
├── theme.json          # Validated against contracts/manifests/theme.schema.json
├── tokens.css          # All required --hbc-* semantic CSS custom properties
├── preview-light.png   # 800x500 Admin Theme Studio preview
└── preview-dark.png    # 800x500 Admin Theme Studio preview
```

### 1.3 Mandatory Semantic Token Variables (`tokens.css`)
`--hbc-bg-canvas`, `--hbc-bg-surface`, `--hbc-bg-elevated`, `--hbc-bg-subtle`, `--hbc-border-default`, `--hbc-border-strong`, `--hbc-text-primary`, `--hbc-text-secondary`, `--hbc-text-muted`, `--hbc-accent-primary`, `--hbc-accent-hover`, `--hbc-accent-foreground`, `--hbc-status-success`, `--hbc-status-warning`, `--hbc-status-danger`, `--hbc-status-info`, `--hbc-radius-sm`, `--hbc-radius-md`, `--hbc-radius-lg`, `--hbc-shadow-popover`, `--hbc-shadow-modal`, `--hbc-font-sans`, `--hbc-font-urdu`, `--hbc-font-mono`.

---

## 2. Frontend App & Screen Developer Contract (Zero Core Drift)

Any developer building a new screen, surface, or standalone frontend app (`WEB-*`, `APP-*`, `PORTAL-*`) MUST obey:
1. **API Layer:** Import typed hooks exclusively from `packages/api-client/` (generated from `contracts/openapi/openapi-v1.yaml` via `@hey-api/openapi-ts`). Hand-written `fetch()` calls with guessed payloads are banned.
2. **UI Primitives:**
   * Dropdowns: ALWAYS `<SearchableSelect />` (zero native HTML `<select>`).
   * Tables: ALWAYS `<DataAwareTable />` (`packages/data-grid` / TanStack Table v9).
   * Overlays/Forms: ALWAYS `<CrudModal />` / `<SwipeableBottomSheet />` registered in `useDismissLayer` with real Dexie `autoDraftKey` enabled.
   * Secondary Settings: ALWAYS behind `<ScreenSettingsGearModal />` with instant Auto-Save.
   * Right-Click: Register row/card/block actions via `useRightClickMenu(entityType, record)`.
   * IDs/Codes/Phones: ALWAYS wrap in `<BdiCode copyable />` and `<ContactQuickBar />`.
   * Strings: ALWAYS `t('module.key')` via `packages/i18n` — zero literal English/Urdu strings in TSX.
3. **Permissions:** Check capabilities via `useAccessPolicy()` (`packages/permissions`) mirroring server-side Pure-JSON RBAC; never assume frontend hiding replaces backend masking.

---

## 3. Plugin & Addon Developer Contract (`plugin.json` — Standalone + Embedded)

Every installable plugin (including our own `plugin-agent-studio`, `plugin-pakistan-fbr-tax`, `plugin-daraz-connector`, or future HR/Payroll/3rd-party addons) ships a declarative `plugin.json`:
* Declares `plugin_slug`, `version`, `trust_tier` (`OFFICIAL` | `VERIFIED` | `UNVERIFIED`), `required_scopes[]`, `ui_slots[]` (e.g., `sidebar.nav`, `product.detail.tab`, `dashboard.widget`, `right_click.product`, `settings.gear.section`), `settings_schema` (JSON Schema auto-rendered in Admin Power Panel), `events_subscribed[]`, `mcp_tools[]` (declarative schema + service handler), and optional `dexie_tables[]` strictly prefixed `plg_{slug}_*`.
* **Security Law (`PRD-PLS` / `E-07`):** `UNVERIFIED` plugins are strictly **read-only** (zero write scopes for first 12 months), run UI slots exclusively inside sandboxed iframes (`sandbox="allow-scripts"` without `allow-same-origin`), and NEVER run `eval()` or mutate core database tables directly.
* **Non-Destructive Lifecycle (`D-103`):** Disabling or uninstalling a plugin revokes its routes, UI slots, API token, and MCP tools cleanly while preserving 100% of historical accounting and transaction data.
