# 01 — W3C DTCG `2025.10` Token Architecture, 4 Shells × 12 WCAG-Verified Skins & White-Label Engine (`v5.0.4`)

> **Runnable Package:** `DESIGN-TOKENS/` (`tokens.dtcg.json`, `tokens.css`, `tokens.ts`, `skins/*.json`, `contrast-verify.mjs`) — ready to mount straight into `packages/tokens/` in Phase P1.

---

## 1. Three-Tier Semantic Token Architecture (W3C DTCG `2025.10` + Tailwind v4 `@theme inline`)

1. **Tier 1 — Reference Primitives (Inside `skins/*.json` & `tokens.dtcg.json`):** Verified sRGB hex & RGB triplets (`"r g b"` so Tailwind v4 opacity utilities like `bg-primary/15` work at runtime without regenerating CSS!).
2. **Tier 2 — Semantic Roles (The ONLY variables components may use):**
   * **Surfaces:** `--hbc-bg` (outer canvas), `--hbc-surface` (cards/modals/sheets), `--hbc-surface-2` (subtle stripes, hover fills, secondary wells).
   * **Borders:** `--hbc-border-soft` (hairlines), `--hbc-border` (controls/inputs/high-contrast `>=3.0:1` UI boundaries).
   * **Ink / Text:** `--hbc-text` (primary `>=7:1` target), `--hbc-text-secondary` (body/subtitles `>=4.5:1`), `--hbc-muted` (metadata/placeholders `>=4.5:1`).
   * **Brand & Interactive:** `--hbc-primary`, `--hbc-primary-hover`, `--hbc-on-primary`, `--hbc-accent`.
   * **Semantic Status (Universal Everywhere):** `--hbc-success` (In-Stock / Paid / Cleared), `--hbc-warning` (Low Stock / Pending / Offline Queued), `--hbc-danger` (Out of Stock / Overdue / Error / Credit Block), `--hbc-info` (On-Order / Syncing / AI Assist).
3. **Tier 3 — Shell, Typography, Motion & Safe-Area Tokens:**
   * Geometry: `--hbc-radius-card`, `--hbc-radius-control`, `--hbc-row-h`, `--hbc-tap`, `--hbc-rail-w`, `--hbc-shadow-card`, `--hbc-shadow-elevated`.
   * Typography: `--hbc-type-body`, `--hbc-type-table`, `--hbc-type-label`, `--hbc-type-micro`, `--hbc-font-weight-body`, `--hbc-urdu-scale`, `--hbc-urdu-lh`.
   * Safe Areas: `--hbc-safe-top`, `--hbc-safe-bottom`, `--hbc-safe-left`, `--hbc-safe-right` (`env(safe-area-inset-*)`).
   * **Zero Literal Colors Rule:** ESLint/Stylelint CI rule bans raw `#hex`, `rgb()`, or `hsl()` literals inside component TSX/CSS files.

---

## 2. Canonical 12-Skin Registry (288/288 WCAG 2.2 AA Contrast Pairs Verified!)

Every skin ships as a standalone JSON file in `DESIGN-TOKENS/skins/{id}.json` passing `node DESIGN-TOKENS/contrast-verify.mjs` (`>=4.5:1` text/muted/primary/status on surface & canvas, `>=3.0:1` border on surface in BOTH Light & Dark modes):

| # | Skin ID | Group | Accurate Display Name | Light Canvas / Primary / Accent | Dark Canvas / Primary / Accent |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | `hbc-core-slate` *(Default)* | Flagship `-HBC-` | **HBC Core Slate** | `#F1F5F9` / `#1D4ED8` / `#0369A1` | `#0B1120` / `#60A5FA` / `#38BDF8` |
| **2** | `hbc-auto-carbon` | Flagship `-HBC-` | **HBC Auto Carbon** | `#F4F4F5` / `#BE123C` / `#C2410C` | `#09090B` / `#FB7185` / `#FB923C` |
| **3** | `hbc-bazaar-gold` | Flagship `-HBC-` | **HBC Bazaar Gold** | `#FAF7F2` / `#0369A1` / `#B45309` | `#12100E` / `#38BDF8` / `#FBBF24` |
| **4** | `hbc-aurora-ai` | Flagship `-HBC-` | **HBC Aurora AI** | `#F5F3FF` / `#6D28D9` / `#047857` | `#0F0D1A` / `#A78BFA` / `#34D399` |
| **5** | `hbc-emerald-ledger` | Flagship `-HBC-` | **HBC Emerald Ledger** | `#F2F6F4` / `#047857` / `#0369A1` | `#071410` / `#34D399` / `#38BDF8` |
| **6** | `hbc-industrial-steel` | Flagship `-HBC-` | **HBC Industrial Steel** | `#EEF2F6` / `#0F4C81` / `#B45309` | `#0A1017` / `#38BDF8` / `#FBBF24` |
| **7** | `hbc-midnight-pro` | Flagship `-HBC-` | **HBC Midnight Pro** | `#EFF3F8` / `#1E3A8A` / `#0E7490` | `#060913` / `#60A5FA` / `#22D3EE` |
| **8** | `hbc-minimal-paper` | Flagship `-HBC-` | **HBC Minimal Paper** | `#FAFAFA` / `#171717` / `#1D4ED8` | `#0A0A0A` / `#F5F5F5` / `#60A5FA` |
| **9** | `hbc-atlas` | Enterprise Preserved | **Atlas Daylight Garage** | `#EDEAE2` / `#1D4ED8` / `#C2410C` | `#0B1120` / `#60A5FA` / `#FB923C` |
| **10** | `hbc-classic-pro` | Enterprise Preserved | **Classic Pro Slate & Indigo** | `#F5F7FA` / `#4338CA` / `#047857` | `#0A0E16` / `#818CF8` / `#34D399` |
| **11** | `hbc-bazaar` | Enterprise Preserved | **Bazaar Marigold & Peacock** | `#FFFBF5` / `#0369A1` / `#C2410C` | `#110E1A` / `#38BDF8` / `#FB923C` |
| **12** | `hbc-aurora` | Enterprise Preserved | **Aurora Emerald & Brass** | `#F2F6F4` / `#047857` / `#B45309` | `#081310` / `#34D399` / `#FBBF24` |

---

## 3. White-Label Brandability & Live Typography Studio (Zero Developer Dependency)

* **Multi-Tenant White-Labeling:** Tenants configure Logo (Light/Dark SVG/PNG), Favicon, App Title, PWA Manifest Name/Theme Color, Custom Domain, Email Sender Domain, Default Shell, Default Skin, and Custom Brand Primary/Accent Hex directly inside `SCR-THEMES-SHELLS`.
* **Automatic Contrast Protection:** When an Owner enters a custom brand hex, the live contrast guard auto-adjusts lightness for Light & Dark modes until both `primary on surface >= 4.5:1` and `onPrimary on primary >= 4.5:1` pass — warning clearly before publishing.
* **Live Typography & Readability Studio:** Exposes sliders for Desktop Body (`14–18px`), Mobile Body (`16–20px`), Table Cells (`13–16px`), Urdu Scale (`1.05–1.30`), Urdu Line-Height (`1.9–2.4`), and Dark-Mode Weight Lift (`450`) — enforced by `clampTypographyFloors()` so no setting can ever violate legibility floors. Supports 1-click JSON Export/Import across branches.
