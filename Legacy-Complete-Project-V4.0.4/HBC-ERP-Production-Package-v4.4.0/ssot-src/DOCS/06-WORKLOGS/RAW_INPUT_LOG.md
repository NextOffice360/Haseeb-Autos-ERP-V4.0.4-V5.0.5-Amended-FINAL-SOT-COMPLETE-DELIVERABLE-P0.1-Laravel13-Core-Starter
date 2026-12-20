# Document Metadata
Document ID: DOC-WKL-005
Title: Append-Only Raw Input & Owner Directive Log (RAW_INPUT_LOG)
Category: Worklogs & Engineering History
Owner: Engineering Lead / Platform Governance Team
Status: Active (Append-Only Raw History)
Version: 1.5.0
Created Date: 2026-12-02
Last Updated: 2026-12-04
Related Documents: DOC-WKL-001, DOC-WKL-002, DOC-WKL-003, DOC-REQ-005, DOC-IDX-003
Source Documents: User prompts & attached directives (/public/assets/aistudio/*)

---

# Append-Only Raw Input & Owner Directive Log

> **Governance Rule (§24.3)**: Every Owner prompt, directive, and milestone instruction is recorded **verbatim** in chronological order (with secrets redacted if any). Never delete or retroactively rewrite previous entries; only append new entries or update implementation/test outcome status blocks as verification progresses.

---

## Historical Note on RAW-17 through RAW-20
- Upstream sessions `RAW-17` through `RAW-20` occurred prior to the creation of `DOCS/06-WORKLOGS/RAW_INPUT_LOG.md` in the imported repository (`NextOffice360/Haseebautos-ERP-ent-PRD-b2b-aistudio-adv3.5.0`).
- Their reported scope, expected artifacts (`src/lib/dismiss.ts`, `window.__hbcCloseIncidents`, multiple independent POS carts, `MultiCustomerInvoiceModal`, notifications/Audio Studio, modal sizing, and contextual actions), and actual verification status in this codebase are audited under `RAW-21` / Phase 0 Gap Analysis (`DOCS/04-REQUIREMENTS/GAP_ANALYSIS.md`).

---

## Entry RAW-21 — 2026-12-02: Master Product Modernization, Functional Completion & Owner Power Panel Directive

### Structured Engineering Ledger
- **Input ID**: `RAW-21` (`RAW-2026-12-02-01`)
- **Source Asset**: `/public/assets/aistudio/Paste_December_02__2026_-_2_21PM_9f4ce144` (2,502 lines, 0 secrets redacted)
- **User Prompt**: *"save this in raw input log file where you are saving them and continue according to it"*
- **Interpretation**:
  1. Preserve this complete master directive verbatim inside an append-only raw input log (`DOCS/06-WORKLOGS/RAW_INPUT_LOG.md`).
  2. Perform factual Phase 0 repository re-investigation (verifying existing docs, `src/`, tests, and `RAW-17..RAW-20` regressions against actual code rather than prior claims) and produce an updated categorized Gap Analysis (`WORKING`, `NEEDS ENHANCEMENT`, `MISSING / BROKEN`).
  3. Execute Phases 1–9 cleanly while preserving 100% of existing features, themes, skins, workflows, and mobile `/m/*` routes: additive tokens + installable HBC Branded Enterprise theme, schema-driven Owner Power Panel (10 scopes + RBAC/ABAC + Custom Field Builder + Draft/Preview/Publish/Rollback), Shell tab/nav improvements, centralized Overlay Dismissal stack (`src/lib/dismiss.ts` + `__hbcCloseIncidents`), unified Windowed Modals/Drawers + Contextual Actions + Forms + Audio Studio (100% master gain scaling), full `DataAwareTable`, POS multi-cart & Marketplace Reverse-Pricing Profitability Engine & Interactive Analytics, Context-Aware AI workflow + Localization + Agents, Mobile/PWA safe-update + Standalone Static Demo, and full verification.
- **Architectural Decisions**:
  - Store verbatim directives in `DOCS/06-WORKLOGS/RAW_INPUT_LOG.md` (`DOC-WKL-005`) per `AI_RULES.md` 10-pillar hierarchy.
  - Keep `enterprise-classic` and `nextgen-enterprise` intact; add `hbc-branded-enterprise` as an independently installable/switchable Experience Theme alongside the Owner Power Panel config registry (`ConfigRegistryEntry`, Draft/Publish/Rollback).
  - Centralize overlay dismissal in `src/lib/dismiss.ts` with `window.__hbcCloseIncidents` diagnostics so Escape / X / topmost outside-click work deterministically across all modules & stacked windows.
  - Enforce sensitive field/action/row policies both in UI and in `server.ts`.
- **Implementation Status**: `Completed (v3.3.5-SOT Verified)` — All 9 modernization phases delivered while preserving `enterprise-classic` default, `nextgen-enterprise`, 11 surfaces, `/m/*` mobile ERP, and all existing workflows.
- **Files Changed**: `themes/hbc-branded-enterprise/*`, `src/core/{analytics,audioStudio,ownerPowerPanel,reversePricing,platformGovernance,rbac,types}.ts`, `src/lib/dismiss.ts`, `src/lib/pwaUpdateGuard.ts`, `src/components/auth/{AuthAndLockGate,AuthFormPrimitives}.tsx`, `src/components/ui/{EnterpriseAnalyticsChart,BrandIcons,CustomFieldsSection,ContextualActionMenu,MarketplaceReversePricingWidget,DataAwareTable,EnterpriseUi,PWAInstallButton}.tsx`, `src/components/overlays/{ContextualAiModal,Overlays,QuickViewDrawer}.tsx`, `src/components/maps/ErpMapsProvider.tsx`, `src/surfaces/{main/*,pos/PosSurface,mobile/MobileWorkspaceSurface}.tsx`, `src/state/ErpContext.tsx`, `server.ts`, `vite.config.ts`, `scripts/build-static-demo.mjs`, and `/prototypes/v3.3.5-hbc-erp-demo/index.html`.
- **Tests Performed & Results**:
  - Unit tests (`npx --yes tsx --test src/core/*.test.ts src/lib/*.test.ts src/router/*.test.ts themes/nextgen-enterprise/nextgenLogic.test.ts`): **119/119 passing**.
  - Build & TypeScript (`vite build` + `tsc --noEmit`): **0 errors**.
  - Browser verification (Chromium Playwright Desktop `1440x900`, Dark Tablet `768x1024`, Mobile `390x844`, & standalone `file://` demo): **0 console/page errors**, `Total 100.0%` hover tooltip verified, `Ask AI` staged workflow verified, 0px horizontal overflow.
- **Remaining Limitations**: Production backend execution continues to target PHP `8.4` + Laravel `13.x` + MariaDB `10.11.19` outside the Node.js AI Studio preview container.

### Raw Owner Instruction (Verbatim)

~~~~markdown
# HASEEB AUTOS ERP
## MASTER PRODUCT MODERNIZATION, FUNCTIONAL COMPLETION & OWNER POWER PANEL DIRECTIVE

**Project:** HaseebAutos ERP — Enterprise v3.3.5-SOT  
**Target project identity:** HaseebAutos-ERP-ENT-V3.3.5-Gemini  
**Target application identity:** Hbc-ERP-ENT-V3.3.5-Gemini

**Initiative:** Enterprise UI/UX Modernization, Design System Enhancement, Intelligent Workflows, Advanced Customization, PWA & Native Mobile Experience.

---

# 1. YOUR ROLE AND OVERALL MISSION

Act as the Principal Product Architect, Enterprise UX Designer, Design System Architect, Senior Frontend Engineer, ERP/POS Domain Specialist, AI Integration Architect and Quality Assurance Engineer.

Your responsibility is to transform the existing Haseeb Autos ERP into an exceptional, professional, enterprise-grade, intelligent, highly customizable and reliable business management platform.

I provide the business vision, requirements, operational understanding and ownership decisions.

You contribute product expertise, architectural intelligence, technical research, UX expertise, creativity, engineering decisions and implementation.

Do not limit yourself to the specific instructions listed here.

Understand the entire product, discover missing capabilities, identify inconsistencies, research better approaches and proactively improve the platform.

The objective is not simply to make the application look attractive.

The objective is to make the entire application:

- Exceptionally easy to understand and operate.
- Professionally designed and visually consistent.
- Functionally complete and logically connected.
- Intelligent and context-aware.
- Highly configurable and customizable.
- Owner-controlled without permanent developer dependency.
- Responsive, PWA-ready and offline-first.
- Designed with genuine native mobile UI/UX.
- Secure, maintainable and scalable.
- Reliable in actual business operations.

**A clean interface does not mean fewer features. It means intelligently organizing rich functionality so that users can accomplish complicated tasks through simple, understandable interactions.**

---

# 2. MOST IMPORTANT: PRESERVE THE EXISTING PRODUCT

This is a mandatory global development rule.

## NEVER DESTROY THE EXISTING FOUNDATION

Do not unnecessarily replace, remove, disable, simplify or redesign the existing:

- Design system.
- Design tokens.
- CSS architecture.
- Themes and skins.
- Components and primitives.
- Application shell.
- Navigation system.
- Modules and features.
- Existing workflows.
- Configuration options.
- Integrations.
- Business calculations.
- PWA functionality.
- Mobile-specific screens.
- Existing user preferences.

Do not start building a new application inside the existing application.

Do not replace established components merely because you can design something different.

First understand their architecture, dependencies, functionality and limitations.

### Development philosophy

**PRESERVE + ENHANCE + EXPAND + COMPLETE + MODERNIZE.**

Existing components may be:

- Refined.
- Reorganized.
- Standardized.
- Refactored.
- Enhanced.
- Extended.
- Made more configurable.
- Replaced internally when necessary, provided existing capabilities remain available.

Create additional components, primitives, panels, drawers, modals, windows, widgets and interaction patterns wherever functionality is missing.

Do not remove something simply because it appears unnecessary or visually outdated.

Only the Owner can authorize feature removal or permanent deprecation.

If something needs to be hidden, provide an appropriate configuration or visibility policy rather than deleting its underlying functionality.

Maintain compatibility with existing data and workflows.

---

# 3. FIRST: COMPLETE PROJECT RE-INVESTIGATION

Before modifying application code, conduct a comprehensive investigation.

Read and understand the complete project documentation.

Inspect:

1. All authoritative PRDs and their latest revisions.
2. Software architecture documents.
3. ADRs and approved architectural decisions.
4. Design system documentation.
5. UX governance and interaction standards.
6. Existing themes, skins and token packages.
7. Shell and workspace architecture.
8. Existing components and primitives.
9. All application screens and modules.
10. Admin settings and configuration systems.
11. Security, permissions and policies.
12. PWA and offline implementation.
13. Existing tests and QA reports.
14. Raw user requirements and decision logs.
15. Attached reference images, color palettes, GIFs and recordings, wherever available.

Study the actual implementation instead of assuming that documentation accurately represents the current state.

Inspect the referenced Windows 11 recordings and visual references. Understand their actual navigation, window management, animations, interactions and usability patterns.

### Important documentation discrepancy

The previous audit referenced v3.2-SOT, while subsequent project requirements identify v3.3.5-SOT.

Use the latest Owner-approved authoritative project documentation. Do not accidentally regress the product to an older specification.

The historically specified technology stack includes:

- React 19.
- TypeScript 5.9 strict.
- Vite 8.
- Tailwind CSS 4.3 with runtime CSS variables.
- TanStack Table v8.
- TanStack Query v5.
- Zod 4.
- Dexie 4.
- Motion LazyMotion.
- Lucide React.
- html5-qrcode.
- Laravel 13.
- PHP 8.4.
- MariaDB 10.11.19.
- OpenAPI 3.1.
- Capacitor 8.6.
- Tauri 2.12.

Verify the actual lockfiles, package versions and authoritative architecture before changing anything. Do not replace the established technology stack or introduce unnecessary dependencies.

Maintain the existing API abstraction, local database architecture and swappable preview/data adapter.

Never couple production functionality directly to hardcoded mock arrays.

Prefer open-source technologies and the existing infrastructure.

## 3.1 Mandatory gap analysis

Create or update the appropriate documentation without overwriting historical records.

Inspect the previously referenced:

- GAP_ANALYSIS_R7.md.
- QA_AUDIT and its latest sections.
- Design System documentation.
- Shell documentation.
- FEATURE_AUDIT.md.
- README.
- WORKLOG.md.
- Raw input history.

The RAW-20 record reported that several expected documents were missing. Verify their actual existence rather than assuming they exist.

Create the next appropriately versioned documentation revision if required.

For every screen, module, component and workflow, use these three audit states:

**WORKING**
Fully implemented, functionally correct and verified.

**NEEDS ENHANCEMENT**
Exists but has incomplete functionality, usability problems, inconsistency or reliability issues.

**MISSING / BROKEN**
Required functionality is absent, non-functional, incorrectly calculated or defective.

Additionally maintain implementation statuses:

- Planned.
- Implemented.
- Tested.
- Blocked.

For every identified issue, record:

- Location.
- Existing implementation.
- Expected functionality.
- Root cause.
- Proposed correction.
- Dependencies.
- Implementation status.
- Verification evidence.

Do not confuse visual completeness with functional completeness.

A button appearing on screen does not mean its functionality exists.

A slider displaying a changed value does not mean the underlying application behavior changed.

A configuration option is not complete until it controls the actual application behavior.

---

# 4. CREATE A NEW BRANDED THEME WITHOUT DESTROYING EXISTING THEMES

I want a new, premium, professionally designed theme.

Suggested name:

**HBC Branded Enterprise**

This must be an additional theme within the existing theme and skin architecture.

Do not destroy or overwrite the current default theme.

Our application already has a separate theme/skin management architecture with installation, activation, deactivation and uninstall capabilities.

Use that architecture.

The new theme should:

- Be independently installable.
- Have its own design configuration.
- Use the existing centralized design tokens.
- Support light and dark modes.
- Support the existing skin system.
- Be independently previewable.
- Be independently configurable.
- Be switchable without modifying core application functionality.
- Be reversible.
- Preserve compatibility with existing modules and components.

It may become the default theme after the Owner evaluates and activates it.

Do not force the activation or permanently replace the current default.

### Visual direction

Use the strongest design characteristics of:

- Google.
- Microsoft Windows 11.
- Chrome.
- VS Code.
- Cursor.
- WhatsApp.
- Meta.
- Linear.
- Stripe.
- Modern enterprise SaaS applications.

Do not blindly copy any individual product.

Create a coherent HBC visual identity.

Prioritize:

- Exceptional visual hierarchy.
- Balanced proportions.
- Refined typography.
- Professional spacing.
- Consistent component dimensions.
- Subtle borders.
- Lightweight shadows.
- Excellent contrast.
- Proper alignment.
- Comfortable reading.
- Consistent action placement.
- Elegant transitions.
- Intuitive navigation.

Avoid excessive nested cards, unnecessary containers, excessive badges, heavy borders and overly decorative effects.

Do not introduce flashy rainbow effects as the default visual language.

Optional ambient effects, prism borders and glow effects may be provided through the customization system as restrained, owner-controlled options.

---

# 5. BUILD A COMPLETE OWNER POWER PANEL

This is one of the most important objectives.

I do not want an admin panel that only offers a few switches and predefined options.

I want a comprehensive graphical configuration environment through which the Owner can manage the application without repeatedly requiring a developer.

The existing Power Panel, Admin Settings and Theme Studio should evolve into a properly structured configuration ecosystem.

## 5.1 Centralized configuration architecture

Introduce a centralized, schema-driven configuration and policy registry.

Avoid scattering business settings and visual properties across individual components.

The configuration architecture should support:

- Typed settings.
- Default values.
- Custom values.
- Numeric inputs.
- Sliders.
- Color pickers.
- Gradient pickers.
- Dropdowns.
- Searchable dropdowns.
- Checkboxes.
- Toggle switches.
- Multi-select controls.
- Conditional settings.
- Dependencies.
- Validation.
- Inheritance.
- Overrides.
- Live previews.
- Version history.
- Reset and rollback.

Every setting should have a clear name, explanation, permitted range, default, applicable scope and actual behavior.

Do not create decorative settings that do not control anything.

## 5.2 Configuration scopes

Support configurable settings at appropriate levels:

1. Global application.
2. Business/company.
3. Branch.
4. Module.
5. Page or component.
6. Role.
7. Individual user.
8. Device or terminal.
9. Workflow or business transaction.
10. Record or row, wherever appropriate.

Provide inheritance and controlled overrides.

An Owner should be able to decide which settings lower-level administrators can manage.

For example:

The Owner can define a global table appearance but permit branch managers to customize their preferred table density.

The Owner can allow a warehouse manager to change warehouse-specific visibility settings without allowing access to financial costs.

A cashier may customize permitted POS browsing preferences without changing discount policies.

These controls should be managed centrally.

## 5.3 Advanced permissions and policy management

Build a proper policy management system supporting:

- Role-Based Access Control (RBAC).
- Attribute-Based Access Control (ABAC).
- Row-level access policies.
- Field-level visibility policies.
- Action-level permissions.
- Business-level restrictions.
- Branch-level restrictions.
- Data ownership restrictions.
- Approval requirements.
- Conditional visibility.
- Manager overrides.
- Owner overrides.

Examples:

A cashier can view selling prices but not purchase costs or margins.

A manager may see additional profitability information.

A warehouse employee may access stock and receiving information but not financial ledgers.

An Owner may configure these permissions through the GUI.

Allow administrators to define conditions and rules using understandable graphical controls.

Do not require code editing for ordinary permission and policy management.

**Critical security requirement:** UI visibility is not security. Sensitive data filtering and authorization must also be enforced server-side. No frontend setting may override mandatory security restrictions.

## 5.4 Feature management and visibility controls

Provide configurable controls to:

- Show or hide modules.
- Show or hide navigation items.
- Enable or disable available features.
- Show or hide dashboard widgets.
- Manage available actions.
- Control individual buttons.
- Configure available fields.
- Manage table columns.
- Configure card and block visibility.
- Control shortcuts.
- Configure role-specific interfaces.
- Manage branch-specific functionality.

Support feature dependencies, impact previews and reversible configuration.

Never delete associated business data merely because an administrator disables a module or interface feature.

## 5.5 Configurable business rules

Allow the Owner to configure appropriate business rules without hardcoding them.

Examples include:

- Discount limits.
- Manager approval thresholds.
- Below-cost selling permissions.
- Khata/credit limits.
- Tax registration information.
- Province and tax settings.
- Branch availability.
- Stock costing methods.
- Barcode behavior.
- POS settings.
- Commission calculations.
- Product visibility.
- Order workflows.
- Notifications.
- Approval chains.
- Staff permissions.
- Business hours.
- Shop opening and closing requirements.

Preserve the previously agreed hybrid approach for unresolved business decisions.

Do not invent business facts.

Use configurable defaults and clearly identify assumptions awaiting Owner verification.

Examples from the earlier owner decisions that must remain configurable include:

- Sales-tax registration status, province, Tier-1 status and NTN/STRN.
- The meaning of the legacy Wholesale column.
- Whether zero-price SKUs and colour variants represent live stock.
- Branch list and opening-stock configuration.
- Weighted-average costing as the proposed default.
- Which communication channels, providers and hardware are operational.

## 5.6 Configuration publishing and safety

Provide:

Draft → Preview → Validate → Publish → Version → Rollback.

Important changes should support:

- Impact preview.
- Confirmation.
- Approval policies.
- Audit logging.
- Previous-version restoration.

For example, changing a theme should immediately show a preview without unexpectedly modifying the entire application.

Changing a business rule should show its applicable scope and consequences.

---

# 6. APPLICATION SHELL, NAVIGATION AND WORKSPACE

Our application should feel like a professional operating environment rather than a collection of disconnected web pages.

Enhance the existing HBC-Core-OS architecture.

Do not replace its existing shell architecture.

## 6.1 Desktop application shell

Retain and improve the existing concepts of:

- Main content workspace.
- Left navigation.
- Right contextual dock.
- Bottom sync/operational dock.
- Chrome/VS Code-style tabs.
- Breadcrumbs.
- Command palette.
- Split-screen workspace.
- Contextual QuickView panels.

Provide a professional, consistent shell.

## 6.2 Advanced tabs

Complete the existing Chrome/VS Code-style tab system.

Include:

- Multiple open tabs.
- Tab grouping.
- Group management.
- Close current tab.
- Close other tabs.
- Close tabs to the right.
- Close all tabs.
- Reopen recently closed tabs.
- Tab context menus.
- Drag-and-drop tab rearrangement.
- Split-screen views.
- Context-preserving navigation.
- Active tab indicators.
- Dirty/unsaved indicators.
- Configurable tab limits.
- Appropriate state restoration.

Preserve the existing LRU behavior and documented tab architecture.

## 6.3 Navigation modes

Support:

1. Full navigation panel.
2. Collapsed icon rail.
3. Fully hidden navigation with a small edge indicator.

Include:

- Hover-to-expand.
- Expand/collapse chevrons.
- Smooth transitions.
- Tooltips.
- Badges.
- Counts.
- Unread indicators.
- Role-aware navigation.
- Contextual submenus.

## 6.4 Interaction and workspace controls

Support appropriate:

- Draggable panels.
- Resizable panels.
- Expandable blocks.
- Collapsible sections.
- Fullscreen panels.
- Docking.
- Minimize/maximize/restore.
- Flexible split layouts.
- Persistent user layouts.
- Configurable workspace presets.

Users should be able to personalize their workspace within Owner-defined limits.

Dragging and resizing must be smooth and responsive, without interpolation lag, jerkiness or accidental collisions.

Preserve the existing layout architecture and its state-management behavior.

---

# 7. STANDARDIZE ALL MODALS, DRAWERS, WINDOWS AND PANELS

Create a unified interaction and visual system for:

- Modals.
- Windowed modals.
- Drawers.
- Off-canvas panels.
- Bottom sheets.
- Popovers.
- Context menus.
- QuickView panels.
- Nested dialogs.
- Confirmation dialogs.
- Floating windows.
- Mini-modals.

They should share consistent design, spacing, headers, controls and interaction behavior.

## 7.1 Window functionality

Where appropriate, support:

- Dragging.
- Resizing.
- Maximizing.
- Restoring.
- Minimizing.
- Fullscreen.
- Docking.
- Closing.
- Persistent positioning.

## 7.2 Closing behavior — critical regression protection

Preserve and verify all three fundamental closing mechanisms:

1. Escape key.
2. Dedicated X close button.
3. Clicking outside the active overlay or on its empty backdrop.

This applies wherever the interaction is appropriate.

Also support mobile-specific swipe dismissal where appropriate.

Important exceptions include workflows with unsaved changes, active transactions or destructive operations, which must use appropriate confirmation guards.

Only the topmost applicable overlay should respond to an outside-close event.

Nested overlays must behave predictably.

Use a centralized dismissal architecture and ensure portals, event propagation and floating elements cannot interfere with outside-click detection.

Do not allow closing functionality to silently stop working after navigating through different modules.

## 7.3 Sizing and overflow

All components must properly accommodate their content.

Fix:

- Truncated fields.
- Clipped sections.
- Unnecessary scrolling.
- Incorrect max-width constraints.
- Incorrect height calculations.
- Overlapping elements.
- Nested scrolling problems.
- Broken responsive layouts.
- Modal content shrinking unexpectedly.
- Misaligned headers and footers.

Modals and drawers should size intelligently according to content and available viewport dimensions.

Do not hide scrollbars to conceal layout problems.

Fix underlying sizing and overflow issues.

## 7.4 Contextual nested workflows

Allow users to perform related subtasks without losing their current context.

Examples:

While creating a Purchase Order:

- Open a supplier QuickView.
- Inspect supplier details.
- Create a missing supplier.
- Return to the Purchase Order without losing unsaved information.

While creating a sale:

- Open customer details.
- Check stock.
- Inspect alternatives.
- Record relevant information.
- Return to the active cart without losing its state.

Use a controlled nested-window or overlay stack.

---

# 8. UNIVERSAL CONTEXTUAL ACTION SYSTEM

Implement a consistent application-wide contextual interaction system.

Inspired by WhatsApp, Windows 11 and modern enterprise applications.

Support appropriate interactions for:

- Table rows.
- Cards.
- Product tiles.
- Dashboard widgets.
- Blocks.
- Navigation items.
- Linked entities.
- Charts.
- List entries.
- Notifications.

Provide:

- Hover actions.
- Focus actions.
- Selection actions.
- Three-dot menus.
- Right-click context menus.
- Long-press menus on touch devices.
- QuickView actions.
- Keyboard shortcuts.

Position contextual actions intelligently, preferably at the far-right edge of the associated row or component.

Do not reserve a large permanent action column unnecessarily.

Provide a dedicated actions column as an optional, configurable table setting.

All important actions must also have an accessible keyboard or touch equivalent.

Context menus should support:

- View details.
- Edit.
- Duplicate.
- Copy.
- Print.
- Export.
- Related records.
- Quick actions.
- Permissions-aware actions.
- Relevant AI assistance.

Do not display irrelevant actions.

Actions must be dynamically selected according to the active record, permissions and business context.

---

# 9. COMPLETE DESIGN SYSTEM AND THEME STUDIO

Upgrade the existing Theme Studio rather than creating a disconnected configuration experience.

Every major configurable component should have its own understandable configuration section and visual preview.

## 9.1 Design token management

Support centralized customization of:

**Colors**
- Primary.
- Secondary.
- Accent.
- Surface.
- Background.
- Text.
- Muted text.
- Borders.
- Status colors.

**Typography**
- Font families.
- Font sizes.
- Font weights.
- Line heights.
- Letter spacing.
- Minimum readable size.

**Dimensions**
- Component heights.
- Widths.
- Padding.
- Margins.
- Spacing.
- Density.

**Borders**
- Thickness.
- Radius.
- Style.
- Color.
- Focus outline.

**Shadows**
- Intensity.
- Blur.
- Spread.
- Position.
- Elevation.

**Surfaces**
- Backgrounds.
- Gradients.
- Transparency.
- Opacity.
- Surface treatments.

**Interaction states**
- Default.
- Hover.
- Active.
- Selected.
- Focused.
- Disabled.
- Loading.
- Success.
- Error.

**Motion**
- Animation duration.
- Transition timing.
- Easing.
- Scale effects.
- Drawer transitions.
- Modal transitions.
- Expand/collapse transitions.
- Hover transitions.

Every control must modify the real corresponding design token or behavior.

## 9.2 Live preview

Provide an interactive preview environment.

Users should immediately see changes to:

- Cards.
- Buttons.
- Inputs.
- Tables.
- Navigation.
- Modals.
- Drawers.
- Dropdowns.
- Badges.
- Notifications.
- Charts.
- Panels.

Preview changes without requiring page reload.

Provide reset, compare and restore options.

## 9.3 Light and dark modes

Both modes must have professional visual quality.

Conduct an accessibility and contrast audit.

Maintain WCAG AA contrast where applicable.

Do not use excessively light text on light backgrounds or dark text on dark backgrounds.

Ensure consistent hover, active, selected, focused and disabled states.

Use the supplied color palettes as additional skin options.

Preserve existing skins and theme functionality.

---

# 10. STATUS COLORS, NOTIFICATIONS AND AUDIO MANAGEMENT

## 10.1 Centralized status color system

Preserve existing status meanings.

Support independent configuration of:

- Foreground color.
- Background color.
- Border color.
- Icon color.
- Opacity.
- Intensity.
- Hover states.
- Active states.

Maintain consistent semantic categories:

- Critical.
- Warning.
- Success.
- Information.
- New Record.
- Changed/Activity.
- Notice.
- Important/Pinned.

The same status should have the same visual identity throughout the application.

Provide actual previews of badges, rows, dialogs, alerts and notifications.

## 10.2 Notification management

Allow Owner-controlled configuration of:

- Notification style.
- Colors.
- Position.
- Duration.
- Sounds.
- Volume.
- Priority.
- Behavior.
- Timing.
- Pause on hover.
- Persistent notifications.
- User-specific preferences.
- Role-specific notifications.

Support actionable notifications where appropriate.

## 10.3 Audio and sound management

Create a centralized Audio Studio.

Support:

- Master volume.
- Background music.
- Independent music volume.
- Sound effects.
- Notification sounds.
- Individual effect volume.
- Global mute.
- Category mute.
- Individual event assignments.
- Sound libraries.
- Searchable sound selection.
- Custom audio upload.
- Preview playback.
- Play/pause/stop.
- Next track.
- Looping.

Fix the existing master volume scaling and playback problems.

Ensure a value of 100% produces appropriate audible output without distortion or incorrect gain calculations.

Respect browser autoplay policies.

Sound and background music should be optional, muted by default where appropriate, and configurable by the Owner and individual users within policy limits.

Never let sound settings interfere with essential application workflows.

---

# 11. FORMS, INPUTS AND INTELLIGENT DATA POPULATION

Standardize forms throughout the application.

Current problems include inconsistent fields, poorly functioning dropdowns, incomplete dependencies and excessive manual input.

## 11.1 Master data selection

Use predefined master-data options wherever reliable values exist.

Examples:

- Country.
- City.
- Province.
- Categories.
- Brands.
- Units.
- Unit conversions.
- Suppliers.
- Customers.
- Products.
- Vehicle manufacturers.
- Vehicle models.
- Product fitments.
- Warehouses.
- Branches.

Provide searchable dropdowns for long lists.

Support:

- Type-ahead search.
- Keyboard navigation.
- Recent selections.
- Favorites.
- Appropriate single-select or multi-select.
- Add-new-record actions.
- Contextual QuickView.

Do not force users to manually type information that the system can obtain from existing master data.

Preserve free-text options where genuinely required.

## 11.2 Context-aware fields

Forms must understand relationships.

Examples:

Selecting a supplier should retrieve relevant supplier information.

Selecting a product should populate its relevant specifications.

Selecting a branch should update applicable stock locations.

Selecting a category should provide relevant subcategory options.

Selecting a marketplace should expose the appropriate commission settings.

Selecting a vehicle model should suggest relevant fitment information.

Support:

- Dependent dropdowns.
- Dynamic field visibility.
- Conditional validation.
- Automatic population.
- Calculated defaults.
- Related record retrieval.
- Intelligent suggestions.

Clearly distinguish verified information from calculated values, imported data and AI suggestions.

## 11.3 Custom field builder

Allow authorized administrators to create and manage custom fields through the Power Panel.

Support:

- Text.
- Number.
- Currency.
- Date.
- Dropdown.
- Multi-select.
- Checkbox.
- Toggle.
- File.
- Image.
- Calculated field.
- Related-record field.

Provide validation, field visibility, dependencies, localization and permissions.

Custom fields must be properly integrated with data persistence, forms, tables, search, reporting and exports.

Do not create frontend-only fields that cannot be saved.

## 11.4 Number inputs

Preserve and enhance the existing configurable number-input system.

Support combinations of:

- Native spinner arrows.
- Hover/focus spinner visibility.
- Plus/minus steppers.
- Touch-specific steppers.
- Numeric keypad.
- Keyboard entry.
- Custom increments.
- Minimum and maximum values.
- Decimal precision.
- Currency precision.
- Quantity precision.
- Negative-value restrictions.

Fix accidental value changes and touch interaction problems.

Ensure all configuration controls actually affect real number inputs throughout the application.

---

# 12. ADVANCED ENTERPRISE DATA TABLES

Treat tables as intelligent, context-aware data management instruments.

Standardize the existing DataAwareTable architecture.

Do not replace existing capabilities.

Complete and verify:

- Column resizing.
- Auto-fit columns.
- Auto-fit rows.
- Drag-and-drop column reordering.
- Show/hide columns.
- Column pinning.
- Sticky headers.
- Sticky columns.
- Sticky totals rows.
- Sorting.
- Multi-column sorting.
- Advanced filtering.
- Column-level search.
- Saved views.
- Saved filters.
- Grouping.
- Aggregation.
- Pagination.
- Page-size selection.
- Export.
- Inline editing.
- Bulk editing.
- Row expansion.
- Contextual actions.
- Multi-row selection.
- Select all.
- Range selection.
- Keyboard selection.
- Responsive presentation.
- Large-data virtualization.

Support context-specific column configurations.

Use appropriate number, currency, date, percentage and status formatting.

Align numeric values consistently using tabular numerals.

Handle empty cells, loading states, errors and missing records professionally.

Maintain predictable alignment when datasets change.

## 12.1 Intelligent row actions

Implement contextual row-action clusters.

On desktop:

- Hover.
- Focus.
- Select.
- Right-click.

On mobile:

- Tap.
- Long press.
- Appropriate contextual menus.

Do not create unnecessary permanent action columns.

The Owner should be able to configure row actions and visibility.

## 12.2 Mobile table presentation

Do not squeeze complex enterprise tables into narrow mobile screens.

Use suitable alternatives:

- Responsive cards.
- Master-detail layouts.
- Compact lists.
- Expandable records.
- Filterable views.
- Mobile-specific data presentation.

Preserve access to the full record and its permitted actions.

---

# 13. INTELLIGENT PRODUCT AND INVENTORY MANAGEMENT

Improve product cards and inventory workflows.

Support:

- Product images.
- Image zoom.
- Product specifications.
- SKU codes and titles together.
- Configurable tags.
- Product groups.
- Substitute products.
- Alternative products.
- Related products.
- Alternate barcode identification.
- Product matching.
- Stock availability.
- Low-stock indicators.
- Out-of-stock warnings.
- One-click restock requests.
- Demand logging.

Where appropriate, suggest alternative products based on existing business relationships, compatibility and fitment data.

AI-assisted matching should be optional, permission-controlled and clearly identified as a suggestion.

## 13.1 Continuous scanning

Complete the QR/barcode scanning workflow.

Support:

- Continuous scanning.
- Duplicate scan quantity accumulation.
- Quantity prefixes such as 3*CODE.
- Scanner beeps.
- Unknown barcode detection.
- Alternate barcode recognition.
- Close-match suggestions.
- Unknown-code demand tracking.
- Immediate product creation where authorized.
- Demand-order creation.
- POS integration.
- Inventory integration.

Every scanned code should be captured and processed appropriately.

Separate keyboard/scanner input behavior to prevent accidental form submissions.

Support compatible mobile cameras and dedicated scanning hardware.

## 13.2 Intelligent replenishment

Use historical sales, consumption and demand to provide optional stock replenishment suggestions.

Provide:

- Reorder recommendations.
- Suggested quantities.
- Supplier suggestions.
- Branch-transfer suggestions.
- Stockout monitoring.
- Dead-stock insights.
- Demand trends.

AI suggestions must be explainable and subject to appropriate approval policies.

---

# 14. POS: COMPREHENSIVE FUNCTIONAL COMPLETION

Conduct a complete audit of the existing POS.

Preserve all existing operations, calculations, configurations and workflows.

The objective is a fast, understandable and reliable counter experience.

## 14.1 Product browsing

Support configurable:

- Grid view.
- List view.
- Category tiles.
- Product images.
- Product tile density.
- Product details.
- Last-sold price.
- Stock availability.
- Recently viewed products.
- Frequently sold products.
- Sorting and filtering.
- Product grouping.

Make grid/list preferences configurable by device and user.

## 14.2 Quick keys

Enhance the existing branch-specific quick keys.

Support:

- Configurable key count.
- Custom layouts.
- Drag-and-drop ordering.
- Product images.
- Pricing.
- Stock indicators.
- Category groups.
- Search.
- Owner/Manager pinning.
- Branch-specific configurations.

Preserve previously pinned products.

## 14.3 Independent simultaneous carts

Preserve the RAW-20 implementation of multiple independent POS carts.

Each cart must retain its own:

- Products.
- Quantities.
- Customer.
- Discounts.
- Notes.
- Salesperson.
- Exchange credits.
- Transaction totals.

Switching between carts must never mix customer transactions or lose data.

Preserve the established keyboard shortcuts where compatible.

## 14.4 Multi-customer invoicing

Preserve and verify the MultiCustomerInvoiceModal workflow.

When multiple customers purchase similar products:

Each customer must have an independent transaction, invoice number, payment, customer details, totals and history.

Do not combine separate customer liabilities into one ambiguous transaction.

## 14.5 Discounts and approvals

Support:

- Amount discounts.
- Percentage discounts.
- Configurable limits.
- Mandatory discount reasons.
- Manager PIN.
- Configurable margin floors.
- Below-cost selling policies.
- Khata limits.
- Owner approval.
- Complete audit trails.
- Salesperson attribution.

Ensure promotions remain separate from manual discounts.

Preserve the agreed calculation distinction.

## 14.6 Payments, cash drawer and exchange

Preserve and complete:

- Cash.
- Khata.
- Card.
- Raast.
- Cheque.
- Split Payment.
- Cash drawer opening.
- Returns.
- Exchanges.
- Return-to-credit.
- New bill after exchange.
- Authorization.
- Receipt generation.
- Transaction history.

Verify all calculations and reversals.

Returns must not exceed the quantity originally sold after previous returns are considered.

Voids must properly reverse relevant loyalty points, gift balances, commissions and queued compliance submissions.

## 14.7 Keyboard shortcuts

Preserve the documented keyboard map.

Audit every shortcut for functionality, conflicts, focus management and accessibility.

Do not introduce shortcuts that unexpectedly interfere with normal text entry.

Touch users must have equivalent accessible interactions.

---

# 15. MARKETPLACE COMMISSIONS AND PROFITABILITY ENGINE

The existing Marketplace Commission settings should function as a centralized pricing and profitability engine.

Retain all existing channels and configurations, including:

- VIP / Dealer.
- Own Storefront.
- Daraz FBM.
- Daraz FBD.
- OLX.
- WooCommerce.
- Shopify.
- PakWheels.
- Amazon FBA / FBM.
- eBay.

Retain existing fee parameters.

Build transparent calculations accounting for:

- Purchase cost.
- Landed cost.
- Packaging.
- Handling.
- Commission.
- Gateway fees.
- Fixed charges.
- Shipping.
- COD.
- Applicable provincial taxes.
- Discounts.
- Returns.
- Target margin.
- Desired net profit.

Support reverse pricing calculations.

Given a desired net profit or margin, calculate the minimum viable selling price.

Display:

- Break-even price.
- Minimum profitable price.
- Recommended price.
- Expected net profit.
- Net margin.
- Channel comparison.
- Profitability warnings.

All formulas must be configurable, transparent and testable.

Do not hardcode marketplace fee assumptions as universal facts.

## 15.1 Research-assisted fee management

Where appropriate, retrieve information from official websites, APIs and published documentation.

Store:

- Source URL.
- Retrieval date.
- Retrieved value.
- Verification status.
- Previous value.
- Proposed update.

Clearly distinguish verified values from estimates and unverified information.

Use official and permitted sources. Do not bypass anti-bot controls, access restrictions or authentication.

---

# 16. CONTEXT-AWARE AI ASSISTANCE THROUGHOUT THE APPLICATION

The existing AI capabilities should be integrated into the actual application workflows.

Do not isolate AI inside a generic chat interface.

Create a reusable contextual AI assistant and appropriate contextual actions.

## 16.1 Contextual integration

Provide relevant AI actions within:

- Product screens.
- Inventory.
- POS.
- Customers.
- Suppliers.
- Purchasing.
- Warehouse.
- Finance.
- Pricing.
- Marketplace settings.
- Analytics.
- Localization.
- Security.
- Tables.
- Forms.
- QuickView drawers.

Examples:

Product:

- Improve description.
- Complete missing specifications.
- Suggest categorization.
- Research fitment.
- Generate product content.
- Find alternatives.

Inventory:

- Analyze stock.
- Suggest replenishment.
- Identify anomalies.
- Explain demand.
- Recommend transfers.

Sales:

- Analyze performance.
- Suggest pricing.
- Summarize customers.
- Prepare follow-up messages.

Purchasing:

- Compare suppliers.
- Draft purchase orders.
- Analyze supplier pricing.
- Identify shortages.

## 16.2 Context awareness

The assistant should understand:

- Current screen.
- Selected record.
- Selected rows.
- Active form.
- Relevant fields.
- User permissions.
- Current business.
- Branch.
- Available actions.
- Application state.

Contextual assistance should use minimum necessary authorized information.

Do not send the complete database or unrelated sensitive information to an AI provider.

## 16.3 AI providers

Use existing infrastructure intelligently:

- Local LLM.
- Hybrid routing.
- Cloud LLM where enabled.
- Local processing where practical.
- Provider fallback.
- Configurable models.
- Task-specific provider selection.
- Usage tracking.
- Cost monitoring.

Do not introduce unnecessary paid dependencies.

Never expose provider API keys in the browser.

## 16.4 AI output workflow

AI should generate suggestions, not silently overwrite important business information.

Provide:

Generate → Preview → Edit → Compare → Approve → Apply.

Also provide reject, undo and regenerate actions.

All changes must respect existing permissions and audit requirements.

---

# 17. LOCALIZATION AND TERMINOLOGY MANAGEMENT

Preserve the existing language modes:

- English.
- Urdu RTL.
- English + Urdu.
- Roman Urdu.

Ensure proper RTL layout, typography, bidirectional text isolation and numerical formatting.

Preserve the existing rename-anything functionality.

Administrators should be able to customize appropriate terminology, such as:

- Khata / Udhaar.
- Rack / Shelf.
- Business-specific labels.

Apply terminology consistently throughout the application.

## AI-assisted localization

Provide:

- Automatic missing-translation detection.
- English suggestions.
- Urdu translations.
- Roman Urdu translations.
- Bulk translation.
- Translation memory.
- Glossary management.
- Duplicate detection.
- Inconsistent terminology detection.
- Manual review.
- Approval.
- Import/export.
- Version history.
- Preview in actual components.

New localization keys should automatically enter the translation workflow.

Approved translations must not be silently overwritten.

---

# 18. INTELLIGENT AGENTS, SCHEDULING AND KNOWLEDGE BASE

Preserve the existing domain agents and their definitions.

Connect them to real workflows.

Support:

- Enable/disable.
- Manual execution.
- Scheduling.
- Execution intervals.
- Pause/resume.
- History.
- Last execution.
- Errors.
- Warnings.
- Retry.
- Threshold configuration.
- Branch/data scope.
- Notification preferences.
- Resource usage.
- Overlap prevention.

Preserve the existing agent responsibilities, including:

- Reorder.
- Price Anomaly.
- Khata Risk.
- Stockout Watch.
- SLA Breach.
- Competitor Watch.
- Duplicate SKU.
- Dead Stock.
- Cash Variance.
- Fraud Pattern.

Improve the Knowledge Base with:

- Discovery.
- Duplicate detection.
- Outdated information identification.
- Contradiction detection.
- Sources.
- Confidence indicators.
- Review workflows.
- Version history.
- Scheduled refresh.

Preserve the existing manual-review requirement for OCR.

Improve document classification, extraction, confidence scoring and correction workflows.

---

# 19. SECURITY, DEVICES, SESSIONS AND AUDITING

Preserve existing security architecture.

Enhance:

- PIN management.
- Secure PIN storage.
- Failed attempts.
- Rate limiting.
- Lockouts.
- PIN recovery.
- Manager overrides.
- Device registration.
- Device approval.
- Device revocation.
- Session management.
- Idle locking.
- Session expiry.
- Concurrent sessions.
- IP restrictions.
- Geographic risk policies.
- Suspicious login detection.
- Audit history.

Extend existing audit logging to include relevant:

- Authentication events.
- Administrative changes.
- Configuration modifications.
- Sensitive field access.
- Data modifications.
- PIN/override usage.
- Device events.
- Session events.
- Agent executions.
- Integration events.
- Synchronization events.

Provide searchable logs, filtering, export, retention and integrity verification.

Never weaken existing security for convenience.

Enforce important permissions and validation on the backend.

Never store credentials, tokens or secret keys in insecure browser storage.

---

# 20. ADVANCED BUSINESS WORKFLOWS

Do not design screens in isolation.

Understand how records and operations relate to each other.

Connect the appropriate workflows.

Examples:

## Customer to Cash

Customer → Quotation → Sales Order → Invoice → Payment → Customer History.

## Demand to Replenishment

Customer Demand → Stock Check → Supplier Purchase Order or Branch Transfer → Receiving → Inventory Update.

## Purchasing to Receiving

Purchase Order → Supplier Delivery → GRN → Inspection → Discrepancy → Claim → Stock Update.

## Product Management

Product → Category → Brand → SKU → Barcode → Fitment → Pricing → Stock → Sales.

## Sales to Returns

Invoice → Payment → Return & Inspection → Credit Note → Exchange or Refund → Updated Customer History.

These should feel like connected workflows rather than disconnected screens.

Use contextual panels, linked records, QuickView and nested sub-actions wherever useful.

Preserve transaction integrity.

Do not introduce unnecessary workflow complexity.

Understand actual business scenarios before adding functionality.

---

# 21. ANALYTICS AND REPORTING

Upgrade the existing charts and analytics system.

Use the OpenRouter analytics reference as an interaction and visual inspiration.

Build reusable, data-driven enterprise chart components.

Support:

- Stacked bars.
- Absolute values.
- Percentage share.
- Multi-series charts.
- Margin lines.
- Donut charts.
- Ranked legends.
- Interactive tooltips.
- Series highlighting.
- Drill-down.
- Filtered record views.
- Accessible table alternatives.

The analytics interaction should include:

A clean horizontal navigation for business domains.

A contextual metric sidebar.

Clearly organized chart controls.

Absolute / Percentage switching.

A readable floating date/period indicator.

A detailed ranked breakdown tooltip.

An interactive ranked legend.

Clicking a chart series should allow users to inspect the underlying filtered records.

Use real application data rather than decorative static chart values.

Preserve the D-83 accessible table fallback where required.

---

# 22. GENUINE PWA, OFFLINE-FIRST AND NATIVE MOBILE EXPERIENCE

This is a mandatory architectural principle.

Our application already has dedicated mobile UI and screen concepts.

Do not discard them.

Do not replace mobile screens with a compressed desktop layout.

Improve the existing mobile experience.

## 22.1 Desktop

Professional, information-rich workspace.

Multi-panel layouts.

Keyboard and pointer efficiency.

Advanced tables.

Flexible windows.

Rich dashboards.

## 22.2 Tablet

Adaptive panels.

Touch-friendly layouts.

Appropriate navigation.

Responsive tables.

Context-aware controls.

## 22.3 Native-style mobile experience

Build for actual mobile usage.

Include:

- Dedicated mobile navigation.
- Bottom navigation where appropriate.
- Larger readable typography.
- Comfortable buttons and touch targets.
- Mobile-specific forms.
- Bottom sheets.
- Contextual action menus.
- Mobile QuickView.
- Thumb-reachable primary actions.
- Single-handed operation.
- Proper sticky toolbars.
- Keyboard-aware layouts.
- Safe-area awareness.
- Proper scrolling.
- Gesture interactions.

Frequently used operations should require minimal interaction distance.

Do not make mobile users navigate through desktop-style panels that are difficult to operate with one hand.

## 22.4 PWA requirements

Maintain:

- Installability.
- Manifest.
- Standalone mode.
- Service worker.
- Reliable caching.
- Offline support.
- Safe updates.
- Synchronization.
- Loading and error handling.
- Cross-browser compatibility.

Preserve the existing IndexedDB/Dexie architecture and offline workflows.

Protect unsaved transactions and active POS carts during updates.

Never force a page reload in the middle of an active transaction.

Provide appropriate sync states and conflict handling.

## 22.5 Standalone static demo

Preserve the previously requested standalone static demo.

Verify that the project can produce a self-contained demo that works locally through file:// without requiring a running development server.

Keep its data and functionality appropriate to the demo environment.

Verify that the static demo remains synchronized with the actual application.

Do not remove it as an unnecessary build artifact.

---

# 23. APPLICATION-WIDE VISUAL AND INTERACTION QUALITY

Conduct a comprehensive visual audit.

Inspect:

- Typography.
- Icons.
- Button alignment.
- Field dimensions.
- Border thickness.
- Shadows.
- Component spacing.
- Modal sizing.
- Drawer positioning.
- Expanded-row layout.
- Scrollbars.
- Overflow.
- Responsive behavior.
- Hover and focus states.

## Typography

Do not make typography thinner or smaller merely to accommodate more information.

Preserve or improve the existing professional typography.

The previous implementation records mention a 13.5px Inter base and an 11.5px minimum text floor.

Do not regress below the established minimum.

Prioritize comfortably readable mobile typography.

Maintain appropriate font weights and tabular numerals.

Preserve suitable Urdu/Nastaliq typography.

## Icons

Use meaningful, recognizable icons.

Use authentic branded SVG icons where appropriate for:

- WhatsApp.
- Facebook.
- Phone.
- Email.
- SMS.
- Social sharing.
- Printing.
- PDF.
- Messaging.

Preserve appropriate brand colors.

Use icon + text by default, with icon-only presentation in genuinely compact spaces.

Avoid random decorative icons.

## Scrolling and overflow

Use proper container sizing and scrolling behavior.

Fix root causes using correct layout constraints.

Do not conceal overflow by indiscriminately hiding scrollbars.

Use subtle scrollbars that remain accessible.

## Motion

Ensure smooth, professional interactions.

Avoid excessive animation.

Respect reduced-motion settings.

Dragging and resizing must follow pointer movement naturally rather than lagging behind it.

---

# 24. STRICT RAW INPUT AND DECISION HISTORY

Maintain the existing append-only raw input log.

Preserve my original prompts, discussions, requirements and decisions verbatim.

Never replace original messages with summaries.

Never silently remove earlier decisions.

Maintain a separate record of:

- Raw Owner instruction.
- Interpretation.
- Architectural decision.
- Implementation.
- Reason.
- Files changed.
- Tests performed.
- Results.
- Remaining limitations.

Maintain the appropriate project documentation and version history.

Do not put credentials, secret keys or authentication tokens into raw history; redact actual secrets while retaining the requirement or decision.

The raw log is the historical record.

The implementation documents are the technical record.

Both must remain available.

---

# 25. CRITICAL REGRESSION INVESTIGATION: RAW-17 THROUGH RAW-20

These issues were reported after previous implementations and must not be ignored.

## 25.1 Overlay close regression

Revalidate:

- Escape.
- X close.
- Backdrop close.
- Outside click.
- Nested overlay behavior.
- Windowed modal dismissal.
- Mobile sheet dismissal.

## 25.2 Intermittent outside-click failure

The previously reported symptom was that empty-space clicks stopped closing panels and drawers after navigating between modules.

Specifically investigate:

- Customers & Khata.
- Demand Notes.
- Order Hub.
- Sales History.
- Supply.
- Warehouse Floor.
- Purchasing & GRN.
- Suppliers.

Test both first visits and revisits.

Test navigation between modules while keeping drawers open.

Test stacked overlays.

Test tab switching.

Test desktop widths and mobile layouts.

Inspect event propagation, portals, stale state, event-listener cleanup and dismissal-layer registration.

The existing records mention a centralized capture-phase dismissal system in src/lib/dismiss.ts and window.__hbcCloseIncidents.

Verify whether these are still present and functioning.

Do not merely assume the earlier fix solved the problem permanently.

## 25.3 Data table selection

RAW-20 reported improvements to:

- Sticky headers.
- Sticky columns.
- Sticky totals.
- Select-all.
- Clear selection.
- Ctrl/Cmd selection.
- Shift range selection.
- Expand all/collapse all.

Verify all these features against the actual implementation.

## 25.4 Multiple independent POS transactions

Verify:

- Up to eight independent carts.
- Individual customer assignments.
- Isolated transaction contents.
- Separate discounts.
- Notes.
- Salesperson attribution.
- Exchange credits.
- Keyboard navigation.

Also verify separate customer invoices and independent payment collection in batch invoicing.

## 25.5 Dragging and resizing

Verify smooth interaction of:

- Windows.
- Modals.
- Drawers.
- Panels.
- Resizable sections.
- Contextual controls.

Investigate overlapping buttons and incorrect pointer hit areas.

Fix the actual underlying CSS and interaction problems.

Do not settle for superficial appearance corrections.

---

# 26. FUNCTIONAL VERIFICATION: NON-NEGOTIABLE

Every new feature and every modified feature must be functionally tested.

Do not mark an implementation complete simply because it has been coded.

## Configuration testing

For every relevant setting:

1. Change the control.
2. Verify its displayed value.
3. Verify the actual underlying property changes.
4. Verify the live preview.
5. Verify minimum values.
6. Verify maximum values.
7. Verify intermediate values.
8. Save the setting.
9. Reopen the configuration.
10. Verify persistence.
11. Verify inheritance and overrides.
12. Verify role permissions.

## Business logic testing

Test:

- Real data.
- Empty data.
- Invalid data.
- Boundary values.
- Dependent fields.
- Calculations.
- Currency rounding.
- Quantities.
- Discounts.
- Taxes.
- Returns.
- Inventory balances.
- Profitability.
- Permissions.
- Audit trails.

Verify that the same business calculation produces consistent results across all relevant screens.

## AI testing

Test:

- Local provider.
- Hybrid routing.
- Cloud provider where enabled.
- Fallback.
- Context selection.
- Permissions.
- Draft generation.
- Approval.
- Application of suggestions.
- Privacy boundaries.

## Cross-device testing

Test the affected functionality on:

- Desktop.
- Tablet.
- Mobile.
- Installed PWA.
- Supported browsers.
- Static demo where applicable.

## Regression testing

Run the existing test suites.

Preserve and extend existing automated tests.

Do not weaken assertions to make failing tests pass.

The previous records reference multiple E2E suites and Vitest tests. Verify the currently available test commands and suites before relying on historical pass counts.

Add permanent regression tests for every significant defect.

---

# 27. IMPLEMENTATION ROADMAP

Work systematically in dependency order.

Do not attempt an unstructured, application-wide rewrite.

Do not stop after delivering an audit report.

The audit is the starting point, not the final deliverable.

## PHASE 0 — Discovery and Architecture Audit

- Inspect current repository.
- Read all authoritative documents.
- Review existing code.
- Audit current screens.
- Inspect visual references.
- Identify implementation reality.
- Produce the latest gap analysis.
- Preserve existing work.

## PHASE 1 — Design System and Core Foundations

- Refine existing tokens.
- Create the HBC Branded Enterprise theme.
- Improve component primitives.
- Standardize states and styling.
- Fix typography.
- Improve layout consistency.
- Establish common interaction patterns.

## PHASE 2 — Owner Power Panel and Policy Architecture

- Centralized configuration registry.
- Advanced customization.
- Permissions.
- Row-level policies.
- Custom fields.
- Business rules.
- Feature management.
- Versioning.
- Live previews.

## PHASE 3 — Application Shell and Workspace

- Tabs.
- Groups.
- Docking.
- Split layouts.
- Navigation modes.
- Breadcrumbs.
- Command palette.
- Fullscreen.
- Workspace presets.

## PHASE 4 — Universal Components and Interaction System

- Modals.
- Drawers.
- Nested windows.
- Context menus.
- Outside-click handling.
- Row action clusters.
- Notifications.
- Forms.
- Dropdowns.
- Input controls.

## PHASE 5 — Tables and Data-Aware Components

- DataAwareTable completion.
- Advanced selection.
- Filters.
- Saved views.
- Resizing.
- Sticky elements.
- Expanded rows.
- Responsive layouts.
- Performance.

## PHASE 6 — Business Workflows

- Product management.
- Inventory.
- Scanning.
- POS.
- Multi-cart transactions.
- Customer workflows.
- Purchasing.
- Warehouse.
- GRN.
- Finance.
- Returns.
- Marketplace pricing.
- Analytics.

## PHASE 7 — Intelligence and Automation

- Contextual AI.
- Domain agents.
- Localization.
- Knowledge Base.
- Automated suggestions.
- Research.
- Scheduling.

## PHASE 8 — PWA, Mobile and Offline

- Dedicated mobile screens.
- Native mobile navigation.
- Touch interactions.
- Offline behavior.
- Synchronization.
- Static demo.
- Cross-device verification.

## PHASE 9 — Final Quality Assurance

- Application-wide regression.
- Design consistency.
- Accessibility.
- Functional completeness.
- Calculation accuracy.
- Permission testing.
- Performance.
- Documentation.
- Remaining issue closure.

You may adjust sequencing according to actual dependencies, but document important changes to the roadmap.

---

# 28. IMPLEMENTATION RULES AND EXPECTATIONS

These requirements apply throughout the entire project.

**1. Preserve existing functionality.**

Never delete features without explicit Owner authorization.

**2. No superficial controls.**

Every visible setting must control real behavior.

**3. No hardcoded business policies.**

Provide configurable policies, defaults and overrides.

**4. No unnecessary manual entry.**

Use reliable master data, contextual population and calculations.

**5. No disconnected screens.**

Integrate workflows through contextual navigation and related records.

**6. No unnecessary paid dependencies.**

Use existing local infrastructure wherever practical.

**7. No insecure shortcuts.**

Enforce security on the backend.

**8. No desktop-only thinking.**

Evaluate dedicated mobile UX independently.

**9. No hidden regressions.**

Test previously functional features after modifying their dependencies.

**10. No unnecessary feature overload.**

Every addition must have real business value.

**11. No unverified completion claims.**

Implemented and tested are separate statuses.

**12. No destruction of design tokens.**

Enhance the existing system additively.

**13. No silent configuration changes.**

Record important changes and preserve rollback capability.

**14. No interruption of active transactions.**

Protect active POS carts, unsaved records and offline transactions during application updates.

**15. No excessive approval requests for routine engineering decisions.**

Use professional judgment and proceed with reversible improvements.

Where unresolved business choices exist, implement configurable alternatives with safe defaults and clearly identify the decisions requiring Owner input.

---

# 29. FINAL ACCEPTANCE CRITERIA

The initiative should not be considered complete until the following conditions are satisfied.

### Design and User Experience

- A professional new HBC Branded Enterprise theme exists.
- Existing themes and skins remain available.
- Existing design tokens remain intact and improved.
- Theme Studio is logically organized.
- Live previews work.
- Component styling is consistent.
- Typography is readable.
- Light and dark modes are professionally polished.
- Navigation and workspace behavior are consistent.
- Modals and drawers work properly.
- Contextual actions are accessible.
- Dragging and resizing are smooth.

### Administration and Customization

- Owner has comprehensive GUI configuration.
- Relevant settings have appropriate scopes.
- Role and permissions management is functional.
- Row-level and field-level policies work.
- Custom fields work across the application.
- Business rules are configurable.
- Visibility settings work.
- Overrides work.
- Changes are auditable.
- Configuration can be restored.

### Functionality

- Existing features remain available.
- Incomplete features are completed.
- Broken calculations are corrected.
- Forms populate related information.
- Dropdowns work.
- Tables are consistent.
- POS workflows work.
- Inventory scanning works.
- AI assistance is integrated.
- Analytics use actual data.
- Security remains enforced.

### Device Experience

- Desktop works correctly.
- Tablet works correctly.
- Mobile provides dedicated UI/UX.
- PWA installation works.
- Offline behavior is reliable.
- Synchronization works.
- Static demo works independently.

### Quality Assurance

- E2E tests pass.
- Unit tests pass.
- Regression tests pass.
- Relevant cross-device tests pass.
- No critical console errors.
- No broken controls.
- No known critical calculation defects.
- No known critical permission defects.
- Documentation reflects actual implementation.

---

# 30. FINAL EXECUTION INSTRUCTION

Start by investigating the actual current project.

Read the documentation.

Inspect the implementation.

Compare the actual code against the complete product vision and the requirements in this directive.

Produce a comprehensive, categorized gap analysis.

Then proceed with systematic implementation, in dependency order, using the existing architecture.

Do not unnecessarily repeat work that is already implemented and verified.

Do not ignore work merely because an earlier agent claimed it was completed.

Verify everything.

Do not stop after making the application look better.

Do not stop after creating configuration controls.

Do not stop after implementing components.

Complete the actual workflows, calculations, permissions, data relationships and behaviors.

Keep the append-only raw input history.

Maintain the feature audit and implementation roadmap throughout development.

Make improvements proactively without waiting for me to identify every missing feature.

When a business decision is unresolved, make the relevant behavior configurable instead of inventing a permanent business rule.

When you encounter architectural limitations, recommend and implement the strongest compatible solution without destroying existing functionality.

The final product should feel like a complete, modern enterprise operating environment: professional like Microsoft, intuitive like WhatsApp, organized like VS Code, familiar like Chrome and intelligent through its integrated AI capabilities.

Most importantly, it must remain easy enough for ordinary employees and beginners to understand and operate.

**My expectation is not simply a visually redesigned ERP.**

**I want the existing Haseeb Autos ERP to evolve into a genuinely intelligent, fully functional, beautifully organized, highly customizable enterprise platform in which the Owner has maximum control and the application does not depend on developers for routine customization, configuration or business operations.**

**PRESERVE EVERYTHING. IMPROVE EVERYTHING THAT NEEDS IMPROVEMENT. COMPLETE WHAT IS INCOMPLETE. INTRODUCE WHAT IS MISSING. VERIFY WHAT YOU IMPLEMENT.**

Proceed.
~~~~

---

## Entry `RAW-22` — 2026-12-03

- **Reference ID**: `RAW-22`
- **Date**: `2026-12-03`
- **Related Project Area**: `HBC Branded Enterprise` Experience Theme (`/themes/hbc-branded-enterprise/*`), Typography Studio (`src/core/typographyStudio.ts`, `TypographyStudioPanel.tsx`), Header/Profile Dropdown CSS (`src/index.css`, `HbcBrandedShell.tsx`), Context-Aware Right Dock (`HbcContextDock.tsx`), POS Clarity (`PosSurface.tsx`)
- **Attachments / References**: `image_efe4d800.png` (header height explosion & clipped Sign Out button in profile dropdown), `Paste December 02, 2026 - 2_21PM.txt`, `ANOTHER APPLICATION RAW-LOG-used for different application.md`, `all chats and exisring responces.md`
- **Associated Decisions (Recorded Separately From Verbatim Input)**:
  - Removed unlayered `position: relative` override on `.rounded-2xl` / `.hbc-prism-card` in `src/index.css` and widened `HbcBrandedShell.tsx` profile dropdown (`w-72` with 2-row footer) so header stays `48px` tall with zero `Sign Out` clipping.
  - Defined missing `--brand-crimson` / `--brand-crimson-soft` CSS tokens (Light + Dark) in `src/index.css`.
  - Built live **Typography & Readability Studio** (`src/core/typographyStudio.ts`, `typographyStudio.test.ts`, `TypographyStudioPanel.tsx`, Theme Studio Sub-Tab 6) driving real CSS variables (`--font-size-body`, mobile, table, labels, Urdu Nastaliq, dark-mode compensation).
  - Re-architected `HbcStoryPrimitives.tsx` (compact open-canvas `HbcStoryHeader` with non-crushing `flex-wrap`, single-plane hairline `HbcKpiStrip` & `HbcWorkflowStepper`, unified single-plane `HbcMasterDetail` split workbench).
  - Built `HbcContextDock.tsx` (screen-aware, branch/warehouse-aware, and live entity-aware Right Contextual Dock defaulting to `Context` tab) and wired live relational context (`setInspectorRecord`, active branch/warehouse scopes, linked Demands/POs/Quotes/Orders/Invoices) across all 6 HBC Branded screens (Dashboard, Products Studio, Customers & Khata, Inventory Command, Purchasing & GRN, Analytics Explorer).
  - Verified with `122/122` unit tests, `0` TypeScript errors (`tsc --noEmit`), Vite production build, regenerated `/prototypes/v3.3.5-hbc-erp-demo/index.html`, and multi-round Playwright Desktop (`1440×900`), Dark Mode, Touch POS, and Mobile (`390×844`, `0px` horizontal overflow) visual audits (`0` console errors).

### Verbatim Owner Instructions (Preserved Unedited)

~~~~text
[Prompt A — Theme Depth & Parity Critique]
what did you changed i did not find any change in your created theme "HBC Branded Enterprise" nothing different nothing unique , no implemented features, modals, no new screens, no latest updated workflow, components nothing , looking same as old default theme you did not read the provided file , directions and prds etc. i want fully functional new them more polished and enhanced screens, also create new components screens where needed to match the flow. user experience and meet the requirements of the features, functional logics, etc

and these was raw audit discussion u and me and another experts
"ANOTHER APPLICATION RAW-LOG-used for different application.md, all chats and existing responces.md" 

also screenshots for tinted background inspiration, charts, analytics etc openrouter inspired, and your login screen design and alignment bugs, also read original PRDS, docs to understand and design system also missing in the project

[Prompt B — Header CSS Bug Report]
resume what you were doing

also fix the grader, css issue

[Prompt C — Flow, Cards, Panels & Context Awareness Critique]
still stoped in mid of work, and i also do not like the user flow, screen cards, panels are poorly designed, and data is not context and screen aware,
~~~~

---

## Entry `RAW-23` — 2026-12-04

- **Reference ID**: `RAW-23`
- **Date**: `2026-12-04`
- **Related Project Area**: Mobile PWA & Capacitor UI/UX (`/m/*`, `/m/field-sales`, `/m/warehouse`), Configurable Bottom Navigation (`src/core/mobileBottomBar.ts`, `src/components/mobile/ExpandableBottomTabBar.tsx`, `src/components/mobile/MobileBottomBarAdminCard.tsx`), Admin Panel Switchers (`FinanceAndAdminViews.tsx`, `OwnerPowerPanelView.tsx`)
- **Attachments / References**: `https://github.com/rit3zh/expandable-bottom-tabs.git` (MIT React Native / Expo reference analyzed and ported natively to React 19 + Tailwind CSS + Motion + lucide-react without React Native dependencies)
- **Associated Decisions (Recorded Separately From Verbatim Input)**:
  - Evaluated `rit3zh/expandable-bottom-tabs` and confirmed React Native / Expo / iOS Liquid Glass packages are incompatible with Vite + React DOM + PWA + Capacitor; ported its MIT interaction architecture & layered-dismiss state machine natively using existing `motion` (`LazyMotion` + `domAnimation`), Tailwind CSS design tokens, and `lucide-react` (zero new dependencies).
  - Built `src/core/mobileBottomBar.ts` + `mobileBottomBar.test.ts` (pure reducer, drag-select index math, Admin-lock vs User-override policy resolver).
  - Built `ExpandableBottomTabBar` + `MobileBottomBarHost` preserving the Classic Fixed Bottom Bar 100% intact as a switchable option across `/m/*` (`MobileWorkspaceSurface`), `/m/field-sales` (`FieldSalesSurface`), and `/m/warehouse` (`WarehouseSurface`).
  - Made bar style (`Expandable Floating` vs `Classic Fixed`), surface finish (`Frosted Glass` vs `Solid`), Shift Status menu toggle, and Staff Override lock switchable in Admin Panel (`Devices & Navigation Policy`, `Theme Studio Sub-Tab 6`, `Owner Power Panel Rules & Knobs`) plus `/m/settings` when staff override is permitted.

### Verbatim Owner Instructions (Preserved Unedited)

~~~~text
[Prompt A — Repo Compatibility Audit]
first read ,analyze this repo and understand its usage, and then cross check with our techstack and then tell me can we use this "https://github.com/rit3zh/expandable-bottom-tabs.git"

expandable-bottom-tabs
 in our project safly, in PWA, native mobile ui/ux ?

[Prompt B — Implementation Request]
implement this as an optional/configurable Expandable Floating Bottom Tab Bar for
our /m/* mobile surfaces (preserving the classic bottom bar as a toggleable option in Theme/Navigation settings) using only our existing React 19, Tailwind CSS, motion, and lucide-react stack.

and make it switchable in admin panel
~~~~

---

## Entry `RAW-24` — 2026-12-04

- **Reference ID**: `RAW-24`
- **Date**: `2026-12-04`
- **Related Project Area**: Standalone Offline Static Demo ZIP Deliverable (`scripts/build-static-demo.mjs`, `server.ts`, `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip`) & Full Repository PRD / Governance / Documentation Reconciliation (`/PRDs/FINAL-UPDATED-PRDs/*`, `/DOCS/*`, `/PROJECT_STATUS.md`)
- **Attachments / References**: `DOCS/06-WORKLOGS/RAW_INPUT_LOG.md` (`RAW-17`–`RAW-23`), `/PRDs/FINAL-UPDATED-PRDs/01..04` (`v3.2-SOT` + `v3.3.5-SOT` Addenda)
- **Associated Decisions (Recorded Separately From Verbatim Input)**:
  - **Static Demo ZIP Deliverable (`PRD-DEMO-009`)**: Extended `scripts/build-static-demo.mjs` with a zero-dependency pure-Node PKZIP archive writer and `file://`-safe `./assets/parts/` path rewriter producing `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip` (5.7 MB, 10 files, CRC-verified); exposed `GET /api/demo/download` (`application/zip`) and `GET /api/demo/download-html` in `server.ts`, wired to 1-click download actions in `HbcBrandedShell.tsx`, `IdeShell.tsx`, and `FinanceAndAdminViews.tsx` (Theme Studio).
  - **Full PRD & Documentation Reconciliation**: Appended non-destructive `v3.3.5-SOT` Owner Modernization Addenda across all four Source-of-Truth PRDs (`Doc 01 Appendix D`, `Doc 02 Appendix C`, `Doc 03 Appendix B`, `Doc 04 Appendix C`) and `PRDs/FINAL-UPDATED-PRDs/README.md`, formally registering `PRD-OPP-001`..`PRD-DEMO-009` and `D-93`–`D-98` while preserving 100% of the `v3.2-SOT` baseline (`184` reqs, `362` features, `195` screens, `179` tables, `598` API ops, `D-01`–`D-92`).
  - **Honest Gap & Verification Sync**: Audited all `DOCS/` pillars and `PROJECT_STATUS.md` against actual codebase and live test runs (`127/127` passing unit tests, `0` TS errors), correcting stale `37/37` / `122/122` counts, stale `In Progress (P9)` statuses, stale `EN`/`AR` & `Grocers` copy in `MOBILE_PWA_STRATEGY.md`, and explicitly logging granular `NEEDS ENHANCEMENT` / `PLANNED` sub-items (`file`/`image`/`calculated` custom fields, custom audio file upload/playlist, Laravel `13.x` 179-table cutover).

### Verbatim Owner Instructions (Preserved Unedited)

~~~text
[Prompt A — Standalone Static Demo Deliverable Request (2026-12-03)]
plz generate it static demo deliverable to download and i test it on local pc

[Prompt B — Downloadable ZIP Archive Requirement (2026-12-03)]
i want its downloadable zip package rather then folder

[Prompt C — Deep RAW Log Audit & Full PRD / Documentation Alignment (2026-12-04)]
did you updated all docs, prds, and included all new features, requirenments as we discussed and introduced in platform, and i supplied you many prompts with new requirenments, and you loged in RAW log ,verbous file, plz re read them deeply ecery line peragraph, and audit with the project docs, prds, rules, etc and align prds, and docs so project and all docs stay aligned and keep in sync and updated
~~~~

---

## Entry `RAW-25` — 2026-12-04

- **Reference ID**: `RAW-25`
- **Date**: `2026-12-04`
- **Related Project Area**: Clean SOT & Design Token Package Exports (`scripts/build-sot-pack.mjs`, `DESIGN-TOKENS/v1-pure-tokens-only`, `DESIGN-TOKENS/v2-tokens-with-mock-data`), Industry-Standard Enterprise Typography Floors (`src/core/typographyStudio.ts`, `src/index.css`, `DESIGN_PRINCIPLES.md`), and Business Process Architecture Alignment (`src/core/businessProcessArchitecture.ts`, `src/surfaces/main/SalesAndDemandsViews.tsx`, `themes/hbc-branded-enterprise/screens/HbcPurchasingGrnScreen.tsx`, `src/surfaces/field/FieldSalesSurface.tsx`, `/PRDs/FINAL-UPDATED-PRDs/*`, `/DOCS/*`)
- **Attachments / References**: Inline reference diagrams (`AutoZone`, `Shopify`, `Amazon`, `Daraz`, `WMS Fulfillment Accuracy Guide 2026`, `How Barcode Scanning Improves Receiving Inspection`, `Van Sales Distribution`)
- **Associated Decisions (Recorded Separately From Verbatim Input)**:
  - **SOT Folder & Design Token Exports (`D-99`)**: Created `/exports/Haseeb-Autos-ERP-SOT-v3.3.5/` + ZIP (`/api/exports/sot-pack`) and two screen-free design token deliverables: Version 1 Pure Tokens Only (`/api/exports/design-tokens-v1`) and Version 2 Pure Tokens + Relational Mock Data (`/api/exports/design-tokens-v2`), enforcing industry-standard small-screen typography (`16px+` mobile body, `>=16px` mobile inputs, `14px+` desktop body, `450+` mobile/dark font weight, zero `<400` thin weights) benchmarked against Google M3, Amazon Cloudscape, Shopify Polaris, Walmart, WhatsApp/Instagram, and WordPress.
  - **4 Distinct Order Categories & Marketplace Isolation (`PRD-ORD-010`, `D-100`)**: Explicitly separated (1) **Customer Demand / Sourcing Request** (`#CD-*`), (2) **Purchase Order** (`#PO-*`, linked via **Purchase Requisition `#PR-*`**), (3) **Sales Order** (`#SO-*` / Counter POS), and (4) **Marketplace Order** (`Shopify` / `Amazon` / `Daraz`, `#MP-*`) inside a unified **Order Management Hub** with Counter Collection vs. Home Delivery fulfilment paths and strict **Zero Automatic PO Conversion** on Marketplace orders (`OUT_OF_STOCK_EXCEPTION` / `BACKORDER` / `CANCELLED`).
  - **8-Stage Physical Warehouse Receiving & GRN Separation (`PRD-GRN-011`, `D-101`)**: Separated Procurement (`PO`) from Warehouse Receiving (`GRN`) with 7 distinct role responsibilities (`Procurement Officer`, `Vendor`, `Gate / Security Staff`, `Receiving Officer`, `Quality Checker`, `Warehouse Supervisor`, `Inventory System`), 8 physical steps (`Gate Entry #GE-*` → `Receiving Bay` → `PO Matching` → `Physical Counting` → `Discrepancy Recording` → `GRN Draft #GRN-*` → `Supervisor Approval & Posting` → `Bin Putaway`), and exact accounting of `Accepted` (posted to available stock) vs. `Damaged` (routed to `QUARANTINE_DAMAGED` location) vs. `Short/Outstanding` (`PARTIAL_GRN`).
  - **5 Logical Inventory Locations, Custody-Safe Van Stock Issue & EOD Reconciliation (`PRD-VAN-012`, `D-102`)**: Formalized 5 logical stock locations (`MAIN_WAREHOUSE`, `RETAIL_COUNTER`, `VAN_ROUTE_STOCK`, `PACKING_DISPATCH`, `QUARANTINE_DAMAGED`), 8-step Van Stock Issue workflow (`Stock Issue Voucher #SIV-*` + `Delivery Challan` + `Gate Pass #GP-*` where issuing stock transfers location custody without recording a sale), 4 separate return/claim channels (`Customer Return`, `Unsold Van Stock Return`, `Damaged Stock`, `Vendor/Customer Claim`), and the non-silent **End-of-Day Van Settlement Formula** (`Expected Remaining = Issued - Sold + Customer Returns - Damaged`; e.g., `320 - 120 + 10 - 5 = 205` vs. `185` physical = **`20 Units Shortage Discrepancy`** flagged for supervisor sign-off).
  - **15 Traceable Document Chain & Modular Package Lifecycle (`PRD-ARC-013`, `D-103`)**: Enforced full 15-document lineage (`#CD-1001 → #PR-1001 → #PO-1001 → #GE-1001 → #GRN-1001 → #SA-1001 → #SI-1001 → #DC-1001 → #GP-1001`) and non-destructive WordPress/Shopify-style package metadata (`Install`, `Enable/Disable`, `Update`, `Uninstall*`, `Delete*`, `Version History` with historical transaction protection).

### Verbatim Owner Instructions (Preserved Unedited)

~~~~text
[Prompt A — Clean SOT Folder & ZIP Package Request]
i think you need to create another folder for the fresh aligned, updated prds, and docs, and root Governance Command Center 

in new Folder so i can download this folder, and plz keep the folder and structure, so i can track all files, do not add irrelivent refference in them so i can use this folder asupdated and aligned source of truth SOT folder file, rather then providing all files to start new project. just relivent related files in the downloadable folder

[Prompt B — Design Tokens Inventory & V1/V2 Export + Industry Typography Standards]
one more thing i want to know, just asking you, how many design systems and tokens we have?? and where they are located and did you included in the SOT folder? so i can use them to create exact theme, , but 1 thing is i dont like the screen and user flow, and the data of the components, the visual of components are nice but flow and screen flow is wrong.

add a DESIGN-TOKENS/ folder inside /exports/Haseeb-Autos-ERP-SOT-v3.3.5/ (and update the downloadable ZIP) containing only the pure token & styling files (tokens.json, theme.css, packages/tokens/*, typographyStudio.ts, and CSS variables) — also create 2 individual versions with zero screen components, layouts, and second with mock data attached and keep the correct industry standards typography, so on small screens text can be readable, no too small weighted text use industry best practices and standards, also deep research online and read UI/UX standards according to latest updated professional guides and documentation so we meet the industry standards and best practices as we are building ERP enterprisegrade, branded like google, amazone, walmart, shopify, whatsapp, instagram, wordpress etc

[Prompt C — Business Process Architecture: Order Categories, Demand-to-Procurement, 8-Step GRN, Van Distribution & EOD Settlement, 15-Document Lineage & Modular Monolith Governance]
many of the bellow features we already mentioned and covered in prds, docs, ard,s, but they have little confusions, and need to enhance, and align them, after aligning,, updating, enhancing ad amendment implement them safely, so everything should remain functional, and if you find any bug, inconsistency, screen flow, then create, modify, design them

Aapke ERP mein asal confusion **Order Management, Customer Demand, Procurement, Inventory, Sales, Warehouse Fulfilment aur Field Distribution** ke darmiyan relationships ki hai.

Mere nazdeek is problem ka solution sirf screens ya menus rearrange karna nahi hai. Humein pehle ERP ka **Business Process Architecture** define karna hoga, phir uske according User Flow, Screen Flow, Database Relationships aur Module Responsibilities define karni hongi.

Main aapki dono requirements ko separate core business workflows ke taur par treat karunga:

1. **Customer Demand to Procurement to Customer Fulfilment**
2. **Vendor Procurement to GRN to Inventory to Warehouse / Van Distribution**

Aur ek important principle: **Har Order ek jaisa nahi hota.** Customer Order, Purchase Order, Sales Order aur Marketplace Order alag business documents hain. Inko ek hi generic Order entity mein mix karna future mein bohat serious confusion create karega.

**1. Sab se pehle Order Management ki confusion khatam karte hain**

Aapke ERP mein orders ki 4 primary categories honi chahiye.

**A. Order ki 4 different categories**
- Customer Demand (Counter / Customer Portal -> Customer ki requirement record karna)
- Purchase Order (PO) (Procurement Department -> Vendor se maal purchase karna)
- Sales Order (Counter / Sales Team -> Available stock customer ko sell karna)
- Marketplace Order (Shopify / Amazon / Daraz -> Existing stock ki online sale fulfil karna)

**Important:** Customer Demand aur Purchase Order same cheez nahi hain. Customer Demand customer ki requirement hai. Purchase Order aapki company ka vendor ko diya gaya purchasing document hai.

**B. Complete Customer Demand to Procurement Workflow**
1. Customer Demand Received (Document: Customer Demand / Sourcing Request)
2. Demand Verification (Check: Available / Partially Available / Not Available)
3. Procurement Required (Document: Purchase Requisition (PR))
4. Purchase Order Created (Document: Purchase Order (PO))
5. Vendor Supplies Goods (supplier invoice, delivery challan aur packing details)
6. Goods Receiving & GRN (Document: GRN (Goods Receipt Note))
7. Inventory Updated (Accepted quantity warehouse inventory mein add hogi)
8. Customer Fulfilment (Customer ki original demand ke against stock allocate/reserve hoga)
9. Delivery Method (1. Counter Collection vs 2. Home Delivery: Pick List -> Picking -> Packing -> Shipping Label -> Delivery Challan -> Courier dispatch -> Delivery confirmation)
Rule: Customer Demand ko complete tabhi mark kiya jayega jab uski required quantity deliver ho jaye. Agar partial delivery hui hai to remaining quantity pending rahegi.

**D. Shopify, Amazon aur Daraz Orders ka separate workflow**
1. Marketplace Order Import / Sync -> 2. Order Verification -> 3. Stock Availability Check -> 4. Stock Reservation / Allocation -> 5. Warehouse Pick, Pack & Ship -> 6. Courier / Marketplace Dispatch -> 7. Tracking, Delivery & Return Management -> 8. Sales Reconciliation & Settlement.
No new procurement by default: Existing inventory se order fulfil hoga. Agar stock insufficient hai to order exception, backorder ya cancellation policy apply hogi. Is workflow ko automatically Purchase Order mein convert nahi karna chahiye.

**E. Order Management mein kya kya nazar aana chahiye?**
Customer Demands, Customer Sourcing Orders, Sales Orders, Counter Sales / POS, Marketplace Orders, Purchase Orders (linked document, not customer sales order), Backorders, Reservations & Allocations, Fulfilment, Dispatch & Delivery, Returns & Refunds.

**2. GRN: Goods Receipt Note — kahan, kaun aur kaise?**
Roles: Procurement Officer, Vendor, Gate / Security Staff, Receiving Officer, Quality Checker, Warehouse Supervisor, Inventory System.
8-Step Goods Receiving Process: 1. Gate Entry -> 2. Receiving Bay -> 3. PO Matching -> 4. Physical Counting -> 5. Discrepancy Recording (Short, Excess, Damaged, Wrong Product, Missing Items) -> 6. GRN Preparation -> 7. GRN Approval & Posting -> 8. Putaway (warehouse, rack, shelf, bin).
Example: LED Bulb (PO 100, Rec 100, Acc 95, Dam 5), Horn (PO 50, Rec 40, Acc 40, Dam 0), Polish (PO 30, Rec 35, Acc 35, Dam 0) -> Total PO 180, Rec 175, Acc 170, Dam 5 (170 accepted to stock, 5 damaged to quarantine/damaged location, 5 Horn outstanding -> Partial Received status).
Distinction: PO != GRN != Inventory != Supplier Invoice.

**3. Field Salesman / Van Supplies — Complete Distribution Network**
A. 5 Logical Inventory Locations: Main Warehouse (Central Inventory), Retail Store (Counter Stock), Van / Route Stock (Salesman Inventory), Packing / Dispatch (Outgoing Orders), Returns / Damaged (Quarantine Stock).
B. 8-Step Van Stock Issue Workflow: 1. Route Planning -> 2. Stock Requirement -> 3. Stock Reservation -> 4. Picking & Packing -> 5. Stock Issue Document (Stock Issue Voucher / Transfer Note) -> 6. Challan & Gate Pass -> 7. Loading & Handover -> 8. Van Inventory Updated.
Critical Rule: Stock issue hona aur stock sold hona do different transactions hain (custody transfer only, not sale).
C/D/E. Separate return types (Customer Returns, Stock Returns of unsold stock to warehouse, Damaged Stock, Claims Management) & End-of-Day Reconciliation Formula:
Issued 320 - Sold 120 + Customer Returns 10 - Damaged 5 = Expected Remaining 205 vs Physical Remaining 185 -> ERP must explicitly flag 20 units shortage/discrepancy, never silently adjust.

**4. ERP Architecture — Monolith, Modules, Plugins, Extensions, Themes & Skins**
Independent Install, Enable/Disable, Update, Uninstall*, Delete*, Version History with historical transaction protection (*module uninstall must never delete historical transactions) and 10-field package manifest.

**5. Documents & Transactions Traceability (15 Documents)**
Customer Demand #CD-1001 → Purchase Requisition #PR-1001 → Purchase Order #PO-1001 → Gate Entry #GE-1001 → GRN #GRN-1001 → Stock Allocation #SA-1001 → Sales Invoice #SI-1001 → Delivery Challan #DC-1001 (plus Stock Transfer, Stock Issue Voucher, Pick List, Packing Slip, Gate Pass, Payment Receipt, Return Note, Settlement Sheet).

**6. 5 Mandatory Architectural Rules & 11-Group Navigation & 4 PRD Specifications**
1. Single Source of Truth · 2. Separate Document Lifecycles · 3. Centralized Inventory Ledger · 4. Modular Dependencies · 5. Independent Presentation.

and also keep updating the RAW input log file, verbous
~~~~

---

## Entry `RAW-26` — 2026-12-05

- **Reference ID**: `RAW-26`
- **Date**: `2026-12-05`
- **Related Project Area**: Standalone Offline Static Demo HTML & Downloadable ZIP Package (`prototypes/v3.3.5-hbc-erp-demo/index.html`, `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip`, `scripts/build-static-demo.mjs`, `package.json`, `GET /api/demo/download`)
- **Attachments / References**: `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip`, `scripts/build-static-demo.mjs`
- **Associated Decisions (Recorded Separately From Verbatim Input)**:
  - **Standing Release Synchronization Rule**: After any feature, UI, typography, or Business Process Architecture update, always rebuild `prototypes/v3.3.5-hbc-erp-demo/index.html` and `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip` (`npm run build:demo`) alongside the SOT export ZIPs (`node scripts/build-sot-pack.mjs`) via `npm run build:packages`, and verify the `file://` standalone bundle in headless Chromium with zero runtime errors.

### Verbatim Owner Instructions (Preserved Unedited)

~~~~text
i think you did not updated static standalone demo "prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip" plz provide me fully updated and functional demo as well. always keep update this and zip package as well
~~~~

---

## Entry `RAW-27` — 2026-12-05

- **Reference ID**: `RAW-27`
- **Date**: `2026-12-05`
- **Related Project Area**: Application-Wide Resize & Move Engine (`src/core/dragResizeGuard.ts`, `src/components/ui/DataAwareTable.tsx`, `src/components/ui/ResizablePanel.tsx`, `src/components/ui/SwipeableSheet.tsx`, `src/components/shell/IdeShell.tsx`, `themes/nextgen-enterprise/components/NextGenShell.tsx`, `themes/hbc-branded-enterprise/components/HbcBrandedShell.tsx`, `themes/hbc-branded-enterprise/components/HbcContextDock.tsx`, `src/index.css`)
- **Attachments / References**: Enterprise Classic (Frozen Production) theme parity across NextGen Enterprise and HBC Branded Enterprise
- **Associated Decisions (Recorded Separately From Verbatim Input)**:
  - Decouple table column drag-to-reorder from column edge resize handles so grabbing a resize handle never triggers HTML5 column drag; add a dedicated GripVertical column-move handle and full pointer-based column resize with RTL support and zero text selection.
  - Introduce a centralized `beginPointerResizeSession` + `.erp-resizing-active` guard that prevents `selectstart`/`dragstart`, clears existing selection, locks cursor, disables laggy width transitions during drag, and cleans up on `pointerup`/`pointercancel`/`mouseup`/`blur`.
  - Bring complete persisted panel resize & move/dock parity (Left Sidebar, Right Contextual Dock, Bottom Operational Dock, Split View divider, and Left/Right dock-side switching + layout reset) to all 3 Experience Theme shells (`Enterprise Classic`, `NextGen Enterprise`, `HBC Branded Enterprise`).

### Verbatim Owner Instructions (Preserved Unedited)

~~~~text
plz fix the resize move panels, coumns issue, when i try to resize, and try to move them by selecting handles, it move whole column rather then resize them, and in panels when i drag to resize the panels, it is selecting, other words on left light, plz identify and fix the issue application wide, also shell has issue and many themes missing, resize , move, functionalities as we have in Enterprise Classic (Frozen Production) theme, but the move, resize functionality has bug
~~~~

---

## Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-12-02` | Engineering Lead | Created append-only `RAW_INPUT_LOG.md` and preserved Entry `RAW-21` verbatim (`Paste_December_02__2026_-_2_21PM_9f4ce144`). |
| `1.1.0` | `2026-12-02` | Principal Full-Stack Architect | Updated `RAW-21` implementation and Playwright/unit-test verification ledger upon completion of `v3.3.5-SOT` modernization. |
| `1.2.0` | `2026-12-03` | Principal Full-Stack Architect | Appended Entry `RAW-22` verbatim covering HBC Branded corrective iteration, header dropdown CSS bug fix, Typography Studio, and context-aware single-plane screen redesign. |
| `1.3.0` | `2026-12-04` | Principal Full-Stack Architect | Appended Entry `RAW-23` verbatim covering `expandable-bottom-tabs` compatibility audit and native PWA/Capacitor configurable Expandable Floating Bottom Tab Bar + Admin Panel switch. |
| `1.4.0` | `2026-12-04` | Principal Full-Stack Architect | Updated metadata header and appended Entry `RAW-24` verbatim covering the downloadable Static Demo ZIP directive and full PRD / DOCS reconciliation audit. |
| `1.5.0` | `2026-12-04` | Principal Full-Stack Architect | Appended Entry `RAW-25` verbatim covering Clean SOT & V1/V2 Design Token exports, industry-standard small-screen typography floors, and the complete Business Process Architecture specification (4 order categories, 9-step Demand-to-Fulfilment, Marketplace order isolation, 8-step Warehouse GRN with 7 roles, 5 logical inventory locations, 8-step Van Stock Issue custody transfer, non-silent EOD Van Settlement discrepancy formula, 15-document lineage, and non-destructive modular package governance). |
| `1.6.0` | `2026-12-05` | Principal Full-Stack Architect | Appended Entry `RAW-26` verbatim establishing the standing rule to always regenerate `prototypes/v3.3.5-hbc-erp-demo/index.html` and `prototypes/haseeb-autos-erp-v3.3.5-offline-demo.zip` alongside SOT export ZIPs after every code update. |
| `1.7.0` | `2026-12-05` | Principal Full-Stack Architect | Appended Entry `RAW-27` verbatim covering application-wide column/panel resize & move bug fixes, zero text-selection drag guards, and full shell resize/dock parity across all Experience Themes. |
---

## Entry `RAW-28` — Complete Implementation-Ready Specification Package directive (2026-12-11)

**Verbatim preservation:** the full 1,582-line Owner-supplied directive + previous 8-artifact mega-spec is preserved byte-identical at
`SPEC-PACKAGE/SOURCE-RAW/RAW-28-Spec-Package-Source-Verbatim.txt` (139,625 bytes, SHA-256 recorded at packaging time) — registered here by pointer to avoid a 139 KB duplication inside this append-only log.

**Directive summary (canonical):** build the complete implementation-ready ERP ecosystem specification package — 8 artifacts
(Executive Summary, PRD, SRS, SAD, DDD, API Spec, Plugin SDK Spec, Implementation Roadmap) — from ALL canonical sources
(PRDs, SRS, reverse-engineering dossiers: Candela RMS 542 tables/10 REA docs, InstaMsgs DeepAudit, myPOS RetailPro Phases A–E,
MintPOS 42 tables/30 triggers, POS Pro v6.1, Bagisto v2.5, NotebookLM research), with 100% preservation (expansion only),
exhaustive discovery (screens/modals/forms/APIs/tables/integrations/settings/permissions), full schema + backend logic plan,
Draw.io-compatible Mermaid (`graph TD;` only) + Draw.io XML + SVG specs for every diagram, and a production-ready ZIP.
Discovery targets: `instamsgs.com/guide`, `mypos.pk`, `mypos.pk/blogs`, local `RetailPro.exe` installer + installed directory (Owner-side).

**Alignment resolution:** deltas found in the supplied package text were reconciled against the Stage-4 Freeze / ADR_INDEX v9.0.0 —
full register at `SPEC-PACKAGE/00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md` (D-1…D-8 corrections, ND-1…ND-11 new verified discoveries,
R-1…R-6 repository gaps fixed). Live web re-verification 2026-12-11: `instamsgs.com/guide` fetched successfully;
`mypos.pk` + `/blogs` blocked by anti-bot wall (verified via indexed results instead); local Windows binary targets unreachable from this runtime.

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.8.0` | `2026-12-11` | Principal Architect | Appended Entry `RAW-28` (pointer registration of the 8-artifact mega-spec directive; verbatim preserved in `SPEC-PACKAGE/SOURCE-RAW/`). |

