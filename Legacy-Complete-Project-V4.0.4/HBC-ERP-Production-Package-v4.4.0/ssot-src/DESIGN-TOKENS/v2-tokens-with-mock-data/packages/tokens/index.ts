export * from './src/types.ts';
export * from './src/contrast.ts';

import type {ThemeMode, ThemePack, ThemePackId} from './src/types.ts';

export function resolveThemePackId(raw: string | null | undefined): ThemePackId {
  if (raw === 'hbc-playful') return 'hbc-bazaar';
  if (raw === 'hbc-atlas' || raw === 'hbc-aurora' || raw === 'hbc-bazaar' || raw === 'hbc-classic-pro') {
    return raw;
  }
  return 'hbc-atlas';
}

export function applyThemePackToDocument(pack: ThemePack, mode: ThemeMode): void {
  const isDark = mode === 'dark';
  const tokens = isDark ? pack.dark : pack.light;
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.dataset.theme = pack.id;
  root.dataset.density = pack.geometry.density;
  root.style.colorScheme = isDark ? 'dark' : 'light';

  const shadowCard = isDark
    ? '0 2px 10px -2px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
    : pack.geometry.shadowCard;
  const shadowElevated = isDark
    ? '0 22px 48px -12px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(148, 163, 184, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.07)'
    : pack.geometry.shadowElevated;

  const vars: Record<string, string> = {
    '--radius-card': pack.geometry.radiusCard,
    '--radius-control': pack.geometry.radiusControl,
    '--radius-pill': pack.geometry.radiusPill,
    '--shadow-card': shadowCard,
    '--shadow-elevated': shadowElevated,
    '--surface-canvas': tokens.canvas,
    '--surface-card': tokens.card,
    '--surface-subtle': tokens.subtle,
    '--surface-input': isDark ? tokens.elevated : tokens.subtle,
    '--surface-elevated': tokens.elevated,
    '--rail-bg': tokens.railBg,
    '--rail-text': tokens.railText,
    '--rail-active-bg': tokens.railActiveBg,
    '--header-bg': tokens.headerBg,
    '--border-soft': tokens.borderSoft,
    '--border-strong': tokens.borderStrong,
    '--text-ink': tokens.ink,
    '--text-primary': tokens.ink,
    '--text-secondary': tokens.inkSecondary,
    '--text-muted': tokens.inkMuted,
    '--brand-primary': tokens.primary,
    '--brand-primary-hover': tokens.primaryHover,
    '--brand-primary-soft': tokens.primarySoft,
    '--brand-primary-ink': tokens.primaryInk,
    '--brand-secondary': tokens.secondary,
    '--brand-secondary-soft': tokens.secondarySoft,
    '--brand-violet': tokens.violet,
    '--brand-violet-soft': tokens.violetSoft,
    '--brand-emerald': tokens.emerald,
    '--brand-emerald-soft': tokens.emeraldSoft,
    '--brand-amber': tokens.amber,
    '--brand-amber-soft': tokens.amberSoft,
    '--brand-rose': tokens.rose,
    '--brand-rose-soft': tokens.roseSoft,
  };

  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', tokens.themeColorMeta);
  }
  const appleStatus = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (appleStatus) {
    appleStatus.setAttribute('content', isDark ? 'black-translucent' : 'default');
  }
}
