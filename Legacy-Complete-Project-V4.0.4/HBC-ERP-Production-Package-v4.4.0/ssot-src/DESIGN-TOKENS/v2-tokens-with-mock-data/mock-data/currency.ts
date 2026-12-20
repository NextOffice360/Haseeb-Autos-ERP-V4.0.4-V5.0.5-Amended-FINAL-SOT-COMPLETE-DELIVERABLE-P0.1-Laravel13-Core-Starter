export type DisplayCurrencyCode = 'PKR' | 'USD' | 'CNY';
export type CurrencyCode = DisplayCurrencyCode;

export interface CurrencyConfig {
  code: DisplayCurrencyCode;
  label: string;
  symbol: string;
  pkrPerUnit: number;
  rateFromPkr: number;
  decimals: number;
}

// Reference commercial exchange rates for import/export spares (PKR base)
export const CURRENCY_CONFIGS: Record<DisplayCurrencyCode, CurrencyConfig> = {
  PKR: {code: 'PKR', label: 'Pakistani Rupee', symbol: 'Rs', pkrPerUnit: 1, rateFromPkr: 1, decimals: 0},
  USD: {code: 'USD', label: 'US Dollar', symbol: '$', pkrPerUnit: 278.5, rateFromPkr: 1 / 278.5, decimals: 2},
  CNY: {code: 'CNY', label: 'Chinese Yuan', symbol: '¥', pkrPerUnit: 38.6, rateFromPkr: 1 / 38.6, decimals: 2},
};

export function convertFromPkr(amountPkr: number, targetCurrency: DisplayCurrencyCode): number {
  const cfg = CURRENCY_CONFIGS[targetCurrency] ?? CURRENCY_CONFIGS.PKR;
  const converted = amountPkr * cfg.rateFromPkr;
  const factor = Math.pow(10, cfg.decimals);
  return Math.round(converted * factor) / factor;
}

export function formatMoney(amountPkr: number, currency: DisplayCurrencyCode = 'PKR'): string {
  const cfg = CURRENCY_CONFIGS[currency] ?? CURRENCY_CONFIGS.PKR;
  const val = convertFromPkr(amountPkr, currency);
  if (currency === 'PKR') {
    return `Rs ${Math.round(val).toLocaleString('en-PK')}`;
  }
  return `${cfg.symbol}${val.toLocaleString('en-US', {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  })}`;
}

export interface GeoPoint {
  id: string;
  label: string;
  lat: number;
  lng: number;
}

export function haversineKm(a: {lat: number; lng: number}, b: {lat: number; lng: number}): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function computeGeoCenter(points: Array<{lat?: number; lng?: number}>): {lat: number; lng: number} {
  const valid = points.filter(
    (p): p is {lat: number; lng: number} =>
      typeof p.lat === 'number' && Number.isFinite(p.lat) && typeof p.lng === 'number' && Number.isFinite(p.lng),
  );
  if (valid.length === 0) {
    // Mian Channun Auto Market default focal center
    return {lat: 30.4398, lng: 72.3544};
  }
  const sum = valid.reduce((acc, pt) => ({lat: acc.lat + pt.lat, lng: acc.lng + pt.lng}), {lat: 0, lng: 0});
  return {
    lat: Math.round((sum.lat / valid.length) * 1e6) / 1e6,
    lng: Math.round((sum.lng / valid.length) * 1e6) / 1e6,
  };
}

export function orderStopsNearestNeighbor<T extends {lat?: number; lng?: number}>(
  origin: {lat: number; lng: number},
  stops: T[],
): T[] {
  const withCoords = stops.filter((s) => typeof s.lat === 'number' && typeof s.lng === 'number');
  const withoutCoords = stops.filter((s) => typeof s.lat !== 'number' || typeof s.lng !== 'number');
  const remaining = [...withCoords];
  const ordered: T[] = [];
  let cursor = origin;
  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const dist = haversineKm(cursor, {lat: remaining[i].lat!, lng: remaining[i].lng!});
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    const [picked] = remaining.splice(bestIdx, 1);
    ordered.push(picked);
    cursor = {lat: picked.lat!, lng: picked.lng!};
  }
  return [...ordered, ...withoutCoords];
}
