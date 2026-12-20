# Document Metadata
Document ID: DOC-PRD-001
Title: Multi-Horizon Product Evolution Roadmap (Horizons 1–4)
Category: Product Strategy & Roadmap
Owner: Chief Product Officer / Platform Architect
Status: Active
Version: 2.3.0
Created Date: 2026-04-05
Last Updated: 2026-12-04
Related Documents: DOC-PRD-002, DOC-PRD-003, DOC-ARC-006, DOC-GOV-001

---

# Multi-Horizon Product Evolution Roadmap (Horizons 1–4)

## 1. Four-Horizon Strategic Evolution

| Horizon | Target Window | Strategic Theme | Core Deliverables & Milestones | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Horizon 1: Interactive UX & Workflow Validation Prototype** | Q2 2026 | End-to-End Multi-Surface ERP & B2B Portal Validation | - Canonical route structure (`/app/*`, `/admin/*`, `/pos/*`, `/m/*`, `/m/shop`)<br>- 3-tier UOM engine (`Unit`/`Pack`/`Carton`) & FEFO batch engine<br>- Multi-format Print Studio (80mm Thermal, A4, Labels)<br>- RBAC field visibility masking & Multi-tenant switcher (`TENANT-001`..`004`) | **100% Complete** |
| **Horizon 1.5: `v3.3.5-SOT` Modernization, Owner Power Panel & Deep Workflows (`RAW-21`–`RAW-24`)** | Q4 2026 | Zero-Regression Modernization (`HaseebAutos-ERP-ENT-V3.3.5-Gemini`) | - `HBC Branded Enterprise` 6 single-plane context-aware screens + `HbcContextDock` + Live Typography Studio (`11.5px` floor)<br>- 10-Scope Owner Power Panel + Custom Fields (`6` types) + Symmetric Server RBAC/ABAC Masking<br>- `src/lib/dismiss.ts` LIFO Stack, Audio Studio, Chrome Tabs, `<BrandIcons />`, Contextual Action Menus & Staged `ContextualAiModal`<br>- Enterprise `DataAwareTable` (`v9`), 8-Cart POS + `QTY*CODE` + `MultiCustomerInvoiceModal`, Reverse Pricing (10 channels), Interactive BI + `D-83` Toggle<br>- Configurable Native Expandable Floating Bottom Tab Bar (`D-96`) preserving Classic Fixed Bar, PWA Safe-Update Guard (`registerType: 'prompt'`), and Downloadable Offline Demo ZIP (`/api/demo/download`) | **100% Complete & Verified (`127/127` tests)** |
| **Horizon 2: Production PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` Cutover (`P4`–`P6`)** | Q1 2027 | Profile 1 Shared Hosting (`20i/StackCP`) / Profile 2 VPS Docker Compose Launch | - Cut over `/api/v1/*` (`OpenAPI 3.1.0`, `598` ops) from `server.ts` preview simulator to root Laravel `13.x` (`/app/Modules/*`) + MariaDB `10.11.19` (3-engine CI portable)<br>- Activate Sanctum cookie SPA auth (`D-15`), `business_id` RBAC scoping, Pest `4` suite, and optional Google Apps Script fallback (`D-33`)<br>- Enable Redis + Horizon (incl. scheduled agent jobs), Meilisearch + Scout, Reverb, and complete granular `NEEDS ENHANCEMENT` extensions (`file`/`image`/`calculated` custom fields, custom audio track upload, AI Translation Memory diff UI) | **15-Module Scaffold Ready** |
| **Horizon 3: Commercial Multi-Tenant SaaS & Fiscal Automation** | Q2 2027 | Automated Tenant Onboarding & Live Fiscal Gateways | - Stripe/Tap SaaS billing & automated tenant provisioning<br>- Live FBR / regional e-invoicing cryptographic clearance<br>- Custom tenant domains (`erp.wholesaler.com`) | **Planned** |
| **Horizon 4: Predictive Supply Chain & Autonomous Warehouse** | Q3–Q4 2027 | Demand Forecasting & Hardware IoT Integration | - Automated PO replenishment from seasonal velocity & FEFO expiry risk<br>- Native WebUSB/Bluetooth ESC-POS thermal printing & ring-scanner HID workflows | **Future Backlog** |

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-04-05` | Chief Product Officer | Initial product roadmap in `PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`. |
| `2.0.0` | `2026-04-12` | Chief Product Officer | Consolidated into `DOCS/08-PRODUCT/PRODUCT_ROADMAP.md`. |
| `2.1.0` | `2026-11-21` | Principal Architect | Reconciled Horizon 2 with `/PRDs/FINAL-UPDATED-PRDs/` (`v3.2-SOT`: PHP `8.4`, Laravel `13.x`, MariaDB `10.11.19` + 3-engine CI portability, Sanctum cookie SPA auth, Profile 1 vs Profile 2, and `D-33` Continuity Fallback). |
| `2.2.0` | `2026-12-02` | Principal Architect | Added Horizon 1.5 (`v3.3.5-SOT` Product Modernization, Owner Power Panel & Deep Workflows). |
| `2.3.0` | `2026-12-04` | Principal Full-Stack Architect | Marked Horizon 1.5 Complete & Verified (`127/127` tests, including `RAW-22` Typography Studio/single-plane HBC screens, `RAW-23` Expandable Mobile Bottom Bar, and `RAW-24` Static Demo ZIP & PRD sync) and mapped granular `NEEDS ENHANCEMENT` items to Horizon 2. |
