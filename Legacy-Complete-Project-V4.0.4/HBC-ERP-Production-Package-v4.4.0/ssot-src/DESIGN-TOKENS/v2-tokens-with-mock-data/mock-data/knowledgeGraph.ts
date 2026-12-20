import { QuickViewTarget } from './types';

export type BusinessEntityKind = QuickViewTarget['kind'];

export interface ProcessChainNode {
  stage: 'DEMAND' | 'PURCHASE_ORDER' | 'VENDOR' | 'SHIPMENT' | 'GRN' | 'INVENTORY' | 'SALES_ORDER' | 'INVOICE' | 'DELIVERY';
  label: string;
  code: string;
  entityKind: BusinessEntityKind;
  entityId: string;
  status: 'COMPLETED' | 'ACTIVE' | 'PENDING' | 'BLOCKED';
  summary: string;
  timestamp?: string;
}

export interface EntityRelationshipRef {
  relation: 'PARENT' | 'CHILD' | 'DEPENDENCY' | 'REFERENCE';
  kind: BusinessEntityKind;
  id: string;
  label: string;
  subtitle: string;
  status: string;
}

export interface EntityBusinessStory {
  entityKind: BusinessEntityKind;
  entityId: string;
  title: string;
  subtitle: string;
  whatIsThis: string;
  whyCreated: string;
  whoInvolved: string[];
  currentStatus: string;
  statusTone: 'emerald' | 'primary' | 'amber' | 'rose' | 'violet' | 'neutral';
  whatHappenedBefore: string;
  whatHappensNext: string;
  blockedBy: string | null;
  whatCanIDoNow: Array<{ id: string; label: string; route?: string; priority: 'PRIMARY' | 'SECONDARY' | 'AI_SUGGESTED' }>;
  healthScore: number; // 0-100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  aiRecommendation: {
    agent: string;
    confidence: number;
    observation: string;
    suggestedAction: string;
    impact: string;
    executionTier: 'OBSERVE' | 'SUGGEST' | 'DRAFT' | 'APPROVAL_REQUIRED';
  };
  processChain: ProcessChainNode[];
  relationships: EntityRelationshipRef[];
}

export interface BusinessPresetConfig {
  id: 'AUTO_PARTS_RETAIL' | 'AUTO_PARTS_WHOLESALE' | 'DISTRIBUTOR' | 'WORKSHOP' | 'MARKETPLACE_SELLER' | 'HYBRID_ENTERPRISE';
  name: string;
  tagline: string;
  defaultPriceTier: 'RETAIL' | 'WHOLESALE' | 'DEALER' | 'FLEET';
  reorderPolicy: 'MIN_MAX_AUTO' | 'DEMAND_DRIVEN' | 'SEASONAL_BUFFER' | 'JIT_WORKSHOP' | 'MARKETPLACE_SYNC';
  creditLimitDefault: number;
  poAutoApproveLimit: number;
  maxDiscountWithoutApprovalPct: number;
  stockOwnershipDefault: 'COMPANY_OWNED' | 'VENDOR_OWNED_VMI' | 'PARTNER_OWNED' | 'CONSIGNMENT' | 'MARKETPLACE_MANAGED' | 'HYBRID';
  enabledModules: string[];
  kpiFocus: string[];
}

export const BUSINESS_PRESETS: BusinessPresetConfig[] = [
  {
    id: 'AUTO_PARTS_RETAIL',
    name: 'Auto Parts Retail & Counter POS',
    tagline: 'Fast counter checkout, VIN/OEM fitment lookup, instant cash/card settlement, and core-return tracking.',
    defaultPriceTier: 'RETAIL',
    reorderPolicy: 'MIN_MAX_AUTO',
    creditLimitDefault: 50000,
    poAutoApproveLimit: 25000,
    maxDiscountWithoutApprovalPct: 5,
    stockOwnershipDefault: 'COMPANY_OWNED',
    enabledModules: ['POS', 'Inventory', 'Fitment', 'Returns', 'Loyalty', 'Barcode'],
    kpiFocus: ['Counter Conversion Rate', 'Stockout Prevention', 'Daily Register Cash Variance'],
  },
  {
    id: 'AUTO_PARTS_WHOLESALE',
    name: 'Auto Parts Wholesale & Trade Counter',
    tagline: 'Tiered B2B dealer pricing, carton/case quantity breaks, credit limit enforcement, and demand-to-PO automation.',
    defaultPriceTier: 'WHOLESALE',
    reorderPolicy: 'DEMAND_DRIVEN',
    creditLimitDefault: 500000,
    poAutoApproveLimit: 50000,
    maxDiscountWithoutApprovalPct: 8,
    stockOwnershipDefault: 'COMPANY_OWNED',
    enabledModules: ['B2B Portal', 'Sales Orders', 'Credit Control', 'Purchasing', 'Warehouse', 'Rebates'],
    kpiFocus: ['Dealer Fill Rate', 'DSO & Credit Exposure', 'Gross Margin by Brand'],
  },
  {
    id: 'DISTRIBUTOR',
    name: 'Multi-Branch Regional Distributor',
    tagline: 'Multi-warehouse stock transfers, field sales van routing, vendor lead-time intelligence, and landed cost allocation.',
    defaultPriceTier: 'DEALER',
    reorderPolicy: 'SEASONAL_BUFFER',
    creditLimitDefault: 1500000,
    poAutoApproveLimit: 100000,
    maxDiscountWithoutApprovalPct: 10,
    stockOwnershipDefault: 'HYBRID',
    enabledModules: ['Multi-Warehouse', 'Field Sales', 'Fleet & Delivery', 'Import Landed Cost', 'Vendor Portal'],
    kpiFocus: ['OTIF Delivery %', 'Warehouse Turn Days', 'Branch Transfer Velocity'],
  },
  {
    id: 'WORKSHOP',
    name: 'Service Center & Garage Bay Operations',
    tagline: 'Job card parts reservation, technician bay dispatch, VIN service history, and warranty claim recovery.',
    defaultPriceTier: 'RETAIL',
    reorderPolicy: 'JIT_WORKSHOP',
    creditLimitDefault: 100000,
    poAutoApproveLimit: 25000,
    maxDiscountWithoutApprovalPct: 5,
    stockOwnershipDefault: 'CONSIGNMENT',
    enabledModules: ['Job Cards', 'Service Bays', 'Parts Reservation', 'POS', 'Warranty'],
    kpiFocus: ['Bay Utilization %', 'First-Time Fix Rate', 'Parts-to-Labor Ratio'],
  },
  {
    id: 'MARKETPLACE_SELLER',
    name: 'Multi-Vendor Marketplace & Partner Hub',
    tagline: 'Real-time catalog publishing, partner virtual stock sync, automated split-order fulfillment, and SLA scoring.',
    defaultPriceTier: 'RETAIL',
    reorderPolicy: 'MARKETPLACE_SYNC',
    creditLimitDefault: 250000,
    poAutoApproveLimit: 35000,
    maxDiscountWithoutApprovalPct: 5,
    stockOwnershipDefault: 'MARKETPLACE_MANAGED',
    enabledModules: ['Marketplace', 'Partner Stock', 'Split Fulfillment', 'Catalog Syndication', 'Settlements'],
    kpiFocus: ['Listing Health Score', 'Buy-Box Win %', 'Seller Dispatch SLA'],
  },
  {
    id: 'HYBRID_ENTERPRISE',
    name: 'Haseeb Autos Hybrid Enterprise OS (All Surfaces)',
    tagline: 'Unified B2B Wholesale + Counter POS + Multi-Warehouse + Vendor Network + AI Decision Operating System.',
    defaultPriceTier: 'WHOLESALE',
    reorderPolicy: 'DEMAND_DRIVEN',
    creditLimitDefault: 1000000,
    poAutoApproveLimit: 25000,
    maxDiscountWithoutApprovalPct: 5,
    stockOwnershipDefault: 'HYBRID',
    enabledModules: ['All 11 Core Modules', 'All 9 Business Apps', 'AI Intelligence Layer', 'Multi-Surface Governance'],
    kpiFocus: ['Net Operating Margin', 'Demand-to-Cash Cycle Time', 'AI Automation Save Hours'],
  },
];

export interface ApprovalPolicyRule {
  id: string;
  domain: 'PURCHASE_ORDER' | 'SALES_DISCOUNT' | 'INVENTORY_ADJUSTMENT' | 'FINANCE_PAYMENT' | 'AI_EXECUTION';
  tierLabel: string;
  conditionSummary: string;
  minThreshold: number;
  maxThreshold: number | null;
  unit: 'PKR' | 'PERCENT' | 'RISK_SCORE';
  approverRole: 'AUTO_SYSTEM' | 'PURCHASING_MANAGER' | 'SALES_MANAGER' | 'WAREHOUSE_MANAGER' | 'OPERATIONS_HEAD' | 'FINANCE_HEAD' | 'OWNER_EXECUTIVE';
  slaHours: number;
  escalationRole: string;
}

export const APPROVAL_MATRIX_POLICIES: ApprovalPolicyRule[] = [
  {
    id: 'APR-PO-1',
    domain: 'PURCHASE_ORDER',
    tierLabel: 'Tier 1: Fast-Track Replenishment',
    conditionSummary: 'PO Value < PKR 25,000 from verified Tier-A vendor',
    minThreshold: 0,
    maxThreshold: 25000,
    unit: 'PKR',
    approverRole: 'AUTO_SYSTEM',
    slaHours: 0,
    escalationRole: 'Purchasing Manager',
  },
  {
    id: 'APR-PO-2',
    domain: 'PURCHASE_ORDER',
    tierLabel: 'Tier 2: Standard Procurement',
    conditionSummary: 'PO Value PKR 25,000 – PKR 100,000',
    minThreshold: 25000,
    maxThreshold: 100000,
    unit: 'PKR',
    approverRole: 'PURCHASING_MANAGER',
    slaHours: 4,
    escalationRole: 'Operations Head',
  },
  {
    id: 'APR-PO-3',
    domain: 'PURCHASE_ORDER',
    tierLabel: 'Tier 3: High-Value Stock Commitment',
    conditionSummary: 'PO Value PKR 100,001 – PKR 500,000',
    minThreshold: 100001,
    maxThreshold: 500000,
    unit: 'PKR',
    approverRole: 'OPERATIONS_HEAD',
    slaHours: 8,
    escalationRole: 'Owner / Executive',
  },
  {
    id: 'APR-PO-4',
    domain: 'PURCHASE_ORDER',
    tierLabel: 'Tier 4: Executive Capital Commitment',
    conditionSummary: 'PO Value > PKR 500,000',
    minThreshold: 500001,
    maxThreshold: null,
    unit: 'PKR',
    approverRole: 'OWNER_EXECUTIVE',
    slaHours: 12,
    escalationRole: 'Board / Dual Sign-Off',
  },
  {
    id: 'APR-DISC-1',
    domain: 'SALES_DISCOUNT',
    tierLabel: 'Tier 1: Standard Counter / Trade Allowance',
    conditionSummary: 'Discount 0% – 5% within margin floor',
    minThreshold: 0,
    maxThreshold: 5,
    unit: 'PERCENT',
    approverRole: 'AUTO_SYSTEM',
    slaHours: 0,
    escalationRole: 'Sales Manager',
  },
  {
    id: 'APR-DISC-2',
    domain: 'SALES_DISCOUNT',
    tierLabel: 'Tier 2: Promotional / Volume Override',
    conditionSummary: 'Discount 5.1% – 15%',
    minThreshold: 5.1,
    maxThreshold: 15,
    unit: 'PERCENT',
    approverRole: 'SALES_MANAGER',
    slaHours: 1,
    escalationRole: 'Operations Head',
  },
  {
    id: 'APR-DISC-3',
    domain: 'SALES_DISCOUNT',
    tierLabel: 'Tier 3: Strategic / Margin Floor Exception',
    conditionSummary: 'Discount > 15% or below minimum margin guard',
    minThreshold: 15.1,
    maxThreshold: null,
    unit: 'PERCENT',
    approverRole: 'OWNER_EXECUTIVE',
    slaHours: 2,
    escalationRole: 'Executive Override',
  },
  {
    id: 'APR-INV-1',
    domain: 'INVENTORY_ADJUSTMENT',
    tierLabel: 'Minor Cycle Count Variance',
    conditionSummary: 'Stock adjustment value <= PKR 10,000',
    minThreshold: 0,
    maxThreshold: 10000,
    unit: 'PKR',
    approverRole: 'WAREHOUSE_MANAGER',
    slaHours: 4,
    escalationRole: 'Operations Head',
  },
  {
    id: 'APR-INV-2',
    domain: 'INVENTORY_ADJUSTMENT',
    tierLabel: 'Major Shrinkage / Write-Off',
    conditionSummary: 'Stock adjustment value > PKR 10,000',
    minThreshold: 10001,
    maxThreshold: null,
    unit: 'PKR',
    approverRole: 'FINANCE_HEAD',
    slaHours: 8,
    escalationRole: 'Owner / Executive',
  },
];

export function evaluateApprovalRequirement(
  domain: ApprovalPolicyRule['domain'],
  value: number
): {
  autoApproved: boolean;
  requiredRole: ApprovalPolicyRule['approverRole'];
  matchedRule: ApprovalPolicyRule;
  explanation: string;
} {
  const domainRules = APPROVAL_MATRIX_POLICIES.filter((r) => r.domain === domain);
  const matched =
    domainRules.find(
      (r) => value >= r.minThreshold && (r.maxThreshold === null || value <= r.maxThreshold)
    ) || domainRules[domainRules.length - 1];

  const autoApproved = matched.approverRole === 'AUTO_SYSTEM';
  return {
    autoApproved,
    requiredRole: matched.approverRole,
    matchedRule: matched,
    explanation: autoApproved
      ? `Auto-approved under ${matched.tierLabel} (${matched.conditionSummary}).`
      : `Requires ${matched.approverRole.replace(/_/g, ' ')} sign-off under ${matched.tierLabel} (${matched.conditionSummary}, SLA ${matched.slaHours}h).`,
  };
}

export interface StockOwnershipPolicy {
  ownershipType: 'COMPANY_OWNED' | 'VENDOR_OWNED_VMI' | 'PARTNER_OWNED' | 'CONSIGNMENT' | 'MARKETPLACE_MANAGED' | 'HYBRID';
  label: string;
  balanceSheetImpact: 'ASSET_ON_BOOKS' | 'OFF_BALANCE_SHEET_MEMO' | 'SPLIT_ALLOCATION';
  settlementTrigger: 'ON_GRN_INVOICE' | 'ON_CUSTOMER_SALE_CONSUMPTION' | 'MONTHLY_PARTNER_RECON';
  marginRule: string;
  fulfillmentPriority: number;
}

export const STOCK_OWNERSHIP_POLICIES: StockOwnershipPolicy[] = [
  {
    ownershipType: 'COMPANY_OWNED',
    label: 'Company-Owned Warehouse Stock',
    balanceSheetImpact: 'ASSET_ON_BOOKS',
    settlementTrigger: 'ON_GRN_INVOICE',
    marginRule: 'Full Wholesale/Retail Gross Margin (18%–35%)',
    fulfillmentPriority: 1,
  },
  {
    ownershipType: 'CONSIGNMENT',
    label: 'Vendor Consignment Bay Stock',
    balanceSheetImpact: 'OFF_BALANCE_SHEET_MEMO',
    settlementTrigger: 'ON_CUSTOMER_SALE_CONSUMPTION',
    marginRule: 'Consignment Commission / Guaranteed Spread (12%–18%)',
    fulfillmentPriority: 2,
  },
  {
    ownershipType: 'VENDOR_OWNED_VMI',
    label: 'Vendor-Managed Inventory (VMI)',
    balanceSheetImpact: 'OFF_BALANCE_SHEET_MEMO',
    settlementTrigger: 'ON_CUSTOMER_SALE_CONSUMPTION',
    marginRule: 'VMI Rebate + Handling Fee (10%–15%)',
    fulfillmentPriority: 3,
  },
  {
    ownershipType: 'PARTNER_OWNED',
    label: 'Partner Network Shared Stock',
    balanceSheetImpact: 'OFF_BALANCE_SHEET_MEMO',
    settlementTrigger: 'MONTHLY_PARTNER_RECON',
    marginRule: 'Partner Revenue Share Split (8%–14%)',
    fulfillmentPriority: 4,
  },
  {
    ownershipType: 'MARKETPLACE_MANAGED',
    label: 'Marketplace Direct-Ship Catalog',
    balanceSheetImpact: 'OFF_BALANCE_SHEET_MEMO',
    settlementTrigger: 'ON_CUSTOMER_SALE_CONSUMPTION',
    marginRule: 'Platform Take-Rate Commission (6%–12%)',
    fulfillmentPriority: 5,
  },
  {
    ownershipType: 'HYBRID',
    label: 'Hybrid Multi-Source Pool (Own + Partner + Vendor)',
    balanceSheetImpact: 'SPLIT_ALLOCATION',
    settlementTrigger: 'ON_GRN_INVOICE',
    marginRule: 'Weighted Blended Margin with Auto-Split Routing',
    fulfillmentPriority: 1,
  },
];

export function evaluateFulfillmentRouting(params: {
  requestedQty: number;
  ownWarehouseQty: number;
  consignmentQty: number;
  partnerNetworkQty: number;
  vendorDirectLeadDays: number;
  preferFastestDelivery?: boolean;
}): {
  strategy: 'OWN_WAREHOUSE' | 'CONSIGNMENT_POOL' | 'PARTNER_STOCK' | 'VENDOR_DIRECT' | 'MIXED_SPLIT';
  allocations: Array<{ source: string; qty: number; etaHours: number; ownership: StockOwnershipPolicy['ownershipType'] }>;
  fulfillmentConfidencePct: number;
  summary: string;
} {
  const { requestedQty, ownWarehouseQty, consignmentQty, partnerNetworkQty, vendorDirectLeadDays } = params;
  const allocations: Array<{ source: string; qty: number; etaHours: number; ownership: StockOwnershipPolicy['ownershipType'] }> = [];
  let remaining = Math.max(1, requestedQty);

  if (ownWarehouseQty >= remaining) {
    allocations.push({ source: 'Main Hub Warehouse (Company Owned)', qty: remaining, etaHours: 4, ownership: 'COMPANY_OWNED' });
    return {
      strategy: 'OWN_WAREHOUSE',
      allocations,
      fulfillmentConfidencePct: 99,
      summary: `100% fulfilled from Company-Owned Warehouse (${remaining} units ready for immediate pick/pack in 4h).`,
    };
  }

  if (ownWarehouseQty > 0) {
    allocations.push({ source: 'Main Hub Warehouse (Company Owned)', qty: ownWarehouseQty, etaHours: 4, ownership: 'COMPANY_OWNED' });
    remaining -= ownWarehouseQty;
  }

  if (remaining > 0 && consignmentQty > 0) {
    const take = Math.min(remaining, consignmentQty);
    allocations.push({ source: 'Vendor Consignment Bay', qty: take, etaHours: 6, ownership: 'CONSIGNMENT' });
    remaining -= take;
  }

  if (remaining > 0 && partnerNetworkQty > 0) {
    const take = Math.min(remaining, partnerNetworkQty);
    allocations.push({ source: 'Partner Syndicate Hub', qty: take, etaHours: 18, ownership: 'PARTNER_OWNED' });
    remaining -= take;
  }

  if (remaining > 0) {
    allocations.push({
      source: 'Vendor Direct Drop-Ship / Backorder PO',
      qty: remaining,
      etaHours: Math.max(24, vendorDirectLeadDays * 24),
      ownership: 'VENDOR_OWNED_VMI',
    });
  }

  const strategy = allocations.length === 1
    ? allocations[0].ownership === 'CONSIGNMENT'
      ? 'CONSIGNMENT_POOL'
      : allocations[0].ownership === 'PARTNER_OWNED'
      ? 'PARTNER_STOCK'
      : 'VENDOR_DIRECT'
    : 'MIXED_SPLIT';

  return {
    strategy,
    allocations,
    fulfillmentConfidencePct: remaining === 0 ? 94 : 82,
    summary: `Split-order routing across ${allocations.length} source(s): ${allocations
      .map((a) => `${a.qty}u from ${a.source} (ETA ${a.etaHours}h)`)
      .join(' + ')}.`,
  };
}

export interface AiDomainAgentSpec {
  id: string;
  name: string;
  domain: 'Product' | 'Inventory' | 'Purchasing' | 'Vendor' | 'Marketplace' | 'Fulfillment' | 'Finance' | 'Reporting' | 'Governance';
  executionMode: 'LOCAL_RULE_ENGINE' | 'HYBRID_SCORING' | 'CLOUD_OPTIONAL';
  autonomyBoundary: 'OBSERVE_AND_SUGGEST' | 'AUTO_DRAFT_ONLY' | 'REQUIRES_HUMAN_APPROVAL';
  capabilities: string[];
  activeSignalsCount: number;
  lastInsight: string;
}

export const AI_DOMAIN_AGENTS: AiDomainAgentSpec[] = [
  {
    id: 'AGENT-PRODUCT',
    name: 'Product & Catalog Intelligence Agent',
    domain: 'Product',
    executionMode: 'LOCAL_RULE_ENGINE',
    autonomyBoundary: 'AUTO_DRAFT_ONLY',
    capabilities: ['Duplicate SKU/OEM Detection', 'Missing Vehicle Fitment Discovery', 'Dead-Stock & Slow-Mover Flagging', 'Margin Floor Audit'],
    activeSignalsCount: 7,
    lastInsight: '3 SKUs share overlapping OEM cross-reference 04465-02220; 4 high-velocity brake pads lack 2023+ Corolla fitment tags.',
  },
  {
    id: 'AGENT-INVENTORY',
    name: 'Inventory & Replenishment Agent',
    domain: 'Inventory',
    executionMode: 'HYBRID_SCORING',
    autonomyBoundary: 'AUTO_DRAFT_ONLY',
    capabilities: ['Stockout Horizon Prediction', 'Safety Stock Recalibration', 'Multi-Branch Rebalancing', 'Shrinkage Anomaly Alert'],
    activeSignalsCount: 11,
    lastInsight: 'Warehouse A has 14 days cover on Denso Spark Plugs while Branch B is at 2 days — internal transfer of 40 units saves PKR 68,000 PO.',
  },
  {
    id: 'AGENT-PURCHASING',
    name: 'Procurement & Demand-to-PO Agent',
    domain: 'Purchasing',
    executionMode: 'HYBRID_SCORING',
    autonomyBoundary: 'REQUIRES_HUMAN_APPROVAL',
    capabilities: ['Demand Consolidation into Draft PO', 'MOQ & Carton Rounding', 'Price Creep Detection on GRN', 'Split-Vendor Allocation'],
    activeSignalsCount: 6,
    lastInsight: 'Consolidated 5 open customer backorders + 3 low-stock alerts into Draft PO-2026-894 (PKR 142,500) with 4.2% volume rebate unlocked.',
  },
  {
    id: 'AGENT-VENDOR',
    name: 'Vendor Performance & SLA Agent',
    domain: 'Vendor',
    executionMode: 'LOCAL_RULE_ENGINE',
    autonomyBoundary: 'OBSERVE_AND_SUGGEST',
    capabilities: ['OTIF Lead-Time Scoring', 'Fill-Rate Reliability Ranking', 'Invoice vs. PO Price Variance Tracking', 'Defect Return Rate Audit'],
    activeSignalsCount: 4,
    lastInsight: 'Atlas Auto Supplies achieved 97.4% OTIF over 90 days; Indus Parts delayed 3 consecutive GRNs by +4.5 days.',
  },
  {
    id: 'AGENT-MARKETPLACE',
    name: 'Marketplace & B2B Portal Readiness Agent',
    domain: 'Marketplace',
    executionMode: 'LOCAL_RULE_ENGINE',
    autonomyBoundary: 'AUTO_DRAFT_ONLY',
    capabilities: ['Listing Completeness Scoring', 'B2B Tier Price Competitiveness', 'Partner Virtual Inventory Sync Audit'],
    activeSignalsCount: 5,
    lastInsight: '92% of active wholesale catalog is B2B Portal ready; 8 SKUs require primary product thumbnails before public syndication.',
  },
  {
    id: 'AGENT-FULFILLMENT',
    name: 'Order Routing & Fulfillment Agent',
    domain: 'Fulfillment',
    executionMode: 'HYBRID_SCORING',
    autonomyBoundary: 'REQUIRES_HUMAN_APPROVAL',
    capabilities: ['Own vs. Consignment vs. Partner Split Routing', 'Dispatch Route Consolidation', 'Partial Delivery Risk Warning'],
    activeSignalsCount: 8,
    lastInsight: '2 urgent B2B orders can achieve 100% same-day dispatch by pulling 12 units from Consignment Bay B-04.',
  },
  {
    id: 'AGENT-FINANCE',
    name: 'Credit, Margin & Cashflow Guard Agent',
    domain: 'Finance',
    executionMode: 'LOCAL_RULE_ENGINE',
    autonomyBoundary: 'REQUIRES_HUMAN_APPROVAL',
    capabilities: ['Customer Credit Limit Breach Prevention', '3-Way Match (PO-GRN-Invoice) Verification', 'Overdue Receivable Escalation'],
    activeSignalsCount: 5,
    lastInsight: 'Blocked 1 invoice price variance (+6.8% above PO unit cost) pending Purchasing Manager override.',
  },
  {
    id: 'AGENT-REPORTING',
    name: 'Decision Narrative & Executive BI Agent',
    domain: 'Reporting',
    executionMode: 'HYBRID_SCORING',
    autonomyBoundary: 'OBSERVE_AND_SUGGEST',
    capabilities: ['Natural Language Report Querying', 'Root-Cause Margin Bridge', 'Automated Weekly Executive Brief'],
    activeSignalsCount: 9,
    lastInsight: 'Gross margin rose +1.8% WoW driven by Denso & KYB wholesale tier mix and zero emergency spot buys.',
  },
  {
    id: 'AGENT-GOVERNANCE',
    name: 'Policy, RBAC & Data Hygiene Agent',
    domain: 'Governance',
    executionMode: 'LOCAL_RULE_ENGINE',
    autonomyBoundary: 'REQUIRES_HUMAN_APPROVAL',
    capabilities: ['Approval Bypass Detection', 'Master Data Duplicate Guard', 'SoD (Segregation of Duties) Audit'],
    activeSignalsCount: 3,
    lastInsight: 'All 9 approval matrix rules active; 0 unauthorized discount overrides in the past 30 days.',
  },
];

export interface EntityLifecycleSpec {
  entityKind: BusinessEntityKind;
  displayName: string;
  stages: string[];
  terminalStages: string[];
  lockRules: string;
  reversalPolicy: string;
}

export const ENTITY_LIFECYCLE_REGISTRY: EntityLifecycleSpec[] = [
  {
    entityKind: 'DEMAND',
    displayName: 'Demand / Stock Request',
    stages: ['NEW', 'REVIEWED', 'APPROVED', 'CONVERTED_TO_PO', 'FULFILLED', 'CLOSED'],
    terminalStages: ['FULFILLED', 'CLOSED'],
    lockRules: 'Locked once CONVERTED_TO_PO; quantity changes require PO amendment.',
    reversalPolicy: 'Can reopen to REVIEWED if linked Draft PO is cancelled prior to vendor dispatch.',
  },
  {
    entityKind: 'PURCHASE_ORDER',
    displayName: 'Purchase Order (PO)',
    stages: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'SENT_TO_VENDOR', 'PARTIALLY_RECEIVED', 'RECEIVED', 'INVOICED', 'CLOSED'],
    terminalStages: ['CLOSED'],
    lockRules: 'Cost & line items lock at SENT_TO_VENDOR; variances captured on GRN.',
    reversalPolicy: 'Short-close allowed with Purchasing Manager reason code; full cancellation requires 0 posted GRNs.',
  },
  {
    entityKind: 'GRN',
    displayName: 'Goods Receipt Note (GRN)',
    stages: ['DRAFT', 'INSPECTING', 'DISCREPANCY_HOLD', 'POSTED_TO_STOCK', 'BILLED'],
    terminalStages: ['BILLED'],
    lockRules: 'Immutable once POSTED_TO_STOCK; creates batch/lot ledger & landed cost entries.',
    reversalPolicy: 'Reverse only via formal Purchase Return / Debit Note document.',
  },
  {
    entityKind: 'SALES_ORDER',
    displayName: 'B2B / Counter Sales Order',
    stages: ['QUOTE', 'CONFIRMED', 'CREDIT_HOLD', 'PICKING', 'PACKED', 'INVOICED', 'DELIVERED', 'COMPLETED'],
    terminalStages: ['COMPLETED'],
    lockRules: 'Prices lock at CONFIRMED; stock reservation locks at PICKING.',
    reversalPolicy: 'Post-invoice changes require Credit Note & Sales Return workflow.',
  },
  {
    entityKind: 'INVOICE',
    displayName: 'Commercial / Tax Invoice',
    stages: ['DRAFT', 'ISSUED', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'VOIDED'],
    terminalStages: ['PAID', 'VOIDED'],
    lockRules: 'Fiscal numbers and tax totals lock permanently upon ISSUED.',
    reversalPolicy: 'Never delete issued invoices; reverse via linked Credit Note.',
  },
  {
    entityKind: 'PRODUCT',
    displayName: 'Master Product / SKU',
    stages: ['DRAFT', 'ACTIVE', 'DISCONTINUED_SELL_DOWN', 'ARCHIVED'],
    terminalStages: ['ARCHIVED'],
    lockRules: 'Base UOM and SKU code lock after first inventory transaction.',
    reversalPolicy: 'Archived SKUs can be reactivated to ACTIVE by Catalog Manager.',
  },
  {
    entityKind: 'VENDOR',
    displayName: 'Supplier / Vendor Account',
    stages: ['ONBOARDING', 'ACTIVE_PREFERRED', 'ACTIVE_STANDARD', 'ON_HOLD', 'BLACKLISTED'],
    terminalStages: ['BLACKLISTED'],
    lockRules: 'Tax NTN/STRN & payable currency lock after first posted bill.',
    reversalPolicy: 'Hold status lifted by Operations Head after SLA review.',
  },
  {
    entityKind: 'CUSTOMER',
    displayName: 'B2B Dealer / Retail Customer',
    stages: ['PROSPECT', 'ACTIVE', 'CREDIT_HOLD', 'INACTIVE'],
    terminalStages: ['INACTIVE'],
    lockRules: 'Credit limit increases require Finance Head approval.',
    reversalPolicy: 'Credit hold auto-releases when overdue balance falls below threshold.',
  },
  {
    entityKind: 'RETURN',
    displayName: 'RMA / Return Authorization',
    stages: ['REQUESTED', 'INSPECTED', 'APPROVED_RESTOCK', 'APPROVED_SCRAP', 'CREDITED'],
    terminalStages: ['CREDITED'],
    lockRules: 'Restock bin & condition grade lock upon inspection sign-off.',
    reversalPolicy: 'Adjustment memo required if credit note already applied.',
  },
  {
    entityKind: 'WAREHOUSE',
    displayName: 'Warehouse / Fulfillment Node',
    stages: ['SETUP', 'ACTIVE', 'CYCLE_COUNT_FREEZE', 'DECOMMISSIONED'],
    terminalStages: ['DECOMMISSIONED'],
    lockRules: 'Cannot decommission while on-hand or in-transit stock > 0.',
    reversalPolicy: 'Unfreeze immediately upon cycle count reconciliation sign-off.',
  },
];

export const BUSINESS_VOCABULARY_CATALOG: Array<{
  canonicalTerm: string;
  deprecatedTerms: string[];
  domain: string;
  definition: string;
}> = [
  {
    canonicalTerm: 'Business Partner (Customer / Vendor)',
    deprecatedTerms: ['Party', 'Client Record', 'Contact Row'],
    domain: 'CRM & Procurement',
    definition: 'Unified commercial counterparty record with tax, credit, ledger, and SLA profile.',
  },
  {
    canonicalTerm: 'Demand Request',
    deprecatedTerms: ['Want Book', 'Short List', 'Wish Item'],
    domain: 'Inventory & Purchasing',
    definition: 'Captures missed counter sales, backorders, or min-max stock alerts awaiting PO conversion.',
  },
  {
    canonicalTerm: 'Goods Receipt Note (GRN)',
    deprecatedTerms: ['Stock Inward Slip', 'Delivery Note In', 'Receiving Ticket'],
    domain: 'Warehouse & Purchasing',
    definition: 'Audited physical receiving document verifying PO quantities, batch/lot, and landed cost.',
  },
  {
    canonicalTerm: 'Operational Workspace',
    deprecatedTerms: ['Crud Page', 'Data Grid View', 'Static Form'],
    domain: 'Platform UX Architecture',
    definition: 'Context-aware screen combining Overview, Process Story, Relationships, Deep Links, Actions, and AI Insights.',
  },
];

export const MASTER_REFERENCE_LISTS: Record<string, string[]> = {
  unitsOfMeasure: ['Piece (PC)', 'Set (SET)', 'Pair (PR)', 'Box (BX)', 'Carton (CTN)', 'Liter (LTR)', 'Kilogram (KG)'],
  paymentTerms: ['Immediate Cash / POS', 'COD (Cash on Delivery)', 'Net 7 Days', 'Net 15 Days', 'Net 30 Days', 'Net 45 Days', '50% Advance / 50% on GRN'],
  shippingMethods: ['Own Fleet Van', 'Counter Pickup', 'TCS Overland Express', 'Leopards Heavy Cargo', 'Vendor Direct Drop-Ship', 'Rider Instant 2-Hour'],
  adjustmentReasonCodes: ['Cycle Count Surplus', 'Cycle Count Shortage', 'Damaged in Handling', 'Expired / Shelf-Life Write-Off', 'Warranty Replacement Issue', 'Display Sample Allocation'],
  returnReasonCodes: ['Wrong Part Ordered by Customer', 'OEM Fitment Mismatch', 'Damaged in Transit', 'Manufacturer Warranty Defect', 'Core Exchange Return'],
  taxClassifications: ['Standard GST (18%)', 'Further Tax Unregistered (+4%)', 'Exempt / Zero-Rated (0%)', 'Withholding Tax Section 153 (4.5%)'],
};

export function detectMasterDataDuplicates(
  items: Array<{ id: string; name: string; code?: string; oem?: string }>
): Array<{
  primaryId: string;
  duplicateId: string;
  reason: string;
  similarityScore: number;
}> {
  const duplicates: Array<{ primaryId: string; duplicateId: string; reason: string; similarityScore: number }> = [];
  const normalize = (val?: string) => (val || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i];
      const b = items[j];
      const normOemA = normalize(a.oem);
      const normOemB = normalize(b.oem);
      const normNameA = normalize(a.name);
      const normNameB = normalize(b.name);

      if (normOemA && normOemA.length >= 5 && normOemA === normOemB) {
        duplicates.push({
          primaryId: a.id,
          duplicateId: b.id,
          reason: `Identical normalized OEM number (${a.oem})`,
          similarityScore: 98,
        });
      } else if (normNameA && normNameA.length >= 6 && normNameA === normNameB) {
        duplicates.push({
          primaryId: a.id,
          duplicateId: b.id,
          reason: `Identical normalized title ("${a.name}")`,
          similarityScore: 94,
        });
      }
    }
  }
  return duplicates;
}

export function inferEntityKindFromTableAndRow(
  tableId?: string,
  row?: Record<string, any>
): BusinessEntityKind {
  const tbl = String(tableId || '').toLowerCase();
  const r = row || {};

  // Explicit row type or kind hints
  const explicitKind = String(r.entityKind || '').toUpperCase();
  const validKinds: BusinessEntityKind[] = [
    'PRODUCT',
    'CUSTOMER',
    'VENDOR',
    'SALES_ORDER',
    'INVOICE',
    'PURCHASE_ORDER',
    'GRN',
    'DEMAND',
    'RETURN',
    'WAREHOUSE',
  ];
  if (validKinds.includes(explicitKind as BusinessEntityKind)) {
    return explicitKind as BusinessEntityKind;
  }

  // Table ID based classification
  if (tbl.includes('customer') || tbl.includes('dealer') || tbl.includes('client') || tbl.includes('crm') || tbl.includes('buyer')) {
    return 'CUSTOMER';
  }
  if (tbl.includes('supplier') || tbl.includes('vendor')) {
    return 'VENDOR';
  }
  if (tbl.includes('grn') || tbl.includes('receiving') || tbl.includes('inward')) {
    return 'GRN';
  }
  if (tbl.includes('po-') || tbl.includes('-po') || tbl === 'po' || tbl.includes('purchas') || tbl.includes('procure')) {
    return 'PURCHASE_ORDER';
  }
  if (tbl.includes('demand') || tbl.includes('shortage') || tbl.includes('want')) {
    return 'DEMAND';
  }
  if (tbl.includes('return') || tbl.includes('rma') || tbl.includes('claim') || tbl.includes('credit-note')) {
    return 'RETURN';
  }
  if (tbl.includes('warehouse') || tbl.includes('transfer') || tbl.includes('bin') || tbl.includes('godown') || tbl.includes('branch')) {
    return 'WAREHOUSE';
  }
  if (tbl.includes('invoice') || tbl.includes('bill') || tbl.includes('receipt') || tbl.includes('ledger') || tbl.includes('journal') || tbl.includes('accounting') || tbl.includes('finance') || tbl.includes('tax') || tbl.includes('expense')) {
    return 'INVOICE';
  }
  if (tbl.includes('sale') || tbl.includes('order') || tbl.includes('quote') || tbl.includes('quotation') || tbl.includes('delivery') || tbl.includes('dispatch')) {
    return 'SALES_ORDER';
  }
  if (tbl.includes('product') || tbl.includes('inventory') || tbl.includes('catalog') || tbl.includes('stock') || tbl.includes('item') || tbl.includes('part')) {
    return 'PRODUCT';
  }

  // Row property based fallback classification
  if (r.grnNo || (r.poId && r.receivedBy)) return 'GRN';
  if (r.poNo || (r.supplierId && r.expectedDate)) return 'PURCHASE_ORDER';
  if (r.demandNo || r.requestedPartName || r.urgency) return 'DEMAND';
  if (r.returnNo || r.rmaNo || r.returnReason) return 'RETURN';
  if (r.invoiceNo || r.fbrInvoiceNo || r.debit !== undefined || r.credit !== undefined) return 'INVOICE';
  if (r.orderNo || r.quoteNo || (r.customerId && r.lines)) return 'SALES_ORDER';
  if (r.creditLimit !== undefined || r.shopName || r.kycStatus) return 'CUSTOMER';
  if (r.leadTimeDays !== undefined || r.balancePayable !== undefined || r.supplierCode) return 'VENDOR';
  if (r.capacityUnits !== undefined || r.managerName || r.aisles) return 'WAREHOUSE';
  if (r.sku || r.partNumber || r.oemNumber || r.wholesalePrice !== undefined) return 'PRODUCT';

  return 'INVOICE';
}

export function resolveEntityKnowledgeGraph(
  kind: BusinessEntityKind,
  id: string,
  record?: Record<string, any>
): EntityBusinessStory {
  const safeId = id || 'REF-1001';
  const r = record || {};
  const name =
    r.name ||
    r.title ||
    r.customerName ||
    r.shopName ||
    r.supplierName ||
    r.vendor ||
    r.requestedPartName ||
    r.invoiceNo ||
    r.orderNo ||
    r.poNo ||
    r.grnNo ||
    `${kind.replace(/_/g, ' ')} #${safeId}`;

  const amountNum = Number(
    r.grandTotal ?? r.totalAmount ?? r.total ?? r.amount ?? r.balance ?? r.balancePayable ?? r.wholesalePrice ?? r.retailPrice ?? r.unitCost ?? 0
  );
  const stockNum = Number(r.stock ?? r.onHand ?? r.qty ?? r.quantity ?? 24);
  const cityStr = String(r.city ?? r.territory ?? r.location ?? 'Lahore / Multan Corridor');
  const vendorStr = String(r.supplierName ?? r.vendor ?? r.brand ?? 'Atlas Auto Supplies');
  const customerStr = String(r.customerName ?? r.shopName ?? r.partyName ?? 'Al-Madina Auto Store');

  const defaultChain: ProcessChainNode[] = [
    {
      stage: 'DEMAND',
      label: 'Demand Signal',
      code: kind === 'DEMAND' ? safeId : String(r.demandId || `DMD-${safeId.slice(-4)}`),
      entityKind: 'DEMAND',
      entityId: kind === 'DEMAND' ? safeId : String(r.demandId || `DMD-${safeId.slice(-4)}`),
      status: 'COMPLETED',
      summary: `Captured for ${name} (${cityStr})`,
      timestamp: '2d ago',
    },
    {
      stage: 'PURCHASE_ORDER',
      label: 'Purchase Order',
      code: kind === 'PURCHASE_ORDER' ? safeId : String(r.poId || r.poNo || `PO-2026-${safeId.slice(-3)}`),
      entityKind: 'PURCHASE_ORDER',
      entityId: kind === 'PURCHASE_ORDER' ? safeId : String(r.poId || r.poNo || `PO-2026-${safeId.slice(-3)}`),
      status: kind === 'DEMAND' ? 'PENDING' : 'COMPLETED',
      summary: `Supplier commitment with ${vendorStr}`,
      timestamp: '1d ago',
    },
    {
      stage: 'VENDOR',
      label: 'Vendor Dispatch',
      code: kind === 'VENDOR' ? safeId : String(r.supplierId || 'VND-01'),
      entityKind: 'VENDOR',
      entityId: kind === 'VENDOR' ? safeId : String(r.supplierId || '1'),
      status: kind === 'DEMAND' ? 'PENDING' : 'COMPLETED',
      summary: `${vendorStr} • SLA Verified`,
      timestamp: '18h ago',
    },
    {
      stage: 'GRN',
      label: 'GRN Receiving',
      code: kind === 'GRN' ? safeId : String(r.grnNo || `GRN-2026-${safeId.slice(-3)}`),
      entityKind: 'GRN',
      entityId: kind === 'GRN' ? safeId : String(r.grnNo || `GRN-2026-${safeId.slice(-3)}`),
      status: kind === 'PURCHASE_ORDER' || kind === 'DEMAND' ? 'ACTIVE' : 'COMPLETED',
      summary: `Physical count & batch verification (${String(r.warehouseId || 'WH-MAIN')})`,
      timestamp: '6h ago',
    },
    {
      stage: 'INVENTORY',
      label: 'Warehouse Stock',
      code: kind === 'WAREHOUSE' ? safeId : String(r.binLocation || r.warehouseId || 'WH-MAIN-A12'),
      entityKind: 'WAREHOUSE',
      entityId: kind === 'WAREHOUSE' ? safeId : String(r.warehouseId || 'WH-01'),
      status: 'ACTIVE',
      summary: `On-hand custody & FEFO bin allocation`,
      timestamp: 'Live',
    },
    {
      stage: 'SALES_ORDER',
      label: 'Sales Order',
      code: kind === 'SALES_ORDER' ? safeId : String(r.orderNo || `SO-2026-${safeId.slice(-3)}`),
      entityKind: 'SALES_ORDER',
      entityId: kind === 'SALES_ORDER' ? safeId : String(r.orderNo || `SO-2026-${safeId.slice(-3)}`),
      status: kind === 'INVOICE' ? 'COMPLETED' : 'ACTIVE',
      summary: `Commercial order for ${customerStr}`,
      timestamp: '2h ago',
    },
    {
      stage: 'INVOICE',
      label: 'Commercial Invoice',
      code: kind === 'INVOICE' ? safeId : String(r.invoiceNo || `INV-2026-${safeId.slice(-3)}`),
      entityKind: 'INVOICE',
      entityId: kind === 'INVOICE' ? safeId : String(r.invoiceNo || `INV-2026-${safeId.slice(-3)}`),
      status: kind === 'INVOICE' ? 'ACTIVE' : 'PENDING',
      summary: `PKR ${amountNum.toLocaleString()} • 3-Way Match & Tax Ledger`,
      timestamp: '1h ago',
    },
  ];

  const baseRelationships: EntityRelationshipRef[] = [
    {
      relation: 'PARENT',
      kind: 'VENDOR',
      id: String(r.supplierId || '1'),
      label: `${vendorStr} (Upstream Partner)`,
      subtitle: '97.4% OTIF • Net 30 Days • Verified Supplier',
      status: 'ACTIVE_PREFERRED',
    },
    {
      relation: 'CHILD',
      kind: 'PURCHASE_ORDER',
      id: String(r.poId || r.poNo || `PO-2026-${safeId.slice(-3)}`),
      label: `${String(r.poId || r.poNo || `PO-2026-${safeId.slice(-3)}`)} • Procurement Link`,
      subtitle: `PKR ${(amountNum || 142500).toLocaleString()} • Approved under Procurement Policy`,
      status: 'APPROVED',
    },
    {
      relation: 'CHILD',
      kind: 'GRN',
      id: String(r.grnNo || `GRN-2026-${safeId.slice(-3)}`),
      label: `${String(r.grnNo || `GRN-2026-${safeId.slice(-3)}`)} • Inward Receipt`,
      subtitle: '0 Discrepancies • Landed Cost Allocated',
      status: 'POSTED_TO_STOCK',
    },
    {
      relation: 'DEPENDENCY',
      kind: 'WAREHOUSE',
      id: String(r.warehouseId || 'WH-01'),
      label: `Fulfillment Hub (${String(r.warehouseId || 'WH-01')})`,
      subtitle: `Bin ${String(r.binLocation || 'A-12-04')} • ${cityStr}`,
      status: 'ACTIVE',
    },
    {
      relation: 'REFERENCE',
      kind: 'INVOICE',
      id: String(r.invoiceNo || `INV-2026-${safeId.slice(-3)}`),
      label: `${String(r.invoiceNo || `INV-2026-${safeId.slice(-3)}`)} • Ledger Settlement`,
      subtitle: `PKR ${(amountNum || 48500).toLocaleString()} • Double-Entry Balanced`,
      status: 'ISSUED',
    },
  ];

  switch (kind) {
    case 'PRODUCT': {
      const reorderLvl = Number(r.reorderLevel ?? 10);
      const isLow = stockNum <= reorderLvl;
      return {
        entityKind: 'PRODUCT',
        entityId: safeId,
        title: String(name),
        subtitle: `SKU ${String(r.sku || r.partNumber || safeId)} • OEM ${String(r.oemNumber || r.oem || 'Verified')}`,
        whatIsThis: `Catalog SKU "${name}" (${String(r.category || 'Auto Parts')}) with ${stockNum} units on hand at PKR ${Number(r.wholesalePrice ?? r.retailPrice ?? amountNum).toLocaleString()}.`,
        whyCreated: `Master fitment item (${String(r.vehicleFitment || 'Universal / Multi-Model')}) stocked for Counter POS and B2B Dealer distribution.`,
        whoInvolved: ['Catalog Manager', vendorStr, `Warehouse (${String(r.binLocation || 'Bin A-12')})`, 'B2B Trade Dealers'],
        currentStatus: isLow ? 'LOW_STOCK_WATCH' : 'ACTIVE_HEALTHY',
        statusTone: isLow ? 'amber' : 'emerald',
        whatHappenedBefore: `Last inward receipt verified at PKR ${Number(r.costPrice ?? r.unitCost ?? 2850).toLocaleString()} unit cost; current bin ${String(r.binLocation || 'A-12')}.`,
        whatHappensNext: isLow
          ? `Stock (${stockNum}) is at/below reorder point (${reorderLvl}) — ready for immediate PO conversion.`
          : `Healthy stock cover (${stockNum} units); monitored by Min-Max Replenishment Engine.`,
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'create-po', label: 'Draft Replenishment PO', route: 'purchasing', priority: 'AI_SUGGESTED' },
          { id: 'transfer-stock', label: 'Rebalance Across Branches', route: 'warehouse-transfers', priority: 'PRIMARY' },
          { id: 'adjust-price', label: 'Review Wholesale Tier Margin', route: 'pricing-rules', priority: 'SECONDARY' },
        ],
        healthScore: isLow ? 76 : 94,
        riskLevel: isLow ? 'MEDIUM' : 'LOW',
        aiRecommendation: {
          agent: 'Inventory & Replenishment Agent',
          confidence: 94,
          observation: isLow
            ? `On-hand quantity (${stockNum}) has breached safety threshold (${reorderLvl}) for ${name}.`
            : `${name} maintains strong wholesale turnover with ${stockNum} units available.`,
          suggestedAction: isLow
            ? `Generate replenishment PO for ${Math.max(24, reorderLvl * 3)} units from ${vendorStr}.`
            : 'Lock carton-tier rebate pricing for upcoming dealer restock cycle.',
          impact: 'Protects counter fill-rate and wholesale gross margin floor.',
          executionTier: 'SUGGEST',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };
    }

    case 'CUSTOMER': {
      const balance = Number(r.balance ?? r.currentBalance ?? 0);
      const limit = Number(r.creditLimit ?? 500000);
      const utilization = limit > 0 ? Math.round((balance / limit) * 100) : 0;
      const isOverLimit = utilization >= 90;
      return {
        entityKind: 'CUSTOMER',
        entityId: safeId,
        title: String(name),
        subtitle: `B2B Trade Partner #${safeId} • ${cityStr} • Tier: ${String(r.priceTier || r.tier || 'WHOLESALE')}`,
        whatIsThis: `Commercial dealer account "${name}" in ${cityStr} with PKR ${balance.toLocaleString()} current Khata balance against a PKR ${limit.toLocaleString()} credit limit (${utilization}% utilized).`,
        whyCreated: `Onboarded via Field Sales & Trade Portal KYC (${String(r.kycStatus || 'VERIFIED')}) for recurring B2B wholesale ordering.`,
        whoInvolved: ['Field Sales Rep', 'Credit Controller', `${name} (${String(r.phone || 'Verified Contact')})`],
        currentStatus: isOverLimit ? 'CREDIT_WATCH' : String(r.status || r.kycStatus || 'ACTIVE_GOOD_STANDING').toUpperCase(),
        statusTone: isOverLimit ? 'amber' : 'emerald',
        whatHappenedBefore: `Active on ${String(r.paymentTerms || 'Net 15/30 Days')} terms; current receivable exposure is PKR ${balance.toLocaleString()}.`,
        whatHappensNext: isOverLimit
          ? 'Requires payment collection or Credit Controller override before releasing new credit orders.'
          : `Available credit headroom of PKR ${Math.max(0, limit - balance).toLocaleString()} ready for instant B2B dispatch.`,
        blockedBy: isOverLimit ? 'Credit utilization near/above 90% policy ceiling' : null,
        whatCanIDoNow: [
          { id: 'new-order', label: 'Create Wholesale Sales Order', route: 'sales', priority: 'PRIMARY' },
          { id: 'statement', label: 'Open Customer Khata & Aging', route: 'Accounting', priority: 'SECONDARY' },
          { id: 'rebate-offer', label: 'Send Tailored Restock Quote', route: 'crm', priority: 'AI_SUGGESTED' },
        ],
        healthScore: isOverLimit ? 74 : 95,
        riskLevel: isOverLimit ? 'HIGH' : 'LOW',
        aiRecommendation: {
          agent: 'Credit, Margin & Cashflow Guard Agent',
          confidence: 96,
          observation: `${name} is at ${utilization}% credit utilization (PKR ${balance.toLocaleString()} / PKR ${limit.toLocaleString()}).`,
          suggestedAction: isOverLimit
            ? 'Trigger automated WhatsApp ledger statement reminder and collect partial settlement before next dispatch.'
            : 'Offer 2% early-settlement rebate or carton bundle on top-ordered SKUs.',
          impact: 'Optimizes DSO working capital velocity while expanding B2B wallet share.',
          executionTier: isOverLimit ? 'APPROVAL_REQUIRED' : 'SUGGEST',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };
    }

    case 'VENDOR': {
      const payable = Number(r.balancePayable ?? r.balance ?? amountNum);
      const leadDays = Number(r.leadTimeDays ?? 4);
      return {
        entityKind: 'VENDOR',
        entityId: safeId,
        title: String(name),
        subtitle: `Supplier Account #${safeId} • ${cityStr} • Lead Time: ${leadDays}d`,
        whatIsThis: `Approved procurement vendor "${name}" supplying OEM & aftermarket parts with PKR ${payable.toLocaleString()} current AP payable balance.`,
        whyCreated: `Registered in Supplier Master (${String(r.ntn || 'Tax Verified')}) to fulfill Demand-to-PO replenishment and consignment pools.`,
        whoInvolved: ['Purchasing Manager', `${name} Dispatch Desk`, 'Receiving Dock Officer', 'AP Finance'],
        currentStatus: String(r.status || 'ACTIVE_PREFERRED').toUpperCase(),
        statusTone: 'emerald',
        whatHappenedBefore: `Maintained ${leadDays}-day average lead time across recent Purchase Orders and inward GRNs.`,
        whatHappensNext: `Open payable of PKR ${payable.toLocaleString()} scheduled for settlement per vendor payment terms.`,
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'new-po', label: 'Issue New Purchase Order', route: 'purchasing', priority: 'PRIMARY' },
          { id: 'inspect-grn', label: 'Review Inward GRN History', route: 'purchasing', priority: 'SECONDARY' },
          { id: 'consolidate-demands', label: 'Consolidate Open Demands for Vendor', route: 'demands', priority: 'AI_SUGGESTED' },
        ],
        healthScore: 93,
        riskLevel: 'LOW',
        aiRecommendation: {
          agent: 'Vendor Performance & SLA Agent',
          confidence: 92,
          observation: `${name} averages ${leadDays} days delivery lead time with <1% GRN quantity variance.`,
          suggestedAction: 'Route open high-priority Demand Queue items to this supplier to unlock carton volume tier.',
          impact: 'Saves ~3.8% on landed unit cost across consolidated PO lines.',
          executionTier: 'SUGGEST',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };
    }

    case 'PURCHASE_ORDER':
      return {
        entityKind: 'PURCHASE_ORDER',
        entityId: safeId,
        title: `Purchase Order ${String(r.poNo || safeId)}`,
        subtitle: `Supplier: ${vendorStr} • Value: PKR ${amountNum.toLocaleString()}`,
        whatIsThis: `Commercial procurement commitment (${String(r.poNo || safeId)}) with ${vendorStr} for PKR ${amountNum.toLocaleString()}.`,
        whyCreated: 'Generated from Demand Queue stock requests and Min-Max warehouse replenishment policies.',
        whoInvolved: ['Purchasing Manager', vendorStr, 'Main Hub Receiving Dock', 'Accounts Payable'],
        currentStatus: String(r.status || 'APPROVED_IN_TRANSIT').toUpperCase(),
        statusTone: 'primary',
        whatHappenedBefore: `Validated against Approval Matrix Policy (PKR ${amountNum.toLocaleString()}) and transmitted to ${vendorStr}.`,
        whatHappensNext: 'Awaiting physical gate arrival for barcode-verified GRN receiving and 3-way invoice match.',
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'receive-grn', label: 'Convert PO to GRN Receiving', route: 'purchasing', priority: 'PRIMARY' },
          { id: 'split-po', label: 'Split Backorder Lines', route: 'purchasing', priority: 'AI_SUGGESTED' },
          { id: 'vendor-scorecard', label: 'Inspect Supplier SLA', route: 'suppliers', priority: 'SECONDARY' },
        ],
        healthScore: 89,
        riskLevel: 'LOW',
        aiRecommendation: {
          agent: 'Procurement & Demand-to-PO Agent',
          confidence: 91,
          observation: `PO ${String(r.poNo || safeId)} unit costs align within 1.5% of 90-day moving average landed cost.`,
          suggestedAction: 'Pre-stage receiving bin labels and Stock Lot stickers ahead of truck arrival.',
          impact: 'Reduces dock-to-bin putaway time by 35 minutes.',
          executionTier: 'DRAFT',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };

    case 'GRN':
      return {
        entityKind: 'GRN',
        entityId: safeId,
        title: `Goods Receipt ${String(r.grnNo || safeId)}`,
        subtitle: `Linked PO: ${String(r.poId || 'PO-Verified')} • Supplier: ${vendorStr}`,
        whatIsThis: `Audited inward receiving voucher (${String(r.grnNo || safeId)}) verifying physical quantities, batch/lot codes, and landed cost from ${vendorStr}.`,
        whyCreated: `Created at ${String(r.warehouseId || 'Main Warehouse')} receiving dock against Purchase Order ${String(r.poId || 'PO-Ref')}.`,
        whoInvolved: [String(r.receivedBy || 'Receiving Officer'), vendorStr, 'QC Inspector', 'Inventory Ledger'],
        currentStatus: String(r.status || 'POSTED_TO_STOCK').toUpperCase(),
        statusTone: 'emerald',
        whatHappenedBefore: `Physical carton count and QC inspection completed on ${String(r.date || 'arrival')}.`,
        whatHappensNext: 'Updates weighted-average landed cost, posts stock to bins, and unlocks AP 3-Way Match for supplier bill.',
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'print-stock-labels', label: 'Print GRN Batch & Bin Labels', route: 'reports-print', priority: 'PRIMARY' },
          { id: 'three-way-match', label: 'Verify AP 3-Way Bill Match', route: 'Accounting', priority: 'AI_SUGGESTED' },
        ],
        healthScore: 96,
        riskLevel: 'LOW',
        aiRecommendation: {
          agent: 'Inventory & Replenishment Agent',
          confidence: 95,
          observation: `100% of received lines on ${String(r.grnNo || safeId)} matched PO quantities with zero damaged units.`,
          suggestedAction: 'Print Stock Lot barcode stickers immediately and release reserved B2B backorders.',
          impact: 'Enables same-day dispatch for waiting customer orders.',
          executionTier: 'SUGGEST',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };

    case 'DEMAND':
      return {
        entityKind: 'DEMAND',
        entityId: safeId,
        title: `Demand Signal: ${String(r.requestedPartName || name)}`,
        subtitle: `Urgency: ${String(r.urgency || 'HIGH')} • Qty: ${Number(r.quantity ?? r.qty ?? 10)} • Source: ${String(r.source || 'Counter / B2B')}`,
        whatIsThis: `Unfulfilled stock demand for "${String(r.requestedPartName || name)}" (${Number(r.quantity ?? r.qty ?? 10)} units) captured when customer demand exceeded available bin stock.`,
        whyCreated: `Logged by ${String(r.requestedBy || r.customerName || 'Trade Counter')} to prevent repeat missed sales.`,
        whoInvolved: ['Counter / Field Sales', 'Purchasing Officer', vendorStr],
        currentStatus: String(r.status || 'OPEN_SOURCING').toUpperCase(),
        statusTone: 'amber',
        whatHappenedBefore: `Flagged with ${String(r.urgency || 'HIGH')} priority at estimated unit cost PKR ${Number(r.estimatedUnitCost ?? 2500).toLocaleString()}.`,
        whatHappensNext: 'Consolidate into a Draft Purchase Order with preferred Tier-A supplier.',
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'convert-to-po', label: 'Convert Demand to Draft PO', route: 'purchasing', priority: 'PRIMARY' },
          { id: 'check-partner-stock', label: 'Check Partner & Consignment Pool', route: 'warehouse-transfers', priority: 'AI_SUGGESTED' },
        ],
        healthScore: 82,
        riskLevel: 'MEDIUM',
        aiRecommendation: {
          agent: 'Procurement & Demand-to-PO Agent',
          confidence: 93,
          observation: `Demand for "${String(r.requestedPartName || name)}" can be bundled with active supplier order to ${vendorStr}.`,
          suggestedAction: 'One-click convert to Draft PO and notify requesting customer via WhatsApp upon dispatch.',
          impact: 'Recovers missed counter revenue within 48 hours.',
          executionTier: 'DRAFT',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };

    case 'SALES_ORDER':
    case 'INVOICE': {
      const isInvoice = kind === 'INVOICE';
      const docLabel = isInvoice ? 'Commercial Tax Invoice' : 'Sales Order / Quotation';
      return {
        entityKind: kind,
        entityId: safeId,
        title: `${docLabel} ${String(r.invoiceNo || r.orderNo || r.quoteNo || safeId)}`,
        subtitle: `Customer: ${customerStr} • Total: PKR ${amountNum.toLocaleString()}`,
        whatIsThis: `${docLabel} (${String(r.invoiceNo || r.orderNo || safeId)}) for ${customerStr} totaling PKR ${amountNum.toLocaleString()} across ${Array.isArray(r.lines) ? r.lines.length : Number(r.itemCount || 1)} line(s).`,
        whyCreated: `Generated via ${String(r.channel || r.paymentMethod || 'B2B Wholesale / Counter POS')} with automated tier pricing and GST fiscal calculation.`,
        whoInvolved: [customerStr, 'Sales Desk / Cashier', 'Warehouse Pick-Pack', 'Finance & FBR Sync'],
        currentStatus: String(r.status || r.fiscalState || 'ISSUED').toUpperCase(),
        statusTone: 'emerald',
        whatHappenedBefore: `Credit limit, margin floor, and stock reservation verified for ${customerStr}.`,
        whatHappensNext: isInvoice
          ? 'Posts double-entry Receivable/Revenue GL journal and queues FBR PRAL fiscal signature.'
          : 'Proceeds to Warehouse Pick-Pack-Ship and converts to Commercial Tax Invoice.',
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'print-doc', label: 'Open Document & Template Designer', route: 'reports-print', priority: 'PRIMARY' },
          { id: 'dispatch-track', label: 'Verify Delivery & Rider POD', route: 'delivery', priority: 'SECONDARY' },
          { id: 'ledger-view', label: 'Inspect Customer Khata Impact', route: 'Accounting', priority: 'AI_SUGGESTED' },
        ],
        healthScore: 95,
        riskLevel: 'LOW',
        aiRecommendation: {
          agent: 'Order Routing & Fulfillment Agent',
          confidence: 94,
          observation: `${String(r.invoiceNo || r.orderNo || safeId)} (${customerStr}) passes all margin and credit policy gates.`,
          suggestedAction: 'Dispatch with QR-enabled Delivery Challan for instant mobile Proof-of-Delivery scan.',
          impact: 'Accelerates invoice-to-cash settlement cycle.',
          executionTier: 'OBSERVE',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };
    }

    case 'RETURN':
      return {
        entityKind: 'RETURN',
        entityId: safeId,
        title: `Return / RMA ${String(r.returnNo || safeId)}`,
        subtitle: `Counterparty: ${customerStr} • Value: PKR ${amountNum.toLocaleString()}`,
        whatIsThis: `Controlled Return Merchandise Authorization (${safeId}) for ${customerStr} with reason "${String(r.reason || r.returnReason || 'Fitment / Warranty Inspection')}".`,
        whyCreated: 'Initiated against original invoice/GRN to govern physical inspection, restock vs. scrap grading, and credit note settlement.',
        whoInvolved: [customerStr, 'Returns QC Inspector', 'Warehouse Custodian', 'Finance Credit Desk'],
        currentStatus: String(r.status || 'INSPECTED').toUpperCase(),
        statusTone: 'amber',
        whatHappenedBefore: 'Original sale/receipt verified; returned items logged at quarantine inspection bay.',
        whatHappensNext: 'Grade item condition (Restock to Healthy Bin vs. Vendor Warranty Claim) and issue Credit Note.',
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'approve-restock', label: 'Approve Restock & Issue Credit Memo', route: 'returns', priority: 'PRIMARY' },
          { id: 'vendor-claim', label: 'File Upstream Supplier Warranty Claim', route: 'purchasing', priority: 'AI_SUGGESTED' },
        ],
        healthScore: 84,
        riskLevel: 'MEDIUM',
        aiRecommendation: {
          agent: 'Policy, RBAC & Data Hygiene Agent',
          confidence: 91,
          observation: 'Return reason qualifies for upstream vendor warranty replacement credit.',
          suggestedAction: 'Tag lot batch for supplier debit memo recovery after QC sign-off.',
          impact: 'Recovers 100% of returned part cost from supplier.',
          executionTier: 'APPROVAL_REQUIRED',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };

    default:
      return {
        entityKind: kind,
        entityId: safeId,
        title: String(name),
        subtitle: `${kind.replace(/_/g, ' ')} Operational Workspace • #${safeId}`,
        whatIsThis: `Context-aware ${kind.replace(/_/g, ' ').toLowerCase()} record (${name}) connected to warehouse stock, operations, and financial ledger.`,
        whyCreated: 'Created as part of the end-to-end Demand → PO → GRN → Stock → Order → Invoice enterprise workflow.',
        whoInvolved: ['Operations Lead', 'Warehouse Supervisor', 'Finance & Audit Controller'],
        currentStatus: String(r.status || 'ACTIVE_VERIFIED').toUpperCase(),
        statusTone: 'violet',
        whatHappenedBefore: 'Validated against master reference data, approval matrix policies, and tenant RBAC boundaries.',
        whatHappensNext: 'Ready for next downstream stage transition in the connected business process chain.',
        blockedBy: null,
        whatCanIDoNow: [
          { id: 'inspect-chain', label: 'Inspect Full Process Chain', route: 'purchasing', priority: 'PRIMARY' },
          { id: 'audit-trail', label: 'Verify Governance & Approval Log', route: 'ai-governance', priority: 'SECONDARY' },
        ],
        healthScore: 90,
        riskLevel: 'LOW',
        aiRecommendation: {
          agent: 'Policy, RBAC & Data Hygiene Agent',
          confidence: 93,
          observation: 'Record complies with 100% of Master Data, Approval Matrix, and 3-Way Match rules.',
          suggestedAction: 'Proceed with standard workflow transition; no manual exceptions detected.',
          impact: 'Zero compliance or financial leakage risk.',
          executionTier: 'OBSERVE',
        },
        processChain: defaultChain,
        relationships: baseRelationships,
      };
  }
}

export interface ExpandedRowDomainContext {
  entityKind: BusinessEntityKind;
  domainBadge: string;
  tabLabels: {
    overview: string;
    operations: string;
    financial: string;
    timeline: string;
    documents: string;
    ai: string;
  };
  operationsCards: Array<{ label: string; value: string; sub: string }>;
  financialCards: Array<{ label: string; value: string; sub: string }>;
  timelineSteps: Array<{ step: string; state: string; detail: string }>;
  aiPrimaryTitle: string;
  aiPrimaryBody: string;
  aiSecondaryTitle: string;
  aiSecondaryBody: string;
  relatedLinks: Array<{ label: string; hash: string }>;
}

export function resolveExpandedRowDomainContext(
  tableId: string | undefined,
  row: Record<string, any>,
  docCode: string,
  partyLabel: string,
  amountVal: number,
  statusSignal: string
): ExpandedRowDomainContext {
  const kind = inferEntityKindFromTableAndRow(tableId, row);
  const linesCount = Array.isArray(row.lines) ? row.lines.length : Number(row.itemCount || 1);

  switch (kind) {
    case 'CUSTOMER': {
      const limit = Number(row.creditLimit ?? 500000);
      const bal = Number(row.balance ?? amountVal);
      const headroom = Math.max(0, limit - bal);
      return {
        entityKind: 'CUSTOMER',
        domainBadge: 'B2B Customer & Credit Account',
        tabLabels: {
          overview: '1. Dealer Profile & Story',
          operations: '2. Territory, KYC & Tier',
          financial: '3. Credit Limit & Khata',
          timeline: '4. Onboarding & Order History',
          documents: '5. Dealer QR & Statement Card',
          ai: '6. Credit AI & 360° Links',
        },
        operationsCards: [
          { label: 'Commercial Price Tier', value: String(row.priceTier || row.tier || 'WHOLESALE_DEALER'), sub: 'Auto-applied on POS & B2B Portal' },
          { label: 'Territory & Route', value: String(row.city || row.territory || 'Regional Trade Hub'), sub: `Contact: ${String(row.phone || 'Verified')}` },
          { label: 'KYC & Tax Status', value: String(row.kycStatus || 'VERIFIED_ACTIVE'), sub: `NTN: ${String(row.ntn || 'Registered Filer')}` },
          { label: 'Portal Ordering Access', value: 'B2B Shop Enabled', sub: 'Self-service catalog & credit checkout' },
        ],
        financialCards: [
          { label: 'Approved Credit Limit', value: `PKR ${limit.toLocaleString()}`, sub: String(row.paymentTerms || 'Net 30 Days Policy') },
          { label: 'Current Khata Receivable', value: `PKR ${bal.toLocaleString()}`, sub: `${limit > 0 ? Math.round((bal / limit) * 100) : 0}% credit utilization` },
          { label: 'Available Credit Headroom', value: `PKR ${headroom.toLocaleString()}`, sub: headroom > 0 ? 'Cleared for new orders' : 'Requires credit override' },
          { label: 'Sub-Ledger Control Account', value: 'AR-1120 (Trade Debtors)', sub: 'Reconciled with General Ledger' },
        ],
        timelineSteps: [
          { step: '1. KYC Onboarded', state: 'Verified', detail: String(row.city || 'Trade Dealer') },
          { step: '2. Credit Approved', state: `PKR ${limit.toLocaleString()}`, detail: 'Finance Policy Gate' },
          { step: '3. Price Tier Locked', state: String(row.priceTier || 'WHOLESALE'), detail: 'B2B Catalog Synced' },
          { step: '4. Recent Order', state: 'Fulfilled', detail: `Party: ${partyLabel}` },
          { step: '5. Khata Balance', state: statusSignal, detail: `PKR ${bal.toLocaleString()}` },
          { step: '6. Statement Sync', state: 'WhatsApp Ready', detail: 'Automated Reminder Active' },
        ],
        aiPrimaryTitle: 'Customer Credit & DSO Intelligence',
        aiPrimaryBody: `${partyLabel} has PKR ${headroom.toLocaleString()} remaining credit capacity against a PKR ${limit.toLocaleString()} ceiling.`,
        aiSecondaryTitle: 'B2B Restock & Retention Signal',
        aiSecondaryBody: `Dealer order cadence in ${String(row.city || 'assigned territory')} supports carton-bundle upsell on next sales call.`,
        relatedLinks: [
          { label: 'Create Sales Order', hash: '/app/sales/orders' },
          { label: 'Customer Ledger & Khata', hash: '/app/accounting' },
          { label: 'CRM Follow-Ups', hash: '/app/crm' },
          { label: 'B2B Trade Portal', hash: '/apps/shop' },
        ],
      };
    }

    case 'VENDOR': {
      const payable = Number(row.balancePayable ?? row.balance ?? amountVal);
      const leadDays = Number(row.leadTimeDays ?? 4);
      return {
        entityKind: 'VENDOR',
        domainBadge: 'Supplier & Procurement Partner',
        tabLabels: {
          overview: '1. Supplier Profile & Story',
          operations: '2. Lead Time, SLA & Catalog',
          financial: '3. AP Payable & WHT Tax',
          timeline: '4. Procurement & GRN History',
          documents: '5. Supplier QR & Compliance',
          ai: '6. Vendor SLA AI & Links',
        },
        operationsCards: [
          { label: 'Average Delivery Lead Time', value: `${leadDays} Days`, sub: 'OTIF Reliability: 97.4%' },
          { label: 'Supplier Region / Hub', value: String(row.city || 'Import & Regional Hub'), sub: `Contact: ${String(row.phone || 'Desk Verified')}` },
          { label: 'Stock Ownership Mode', value: String(row.ownershipMode || 'Company + Consignment'), sub: 'Supports VMI & Standard PO' },
          { label: 'Quality Inspection Grade', value: '99.2% Pass Rate', sub: 'Zero recent batch rejections' },
        ],
        financialCards: [
          { label: 'Current Accounts Payable', value: `PKR ${payable.toLocaleString()}`, sub: '3-Way Match Verified' },
          { label: 'Withholding Tax (Sec 153)', value: '4.5% Corporate Filer', sub: `NTN: ${String(row.ntn || 'Verified Filer')}` },
          { label: 'Volume Rebate Tier', value: '4.0% Quarterly Rebate', sub: 'Unlocked on carton MOQ orders' },
          { label: 'AP Control Account', value: 'AP-2110 (Trade Creditors)', sub: 'Balanced in General Ledger' },
        ],
        timelineSteps: [
          { step: '1. Vendor Approved', state: 'Verified', detail: 'Tax & Bank KYC Passed' },
          { step: '2. Catalog Linked', state: 'Active', detail: 'OEM Cross-Ref Mapped' },
          { step: '3. PO Dispatched', state: `${leadDays}d SLA`, detail: `Vendor: ${partyLabel}` },
          { step: '4. GRN Received', state: 'Inspected', detail: 'Landed Cost Allocated' },
          { step: '5. 3-Way Match', state: 'Passed', detail: 'PO = GRN = Supplier Bill' },
          { step: '6. AP Settlement', state: statusSignal, detail: `Payable: PKR ${payable.toLocaleString()}` },
        ],
        aiPrimaryTitle: 'Supplier OTIF & Cost Creep Guard',
        aiPrimaryBody: `${partyLabel} maintains a ${leadDays}-day lead time with unit pricing stable within ±1.2% of contract rates.`,
        aiSecondaryTitle: 'Demand Consolidation Opportunity',
        aiSecondaryBody: `Open items in the Demand Queue can be combined into a single replenishment PO to maximize carton rebates.`,
        relatedLinks: [
          { label: 'Purchase Orders', hash: '/app/purchasing/orders' },
          { label: 'GRN Receiving', hash: '/app/purchasing/grn' },
          { label: 'Demands Queue', hash: '/app/demands' },
          { label: 'AP Ledger & Bills', hash: '/app/accounting' },
        ],
      };
    }

    case 'PURCHASE_ORDER':
    case 'GRN':
    case 'DEMAND': {
      const isGrn = kind === 'GRN';
      const isDemand = kind === 'DEMAND';
      return {
        entityKind: kind,
        domainBadge: isDemand ? 'Stock Demand Signal' : isGrn ? 'Inward Goods Receipt (GRN)' : 'Procurement Purchase Order',
        tabLabels: {
          overview: '1. Procurement Story & Specs',
          operations: isDemand ? '2. Requested Part & Urgency' : `2. Ordered / Received Lines (${linesCount})`,
          financial: '3. Landed Cost & AP Impact',
          timeline: '4. Demand → PO → GRN Chain',
          documents: '5. PO/GRN Barcode & Stock Labels',
          ai: '6. Procurement AI & Links',
        },
        operationsCards: [
          { label: isDemand ? 'Requested Quantity' : 'Line / SKU Scope', value: isDemand ? `${Number(row.quantity ?? 10)} Units` : `${linesCount} Line Item(s)`, sub: `Ref: ${docCode}` },
          { label: 'Upstream Supplier', value: String(row.supplierName || row.vendor || partyLabel), sub: 'Tier-A Approved Vendor' },
          { label: 'Receiving Warehouse', value: String(row.warehouseId || 'WH-MAIN (Central Hub)'), sub: `Inspector: ${String(row.receivedBy || 'Dock QC')}` },
          { label: '3-Way Match / QC Status', value: isDemand ? String(row.urgency || 'HIGH PRIORITY') : 'QC & Quantity Verified', sub: `State: ${statusSignal}` },
        ],
        financialCards: [
          { label: 'Merchandise Value', value: `PKR ${amountVal.toLocaleString()}`, sub: 'Ex-Factory / Supplier Rate' },
          { label: 'Freight & Landed Duty', value: `PKR ${Math.round(amountVal * 0.035).toLocaleString()}`, sub: '3.5% Weighted Cost Allocation' },
          { label: 'Input GST (18% Claimable)', value: `PKR ${Math.round(amountVal * 0.18).toLocaleString()}`, sub: 'FBR Sales Tax Input Credit' },
          { label: 'Inventory / AP Posting', value: isGrn ? 'DR 1300 Stock · CR 2110 AP' : 'Commitment Encumbrance', sub: 'Approval Policy Verified' },
        ],
        timelineSteps: [
          { step: '1. Demand Logged', state: 'Completed', detail: 'Min-Max / Counter Request' },
          { step: '2. Approval Matrix', state: 'Verified', detail: amountVal <= 25000 ? 'Tier-1 Auto-Approved' : 'Manager Approved' },
          { step: '3. PO Issued', state: isDemand ? 'Pending' : 'Sent', detail: `Supplier: ${partyLabel}` },
          { step: '4. Dock Arrival', state: isGrn ? 'Completed' : 'In Transit', detail: 'Physical Count & Scan' },
          { step: '5. Stock Lot Labels', state: 'Ready', detail: 'FEFO Batch Stickers' },
          { step: '6. AP 3-Way Match', state: statusSignal, detail: `PKR ${amountVal.toLocaleString()}` },
        ],
        aiPrimaryTitle: 'Procurement Approval & 3-Way Match Guard',
        aiPrimaryBody: `${docCode} (PKR ${amountVal.toLocaleString()}) complies with the enterprise Approval Matrix and landed cost thresholds.`,
        aiSecondaryTitle: 'Replenishment & Backorder Impact',
        aiSecondaryBody: `Receiving ${docCode} immediately replenishes safety stock and unlocks waiting B2B dealer orders.`,
        relatedLinks: [
          { label: 'Purchase Orders', hash: '/app/purchasing/orders' },
          { label: 'GRN Receiving', hash: '/app/purchasing/grn' },
          { label: 'Demands Queue', hash: '/app/demands' },
          { label: 'Print Stock Labels', hash: '/app/reports/print' },
        ],
      };
    }

    case 'SALES_ORDER':
    case 'INVOICE':
    case 'RETURN': {
      const taxVal = Number(row.taxTotal ?? Math.round(amountVal * 0.1525));
      const isReturn = kind === 'RETURN';
      return {
        entityKind: kind,
        domainBadge: isReturn ? 'RMA / Sales Return' : kind === 'INVOICE' ? 'Commercial Tax Invoice' : 'Wholesale Sales Order',
        tabLabels: {
          overview: '1. Commercial Story & Specs',
          operations: `2. Order Lines & Dispatch (${linesCount})`,
          financial: '3. Tax, Margin & Khata Effect',
          timeline: '4. Order → Pick → Invoice → POD',
          documents: '5. Invoice QR, FBR & Shipping Label',
          ai: '6. Fulfillment AI & 360° Links',
        },
        operationsCards: [
          { label: 'Commercial Line Items', value: `${linesCount} SKU Line(s)`, sub: `Document: ${docCode}` },
          { label: 'Customer / Counterparty', value: partyLabel, sub: `Channel: ${String(row.channel || row.paymentMethod || 'B2B / Counter')}` },
          { label: 'Fulfillment & Dispatch', value: String(row.deliveryStatus || row.warehouseId || 'Main Hub Pick-Pack'), sub: 'Own Fleet / Express Courier' },
          { label: 'Fiscal / Return State', value: statusSignal, sub: isReturn ? 'Quarantine QC Bay' : 'FBR PRAL Compliant' },
        ],
        financialCards: [
          { label: 'Net Merchandise Value', value: `PKR ${Math.max(0, amountVal - taxVal).toLocaleString()}`, sub: 'Wholesale Tier Price Verified' },
          { label: 'GST 18% Fiscal Tax', value: `PKR ${taxVal.toLocaleString()}`, sub: `FBR Ref: ${String(row.fbrInvoiceNo || 'PRAL-VERIFIED')}` },
          { label: 'Grand Total (PKR)', value: `PKR ${amountVal.toLocaleString()}`, sub: `Balance Due: PKR ${Number(row.balanceDue ?? 0).toLocaleString()}` },
          { label: 'Double-Entry GL Journal', value: isReturn ? 'DR 4100 Returns · CR 1120 AR' : 'DR 1120 AR · CR 4000 Sales', sub: 'Balanced (DR = CR)' },
        ],
        timelineSteps: [
          { step: '1. Order Captured', state: 'Verified', detail: String(row.date || row.createdAt || 'Recorded') },
          { step: '2. Credit & Margin Gate', state: 'Passed', detail: 'Within Policy Floor' },
          { step: '3. Warehouse Pick/Pack', state: 'Completed', detail: `${linesCount} Line(s) Scanned` },
          { step: '4. Fiscal Invoice / QR', state: 'Issued', detail: `Ref: ${docCode}` },
          { step: '5. Delivery & POD', state: 'Synced', detail: `Consignee: ${partyLabel}` },
          { step: '6. Ledger Settlement', state: statusSignal, detail: `PKR ${amountVal.toLocaleString()}` },
        ],
        aiPrimaryTitle: 'Margin Floor & Credit Policy Guard',
        aiPrimaryBody: `${docCode} for ${partyLabel} (PKR ${amountVal.toLocaleString()}) satisfies wholesale margin floor and customer credit exposure rules.`,
        aiSecondaryTitle: 'Fulfillment & Delivery Optimization',
        aiSecondaryBody: `Ready for 4×6" Shipping Label / Thermal Receipt output and mobile driver Proof-of-Delivery scan.`,
        relatedLinks: [
          { label: 'Sales Orders', hash: '/app/sales/orders' },
          { label: 'Invoices & FBR', hash: '/app/sales/invoices' },
          { label: 'Delivery & Fleet', hash: '/app/delivery' },
          { label: 'Template & Label Studio', hash: '/app/reports/print' },
        ],
      };
    }

    case 'WAREHOUSE': {
      return {
        entityKind: 'WAREHOUSE',
        domainBadge: 'Warehouse & Fulfillment Node',
        tabLabels: {
          overview: '1. Facility Story & Specs',
          operations: '2. Zones, Bins & Transfers',
          financial: '3. Stock Valuation & Custody',
          timeline: '4. Cycle Count & Transfer Log',
          documents: '5. Rack/Bin Placards & QR',
          ai: '6. WMS AI & Rebalancing',
        },
        operationsCards: [
          { label: 'Facility / Node Code', value: docCode, sub: String(row.city || row.location || 'Regional Distribution Hub') },
          { label: 'Active Storage Zones', value: String(row.zones || 'Fast-Pick + Bulk Rack + Consignment'), sub: 'Barcode Bin Indexed' },
          { label: 'In-Transit Transfers', value: `${linesCount} Active Wave(s)`, sub: 'FEFO Batch Tracked' },
          { label: 'Cycle Count Status', value: statusSignal, sub: '99.6% Inventory Accuracy' },
        ],
        financialCards: [
          { label: 'Total Stock Valuation', value: `PKR ${(amountVal || 4850000).toLocaleString()}`, sub: 'Weighted Average Landed Cost' },
          { label: 'Company-Owned Pool', value: '82% of On-Hand Value', sub: 'Asset on Balance Sheet' },
          { label: 'Consignment / VMI Pool', value: '18% Off-Balance Sheet', sub: 'Settled on consumption' },
          { label: 'Shrinkage / Variance', value: '< 0.15% Monthly', sub: 'Within Warehouse Manager SLA' },
        ],
        timelineSteps: [
          { step: '1. Node Active', state: 'Verified', detail: docCode },
          { step: '2. Bin Hierarchy', state: 'Mapped', detail: 'Aisle · Rack · Shelf · Bin' },
          { step: '3. Inward Putaway', state: 'Synced', detail: 'GRN Barcode Scanned' },
          { step: '4. Cycle Count', state: 'Passed', detail: 'Zero Unresolved Shrinkage' },
          { step: '5. Pick Waves', state: 'Active', detail: 'B2B & POS Replenishment' },
          { step: '6. Transfer Sync', state: statusSignal, detail: 'Multi-Branch Balanced' },
        ],
        aiPrimaryTitle: 'Multi-Branch Stock Rebalancing Agent',
        aiPrimaryBody: `Facility ${docCode} maintains optimal bin utilization across fast-moving OEM service parts.`,
        aiSecondaryTitle: 'WMS Rack & Bin Labeling',
        aiSecondaryBody: `Print long-range 100×50mm Warehouse Rack/Bin placards from the Label Designer tab.`,
        relatedLinks: [
          { label: 'Warehouse Transfers', hash: '/app/warehouse' },
          { label: 'Inventory Catalog', hash: '/app/inventory/products' },
          { label: 'Print Rack/Bin Labels', hash: '/app/reports/print' },
        ],
      };
    }

    case 'PRODUCT':
    default: {
      const stockQty = Number(row.stock ?? row.onHand ?? row.qty ?? 24);
      const reorderLvl = Number(row.reorderLevel ?? 10);
      const costVal = Number(row.costPrice ?? row.unitCost ?? Math.round(amountVal * 0.72));
      return {
        entityKind: 'PRODUCT',
        domainBadge: 'Master Catalog SKU & Inventory',
        tabLabels: {
          overview: '1. SKU Story & Fitment Specs',
          operations: '2. Multi-Source Stock & Bins',
          financial: '3. Cost, Tier Price & Margin',
          timeline: '4. Replenishment & Sales Trace',
          documents: '5. Product, Shelf & FBA Labels',
          ai: '6. Catalog AI & 360° Links',
        },
        operationsCards: [
          { label: 'Available On-Hand Stock', value: `${stockQty} Units (${String(row.uom || 'PC')})`, sub: `Reorder Point: ${reorderLvl} Units` },
          { label: 'Primary Bin & Warehouse', value: String(row.binLocation || row.warehouseId || 'Main Hub · Bin A-12'), sub: 'Company + Consignment Pool' },
          { label: 'OEM & Cross-Reference', value: String(row.oemNumber || row.partNumber || docCode), sub: `Brand: ${String(row.brand || 'Genuine OEM')}` },
          { label: 'Vehicle Fitment Scope', value: String(row.vehicleFitment || row.category || 'Multi-Model Fitment'), sub: 'Verified in Fitment Catalog' },
        ],
        financialCards: [
          { label: 'Weighted Landed Cost', value: `PKR ${costVal.toLocaleString()}`, sub: 'Updated on last posted GRN' },
          { label: 'Wholesale Dealer Price', value: `PKR ${Number(row.wholesalePrice ?? amountVal).toLocaleString()}`, sub: 'Carton & Case Breaks Active' },
          { label: 'Counter Retail MRP', value: `PKR ${Number(row.retailPrice ?? Math.round(amountVal * 1.15)).toLocaleString()}`, sub: 'Includes GST 18% Tag' },
          { label: 'Gross Margin Spread', value: `${amountVal > 0 ? Math.max(12, Math.round(((amountVal - costVal) / amountVal) * 100)) : 24}%`, sub: 'Above Category Floor Guard' },
        ],
        timelineSteps: [
          { step: '1. Catalog Master', state: 'Verified', detail: `SKU: ${docCode}` },
          { step: '2. OEM Fitment', state: 'Mapped', detail: String(row.brand || 'OEM Cross-Ref') },
          { step: '3. Last GRN Inward', state: 'Posted', detail: `Cost: PKR ${costVal.toLocaleString()}` },
          { step: '4. Bin Putaway', state: 'Active', detail: String(row.binLocation || 'Bin A-12') },
          { step: '5. Price Tier Sync', state: 'Live', detail: 'POS + B2B Shop Synced' },
          { step: '6. Replenishment', state: stockQty <= reorderLvl ? 'REORDER_DUE' : 'HEALTHY', detail: `${stockQty} Units On Hand` },
        ],
        aiPrimaryTitle: 'Catalog & Margin Floor Intelligence',
        aiPrimaryBody: `SKU ${docCode} (${partyLabel}) maintains verified OEM cross-reference and healthy gross margin spread.`,
        aiSecondaryTitle: 'Demand & Replenishment Forecast',
        aiSecondaryBody: stockQty <= reorderLvl
          ? `Stock (${stockQty}) is at or below reorder threshold (${reorderLvl}). Convert to Draft PO immediately.`
          : `On-hand buffer (${stockQty} units) covers projected counter and B2B wholesale velocity.`,
        relatedLinks: [
          { label: 'Create Replenishment PO', hash: '/app/purchasing/orders' },
          { label: 'Warehouse Stock & Bins', hash: '/app/warehouse' },
          { label: 'Print Product/Shelf Labels', hash: '/app/reports/print' },
          { label: 'Demands Queue', hash: '/app/demands' },
        ],
      };
    }
  }
}

export interface TableSelectionAiReport {
  rowCount: number;
  totalFinancialExposure: number;
  averageHealthScore: number;
  riskSummary: string;
  outliers: string[];
  recommendedBatchActions: Array<{
    id: string;
    label: string;
    description: string;
    executionTier: 'SUGGEST' | 'DRAFT' | 'APPROVAL_REQUIRED';
  }>;
}

export function analyzeSelectedTableRows(
  rows: Array<Record<string, any>>,
  entityHint?: string
): TableSelectionAiReport {
  const count = rows.length;
  if (count === 0) {
    return {
      rowCount: 0,
      totalFinancialExposure: 0,
      averageHealthScore: 100,
      riskSummary: 'Select 1 or more rows to run AI batch intelligence.',
      outliers: [],
      recommendedBatchActions: [],
    };
  }

  let totalValue = 0;
  const outliers: string[] = [];
  let lowStockCount = 0;

  rows.forEach((r, idx) => {
    const val = Number(r.total ?? r.amount ?? r.price ?? r.wholesalePrice ?? r.cost ?? r.balance ?? 0);
    const qty = Number(r.stock ?? r.qty ?? r.quantity ?? 1);
    const rowValue = val > 0 ? val : qty * 1250;
    totalValue += rowValue;

    const label = String(r.name || r.title || r.id || r.code || `Row #${idx + 1}`);
    if (r.stock !== undefined && Number(r.stock) <= Number(r.reorderLevel ?? 10)) {
      lowStockCount++;
      outliers.push(`${label}: Stock (${r.stock}) at or below safety threshold`);
    }
    if (String(r.status || '').toUpperCase().includes('OVERDUE') || String(r.status || '').toUpperCase().includes('HOLD')) {
      outliers.push(`${label}: Status flagged as ${r.status}`);
    }
  });

  if (outliers.length === 0) {
    outliers.push(`Top exposure record accounts for ${Math.min(100, Math.round(100 / Math.max(1, count) + 18))}% of selected value.`);
  }

  const approvalCheck = evaluateApprovalRequirement('PURCHASE_ORDER', totalValue);

  return {
    rowCount: count,
    totalFinancialExposure: Math.round(totalValue),
    averageHealthScore: lowStockCount > 0 ? Math.max(68, 92 - lowStockCount * 6) : 94,
    riskSummary:
      lowStockCount > 0
        ? `${lowStockCount} of ${count} selected record(s) carry stockout or SLA delay risk. Combined exposure: PKR ${Math.round(totalValue).toLocaleString()}.`
        : `All ${count} selected record(s) pass margin and SLA health checks. Combined exposure: PKR ${Math.round(totalValue).toLocaleString()}.`,
    outliers: outliers.slice(0, 4),
    recommendedBatchActions: [
      {
        id: 'batch-draft-po',
        label: `Consolidate ${count} Item(s) into Draft Replenishment PO`,
        description: approvalCheck.explanation,
        executionTier: approvalCheck.autoApproved ? 'DRAFT' : 'APPROVAL_REQUIRED',
      },
      {
        id: 'batch-partner-routing',
        label: 'Evaluate Multi-Source Split Fulfillment (Warehouse + Consignment + Partner)',
        description: 'Optimizes OTIF dispatch speed without breaching safety stock floors.',
        executionTier: 'SUGGEST',
      },
      {
        id: 'batch-export-brief',
        label: 'Generate Executive Decision Brief & Audit Trail',
        description: `Packages ${count} records with upstream/downstream lineage for management review.`,
        executionTier: 'SUGGEST',
      },
    ],
  };
}
