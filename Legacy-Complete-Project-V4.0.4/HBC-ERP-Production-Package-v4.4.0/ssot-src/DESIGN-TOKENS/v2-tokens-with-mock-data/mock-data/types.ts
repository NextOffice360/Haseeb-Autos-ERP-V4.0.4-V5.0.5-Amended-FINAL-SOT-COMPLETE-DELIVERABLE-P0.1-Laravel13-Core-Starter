import type {
  DashboardWidgetPolicyConfig,
  DeviceExperiencePolicyConfig,
  PlatformModulePolicyConfig,
  RoleCapabilityOverride,
  TenantRecord,
  ThemeGovernancePolicyConfig,
} from './platformGovernance.ts';
import type {OwnerPowerPanelState} from './ownerPowerPanel.ts';
import type {ActiveTerminalSession, LockPolicyConfig, StaffAccount} from './security.ts';

export type SurfaceId =
  | 'SURF-MAIN'
  | 'SURF-POS'
  | 'SURF-MOBILE'
  | 'SURF-FIELD-SALES'
  | 'SURF-FIELD-ORDER'
  | 'SURF-WH'
  | 'SURF-DRIVER'
  | 'SURF-CUSTOMER'
  | 'SURF-SUPPLIER'
  | 'SURF-MSG'
  | 'SURF-EXT';

export type UserRole =
  | 'OW'     // Owner
  | 'MG'     // Branch Manager
  | 'CA'     // Counter Cashier
  | 'SP'     // Field Salesman
  | 'WH'     // Warehouse Loader
  | 'DRV'    // Delivery Driver
  | 'AC'     // Accountant
  | 'SUP'    // Customer Support
  | 'CUS'    // External Shopkeeper / Customer
  | 'VENDOR';// Supplier Partner

export type DisplayLanguageMode = 'en' | 'ur' | 'en_ur' | 'en_ur_latn';

export type ThemeMode = 'light' | 'dark';

export type DisclosureMode = 'beginner' | 'expert';

export type UomCode = 'pc' | 'box' | 'set' | 'pair' | 'litre' | 'kg';

export type OfflineClass = 'FULL' | 'CAPTURE' | 'READ' | 'ONLINE';

export type WriterAuthority = 'PRIMARY' | 'FALLBACK' | 'LOCAL_OUTBOX';

export type AvailabilityTruth = 'IN_STOCK' | 'ON_ORDER' | 'NOT_AVAILABLE';

export interface ProductUomOption {
  uom: UomCode;
  label: string;
  factorToBase: number; // e.g. pc=1, box=10
  priceOverride?: number; // wholesale price for this pack if not exact factor multiple
  barcode?: string;
}

export interface ProductFitment {
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  engine?: string;
}

export interface ProductVariant {
  id: string;
  label: string; // e.g., "Standard", "Heavy Duty", "Oversize +0.25"
  skuSuffix: string;
  priceDelta: number;
}

export interface ProductBatch {
  batchNo: string;
  expiryDate?: string;
  warehouseId: string;
  binCode: string;
  qtyBase: number;
}

export interface Product {
  id: string;
  sku: string;
  partNumber: string;
  oemCode: string;
  crossRefs: string[];
  substituteIds: string[];
  barcodes: string[];
  name: string;
  nameUr: string;
  nameRomanUr: string;
  brand: string;
  category: string;
  baseUom: UomCode;
  uomOptions: ProductUomOption[];
  variants: ProductVariant[];
  fitment: ProductFitment[];
  costPrice: number; // Restricted field! Never expose to CUS or masked roles
  retailPrice: number;
  wholesalePrice: number;
  vipPrice: number;
  taxRatePct: number;
  hsCode: string;
  reorderLevelBase: number;
  leadTimeDays: number;
  isFastMover?: boolean;
  isActive: boolean;
  imageUrl?: string;
  batches: ProductBatch[];
  customFields?: Record<string, string | number | boolean>;
}

export interface Warehouse {
  id: string;
  branchId: string;
  code: string;
  name: string;
  bins: string[];
}

export interface Branch {
  id: string;
  code: string; // e.g. 'MC', 'MUL'
  name: string;
  city: string;
  address: string;
  phone: string;
  fbrPosId: string;
  lat?: number;
  lng?: number;
  placeId?: string;
}

export interface StockBalance {
  productId: string;
  warehouseId: string;
  binCode: string;
  onHandBase: number;
  reservedBase: number;
  inTransitBase: number;
  incomingPoBase: number;
}

export type StockMovementType =
  | 'SALE'
  | 'RETURN_IN'
  | 'GRN_IN'
  | 'TRANSFER_OUT'
  | 'TRANSFER_IN'
  | 'COUNT_ADJUST'
  | 'CONSIGN_OUT'
  | 'CONSIGN_RETURN';

export interface StockMovement {
  id: string;
  timestamp: string;
  productId: string;
  warehouseId: string;
  type: StockMovementType;
  qtyDeltaBase: number;
  runningBalanceBase: number;
  sourceDocNo: string;
  actorName: string;
  reason: string;
}

export type PriceLevel = 'WALK_IN' | 'WHOLESALE' | 'VIP_WORKSHOP' | 'FLEET_CONTRACT';

export interface CustomerAgeing {
  notDue: number;
  days1to30: number;
  days31to60: number;
  days60Plus: number;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  shopName: string;
  phone: string;
  city: string;
  routeId?: string;
  priceLevel: PriceLevel;
  creditLimit: number;
  creditDays: number;
  balance: number; // positive = customer owes business
  creditBlocked: boolean;
  preferredLanguage: DisplayLanguageMode;
  ageing: CustomerAgeing;
  lastOrderDate?: string;
  loyaltyPoints: number;
  vehicleFocus?: string;
  contractPrices?: Record<string, number>; // productId -> fixed base uom contract price
  lat?: number;
  lng?: number;
  placeId?: string;
  formattedAddress?: string;
  customFields?: Record<string, string | number | boolean>;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  city: string;
  phone: string;
  leadTimeDays: number;
  fillRatePct: number;
  paymentTerms: string;
  balancePayable: number;
  bankIban: string; // Restricted field!
}

export interface PriceTraceStep {
  step: number;
  rule: string;
  description: string;
  unitPriceAfter: number;
}

export interface PricedLineResult {
  productId: string;
  uom: UomCode;
  uomFactor: number;
  qty: number;
  baseQtyEquivalent: number;
  unitPriceBeforeTax: number;
  discountAmount: number;
  taxRatePct: number;
  taxAmount: number;
  lineTotal: number;
  marginAmount: number;
  trace: PriceTraceStep[];
}

export type PaymentMethod =
  | 'CASH'
  | 'CARD'
  | 'BANK_TRANSFER'
  | 'CHEQUE'
  | 'JAZZCASH'
  | 'EASYPAISA'
  | 'RAAST'
  | 'CREDIT'
  | 'WALLET';

export interface PaymentSplit {
  method: PaymentMethod;
  amount: number;
  reference?: string;
  chequeDueDate?: string;
}

export type FiscalState = 'CLEARED' | 'QUEUED' | 'PROVISIONAL_OFFLINE' | 'REJECTED' | 'NOT_REQUIRED';

export interface InvoiceLine extends PricedLineResult {
  lineId: string;
  sku: string;
  partNumber: string;
  productName: string;
  variantLabel?: string;
  manualDiscountPct?: number;
}

export interface Invoice {
  id: string;
  invoiceNo: string; // e.g. INV-MC-00142 or TMP-MC-DEV01-0007
  isProvisional: boolean;
  serverNo?: string;
  createdAt: string;
  branchId: string;
  warehouseId: string;
  channel: 'POS' | 'FIELD' | 'SHOP' | 'MAIN_ERP';
  customerId: string;
  customerName: string;
  cashierName: string;
  lines: InvoiceLine[];
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  roundingAdjustment: number;
  grandTotal: number;
  paidAmount: number;
  balanceDue: number;
  payments: PaymentSplit[];
  fiscalState: FiscalState;
  fbrUin?: string;
  status: 'POSTED' | 'VOIDED' | 'PARTIAL_RETURN' | 'RETURNED';
  idempotencyKey: string;
  syncState: 'SYNCED' | 'QUEUED' | 'CONFLICT';
  notes?: string;
  customFields?: Record<string, string | number | boolean>;
}

export interface HeldBill {
  id: string;
  label: string;
  terminalId: string;
  heldBy: string;
  heldAt: string;
  customerId: string;
  lines: Array<{
    productId: string;
    uom: UomCode;
    qty: number;
    variantId?: string;
    manualDiscountPct?: number;
  }>;
  notes?: string;
}

export type DemandState =
  | 'OPEN'
  | 'SOURCING'
  | 'ORDERED'
  | 'PARTIALLY_ARRIVED'
  | 'ARRIVED'
  | 'CUSTOMER_INFORMED'
  | 'FULFILLED'
  | 'CANNOT_ARRANGE';

export interface CustomerDemand {
  id: string;
  demandNo: string;
  createdAt: string;
  customerId: string;
  customerName: string;
  productId?: string;
  requestedText: string;
  vehicleText: string;
  qty: number;
  uom: UomCode;
  urgency: 'URGENT_COUNTER' | 'TODAY' | 'NORMAL';
  state: DemandState;
  sourceChannel: 'POS' | 'FIELD' | 'SHOP' | 'PHONE' | 'SCAN_UNKNOWN';
  linkedPoId?: string;
  supplierId?: string;
  expectedEta?: string;
  sourcingNotes: string[];
  stateHistory: Array<{state: DemandState; at: string; actor: string; note?: string}>;
  customFields?: Record<string, string | number | boolean>;
}

export interface PurchaseOrderLine {
  id: string;
  productId: string;
  sku: string;
  productName: string;
  uom: UomCode;
  orderedQty: number;
  receivedQty: number;
  shortQty: number;
  damagedQty: number;
  unitCost: number;
  linkedDemandId?: string;
}

export interface PurchaseOrder {
  id: string;
  poNo: string;
  createdAt: string;
  expectedDate: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'SUPPLIER_CONFIRMED' | 'PARTIAL_GRN' | 'RECEIVED' | 'CANCELLED';
  supplierEtaNote?: string;
  lines: PurchaseOrderLine[];
  totalAmount: number;
  customFields?: Record<string, string | number | boolean>;
}

export interface SalesOrderLine {
  id: string;
  productId: string;
  sku: string;
  partNumber: string;
  productName: string;
  uom: UomCode;
  uomFactor: number;
  qty: number;
  unitPrice: number;
  taxAmount: number;
  lineTotal: number;
  availabilityTruth: AvailabilityTruth;
}

export interface SalesOrder {
  id: string;
  orderNo: string;
  createdAt: string;
  customerId: string;
  customerName: string;
  channel: 'SHOP' | 'FIELD_SALES' | 'ORDER_TAKER' | 'MAIN_ERP';
  status: 'DRAFT' | 'PLACED' | 'CONFIRMED' | 'READY' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';
  fulfilmentType: 'DELIVERY' | 'PICKUP';
  expectedDeliveryAt: string;
  lines: SalesOrderLine[];
  subtotal: number;
  taxTotal: number;
  grandTotal: number;
  deliveryRunId?: string;
  deliveryNoteNo?: string;
  notes?: string;
}

export interface FieldVisit {
  id: string;
  routeId: string;
  customerId: string;
  customerName: string;
  shopName: string;
  sequence: number;
  status: 'PENDING' | 'CHECKED_IN' | 'COMPLETED' | 'SKIPPED';
  checkInAt?: string;
  checkInCoords?: string;
  orderAmount: number;
  collectedAmount: number;
  notes?: string;
}

export interface ConsignmentLine {
  productId: string;
  sku: string;
  productName: string;
  issuedQty: number;
  soldQty: number;
  returnedQty: number;
  uom: UomCode;
}

export interface DeliveryStop {
  id: string;
  runNo: string;
  orderNo: string;
  deliveryNoteNo: string;
  customerId: string;
  customerName: string;
  shopName: string;
  address: string;
  phone: string;
  codAmountDue: number;
  codCollected: number;
  status: 'QUEUED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'PARTIAL' | 'FAILED';
  podMethod?: 'SIGNATURE' | 'OTP' | 'PHOTO';
  podSignatureData?: string;
  podOtp?: string;
  failedReason?: string;
  completedAt?: string;
  lat?: number;
  lng?: number;
  placeId?: string;
}

export interface CashSession {
  id: string;
  branchId: string;
  terminalId: string;
  cashierName: string;
  openedAt: string;
  openingFloat: number;
  cashSales: number;
  cashCollections: number;
  cashExpenses: number;
  expectedCash: number;
  countedCash?: number;
  variance?: number;
  status: 'OPEN' | 'CLOSED';
}

export interface SupportThread {
  id: string;
  customerId?: string;
  customerName: string;
  channel: 'WHATSAPP' | 'PORTAL' | 'POS_HELP' | 'INTERNAL';
  subject: string;
  linkedDocNo?: string;
  slaMinutesRemaining: number;
  assignee: string;
  status: 'OPEN' | 'WAITING_CUSTOMER' | 'RESOLVED';
  messages: Array<{
    id: string;
    senderName: string;
    senderKind: 'STAFF' | 'CUSTOMER' | 'SYSTEM';
    text: string;
    at: string;
    internalNote?: boolean;
  }>;
}

export interface ShopSavedList {
  id: string;
  customerId: string;
  name: string;
  items: Array<{productId: string; uom: UomCode; qty: number}>;
}

export type OutboxOpStatus = 'QUEUED' | 'SYNCING' | 'ACCEPTED' | 'CONFLICT' | 'FAILED';

export interface OutboxOperation {
  id: string;
  idempotencyKey: string;
  createdAt: string;
  entityType: 'INVOICE' | 'ORDER' | 'DEMAND' | 'PAYMENT' | 'COUNT' | 'POD' | 'GRN';
  provisionalNo: string;
  summary: string;
  payload: Record<string, unknown>;
  status: OutboxOpStatus;
  writerEpoch: number;
  conflictDetail?: {
    field: string;
    localValue: string;
    serverValue: string;
    reason: string;
  };
  errorMessage?: string;
}

export interface AuditLogEntry {
  id: string;
  at: string;
  actor: string;
  role: UserRole;
  surface: SurfaceId;
  action: string;
  recordRef: string;
  detail: string;
}

export interface QuotationLine {
  productId: string;
  sku: string;
  productName: string;
  uom: UomCode;
  qty: number;
  unitPrice: number;
  taxAmount: number;
  lineTotal: number;
}

export interface Quotation {
  id: string;
  quoteNo: string;
  revision: number;
  createdAt: string;
  validUntil: string;
  customerId: string;
  customerName: string;
  status: 'DRAFT' | 'SENT' | 'REVISED' | 'ACCEPTED' | 'EXPIRED' | 'CONVERTED';
  lines: QuotationLine[];
  grandTotal: number;
  convertedOrderNo?: string;
  notes?: string;
}

export interface SalesReturn {
  id: string;
  returnNo: string;
  createdAt: string;
  invoiceId?: string;
  invoiceNo?: string;
  customerId: string;
  customerName: string;
  productId: string;
  productName: string;
  qty: number;
  uom: UomCode;
  reasonCode: 'DEFECTIVE' | 'WRONG_FITMENT' | 'CUSTOMER_CHANGED_MIND' | 'DAMAGED_IN_TRANSIT';
  disposition: 'RESTOCK' | 'QUARANTINE';
  refundMethod: PaymentMethod;
  refundAmount: number;
  status: 'COMPLETED' | 'PENDING_APPROVAL';
  customFields?: Record<string, string | number | boolean>;
}

export interface WarrantyClaim {
  id: string;
  claimNo: string;
  createdAt: string;
  customerId: string;
  customerName: string;
  productId: string;
  productName: string;
  invoiceNo: string;
  issueSummary: string;
  status: 'SUBMITTED' | 'SUPPLIER_REVIEW' | 'REPLACEMENT_ISSUED' | 'REJECTED';
}

export interface BusinessExpense {
  id: string;
  expenseNo: string;
  date: string;
  category: 'FUEL_VAN' | 'FREIGHT_BILTY' | 'UTILITIES' | 'TEA_HOSPITALITY' | 'REPAIR_MAINT' | 'RENT';
  description: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paidBy: string;
  receiptRef?: string;
  status: 'APPROVED' | 'PENDING_APPROVAL';
}

export interface CoaAccount {
  code: string;
  name: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  balance: number;
}

export interface JournalEntry {
  id: string;
  entryNo: string;
  date: string;
  sourceDocNo: string;
  memo: string;
  postedBy: string;
  lines: Array<{accountCode: string; accountName: string; debit: number; credit: number}>;
}

export interface BankStatementLine {
  id: string;
  date: string;
  bankRef: string;
  description: string;
  amount: number;
  direction: 'IN' | 'OUT';
  matchedDocNo?: string;
  status: 'MATCHED' | 'UNMATCHED';
}

export interface CrmLead {
  id: string;
  leadNo: string;
  shopName: string;
  contactName: string;
  phone: string;
  city: string;
  stage: 'NEW' | 'CONTACTED' | 'QUOTED' | 'WON' | 'LOST';
  estimatedMonthlyValue: number;
  vehicleFocus: string;
  ownerName: string;
  nextAction: string;
}

export interface PromoCampaign {
  id: string;
  code: string;
  title: string;
  discountPct: number;
  categoryScope: string;
  validUntil: string;
  budgetCap: number;
  spentAmount: number;
  active: boolean;
}

export interface ErpNotification {
  id: string;
  at: string;
  priority: 'URGENT' | 'ACTION' | 'INFO';
  title: string;
  body: string;
  targetHash: string;
  read: boolean;
  actionLabel?: string;
}

export interface PrintTemplate {
  id: string;
  name: string;
  family: 'POS_THERMAL_80MM' | 'A4_WHOLESALE_TAX' | 'DELIVERY_NOTE' | 'SHELF_BARCODE_LABEL';
  paperSize: string;
  showUrduLine: boolean;
  showFbrQr: boolean;
  showPriceTrace: boolean;
  footerText: string;
}

export type TrustedDeviceStatus = 'APPROVED' | 'PENDING' | 'BLOCKED';

export interface RegisteredDevice {
  id: string;
  deviceCode: string;
  label: string;
  surface: SurfaceId;
  branchId: string;
  offlineAllowanceDays: number;
  lastHeartbeat: string;
  pendingOps: number;
  status: 'ONLINE' | 'OFFLINE' | 'STALE';
  approvalStatus?: TrustedDeviceStatus;
  platformNote?: string;
}

export interface DocIntakeDraft {
  id: string;
  receivedAt: string;
  fileName: string;
  docType: 'SUPPLIER_BILL' | 'BILTY_SLIP' | 'EXPENSE_RECEIPT';
  supplierName: string;
  supplierInvoiceNo: string;
  confidencePct: number;
  status: 'NEEDS_REVIEW' | 'CONVERTED_PO' | 'CONVERTED_EXPENSE';
  lines: Array<{partNumber: string; description: string; qty: number; unitCost: number; confidencePct: number}>;
}

export type LeftRailMode = 'pinned' | 'collapsed' | 'hidden';

export interface SavedWorkspace {
  id: string;
  name: string;
  description: string;
  tabs: string[];
  activeTab: string;
  splitTab?: string;
  leftCollapsed: boolean;
  leftRailMode?: LeftRailMode;
  rightOpen: boolean;
  bottomOpen: boolean;
}

export interface FieldVisibilityPolicy {
  costPrice: UserRole[];
  marginAmount: UserRole[];
  supplierIban: UserRole[];
  customerPhone: UserRole[];
  creditOverrideNotes: UserRole[];
}

export interface IntegrationConfig {
  id: string;
  name: string;
  category: 'FISCAL' | 'PAYMENTS' | 'COMMERCE' | 'MESSAGING' | 'AI_MAPS';
  provider: string;
  status: 'CONNECTED' | 'DISCONNECTED' | 'NEEDS_KEY';
  endpoint: string;
  environment: 'SANDBOX' | 'PRODUCTION';
  lastSyncAt?: string;
  quotaUsedToday: number;
  quotaDailyLimit: number;
  enabled: boolean;
  notes: string;
}

export interface ApiKeyEntry {
  id: string;
  label: string;
  prefix: string;
  scope: 'READ_ONLY' | 'POS_WRITE' | 'WEBHOOK_FULL';
  createdAt: string;
  lastUsedAt?: string;
  active: boolean;
}

export interface WebhookEndpoint {
  id: string;
  event: 'invoice.posted' | 'stock.low' | 'demand.arrived' | 'po.received';
  url: string;
  enabled: boolean;
  lastStatus?: number;
}

export type BusinessVerticalId =
  | 'GENERAL_WHOLESALE'
  | 'AUTO_PARTS'
  | 'PHARMA_HEALTH'
  | 'ELECTRONICS_TECH'
  | 'FMCG_GROCERY'
  | 'HARDWARE_INDUSTRIAL';

export interface BusinessTerminologyConfig {
  verticalId: BusinessVerticalId;
  verticalLabel: string;
  portalTitle: string;
  customerEntityLabel: string;
  itemSingular: string;
  itemPlural: string;
  catalogueTitle: string;
  primaryCodeLabel: string;
  secondaryCodeLabel: string;
  compatibilityLabel: string;
  brandLabel: string;
  categoryLabel: string;
  bundleSingular: string;
  bundlePlural: string;
  customDemandLabel: string;
  dispatchLabel: string;
  ledgerLabel: string;
}

export const BUSINESS_VERTICAL_PRESETS: Record<BusinessVerticalId, BusinessTerminologyConfig> = {
  GENERAL_WHOLESALE: {
    verticalId: 'GENERAL_WHOLESALE',
    verticalLabel: 'Global B2B Wholesale & Distribution',
    portalTitle: 'Wholesale Partner Portal',
    customerEntityLabel: 'Business Partner',
    itemSingular: 'Product',
    itemPlural: 'Products',
    catalogueTitle: 'Product Catalogue & Specifications',
    primaryCodeLabel: 'Item / SKU Code',
    secondaryCodeLabel: 'Ref / Model Code',
    compatibilityLabel: 'Application / Spec',
    brandLabel: 'Brand / Manufacturer',
    categoryLabel: 'Product Category',
    bundleSingular: 'Order Template',
    bundlePlural: 'Saved Order Templates',
    customDemandLabel: 'Special Sourcing Request',
    dispatchLabel: 'Van Delivery',
    ledgerLabel: 'Account Ledger & Khata',
  },
  AUTO_PARTS: {
    verticalId: 'AUTO_PARTS',
    verticalLabel: 'Auto Parts & Workshop Distribution',
    portalTitle: 'Partner & Workshop Portal',
    customerEntityLabel: 'Workshop / Buyer',
    itemSingular: 'Part',
    itemPlural: 'Parts',
    catalogueTitle: 'Parts Catalogue & Compatibility',
    primaryCodeLabel: 'Part Number',
    secondaryCodeLabel: 'OEM / Cross-Ref Code',
    compatibilityLabel: 'Model / Fitment',
    brandLabel: 'Brand / Make',
    categoryLabel: 'Category',
    bundleSingular: 'Service Kit',
    bundlePlural: 'Saved Service Kits',
    customDemandLabel: 'Special Arrange Request',
    dispatchLabel: 'Van Delivery',
    ledgerLabel: 'Account Ledger & Khata',
  },
  PHARMA_HEALTH: {
    verticalId: 'PHARMA_HEALTH',
    verticalLabel: 'Pharmaceutical & Medical Distribution',
    portalTitle: 'Pharmacy & Clinic Ordering Portal',
    customerEntityLabel: 'Pharmacy / Clinic',
    itemSingular: 'Medicine / Item',
    itemPlural: 'Medicines & Supplies',
    catalogueTitle: 'Formulary & Medical Catalogue',
    primaryCodeLabel: 'Drug / Item Code',
    secondaryCodeLabel: 'Generic / Reg Code',
    compatibilityLabel: 'Indication / Dosage Spec',
    brandLabel: 'Manufacturer / Lab',
    categoryLabel: 'Therapeutic Class',
    bundleSingular: 'Clinical Kit',
    bundlePlural: 'Saved Clinical Lists',
    customDemandLabel: 'Special Cold-Chain / Arrange Request',
    dispatchLabel: 'Supply Van Dispatch',
    ledgerLabel: 'Pharmacy Ledger & Khata',
  },
  ELECTRONICS_TECH: {
    verticalId: 'ELECTRONICS_TECH',
    verticalLabel: 'Electronics, Solar & Appliances',
    portalTitle: 'Dealer & Installer B2B Portal',
    customerEntityLabel: 'Authorized Dealer',
    itemSingular: 'Product / Unit',
    itemPlural: 'Products & Units',
    catalogueTitle: 'Equipment & Component Catalogue',
    primaryCodeLabel: 'Model / SKU',
    secondaryCodeLabel: 'Mfr Serial / Part #',
    compatibilityLabel: 'System Compatibility / Spec',
    brandLabel: 'Brand / OEM',
    categoryLabel: 'Product Line',
    bundleSingular: 'Installation Bundle',
    bundlePlural: 'Saved Installation Bundles',
    customDemandLabel: 'Backorder / Special Import Request',
    dispatchLabel: 'Courier / Fleet Dispatch',
    ledgerLabel: 'Dealer Ledger & Statements',
  },
  FMCG_GROCERY: {
    verticalId: 'FMCG_GROCERY',
    verticalLabel: 'FMCG, Food & Retail Distribution',
    portalTitle: 'Retailer & Mart Replenishment Portal',
    customerEntityLabel: 'Retailer / Mart',
    itemSingular: 'SKU / Pack',
    itemPlural: 'SKUs & Packs',
    catalogueTitle: 'Wholesale Assortment & Master Cartons',
    primaryCodeLabel: 'SKU / Barcode',
    secondaryCodeLabel: 'EAN / Carton Code',
    compatibilityLabel: 'Shelf / Variant Line',
    brandLabel: 'Brand / Principal',
    categoryLabel: 'Aisle / Category',
    bundleSingular: 'Replenishment List',
    bundlePlural: 'Saved Replenishment Lists',
    customDemandLabel: 'New Line / Special Stock Request',
    dispatchLabel: 'Van Delivery',
    ledgerLabel: 'Retailer Khata & Invoices',
  },
  HARDWARE_INDUSTRIAL: {
    verticalId: 'HARDWARE_INDUSTRIAL',
    verticalLabel: 'Hardware, Sanitary & Building Materials',
    portalTitle: 'Contractor & Trade Partner Portal',
    customerEntityLabel: 'Trade Partner / Contractor',
    itemSingular: 'Material / Item',
    itemPlural: 'Materials & Items',
    catalogueTitle: 'Trade Catalogue & Technical Specs',
    primaryCodeLabel: 'Item / Spec Code',
    secondaryCodeLabel: 'Standard / DIN Code',
    compatibilityLabel: 'Grade / Application Spec',
    brandLabel: 'Manufacturer',
    categoryLabel: 'Trade Category',
    bundleSingular: 'BOQ Kit',
    bundlePlural: 'Saved Project BOQ Lists',
    customDemandLabel: 'Custom Fabrication / Special Order',
    dispatchLabel: 'Site / Fleet Dispatch',
    ledgerLabel: 'Trade Account Ledger',
  },
};

export const DEFAULT_BUSINESS_TERMINOLOGY: BusinessTerminologyConfig =
  BUSINESS_VERTICAL_PRESETS.GENERAL_WHOLESALE;

export type FontFamilyPreset = 'inter_jakarta' | 'ibm_plex' | 'roboto_noto' | 'jetbrains_mix';
export type FontWeightScale = 'regular' | 'medium' | 'semibold';
export type UiDensityMode = 'compact' | 'comfortable' | 'spacious';
export type LayoutSpacingMode = 'tight' | 'normal' | 'relaxed';

export interface AppearancePolicyConfig {
  defaultFontPreset: FontFamilyPreset;
  defaultFontWeight: FontWeightScale;
  defaultDensity: UiDensityMode;
  defaultSpacing: LayoutSpacingMode;
  allowUserOverrides: boolean;
  overrideAllowedRoles: UserRole[];
  typographyStudio?: import('./typographyStudio.ts').TypographyStudioConfig;
}

export interface TableWidgetPolicyConfig {
  enableExpandableRows: boolean;
  enableRowActivityWidgets: boolean;
  enableStickyHeaders: boolean;
  enableColumnPinning: boolean;
  allowedRoles: UserRole[];
}

export interface OnboardingPolicyConfig {
  enablePostLoginWizard: boolean;
  requireTwoFactorSetupForAdmin: boolean;
  allowSkipOptionalSteps: boolean;
}

export interface SecurityTelemetryEvent {
  id: string;
  timestamp: string;
  eventType: 'REGISTER' | 'LOGIN' | 'OTP_VERIFY' | 'TOTP_ENABLE' | 'DEVICE_APPROVAL' | 'DEVICE_BLOCK';
  userId?: string;
  userEmail: string;
  userName?: string;
  role?: UserRole;
  userAgent: string;
  platform: string;
  screenResolution: string;
  timezone: string;
  language: string;
  deviceAlias?: string;
  outcome: 'SUCCESS' | 'FLAGGED' | 'BLOCKED';
}

export interface SystemSettings {
  companyName: string;
  tradingNameUr: string;
  ntnNumber: string;
  strnNumber: string;
  fbrPosMode: 'LIVE_PRODUCTION' | 'SANDBOX' | 'OFFLINE_QUEUE';
  fbrAutoRetryMinutes: number;
  defaultCurrency: 'PKR';
  gstRatePct: number;
  invoiceRoundingRule: 'NEAREST_1' | 'NEAREST_5' | 'EXACT';
  invoicePrefix: string;
  poPrefix: string;
  demandPrefix: string;
  defaultPriceLevel: PriceLevel;
  maxCashierDiscountPct: number;
  managerApprovalThresholdRs: number;
  threeWayMatchTolerancePct: number;
  allowNegativeStock: boolean;
  fefoBatchEnforcement: boolean;
  thermalPaperWidth: '80MM' | '58MM';
  autoPrintPosReceipt: boolean;
  whatsappAutoDispatch: boolean;
  lowStockAlertThresholdPct: number;
  backupSchedule: 'DAILY_2300' | 'HOURLY_INCREMENTAL' | 'MANUAL';
  integrations: IntegrationConfig[];
  apiKeys: ApiKeyEntry[];
  webhooks: WebhookEndpoint[];
  automationRules: Array<{
    id: string;
    name: string;
    trigger: string;
    action: string;
    enabled: boolean;
  }>;
  saasDomain?: {
    subdomain: string;
    customDomain: string;
    dnsStatus: 'CONNECTED' | 'VERIFYING' | 'PENDING';
    sslActive: boolean;
  };
  terminology?: BusinessTerminologyConfig;
  printPolicy?: PrintPolicyConfig;
  appearancePolicy?: AppearancePolicyConfig;
  tableWidgetPolicy?: TableWidgetPolicyConfig;
  onboardingPolicy?: OnboardingPolicyConfig;
  platformModulePolicy?: PlatformModulePolicyConfig;
  dashboardWidgetPolicy?: DashboardWidgetPolicyConfig;
  roleOverrides?: Partial<Record<UserRole, RoleCapabilityOverride>>;
  deviceExperiencePolicy?: DeviceExperiencePolicyConfig;
  themeGovernance?: ThemeGovernancePolicyConfig;
  powerPanel?: OwnerPowerPanelState;
}

export interface PrintPolicyConfig {
  showBusinessName?: boolean;
  customBusinessName?: string;
  showBranchAddress?: boolean;
  showBranchPhone?: boolean;
  showCompanyLogo: boolean;
  showUrduHeader: boolean;
  showNtnStrn: boolean;
  showFbrQrCode: boolean;
  showBarcode: boolean;
  showTaxBreakdown: boolean;
  showCustomerAgeingOnInvoice: boolean;
  showCostPriceOrMargin: boolean;
  showPartSku: boolean;
  showPartOem: boolean;
  showUomPackBreakdown: boolean;
  showDriverPhoneOnDeliveryNote: boolean;
  showSignatureBlocks?: boolean;
  showWatermark: boolean;
  headerAlignment?: 'left' | 'center' | 'right';
  fontScale?: 'compact' | 'standard' | 'large';
  customerCopyWatermarkText: string;
  footerDisclaimer: string;
}

export interface ApprovalRequest {
  id: string;
  requestNo: string;
  kind: 'CREDIT_OVERRIDE' | 'DISCOUNT_OVERRIDE' | 'PO_HIGH_VALUE' | 'EXPENSE_CLAIM' | 'STOCK_WRITE_OFF' | 'AI_DRAFT';
  title: string;
  requestedBy: string;
  customerId?: string;
  docRef?: string;
  amountRs: number;
  reason: string;
  createdAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  decidedBy?: string;
  decidedAt?: string;
}

export interface MarketplaceChannel {
  id: string;
  channel: 'DARAZ_MALL' | 'SHOPIFY_PK' | 'WOOCOMMERCE' | 'PAKWHEELS_STORE';
  storeName: string;
  status: 'SYNCED' | 'SYNCING' | 'PAUSED';
  lastSyncAt: string;
  listedSkus: number;
  pendingOrders: number;
  monthRevenueRs: number;
  autoSyncStock: boolean;
}

export interface EmployeeShift {
  id: string;
  staffCode: string;
  name: string;
  role: UserRole;
  branchId: string;
  phone: string;
  shiftStatus: 'CLOCKED_IN' | 'ON_ROUTE' | 'OFF_DUTY';
  clockInAt?: string;
  monthlyTargetRs: number;
  achievedSalesRs: number;
  commissionRatePct: number;
  commissionSettledRs: number;
}

export interface WorkshopJobCard {
  id: string;
  jobNo: string;
  createdAt: string;
  vehiclePlate: string;
  vehicleModel: string;
  customerId: string;
  customerName: string;
  mechanicName: string;
  bayNumber: string;
  status: 'CHECKED_IN' | 'IN_SERVICE' | 'QUALITY_CHECK' | 'INVOICED';
  partsUsed: Array<{productId: string; sku: string; name: string; qty: number; uom: UomCode; unitPrice: number}>;
  laborFeeRs: number;
  totalEstimateRs: number;
  notes?: string;
}

export type QuickViewTarget =
  | {kind: 'PRODUCT'; id: string; label?: string}
  | {kind: 'CUSTOMER'; id: string; label?: string}
  | {kind: 'VENDOR'; id: string; label?: string}
  | {kind: 'SALES_ORDER'; id: string; label?: string}
  | {kind: 'INVOICE'; id: string; label?: string}
  | {kind: 'PURCHASE_ORDER'; id: string; label?: string}
  | {kind: 'GRN'; id: string; label?: string}
  | {kind: 'DEMAND'; id: string; label?: string}
  | {kind: 'RETURN'; id: string; label?: string}
  | {kind: 'WAREHOUSE'; id: string; label?: string};

export interface ErpStateSnapshot {
  version: number;
  lastSyncedAt: string;
  writerAuthority: WriterAuthority;
  writerEpoch: number;
  isOfflineSimulated: boolean;
  activeBranchId: string;
  activeWarehouseId: string;
  branches: Branch[];
  warehouses: Warehouse[];
  products: Product[];
  stockBalances: StockBalance[];
  movements: StockMovement[];
  customers: Customer[];
  suppliers: Supplier[];
  invoices: Invoice[];
  heldBills: HeldBill[];
  demands: CustomerDemand[];
  purchaseOrders: PurchaseOrder[];
  salesOrders: SalesOrder[];
  quotations: Quotation[];
  salesReturns: SalesReturn[];
  warrantyClaims: WarrantyClaim[];
  expenses: BusinessExpense[];
  coaAccounts: CoaAccount[];
  journalEntries: JournalEntry[];
  bankStatementLines: BankStatementLine[];
  leads: CrmLead[];
  campaigns: PromoCampaign[];
  notifications: ErpNotification[];
  printTemplates: PrintTemplate[];
  devices: RegisteredDevice[];
  docIntakeDrafts: DocIntakeDraft[];
  savedWorkspaces: SavedWorkspace[];
  fieldVisibility: FieldVisibilityPolicy;
  fieldVisits: FieldVisit[];
  consignment: ConsignmentLine[];
  deliveryStops: DeliveryStop[];
  cashSession: CashSession;
  supportThreads: SupportThread[];
  shopLists: ShopSavedList[];
  outbox: OutboxOperation[];
  auditLogs: AuditLogEntry[];
  settings: SystemSettings;
  approvals: ApprovalRequest[];
  channels: MarketplaceChannel[];
  staffShifts: EmployeeShift[];
  workshopJobs: WorkshopJobCard[];
  lockPolicy: LockPolicyConfig;
  staffAccounts: StaffAccount[];
  activeSessions: ActiveTerminalSession[];
  // v3.2-SOT Modules
  vendorProfiles: VendorProfile[];
  vendorPermissions: VendorPermissionRule[];
  vendorOwnerships: VendorInventoryOwnership[];
  vendorSettlements: VendorSettlement[];
  rmaCases: RmaReturnCase[];
  abandonedCarts: AbandonedCartSequence[];
  workflows: WorkflowDefinition[];
  slaPolicies: SlaPolicy[];
  slaBreaches: SlaBreachEvent[];
  aiGovernanceRules: AiGovernanceRule[];
  aiAuditLogs: AiAuditLogItem[];
  currencyRates: CurrencyRateEntry[];
  saasPlan: SaasPlanConfig;
  customDomains: CustomDomainHealth[];
  whiteLabel: WhiteLabelBrandingConfig;
  translationReviewQueue: TranslationReviewItem[];
  // Extended real-CRUD records (optional for backward-compatible IndexedDB hydration)
  purchaseMatches?: PurchaseInvoiceMatch[];
  purchaseReturns?: PurchaseReturn[];
  personalTasks?: PersonalWorkTask[];
  securityTelemetry?: SecurityTelemetryEvent[];
  onboardingCompletedUserIds?: string[];
  activeTenantId?: string;
  tenants?: TenantRecord[];
  customExperienceThemes?: Array<{
    id: string;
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
    recommendedSkinId: string;
    defaultEntryRoute: string;
  }>;
}

export interface PurchaseInvoiceMatch {
  id: string;
  matchNo: string;
  poId: string;
  poNo: string;
  supplierId: string;
  supplierName: string;
  supplierBillNo: string;
  poTotalRs: number;
  grnReceivedRs: number;
  billedAmountRs: number;
  varianceRs: number;
  variancePct: number;
  status: 'MATCHED' | 'VARIANCE_HOLD';
  matchedAt: string;
  matchedBy: string;
  notes?: string;
}

export interface PurchaseReturn {
  id: string;
  debitNoteNo: string;
  createdAt: string;
  poId?: string;
  poNo?: string;
  supplierId: string;
  supplierName: string;
  productId: string;
  productName: string;
  qty: number;
  unitCostRs: number;
  totalDebitRs: number;
  reason: string;
  status: 'POSTED' | 'DRAFT';
}

export interface PersonalWorkTask {
  id: string;
  title: string;
  dueLabel: string;
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  targetHash: string;
  completed: boolean;
  createdAt: string;
}

export type RmaConditionGrade = 'A_MINT' | 'B_OPEN_BOX' | 'C_REFURBISH' | 'D_DAMAGED';
export type RmaDisposition = 'RESTOCK' | 'REFURBISH' | 'QUARANTINE' | 'DESTROY' | 'RETURN_TO_VENDOR';

export interface RmaReturnCase {
  id: string;
  rmaNo: string;
  createdAt: string;
  sourceChannel: 'SHOP' | 'POS' | 'FIELD';
  customerId: string;
  customerName: string;
  invoiceNo: string;
  productId: string;
  productName: string;
  sku: string;
  qty: number;
  unitPriceRs: number;
  reason: string;
  conditionGrade: RmaConditionGrade;
  disposition: RmaDisposition;
  restockFeePct: number;
  refundAmountRs: number;
  returnLabelRef: string;
  photoAttached: boolean;
  status: 'REQUESTED' | 'INSPECTING' | 'APPROVED' | 'COMPLETED' | 'REJECTED';
  resolutionNotes?: string;
}

export interface AbandonedCartSequence {
  id: string;
  cartNo: string;
  customerId: string;
  customerName: string;
  phone: string;
  channel: 'SHOP' | 'WHATSAPP' | 'FIELD_DRAFT';
  itemsSummary: string;
  itemCount: number;
  cartValueRs: number;
  abandonedAt: string;
  sequenceStep: 1 | 2 | 3;
  aiDraftMessage: string;
  status: 'OPEN' | 'REMINDED' | 'RECOVERED' | 'EXPIRED';
}

export interface VendorProfile {
  id: string;
  vendorCode: string;
  businessName: string;
  city: string;
  kycStatus: 'VERIFIED' | 'PENDING_REVIEW' | 'SUSPENDED';
  tier: 'GOLD' | 'SILVER' | 'TRIAL';
  commissionPct: number;
  fulfilmentModel: 'VENDOR_DIRECT' | 'ERP_WAREHOUSE' | 'HYBRID_SPLIT';
  slaFillRatePct: number;
  dispatchSlaHours: number;
  activeSkus: number;
  gmvMonthRs: number;
  pendingPayoutRs: number;
  portalThemeAccent: string;
}

export interface VendorPermissionRule {
  vendorId: string;
  canEditPrice: boolean;
  canViewBuyerPhone: boolean;
  canDirectShip: boolean;
  canIssueRefunds: boolean;
  canExportPayoutCsv: boolean;
}

export interface VendorInventoryOwnership {
  id: string;
  sku: string;
  productName: string;
  vendorId: string;
  vendorName: string;
  physicalOwner: 'ERP_GODOWN' | 'VENDOR_DEPOT' | 'CONSIGNMENT_VAN';
  financialOwner: 'ERP_PURCHASED' | 'VENDOR_CONSIGNMENT';
  fulfilmentOwner: 'ERP_FLEET' | 'VENDOR_COURIER' | 'CUSTOMER_PICKUP';
  onHandQty: number;
  unitCostRs: number;
}

export interface VendorSettlement {
  id: string;
  settlementNo: string;
  vendorId: string;
  vendorName: string;
  periodLabel: string;
  grossSalesRs: number;
  commissionFeeRs: number;
  paymentGatewayFeeRs: number;
  fulfilmentHandlingFeeRs: number;
  packagingFeeRs: number;
  storageFeeRs: number;
  returnPenaltyRs: number;
  slaBreachPenaltyRs: number;
  whtTaxRs: number;
  promoCoShareRs: number;
  netPayableRs: number;
  effectiveTakeRatePct: number;
  status: 'DRAFT' | 'APPROVED' | 'PAID';
}

export interface WorkflowDefinition {
  id: string;
  code: string;
  name: string;
  triggerEvent: string;
  steps: Array<{id: string; label: string; kind: 'CONDITION' | 'APPROVAL' | 'ACTION' | 'NOTIFY'; target: string}>;
  enabled: boolean;
  runsToday: number;
  lastRunAt: string;
}

export interface SlaPolicy {
  id: string;
  name: string;
  targetSurface: string;
  metric: string;
  targetMinutes: number;
  escalateToRole: UserRole;
  enabled: boolean;
}

export interface SlaBreachEvent {
  id: string;
  policyId: string;
  policyName: string;
  recordRef: string;
  elapsedMinutes: number;
  targetMinutes: number;
  severity: 'WARNING' | 'BREACHED';
  status: 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED';
}

export type AiAutonomyLevel = 'SUGGEST_ONLY' | 'DRAFT_WITH_CONFIRM' | 'AUTO_LOW_RISK';

export interface AiGovernanceRule {
  id: string;
  taskClass: string;
  description: string;
  autonomy: AiAutonomyLevel;
  allowedRoles: UserRole[];
  dailyTokenCeiling: number;
  tokensUsedToday: number;
  enabled: boolean;
}

export interface AiAuditLogItem {
  id: string;
  timestamp: string;
  actor: string;
  taskClass: string;
  autonomy: AiAutonomyLevel;
  outcome: 'SUGGESTED' | 'CONFIRMED' | 'AUTO_EXECUTED' | 'BLOCKED';
  summary: string;
}

export interface CurrencyRateEntry {
  code: 'PKR' | 'USD' | 'CNY' | 'AED' | 'SAR';
  name: string;
  symbol: string;
  rateToPkr: number; // 1 unit = X PKR
  enabled: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface SaasPlanConfig {
  planId: 'STARTER' | 'GROWTH' | 'ENTERPRISE' | 'CUSTOM_OEM';
  planName: string;
  monthlyPriceUsd: number;
  maxBranches: number;
  maxStaffUsers: number;
  maxVendors: number;
  maxMonthlyOrders: number;
  aiTokensMonthly: number;
  customDomainAllowed: boolean;
  whiteLabelAllowed: boolean;
  customAddons: string[];
}

export interface CustomDomainHealth {
  id: string;
  domain: string;
  surface: SurfaceId;
  dnsVerified: boolean;
  sslStatus: 'ACTIVE' | 'RENEWING' | 'EXPIRED';
  sslExpiryDate: string;
  uptime30dPct: number;
  dnsRecords: Array<{type: 'CNAME' | 'TXT' | 'A'; host: string; value: string; status: 'OK' | 'PENDING'}>;
}

export interface WhiteLabelBrandingConfig {
  brandName: string;
  brandTagline: string;
  primaryColorOverride: string;
  pwaShortName: string;
  supportEmail: string;
  hidePoweredBy: boolean;
  customDomainEnabled: boolean;
}

export interface TranslationReviewItem {
  id: string;
  key: string;
  en: string;
  proposedUr: string;
  proposedRomanUr: string;
  submittedBy: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

/**
 * Strictly scoped external Shop Portal projection (SHOP_SURFACE_BOUNDARIES.md).
 * Contains ZERO costPrice, ZERO margin, ZERO supplier bank data, ZERO other customers.
 */
export interface ShopProductView {
  id: string;
  sku: string;
  partNumber: string;
  oemCode: string;
  name: string;
  nameUr: string;
  nameRomanUr: string;
  brand: string;
  category: string;
  baseUom: UomCode;
  uomOptions: ProductUomOption[];
  fitmentSummary: string;
  customerUnitPrice: number;
  retailPrice: number;
  taxRatePct: number;
  availability: AvailabilityTruth;
  availableQtyBase: number;
  incomingEta?: string;
  leadTimeDays: number;
  isFastMover?: boolean;
  imageUrl?: string;
  barcodes?: string[];
}

export interface CustomerPortalSnapshot {
  customer: {
    id: string;
    code: string;
    name: string;
    shopName: string;
    phone: string;
    city: string;
    priceLevel: PriceLevel;
    creditLimit: number;
    balance: number;
    availableCredit: number;
    creditBlocked: boolean;
    preferredLanguage: DisplayLanguageMode;
    ageing: CustomerAgeing;
    loyaltyPoints: number;
  };
  catalogue: ShopProductView[];
  orders: SalesOrder[];
  invoices: Array<{
    id: string;
    invoiceNo: string;
    createdAt: string;
    grandTotal: number;
    paidAmount: number;
    balanceDue: number;
    status: string;
  }>;
  lists: ShopSavedList[];
  threads: SupportThread[];
  demands: CustomerDemand[];
  buyItAgainProductIds: string[];
  lastOrderId?: string;
  nextDeliveryCutoffIso: string;
  cacheTimestampIso: string;
}
