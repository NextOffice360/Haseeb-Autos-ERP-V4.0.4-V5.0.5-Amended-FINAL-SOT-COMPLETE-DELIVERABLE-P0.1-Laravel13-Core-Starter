import type {
  AvailabilityTruth,
  Product,
  ProductBatch,
  StockBalance,
  StockMovement,
  StockMovementType,
  Warehouse,
} from './types.ts';

export interface ProductAvailabilitySummary {
  productId: string;
  onHandBase: number;
  reservedBase: number;
  availableBase: number;
  inTransitBase: number;
  incomingPoBase: number;
  truth: AvailabilityTruth;
  lowStock: boolean;
}

export function getProductAvailability(
  product: Product,
  balances: StockBalance[],
  warehouseId?: string,
): ProductAvailabilitySummary {
  const isAll = !warehouseId || warehouseId === 'ALL';
  const filtered = isAll
    ? balances.filter((b) => b.productId === product.id)
    : balances.filter((b) => b.productId === product.id && b.warehouseId === warehouseId);

  const onHandBase = filtered.reduce((acc, b) => acc + b.onHandBase, 0);
  const reservedBase = filtered.reduce((acc, b) => acc + b.reservedBase, 0);
  const inTransitBase = filtered.reduce((acc, b) => acc + b.inTransitBase, 0);
  const incomingPoBase = filtered.reduce((acc, b) => acc + b.incomingPoBase, 0);
  const availableBase = Math.max(0, onHandBase - reservedBase);

  let truth: AvailabilityTruth = 'NOT_AVAILABLE';
  if (availableBase > 0) {
    truth = 'IN_STOCK';
  } else if (incomingPoBase > 0 || inTransitBase > 0) {
    truth = 'ON_ORDER';
  }

  return {
    productId: product.id,
    onHandBase,
    reservedBase,
    availableBase,
    inTransitBase,
    incomingPoBase,
    truth,
    lowStock: availableBase <= product.reorderLevelBase,
  };
}

export function computeTransferBaseQty(qty: number, factorToBase: number): number {
  const safeQty = Math.max(0, Number(qty) || 0);
  const safeFactor = Math.max(1, Number(factorToBase) || 1);
  return Math.round(safeQty * safeFactor);
}

export function validateStockTransferDraft(params: {
  product: Product | undefined;
  balances: StockBalance[];
  fromWh: string;
  toWh: string;
  qty: number;
  uomFactor: number;
  reason: string;
}): {
  valid: boolean;
  qtyBase: number;
  sourceAvailableBase: number;
  destAvailableBase: number;
  error: string | null;
} {
  const {product, balances, fromWh, toWh, qty, uomFactor, reason} = params;
  const qtyBase = computeTransferBaseQty(qty, uomFactor);
  if (!product) {
    return {valid: false, qtyBase, sourceAvailableBase: 0, destAvailableBase: 0, error: 'Select a valid SKU.'};
  }
  const sourceAvail = getProductAvailability(product, balances, fromWh).availableBase;
  const destAvail = getProductAvailability(product, balances, toWh).availableBase;

  if (!fromWh || !toWh || fromWh === toWh) {
    return {
      valid: false,
      qtyBase,
      sourceAvailableBase: sourceAvail,
      destAvailableBase: destAvail,
      error: 'Source and destination warehouses must be different.',
    };
  }
  if (qty <= 0 || qtyBase <= 0) {
    return {
      valid: false,
      qtyBase,
      sourceAvailableBase: sourceAvail,
      destAvailableBase: destAvail,
      error: 'Transfer quantity must be at least 1.',
    };
  }
  if (qtyBase > sourceAvail) {
    return {
      valid: false,
      qtyBase,
      sourceAvailableBase: sourceAvail,
      destAvailableBase: destAvail,
      error: `Requested ${qtyBase} ${product.baseUom} exceeds available source stock (${sourceAvail} ${product.baseUom}).`,
    };
  }
  if (!reason.trim()) {
    return {
      valid: false,
      qtyBase,
      sourceAvailableBase: sourceAvail,
      destAvailableBase: destAvail,
      error: 'Enter a transfer note or dispatch slip reference.',
    };
  }
  return {
    valid: true,
    qtyBase,
    sourceAvailableBase: sourceAvail,
    destAvailableBase: destAvail,
    error: null,
  };
}

export function getMultiWarehouseAvailability(
  product: Product,
  warehouses: Warehouse[],
  balances: StockBalance[],
  selectedWarehouseId: string | 'ALL',
): {
  summary: ProductAvailabilitySummary;
  perWarehouse: Array<{
    warehouse: Warehouse;
    binCode: string;
    onHandBase: number;
    reservedBase: number;
    availableBase: number;
    incomingPoBase: number;
  }>;
} {
  const summary = getProductAvailability(
    product,
    balances,
    selectedWarehouseId === 'ALL' ? undefined : selectedWarehouseId,
  );
  const perWarehouse = warehouses.map((wh) => {
    const b = balances.find((row) => row.productId === product.id && row.warehouseId === wh.id);
    const onHandBase = b?.onHandBase ?? 0;
    const reservedBase = b?.reservedBase ?? 0;
    return {
      warehouse: wh,
      binCode: b?.binCode ?? wh.bins[0] ?? 'UNASSIGNED',
      onHandBase,
      reservedBase,
      availableBase: Math.max(0, onHandBase - reservedBase),
      incomingPoBase: b?.incomingPoBase ?? 0,
    };
  });
  return {summary, perWarehouse};
}

export function applyStockMutation(params: {
  balances: StockBalance[];
  movements: StockMovement[];
  productId: string;
  warehouseId: string;
  binCode?: string;
  qtyDeltaBase: number;
  type: StockMovementType;
  sourceDocNo: string;
  actorName: string;
  reason: string;
}): {balances: StockBalance[]; movement: StockMovement} {
  const {
    balances,
    productId,
    warehouseId,
    binCode = 'BIN-MAIN',
    qtyDeltaBase,
    type,
    sourceDocNo,
    actorName,
    reason,
  } = params;

  let found = false;
  let newBalance = 0;

  const nextBalances = balances.map((b) => {
    if (b.productId === productId && b.warehouseId === warehouseId) {
      found = true;
      const updatedOnHand = Math.max(0, b.onHandBase + qtyDeltaBase);
      newBalance = updatedOnHand;
      return {
        ...b,
        onHandBase: updatedOnHand,
        incomingPoBase:
          type === 'GRN_IN' ? Math.max(0, b.incomingPoBase - Math.max(0, qtyDeltaBase)) : b.incomingPoBase,
      };
    }
    return b;
  });

  if (!found) {
    newBalance = Math.max(0, qtyDeltaBase);
    nextBalances.push({
      productId,
      warehouseId,
      binCode,
      onHandBase: newBalance,
      reservedBase: 0,
      inTransitBase: 0,
      incomingPoBase: 0,
    });
  }

  const movement: StockMovement = {
    id: `mov-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    productId,
    warehouseId,
    type,
    qtyDeltaBase,
    runningBalanceBase: newBalance,
    sourceDocNo,
    actorName,
    reason,
  };

  return {balances: nextBalances, movement};
}

export function sortBatchesFEFO(batches: ProductBatch[]): ProductBatch[] {
  return [...batches].sort((a, b) => {
    if (!a.expiryDate && !b.expiryDate) return 0;
    if (!a.expiryDate) return 1;
    if (!b.expiryDate) return -1;
    return a.expiryDate.localeCompare(b.expiryDate);
  });
}

