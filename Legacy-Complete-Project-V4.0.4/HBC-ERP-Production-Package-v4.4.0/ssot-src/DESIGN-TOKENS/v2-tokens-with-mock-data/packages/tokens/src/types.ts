export type ThemeMode = 'light' | 'dark';

export type ThemePackId = 'hbc-atlas' | 'hbc-aurora' | 'hbc-bazaar' | 'hbc-classic-pro';

export type ThemeDensity = 'comfortable' | 'compact';

export interface ThemeTokenPalette {
  canvas: string;
  card: string;
  subtle: string;
  elevated: string;
  railBg: string;
  railText: string;
  railActiveBg: string;
  headerBg: string;
  borderSoft: string;
  borderStrong: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  primary: string;
  primaryHover: string;
  primarySoft: string;
  primaryInk: string;
  secondary: string;
  secondarySoft: string;
  violet: string;
  violetSoft: string;
  emerald: string;
  emeraldSoft: string;
  amber: string;
  amberSoft: string;
  rose: string;
  roseSoft: string;
  themeColorMeta: string;
}

export interface ThemeGeometryTokens {
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  radiusCard: string;
  radiusControl: string;
  radiusPill: string;
  shadowCard: string;
  shadowElevated: string;
  density: ThemeDensity;
}

export interface ThemePack {
  id: ThemePackId;
  name: string;
  shortName: string;
  tagline: string;
  vendor: string;
  version: string;
  badge?: string;
  isPrototypeBound?: boolean;
  swatches: [string, string, string, string];
  geometry: ThemeGeometryTokens;
  light: ThemeTokenPalette;
  dark: ThemeTokenPalette;
}
