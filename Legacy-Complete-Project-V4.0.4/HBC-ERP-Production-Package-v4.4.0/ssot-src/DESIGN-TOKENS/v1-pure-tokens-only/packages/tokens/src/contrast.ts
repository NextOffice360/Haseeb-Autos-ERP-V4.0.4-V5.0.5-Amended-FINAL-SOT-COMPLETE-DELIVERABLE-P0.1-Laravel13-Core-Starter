import type {ThemePack} from './types.ts';

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  return null;
}

function relativeLuminance(rgb: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const [r, g, b] = rgb.map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const fg = parseHexRgb(foregroundHex);
  const bg = parseHexRgb(backgroundHex);
  if (!fg || !bg) return 0;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}

export interface ThemeContrastAudit {
  packId: string;
  lightInkOnCanvas: number;
  lightInkOnCard: number;
  lightPrimaryContrast: number;
  darkInkOnCanvas: number;
  darkInkOnCard: number;
  darkPrimaryContrast: number;
  passesWcagAA: boolean;
}

export function auditThemeContrast(pack: ThemePack): ThemeContrastAudit {
  const lightInkOnCanvas = getContrastRatio(pack.light.ink, pack.light.canvas);
  const lightInkOnCard = getContrastRatio(pack.light.ink, pack.light.card);
  const lightPrimaryContrast = getContrastRatio(pack.light.primaryInk, pack.light.primary);
  const darkInkOnCanvas = getContrastRatio(pack.dark.ink, pack.dark.canvas);
  const darkInkOnCard = getContrastRatio(pack.dark.ink, pack.dark.card);
  const darkPrimaryContrast = getContrastRatio(pack.dark.primaryInk, pack.dark.primary);

  const passesWcagAA =
    lightInkOnCanvas >= 4.5 &&
    lightInkOnCard >= 4.5 &&
    lightPrimaryContrast >= 4.5 &&
    darkInkOnCanvas >= 4.5 &&
    darkInkOnCard >= 4.5 &&
    darkPrimaryContrast >= 4.5;

  return {
    packId: pack.id,
    lightInkOnCanvas,
    lightInkOnCard,
    lightPrimaryContrast,
    darkInkOnCanvas,
    darkInkOnCard,
    darkPrimaryContrast,
    passesWcagAA,
  };
}
