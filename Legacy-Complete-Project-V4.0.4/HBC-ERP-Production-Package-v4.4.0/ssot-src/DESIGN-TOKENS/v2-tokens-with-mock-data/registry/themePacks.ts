import hbcAtlasTheme from '../../themes/hbc-atlas/index.ts';
import hbcAuroraTheme from '../../themes/hbc-aurora/index.ts';
import hbcBazaarTheme from '../../themes/hbc-bazaar/index.ts';
import hbcClassicProTheme from '../../themes/hbc-classic-pro/index.ts';
import {
  applyHbcBrandedPrefsToDom,
  loadHbcBrandedPrefs,
} from '../../themes/hbc-branded-enterprise/index.ts';
import {
  applyThemePackToDocument,
  auditThemeContrast,
  resolveThemePackId,
  type ThemeContrastAudit,
  type ThemeDensity,
  type ThemeGeometryTokens,
  type ThemeMode,
  type ThemePack,
  type ThemePackId,
  type ThemeTokenPalette,
} from '../../packages/tokens/index.ts';

export {
  auditThemeContrast,
  resolveThemePackId,
  type ThemeContrastAudit,
  type ThemeDensity,
  type ThemeGeometryTokens,
  type ThemePack,
  type ThemePackId,
  type ThemeTokenPalette,
};

/**
 * SKIN_PRESETS (also exported as THEME_PACKS for backwards compatibility):
 * Per ADR-009: A Skin (Brand Preset / Appearance Preset) controls ONLY visual styling:
 * Colors, Typography, Icons, Radius, Shadows, and Brand Assets.
 * It does NOT change Layouts, Navigation, Features, Widgets, or Information Architecture.
 */
export const THEME_PACKS: Record<ThemePackId, ThemePack> = {
  'hbc-atlas': hbcAtlasTheme,
  'hbc-aurora': hbcAuroraTheme,
  'hbc-bazaar': hbcBazaarTheme,
  'hbc-classic-pro': hbcClassicProTheme,
};

export const SKIN_PRESETS: Record<
  ThemePackId,
  ThemePack & {skinAlias: string; brandPresetLabel: string; controlsScope: string[]}
> = {
  'hbc-atlas': {
    ...hbcAtlasTheme,
    skinAlias: 'Corporate Blue',
    brandPresetLabel: 'Corporate Blue Skin (Atlas OEM)',
    controlsScope: ['Colors', 'Typography', 'Icons', 'Radius', 'Shadows', 'Brand Assets'],
  },
  'hbc-classic-pro': {
    ...hbcClassicProTheme,
    skinAlias: 'Automotive Red / Slate',
    brandPresetLabel: 'Auto Parts Red & Industrial Slate Skin',
    controlsScope: ['Colors', 'Typography', 'Icons', 'Radius', 'Shadows', 'Brand Assets'],
  },
  'hbc-bazaar': {
    ...hbcBazaarTheme,
    skinAlias: 'Modern Green',
    brandPresetLabel: 'Modern Wholesale Green Skin (Bazaar)',
    controlsScope: ['Colors', 'Typography', 'Icons', 'Radius', 'Shadows', 'Brand Assets'],
  },
  'hbc-aurora': {
    ...hbcAuroraTheme,
    skinAlias: 'OEM Executive Violet',
    brandPresetLabel: 'OEM Branding & Executive Skin (Aurora)',
    controlsScope: ['Colors', 'Typography', 'Icons', 'Radius', 'Shadows', 'Brand Assets'],
  },
};

export type ExperienceThemeId =
  | 'enterprise-classic'
  | 'nextgen-enterprise'
  | 'hbc-branded-enterprise'
  | 'theme-executive-erp'
  | 'theme-operations'
  | 'theme-retail'
  | 'theme-auto-parts'
  | 'theme-manufacturing'
  | 'theme-service-center'
  | 'theme-marketplace'
  | 'theme-franchise';

export interface ExperienceThemeDefinition {
  id: ExperienceThemeId | string;
  name: string;
  paradigm: string;
  version: string;
  installed: boolean;
  isDefault?: boolean;
  description: string;
  dashboardLayout: string;
  navigationLayout: string;
  workspaceStructure: string;
  widgetPlacement: string;
  kpiLayout: string;
  listAndCardViews: string;
  posLayout: string;
  customerPortalLayout: string;
  mobileNavigation: string;
  recommendedSkinId: ThemePackId;
  defaultEntryRoute: string;
}

/**
 * EXPERIENCE_THEMES (ADR-009):
 * True Enterprise Themes that transform Dashboard Layout, Navigation Layout,
 * Workspace Structure, Widget Placement, KPI Layout, List/Card Views, POS Layout,
 * and Customer Portal Layout without changing Database, Business Rules, Modules, or APIs.
 */
export const INITIAL_EXPERIENCE_THEMES: ExperienceThemeDefinition[] = [
  {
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
  },
  {
    id: 'nextgen-enterprise',
    name: 'NextGen Enterprise OS',
    paradigm: 'Full 54-Screen · Relationship-Driven · Guided & Expert SaaS',
    version: '5.0.0',
    installed: true,
    isDefault: false,
    description:
      'Optional modern SaaS workspace combining 100% of all 54 ERP screens across 8 pillars with repaired sub-routes, live upstream/downstream flow companions, real snapshot relationship graphs, visual 6-lifecycle Business Flow Map, and Guided beginner walkthroughs.',
    dashboardLayout: 'Command Center with Live Order-to-Cash & Procure-to-Pay Pipelines',
    navigationLayout: 'Clean 2-Tier SaaS Header + 8-Pillar 54-Screen Rail + Interactive Flow Map',
    workspaceStructure: 'Flow Companion Ribbon + Multi-Tab Split View + Mobile Responsive Shell',
    widgetPlacement: 'Right Live Relationship Inspector & AI Copilot + Expandable Outbox/FBR Tray',
    kpiLayout: '4 Operational Health Cards + Stage-by-Stage Live Pipeline Counters',
    listAndCardViews: 'Hairline Enterprise Tables & Deep-Linked Snapshot Entity Cards',
    posLayout: 'Dedicated 4-Region Speed Counter POS Terminal (/pos)',
    customerPortalLayout: 'Isolated /m/shop Trade Storefront',
    mobileNavigation: 'Responsive 5-Button Thumb Bar + 8-Pillar Module Drawer & /m/* Parity',
    recommendedSkinId: 'hbc-atlas',
    defaultEntryRoute: '/app/dashboard',
  },
  {
    id: 'hbc-branded-enterprise',
    name: 'HBC Branded Enterprise',
    paradigm: 'Restrained Optical Prism · Ambient Depth · Full Skin & Dark/Light Parity',
    version: '3.3.5',
    installed: true,
    isDefault: false,
    description:
      'Flagship independently switchable HaseebAutos experience combining subtle prism edge hairlines, customizable ambient sheen/glow intensity, and operational readability across Desktop & Mobile.',
    dashboardLayout: 'Optical Prism Executive Grid + Interactive BI Summary Cards',
    navigationLayout: 'Refraction Top Bar + Collapsible 3-Mode Workspace Rail',
    workspaceStructure: 'Draggable Tab Dock + Split-Pane + Resizable Floating Modals',
    widgetPlacement: 'Restrained Prism Cards + Quick Contextual Row Actions',
    kpiLayout: 'Balanced Tabular KPI Strip with Subtle Ambient Edge Highlight',
    listAndCardViews: 'Enhanced DataAwareTable (Group/Reorder/Auto-Fit) & Contextual Drawer',
    posLayout: '8-Cart Counter POS with F1-F12 Shortcuts & Live Audio Chimes',
    customerPortalLayout: 'Isolated /m/shop Trade Storefront with Branded Header Sheen',
    mobileNavigation: 'Thumb-Zone Ergonomic Mobile Bar (/m/*)',
    recommendedSkinId: 'hbc-atlas',
    defaultEntryRoute: '/app/dashboard',
  },
  {
    id: 'theme-executive-erp',
    name: 'Executive ERP Theme',
    paradigm: 'Large KPIs · Analytics-first',
    version: '3.2.0',
    installed: true,
    isDefault: false,
    description:
      'Analytics-first executive experience with large multi-branch P&L KPI ribbons, cashflow charts, approval queues, and docked workspace tabs.',
    dashboardLayout: '5-Zone Executive Analytics & Cashflow Command Center',
    navigationLayout: 'Collapsible Grouped IDE Sidebar + Global Command Bar (⌘K)',
    workspaceStructure: 'Multi-Tab Docked Split-View Workspace',
    widgetPlacement: 'Top Financial KPI Ribbon + Right SLA & Approval Rail',
    kpiLayout: '4XL Hero Revenue, Margin, Receivables & Liquidity Cards',
    listAndCardViews: 'High-Density Financial Ledger Tables with Inline Drilldown',
    posLayout: 'Supervisor Audit Register + Shift Z-Report Overview',
    customerPortalLayout: 'Account Statement & Bulk Corporate Reorder View',
    mobileNavigation: 'Executive KPI Summary + Approvals First (/m/dashboard)',
    recommendedSkinId: 'hbc-atlas',
    defaultEntryRoute: '/app/dashboard',
  },
  {
    id: 'theme-auto-parts',
    name: 'Auto Parts Wholesale Theme',
    paradigm: 'Inventory-first · Fitment & Multi-UOM',
    version: '3.4.0',
    installed: true,
    description:
      'Inventory-first wholesale distribution layout prioritizing vehicle/OEM cross-reference fitment, 3-tier UOM (Unit/Pack/Carton), FEFO bins, and counter speed.',
    dashboardLayout: 'Stock Velocity, Low-Bin Alerts & Customer Demand Radar',
    navigationLayout: 'Catalogue, Fitment & Warehouse-First Rail',
    workspaceStructure: 'Part Lookup + Cross-Reference + Multi-Warehouse Matrix',
    widgetPlacement: 'Sticky Barcode/OEM Resolver + Instant Alternative Part Drawer',
    kpiLayout: 'Fill-Rate %, Stockout Demands, Bin Accuracy & Counter Velocity',
    listAndCardViews: 'Tabular SKU/OEM Part Number Grid with Unit/Pack/Carton Steppers',
    posLayout: '4-Region Speed Counter POS with F1–F12 Hotkeys & Provisional Bills',
    customerPortalLayout: 'Unified /m/shop Trade Catalog with bottom-[60px] Quick Basket Dock',
    mobileNavigation: 'Scanner-First Stock, Picking & Quick Bill (/m/inventory)',
    recommendedSkinId: 'hbc-classic-pro',
    defaultEntryRoute: '/app/products',
  },
  {
    id: 'theme-operations',
    name: 'Operations Theme',
    paradigm: 'Workflow-first · Task-first',
    version: '2.8.0',
    installed: true,
    description:
      'Task-first operational cockpit structured around pick-pack-ship waves, GRN receiving queues, driver dispatch manifests, and SLA timers.',
    dashboardLayout: 'Live Fulfillment Kanban & Warehouse Wave Queue',
    navigationLayout: 'Action-First Task Rail (My Work, Receiving, Picking, Dispatch)',
    workspaceStructure: 'Step-by-Step Operational Queue with One-Tap State Transitions',
    widgetPlacement: 'Pinned SLA Breach Timers & Active Fleet Route Tracker',
    kpiLayout: 'Orders Pending Pick, GRN Backlog, On-Time Dispatch %',
    listAndCardViews: 'Status-Grouped Operational Cards with Barcode Verification Badges',
    posLayout: 'Express Dispatch & Order Handover Counter Layout',
    customerPortalLayout: 'Live Order Tracking Timeline & Delivery ETA Portal',
    mobileNavigation: 'Warehouse & Driver Task Dock (/m/warehouse & /m/delivery)',
    recommendedSkinId: 'hbc-bazaar',
    defaultEntryRoute: '/app/my-work',
  },
  {
    id: 'theme-retail',
    name: 'Retail Theme',
    paradigm: 'Store-first · Visual Merchandising',
    version: '2.5.0',
    installed: true,
    description:
      'Store-first cash-and-carry experience featuring visual product cards, touch category ribbons, promo bundle highlights, and rapid customer checkout.',
    dashboardLayout: 'Store Sales Ticker, Top Categories & Promo Performance',
    navigationLayout: 'Top Horizontal Category Bar + Minimal Quick-Access Sidebar',
    workspaceStructure: 'Visual Touch Grid + Instant Slide-Over Cart Inspector',
    widgetPlacement: 'Loyalty Lookup, Active Promotions & Shift Cash Drawer Widget',
    kpiLayout: 'Basket Size, Hourly Footfall Transactions & Promo Uplift',
    listAndCardViews: 'Visual Merchandising Product Cards with Stock Pills & Tier Badges',
    posLayout: 'Touch-First Visual Tile Register with Split Tender & 80mm Receipt',
    customerPortalLayout: 'Visual Storefront with Featured Deals & 1-Tap Reorder',
    mobileNavigation: 'Store Associate Aisle Assistant & Mobile POS (/m/sales)',
    recommendedSkinId: 'hbc-bazaar',
    defaultEntryRoute: '/pos',
  },
  {
    id: 'theme-manufacturing',
    name: 'Manufacturing Theme',
    paradigm: 'Production-first · BOM & Work Orders',
    version: '2.1.0',
    installed: true,
    description:
      'Production-first layout centered on Bill of Materials (BOM), assembly work orders, raw-material batch consumption, and quality control.',
    dashboardLayout: 'Shop-Floor Work Order Schedule & Yield Efficiency Board',
    navigationLayout: 'Production, BOM, Quality Control & Raw Stock Navigation',
    workspaceStructure: 'Workstation Routing Split-Pane with Lot Traceability',
    widgetPlacement: 'Machine/Bay Utilization & Raw Material Shortage Alerts',
    kpiLayout: 'OEE %, Batch Yield, Scrap Rate & Work Orders Completed',
    listAndCardViews: 'Multi-Level BOM Tree & Batch Consumption Ledger',
    posLayout: 'Factory Outlet & Bulk Dispatch Requisition Terminal',
    customerPortalLayout: 'Custom Production Order & Lead-Time Estimator Portal',
    mobileNavigation: 'Floor Work Order & Lot Scan Mode (/m/warehouse)',
    recommendedSkinId: 'hbc-atlas',
    defaultEntryRoute: '/apps/manufacturing',
  },
  {
    id: 'theme-service-center',
    name: 'Service Center Theme',
    paradigm: 'Tickets-first · Workshop & RMA',
    version: '2.4.0',
    installed: true,
    description:
      'Tickets-first experience tailored for automotive/equipment service bays, job cards, technician scheduling, parts requisition, and warranty RMA.',
    dashboardLayout: 'Service Bay Board, Open Job Cards & Warranty RMA Queue',
    navigationLayout: 'Tickets, Workshop Bays, Parts Requisition & Warranty Rail',
    workspaceStructure: 'Job Card Timeline + Attached Parts & Labor Estimator',
    widgetPlacement: 'Technician Bay Assignment & Customer Approval Status',
    kpiLayout: 'Open Job Cards, First-Time Fix Rate & Mean Repair Turnaround',
    listAndCardViews: 'Ticket Status Swimlanes with Vehicle/Serial History',
    posLayout: 'Service Invoice & Parts-Plus-Labor Cashier Terminal',
    customerPortalLayout: 'Live Repair Status Tracker & Service Booking Portal',
    mobileNavigation: 'Technician Mobile Job Card & Bay Check-In (/m/orders)',
    recommendedSkinId: 'hbc-classic-pro',
    defaultEntryRoute: '/app/workshop/jobs',
  },
  {
    id: 'theme-marketplace',
    name: 'Marketplace Theme',
    paradigm: 'Vendor-first · Multi-Supplier Ecosystem',
    version: '2.0.0',
    installed: false,
    description:
      'Vendor-first B2B commerce layout connecting multiple suppliers, comparative RFQ bidding, vendor scorecards, and syndicated catalog fulfillment.',
    dashboardLayout: 'Multi-Vendor GMV, Supplier Fill-Rate & RFQ Bid Comparison',
    navigationLayout: 'Vendors, Syndicated Catalog, RFQs & Settlement Navigation',
    workspaceStructure: 'Multi-Supplier Offer Matrix & Automated PO Split View',
    widgetPlacement: 'Live Vendor Quote Feed & Commission Settlement Summary',
    kpiLayout: 'Total GMV, Active Vendors, Quote Response Time & Take-Rate',
    listAndCardViews: 'Multi-Seller Product Comparison Cards with Lead-Time Ranks',
    posLayout: 'Multi-Vendor Order Consolidation Desk',
    customerPortalLayout: 'Multi-Supplier B2B Marketplace Storefront (/apps/shop)',
    mobileNavigation: 'Buyer & Vendor Mobile Deal Hub (/m/shop)',
    recommendedSkinId: 'hbc-aurora',
    defaultEntryRoute: '/apps/marketplace',
  },
  {
    id: 'theme-franchise',
    name: 'Franchise Theme',
    paradigm: 'Multi-location-first · Branch Network',
    version: '2.2.0',
    installed: false,
    description:
      'Multi-location-first experience designed for HQ franchise operators, inter-branch stock balancing, central commissary ordering, and branch scorecards.',
    dashboardLayout: 'Network Branch Leaderboard, Inter-Branch Transfers & Royalties',
    navigationLayout: 'HQ Network, Branch Switcher, Central Replenishment & Audits',
    workspaceStructure: 'Branch-by-Branch Comparative Matrix & Transfer Planner',
    widgetPlacement: 'Branch Compliance Scorecards & Central Stock Allocation',
    kpiLayout: 'Same-Branch Sales Growth, Network Stock Balance & Royalty Due',
    listAndCardViews: 'Multi-Branch Matrix Tables with Instant Transfer Triggers',
    posLayout: 'Standardized Franchise Lane POS with Central Price Locks',
    customerPortalLayout: 'Franchisee Replenishment & Central Commissary Ordering Portal',
    mobileNavigation: 'Area Manager Multi-Branch Audit App (/m/dashboard)',
    recommendedSkinId: 'hbc-aurora',
    defaultEntryRoute: '/app/inventory/transfers',
  },
];

export interface PlatformAppDefinition {
  id: string;
  name: string;
  route: string;
  category: string;
  consumedModules: string[];
  description: string;
}

export const PLATFORM_APPS: PlatformAppDefinition[] = [
  {id: 'app-shop', name: 'Shop (B2B Trade Portal)', route: '/apps/shop', category: 'Commerce', consumedModules: ['Catalogue', 'Pricing', 'Sales', 'Customers'], description: 'Customer-facing B2B ordering storefront with Quick Basket Manager.'},
  {id: 'app-warehouse', name: 'Warehouse WMS', route: '/apps/warehouse', category: 'Supply Chain', consumedModules: ['Inventory', 'Purchasing', 'Delivery'], description: 'Scanner-first GRN receiving, wave picking, transfers & cycle counts.'},
  {id: 'app-field-sales', name: 'Field Sales & Van App', route: '/apps/field-sales', category: 'Sales', consumedModules: ['Sales', 'Customers', 'Inventory', 'Finance'], description: 'Route check-ins, van stock billing, order booking & cash collection.'},
  {id: 'app-crm', name: 'CRM & Pipeline', route: '/apps/crm', category: 'Customer Growth', consumedModules: ['Customers', 'Sales', 'Messaging'], description: 'Lead pipeline, customer credit onboarding, loyalty & campaigns.'},
  {id: 'app-manufacturing', name: 'Manufacturing & Workshop', route: '/apps/manufacturing', category: 'Production', consumedModules: ['Inventory', 'Catalogue', 'Sales'], description: 'Work orders, BOM consumption, service bays & job cards.'},
  {id: 'app-fleet', name: 'Fleet & Delivery POD', route: '/apps/fleet', category: 'Logistics', consumedModules: ['Delivery', 'Sales', 'Finance'], description: 'Route manifests, live driver stops, signature POD & COD tally.'},
  {id: 'app-pos', name: 'Counter POS', route: '/apps/pos', category: 'Retail & Wholesale', consumedModules: ['Sales', 'Inventory', 'Pricing', 'Tax', 'Finance'], description: 'High-speed barcode register, split tender & 80mm thermal receipts.'},
  {id: 'app-marketplace', name: 'Vendor Marketplace', route: '/apps/marketplace', category: 'Ecosystem', consumedModules: ['Purchasing', 'Catalogue', 'Pricing'], description: 'Multi-supplier catalog syndication, RFQ comparison & partner hub.'},
];

export interface PlatformPluginDefinition {
  id: string;
  name: string;
  category: 'Payments' | 'Messaging' | 'Geo & Maps' | 'Intelligence';
  version: string;
  status: 'ENABLED' | 'INSTALLED_DISABLED' | 'AVAILABLE';
  description: string;
}

export const INITIAL_PLATFORM_PLUGINS: PlatformPluginDefinition[] = [
  {id: 'plg-stripe', name: 'Stripe Connect & B2B Cards', category: 'Payments', version: '4.1.0', status: 'ENABLED', description: 'International card processing, payment links & automated invoice reconciliation.'},
  {id: 'plg-easypaisa', name: 'EasyPaisa Merchant Gateway', category: 'Payments', version: '2.3.0', status: 'ENABLED', description: 'Instant mobile wallet QR checkout and COD driver settlement.'},
  {id: 'plg-jazzcash', name: 'JazzCash Corporate Gateway', category: 'Payments', version: '2.2.1', status: 'INSTALLED_DISABLED', description: 'Mobile wallet collections and automated webhook ledger posting.'},
  {id: 'plg-whatsapp', name: 'WhatsApp Cloud Business API', category: 'Messaging', version: '3.0.4', status: 'ENABLED', description: 'Automated PDF invoice dispatch, payment reminders & B2B order intake.'},
  {id: 'plg-sms', name: 'Enterprise SMS OTP & Alerts Gateway', category: 'Messaging', version: '1.9.0', status: 'ENABLED', description: 'Customer portal OTP authentication and delivery dispatch SMS alerts.'},
  {id: 'plg-gmaps', name: 'Google Maps Fleet & Geofence SDK', category: 'Geo & Maps', version: '3.5.0', status: 'ENABLED', description: 'Live delivery route sequencing, salesman GPS check-in & territory pins.'},
  {id: 'plg-ai', name: 'Enterprise Document & Demand AI Provider', category: 'Intelligence', version: '2.0.0', status: 'INSTALLED_DISABLED', description: 'Supplier invoice OCR intake and predictive stockout replenishment.'},
];

export interface DocumentTemplateDefinition {
  id: string;
  name: string;
  docType: 'INVOICE' | 'QUOTATION' | 'RECEIPT' | 'POS_SLIP' | 'LABEL' | 'PURCHASE_ORDER';
  paperFormat: string;
  version: string;
  installed: boolean;
  active: boolean;
  description: string;
}

export const INITIAL_DOCUMENT_TEMPLATES: DocumentTemplateDefinition[] = [
  {id: 'tpl-invoice-a4', name: 'A4 Tax & Commercial Wholesale Invoice', docType: 'INVOICE', paperFormat: 'A4 Portrait (210×297mm)', version: '3.1.0', installed: true, active: true, description: 'Full FBR/Tax compliant wholesale invoice with UOM breakdown, QR code & aging footer.'},
  {id: 'tpl-quote-b2b', name: 'B2B Tiered Proforma Quotation', docType: 'QUOTATION', paperFormat: 'A4 Portrait (210×297mm)', version: '2.4.0', installed: true, active: true, description: 'Multi-UOM quotation template with validity terms, volume breaks & signature block.'},
  {id: 'tpl-receipt-voucher', name: 'Customer Payment & Recovery Receipt', docType: 'RECEIPT', paperFormat: 'A5 / 80mm Dual Layout', version: '2.2.0', installed: true, active: true, description: 'Official cash/bank collection voucher showing previous balance, paid amount & net due.'},
  {id: 'tpl-pos-80mm', name: '80mm High-Speed Thermal POS Slip', docType: 'POS_SLIP', paperFormat: '80mm Roll (72mm printable)', version: '4.0.0', installed: true, active: true, description: 'Compact thermal cashier receipt with Code-128 barcode, tax summary & return policy.'},
  {id: 'tpl-label-barcode', name: 'Shelf Edge & Master Carton Barcode Label', docType: 'LABEL', paperFormat: '50×30mm & 100×150mm', version: '2.6.0', installed: true, active: true, description: 'Thermal adhesive label for SKU bins, inner packs, and master cartons with FEFO lot date.'},
  {id: 'tpl-po-supplier', name: 'Supplier Purchase Order & GRN Sheet', docType: 'PURCHASE_ORDER', paperFormat: 'A4 Portrait (210×297mm)', version: '2.5.0', installed: true, active: true, description: 'Authorized supplier PO with blind GRN receiving tally columns and landed cost block.'},
];

export function getSavedExperienceThemeId(): ExperienceThemeId {
  try {
    const val = localStorage.getItem('ha_experience_theme_id') as ExperienceThemeId | null;
    if (val && INITIAL_EXPERIENCE_THEMES.some((t) => t.id === val)) {
      return val;
    }
  } catch {
    // ignore storage errors
  }
  return 'enterprise-classic';
}

export function setSavedExperienceThemeId(themeId: ExperienceThemeId | string): void {
  try {
    localStorage.setItem('ha_experience_theme_id', themeId);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.experienceTheme = themeId;
      applyHbcBrandedPrefsToDom(loadHbcBrandedPrefs());
    }
  } catch {
    // ignore storage errors
  }
}

export function applyThemeTokensToDom(packId: ThemePackId | string, mode: ThemeMode): void {
  const resolved = resolveThemePackId(packId);
  const pack = THEME_PACKS[resolved] ?? THEME_PACKS['hbc-atlas'];
  applyThemePackToDocument(pack, mode);
  if (typeof document !== 'undefined') {
    if (!document.documentElement.dataset.experienceTheme) {
      document.documentElement.dataset.experienceTheme = getSavedExperienceThemeId();
    }
    applyHbcBrandedPrefsToDom(loadHbcBrandedPrefs());
  }
}
