import type {
  Customer,
  PricedLineResult,
  PriceTraceStep,
  Product,
  UomCode,
} from './types.ts';

export interface PriceLineInput {
  product: Product;
  customer: Customer;
  uom: UomCode;
  qty: number;
  variantId?: string;
  manualDiscountPct?: number;
  channel?: 'POS' | 'FIELD' | 'SHOP' | 'MAIN_ERP';
  promoDiscountPct?: number;
}

/**
 * Fixed 8-step deterministic pricing engine (PRD-01 §7.22):
 * 1. Base / UoM factor lookup
 * 2. Customer Contract Override
 * 3. Customer Price Level / Tier (Walk-in / Wholesale / VIP / Fleet)
 * 4. Volume Break (pack / >=10 base units 3%, >=25 base units 5%)
 * 5. Active Promotion
 * 6. Channel Adjustment (Shop portal 1% digital self-order incentive if wholesale/VIP)
 * 7. Manual Counter Discount
 * 8. Tax Calculation & Line Subtotal (rounding deferred to invoice document level)
 */
export function calculateLinePrice(input: PriceLineInput): PricedLineResult {
  const {product, customer, uom, qty, variantId, manualDiscountPct = 0, channel = 'POS', promoDiscountPct = 0} = input;
  const safeQty = Math.max(0, qty);
  const uomOption = product.uomOptions.find((u) => u.uom === uom) ?? {
    uom: product.baseUom,
    label: product.baseUom,
    factorToBase: 1,
  };
  const variant = variantId ? product.variants.find((v) => v.id === variantId) : undefined;
  const variantDelta = variant?.priceDelta ?? 0;

  const trace: PriceTraceStep[] = [];
  const baseQtyEquivalent = safeQty * uomOption.factorToBase;

  // Step 1: Base Retail price scaled to UoM
  let workingUnitPrice = (product.retailPrice + variantDelta) * uomOption.factorToBase;
  trace.push({
    step: 1,
    rule: 'BASE_UOM',
    description: `Base retail ${(product.retailPrice + variantDelta).toLocaleString()} × ${uomOption.factorToBase} (${uom})`,
    unitPriceAfter: round2(workingUnitPrice),
  });

  // Step 2: Contract Override
  const contractBase = customer.contractPrices?.[product.id];
  if (contractBase !== undefined) {
    workingUnitPrice = (contractBase + variantDelta) * uomOption.factorToBase;
    trace.push({
      step: 2,
      rule: 'CONTRACT',
      description: `Customer contract price ${contractBase} / ${product.baseUom}`,
      unitPriceAfter: round2(workingUnitPrice),
    });
  } else {
    // Step 3: Tier Price (Walk-in / Wholesale / VIP)
    let tierBase = product.retailPrice;
    if (customer.priceLevel === 'WHOLESALE') tierBase = product.wholesalePrice;
    if (customer.priceLevel === 'VIP_WORKSHOP' || customer.priceLevel === 'FLEET_CONTRACT') {
      tierBase = product.vipPrice;
    }
    const packOverride =
      customer.priceLevel !== 'WALK_IN' && uomOption.priceOverride !== undefined
        ? uomOption.priceOverride + variantDelta * uomOption.factorToBase
        : (tierBase + variantDelta) * uomOption.factorToBase;

    workingUnitPrice = packOverride;
    trace.push({
      step: 3,
      rule: `TIER_${customer.priceLevel}`,
      description:
        uomOption.priceOverride !== undefined && customer.priceLevel !== 'WALK_IN'
          ? `Pack price (${uom}) for ${customer.priceLevel}`
          : `Tier ${customer.priceLevel} rate (${tierBase}/${product.baseUom})`,
      unitPriceAfter: round2(workingUnitPrice),
    });
  }

  // Step 4: Volume Break
  if (baseQtyEquivalent >= 25) {
    workingUnitPrice *= 0.95;
    trace.push({
      step: 4,
      rule: 'VOLUME_25',
      description: 'Volume tier >=25 base units (-5%)',
      unitPriceAfter: round2(workingUnitPrice),
    });
  } else if (baseQtyEquivalent >= 10) {
    workingUnitPrice *= 0.97;
    trace.push({
      step: 4,
      rule: 'VOLUME_10',
      description: 'Volume tier >=10 base units (-3%)',
      unitPriceAfter: round2(workingUnitPrice),
    });
  }

  // Step 5: Promotion
  if (promoDiscountPct > 0) {
    workingUnitPrice *= 1 - promoDiscountPct / 100;
    trace.push({
      step: 5,
      rule: 'PROMO',
      description: `Active campaign discount (-${promoDiscountPct}%)`,
      unitPriceAfter: round2(workingUnitPrice),
    });
  }

  // Step 6: Channel Rule
  if (channel === 'SHOP' && customer.priceLevel !== 'WALK_IN') {
    workingUnitPrice *= 0.99;
    trace.push({
      step: 6,
      rule: 'CHANNEL_SHOP',
      description: 'Self-service Shop Portal incentive (-1%)',
      unitPriceAfter: round2(workingUnitPrice),
    });
  }

  // Step 7: Manual Discount (applied cleanly)
  const priceBeforeManual = workingUnitPrice;
  const clampedManualPct = Math.max(0, Math.min(35, manualDiscountPct));
  const discountPerUnit = priceBeforeManual * (clampedManualPct / 100);
  if (clampedManualPct > 0) {
    workingUnitPrice = priceBeforeManual - discountPerUnit;
    trace.push({
      step: 7,
      rule: 'MANUAL_DISC',
      description: `Counter discount (-${clampedManualPct}%)`,
      unitPriceAfter: round2(workingUnitPrice),
    });
  }

  // Step 8: Tax Calculation
  const unitPriceBeforeTax = round2(workingUnitPrice);
  const lineNet = round2(unitPriceBeforeTax * safeQty);
  const discountAmount = round2(discountPerUnit * safeQty);
  const taxAmount = round2(lineNet * (product.taxRatePct / 100));
  const lineTotal = round2(lineNet + taxAmount);
  const costEquivalent = round2(product.costPrice * baseQtyEquivalent);
  const marginAmount = round2(lineNet - costEquivalent);

  trace.push({
    step: 8,
    rule: 'TAX',
    description: `GST ${product.taxRatePct}% on net Rs ${lineNet.toLocaleString()}`,
    unitPriceAfter: round2(unitPriceBeforeTax * (1 + product.taxRatePct / 100)),
  });

  return {
    productId: product.id,
    uom,
    uomFactor: uomOption.factorToBase,
    qty: safeQty,
    baseQtyEquivalent,
    unitPriceBeforeTax,
    discountAmount,
    taxRatePct: product.taxRatePct,
    taxAmount,
    lineTotal,
    marginAmount,
    trace,
  };
}

export function calculateDocumentTotals(lines: PricedLineResult[]): {
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  roundingAdjustment: number;
  grandTotal: number;
} {
  const rawSubtotal = lines.reduce((acc, l) => acc + l.unitPriceBeforeTax * l.qty, 0);
  const discountTotal = round2(lines.reduce((acc, l) => acc + l.discountAmount, 0));
  const taxTotal = round2(lines.reduce((acc, l) => acc + l.taxAmount, 0));
  const exactTotal = rawSubtotal + taxTotal;
  // Round once at document level to nearest PKR (D-05 / PRD pricing rule)
  const grandTotal = Math.round(exactTotal);
  const roundingAdjustment = round2(grandTotal - exactTotal);
  return {
    subtotal: round2(rawSubtotal),
    discountTotal,
    taxTotal,
    roundingAdjustment,
    grandTotal,
  };
}

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
