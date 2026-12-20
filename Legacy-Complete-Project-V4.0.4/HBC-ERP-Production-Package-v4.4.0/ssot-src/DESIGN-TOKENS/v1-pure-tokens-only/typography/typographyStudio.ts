import type {FontFamilyPreset, FontWeightScale} from './types.ts';

export type TypographyScalePreset = 'compact' | 'standard' | 'comfortable' | 'large';
export type LabelTransformMode = 'none' | 'uppercase';

export interface TypographyStudioConfig {
  /** Base font family preset (paired Display + Body + Mono) */
  fontPreset: FontFamilyPreset;
  /** Quick readability scale preset */
  scalePreset: TypographyScalePreset;
  /** Desktop base body font size in px (recommended 14–16px) */
  desktopBodyPx: number;
  /** Mobile base body font size in px (recommended 16–18px) */
  mobileBodyPx: number;
  /** Table body text size in px (recommended 13–14px) */
  tableCellPx: number;
  /** Form label & control label size in px (recommended 13–14px) */
  labelPx: number;
  /** Secondary helper / metadata text size in px (recommended 12–13px) */
  secondaryPx: number;
  /** Button & input text size in px (recommended 13.5–15px) */
  controlPx: number;
  /** Minimum readable text floor enforced in HBC Branded Enterprise (px) */
  minReadablePx: number;
  /** Heading scale multiplier relative to base body (e.g., 1.35) */
  headingScale: number;
  /** Base body font weight (400 regular, 500 medium, 600 semibold) */
  bodyWeight: 400 | 500 | 600;
  /** Heading font weight (600, 700, 800) */
  headingWeight: 600 | 700 | 800;
  /** Base line-height ratio (1.35 – 1.85) */
  lineHeight: number;
  /** Base letter-spacing in em (-0.02 – +0.04) */
  letterSpacingEm: number;
  /** Section kicker / label text transform */
  labelTransform: LabelTransformMode;
  /** Enforce tabular numerals globally on numeric readouts */
  tabularNumbers: boolean;
  /** Urdu / Nastaliq font size scale factor (1.0 – 1.35) */
  urduScale: number;
  /** Urdu / Nastaliq line-height (1.85 – 2.45) */
  urduLineHeight: number;
  /** Dark mode optical letter-spacing boost (+0.005 to +0.02em) */
  darkOpticalTrackingEm: number;
  /** Dark mode optical weight lift (+0 or +50/+100) */
  darkWeightCompensation: boolean;
  /** Small-screen (<768px) optical weight floor (450+ regular, 500+ metadata) to prevent thin sub-pixel rendering on phones */
  mobileWeightCompensation?: boolean;
}

export const TYPOGRAPHY_SCALE_PRESETS: Record<
  TypographyScalePreset,
  Pick<
    TypographyStudioConfig,
    'desktopBodyPx' | 'mobileBodyPx' | 'tableCellPx' | 'labelPx' | 'secondaryPx' | 'controlPx' | 'minReadablePx' | 'headingScale' | 'lineHeight'
  >
> = {
  compact: {
    desktopBodyPx: 14,
    mobileBodyPx: 16,
    tableCellPx: 13,
    labelPx: 13,
    secondaryPx: 12.5,
    controlPx: 13.5,
    minReadablePx: 12,
    headingScale: 1.28,
    lineHeight: 1.5,
  },
  standard: {
    desktopBodyPx: 15,
    mobileBodyPx: 16.5,
    tableCellPx: 13.5,
    labelPx: 13.5,
    secondaryPx: 12.5,
    controlPx: 14,
    minReadablePx: 12.5,
    headingScale: 1.35,
    lineHeight: 1.55,
  },
  comfortable: {
    desktopBodyPx: 15.5,
    mobileBodyPx: 17,
    tableCellPx: 14,
    labelPx: 14,
    secondaryPx: 13,
    controlPx: 14.5,
    minReadablePx: 13,
    headingScale: 1.4,
    lineHeight: 1.6,
  },
  large: {
    desktopBodyPx: 16.5,
    mobileBodyPx: 18,
    tableCellPx: 15,
    labelPx: 15,
    secondaryPx: 13.5,
    controlPx: 15.5,
    minReadablePx: 13.5,
    headingScale: 1.45,
    lineHeight: 1.65,
  },
};

export const DEFAULT_TYPOGRAPHY_STUDIO: TypographyStudioConfig = {
  fontPreset: 'jetbrains_mix',
  scalePreset: 'standard',
  ...TYPOGRAPHY_SCALE_PRESETS.standard,
  bodyWeight: 400,
  headingWeight: 700,
  letterSpacingEm: 0,
  labelTransform: 'none',
  tabularNumbers: true,
  urduScale: 1.12,
  urduLineHeight: 2.15,
  darkOpticalTrackingEm: 0.01,
  darkWeightCompensation: true,
  mobileWeightCompensation: true,
};

function clamp(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

export function fontWeightScaleToNumeric(scale: FontWeightScale): {body: 400 | 500 | 600; heading: 600 | 700 | 800} {
  if (scale === 'semibold') return {body: 600, heading: 800};
  if (scale === 'medium') return {body: 500, heading: 700};
  return {body: 400, heading: 700};
}

export function sanitizeTypographyConfig(
  raw: Partial<TypographyStudioConfig> | undefined | null,
): TypographyStudioConfig {
  const base = DEFAULT_TYPOGRAPHY_STUDIO;
  if (!raw || typeof raw !== 'object') return {...base};

  const validPresets: FontFamilyPreset[] = ['jetbrains_mix', 'inter_jakarta', 'ibm_plex', 'roboto_noto'];
  const validScales: TypographyScalePreset[] = ['compact', 'standard', 'comfortable', 'large'];
  const fontPreset = validPresets.includes(raw.fontPreset as FontFamilyPreset)
    ? (raw.fontPreset as FontFamilyPreset)
    : base.fontPreset;
  const scalePreset = validScales.includes(raw.scalePreset as TypographyScalePreset)
    ? (raw.scalePreset as TypographyScalePreset)
    : base.scalePreset;

  const bodyWeight: 400 | 500 | 600 =
    raw.bodyWeight === 600 ? 600 : raw.bodyWeight === 500 ? 500 : 400;
  const headingWeight: 600 | 700 | 800 =
    raw.headingWeight === 800 ? 800 : raw.headingWeight === 600 ? 600 : 700;

  return {
    fontPreset,
    scalePreset,
    desktopBodyPx: Number(clamp(raw.desktopBodyPx ?? base.desktopBodyPx, 14, 18).toFixed(1)),
    mobileBodyPx: Number(clamp(raw.mobileBodyPx ?? base.mobileBodyPx, 16, 20).toFixed(1)),
    tableCellPx: Number(clamp(raw.tableCellPx ?? base.tableCellPx, 13, 16).toFixed(1)),
    labelPx: Number(clamp(raw.labelPx ?? base.labelPx, 13, 16).toFixed(1)),
    secondaryPx: Number(clamp(raw.secondaryPx ?? base.secondaryPx, 12, 15).toFixed(1)),
    controlPx: Number(clamp(raw.controlPx ?? base.controlPx, 13.5, 16.5).toFixed(1)),
    minReadablePx: Number(clamp(raw.minReadablePx ?? base.minReadablePx, 12, 14.5).toFixed(1)),
    headingScale: Number(clamp(raw.headingScale ?? base.headingScale, 1.15, 1.6).toFixed(2)),
    bodyWeight,
    headingWeight,
    lineHeight: Number(clamp(raw.lineHeight ?? base.lineHeight, 1.4, 1.85).toFixed(2)),
    letterSpacingEm: Number(clamp(raw.letterSpacingEm ?? base.letterSpacingEm, -0.02, 0.04).toFixed(3)),
    labelTransform: raw.labelTransform === 'uppercase' ? 'uppercase' : 'none',
    tabularNumbers: raw.tabularNumbers !== false,
    urduScale: Number(clamp(raw.urduScale ?? base.urduScale, 1.0, 1.35).toFixed(2)),
    urduLineHeight: Number(clamp(raw.urduLineHeight ?? base.urduLineHeight, 1.85, 2.45).toFixed(2)),
    darkOpticalTrackingEm: Number(clamp(raw.darkOpticalTrackingEm ?? base.darkOpticalTrackingEm, 0, 0.025).toFixed(3)),
    darkWeightCompensation: raw.darkWeightCompensation !== false,
    mobileWeightCompensation: raw.mobileWeightCompensation !== false,
  };
}

export function buildTypographyCssVars(
  config: TypographyStudioConfig,
  mode: 'light' | 'dark' = 'light',
): Record<string, string> {
  const safe = sanitizeTypographyConfig(config);
  const pageTitlePx = Math.round(safe.desktopBodyPx * safe.headingScale * 1.35 * 10) / 10;
  const sectionHeadingPx = Math.round(safe.desktopBodyPx * safe.headingScale * 10) / 10;
  const cardHeadingPx = Math.round(safe.desktopBodyPx * (1 + (safe.headingScale - 1) * 0.48) * 10) / 10;
  const effectiveLetterSpacing =
    mode === 'dark' ? safe.letterSpacingEm + safe.darkOpticalTrackingEm : safe.letterSpacingEm;
  const effectiveBodyWeight =
    mode === 'dark' && safe.darkWeightCompensation && safe.bodyWeight === 400 ? 450 : safe.bodyWeight;
  const mobileBodyWeight =
    safe.mobileWeightCompensation !== false && safe.bodyWeight < 500 ? Math.max(450, effectiveBodyWeight) : safe.bodyWeight;

  return {
    '--type-body-desktop': `${safe.desktopBodyPx}px`,
    '--type-body-mobile': `${safe.mobileBodyPx}px`,
    '--type-page-title': `${pageTitlePx}px`,
    '--type-section-heading': `${sectionHeadingPx}px`,
    '--type-card-heading': `${cardHeadingPx}px`,
    '--type-table-cell': `${safe.tableCellPx}px`,
    '--type-label': `${safe.labelPx}px`,
    '--type-secondary': `${safe.secondaryPx}px`,
    '--type-control': `${safe.controlPx}px`,
    '--type-min-floor': `${safe.minReadablePx}px`,
    '--type-line-height': String(safe.lineHeight),
    '--type-letter-spacing': `${effectiveLetterSpacing.toFixed(3)}em`,
    '--type-label-transform': safe.labelTransform,
    '--type-urdu-scale': String(safe.urduScale),
    '--type-urdu-lh': String(safe.urduLineHeight),
    '--font-weight-base': String(effectiveBodyWeight),
    '--font-weight-mobile': String(mobileBodyWeight),
    '--font-weight-heading': String(safe.headingWeight),
  };
}

export function applyTypographyConfigToDom(
  config: TypographyStudioConfig,
  mode: 'light' | 'dark' = 'light',
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const vars = buildTypographyCssVars(config, mode);
  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }
  root.dataset.tabularNums = config.tabularNumbers ? 'on' : 'off';
  root.dataset.typographyScale = config.scalePreset;
}

export function exportTypographyConfigJson(config: TypographyStudioConfig): string {
  return JSON.stringify(
    {
      schema: 'hbc-typography-studio/v1',
      exportedAt: new Date().toISOString(),
      config: sanitizeTypographyConfig(config),
    },
    null,
    2,
  );
}

export function parseTypographyConfigJson(rawJson: string): {ok: true; config: TypographyStudioConfig} | {ok: false; error: string} {
  try {
    const parsed = JSON.parse(rawJson) as {config?: Partial<TypographyStudioConfig>} & Partial<TypographyStudioConfig>;
    const candidate = parsed.config && typeof parsed.config === 'object' ? parsed.config : parsed;
    if (!candidate || typeof candidate !== 'object') {
      return {ok: false, error: 'JSON must contain a typography configuration object.'};
    }
    return {ok: true, config: sanitizeTypographyConfig(candidate)};
  } catch {
    return {ok: false, error: 'Invalid JSON syntax.'};
  }
}
