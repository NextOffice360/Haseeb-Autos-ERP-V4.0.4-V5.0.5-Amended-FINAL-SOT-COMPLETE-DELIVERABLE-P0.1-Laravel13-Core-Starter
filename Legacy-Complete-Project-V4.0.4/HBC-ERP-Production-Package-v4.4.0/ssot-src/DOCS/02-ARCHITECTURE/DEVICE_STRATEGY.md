# Document Metadata
Document ID: DOC-ARC-007
Title: Platform Routing, Apps (/apps/*) & Adaptive Multi-Device Strategy
Category: Architecture & Technical Alignment
Owner: Principal Frontend & Mobile Architect
Status: Active
Version: 4.0.0
Created Date: 2026-04-12
Last Updated: 2026-04-12
Related Documents: DOC-ADR-003, DOC-ADR-006, DOC-ADR-007, DOC-ADR-008, DOC-ADR-009, DOC-UX-005
Source Documents: /DOCS/03-ADR/ADR-003.md, /DOCS/03-ADR/ADR-008.md, /DOCS/03-ADR/ADR-009.md

---

# Platform Routing, Apps (`/apps/*`) & Adaptive Multi-Device Strategy

## 1. Platform-Driven Routing Topology (`ADR-003`, `ADR-008`)

Routing is structured around the **entire Platform Composition Architecture**, supporting both screen-optimized workspaces and independent business applications:

```text
/app/*   (or /erp/*)  → Main ERP Workspace Shell (/app/dashboard, /app/inventory, /app/sales)
/apps/*               → Independent Business Applications (/apps/shop, /apps/warehouse, /apps/field-sales, /apps/crm, /apps/manufacturing, /apps/fleet, /apps/pos, /apps/delivery, /apps/marketplace)
/admin/*              → Platform & Tenant Governance Console (/admin, /admin/users, /admin/roles, /admin/themes, /admin/settings)
/pos/*                → Dedicated Counter POS & Cashier Terminal (/pos, /pos/register, /pos/shifts)
/m/*                  → Dedicated Mobile ERP (/m/dashboard, /m/orders, /m/customers, /m/profile, /m/inventory, /m/sales, /m/delivery, /m/warehouse, /m/settings) + B2B Storefront (/m/shop)
```

> **Canonical URL Standard (`ADR-003` v5.0)**: All surfaces use clean Browser History API URLs (`/app/*`, `/apps/*`, `/admin/*`, `/pos/*`, `/m/*`) everywhere; legacy `#/...` bookmarks auto-upgrade via `history.replaceState`.

---

## 2. Separation of Platform Concerns (`ADR-008`, `ADR-009`)

| Layer | Role in Platform Architecture | Canonical Examples |
| :--- | :--- | :--- |
| **Apps (`/apps/*`)** | Independent, runnable business applications that consume Modules. | `Shop`, `Warehouse`, `Field Sales`, `CRM`, `Manufacturing`, `Fleet`, `POS`, `Delivery`, `Marketplace` |
| **Modules** | Domain capabilities & business rules consumed by Apps. | `Inventory`, `Sales`, `Purchasing`, `Finance`, `Pricing`, `Tax`, `Accounting`, `Customers`, `Suppliers`, `HR`, `CRM` |
| **Plugins** | Installable/enableable integrations & extensions. | `Stripe`, `EasyPaisa`, `JazzCash`, `WhatsApp`, `SMS Gateway`, `Google Maps`, `AI Provider` |
| **Themes** | Installable experience, layout, navigation & workspace layers. | `Executive ERP Theme`, `Operations Theme`, `Retail Theme`, `Auto Parts Wholesale Theme`, `Manufacturing Theme`, `Service Center Theme`, `Marketplace Theme`, `Franchise Theme` |
| **Skins** | Visual appearance & brand presets only (colors, fonts, radius, shadows, logos). | `Corporate Blue`, `Automotive Red`, `Modern Green`, `Luxury Violet`, `Dark Mode`, `Light Mode`, `OEM Branding` |
| **Templates** | Independently installable document print/export layouts. | `Invoice Template`, `Quotation Template`, `Receipt Template`, `POS Slip Template`, `Label Template`, `Purchase Order Template` |

---

## 3. Five-Mode Adaptive & Admin-Configurable Device Experience (`ADR-008`)

1. **Desktop Mode (`/app/*`, `/erp/*`, `/apps/*`)**: High-density multi-column ERP and App workspace.
2. **Mobile Mode (`/m/*`)**: Complete dedicated Mobile ERP experience (`/m/dashboard`, `/m/orders`, `/m/inventory`, `/m/sales`, `/m/delivery`, `/m/warehouse`, `/m/customers`, `/m/profile`, `/m/settings`) and `/m/shop`.
3. **Tablet Mode (Selectable)**: User-selectable and admin-defaulted touch experience across `/app/*`, `/apps/*`, `/m/*`, or `/pos/*`.
4. **Kiosk Mode (Dedicated)**: Full-screen aisle ordering and price-check station (`/m/shop?mode=kiosk` or `/pos/kiosk`).
5. **POS Mode (Dedicated)**: Counter touch register (`/pos/*` or `/apps/pos`).

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-12` | Principal Frontend Architect | Initial device strategy in `DOCS/02-ARCHITECTURE/DEVICE_STRATEGY.md`. |
| `3.0.0` | `2026-04-12` | Principal Frontend Architect | Added Production Thinking Rule and `ADR-008` 5-mode Device Experience Strategy. |
| `4.0.0` | `2026-04-12` | Principal Frontend Architect | Added `/apps/*` and `/erp/*` routing topology and `Apps ≠ Modules ≠ Plugins ≠ Themes ≠ Skins ≠ Templates` matrix (`ADR-009`). |
