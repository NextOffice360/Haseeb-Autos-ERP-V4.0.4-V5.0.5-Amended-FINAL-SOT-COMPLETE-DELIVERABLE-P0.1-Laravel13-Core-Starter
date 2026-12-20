import assert from 'node:assert/strict';
import test from 'node:test';
import {auditThemeContrast, getContrastRatio} from './src/contrast.ts';
import {hbcAtlasTheme} from '../../themes/hbc-atlas/index.ts';
import {hbcAuroraTheme} from '../../themes/hbc-aurora/index.ts';
import {hbcBazaarTheme} from '../../themes/hbc-bazaar/index.ts';
import {hbcClassicProTheme} from '../../themes/hbc-classic-pro/index.ts';
import {NEXTGEN_SURFACE_TOKENS} from '../../themes/nextgen-enterprise/tokens.ts';

const ALL_PACKS = [hbcAtlasTheme, hbcAuroraTheme, hbcBazaarTheme, hbcClassicProTheme];

test('all 4 theme packs pass WCAG AA contrast audit in both light and dark modes', () => {
  for (const pack of ALL_PACKS) {
    const audit = auditThemeContrast(pack);
    assert.equal(
      audit.passesWcagAA,
      true,
      `${pack.id} failed WCAG AA audit: ${JSON.stringify(audit)}`,
    );

    const darkSecondary = getContrastRatio(pack.dark.inkSecondary, pack.dark.card);
    const darkMuted = getContrastRatio(pack.dark.inkMuted, pack.dark.card);
    assert.ok(darkSecondary >= 7.0, `${pack.id} dark secondary contrast ${darkSecondary}:1 < 7.0:1`);
    assert.ok(darkMuted >= 4.5, `${pack.id} dark muted contrast ${darkMuted}:1 < 4.5:1`);
  }
});

test('dark mode theme packs enforce clear surface elevation and crisp border separation', () => {
  for (const pack of ALL_PACKS) {
    const d = pack.dark;
    const cardVsCanvas = getContrastRatio(d.card, d.canvas);
    const subtleVsCard = getContrastRatio(d.subtle, d.card);
    const elevatedVsCard = getContrastRatio(d.elevated, d.card);
    const borderSoftVsCard = getContrastRatio(d.borderSoft, d.card);
    const borderStrongVsCard = getContrastRatio(d.borderStrong, d.card);

    assert.ok(cardVsCanvas >= 1.1, `${pack.id}: card (${d.card}) must separate from canvas (${d.canvas}), got ${cardVsCanvas}:1`);
    assert.ok(subtleVsCard >= 1.1, `${pack.id}: subtle (${d.subtle}) must separate from card (${d.card}), got ${subtleVsCard}:1`);
    assert.ok(elevatedVsCard >= 1.25, `${pack.id}: elevated (${d.elevated}) must step above card (${d.card}), got ${elevatedVsCard}:1`);
    assert.ok(borderSoftVsCard >= 1.35, `${pack.id}: borderSoft (${d.borderSoft}) vs card (${d.card}) got ${borderSoftVsCard}:1 < 1.35:1`);
    assert.ok(borderStrongVsCard >= 2.0, `${pack.id}: borderStrong (${d.borderStrong}) vs card (${d.card}) got ${borderStrongVsCard}:1 < 2.0:1`);
  }
});

test('NextGen Enterprise light and dark token palettes meet WCAG AA text and border separation', () => {
  const d = NEXTGEN_SURFACE_TOKENS.dark;
  const darkChecks = [
    ['ink on surface', d.ink, d.surface, 7.0],
    ['inkSecondary on surface', d.inkSecondary, d.surface, 7.0],
    ['inkMuted on surface', d.inkMuted, d.surface, 4.5],
    ['ink on canvas', d.ink, d.canvas, 10.0],
    ['border on surface', d.border, d.surface, 1.35],
    ['borderStrong on surface', d.borderStrong, d.surface, 2.0],
  ] as const;

  for (const [label, fg, bg, min] of darkChecks) {
    const ratio = getContrastRatio(fg, bg);
    assert.ok(ratio >= min, `NextGen dark "${label}" ratio ${ratio}:1 < ${min}:1`);
  }

  const lightInkRatio = getContrastRatio(NEXTGEN_SURFACE_TOKENS.light.ink, NEXTGEN_SURFACE_TOKENS.light.surface);
  assert.ok(lightInkRatio >= 10, `NextGen light ink ratio ${lightInkRatio}:1 should be >= 10:1`);
});
