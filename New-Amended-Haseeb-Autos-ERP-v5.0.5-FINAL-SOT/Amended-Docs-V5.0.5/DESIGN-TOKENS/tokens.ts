/**
 * Haseeb Autos ERP v5.0.4-FINAL-SOT — Unified Orthogonal Token Engine (Screen-Free)
 * Axis 1: 4 Structural Shells | Axis 2: 12 WCAG 2.2 AA Skins x Light/Dark | Axis 3: Affordance x Density
 */

export type HbcShellId = 'hbc-core-os' | 'hbc-classic-desk' | 'hbc-touch-flow' | 'hbc-focus-zen';
export type HbcSkinId =
  | 'hbc-core-slate' | 'hbc-auto-carbon' | 'hbc-bazaar-gold' | 'hbc-aurora-ai'
  | 'hbc-emerald-ledger' | 'hbc-industrial-steel' | 'hbc-midnight-pro' | 'hbc-minimal-paper'
  | 'hbc-atlas' | 'hbc-classic-pro' | 'hbc-bazaar' | 'hbc-aurora'
  | (string & {});
export type ColorMode = 'light' | 'dark' | 'system';
export type AffordanceProfile = 'guided' | 'hybrid' | 'power';
export type ViewDensity = 'compact' | 'standard' | 'expand-context';
export type DisplayLanguageMode = 'en' | 'ur' | 'en_ur_bilingual' | 'en_roman_ur';

export interface HbcPalette {
  bg: string; surface: string; surface2: string; border: string; borderSoft: string;
  text: string; textSecondary: string; muted: string;
  primary: string; primaryHover: string; onPrimary: string; accent: string;
  success: string; warning: string; danger: string; info: string;
}

export interface HbcShellDef {
  id: HbcShellId; name: string; legacyAlias: string; label: string;
  radiusCard: number; radiusControl: number; rowH: number; tap: number; railW: number;
  defaultDensity: 'compact' | 'standard' | 'comfortable';
}

export interface TypographyGuardConfig {
  desktopBodyPx: number;   // Hard-clamped >= 14px (D-99)
  mobileBodyPx: number;    // Hard-clamped >= 16px (D-99 / iOS zoom guard)
  tableCellPx: number;     // Hard-clamped >= 13px
  microDesktopPx: number;  // Hard-clamped >= 12px (AM-11)
  microMobilePx: number;   // Hard-clamped >= 13px
  urduScale: number;       // Default 1.12
  urduLineHeight: number;  // Default 2.15
}

export const HBC_SHELLS: readonly HbcShellDef[] = [
  {
    "id": "hbc-core-os",
    "name": "-HBC-Core-OS",
    "legacyAlias": "hbc-branded-enterprise",
    "label": "Core OS (Default Multi-Tab & Dockable)",
    "radiusCard": 12,
    "radiusControl": 10,
    "rowH": 42,
    "tap": 44,
    "railW": 240,
    "defaultDensity": "standard"
  },
  {
    "id": "hbc-classic-desk",
    "name": "-HBC-Classic-Desk",
    "legacyAlias": "enterprise-classic",
    "label": "Classic Desk (High-Density Counter & Accounting)",
    "radiusCard": 6,
    "radiusControl": 6,
    "rowH": 34,
    "tap": 36,
    "railW": 216,
    "defaultDensity": "compact"
  },
  {
    "id": "hbc-touch-flow",
    "name": "-HBC-Touch-Flow",
    "legacyAlias": "mobile-native-pwa",
    "label": "Touch Flow (Native Mobile / POS / Warehouse Floor)",
    "radiusCard": 16,
    "radiusControl": 12,
    "rowH": 54,
    "tap": 48,
    "railW": 256,
    "defaultDensity": "comfortable"
  },
  {
    "id": "hbc-focus-zen",
    "name": "-HBC-Focus-Zen",
    "legacyAlias": "nextgen-enterprise",
    "label": "Focus Zen (Executive Clean Analytics)",
    "radiusCard": 16,
    "radiusControl": 12,
    "rowH": 46,
    "tap": 44,
    "railW": 228,
    "defaultDensity": "standard"
  }
] as const;

export const DEFAULT_TYPOGRAPHY_GUARDS: TypographyGuardConfig = {
  desktopBodyPx: 14.5,
  mobileBodyPx: 16,
  tableCellPx: 13.5,
  microDesktopPx: 12,
  microMobilePx: 13,
  urduScale: 1.12,
  urduLineHeight: 2.15,
};

export function clampTypographyFloors(cfg: Partial<TypographyGuardConfig>): TypographyGuardConfig {
  return {
    desktopBodyPx: Math.max(14, Math.min(18, cfg.desktopBodyPx ?? DEFAULT_TYPOGRAPHY_GUARDS.desktopBodyPx)),
    mobileBodyPx: Math.max(16, Math.min(20, cfg.mobileBodyPx ?? DEFAULT_TYPOGRAPHY_GUARDS.mobileBodyPx)),
    tableCellPx: Math.max(13, Math.min(16, cfg.tableCellPx ?? DEFAULT_TYPOGRAPHY_GUARDS.tableCellPx)),
    microDesktopPx: Math.max(12, Math.min(14, cfg.microDesktopPx ?? DEFAULT_TYPOGRAPHY_GUARDS.microDesktopPx)),
    microMobilePx: Math.max(13, Math.min(15, cfg.microMobilePx ?? DEFAULT_TYPOGRAPHY_GUARDS.microMobilePx)),
    urduScale: Math.max(1.05, Math.min(1.3, cfg.urduScale ?? DEFAULT_TYPOGRAPHY_GUARDS.urduScale)),
    urduLineHeight: Math.max(1.9, Math.min(2.4, cfg.urduLineHeight ?? DEFAULT_TYPOGRAPHY_GUARDS.urduLineHeight)),
  };
}

export function hexToRgbTriplet(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function applyHbcTokensToDom(
  root: HTMLElement,
  opts: {
    shell: HbcShellDef;
    palette: HbcPalette;
    skinId: HbcSkinId;
    resolvedMode: 'light' | 'dark';
    affordance: AffordanceProfile;
    density: ViewDensity;
    direction: 'ltr' | 'rtl';
    typography?: Partial<TypographyGuardConfig>;
  },
): void {
  const t = clampTypographyFloors(opts.typography ?? {});
  root.setAttribute('data-shell', opts.shell.id);
  root.setAttribute('data-skin', opts.skinId);
  root.setAttribute('data-mode', opts.resolvedMode);
  root.setAttribute('data-affordance', opts.affordance);
  root.setAttribute('data-density', opts.density);
  root.setAttribute('dir', opts.direction);
  root.classList.toggle('dark', opts.resolvedMode === 'dark');

  const map: Record<string, string> = {
    '--hbc-bg': hexToRgbTriplet(opts.palette.bg),
    '--hbc-surface': hexToRgbTriplet(opts.palette.surface),
    '--hbc-surface-2': hexToRgbTriplet(opts.palette.surface2),
    '--hbc-border': hexToRgbTriplet(opts.palette.border),
    '--hbc-border-soft': hexToRgbTriplet(opts.palette.borderSoft),
    '--hbc-text': hexToRgbTriplet(opts.palette.text),
    '--hbc-text-secondary': hexToRgbTriplet(opts.palette.textSecondary),
    '--hbc-muted': hexToRgbTriplet(opts.palette.muted),
    '--hbc-primary': hexToRgbTriplet(opts.palette.primary),
    '--hbc-primary-hover': hexToRgbTriplet(opts.palette.primaryHover),
    '--hbc-on-primary': hexToRgbTriplet(opts.palette.onPrimary),
    '--hbc-accent': hexToRgbTriplet(opts.palette.accent),
    '--hbc-success': hexToRgbTriplet(opts.palette.success),
    '--hbc-warning': hexToRgbTriplet(opts.palette.warning),
    '--hbc-danger': hexToRgbTriplet(opts.palette.danger),
    '--hbc-info': hexToRgbTriplet(opts.palette.info),
    '--hbc-radius-card': `${opts.shell.radiusCard}px`,
    '--hbc-radius-control': `${opts.shell.radiusControl}px`,
    '--hbc-row-h': `${opts.shell.rowH}px`,
    '--hbc-tap': `${opts.shell.tap}px`,
    '--hbc-rail-w': `${opts.shell.railW}px`,
    '--hbc-type-table': `${t.tableCellPx}px`,
    '--hbc-urdu-scale': String(t.urduScale),
    '--hbc-urdu-lh': String(t.urduLineHeight),
  };

  for (const [k, v] of Object.entries(map)) {
    root.style.setProperty(k, v);
  }
}
