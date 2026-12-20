# Haseeb Autos ERP — Design Tokens & Industry Typography System (Version 1: Pure Tokens & Styling Only — Zero Screens, Zero Layouts, Zero Mock Data)

## Purpose
This self-contained package provides the exact **visual design tokens, 4 skin palettes, 3 experience-theme token sets, WCAG contrast validator, and live Typography Studio** from Haseeb Autos ERP (`v3.3.5-SOT`) with **zero screen components, zero page layouts, and zero UI shells**.

Use this package to recreate the exact visual polish, optical prism surfaces, and brand palettes while designing completely fresh screen flows and information architectures.

---

## Industry-Standard Typography & Small-Screen Readability Guarantees
Benchmarked against **Google Material Design 3**, **Amazon Cloudscape**, **Shopify Polaris**, **Walmart Living Design**, **WhatsApp/Instagram**, and **WordPress Core Admin**:

| Element / Scope | Enforced Standard | Why It Matters |
| :--- | :--- | :--- |
| **Zero Thin Weights (`< 400`)** | Body minimum `400` (desktop light), **`450`** (dark mode & mobile `<768px`), **`500`** on micro-labels (`12–13px`) | Eliminates spindly, low-contrast text on mobile OLED/LCD screens and dark backgrounds. |
| **Mobile Base Body (`< 768px`)** | **`16px–18px`** (`--type-body-mobile`, default `16.5px`, hard clamp floor `16px` even in Compact preset) | Guarantees effortless arm-length legibility on phones and tablets. |
| **Mobile Form Controls** | **`>= 16px`** on `input`, `select`, `textarea` | Prevents iOS Safari / WebView from auto-zooming the viewport on tap. |
| **Desktop Base Body (`1440px+`)** | **`14px–16.5px`** (`--type-body-desktop`, default `15px`, hard floor `14px`) | Matches Shopify Polaris & Material M3 enterprise workspace standards. |
| **Enterprise Data Table Cells** | **`13px–15px`** desktop (`14px+` mobile card-stack) + `font-variant-numeric: tabular-nums` | Matches Amazon Cloudscape & Polaris high-density financial/inventory grid scanning. |
| **Minimum Readable Floor** | **`12px`** desktop (`12.5px` default) / **`13px`** mobile (`--type-min-floor`) | Blocks unreadable `9px`/`10px`/`11px` micro-text across all modules and dialogs. |
| **Urdu Nastaliq (`RTL`)** | `--type-urdu-scale: 1.12`, `--type-urdu-lh: 2.15` | Prevents Nastaliq ascenders/descenders from clipping inside buttons, inputs, or rows. |

---

## Two Individual Versions Provided
1. **`v1-pure-tokens-only/`** (also downloadable as `Haseeb-Autos-ERP-Design-Tokens-v1-Pure-Tokens.zip` via `/api/exports/design-tokens-v1`):
   - Contains **only** pure design tokens (`tokens.json`, `theme.css`, `nextgen.css`, `tokens.ts`, `packages/tokens/*`, `typographyStudio.ts`, `css/index.css`, `themePacks.ts`, and `DESIGN_PRINCIPLES.md`).
   - **Zero** screen components, **zero** layouts, **zero** mock data.
2. **`v2-tokens-with-mock-data/`** (also downloadable as `Haseeb-Autos-ERP-Design-Tokens-v2-Tokens-And-Mock-Data.zip` via `/api/exports/design-tokens-v2`):
   - Everything in Version 1 **plus** the complete relational ERP mock/seed dataset (`mock-data/seed.ts`, `types.ts`, `knowledgeGraph.ts`, `pricing.ts`, `inventory.ts`, `currency.ts`, `platformGovernance.ts`, `security.ts`, `ownerPowerPanel.ts`).
   - **Zero** screen components and **zero** page layouts — so you can bind real relational automotive spare-parts data (branches, warehouses, multi-UOM products, vehicle fitment, customers, suppliers, invoices, POs, GRNs, khata ledgers) directly to your new screens and flows.
