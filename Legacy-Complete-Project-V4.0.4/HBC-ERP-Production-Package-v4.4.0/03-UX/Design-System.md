# Document Metadata
Document ID: DOC-UX-005
Title: Design System
Category: 03-UX / System
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-UX-001, DOC-GOV-001

---
# Design System

## 1. Token architecture

Tokens are code, not vibes: `DESIGN-TOKENS/v1-pure-tokens-only` ships the pure engine
(`packages/tokens`), global CSS variables with small-screen readability guards, the Live
Typography Studio and its tests, 4 visual skins (`hbc-atlas`, `hbc-aurora`, `hbc-bazaar`,
`hbc-classic-pro`) and 3 experience theme definitions. `v2-tokens-with-mock-data` adds the
relational ERP seed dataset and pure domain helpers (pricing, inventory, currency, security,
platform governance). Both packages are screen-free by decision (D-99) - they style surfaces,
never contain them.

## 2. Themes and skins

Four structural themes x eight flagship skins (17 total registered combinations), switchable
without code: `enterprise-classic`, `nextgen-enterprise` and `hbc-branded-enterprise` ship as
independent additive packages (D-94) - installing one never destroys another. `--brand-crimson`
and context-aware single-plane layouts demonstrate the flagship pattern; white-label tenants
override palette, logo and typography while the 16px/14px floors remain enforced.

## 3. Component vocabulary

One table (DataAwareTable), one select (SearchableSelect), one overlay stack (dismiss.ts),
one status-color system, one chart (EnterpriseAnalyticsChart with table fallback), one action
menu (ContextualActionMenu), one badge grammar, one form field set (section 6 of
UX-Standards), one icon set (SVG BrandIcons), one contact quick bar. Anything new either
extends these or writes its way into this list first - duplication of components is the
fastest road to inconsistency and is blocked at review.

## 4. Status colors + audio

Status colors are centralized tokens (success, warning, danger, info, offline, provisional)
and never hardcoded per screen. Audio feedback uses the calibrated SFX studio (0-100% gain
curve, per-event bindings, ambient loop muted by default); custom track upload is a
registered NEEDS ENHANCEMENT item, not a silent gap.

## 5. Motion

Motion respects `prefers-reduced-motion`; transitions run 150-250ms ease-out; lists animate
layout with transforms only. The mobile bottom bar (LazyMotion) demonstrates the ceiling -
functional motion that never delays task completion.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
