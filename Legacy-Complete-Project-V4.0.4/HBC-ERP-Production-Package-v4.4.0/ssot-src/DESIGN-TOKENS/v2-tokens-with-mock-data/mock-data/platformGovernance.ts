import type {ThemePackId} from '../../packages/tokens/src/types.ts';
import {
  createDefaultMobileBottomBarConfig,
  type MobileBottomBarConfig,
} from './mobileBottomBar.ts';
import type {
  BusinessVerticalId,
  OfflineClass,
  SurfaceId,
  UserRole,
} from './types.ts';

export type PlatformModuleKey =
  | 'fitment'
  | 'demands'
  | 'workshop'
  | 'logistics'
  | 'channels'
  | 'vendors'
  | 'crm'
  | 'rma'
  | 'ai_copilot'
  | 'workflows'
  | 'multi_currency'
  | 'shop_portal'
  | 'pos_terminal';

export interface PlatformModuleDefinition {
  id: PlatformModuleKey;
  label: string;
  category: 'Operations' | 'Commerce' | 'Ecosystem' | 'Intelligence';
  description: string;
  routePrefixes: string[];
  surfaceIds?: SurfaceId[];
  defaultRoles: UserRole[];
}

export const PLATFORM_MODULE_DEFINITIONS: PlatformModuleDefinition[] = [
  {
    id: 'fitment',
    label: 'Vehicle Fitment Finder',
    category: 'Operations',
    description: 'Make, model, year, and engine compatibility explorer across spare parts.',
    routePrefixes: ['/app/fitment'],
    defaultRoles: ['OW', 'MG', 'CA', 'SP', 'WH', 'CUS'],
  },
  {
    id: 'demands',
    label: 'Customer Demands & Arrange Requests',
    category: 'Operations',
    description: 'Out-of-stock sourcing pipeline linking customer requests to POs & WhatsApp alerts.',
    routePrefixes: ['/app/demands'],
    defaultRoles: ['OW', 'MG', 'CA', 'SP', 'WH', 'SUP'],
  },
  {
    id: 'workshop',
    label: 'Workshop & Manufacturing Bays',
    category: 'Operations',
    description: 'Service bay job cards, BOM consumption, mechanic allocation, and labor billing.',
    routePrefixes: ['/app/workshop', '/apps/manufacturing'],
    defaultRoles: ['OW', 'MG', 'CA', 'SP', 'WH'],
  },
  {
    id: 'logistics',
    label: 'Fleet Delivery & Live Route Map',
    category: 'Operations',
    description: 'Driver POD runs, Google Maps delivery routing, COD tally, and GPS pins.',
    routePrefixes: ['/app/logistics', '/apps/fleet', '/m/delivery'],
    surfaceIds: ['SURF-DRIVER'],
    defaultRoles: ['OW', 'MG', 'SP', 'WH', 'DRV'],
  },
  {
    id: 'channels',
    label: 'Marketplace & Omni Channels',
    category: 'Commerce',
    description: 'Daraz, Shopify, WooCommerce, and PakWheels automated stock & order sync.',
    routePrefixes: ['/app/channels'],
    defaultRoles: ['OW', 'MG', 'AC', 'SUP'],
  },
  {
    id: 'vendors',
    label: 'Vendor Ecosystem & Consignment Hub',
    category: 'Ecosystem',
    description: '3PL partner custody, consignment vs vendor-direct settlement ledgers & portal.',
    routePrefixes: ['/app/vendors', '/apps/marketplace', '/apps/partners'],
    surfaceIds: ['SURF-SUPPLIER'],
    defaultRoles: ['OW', 'MG', 'AC', 'WH', 'VENDOR'],
  },
  {
    id: 'crm',
    label: 'CRM Leads, Campaigns & Loyalty',
    category: 'Commerce',
    description: 'Sales pipeline leads, workshop onboarding campaigns, and loyalty incentives.',
    routePrefixes: ['/app/crm', '/apps/crm'],
    defaultRoles: ['OW', 'MG', 'SP', 'SUP'],
  },
  {
    id: 'rma',
    label: 'Returns RMA & Abandoned Cart Recovery',
    category: 'Commerce',
    description: 'Condition grading (Grade A–D), restock dispositions, and WhatsApp cart recovery.',
    routePrefixes: ['/app/sales/rma', '/app/sales/abandoned-carts'],
    defaultRoles: ['OW', 'MG', 'CA', 'SUP', 'WH'],
  },
  {
    id: 'ai_copilot',
    label: 'AI Copilot, Document OCR & Governance',
    category: 'Intelligence',
    description: 'AI Copilot sidebar dock, Document Intake OCR, and autonomous dispatch/PO hints.',
    routePrefixes: ['/app/documents/intake', '/app/ai/governance', '/admin/ai-governance'],
    defaultRoles: ['OW', 'MG', 'AC', 'SP', 'WH'],
  },
  {
    id: 'workflows',
    label: 'Automation Workflows & SLA Monitor',
    category: 'Intelligence',
    description: 'Event triggers, approval escalation pipelines, and live SLA breach queues.',
    routePrefixes: ['/app/automation/workflows', '/admin/workflows'],
    defaultRoles: ['OW', 'MG', 'SUP'],
  },
  {
    id: 'multi_currency',
    label: 'Multi-Currency & Import FX Console',
    category: 'Ecosystem',
    description: 'Live USD/CNY/AED/SAR landed-cost conversion and multi-currency quotes.',
    routePrefixes: ['/app/finance/currencies'],
    defaultRoles: ['OW', 'MG', 'AC'],
  },
  {
    id: 'shop_portal',
    label: 'B2B Trade Shop Portal (/m/shop)',
    category: 'Commerce',
    description: 'Customer self-service catalogue, Quick Basket dock, and account ageing ledger.',
    routePrefixes: ['/m/shop', '/apps/shop'],
    surfaceIds: ['SURF-CUSTOMER'],
    defaultRoles: ['OW', 'MG', 'SP', 'SUP', 'CUS'],
  },
  {
    id: 'pos_terminal',
    label: 'Counter POS & Cash Register (/pos)',
    category: 'Commerce',
    description: 'High-speed barcode register, F1–F12 hotkeys, split payments, and thermal slip printing.',
    routePrefixes: ['/pos', '/apps/pos'],
    surfaceIds: ['SURF-POS'],
    defaultRoles: ['OW', 'MG', 'CA'],
  },
];

export interface ModuleGateRule {
  enabled: boolean;
  allowedRoles: UserRole[];
}

export type PlatformModulePolicyConfig = Record<PlatformModuleKey, ModuleGateRule>;

export function createDefaultPlatformModulePolicy(): PlatformModulePolicyConfig {
  const result = {} as PlatformModulePolicyConfig;
  for (const def of PLATFORM_MODULE_DEFINITIONS) {
    result[def.id] = {
      enabled: true,
      allowedRoles: [...def.defaultRoles],
    };
  }
  return result;
}

export type DashboardWidgetKey =
  | 'kpis'
  | 'executiveZones'
  | 'revenueChart'
  | 'paymentAndTargets'
  | 'inventoryHealth'
  | 'actionCenter'
  | 'aiInsights'
  | 'mobileEcosystemGrid'
  | 'shopQuickBasket';

export interface DashboardWidgetDefinition {
  id: DashboardWidgetKey;
  label: string;
  surfaceScope: 'Desktop ERP' | 'Mobile (/m/*)' | 'Shop Portal' | 'Cross-Surface';
  description: string;
}

export const DASHBOARD_WIDGET_DEFINITIONS: DashboardWidgetDefinition[] = [
  {
    id: 'kpis',
    label: 'Executive KPI Summary Cards',
    surfaceScope: 'Cross-Surface',
    description: 'Top sales, margin, receivables, low-stock, and pending approval cards on Desktop & /m/dashboard.',
  },
  {
    id: 'executiveZones',
    label: '5-Zone Executive Command Center',
    surfaceScope: 'Desktop ERP',
    description: 'Financial Aging, WMA Stock Valuation, SLA Matrix, Rankings, and Insights grid.',
  },
  {
    id: 'revenueChart',
    label: 'Revenue, Expenses & Profit Chart',
    surfaceScope: 'Desktop ERP',
    description: 'Multi-series interactive SVG analytics chart and accessible table toggle.',
  },
  {
    id: 'paymentAndTargets',
    label: 'Payment Mix & Monthly Targets',
    surfaceScope: 'Desktop ERP',
    description: 'Counter Cash, RAAST/JazzCash digital split, and Wholesale Credit mix.',
  },
  {
    id: 'inventoryHealth',
    label: 'Inventory Health & Stock Mix Bar',
    surfaceScope: 'Desktop ERP',
    description: 'Segmented healthy, low-reorder, incoming PO, and stockout distribution.',
  },
  {
    id: 'actionCenter',
    label: 'Operational Queue & Low-Stock Alerts',
    surfaceScope: 'Desktop ERP',
    description: 'Live approval cards, offline outbox replay banner, and priority reorder thumbnails.',
  },
  {
    id: 'aiInsights',
    label: 'AI Decision Support & Copilot Dock',
    surfaceScope: 'Cross-Surface',
    description: 'Proactive AI Insights Zone 5, Right Dock Copilot button, and smart reorder nudges.',
  },
  {
    id: 'mobileEcosystemGrid',
    label: 'Mobile App Ecosystem Launcher',
    surfaceScope: 'Mobile (/m/*)',
    description: 'Dedicated /m/* micro-app shortcut grid on Mobile ERP Dashboard.',
  },
  {
    id: 'shopQuickBasket',
    label: 'Shop Portal Floating Quick Basket',
    surfaceScope: 'Shop Portal',
    description: 'Sticky bottom basket dock and saved reorder recommendations on /m/shop.',
  },
];

export interface DashboardWidgetPolicyConfig {
  widgets: Record<DashboardWidgetKey, {enabled: boolean; allowedRoles: UserRole[]}>;
  allowPersonalToggle: boolean;
}

export function createDefaultDashboardWidgetPolicy(): DashboardWidgetPolicyConfig {
  const allInternal: UserRole[] = ['OW', 'MG', 'CA', 'SP', 'WH', 'DRV', 'AC', 'SUP'];
  return {
    widgets: {
      kpis: {enabled: true, allowedRoles: [...allInternal]},
      executiveZones: {enabled: true, allowedRoles: ['OW', 'MG', 'AC', 'SP']},
      revenueChart: {enabled: true, allowedRoles: ['OW', 'MG', 'AC', 'CA']},
      paymentAndTargets: {enabled: true, allowedRoles: ['OW', 'MG', 'AC', 'CA']},
      inventoryHealth: {enabled: true, allowedRoles: ['OW', 'MG', 'WH', 'SP', 'CA']},
      actionCenter: {enabled: true, allowedRoles: [...allInternal]},
      aiInsights: {enabled: true, allowedRoles: ['OW', 'MG', 'AC', 'SP', 'WH']},
      mobileEcosystemGrid: {enabled: true, allowedRoles: [...allInternal]},
      shopQuickBasket: {enabled: true, allowedRoles: [...allInternal, 'CUS']},
    },
    allowPersonalToggle: true,
  };
}

export interface RoleCapabilityOverride {
  canViewCost?: boolean;
  canViewMargin?: boolean;
  canApproveCreditOverride?: boolean;
  canApproveDiscountOverPct?: number;
  canPostJournal?: boolean;
  canManageRoles?: boolean;
  canConfigureContinuity?: boolean;
  offlineClass?: OfflineClass;
}

export type ExperienceModeId = 'DESKTOP' | 'MOBILE' | 'TABLET' | 'KIOSK' | 'POS';

export interface ExperienceModeEntry {
  mode: ExperienceModeId;
  label: string;
  entryRoute: string;
  enabled: boolean;
  description: string;
}

export interface DeviceExperiencePolicyConfig {
  defaultDesktopMode: ExperienceModeId;
  defaultMobileMode: ExperienceModeId;
  allowUserSurfaceSwitch: boolean;
  autoRedirectPhonesToMobile: boolean;
  mobileBottomBar?: MobileBottomBarConfig;
  modes: Record<ExperienceModeId, ExperienceModeEntry>;
  roleDefaultModes: Partial<Record<UserRole, ExperienceModeId>>;
}

export function createDefaultDeviceExperiencePolicy(): DeviceExperiencePolicyConfig {
  return {
    defaultDesktopMode: 'DESKTOP',
    defaultMobileMode: 'MOBILE',
    allowUserSurfaceSwitch: true,
    autoRedirectPhonesToMobile: false,
    mobileBottomBar: createDefaultMobileBottomBarConfig(),
    modes: {
      DESKTOP: {
        mode: 'DESKTOP',
        label: 'Desktop IDE Workspace',
        entryRoute: '/app/dashboard',
        enabled: true,
        description: 'Full docked multi-tab ERP desktop studio with resizable panels and command palette.',
      },
      MOBILE: {
        mode: 'MOBILE',
        label: 'Mobile ERP (/m/*)',
        entryRoute: '/m/dashboard',
        enabled: true,
        description: 'Touch-first PWA workspace with bottom navigation dock and camera barcode scanning.',
      },
      TABLET: {
        mode: 'TABLET',
        label: 'Tablet Adaptive Mode',
        entryRoute: '/m/dashboard',
        enabled: true,
        description: 'Selectable hybrid touch workspace supporting both /app and /m routes cleanly.',
      },
      KIOSK: {
        mode: 'KIOSK',
        label: 'Self-Service B2B Kiosk',
        entryRoute: '/m/shop',
        enabled: true,
        description: 'Dedicated showroom / partner counter ordering kiosk with locked internal backoffice.',
      },
      POS: {
        mode: 'POS',
        label: 'Counter POS Register',
        entryRoute: '/pos',
        enabled: true,
        description: 'High-speed keyboard/barcode checkout register with 80mm thermal slip printing.',
      },
    },
    roleDefaultModes: {
      OW: 'DESKTOP',
      MG: 'DESKTOP',
      AC: 'DESKTOP',
      CA: 'POS',
      SP: 'MOBILE',
      WH: 'MOBILE',
      DRV: 'MOBILE',
      SUP: 'DESKTOP',
      CUS: 'KIOSK',
    },
  };
}

export interface ThemeGovernancePolicyConfig {
  activeExperienceThemeId: string;
  lockedExperienceThemeId: string | 'USER_CHOICE';
  allowedExperienceThemeIds: string[];
  lockedSkinId: ThemePackId | 'USER_CHOICE';
  allowedSkinIds: ThemePackId[];
  enforceBrandColorLock: boolean;
  roleDefaultExperienceThemes: Partial<Record<UserRole, string>>;
}

export function createDefaultThemeGovernancePolicy(): ThemeGovernancePolicyConfig {
  return {
    activeExperienceThemeId: 'enterprise-classic',
    lockedExperienceThemeId: 'USER_CHOICE',
    allowedExperienceThemeIds: [
      'enterprise-classic',
      'nextgen-enterprise',
      'hbc-branded-enterprise',
      'theme-executive-erp',
      'theme-auto-parts',
      'theme-operations',
      'theme-retail',
      'theme-manufacturing',
      'theme-service-center',
      'theme-marketplace',
      'theme-franchise',
    ],
    lockedSkinId: 'USER_CHOICE',
    allowedSkinIds: ['hbc-atlas', 'hbc-classic-pro', 'hbc-bazaar', 'hbc-aurora'],
    enforceBrandColorLock: false,
    roleDefaultExperienceThemes: {
      OW: 'enterprise-classic',
      MG: 'enterprise-classic',
      CA: 'enterprise-classic',
      WH: 'enterprise-classic',
      SP: 'enterprise-classic',
      AC: 'enterprise-classic',
    },
  };
}

export interface TenantQuotaLimits {
  maxBranches: number;
  maxWarehouses: number;
  maxStaffUsers: number;
  maxVendors: number;
  maxSkus: number;
  maxMonthlyInvoices: number;
  maxStorageMb: number;
  maxApiCallsDaily: number;
}

export interface TenantRecord {
  id: string;
  code: string;
  name: string;
  city: string;
  verticalId: BusinessVerticalId;
  planId: 'STARTER' | 'GROWTH' | 'ENTERPRISE' | 'CUSTOM_OEM';
  status: 'ACTIVE' | 'TRIAL' | 'SOFT_LIMITED' | 'SUSPENDED';
  primaryColorOverride?: string;
  defaultSkinId: ThemePackId;
  defaultExperienceThemeId: string;
  allowedExperienceModes: ExperienceModeId[];
  limits: TenantQuotaLimits;
  sampleUsage: {
    branches: number;
    warehouses: number;
    staffUsers: number;
    vendors: number;
    skus: number;
    monthlyInvoices: number;
    storageMb: number;
    apiCallsToday: number;
  };
}

export function createDefaultTenants(): TenantRecord[] {
  return [
    {
      id: 'ten-haseeb-hq',
      code: 'TENANT-001',
      name: 'Haseeb Autos Wholesale HQ',
      city: 'Mian Channun',
      verticalId: 'AUTO_PARTS',
      planId: 'ENTERPRISE',
      status: 'ACTIVE',
      defaultSkinId: 'hbc-atlas',
      defaultExperienceThemeId: 'enterprise-classic',
      allowedExperienceModes: ['DESKTOP', 'MOBILE', 'TABLET', 'KIOSK', 'POS'],
      limits: {
        maxBranches: 10,
        maxWarehouses: 12,
        maxStaffUsers: 50,
        maxVendors: 25,
        maxSkus: 25000,
        maxMonthlyInvoices: 25000,
        maxStorageMb: 10240,
        maxApiCallsDaily: 50000,
      },
      sampleUsage: {
        branches: 2,
        warehouses: 3,
        staffUsers: 6,
        vendors: 2,
        skus: 10,
        monthlyInvoices: 8,
        storageMb: 412,
        apiCallsToday: 293,
      },
    },
    {
      id: 'ten-madina-hub',
      code: 'TENANT-002',
      name: 'Madina Multan Distribution Hub',
      city: 'Multan',
      verticalId: 'GENERAL_WHOLESALE',
      planId: 'GROWTH',
      status: 'ACTIVE',
      primaryColorOverride: '#0D9488',
      defaultSkinId: 'hbc-bazaar',
      defaultExperienceThemeId: 'theme-operations',
      allowedExperienceModes: ['DESKTOP', 'MOBILE', 'POS'],
      limits: {
        maxBranches: 4,
        maxWarehouses: 6,
        maxStaffUsers: 20,
        maxVendors: 5,
        maxSkus: 8000,
        maxMonthlyInvoices: 8000,
        maxStorageMb: 4096,
        maxApiCallsDaily: 15000,
      },
      sampleUsage: {
        branches: 3,
        warehouses: 5,
        staffUsers: 17,
        vendors: 4,
        skus: 2450,
        monthlyInvoices: 6420,
        storageMb: 3420,
        apiCallsToday: 12650,
      },
    },
    {
      id: 'ten-lahore-oem',
      code: 'TENANT-003',
      name: 'Badami Bagh OEM Marketplace Cloud',
      city: 'Lahore',
      verticalId: 'AUTO_PARTS',
      planId: 'CUSTOM_OEM',
      status: 'ACTIVE',
      primaryColorOverride: '#7C3AED',
      defaultSkinId: 'hbc-aurora',
      defaultExperienceThemeId: 'theme-marketplace',
      allowedExperienceModes: ['DESKTOP', 'MOBILE', 'TABLET', 'KIOSK', 'POS'],
      limits: {
        maxBranches: 99,
        maxWarehouses: 99,
        maxStaffUsers: 250,
        maxVendors: 100,
        maxSkus: 150000,
        maxMonthlyInvoices: 150000,
        maxStorageMb: 102400,
        maxApiCallsDaily: 250000,
      },
      sampleUsage: {
        branches: 14,
        warehouses: 21,
        staffUsers: 68,
        vendors: 42,
        skus: 19400,
        monthlyInvoices: 31200,
        storageMb: 18400,
        apiCallsToday: 44120,
      },
    },
    {
      id: 'ten-sahiwal-retail',
      code: 'TENANT-004',
      name: 'Sahiwal Highway Counter Express',
      city: 'Sahiwal',
      verticalId: 'FMCG_GROCERY',
      planId: 'STARTER',
      status: 'SOFT_LIMITED',
      primaryColorOverride: '#DC2626',
      defaultSkinId: 'hbc-classic-pro',
      defaultExperienceThemeId: 'theme-retail',
      allowedExperienceModes: ['POS', 'MOBILE'],
      limits: {
        maxBranches: 1,
        maxWarehouses: 2,
        maxStaffUsers: 5,
        maxVendors: 2,
        maxSkus: 1500,
        maxMonthlyInvoices: 2000,
        maxStorageMb: 1024,
        maxApiCallsDaily: 3000,
      },
      sampleUsage: {
        branches: 1,
        warehouses: 2,
        staffUsers: 5,
        vendors: 2,
        skus: 1480,
        monthlyInvoices: 2040,
        storageMb: 910,
        apiCallsToday: 2890,
      },
    },
  ];
}

/**
 * Pure Evaluator 1: Checks whether a runtime platform module/feature is active for a given role.
 * Global `enabled: false` gates the module cleanly for all workspace surfaces so Admin toggles
 * produce immediate visible feedback across Desktop, Mobile, and App Switcher.
 */
export function isPlatformModuleEnabledForRole(
  policy: PlatformModulePolicyConfig | undefined,
  moduleId: PlatformModuleKey,
  role: UserRole,
): boolean {
  if (!policy || !policy[moduleId]) return true;
  const rule = policy[moduleId];
  if (!rule.enabled) return false;
  if (role === 'OW') return true;
  return rule.allowedRoles.includes(role);
}

/**
 * Maps a subPath or SurfaceId to its governable PlatformModuleKey (null if core shell route).
 */
export function resolveRouteModuleKey(subPath: string, surface?: SurfaceId): PlatformModuleKey | null {
  const norm = (subPath || '').toLowerCase();
  for (const def of PLATFORM_MODULE_DEFINITIONS) {
    if (surface && def.surfaceIds?.includes(surface)) {
      return def.id;
    }
    if (def.routePrefixes.some((prefix) => norm.startsWith(prefix))) {
      return def.id;
    }
  }
  return null;
}

/**
 * Pure Evaluator 2: Resolves effective dashboard & portal widgets honoring Admin policy locks
 * first, then permitted personal toggle overrides.
 */
export function resolveEffectiveDashboardWidgets(
  policy: DashboardWidgetPolicyConfig | undefined,
  role: UserRole,
  personalOverrides?: Partial<Record<DashboardWidgetKey, boolean>>,
): Record<DashboardWidgetKey, boolean> {
  const effectivePolicy = policy ?? createDefaultDashboardWidgetPolicy();
  const out = {} as Record<DashboardWidgetKey, boolean>;
  for (const def of DASHBOARD_WIDGET_DEFINITIONS) {
    const rule = effectivePolicy.widgets[def.id] ?? {enabled: true, allowedRoles: [role]};
    const adminAllowed = rule.enabled && (role === 'OW' || rule.allowedRoles.includes(role));
    if (!adminAllowed) {
      out[def.id] = false;
    } else if (
      effectivePolicy.allowPersonalToggle &&
      personalOverrides &&
      typeof personalOverrides[def.id] === 'boolean'
    ) {
      out[def.id] = personalOverrides[def.id] as boolean;
    } else {
      out[def.id] = true;
    }
  }
  return out;
}

export interface QuotaMetricStatus {
  key: keyof TenantQuotaLimits;
  label: string;
  used: number;
  limit: number;
  pct: number;
  state: 'HEALTHY' | 'WARNING' | 'EXCEEDED';
}

export interface TenantQuotaEvaluation {
  tenantId: string;
  tenantCode: string;
  overallStatus: 'HEALTHY' | 'WARNING' | 'EXCEEDED';
  metrics: QuotaMetricStatus[];
  exceededKeys: Array<keyof TenantQuotaLimits>;
  warningKeys: Array<keyof TenantQuotaLimits>;
}

/**
 * Pure Evaluator 3: Computes live usage vs tier limits and flags >=80% warnings and >=100% hard/soft breaches.
 */
export function evaluateTenantQuotas(
  tenant: TenantRecord,
  liveUsage?: Partial<TenantRecord['sampleUsage']>,
): TenantQuotaEvaluation {
  const usage = {
    branches: liveUsage?.branches ?? tenant.sampleUsage.branches,
    warehouses: liveUsage?.warehouses ?? tenant.sampleUsage.warehouses,
    staffUsers: liveUsage?.staffUsers ?? tenant.sampleUsage.staffUsers,
    vendors: liveUsage?.vendors ?? tenant.sampleUsage.vendors,
    skus: liveUsage?.skus ?? tenant.sampleUsage.skus,
    monthlyInvoices: liveUsage?.monthlyInvoices ?? tenant.sampleUsage.monthlyInvoices,
    storageMb: liveUsage?.storageMb ?? tenant.sampleUsage.storageMb,
    apiCallsToday: liveUsage?.apiCallsToday ?? tenant.sampleUsage.apiCallsToday,
  };

  const pairs: Array<{key: keyof TenantQuotaLimits; label: string; used: number; limit: number}> = [
    {key: 'maxBranches', label: 'Branches', used: usage.branches, limit: tenant.limits.maxBranches},
    {key: 'maxWarehouses', label: 'Warehouses', used: usage.warehouses, limit: tenant.limits.maxWarehouses},
    {key: 'maxStaffUsers', label: 'Staff Seats', used: usage.staffUsers, limit: tenant.limits.maxStaffUsers},
    {key: 'maxSkus', label: 'Active SKUs', used: usage.skus, limit: tenant.limits.maxSkus},
    {key: 'maxMonthlyInvoices', label: 'Monthly Invoices', used: usage.monthlyInvoices, limit: tenant.limits.maxMonthlyInvoices},
    {key: 'maxVendors', label: 'Marketplace Vendors', used: usage.vendors, limit: tenant.limits.maxVendors},
    {key: 'maxStorageMb', label: 'Cloud Storage (MB)', used: usage.storageMb, limit: tenant.limits.maxStorageMb},
    {key: 'maxApiCallsDaily', label: 'Daily API Calls', used: usage.apiCallsToday, limit: tenant.limits.maxApiCallsDaily},
  ];

  const metrics: QuotaMetricStatus[] = pairs.map((item) => {
    const safeLimit = Math.max(1, item.limit);
    const pct = Math.min(999, Math.round((item.used / safeLimit) * 100));
    const state: QuotaMetricStatus['state'] =
      item.used >= safeLimit ? 'EXCEEDED' : pct >= 80 ? 'WARNING' : 'HEALTHY';
    return {
      key: item.key,
      label: item.label,
      used: item.used,
      limit: item.limit,
      pct,
      state,
    };
  });

  const exceededKeys = metrics.filter((m) => m.state === 'EXCEEDED').map((m) => m.key);
  const warningKeys = metrics.filter((m) => m.state === 'WARNING').map((m) => m.key);
  const overallStatus: TenantQuotaEvaluation['overallStatus'] =
    exceededKeys.length > 0 ? 'EXCEEDED' : warningKeys.length > 0 ? 'WARNING' : 'HEALTHY';

  return {
    tenantId: tenant.id,
    tenantCode: tenant.code,
    overallStatus,
    metrics,
    exceededKeys,
    warningKeys,
  };
}

/**
 * Pure Evaluator 4: Resolves effective Skin and Experience Theme honoring Tenant & Admin governance locks.
 */
export function resolveEffectiveSkinAndExperience(params: {
  governance?: ThemeGovernancePolicyConfig;
  role: UserRole;
  userSkinId: ThemePackId;
  userExperienceThemeId: string;
}): {
  effectiveSkinId: ThemePackId;
  skinLocked: boolean;
  allowedSkinIds: ThemePackId[];
  effectiveExperienceThemeId: string;
  experienceLocked: boolean;
  allowedExperienceThemeIds: string[];
} {
  const gov = params.governance ?? createDefaultThemeGovernancePolicy();
  const allowedSkins: ThemePackId[] =
    gov.allowedSkinIds.length > 0 ? gov.allowedSkinIds : ['hbc-atlas'];
  const allowedExperiences =
    gov.allowedExperienceThemeIds.length > 0
      ? gov.allowedExperienceThemeIds
      : ['enterprise-classic'];

  const skinLocked = gov.lockedSkinId !== 'USER_CHOICE';
  let effectiveSkinId: ThemePackId = skinLocked
    ? (gov.lockedSkinId as ThemePackId)
    : params.userSkinId;
  if (!allowedSkins.includes(effectiveSkinId)) {
    effectiveSkinId = allowedSkins[0];
  }

  const experienceLocked = gov.lockedExperienceThemeId !== 'USER_CHOICE';
  const roleDefaultExp = gov.roleDefaultExperienceThemes[params.role];
  let effectiveExperienceThemeId = experienceLocked
    ? gov.lockedExperienceThemeId
    : params.userExperienceThemeId || roleDefaultExp || gov.activeExperienceThemeId;
  if (!allowedExperiences.includes(effectiveExperienceThemeId)) {
    effectiveExperienceThemeId = allowedExperiences[0];
  }

  return {
    effectiveSkinId,
    skinLocked,
    allowedSkinIds: allowedSkins,
    effectiveExperienceThemeId,
    experienceLocked,
    allowedExperienceThemeIds: allowedExperiences,
  };
}

/**
 * Pure Evaluator 5: Resolves Adaptive 5-Mode Device Experience Policy (ADR-008)
 * without hardcoding unchangeable locks.
 */
export function resolveAdaptiveExperienceMode(params: {
  policy?: DeviceExperiencePolicyConfig;
  role: UserRole;
  hardwareKind: 'MOBILE_PHONE' | 'FOLDABLE' | 'TABLET' | 'LAPTOP' | 'WORKSTATION';
  userPreference?: 'ASK_EVERY_TIME' | 'ALWAYS_MOBILE' | 'ALWAYS_DESKTOP';
}): {
  recommendedMode: ExperienceModeId;
  entryRoute: string;
  canSwitchSurface: boolean;
  autoRedirect: boolean;
} {
  const pol = params.policy ?? createDefaultDeviceExperiencePolicy();
  const isSmallTouch =
    params.hardwareKind === 'MOBILE_PHONE' || params.hardwareKind === 'FOLDABLE';
  const isTablet = params.hardwareKind === 'TABLET';

  let recommendedMode: ExperienceModeId;
  if (params.userPreference === 'ALWAYS_MOBILE' && pol.allowUserSurfaceSwitch && pol.modes.MOBILE.enabled) {
    recommendedMode = 'MOBILE';
  } else if (
    params.userPreference === 'ALWAYS_DESKTOP' &&
    pol.allowUserSurfaceSwitch &&
    pol.modes.DESKTOP.enabled
  ) {
    recommendedMode = 'DESKTOP';
  } else if (isSmallTouch) {
    recommendedMode = pol.modes[pol.defaultMobileMode]?.enabled ? pol.defaultMobileMode : 'MOBILE';
  } else if (isTablet && pol.modes.TABLET.enabled) {
    recommendedMode = 'TABLET';
  } else {
    const roleMode = pol.roleDefaultModes[params.role];
    recommendedMode =
      roleMode && pol.modes[roleMode]?.enabled
        ? roleMode
        : pol.modes[pol.defaultDesktopMode]?.enabled
          ? pol.defaultDesktopMode
          : 'DESKTOP';
  }

  const modeEntry = pol.modes[recommendedMode] ?? pol.modes.DESKTOP;
  return {
    recommendedMode,
    entryRoute: modeEntry.entryRoute,
    canSwitchSurface: pol.allowUserSurfaceSwitch || params.role === 'OW',
    autoRedirect: isSmallTouch && pol.autoRedirectPhonesToMobile && modeEntry.enabled,
  };
}
