import {
  createDefaultMobileBottomBarConfig,
  type MobileBottomBarStyle,
} from './mobileBottomBar.ts';
import {createDefaultDeviceExperiencePolicy} from './platformGovernance.ts';
import {getEffectiveRoleCapability} from './rbac.ts';
import type {ErpStateSnapshot, SystemSettings, UserRole} from './types.ts';

export const POWER_SCOPE_HIERARCHY = [
  'GLOBAL',
  'BUSINESS',
  'BRANCH',
  'MODULE',
  'PAGE_COMPONENT',
  'ROLE',
  'USER',
  'DEVICE',
  'WORKFLOW',
  'RECORD',
] as const;

export type PowerScopeLevel = (typeof POWER_SCOPE_HIERARCHY)[number];

export interface PowerScopeMeta {
  level: PowerScopeLevel;
  rank: number;
  label: string;
  description: string;
  sampleTargets: Array<{id: string; label: string}>;
}

export const POWER_SCOPE_METADATA: Record<PowerScopeLevel, PowerScopeMeta> = {
  GLOBAL: {
    level: 'GLOBAL',
    rank: 1,
    label: '1. Global Platform Root',
    description: 'Platform-wide defaults inherited across all tenants, branches, roles, and devices.',
    sampleTargets: [{id: 'root', label: 'GLOBAL · All Platform'}],
  },
  BUSINESS: {
    level: 'BUSINESS',
    rank: 2,
    label: '2. Business / Tenant',
    description: 'Tenant-specific brand, fiscal, tax, and vertical rules.',
    sampleTargets: [
      {id: 'ten-haseeb-hq', label: 'Haseeb Autos Wholesale HQ'},
      {id: 'ten-madina-hub', label: 'Madina Multan Distribution Hub'},
      {id: 'ten-lahore-oem', label: 'Badami Bagh OEM Marketplace'},
    ],
  },
  BRANCH: {
    level: 'BRANCH',
    rank: 3,
    label: '3. Branch / Warehouse',
    description: 'City branch & warehouse overrides (e.g., Mian Channun HQ vs Multan/Lahore counter).',
    sampleTargets: [
      {id: 'br-mc', label: 'Mian Channun Main HQ'},
      {id: 'br-lhr', label: 'Lahore Badami Bagh Hub'},
      {id: 'br-mul', label: 'Multan Regional Hub'},
    ],
  },
  MODULE: {
    level: 'MODULE',
    rank: 4,
    label: '4. Domain Module',
    description: 'Module-level gates & rules for Sales, Inventory, POS, Finance, Purchasing, or Workshop.',
    sampleTargets: [
      {id: 'sales', label: 'Sales & Invoices'},
      {id: 'pos', label: 'Counter POS Register'},
      {id: 'inventory', label: 'Inventory & Warehouse'},
      {id: 'purchasing', label: 'Purchasing & GRN'},
      {id: 'finance', label: 'Finance & FBR Tax'},
    ],
  },
  PAGE_COMPONENT: {
    level: 'PAGE_COMPONENT',
    rank: 5,
    label: '5. Page / Component',
    description: 'Fine-grained table columns, toolbar buttons, and panel sections per screen.',
    sampleTargets: [
      {id: 'products-table', label: 'Products & Barcodes Grid'},
      {id: 'invoices-table', label: 'Invoices & FBR Grid'},
      {id: 'pos-register', label: 'POS Counter Terminal'},
      {id: 'reports-bi', label: 'Interactive BI Explorer'},
    ],
  },
  ROLE: {
    level: 'ROLE',
    rank: 6,
    label: '6. Staff Role (RBAC)',
    description: 'Role capability & field-masking overrides (Owner, Manager, Cashier, Sales, Warehouse).',
    sampleTargets: [
      {id: 'OW', label: 'Owner (OW)'},
      {id: 'MG', label: 'Branch Manager (MG)'},
      {id: 'AC', label: 'Accountant (AC)'},
      {id: 'CA', label: 'Counter Cashier (CA)'},
      {id: 'SP', label: 'Field Salesman (SP)'},
      {id: 'WH', label: 'Warehouse Keeper (WH)'},
      {id: 'DRV', label: 'Delivery Driver (DRV)'},
    ],
  },
  USER: {
    level: 'USER',
    rank: 7,
    label: '7. Individual User',
    description: 'Per-operator exceptions (e.g., senior cashier extra discount ceiling).',
    sampleTargets: [
      {id: 'stf-ow-01', label: 'Haseeb Tariq (Owner)'},
      {id: 'stf-mg-01', label: 'Salman Raza (Manager)'},
      {id: 'stf-ca-01', label: 'Bilal Ahmed (Senior Cashier)'},
      {id: 'stf-sp-01', label: 'Usman Ali (Field Sales)'},
    ],
  },
  DEVICE: {
    level: 'DEVICE',
    rank: 8,
    label: '8. Registered Terminal / Device',
    description: 'Hardware-specific lock, offline policy, thermal printer & audio rules.',
    sampleTargets: [
      {id: 'POS-MC-01', label: 'POS-MC-01 · Main Counter'},
      {id: 'WEB-TERMINAL', label: 'Desktop Browser Workstation'},
      {id: 'MOB-VAN-01', label: 'Field Sales Handheld'},
    ],
  },
  WORKFLOW: {
    level: 'WORKFLOW',
    rank: 9,
    label: '9. Business Workflow',
    description: 'Transition guards for Invoice Post, Sales Return Approval, Void, or GRN Match.',
    sampleTargets: [
      {id: 'INVOICE_POST', label: 'Invoice Posting & FBR Dispatch'},
      {id: 'RETURN_APPROVAL', label: 'Sales Return & RMA Refund'},
      {id: 'VOID_INVOICE', label: 'Invoice Void & Reversal'},
      {id: 'PO_RECEIVE', label: 'Purchase GRN & Cost Update'},
    ],
  },
  RECORD: {
    level: 'RECORD',
    rank: 10,
    label: '10. Record Attribute (ABAC)',
    description: 'Attribute-based record rules (high-value invoices, credit-blocked buyers, VIP lines).',
    sampleTargets: [
      {id: 'high-value-invoice', label: 'High-Value Invoice (>= Rs 100,000)'},
      {id: 'credit-blocked-buyer', label: 'Credit-Blocked Customer'},
      {id: 'vip-workshop', label: 'VIP Workshop Account'},
    ],
  },
};

export type FieldMaskMode = 'VISIBLE' | 'READ_ONLY' | 'MASKED' | 'HIDDEN';

export type CustomFieldEntityType =
  | 'PRODUCT'
  | 'CUSTOMER'
  | 'INVOICE'
  | 'DEMAND'
  | 'PURCHASE_ORDER'
  | 'RETURN';

export type CustomFieldInputType = 'text' | 'number' | 'currency' | 'select' | 'boolean' | 'date';

export interface CustomFieldDefinition {
  id: string;
  entityType: CustomFieldEntityType;
  key: string;
  label: string;
  labelUr: string;
  fieldType: CustomFieldInputType;
  options?: string[];
  required: boolean;
  searchable: boolean;
  showInTable: boolean;
  exportCsv: boolean;
  defaultValue?: string | number | boolean;
  maskedForRoles?: UserRole[];
}

export interface PowerPanelDecisionKnobs {
  invoiceRoundingRule: 'NEAREST_1' | 'NEAREST_5' | 'EXACT';
  gstRatePct: number;
  maxCashierDiscountPct: number;
  negativeStockPolicy: 'BLOCK' | 'WARN' | 'ALLOW_WITH_AUDIT';
  fbrPosMode: 'LIVE_PRODUCTION' | 'SANDBOX' | 'OFFLINE_QUEUE';
  creditOverrideThresholdRs: number;
  defaultAudioPreset: 'MUTED' | 'CASHIER_CRISP' | 'EXECUTIVE_CALM';
  mobileBottomBarStyle: MobileBottomBarStyle;
}

export interface PowerPanelAbacRules {
  allowedBranches: string[];
  allowedChannels: Array<'POS' | 'FIELD' | 'SHOP' | 'MAIN_ERP'>;
  requireReasonOnVoid: boolean;
  maxCashRefundRs: number;
}

export interface PowerPanelPolicyPayload {
  featureGates: Record<string, boolean>;
  navGates: Record<string, boolean>;
  widgetGates: Record<string, boolean>;
  buttonGates: Record<string, boolean>;
  columnGates: Record<string, boolean>;
  fieldMasking: Record<string, FieldMaskMode>;
  abacRules: Partial<PowerPanelAbacRules>;
  decisionKnobs: Partial<PowerPanelDecisionKnobs>;
}

export interface PowerPanelVersionSnapshot {
  version: number;
  publishedAt: string;
  publishedBy: string;
  note: string;
  scopes: Record<string, Partial<PowerPanelPolicyPayload>>;
  customFields: CustomFieldDefinition[];
}

export interface OwnerPowerPanelState {
  activeVersion: number;
  publishedAt: string;
  publishedBy: string;
  publishedScopes: Record<string, Partial<PowerPanelPolicyPayload>>;
  draftScopes?: Record<string, Partial<PowerPanelPolicyPayload>>;
  customFields: CustomFieldDefinition[];
  draftCustomFields?: CustomFieldDefinition[];
  versions: PowerPanelVersionSnapshot[];
}

export const POWER_FEATURE_CATALOG: Array<{key: string; label: string; group: string}> = [
  {key: 'pos.multiCustomer', label: 'POS Multi-Customer Split Billing', group: 'POS'},
  {key: 'pos.multiplierSyntax', label: 'POS QTY*CODE Barcode Multiplier', group: 'POS'},
  {key: 'pricing.reverseCalculator', label: 'Marketplace Reverse-Pricing Engine', group: 'Pricing'},
  {key: 'reports.biExplorer', label: 'Interactive BI Explorer & D-83 Tables', group: 'Analytics'},
  {key: 'ai.copilot', label: 'Context-Aware AI Copilot & OCR', group: 'Intelligence'},
  {key: 'audio.studio', label: 'Audio Studio Feedback Engine', group: 'Shell'},
  {key: 'customFields.editing', label: 'Custom Field Data Entry in Forms', group: 'Platform'},
];

export const POWER_BUTTON_CATALOG: Array<{key: string; label: string}> = [
  {key: 'action.voidInvoice', label: 'Void Posted Invoice'},
  {key: 'action.exportCsv', label: 'Export Grid CSV / Excel'},
  {key: 'action.editProduct', label: 'Edit Master Product / Pricing'},
  {key: 'action.approveCredit', label: 'Approve Credit Limit Override'},
  {key: 'action.bulkEditTable', label: 'Bulk Edit Selected Table Rows'},
  {key: 'action.issueCashRefund', label: 'Issue Instant Cash Return Refund'},
];

export const POWER_COLUMN_CATALOG: Array<{key: string; label: string}> = [
  {key: 'col.costPrice', label: 'Purchase Cost Price Column'},
  {key: 'col.marginPct', label: 'Gross Margin % / PKR Column'},
  {key: 'col.bankIban', label: 'Supplier Bank IBAN Column'},
  {key: 'col.wholesalePrice', label: 'Wholesale Tier Price Column'},
  {key: 'col.taxBreakup', label: 'FBR GST Tax Breakup Column'},
];

export const POWER_FIELD_MASK_CATALOG: Array<{key: string; label: string}> = [
  {key: 'costPrice', label: 'Product Cost Price (Purchase Rate)'},
  {key: 'marginAmount', label: 'Invoice / Line Profit Margin'},
  {key: 'bankIban', label: 'Supplier Bank IBAN & Account Details'},
  {key: 'customerCreditLimit', label: 'Customer Credit Limit & Ageing'},
  {key: 'supplierDiscount', label: 'Supplier Rebate / Agreed Terms'},
];

export function makeScopeKey(level: PowerScopeLevel, targetId = 'root'): string {
  return `${level}:${targetId.trim() || 'root'}`;
}

export function createDefaultCustomFields(): CustomFieldDefinition[] {
  return [
    {
      id: 'cf-oem-warranty',
      entityType: 'PRODUCT',
      key: 'oem_warranty_months',
      label: 'OEM Warranty (Months)',
      labelUr: 'او ای ایم وارنٹی (ماہ)',
      fieldType: 'number',
      required: false,
      searchable: true,
      showInTable: true,
      exportCsv: true,
      defaultValue: 6,
      maskedForRoles: ['CUS'],
    },
    {
      id: 'cf-workshop-bays',
      entityType: 'CUSTOMER',
      key: 'workshop_bay_count',
      label: 'Workshop Service Bays',
      labelUr: 'ورکشاپ بے تعداد',
      fieldType: 'number',
      required: false,
      searchable: true,
      showInTable: true,
      exportCsv: true,
      defaultValue: 2,
    },
    {
      id: 'cf-bilty-no',
      entityType: 'INVOICE',
      key: 'courier_bilty_no',
      label: 'Adda / Courier Bilty #',
      labelUr: 'بلٹی نمبر',
      fieldType: 'text',
      required: false,
      searchable: true,
      showInTable: true,
      exportCsv: true,
      defaultValue: '',
    },
  ];
}

export function createDefaultOwnerPowerPanelState(): OwnerPowerPanelState {
  const initialScopes: Record<string, Partial<PowerPanelPolicyPayload>> = {
    'GLOBAL:root': {
      featureGates: {
        'pos.multiCustomer': true,
        'pos.multiplierSyntax': true,
        'pricing.reverseCalculator': true,
        'reports.biExplorer': true,
        'ai.copilot': true,
        'audio.studio': true,
        'customFields.editing': true,
      },
      navGates: {},
      widgetGates: {},
      buttonGates: {
        'action.voidInvoice': true,
        'action.exportCsv': true,
        'action.editProduct': true,
        'action.approveCredit': true,
        'action.bulkEditTable': true,
        'action.issueCashRefund': true,
      },
      columnGates: {
        'col.costPrice': true,
        'col.marginPct': true,
        'col.bankIban': true,
        'col.wholesalePrice': true,
        'col.taxBreakup': true,
      },
      fieldMasking: {
        costPrice: 'VISIBLE',
        marginAmount: 'VISIBLE',
        bankIban: 'VISIBLE',
        customerCreditLimit: 'VISIBLE',
        supplierDiscount: 'VISIBLE',
      },
      abacRules: {
        allowedBranches: ['br-mc', 'br-lhr', 'br-mul'],
        allowedChannels: ['POS', 'FIELD', 'SHOP', 'MAIN_ERP'],
        requireReasonOnVoid: true,
        maxCashRefundRs: 50000,
      },
      decisionKnobs: {
        invoiceRoundingRule: 'NEAREST_1',
        gstRatePct: 18,
        maxCashierDiscountPct: 8,
        negativeStockPolicy: 'WARN',
        fbrPosMode: 'LIVE_PRODUCTION',
        creditOverrideThresholdRs: 100000,
        defaultAudioPreset: 'MUTED',
        mobileBottomBarStyle: 'expandable',
      },
    },
    'ROLE:CA': {
      buttonGates: {
        'action.voidInvoice': false,
        'action.approveCredit': false,
      },
      columnGates: {
        'col.costPrice': false,
        'col.marginPct': false,
        'col.bankIban': false,
      },
      fieldMasking: {
        costPrice: 'HIDDEN',
        marginAmount: 'HIDDEN',
        bankIban: 'MASKED',
      },
      abacRules: {
        maxCashRefundRs: 15000,
      },
    },
    'ROLE:SP': {
      columnGates: {
        'col.costPrice': false,
        'col.bankIban': false,
      },
      fieldMasking: {
        costPrice: 'HIDDEN',
        bankIban: 'HIDDEN',
      },
    },
  };

  const initialCustomFields = createDefaultCustomFields();
  return {
    activeVersion: 1,
    publishedAt: '2026-12-01T09:00:00.000Z',
    publishedBy: 'Haseeb Tariq (Owner)',
    publishedScopes: initialScopes,
    customFields: initialCustomFields,
    versions: [
      {
        version: 1,
        publishedAt: '2026-12-01T09:00:00.000Z',
        publishedBy: 'Haseeb Tariq (Owner)',
        note: 'Initial Enterprise v3.3.5 Baseline Policy & Spare-Parts Custom Fields',
        scopes: initialScopes,
        customFields: initialCustomFields,
      },
    ],
  };
}

export interface PolicyResolutionContext {
  businessId?: string;
  branchId?: string;
  moduleId?: string;
  pageComponentId?: string;
  role?: UserRole;
  userId?: string;
  deviceId?: string;
  workflowId?: string;
  recordScopeId?: string;
}

export interface PolicyTraceEntry {
  path: string;
  value: unknown;
  resolvedByScope: string;
}

export interface ResolvedPowerPolicy {
  featureGates: Record<string, boolean>;
  navGates: Record<string, boolean>;
  widgetGates: Record<string, boolean>;
  buttonGates: Record<string, boolean>;
  columnGates: Record<string, boolean>;
  fieldMasking: Record<string, FieldMaskMode>;
  abacRules: PowerPanelAbacRules;
  decisionKnobs: PowerPanelDecisionKnobs;
  trace: Record<string, PolicyTraceEntry>;
  matchedScopes: string[];
}

export function resolveEffectivePowerPolicy(
  state: OwnerPowerPanelState | undefined,
  ctx: PolicyResolutionContext,
  useDraft = false,
): ResolvedPowerPolicy {
  const effectiveState = state ?? createDefaultOwnerPowerPanelState();
  const scopesMap = (useDraft && effectiveState.draftScopes) ? effectiveState.draftScopes : effectiveState.publishedScopes;

  const lookupOrder: string[] = [
    makeScopeKey('GLOBAL', 'root'),
    ctx.businessId ? makeScopeKey('BUSINESS', ctx.businessId) : '',
    ctx.branchId ? makeScopeKey('BRANCH', ctx.branchId) : '',
    ctx.moduleId ? makeScopeKey('MODULE', ctx.moduleId) : '',
    ctx.pageComponentId ? makeScopeKey('PAGE_COMPONENT', ctx.pageComponentId) : '',
    ctx.role ? makeScopeKey('ROLE', ctx.role) : '',
    ctx.userId ? makeScopeKey('USER', ctx.userId) : '',
    ctx.deviceId ? makeScopeKey('DEVICE', ctx.deviceId) : '',
    ctx.workflowId ? makeScopeKey('WORKFLOW', ctx.workflowId) : '',
    ctx.recordScopeId ? makeScopeKey('RECORD', ctx.recordScopeId) : '',
  ].filter(Boolean);

  const featureGates: Record<string, boolean> = {};
  const navGates: Record<string, boolean> = {};
  const widgetGates: Record<string, boolean> = {};
  const buttonGates: Record<string, boolean> = {};
  const columnGates: Record<string, boolean> = {};
  const fieldMasking: Record<string, FieldMaskMode> = {};
  const abacRules: PowerPanelAbacRules = {
    allowedBranches: ['br-mc', 'br-lhr', 'br-mul'],
    allowedChannels: ['POS', 'FIELD', 'SHOP', 'MAIN_ERP'],
    requireReasonOnVoid: true,
    maxCashRefundRs: 50000,
  };
  const decisionKnobs: PowerPanelDecisionKnobs = {
    invoiceRoundingRule: 'NEAREST_1',
    gstRatePct: 18,
    maxCashierDiscountPct: 8,
    negativeStockPolicy: 'WARN',
    fbrPosMode: 'LIVE_PRODUCTION',
    creditOverrideThresholdRs: 100000,
    defaultAudioPreset: 'MUTED',
    mobileBottomBarStyle: 'expandable',
  };
  const trace: Record<string, PolicyTraceEntry> = {};
  const matchedScopes: string[] = [];

  for (const scopeKey of lookupOrder) {
    const patch = scopesMap[scopeKey];
    if (!patch) continue;
    matchedScopes.push(scopeKey);

    if (patch.featureGates) {
      for (const [k, v] of Object.entries(patch.featureGates)) {
        if (typeof v === 'boolean') {
          featureGates[k] = v;
          trace[`featureGates.${k}`] = {path: `featureGates.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.navGates) {
      for (const [k, v] of Object.entries(patch.navGates)) {
        if (typeof v === 'boolean') {
          navGates[k] = v;
          trace[`navGates.${k}`] = {path: `navGates.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.widgetGates) {
      for (const [k, v] of Object.entries(patch.widgetGates)) {
        if (typeof v === 'boolean') {
          widgetGates[k] = v;
          trace[`widgetGates.${k}`] = {path: `widgetGates.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.buttonGates) {
      for (const [k, v] of Object.entries(patch.buttonGates)) {
        if (typeof v === 'boolean') {
          buttonGates[k] = v;
          trace[`buttonGates.${k}`] = {path: `buttonGates.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.columnGates) {
      for (const [k, v] of Object.entries(patch.columnGates)) {
        if (typeof v === 'boolean') {
          columnGates[k] = v;
          trace[`columnGates.${k}`] = {path: `columnGates.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.fieldMasking) {
      for (const [k, v] of Object.entries(patch.fieldMasking)) {
        if (v) {
          fieldMasking[k] = v;
          trace[`fieldMasking.${k}`] = {path: `fieldMasking.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.abacRules) {
      for (const [k, v] of Object.entries(patch.abacRules)) {
        if (v !== undefined) {
          (abacRules as unknown as Record<string, unknown>)[k] = v;
          trace[`abacRules.${k}`] = {path: `abacRules.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
    if (patch.decisionKnobs) {
      for (const [k, v] of Object.entries(patch.decisionKnobs)) {
        if (v !== undefined) {
          (decisionKnobs as unknown as Record<string, unknown>)[k] = v;
          trace[`decisionKnobs.${k}`] = {path: `decisionKnobs.${k}`, value: v, resolvedByScope: scopeKey};
        }
      }
    }
  }

  return {
    featureGates,
    navGates,
    widgetGates,
    buttonGates,
    columnGates,
    fieldMasking,
    abacRules,
    decisionKnobs,
    trace,
    matchedScopes,
  };
}

export interface PowerPanelValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validatePowerPanelDraft(state: OwnerPowerPanelState): PowerPanelValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const scopes = state.draftScopes ?? state.publishedScopes;
  const fields = state.draftCustomFields ?? state.customFields;

  for (const [scopeKey, patch] of Object.entries(scopes)) {
    const gst = patch.decisionKnobs?.gstRatePct;
    if (gst !== undefined && (gst < 0 || gst > 35)) {
      errors.push(`${scopeKey}: GST rate (${gst}%) must be between 0% and 35%.`);
    }
    const disc = patch.decisionKnobs?.maxCashierDiscountPct;
    if (disc !== undefined && (disc < 0 || disc > 60)) {
      errors.push(`${scopeKey}: Cashier discount ceiling (${disc}%) must be between 0% and 60%.`);
    }
    if (scopeKey === 'ROLE:OW' && patch.buttonGates && Object.values(patch.buttonGates).some((v) => v === false)) {
      warnings.push('ROLE:OW has disabled buttons — Owner retains safety break-glass access in emergencies.');
    }
    if (patch.decisionKnobs?.negativeStockPolicy === 'ALLOW_WITH_AUDIT') {
      warnings.push(`${scopeKey}: Negative stock set to ALLOW_WITH_AUDIT — ensure daily cycle counts.`);
    }
  }

  const seenEntityKey = new Set<string>();
  for (const cf of fields) {
    if (!/^[a-z][a-z0-9_]{1,39}$/.test(cf.key)) {
      errors.push(`Custom field "${cf.label}" key "${cf.key}" must use lowercase snake_case (e.g. engine_cc).`);
    }
    if (!cf.label.trim()) {
      errors.push(`Custom field key "${cf.key}" is missing an English display label.`);
    }
    const ek = `${cf.entityType}:${cf.key}`;
    if (seenEntityKey.has(ek)) {
      errors.push(`Duplicate custom field "${cf.key}" on entity ${cf.entityType}.`);
    }
    seenEntityKey.add(ek);
    if (cf.fieldType === 'select' && (!cf.options || cf.options.length === 0)) {
      errors.push(`Dropdown custom field "${cf.label}" must have at least one option.`);
    }
  }

  return {valid: errors.length === 0, errors, warnings};
}

export interface PowerPanelDiffItem {
  scopeKey: string;
  section: string;
  key: string;
  before: unknown;
  after: unknown;
  kind: 'ADDED' | 'MODIFIED' | 'REMOVED';
}

export function computePowerPanelDiff(state: OwnerPowerPanelState): PowerPanelDiffItem[] {
  const diffs: PowerPanelDiffItem[] = [];
  const pubScopes = state.publishedScopes;
  const draftScopes = state.draftScopes ?? pubScopes;

  const allScopeKeys = Array.from(new Set([...Object.keys(pubScopes), ...Object.keys(draftScopes)]));
  for (const sk of allScopeKeys) {
    const a = (pubScopes[sk] ?? {}) as Record<string, Record<string, unknown> | undefined>;
    const b = (draftScopes[sk] ?? {}) as Record<string, Record<string, unknown> | undefined>;
    const sections = Array.from(new Set([...Object.keys(a), ...Object.keys(b)]));
    for (const sec of sections) {
      const sa = a[sec] ?? {};
      const sb = b[sec] ?? {};
      const keys = Array.from(new Set([...Object.keys(sa), ...Object.keys(sb)]));
      for (const k of keys) {
        const va = sa[k];
        const vb = sb[k];
        if (JSON.stringify(va) === JSON.stringify(vb)) continue;
        diffs.push({
          scopeKey: sk,
          section: sec,
          key: k,
          before: va,
          after: vb,
          kind: va === undefined ? 'ADDED' : vb === undefined ? 'REMOVED' : 'MODIFIED',
        });
      }
    }
  }

  const pubFields = new Map(state.customFields.map((f) => [f.id, f]));
  const draftFields = new Map((state.draftCustomFields ?? state.customFields).map((f) => [f.id, f]));
  for (const [id, df] of draftFields.entries()) {
    const pf = pubFields.get(id);
    if (!pf) {
      diffs.push({
        scopeKey: `CUSTOM_FIELD:${df.entityType}`,
        section: 'customFields',
        key: df.key,
        before: undefined,
        after: df.label,
        kind: 'ADDED',
      });
    } else if (JSON.stringify(pf) !== JSON.stringify(df)) {
      diffs.push({
        scopeKey: `CUSTOM_FIELD:${df.entityType}`,
        section: 'customFields',
        key: df.key,
        before: pf.label,
        after: df.label,
        kind: 'MODIFIED',
      });
    }
  }
  for (const [id, pf] of pubFields.entries()) {
    if (!draftFields.has(id)) {
      diffs.push({
        scopeKey: `CUSTOM_FIELD:${pf.entityType}`,
        section: 'customFields',
        key: pf.key,
        before: pf.label,
        after: undefined,
        kind: 'REMOVED',
      });
    }
  }

  return diffs;
}

export function publishPowerPanelDraft(
  state: OwnerPowerPanelState,
  actorName: string,
  note = 'Published Owner Power Panel policy update',
): {nextState: OwnerPowerPanelState; validation: PowerPanelValidationResult; diffCount: number} {
  const validation = validatePowerPanelDraft(state);
  if (!validation.valid) {
    return {nextState: state, validation, diffCount: 0};
  }
  const diffs = computePowerPanelDiff(state);
  const nextScopes = structuredClone(state.draftScopes ?? state.publishedScopes);
  const nextFields = structuredClone(state.draftCustomFields ?? state.customFields);
  const nextVersion = state.activeVersion + 1;
  const now = new Date().toISOString();

  const snapshotEntry: PowerPanelVersionSnapshot = {
    version: nextVersion,
    publishedAt: now,
    publishedBy: actorName,
    note: note.trim() || `Policy Publish v${nextVersion}`,
    scopes: nextScopes,
    customFields: nextFields,
  };

  return {
    nextState: {
      activeVersion: nextVersion,
      publishedAt: now,
      publishedBy: actorName,
      publishedScopes: nextScopes,
      customFields: nextFields,
      draftScopes: undefined,
      draftCustomFields: undefined,
      versions: [snapshotEntry, ...state.versions].slice(0, 20),
    },
    validation,
    diffCount: diffs.length,
  };
}

export function rollbackPowerPanelVersion(
  state: OwnerPowerPanelState,
  targetVersion: number,
  actorName: string,
): OwnerPowerPanelState | null {
  const found = state.versions.find((v) => v.version === targetVersion);
  if (!found) return null;
  const nextVersion = state.activeVersion + 1;
  const now = new Date().toISOString();
  const restoredScopes = structuredClone(found.scopes);
  const restoredFields = structuredClone(found.customFields);
  const entry: PowerPanelVersionSnapshot = {
    version: nextVersion,
    publishedAt: now,
    publishedBy: actorName,
    note: `Rollback to Policy v${targetVersion}`,
    scopes: restoredScopes,
    customFields: restoredFields,
  };
  return {
    activeVersion: nextVersion,
    publishedAt: now,
    publishedBy: actorName,
    publishedScopes: restoredScopes,
    customFields: restoredFields,
    draftScopes: undefined,
    draftCustomFields: undefined,
    versions: [entry, ...state.versions].slice(0, 20),
  };
}

/**
 * Syncs global decision knobs from Owner Power Panel into flat SystemSettings fields
 * so POS, Invoicing, Tax, and Stock engines read consistent rules.
 */
export function applyGlobalPowerKnobsToSettings(
  settings: SystemSettings,
  powerPanel: OwnerPowerPanelState,
): SystemSettings {
  const resolved = resolveEffectivePowerPolicy(powerPanel, {businessId: 'ten-haseeb-hq'});
  const k = resolved.decisionKnobs;
  const currentDep = settings.deviceExperiencePolicy ?? createDefaultDeviceExperiencePolicy();
  const currentBar = currentDep.mobileBottomBar ?? createDefaultMobileBottomBarConfig();
  return {
    ...settings,
    powerPanel,
    invoiceRoundingRule: k.invoiceRoundingRule ?? settings.invoiceRoundingRule,
    gstRatePct: typeof k.gstRatePct === 'number' ? k.gstRatePct : settings.gstRatePct,
    maxCashierDiscountPct:
      typeof k.maxCashierDiscountPct === 'number' ? k.maxCashierDiscountPct : settings.maxCashierDiscountPct,
    allowNegativeStock: k.negativeStockPolicy !== 'BLOCK',
    fbrPosMode: k.fbrPosMode ?? settings.fbrPosMode,
    managerApprovalThresholdRs:
      typeof k.creditOverrideThresholdRs === 'number'
        ? k.creditOverrideThresholdRs
        : settings.managerApprovalThresholdRs,
    deviceExperiencePolicy: {
      ...currentDep,
      mobileBottomBar: {
        ...currentBar,
        style: k.mobileBottomBarStyle ?? currentBar.style,
      },
    },
  };
}

/**
 * Shared RBAC + ABAC Masking Enforcer used on BOTH server (/api/erp/bootstrap & /api/erp/sync)
 * and client projections. Strips restricted costs, margins, and supplier IBANs when role
 * or Owner Power Panel fieldMasking denies visibility.
 */
export function maskSnapshotForRoleAndPolicy(
  snapshot: ErpStateSnapshot,
  role: UserRole,
  branchId?: string,
): ErpStateSnapshot {
  if (role === 'OW') return snapshot;

  const cap = getEffectiveRoleCapability(role, snapshot.settings.roleOverrides);
  const policy = resolveEffectivePowerPolicy(snapshot.settings.powerPanel, {
    businessId: snapshot.activeTenantId || 'ten-haseeb-hq',
    branchId: branchId || snapshot.activeBranchId,
    role,
  });

  const costMask = policy.fieldMasking.costPrice ?? (cap.canViewCost ? 'VISIBLE' : 'HIDDEN');
  const marginMask = policy.fieldMasking.marginAmount ?? (cap.canViewMargin ? 'VISIBLE' : 'HIDDEN');
  const ibanMask = policy.fieldMasking.bankIban ?? (cap.canViewCost ? 'VISIBLE' : 'MASKED');

  const hideCost = !cap.canViewCost || costMask === 'HIDDEN' || costMask === 'MASKED';
  const hideMargin = !cap.canViewMargin || marginMask === 'HIDDEN' || marginMask === 'MASKED';
  const hideIban = ibanMask === 'HIDDEN' || ibanMask === 'MASKED';

  const maskedCustomFieldKeys = new Set(
    (snapshot.settings.powerPanel?.customFields ?? [])
      .filter((cf) => cf.maskedForRoles?.includes(role))
      .map((cf) => cf.key),
  );

  const maskCustomRecord = (cfMap?: Record<string, string | number | boolean>) => {
    if (!cfMap || maskedCustomFieldKeys.size === 0) return cfMap;
    const clone = {...cfMap};
    for (const k of maskedCustomFieldKeys) {
      if (k in clone) clone[k] = '•••';
    }
    return clone;
  };

  return {
    ...snapshot,
    products: snapshot.products.map((p) => ({
      ...p,
      costPrice: hideCost ? 0 : p.costPrice,
      customFields: maskCustomRecord(p.customFields),
    })),
    suppliers: snapshot.suppliers.map((s) => ({
      ...s,
      bankIban: hideIban ? `****-${s.bankIban.slice(-4)}` : s.bankIban,
    })),
    customers: snapshot.customers.map((c) => ({
      ...c,
      customFields: maskCustomRecord(c.customFields),
    })),
    invoices: snapshot.invoices.map((inv) => ({
      ...inv,
      lines: inv.lines.map((l) => ({
        ...l,
        marginAmount: hideMargin ? 0 : l.marginAmount,
      })),
      customFields: maskCustomRecord(inv.customFields),
    })),
    purchaseOrders: snapshot.purchaseOrders.map((po) => ({
      ...po,
      lines: po.lines.map((l) => ({
        ...l,
        unitCost: hideCost ? 0 : l.unitCost,
      })),
    })),
  };
}
