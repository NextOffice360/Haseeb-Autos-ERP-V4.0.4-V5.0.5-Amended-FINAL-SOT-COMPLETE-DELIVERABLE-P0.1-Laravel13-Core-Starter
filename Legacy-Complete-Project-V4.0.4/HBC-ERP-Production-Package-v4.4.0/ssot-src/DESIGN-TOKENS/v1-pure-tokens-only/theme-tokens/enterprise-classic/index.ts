import React from 'react';
import {MainErpSurface} from '../../src/surfaces/main/MainErpSurface.tsx';
import {MobileWorkspaceSurface} from '../../src/surfaces/mobile/MobileWorkspaceSurface.tsx';
import type {ExperienceThemeDefinition} from '../../src/themes/themePacks.ts';

export const ENTERPRISE_CLASSIC_THEME_DEFINITION: ExperienceThemeDefinition = {
  id: 'enterprise-classic',
  name: 'Enterprise Classic (Frozen Production)',
  paradigm: 'Frozen IDE Shell · Classic Module & Screen Architecture',
  version: '3.6.0',
  installed: true,
  isDefault: true,
  description:
    'Active default frozen production theme preserving the proven IdeShell, MainErpSurface, and MobileWorkspaceSurface for mission-critical daily ERP operations.',
  dashboardLayout: 'Classic 5-Zone Executive & Operational Cards',
  navigationLayout: 'Collapsible Grouped IDE Sidebar + Docked VS-Code Tabs',
  workspaceStructure: 'Multi-Tab Split-View IDE Workspace',
  widgetPlacement: 'Top KPI Strip + Right AI/Inspector Rail + Bottom Outbox Dock',
  kpiLayout: 'Classic Executive Summary Cards',
  listAndCardViews: 'Expandable DataAwareTable Grids & Classic CRUD Modals',
  posLayout: '4-Region Speed Counter POS Terminal',
  customerPortalLayout: 'Isolated /m/shop Trade Catalog & Quick Basket Dock',
  mobileNavigation: 'Classic Mobile ERP Bottom Bar (/m/*)',
  recommendedSkinId: 'hbc-atlas',
  defaultEntryRoute: '/app/dashboard',
};

export const ClassicMainExperience: React.FC = () => {
  return React.createElement(MainErpSurface);
};

export const ClassicMobileExperience: React.FC = () => {
  return React.createElement(MobileWorkspaceSurface);
};

export default ENTERPRISE_CLASSIC_THEME_DEFINITION;
