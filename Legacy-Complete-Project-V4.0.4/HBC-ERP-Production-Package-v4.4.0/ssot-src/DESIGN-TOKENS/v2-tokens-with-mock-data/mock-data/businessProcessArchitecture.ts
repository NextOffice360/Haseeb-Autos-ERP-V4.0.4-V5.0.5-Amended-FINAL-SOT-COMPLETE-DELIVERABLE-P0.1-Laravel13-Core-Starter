import type {UomCode} from './types.ts';

/**
 * 1. FOUR PRIMARY ORDER / DOCUMENT CATEGORIES (RAW-25 §1.A, PRD-ORD-010, D-100)
 * Customer Demand != Purchase Order != Sales Order != Marketplace Order.
 */
export type ErpOrderCategoryId =
  | 'CUSTOMER_DEMAND'
  | 'PURCHASE_ORDER'
  | 'SALES_ORDER'
  | 'MARKETPLACE_ORDER';

export interface ErpOrderCategoryMeta {
  id: ErpOrderCategoryId;
  docPrefix: string;
  title: string;
  generatedFrom: string;
  purpose: string;
  procurementRule: string;
  badgeTone: 'amber' | 'violet' | 'primary' | 'emerald';
}

export const FOUR_ORDER_CATEGORIES: Record<ErpOrderCategoryId, ErpOrderCategoryMeta> = {
  CUSTOMER_DEMAND: {
    id: 'CUSTOMER_DEMAND',
    docPrefix: '#CD-',
    title: 'Customer Demand / Sourcing Request',
    generatedFrom: 'Counter POS / Field Sales / Customer B2B Portal',
    purpose: 'Record a customer requirement and verify stock availability (Available / Partially Available / Not Available).',
    procurementRule: 'Forwards unfulfilled quantity to Procurement via a Purchase Requisition (#PR-*); never conflated with a vendor PO.',
    badgeTone: 'amber',
  },
  PURCHASE_ORDER: {
    id: 'PURCHASE_ORDER',
    docPrefix: '#PO-',
    title: 'Purchase Order (Vendor Procurement)',
    generatedFrom: 'Procurement Department (from Purchase Requisition #PR-*)',
    purpose: 'Order stock from an approved supplier with confirmed quantities and unit costs.',
    procurementRule: 'Company-to-vendor purchasing document; linked to originating Customer Demands via #PR-* and received via #GRN-*.',
    badgeTone: 'violet',
  },
  SALES_ORDER: {
    id: 'SALES_ORDER',
    docPrefix: '#SO-',
    title: 'Sales Order / Counter Sale',
    generatedFrom: 'Counter POS / B2B Sales Team / Field Order Taker',
    purpose: 'Sell available or reserved warehouse/counter stock to a customer via Counter Collection or Home Delivery.',
    procurementRule: 'Fulfils from available/allocated stock; generates Pick List (#PKL-*), Sales Invoice (#SI-*), and Delivery Challan (#DC-*).',
    badgeTone: 'primary',
  },
  MARKETPLACE_ORDER: {
    id: 'MARKETPLACE_ORDER',
    docPrefix: '#MP-',
    title: 'Marketplace Order (Shopify / Amazon / Daraz)',
    generatedFrom: 'External Channels (Shopify / Amazon / Daraz Sync)',
    purpose: 'Fulfil online marketplace orders strictly from existing available inventory.',
    procurementRule: 'NO automatic Purchase Order conversion on stockout — insufficient stock triggers OUT_OF_STOCK_EXCEPTION, BACKORDER, or CANCELLED.',
    badgeTone: 'emerald',
  },
};

/**
 * 2. CUSTOMER DEMAND -> PROCUREMENT -> FULFILMENT & PARTIAL DELIVERY RULE (RAW-25 §1.B & §1.C)
 */
export type CustomerDeliveryMethod = 'COUNTER_COLLECTION' | 'HOME_DELIVERY';

export type DemandFulfilmentResolutionState =
  | 'PENDING_VERIFICATION'
  | 'NEEDS_PROCUREMENT_PR'
  | 'PO_ISSUED'
  | 'STOCK_ALLOCATED'
  | 'PARTIALLY_DELIVERED'
  | 'COMPLETED';

export interface DemandFulfilmentProgress {
  demandNo: string;
  requiredQty: number;
  availableStockQty: number;
  allocatedQty: number;
  deliveredQty: number;
  pendingDeliveryQty: number;
  shortageToProcureQty: number;
  deliveryMethod: CustomerDeliveryMethod;
  availabilityCheck: 'AVAILABLE' | 'PARTIALLY_AVAILABLE' | 'NOT_AVAILABLE';
  resolutionState: DemandFulfilmentResolutionState;
  isComplete: boolean;
  nextStepDocuments: string[];
}

export function evaluateCustomerDemandFulfilment(params: {
  demandNo: string;
  requiredQty: number;
  availableStockQty: number;
  allocatedQty: number;
  deliveredQty: number;
  deliveryMethod: CustomerDeliveryMethod;
  hasLinkedPo?: boolean;
}): DemandFulfilmentProgress {
  const req = Math.max(0, Math.round(params.requiredQty));
  const avail = Math.max(0, Math.round(params.availableStockQty));
  const alloc = Math.max(0, Math.round(params.allocatedQty));
  const deliv = Math.min(req, Math.max(0, Math.round(params.deliveredQty)));
  const pendingDeliveryQty = Math.max(0, req - deliv);

  const availabilityCheck: DemandFulfilmentProgress['availabilityCheck'] =
    avail >= req ? 'AVAILABLE' : avail > 0 ? 'PARTIALLY_AVAILABLE' : 'NOT_AVAILABLE';

  const shortageToProcureQty = Math.max(0, req - Math.max(avail, alloc + deliv));
  const isComplete = req > 0 && deliv >= req;

  let resolutionState: DemandFulfilmentResolutionState = 'PENDING_VERIFICATION';
  if (isComplete) {
    resolutionState = 'COMPLETED';
  } else if (deliv > 0 && deliv < req) {
    resolutionState = 'PARTIALLY_DELIVERED';
  } else if (alloc >= req || avail >= req) {
    resolutionState = 'STOCK_ALLOCATED';
  } else if (params.hasLinkedPo) {
    resolutionState = 'PO_ISSUED';
  } else if (shortageToProcureQty > 0) {
    resolutionState = 'NEEDS_PROCUREMENT_PR';
  }

  const nextStepDocuments: string[] = [];
  if (isComplete) {
    nextStepDocuments.push('Payment Receipt (#PRV-*)', 'Order Completed');
  } else if (shortageToProcureQty > 0 && !params.hasLinkedPo) {
    nextStepDocuments.push('Purchase Requisition (#PR-*)', 'Purchase Order (#PO-*)');
  } else if (params.hasLinkedPo && alloc < req) {
    nextStepDocuments.push('Gate Entry (#GE-*)', 'Goods Receipt Note (#GRN-*)', 'Stock Allocation (#SA-*)');
  } else if (params.deliveryMethod === 'COUNTER_COLLECTION') {
    nextStepDocuments.push('Counter Stock Issue', 'Sales Invoice (#SI-*)', 'Payment Receipt (#PRV-*)');
  } else {
    nextStepDocuments.push(
      'Pick List (#PKL-*)',
      'Packing Slip (#PKS-*)',
      'Shipping Label',
      'Delivery Challan (#DC-*)',
      'Gate Pass (#GP-*)',
    );
  }

  return {
    demandNo: params.demandNo,
    requiredQty: req,
    availableStockQty: avail,
    allocatedQty: alloc,
    deliveredQty: deliv,
    pendingDeliveryQty,
    shortageToProcureQty,
    deliveryMethod: params.deliveryMethod,
    availabilityCheck,
    resolutionState,
    isComplete,
    nextStepDocuments,
  };
}

/**
 * 3. MARKETPLACE ORDER ISOLATION (Shopify / Amazon / Daraz) — NO AUTO-PO CONVERSION (RAW-25 §1.D)
 */
export type MarketplaceChannel = 'SHOPIFY' | 'AMAZON' | 'DARAZ';

export type MarketplaceOrderStatus =
  | 'IMPORTED'
  | 'VERIFIED'
  | 'STOCK_RESERVED'
  | 'PICK_PACK_SHIP'
  | 'DISPATCHED'
  | 'DELIVERED'
  | 'SETTLED'
  | 'OUT_OF_STOCK_EXCEPTION'
  | 'BACKORDER'
  | 'CANCELLED';

export interface MarketplaceOrderRecord {
  id: string;
  marketplaceOrderNo: string;
  channel: MarketplaceChannel;
  customerName: string;
  city: string;
  sku: string;
  productName: string;
  orderedQty: number;
  availableStockQty: number;
  reservedQty: number;
  orderTotalPkr: number;
  courierName: string;
  trackingNo?: string;
  status: MarketplaceOrderStatus;
  exceptionPolicy: 'BACKORDER' | 'CANCEL_AND_NOTIFY' | 'PARTIAL_SHIP';
  autoCreatePoAllowed: false; // Enforced false by D-100
}

export function evaluateMarketplaceOrderFulfilment(params: {
  orderedQty: number;
  availableStockQty: number;
  exceptionPolicy: 'BACKORDER' | 'CANCEL_AND_NOTIFY' | 'PARTIAL_SHIP';
}): {
  canFulfilFromExistingStock: boolean;
  reservedQty: number;
  shortfallQty: number;
  nextStatus: MarketplaceOrderStatus;
  autoCreatedPurchaseOrder: false;
  resolutionNote: string;
} {
  const ordered = Math.max(0, Math.round(params.orderedQty));
  const available = Math.max(0, Math.round(params.availableStockQty));

  if (available >= ordered) {
    return {
      canFulfilFromExistingStock: true,
      reservedQty: ordered,
      shortfallQty: 0,
      nextStatus: 'STOCK_RESERVED',
      autoCreatedPurchaseOrder: false,
      resolutionNote: `Reserved ${ordered} units from existing warehouse inventory for Pick, Pack & Courier Dispatch.`,
    };
  }

  const shortfallQty = ordered - available;
  const nextStatus: MarketplaceOrderStatus =
    params.exceptionPolicy === 'BACKORDER'
      ? 'BACKORDER'
      : params.exceptionPolicy === 'CANCEL_AND_NOTIFY'
      ? 'CANCELLED'
      : 'OUT_OF_STOCK_EXCEPTION';

  return {
    canFulfilFromExistingStock: false,
    reservedQty: params.exceptionPolicy === 'PARTIAL_SHIP' ? available : 0,
    shortfallQty,
    nextStatus,
    autoCreatedPurchaseOrder: false,
    resolutionNote: `Insufficient existing stock (short by ${shortfallQty} units). Applied ${params.exceptionPolicy} policy — zero automatic Purchase Order generated (D-100).`,
  };
}

/**
 * 4. 8-STAGE PHYSICAL WAREHOUSE RECEIVING & GRN ENGINE (RAW-25 §2, PRD-GRN-011, D-101)
 */
export interface GrnRoleResponsibility {
  roleCode: string;
  roleTitle: string;
  department: 'Procurement' | 'External Supplier' | 'Gate Security' | 'Warehouse Receiving' | 'Quality Control' | 'Warehouse Supervision' | 'Inventory Ledger';
  responsibility: string;
}

export const GRN_SEVEN_ROLES: GrnRoleResponsibility[] = [
  {roleCode: 'PROC_OFF', roleTitle: 'Procurement Officer', department: 'Procurement', responsibility: 'Creates and approves Purchase Order (#PO-*) from Purchase Requisition (#PR-*).'},
  {roleCode: 'VENDOR', roleTitle: 'Vendor / Supplier', department: 'External Supplier', responsibility: 'Delivers goods with Supplier Invoice, Delivery Challan, and Packing List.'},
  {roleCode: 'GATE_SEC', roleTitle: 'Gate / Security Staff', department: 'Gate Security', responsibility: 'Records vehicle arrival, driver details, and issues Gate Entry Number (#GE-*).'},
  {roleCode: 'REC_OFF', roleTitle: 'Receiving Officer / Storekeeper', department: 'Warehouse Receiving', responsibility: 'Unloads at Receiving Bay, matches PO, and physically counts actual received quantities.'},
  {roleCode: 'QC_INSP', roleTitle: 'Quality Checker', department: 'Quality Control', responsibility: 'Inspects product condition/packaging and classifies Short, Excess, Damaged, or Wrong items.'},
  {roleCode: 'WH_SUP', roleTitle: 'Warehouse Supervisor', department: 'Warehouse Supervision', responsibility: 'Reviews and approves GRN discrepancies and authorizes GRN posting (#GRN-*).'},
  {roleCode: 'INV_SYS', roleTitle: 'Inventory System Ledger', department: 'Inventory Ledger', responsibility: 'Posts accepted units to Main Warehouse bins and routes damaged units to Quarantine stock.'},
];

export const GRN_EIGHT_PHYSICAL_STAGES = [
  {step: 1, code: 'GATE_ENTRY', label: '1. Gate Entry (#GE-*)', actor: 'Gate / Security Staff', detail: 'Record vendor vehicle number, driver, challan number, and arrival timestamp.'},
  {step: 2, code: 'RECEIVING_BAY', label: '2. Receiving Bay Unload', actor: 'Receiving Officer', detail: 'Unload shipment into designated warehouse receiving bay.'},
  {step: 3, code: 'PO_MATCHING', label: '3. PO Matching', actor: 'Receiving Officer', detail: 'Open authorized Purchase Order (#PO-*) and verify expected SKUs and quantities.'},
  {step: 4, code: 'PHYSICAL_COUNT', label: '4. Physical Counting', actor: 'Receiving Officer', detail: 'Physically count received cartons/units and verify packaging integrity.'},
  {step: 5, code: 'DISCREPANCY_LOG', label: '5. Discrepancy Recording', actor: 'Quality Checker', detail: 'Log Short, Excess, Damaged, Wrong Product, or Missing items per line.'},
  {step: 6, code: 'GRN_DRAFT', label: '6. GRN Draft (#GRN-*)', actor: 'Receiving Officer', detail: 'Prepare Goods Receipt Note draft against actual counted and accepted quantities.'},
  {step: 7, code: 'GRN_APPROVAL', label: '7. Supervisor Approval & Posting', actor: 'Warehouse Supervisor', detail: 'Approve discrepancies, post accepted units to available inventory, and quarantine damaged units.'},
  {step: 8, code: 'BIN_PUTAWAY', label: '8. Rack / Shelf / Bin Putaway', actor: 'Receiving Officer', detail: 'Assign and store accepted stock into warehouse rack, shelf, and bin locations.'},
] as const;

export interface GrnLineEvaluationInput {
  productId: string;
  sku: string;
  productName: string;
  poQty: number;
  receivedQty: number;
  damagedQty: number;
  assignedBin?: string;
}

export interface GrnLineEvaluationResult extends GrnLineEvaluationInput {
  acceptedQty: number;
  shortQty: number;
  excessQty: number;
  outstandingPoQty: number;
  discrepancyTags: Array<'SHORT' | 'EXCESS' | 'DAMAGED' | 'EXACT'>;
}

export interface GrnBatchEvaluationSummary {
  lines: GrnLineEvaluationResult[];
  totalPoQty: number;
  totalReceivedQty: number;
  totalAcceptedToMainWarehouseQty: number;
  totalDamagedToQuarantineQty: number;
  totalOutstandingPoQty: number;
  totalExcessQty: number;
  resultingPoStatus: 'RECEIVED' | 'PARTIAL_GRN';
  requiresSupervisorDiscrepancyApproval: boolean;
}

/**
 * Evaluates a physical GRN receipt batch against a Purchase Order.
 * Matches the Owner's canonical RAW-25 §2.C example:
 * - LED Bulb: PO 100, Rec 100, Acc 95, Dam 5
 * - Horn:     PO 50,  Rec 40,  Acc 40, Dam 0 (10 short / outstanding)
 * - Polish:   PO 30,  Rec 35,  Acc 35, Dam 0 (5 excess)
 * -> Total PO: 180, Total Rec: 175, Total Accepted to Inventory: 170, Total Quarantine Damaged: 5, Resulting PO Status: PARTIAL_GRN.
 */
export function evaluateWarehouseGrnBatch(lines: GrnLineEvaluationInput[]): GrnBatchEvaluationSummary {
  let totalPoQty = 0;
  let totalReceivedQty = 0;
  let totalAcceptedToMainWarehouseQty = 0;
  let totalDamagedToQuarantineQty = 0;
  let totalOutstandingPoQty = 0;
  let totalExcessQty = 0;
  let requiresSupervisorDiscrepancyApproval = false;

  const evaluatedLines: GrnLineEvaluationResult[] = lines.map((line) => {
    const poQty = Math.max(0, Math.round(line.poQty));
    const receivedQty = Math.max(0, Math.round(line.receivedQty));
    const damagedQty = Math.min(receivedQty, Math.max(0, Math.round(line.damagedQty)));
    const acceptedQty = Math.max(0, receivedQty - damagedQty);
    const shortQty = Math.max(0, poQty - receivedQty);
    const excessQty = Math.max(0, receivedQty - poQty);
    // Outstanding PO quantity on this line considers either unreceived units or damaged replacements still owed
    const outstandingPoQty = Math.max(0, poQty - acceptedQty);

    const discrepancyTags: Array<'SHORT' | 'EXCESS' | 'DAMAGED' | 'EXACT'> = [];
    if (shortQty > 0) discrepancyTags.push('SHORT');
    if (excessQty > 0) discrepancyTags.push('EXCESS');
    if (damagedQty > 0) discrepancyTags.push('DAMAGED');
    if (discrepancyTags.length === 0) {
      discrepancyTags.push('EXACT');
    } else {
      requiresSupervisorDiscrepancyApproval = true;
    }

    totalPoQty += poQty;
    totalReceivedQty += receivedQty;
    totalAcceptedToMainWarehouseQty += acceptedQty;
    totalDamagedToQuarantineQty += damagedQty;
    totalOutstandingPoQty += outstandingPoQty;
    totalExcessQty += excessQty;

    return {
      ...line,
      poQty,
      receivedQty,
      damagedQty,
      acceptedQty,
      shortQty,
      excessQty,
      outstandingPoQty,
      discrepancyTags,
    };
  });

  const resultingPoStatus: 'RECEIVED' | 'PARTIAL_GRN' =
    totalOutstandingPoQty === 0 && evaluatedLines.length > 0 ? 'RECEIVED' : 'PARTIAL_GRN';

  return {
    lines: evaluatedLines,
    totalPoQty,
    totalReceivedQty,
    totalAcceptedToMainWarehouseQty,
    totalDamagedToQuarantineQty,
    totalOutstandingPoQty,
    totalExcessQty,
    resultingPoStatus,
    requiresSupervisorDiscrepancyApproval,
  };
}

/**
 * 5. FIVE LOGICAL INVENTORY LOCATIONS & VAN DISTRIBUTION / EOD RECONCILIATION (RAW-25 §3, PRD-VAN-012, D-102)
 */
export type LogicalStockLocationId =
  | 'MAIN_WAREHOUSE'
  | 'RETAIL_COUNTER'
  | 'VAN_ROUTE_STOCK'
  | 'PACKING_DISPATCH'
  | 'QUARANTINE_DAMAGED';

export interface LogicalStockLocationMeta {
  id: LogicalStockLocationId;
  title: string;
  roleInErp: string;
  custodyOwner: string;
  isSellableAvailable: boolean;
}

export const FIVE_LOGICAL_STOCK_LOCATIONS: Record<LogicalStockLocationId, LogicalStockLocationMeta> = {
  MAIN_WAREHOUSE: {
    id: 'MAIN_WAREHOUSE',
    title: 'Main Warehouse (Central Inventory)',
    roleInErp: 'Primary bulk storage organized by physical Racks, Shelves, and Bins.',
    custodyOwner: 'Warehouse Storekeeper',
    isSellableAvailable: true,
  },
  RETAIL_COUNTER: {
    id: 'RETAIL_COUNTER',
    title: 'Retail Store (Counter Stock)',
    roleInErp: 'Fast-moving counter shelves for immediate walk-in POS & counter collection.',
    custodyOwner: 'Counter Supervisor / Cashier',
    isSellableAvailable: true,
  },
  VAN_ROUTE_STOCK: {
    id: 'VAN_ROUTE_STOCK',
    title: 'Van / Route Stock (Salesman Mobile Inventory)',
    roleInErp: 'Mobile vehicle inventory in salesman custody for route shop deliveries and spot billing.',
    custodyOwner: 'Assigned Field Salesman',
    isSellableAvailable: true,
  },
  PACKING_DISPATCH: {
    id: 'PACKING_DISPATCH',
    title: 'Packing / Dispatch Bay (Outgoing Orders)',
    roleInErp: 'Allocated stock picked and packed awaiting courier or driver handover.',
    custodyOwner: 'Dispatch Officer',
    isSellableAvailable: false,
  },
  QUARANTINE_DAMAGED: {
    id: 'QUARANTINE_DAMAGED',
    title: 'Returns / Damaged (Quarantine Stock)',
    roleInErp: 'Isolated non-sellable stock from GRN damage, transit breakage, or uninspected customer returns.',
    custodyOwner: 'Quality Control / Claims Supervisor',
    isSellableAvailable: false,
  },
};

export type VanReturnOrClaimCategory =
  | 'CUSTOMER_RETURN'
  | 'UNSOLD_STOCK_RETURN'
  | 'DAMAGED_STOCK'
  | 'VENDOR_OR_CUSTOMER_CLAIM';

export const FOUR_SEPARATE_RETURN_CATEGORIES: Array<{
  id: VanReturnOrClaimCategory;
  title: string;
  sourceLocation: string;
  destinationLocation: LogicalStockLocationId;
  financialEffect: string;
}> = [
  {
    id: 'CUSTOMER_RETURN',
    title: 'Customer Return (Sold Goods Returned)',
    sourceLocation: 'Shopkeeper / Customer',
    destinationLocation: 'VAN_ROUTE_STOCK',
    financialEffect: 'Generates Return Note (#RTN-*) & reduces customer receivable / issues credit note; adds units back to Van custody.',
  },
  {
    id: 'UNSOLD_STOCK_RETURN',
    title: 'Unsold Van Stock Return to Warehouse',
    sourceLocation: 'Van / Route Stock',
    destinationLocation: 'MAIN_WAREHOUSE',
    financialEffect: 'Pure location custody transfer back to Main Warehouse — zero revenue or customer ledger impact.',
  },
  {
    id: 'DAMAGED_STOCK',
    title: 'Damaged Stock Report & Quarantine',
    sourceLocation: 'Van / Route Stock or Receiving Bay',
    destinationLocation: 'QUARANTINE_DAMAGED',
    financialEffect: 'Moves damaged units out of sellable Van/Warehouse stock into Quarantine for inspection.',
  },
  {
    id: 'VENDOR_OR_CUSTOMER_CLAIM',
    title: 'Claims Management (Warranty / Defect Claim)',
    sourceLocation: 'Quarantine / Customer RMA',
    destinationLocation: 'QUARANTINE_DAMAGED',
    financialEffect: 'Requires supervisor approval before vendor debit note or customer replacement settlement.',
  },
];

export interface VanStockCustodyIssueResult {
  voucherNo: string;
  challanNo: string;
  gatePassNo: string;
  salesmanName: string;
  vanCode: string;
  routeTitle: string;
  issuedUnits: number;
  mainWarehouseDelta: number;
  vanStockDelta: number;
  totalCompanyInventoryDelta: 0;
  recordedSaleRevenuePkr: 0;
  custodyNote: string;
}

/**
 * Enforces the critical RAW-25 §3.B rule:
 * Issuing stock from Main Warehouse to a Salesman Van transfers custody only —
 * total company inventory does NOT decrease and zero sale is recorded at issue time.
 */
export function createVanStockCustodyIssue(params: {
  voucherNo: string;
  challanNo: string;
  gatePassNo: string;
  salesmanName: string;
  vanCode: string;
  routeTitle: string;
  issuedUnits: number;
}): VanStockCustodyIssueResult {
  const units = Math.max(0, Math.round(params.issuedUnits));
  return {
    ...params,
    issuedUnits: units,
    mainWarehouseDelta: -units,
    vanStockDelta: units,
    totalCompanyInventoryDelta: 0,
    recordedSaleRevenuePkr: 0,
    custodyNote: `Custody transfer only (${units} units moved from MAIN_WAREHOUSE to VAN_ROUTE_STOCK). Not recorded as a sale.`,
  };
}

export interface VanEodReconciliationInput {
  issuedUnits: number;
  soldUnits: number;
  customerReturnUnits: number;
  damagedUnits: number;
  physicalCountedRemainingUnits: number;
  cashCollectedPkr: number;
  creditSalesPkr: number;
  unsoldReturnedToWarehouseUnits?: number;
}

export interface VanEodReconciliationResult {
  issuedUnits: number;
  soldUnits: number;
  customerReturnUnits: number;
  damagedUnits: number;
  expectedRemainingUnits: number;
  physicalCountedRemainingUnits: number;
  discrepancyUnits: number; // positive = shortage, negative = excess
  discrepancyStatus: 'BALANCED' | 'SHORTAGE_DISCREPANCY' | 'EXCESS_DISCREPANCY';
  silentAutoAdjustmentAllowed: false;
  requiresSupervisorApproval: boolean;
  unsoldReturnedToWarehouseUnits: number;
  retainedInVanNextDayCustodyUnits: number;
  totalSalesValuePkr: number;
  cashCollectedPkr: number;
  creditSalesPkr: number;
  outstandingDuesPkr: number;
  formulaTrace: string;
}

/**
 * Deterministic End-of-Day Van Stock & Cash Reconciliation Engine (RAW-25 §3.C & §3.E).
 * Canonical Formula:
 *   Expected Remaining = Issued - Sold + Customer Returns - Damaged
 * Canonical Example:
 *   320 - 120 + 10 - 5 = 205 Expected vs 185 Physical -> 20 Units SHORTAGE_DISCREPANCY (never silently adjusted).
 */
export function calculateVanEodReconciliation(
  input: VanEodReconciliationInput,
): VanEodReconciliationResult {
  const issuedUnits = Math.max(0, Math.round(input.issuedUnits));
  const soldUnits = Math.max(0, Math.round(input.soldUnits));
  const customerReturnUnits = Math.max(0, Math.round(input.customerReturnUnits));
  const damagedUnits = Math.max(0, Math.round(input.damagedUnits));
  const physicalCountedRemainingUnits = Math.max(0, Math.round(input.physicalCountedRemainingUnits));

  const expectedRemainingUnits = issuedUnits - soldUnits + customerReturnUnits - damagedUnits;
  const discrepancyUnits = expectedRemainingUnits - physicalCountedRemainingUnits;

  const discrepancyStatus: VanEodReconciliationResult['discrepancyStatus'] =
    discrepancyUnits === 0
      ? 'BALANCED'
      : discrepancyUnits > 0
      ? 'SHORTAGE_DISCREPANCY'
      : 'EXCESS_DISCREPANCY';

  const unsoldReturned = Math.min(
    physicalCountedRemainingUnits,
    Math.max(0, Math.round(input.unsoldReturnedToWarehouseUnits ?? 0)),
  );
  const retainedInVanNextDayCustodyUnits = Math.max(0, physicalCountedRemainingUnits - unsoldReturned);

  const cashCollectedPkr = Math.max(0, Math.round(input.cashCollectedPkr));
  const creditSalesPkr = Math.max(0, Math.round(input.creditSalesPkr));

  return {
    issuedUnits,
    soldUnits,
    customerReturnUnits,
    damagedUnits,
    expectedRemainingUnits,
    physicalCountedRemainingUnits,
    discrepancyUnits,
    discrepancyStatus,
    silentAutoAdjustmentAllowed: false,
    requiresSupervisorApproval: discrepancyUnits !== 0 || damagedUnits > 0,
    unsoldReturnedToWarehouseUnits: unsoldReturned,
    retainedInVanNextDayCustodyUnits,
    totalSalesValuePkr: cashCollectedPkr + creditSalesPkr,
    cashCollectedPkr,
    creditSalesPkr,
    outstandingDuesPkr: creditSalesPkr,
    formulaTrace: `${issuedUnits} (Issued) - ${soldUnits} (Sold) + ${customerReturnUnits} (Customer Returns) - ${damagedUnits} (Damaged) = ${expectedRemainingUnits} Expected Remaining vs ${physicalCountedRemainingUnits} Physical Count (${
      discrepancyUnits === 0
        ? '0 Discrepancy'
        : discrepancyUnits > 0
        ? `${discrepancyUnits} Units Shortage`
        : `${Math.abs(discrepancyUnits)} Units Excess`
    })`,
  };
}

/**
 * 6. 15 TRACEABLE TRANSACTION DOCUMENTS & LINEAGE ENGINE (RAW-25 §5, PRD-ARC-013, D-103)
 */
export interface TraceableDocumentSpec {
  seq: number;
  docType: string;
  codePrefix: string;
  exampleCode: string;
  generatedFrom: string;
  businessResult: string;
}

export const FIFTEEN_TRACEABLE_DOCUMENTS: TraceableDocumentSpec[] = [
  {seq: 1, docType: 'Customer Demand', codePrefix: '#CD-', exampleCode: '#CD-1001', generatedFrom: 'Customer / Counter / Portal', businessResult: 'Customer requirement recorded'},
  {seq: 2, docType: 'Purchase Requisition', codePrefix: '#PR-', exampleCode: '#PR-1001', generatedFrom: 'Customer Demand / Internal Stock Need', businessResult: 'Formal procurement requirement forwarded'},
  {seq: 3, docType: 'Purchase Order', codePrefix: '#PO-', exampleCode: '#PO-1001', generatedFrom: 'Purchase Requisition', businessResult: 'Authorized vendor purchase order issued'},
  {seq: 4, docType: 'Gate Entry', codePrefix: '#GE-', exampleCode: '#GE-1001', generatedFrom: 'Vendor Shipment Arrival', businessResult: 'Physical vehicle & shipment arrival logged at gate'},
  {seq: 5, docType: 'Goods Receipt Note (GRN)', codePrefix: '#GRN-', exampleCode: '#GRN-1001', generatedFrom: 'Purchase Order + Physical Receiving', businessResult: 'Accepted goods posted to stock; damaged routed to quarantine'},
  {seq: 6, docType: 'Stock Allocation', codePrefix: '#SA-', exampleCode: '#SA-1001', generatedFrom: 'GRN / Available Stock', businessResult: 'Stock reserved against original Customer Demand or Order'},
  {seq: 7, docType: 'Stock Transfer', codePrefix: '#STR-', exampleCode: '#STR-1001', generatedFrom: 'Warehouse Transfer Request', businessResult: 'Location-to-location stock movement recorded'},
  {seq: 8, docType: 'Stock Issue Voucher', codePrefix: '#SIV-', exampleCode: '#SIV-1001', generatedFrom: 'Salesman Stock Requisition', businessResult: 'Van stock custody issued (not a sale)'},
  {seq: 9, docType: 'Pick List', codePrefix: '#PKL-', exampleCode: '#PKL-1001', generatedFrom: 'Fulfilment Request', businessResult: 'Warehouse bin picking instructions generated'},
  {seq: 10, docType: 'Packing Slip', codePrefix: '#PKS-', exampleCode: '#PKS-1001', generatedFrom: 'Picked Goods', businessResult: 'Carton/parcel packing verified'},
  {seq: 11, docType: 'Sales Invoice', codePrefix: '#SI-', exampleCode: '#SI-1001', generatedFrom: 'POS / Sales Order', businessResult: 'Commercial & tax sale recorded'},
  {seq: 12, docType: 'Delivery Challan', codePrefix: '#DC-', exampleCode: '#DC-1001', generatedFrom: 'Order / Van Dispatch', businessResult: 'Physical goods dispatch document issued'},
  {seq: 13, docType: 'Gate Pass', codePrefix: '#GP-', exampleCode: '#GP-1001', generatedFrom: 'Approved Outgoing Movement', businessResult: 'Security gate exit authorization'},
  {seq: 14, docType: 'Payment Receipt', codePrefix: '#PRV-', exampleCode: '#PRV-1001', generatedFrom: 'Customer Payment / Collection', businessResult: 'Cash/bank receipt posted to ledger'},
  {seq: 15, docType: 'Return Note & Settlement Sheet', codePrefix: '#RTN- / #STL-', exampleCode: '#STL-1001', generatedFrom: 'Customer/Vendor Return or Salesman EOD Closing', businessResult: 'Audited return or daily van reconciliation recorded'},
];

export function buildCanonicalDocumentLineageChain(seedNumber: number = 1001): Array<{
  step: number;
  docType: string;
  docNo: string;
  generatedFrom: string;
  result: string;
}> {
  const n = Math.max(1, Math.round(seedNumber));
  return [
    {step: 1, docType: 'Customer Demand', docNo: `#CD-${n}`, generatedFrom: 'Counter / Customer Portal', result: 'Requirement recorded'},
    {step: 2, docType: 'Purchase Requisition', docNo: `#PR-${n}`, generatedFrom: `Customer Demand #CD-${n}`, result: 'Procurement requirement created'},
    {step: 3, docType: 'Purchase Order', docNo: `#PO-${n}`, generatedFrom: `Purchase Requisition #PR-${n}`, result: 'Vendor order issued'},
    {step: 4, docType: 'Gate Entry', docNo: `#GE-${n}`, generatedFrom: `Vendor Shipment for #PO-${n}`, result: 'Physical arrival logged'},
    {step: 5, docType: 'GRN', docNo: `#GRN-${n}`, generatedFrom: `#PO-${n} + #GE-${n}`, result: 'Accepted stock posted to inventory'},
    {step: 6, docType: 'Stock Allocation', docNo: `#SA-${n}`, generatedFrom: `#GRN-${n} -> #CD-${n}`, result: 'Stock reserved for customer'},
    {step: 7, docType: 'Sales Invoice', docNo: `#SI-${n}`, generatedFrom: `Allocation #SA-${n}`, result: 'Commercial sale & receivable posted'},
    {step: 8, docType: 'Delivery Challan & Gate Pass', docNo: `#DC-${n} / #GP-${n}`, generatedFrom: `Invoice #SI-${n}`, result: 'Customer handover / courier dispatch completed'},
  ];
}

/**
 * 7. NON-DESTRUCTIVE MODULAR MONOLITH PACKAGE GOVERNANCE (RAW-25 §4.B)
 */
export interface ErpInstallablePackageManifest {
  packageId: string;
  version: string;
  kind: 'MODULE' | 'PLUGIN' | 'EXTENSION' | 'THEME' | 'SKIN';
  title: string;
  publisher: string;
  dependencies: string[];
  compatibility: string;
  permissions: string[];
  installInstructions: string;
  databaseMigrations: string[];
  configurationSchema: string;
  updateHistory: Array<{version: string; date: string; summary: string}>;
  uninstallInstructions: string;
  installed: boolean;
  enabled: boolean;
  historicalTransactionCount: number;
}

export function executeSafePackageLifecycleAction(
  pkg: ErpInstallablePackageManifest,
  action: 'INSTALL' | 'ENABLE' | 'DISABLE' | 'UPDATE' | 'UNINSTALL' | 'DELETE',
  targetVersion?: string,
): {
  nextPackage: ErpInstallablePackageManifest;
  historicalTransactionsPreserved: true;
  preservedTransactionCount: number;
  auditMessage: string;
} {
  const next = {...pkg, updateHistory: [...pkg.updateHistory]};

  if (action === 'INSTALL') {
    next.installed = true;
    next.enabled = true;
  } else if (action === 'ENABLE') {
    next.installed = true;
    next.enabled = true;
  } else if (action === 'DISABLE') {
    next.enabled = false;
  } else if (action === 'UPDATE' && targetVersion) {
    next.version = targetVersion;
    next.updateHistory.unshift({
      version: targetVersion,
      date: new Date().toISOString().slice(0, 10),
      summary: `Updated package ${pkg.packageId} to ${targetVersion} preserving all historical data.`,
    });
  } else if (action === 'UNINSTALL' || action === 'DELETE') {
    // Non-destructive protection: historical transactions are NEVER deleted when a module/plugin is uninstalled
    next.enabled = false;
    next.installed = false;
  }

  return {
    nextPackage: next,
    historicalTransactionsPreserved: true,
    preservedTransactionCount: pkg.historicalTransactionCount,
    auditMessage: `${action} executed on ${pkg.packageId} (${pkg.kind}). All ${pkg.historicalTransactionCount} historical transactions and ledger entries remain 100% intact (D-103).`,
  };
}

export const INITIAL_MARKETPLACE_ORDERS: MarketplaceOrderRecord[] = [
  {
    id: 'mp-101',
    marketplaceOrderNo: '#MP-SHP-8841',
    channel: 'SHOPIFY',
    customerName: 'Bilal Auto Store (Lahore)',
    city: 'Lahore',
    sku: 'HA-BP-401',
    productName: 'Front Brake Pad Set — Suzuki Cultus / WagonR',
    orderedQty: 4,
    availableStockQty: 48,
    reservedQty: 4,
    orderTotalPkr: 12600,
    courierName: 'TCS Express',
    trackingNo: 'TCS-99412088',
    status: 'STOCK_RESERVED',
    exceptionPolicy: 'BACKORDER',
    autoCreatePoAllowed: false,
  },
  {
    id: 'mp-102',
    marketplaceOrderNo: '#MP-DRZ-5529',
    channel: 'DARAZ',
    customerName: 'Usman Motors (Faisalabad)',
    city: 'Faisalabad',
    sku: 'HA-OF-108',
    productName: 'Genuine Oil Filter — Toyota Corolla / Yaris',
    orderedQty: 10,
    availableStockQty: 64,
    reservedQty: 10,
    orderTotalPkr: 14500,
    courierName: 'Daraz DEX Logistics',
    trackingNo: 'DEX-PK-772104',
    status: 'DISPATCHED',
    exceptionPolicy: 'BACKORDER',
    autoCreatePoAllowed: false,
  },
  {
    id: 'mp-103',
    marketplaceOrderNo: '#MP-AMZ-3190',
    channel: 'AMAZON',
    customerName: 'Gulf Fleet Parts (Karachi)',
    city: 'Karachi',
    sku: 'HA-SP-902',
    productName: 'Iridium Spark Plug Set (4 pcs) — Civic / Grande',
    orderedQty: 30,
    availableStockQty: 8,
    reservedQty: 0,
    orderTotalPkr: 138000,
    courierName: 'DHL Domestic',
    status: 'OUT_OF_STOCK_EXCEPTION',
    exceptionPolicy: 'BACKORDER',
    autoCreatePoAllowed: false,
  },
];

export interface SampleVanStockLine {
  sku: string;
  productName: string;
  uom: UomCode;
  issuedQty: number;
  soldQty: number;
  customerReturnQty: number;
  damagedQty: number;
  physicalCountQty: number;
}

export const CANONICAL_VAN_RECONCILIATION_SAMPLE: {
  salesmanName: string;
  vanCode: string;
  routeName: string;
  voucherNo: string;
  gatePassNo: string;
  settlementNo: string;
  cashCollectedPkr: number;
  creditSalesPkr: number;
  lines: SampleVanStockLine[];
} = {
  salesmanName: 'Tariq Mehmood (Field Salesman)',
  vanCode: 'VAN-01 (Suzuki Bolan · MNB-4412)',
  routeName: 'GT Road Corridor — Khanewal & Kabirwala Auto Market',
  voucherNo: '#SIV-1042',
  gatePassNo: '#GP-1042',
  settlementNo: '#STL-1042',
  cashCollectedPkr: 85000,
  creditSalesPkr: 25000,
  lines: [
    {
      sku: 'HA-BP-401',
      productName: 'Front Brake Pad Set — Cultus / WagonR',
      uom: 'set',
      issuedQty: 120,
      soldQty: 50,
      customerReturnQty: 4,
      damagedQty: 2,
      physicalCountQty: 64, // Expected 72 -> 8 shortage
    },
    {
      sku: 'HA-OF-108',
      productName: 'Genuine Oil Filter — Corolla / Yaris',
      uom: 'pc',
      issuedQty: 110,
      soldQty: 45,
      customerReturnQty: 4,
      damagedQty: 2,
      physicalCountQty: 59, // Expected 67 -> 8 shortage
    },
    {
      sku: 'HA-LED-204',
      productName: 'H4 Hi/Lo LED Headlight Bulb Pair',
      uom: 'pair',
      issuedQty: 90,
      soldQty: 25,
      customerReturnQty: 2,
      damagedQty: 1,
      physicalCountQty: 62, // Expected 66 -> 4 shortage
    },
  ],
};
