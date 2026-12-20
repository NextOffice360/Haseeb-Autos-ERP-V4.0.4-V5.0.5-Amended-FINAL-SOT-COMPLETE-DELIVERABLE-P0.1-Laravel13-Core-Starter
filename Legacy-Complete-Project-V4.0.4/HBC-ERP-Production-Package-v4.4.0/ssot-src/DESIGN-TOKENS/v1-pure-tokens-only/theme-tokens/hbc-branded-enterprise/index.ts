export interface HbcBrandedThemePrefs {
  prismOpacity: number; // 0 to 1
  glowEnabled: boolean;
  ambientEnabled: boolean;
}

export const HBC_BRANDED_STORAGE_KEY = 'hbc_branded_enterprise_prefs_v1';

export const DEFAULT_HBC_BRANDED_PREFS: HbcBrandedThemePrefs = {
  prismOpacity: 0.45,
  glowEnabled: true,
  ambientEnabled: true,
};

export function loadHbcBrandedPrefs(): HbcBrandedThemePrefs {
  try {
    const raw = localStorage.getItem(HBC_BRANDED_STORAGE_KEY);
    if (!raw) return {...DEFAULT_HBC_BRANDED_PREFS};
    const parsed = JSON.parse(raw) as Partial<HbcBrandedThemePrefs>;
    return {
      prismOpacity:
        typeof parsed.prismOpacity === 'number'
          ? Math.max(0, Math.min(1, parsed.prismOpacity))
          : DEFAULT_HBC_BRANDED_PREFS.prismOpacity,
      glowEnabled:
        typeof parsed.glowEnabled === 'boolean'
          ? parsed.glowEnabled
          : DEFAULT_HBC_BRANDED_PREFS.glowEnabled,
      ambientEnabled:
        typeof parsed.ambientEnabled === 'boolean'
          ? parsed.ambientEnabled
          : DEFAULT_HBC_BRANDED_PREFS.ambientEnabled,
    };
  } catch {
    return {...DEFAULT_HBC_BRANDED_PREFS};
  }
}

export function applyHbcBrandedPrefsToDom(prefs: HbcBrandedThemePrefs): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--hbc-prism-opacity', String(prefs.prismOpacity));
  root.style.setProperty('--hbc-glow-strength', prefs.glowEnabled ? '1' : '0');
  root.style.setProperty('--hbc-ambient-enabled', prefs.ambientEnabled ? '1' : '0');
  root.dataset.hbcGlow = prefs.glowEnabled ? 'on' : 'off';
  root.dataset.hbcAmbient = prefs.ambientEnabled ? 'on' : 'off';
}

export function saveHbcBrandedPrefs(prefs: HbcBrandedThemePrefs): HbcBrandedThemePrefs {
  const clamped: HbcBrandedThemePrefs = {
    prismOpacity: Math.max(0, Math.min(1, Number(prefs.prismOpacity) || 0)),
    glowEnabled: Boolean(prefs.glowEnabled),
    ambientEnabled: Boolean(prefs.ambientEnabled),
  };
  try {
    localStorage.setItem(HBC_BRANDED_STORAGE_KEY, JSON.stringify(clamped));
  } catch {
    // ignore storage errors
  }
  applyHbcBrandedPrefsToDom(clamped);
  return clamped;
}

