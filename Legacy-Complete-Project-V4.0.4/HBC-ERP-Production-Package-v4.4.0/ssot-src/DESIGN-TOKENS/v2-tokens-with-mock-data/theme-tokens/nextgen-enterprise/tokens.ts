import type {ThemeMode} from '../../src/core/types.ts';

export const NEXTGEN_SURFACE_TOKENS = {
  fontDisplay: "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif",
  fontBody: "'DM Sans', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  fontMono: "'JetBrains Mono', ui-monospace, monospace",
  light: {
    canvas: '#F6F7F9',
    surface: '#FFFFFF',
    subtle: '#F0F3F7',
    elevated: '#FFFFFF',
    rail: '#FFFFFF',
    ink: '#0F172A',
    inkSecondary: '#334155',
    inkMuted: '#64748B',
    border: '#E2E8F0',
    borderStrong: '#CBD5E1',
  },
  dark: {
    canvas: '#0B1120',
    surface: '#151F32',
    subtle: '#1D2A42',
    elevated: '#243450',
    rail: '#0F172A',
    ink: '#F8FAFC',
    inkSecondary: '#D5DFEE',
    inkMuted: '#9DB0CB',
    border: '#334460',
    borderStrong: '#4C6387',
  },
} as const;

/**
 * Provides NextGen surface tokens while honoring active Skin brand accents
 * (--brand-primary, --brand-emerald, --brand-amber, --brand-rose, --brand-violet)
 * set by applyThemeTokensToDom().
 */
export function getNextGenCssVars(mode: ThemeMode): Record<string, string> {
  const pal = mode === 'dark' ? NEXTGEN_SURFACE_TOKENS.dark : NEXTGEN_SURFACE_TOKENS.light;
  return {
    '--ng-font-display': NEXTGEN_SURFACE_TOKENS.fontDisplay,
    '--ng-font-body': NEXTGEN_SURFACE_TOKENS.fontBody,
    '--ng-font-mono': NEXTGEN_SURFACE_TOKENS.fontMono,
    '--ng-canvas': pal.canvas,
    '--ng-surface': pal.surface,
    '--ng-subtle': pal.subtle,
    '--ng-elevated': pal.elevated,
    '--ng-rail': pal.rail,
    '--ng-ink': pal.ink,
    '--ng-ink-secondary': pal.inkSecondary,
    '--ng-ink-muted': pal.inkMuted,
    '--ng-border': pal.border,
    '--ng-border-strong': pal.borderStrong,
  };
}
