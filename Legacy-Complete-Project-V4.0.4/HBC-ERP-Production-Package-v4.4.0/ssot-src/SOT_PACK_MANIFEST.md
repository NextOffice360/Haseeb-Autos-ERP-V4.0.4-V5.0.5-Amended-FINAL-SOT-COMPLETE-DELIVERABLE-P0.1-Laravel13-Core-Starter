# Haseeb Autos ERP — Clean Aligned Source-of-Truth (SOT) & Design Tokens Package (`v3.3.5-SOT`)

- **Package Name**: `Haseeb-Autos-ERP-SOT-v3.3.5`
- **Generated**: `2026-12-11` (v2.0.0 — Stage-4 Freeze, Stage-5 Expert Alignment & SPEC-PACKAGE reconciliation)
- **Baseline**: `v3.2-SOT` (`184` core reqs, `362` features, `195` screens, `179` tables, `598` API ops, `D-01`–`D-92`) + `v3.3.5-SOT` Owner Modernization Addenda (`PRD-OPP-001`..`PRD-DEMO-009`, `D-93`–`D-98`, `RAW-21`–`RAW-28`) + Stage-4 Master SOT Freeze (`FRZ-01`–`FRZ-31`, `ADR-010`–`ADR-025`) + Stage-5 Expert Alignment (PRD-DEV/ISL/UXV/PLS-001 supplements) + `SPEC-PACKAGE/` (8 implementation-ready artifacts + alignment register + full schema inventory)
- **Total Curated Files**: `176` (including this manifest)
- **Clean Scope**: Contains only active, aligned Source-of-Truth governance files, PRDs, 10-pillar documentation, and two screen-free `DESIGN-TOKENS/` packages (`v1-pure-tokens-only` and `v2-tokens-with-mock-data`) — zero archived history, zero superseded drafts, and zero broken archive cross-references.

---

## Included Design Token Packages (`DESIGN-TOKENS/`)

1. **`DESIGN-TOKENS/v1-pure-tokens-only/`** (Individual standalone ZIP: `exports/Haseeb-Autos-ERP-Design-Tokens-v1-Pure-Tokens.zip` · Route: `GET /api/exports/design-tokens-v1`):
   - Pure token engine (`packages/tokens/*`), global CSS variables & small-screen readability guards (`css/index.css`), Live Typography Studio (`typography/typographyStudio.ts` enforcing `16px+` mobile body, `14px+` desktop body, `450+` mobile/dark weights, zero `<400` thin weights), 4 Visual Skins (`hbc-atlas`, `hbc-aurora`, `hbc-bazaar`, `hbc-classic-pro`), and 3 Experience Theme token definitions (`hbc-branded-enterprise`, `nextgen-enterprise`, `enterprise-classic`).
   - **Zero screen components, zero layouts, zero mock data.**
2. **`DESIGN-TOKENS/v2-tokens-with-mock-data/`** (Individual standalone ZIP: `exports/Haseeb-Autos-ERP-Design-Tokens-v2-Tokens-And-Mock-Data.zip` · Route: `GET /api/exports/design-tokens-v2`):
   - Everything in Version 1 **plus** the complete relational ERP seed dataset and pure domain helpers (`mock-data/seed.ts`, `types.ts`, `knowledgeGraph.ts`, `pricing.ts`, `inventory.ts`, `currency.ts`, `platformGovernance.ts`, `security.ts`, `ownerPowerPanel.ts`).
   - **Zero screen components and zero page layouts.**

---

## Recommended Reading Order for Starting a New Project

1. `ROOT-GOVERNANCE/AGENTS.md` & `ROOT-GOVERNANCE/DECISION_HIERARCHY.md` — Onboarding protocol & authority rules.
2. `ROOT-GOVERNANCE/PROJECT_STATUS.md` — Verified current build/test health (`127/127` unit tests) and exact production cutover boundaries.
3. `PRDs/FINAL-UPDATED-PRDs/README.md` + `01-Master-PRD` through `04-Implementation-Specification` — Authoritative product, backend, frontend, and acceptance specs.
| 1 | SOT PRDs / Stage-5 Supplements | `PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/README.md` | `v3.3.5-SOT-Stage5` | `2026-12-11` | 2 KB |
| 2 | SOT PRDs / Stage-5 Supplements | `PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/Haseeb Autos ERP - 05-Device-Capability-Hybrid-AI-Governor-PRD-v3.3.5-SOT-Stage5.md` | `v3.3.5-SOT-Stage5` | `2026-12-11` | 6 KB |
| 3 | SOT PRDs / Stage-5 Supplements | `PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/Haseeb Autos ERP - 06-Integration-Safety-Layer-PRD-v3.3.5-SOT-Stage5.md` | `v3.3.5-SOT-Stage5` | `2026-12-11` | 6 KB |
| 4 | SOT PRDs / Stage-5 Supplements | `PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/Haseeb Autos ERP - 07-Progressive-Disclosure-Voice-Capture-PRD-v3.3.5-SOT-Stage5.md` | `v3.3.5-SOT-Stage5` | `2026-12-11` | 5 KB |
| 5 | SOT PRDs / Stage-5 Supplements | `PRDs/FINAL-UPDATED-PRDs/05-Stage5-Expert-Alignment/Haseeb Autos ERP - 08-Plugin-Security-Standards-PRD-v3.3.5-SOT-Stage5.md` | `v3.3.5-SOT-Stage5` | `2026-12-11` | 4 KB |
4. `DESIGN-TOKENS/README.md` & `DOCS/07-UX-UI/DESIGN_PRINCIPLES.md` — Pure tokens, industry-standard typography floors (Google M3, Amazon Cloudscape, Shopify Polaris, Walmart, WhatsApp/Instagram, WordPress), and V1/V2 token bundles.
5. `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md`, `FEATURE_REGISTRY.md`, `REQUIREMENTS_TRACEABILITY.md`, and `GAP_ANALYSIS.md` — Complete verified scope plus honest `NEEDS ENHANCEMENT` / `PLANNED` list.
6. `DOCS/06-WORKLOGS/RAW_INPUT_LOG.md` — Verbatim Owner directives (`RAW-21`–`RAW-24`).

---

## Complete Tracked File Inventory

| # | Group | Relative Path Inside Package | Version | Last Updated | Size |
| :---: | :--- | :--- | :---: | :---: | :---: |
| 6 | Root Governance | `ROOT-GOVERNANCE/README.md` | `6.0.0` | `2026-11-21` | 13 KB |
| 7 | Root Governance | `ROOT-GOVERNANCE/PROJECT_STATUS.md` | `6.8.0` | `2026-12-11` | 21 KB |
| 8 | Root Governance | `ROOT-GOVERNANCE/AGENTS.md` | `7.0.0` | `2026-11-21` | 11 KB |
| 9 | Root Governance | `ROOT-GOVERNANCE/AI_RULES.md` | `7.0.0` | `2026-11-21` | 7 KB |
| 10 | Root Governance | `ROOT-GOVERNANCE/DECISION_HIERARCHY.md` | `6.1.0` | `2026-12-11` | 6 KB |
| 11 | Root Governance | `ROOT-GOVERNANCE/VISION.md` | `6.0.0` | `2026-11-21` | 7 KB |
| 12 | Root Governance | `ROOT-GOVERNANCE/CLAUDE.md` | `6.0.0` | `2026-11-21` | 9 KB |
| 13 | Root Governance | `ROOT-GOVERNANCE/COPILOT.md` | `6.0.0` | `2026-11-21` | 6 KB |
| 14 | SOT PRDs | `PRDs/FINAL-UPDATED-PRDs/README.md` | `v3.3.5-SOT` | `2026-12-04` | 5 KB |
| 15 | SOT PRDs | `PRDs/FINAL-UPDATED-PRDs/01-Master-PRD/Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md` | `v3.3.5-SOT` | `2026-12-04` | 452 KB |
| 16 | SOT PRDs | `PRDs/FINAL-UPDATED-PRDs/02-Backend-PRD/Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md` | `v3.3.5-SOT` | `2026-12-04` | 194 KB |
| 17 | SOT PRDs | `PRDs/FINAL-UPDATED-PRDs/03-Frontend-PRD/Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md` | `v3.3.5-SOT` | `2026-12-04` | 266 KB |
| 18 | SOT PRDs | `PRDs/FINAL-UPDATED-PRDs/04-Implementation-Specification/Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md` | `v3.3.5-SOT` | `2026-12-04` | 111 KB |
| 19 | DOCS / 00-INDEX | `DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md` | `3.8.0` | `2026-12-04` | 15 KB |
| 20 | DOCS / 00-INDEX | `DOCS/00-INDEX/DOCUMENT_REGISTRY.md` | `6.3.0` | `2026-12-11` | 10 KB |
| 21 | DOCS / 00-INDEX | `DOCS/00-INDEX/DOCUMENT_MAP.md` | `3.7.0` | `2026-12-11` | 9 KB |
| 22 | DOCS / 01-GOVERNANCE | `DOCS/01-GOVERNANCE/PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md` | `3.6.0` | `2026-11-15` | 11 KB |
| 23 | DOCS / 01-GOVERNANCE | `DOCS/01-GOVERNANCE/PROJECT_GOVERNANCE.md` | `3.7.0` | `2026-11-21` | 4 KB |
| 24 | DOCS / 01-GOVERNANCE | `DOCS/01-GOVERNANCE/REQUIREMENTS_GOVERNANCE.md` | `3.1.0` | `2026-11-21` | 4 KB |
| 25 | DOCS / 01-GOVERNANCE | `DOCS/01-GOVERNANCE/DOCUMENTATION_STANDARDS.md` | `3.6.0` | `2026-11-15` | 4 KB |
| 26 | DOCS / 01-GOVERNANCE | `DOCS/01-GOVERNANCE/SHOP_SURFACE_BOUNDARIES.md` | `3.6.0` | `2026-11-15` | 7 KB |
| 27 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/ARCHITECTURE_COMPLIANCE_MASTER.md` | `3.7.0` | `2026-11-21` | 9 KB |
| 28 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/ARCHITECTURE_DECISION_LOG.md` | `3.7.0` | `2026-11-21` | 6 KB |
| 29 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/DEPLOYMENT_STRATEGY.md` | `4.0.0` | `2026-11-21` | 6 KB |
| 30 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/DEVICE_STRATEGY.md` | `4.0.0` | `2026-04-12` | 4 KB |
| 31 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/SAAS_ACTIVATION_ROADMAP.md` | `3.7.0` | `2026-11-21` | 7 KB |
| 32 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/STAGE4_MASTER_SOT_FREEZE.md` | `1.1.0` | `2026-12-11` | 24 KB |
| 33 | DOCS / 02-ARCHITECTURE | `DOCS/02-ARCHITECTURE/STAGE5_EXPERT_ALIGNMENT_PLAN.md` | `1.0.0` | `2026-12-11` | 10 KB |
| 34 | DOCS / 03-ADR | `DOCS/03-ADR/ADR_INDEX.md` | `9.0.0` | `2026-12-11` | 3 KB |
| 35 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-001.md` | `2.0.0` | `2026-11-21` | 5 KB |
| 36 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-002.md` | `1.1.0` | `2026-11-15` | 2 KB |
| 37 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-003.md` | `5.0.0` | `2026-11-21` | 9 KB |
| 38 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-004.md` | `1.1.0` | `2026-11-15` | 3 KB |
| 39 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-005.md` | `1.0.0` | `2026-11-15` | 2 KB |
| 40 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-006.md` | `1.1.0` | `2026-11-21` | 3 KB |
| 41 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-007.md` | `1.0.0` | `2026-11-15` | 2 KB |
| 42 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-008.md` | `2.0.0` | `2026-04-12` | 5 KB |
| 43 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-009.md` | `1.0.0` | `2026-04-12` | 8 KB |
| 44 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-013.md` | `1.0.0` | `2026-12-11` | 1 KB |
| 45 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-015.md` | `1.0.0` | `2026-12-11` | 1 KB |
| 46 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-018.md` | `1.0.0` | `2026-12-11` | 2 KB |
| 47 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-019.md` | `1.0.0` | `2026-12-11` | 2 KB |
| 48 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-021.md` | `1.0.0` | `2026-12-11` | 2 KB |
| 49 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-022.md` | `1.0.0` | `2026-12-11` | 4 KB |
| 50 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-023.md` | `1.0.0` | `2026-12-11` | 3 KB |
| 51 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-024.md` | `1.0.0` | `2026-12-11` | 3 KB |
| 52 | DOCS / 03-ADR | `DOCS/03-ADR/ADR-025.md` | `1.0.0` | `2026-12-11` | 3 KB |
| 53 | DOCS / 04-REQUIREMENTS | `DOCS/04-REQUIREMENTS/REQUIREMENTS_MASTER.md` | `5.2.0` | `2026-12-04` | 17 KB |
| 54 | DOCS / 04-REQUIREMENTS | `DOCS/04-REQUIREMENTS/FEATURE_REGISTRY.md` | `5.3.0` | `2026-12-04` | 8 KB |
| 55 | DOCS / 04-REQUIREMENTS | `DOCS/04-REQUIREMENTS/ENHANCEMENT_REGISTRY.md` | `5.3.0` | `2026-12-11` | 7 KB |
| 56 | DOCS / 04-REQUIREMENTS | `DOCS/04-REQUIREMENTS/REQUIREMENTS_TRACEABILITY.md` | `3.7.0` | `2026-12-04` | 11 KB |
| 57 | DOCS / 04-REQUIREMENTS | `DOCS/04-REQUIREMENTS/GAP_ANALYSIS.md` | `4.4.0` | `2026-12-11` | 13 KB |
| 58 | DOCS / 05-IMPLEMENTATION | `DOCS/05-IMPLEMENTATION/IMPLEMENTATION_STATUS.md` | `3.8.0` | `2026-12-04` | 5 KB |
| 59 | DOCS / 05-IMPLEMENTATION | `DOCS/05-IMPLEMENTATION/MODULE_COMPLETION_MATRIX.md` | `3.6.0` | `2026-11-15` | 5 KB |
| 60 | DOCS / 05-IMPLEMENTATION | `DOCS/05-IMPLEMENTATION/PROJECT_IMPLEMENTATION_TRACKER.md` | `3.7.0` | `2026-12-04` | 7 KB |
| 61 | DOCS / 05-IMPLEMENTATION | `DOCS/05-IMPLEMENTATION/RELEASE_READINESS.md` | `3.8.0` | `2026-12-04` | 4 KB |
| 62 | DOCS / 06-WORKLOGS | `DOCS/06-WORKLOGS/RAW_INPUT_LOG.md` | `1.8.0` | `2026-12-11` | 91 KB |
| 63 | DOCS / 06-WORKLOGS | `DOCS/06-WORKLOGS/WORKLOG.md` | `6.9.0` | `2026-12-11` | 46 KB |
| 64 | DOCS / 06-WORKLOGS | `DOCS/06-WORKLOGS/DECISION_LOG.md` | `3.1.0` | `2026-12-04` | 9 KB |
| 65 | DOCS / 06-WORKLOGS | `DOCS/06-WORKLOGS/CHANGELOG.md` | `6.8.0` | `2026-12-11` | 9 KB |
| 66 | DOCS / 06-WORKLOGS | `DOCS/06-WORKLOGS/MILESTONE_HISTORY.md` | `3.1.0` | `2026-12-04` | 5 KB |
| 67 | DOCS / 07-UX-UI | `DOCS/07-UX-UI/DESIGN.md` | `2.0.0` | `2026-12-04` | 11 KB |
| 68 | DOCS / 07-UX-UI | `DOCS/07-UX-UI/DESIGN_PRINCIPLES.md` | `3.1.0` | `2026-12-04` | 7 KB |
| 69 | DOCS / 07-UX-UI | `DOCS/07-UX-UI/MOBILE_PWA_STRATEGY.md` | `4.0.0` | `2026-12-04` | 7 KB |
| 70 | DOCS / 07-UX-UI | `DOCS/07-UX-UI/UI_UX_DECISION_LOG.md` | `5.2.0` | `2026-12-04` | 10 KB |
| 71 | DOCS / 07-UX-UI | `DOCS/07-UX-UI/WORKFLOW_DECISION_LOG.md` | `2.0.0` | `2026-04-12` | 3 KB |
| 72 | DOCS / 07-UX-UI | `DOCS/07-UX-UI/SCREEN_AUDITS.md` | `2.0.0` | `2026-04-12` | 3 KB |
| 73 | DOCS / 08-PRODUCT | `DOCS/08-PRODUCT/PRODUCT_ROADMAP.md` | `2.3.0` | `2026-12-04` | 4 KB |
| 74 | DOCS / 08-PRODUCT | `DOCS/08-PRODUCT/PLATFORM_CAPABILITIES.md` | `3.0.0` | `2026-12-04` | 5 KB |
| 75 | DOCS / 08-PRODUCT | `DOCS/08-PRODUCT/FUTURE_FEATURE_BACKLOG.md` | `2.1.0` | `2026-11-21` | 3 KB |
| 76 | DOCS / 09-AUDITS | `DOCS/09-AUDITS/SOT_ALIGNMENT_AUDIT.md` | `4.1.0` | `2026-12-04` | 6 KB |
| 77 | DOCS / 09-AUDITS | `DOCS/09-AUDITS/ARCHITECTURE_AUDIT.md` | `3.0.0` | `2026-11-21` | 4 KB |
| 78 | DOCS / 09-AUDITS | `DOCS/09-AUDITS/ROUTING_AUDIT.md` | `4.0.0` | `2026-11-21` | 5 KB |
| 79 | DOCS / 09-AUDITS | `DOCS/09-AUDITS/MULTITENANCY_AUDIT.md` | `3.0.0` | `2026-11-21` | 3 KB |
| 80 | DOCS / 09-AUDITS | `DOCS/09-AUDITS/PRODUCTION_READINESS_AUDIT.md` | `3.0.0` | `2026-11-21` | 3 KB |
| 81 | DESIGN-TOKENS | `DESIGN-TOKENS/README.md` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 82 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/README.md` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 83 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/README.md` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 84 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/src/core/types.ts` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 85 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/packages/tokens/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 86 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/packages/tokens/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 87 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/packages/tokens/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 88 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/packages/tokens/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 89 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/packages/tokens/src/types.ts` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 90 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/packages/tokens/src/types.ts` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 91 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/packages/tokens/src/contrast.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 92 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/packages/tokens/src/contrast.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 93 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/packages/tokens/contrast.test.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 94 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/packages/tokens/contrast.test.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 95 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/css/index.css` | `v3.3.5-SOT` | `2026-12-04` | 23 KB |
| 96 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/css/index.css` | `v3.3.5-SOT` | `2026-12-04` | 23 KB |
| 97 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/typography/typographyStudio.ts` | `v3.3.5-SOT` | `2026-12-04` | 10 KB |
| 98 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/typography/typographyStudio.ts` | `v3.3.5-SOT` | `2026-12-04` | 10 KB |
| 99 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/typography/typographyStudio.test.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 100 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/typography/typographyStudio.test.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 101 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/registry/themePacks.ts` | `v3.3.5-SOT` | `2026-12-04` | 23 KB |
| 102 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/registry/themePacks.ts` | `v3.3.5-SOT` | `2026-12-04` | 23 KB |
| 103 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-atlas/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 104 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-atlas/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 105 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-atlas/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 106 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-atlas/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 107 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-atlas/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 108 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-atlas/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 109 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-atlas/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 110 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-atlas/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 111 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-aurora/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 112 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-aurora/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 113 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-aurora/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 114 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-aurora/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 115 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-aurora/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 116 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-aurora/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 117 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-aurora/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 118 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-aurora/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 119 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-bazaar/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 120 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-bazaar/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 121 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-bazaar/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 122 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-bazaar/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 123 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-bazaar/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 124 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-bazaar/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 125 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-bazaar/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 126 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-bazaar/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 127 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-classic-pro/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 128 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-classic-pro/package.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 129 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-classic-pro/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 130 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-classic-pro/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 131 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-classic-pro/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 132 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-classic-pro/theme.css` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 133 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/skins/hbc-classic-pro/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 134 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/skins/hbc-classic-pro/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 135 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/hbc-branded-enterprise/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 136 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/hbc-branded-enterprise/tokens.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 137 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/hbc-branded-enterprise/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 138 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/hbc-branded-enterprise/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 139 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/nextgen-enterprise/manifest.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 140 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/nextgen-enterprise/manifest.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 141 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/nextgen-enterprise/tokens.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 142 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/nextgen-enterprise/tokens.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 143 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/nextgen-enterprise/nextgen.css` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 144 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/nextgen-enterprise/nextgen.css` | `v3.3.5-SOT` | `2026-12-04` | 3 KB |
| 145 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/enterprise-classic/manifest.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 146 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/enterprise-classic/manifest.json` | `v3.3.5-SOT` | `2026-12-04` | 1 KB |
| 147 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/theme-tokens/enterprise-classic/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 148 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/theme-tokens/enterprise-classic/index.ts` | `v3.3.5-SOT` | `2026-12-04` | 2 KB |
| 149 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/docs/DESIGN.md` | `2.0.0` | `2026-12-04` | 11 KB |
| 150 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/docs/DESIGN.md` | `2.0.0` | `2026-12-04` | 11 KB |
| 151 | DESIGN-TOKENS / V1 Pure | `DESIGN-TOKENS/v1-pure-tokens-only/docs/DESIGN_PRINCIPLES.md` | `3.1.0` | `2026-12-04` | 7 KB |
| 152 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/docs/DESIGN_PRINCIPLES.md` | `3.1.0` | `2026-12-04` | 7 KB |
| 153 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/types.ts` | `v3.3.5-SOT` | `2026-12-04` | 39 KB |
| 154 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/seed.ts` | `v3.3.5-SOT` | `2026-12-04` | 79 KB |
| 155 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/platformGovernance.ts` | `v3.3.5-SOT` | `2026-12-04` | 26 KB |
| 156 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/security.ts` | `v3.3.5-SOT` | `2026-12-04` | 30 KB |
| 157 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/ownerPowerPanel.ts` | `v3.3.5-SOT` | `2026-12-04` | 29 KB |
| 158 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/knowledgeGraph.ts` | `v3.3.5-SOT` | `2026-12-04` | 78 KB |
| 159 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/currency.ts` | `v3.3.5-SOT` | `2026-12-04` | 4 KB |
| 160 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/pricing.ts` | `v3.3.5-SOT` | `2026-12-04` | 7 KB |
| 161 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/inventory.ts` | `v3.3.5-SOT` | `2026-12-04` | 6 KB |
| 162 | DESIGN-TOKENS / V2 + Mock Data | `DESIGN-TOKENS/v2-tokens-with-mock-data/mock-data/businessProcessArchitecture.ts` | `v3.3.5-SOT` | `2026-12-04` | 33 KB |
| 163 | SPEC-PACKAGE | `SPEC-PACKAGE/00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md` | `1.0.0` | `2026-12-11` | 7 KB |
| 164 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-01-Executive-Summary.md` | `1.0.0` | `2026-12-11` | 12 KB |
| 165 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-02-PRD.md` | `1.0.0` | `2026-12-11` | 75 KB |
| 166 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-03-System-Requirements-Specification.md` | `1.0.0` | `2026-12-11` | 6 KB |
| 167 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-04-Software-Architecture-Document.md` | `1.0.0` | `2026-12-11` | 19 KB |
| 168 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-05-Database-Design-Document.md` | `1.0.0` | `2026-12-11` | 12 KB |
| 169 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-05A-Full-Schema-Inventory.md` | `1.0.0` | `2026-12-11` | 50 KB |
| 170 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-05B-Backend-Logic-Plan.md` | `1.0.0` | `2026-12-11` | 8 KB |
| 171 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-06-API-Specification.md` | `1.0.0` | `2026-12-11` | 8 KB |
| 172 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-07-Plugin-SDK-Specification.md` | `1.0.0` | `2026-12-11` | 4 KB |
| 173 | SPEC-PACKAGE | `SPEC-PACKAGE/ARTIFACT-08-Implementation-Roadmap.md` | `1.0.0` | `2026-12-11` | 8 KB |
| 174 | SPEC-PACKAGE | `SPEC-PACKAGE/README.md` | `1.0.0` | `2026-12-11` | 2 KB |
| 175 | SPEC-PACKAGE | `SPEC-PACKAGE/SOURCE-RAW/RAW-28-Spec-Package-Source-Verbatim.txt` | `RAW-28` | `2026-12-11` | 136 KB |
