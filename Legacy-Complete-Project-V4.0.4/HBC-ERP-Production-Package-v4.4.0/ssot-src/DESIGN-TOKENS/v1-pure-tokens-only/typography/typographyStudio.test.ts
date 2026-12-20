import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_TYPOGRAPHY_STUDIO,
  TYPOGRAPHY_SCALE_PRESETS,
  buildTypographyCssVars,
  exportTypographyConfigJson,
  parseTypographyConfigJson,
  sanitizeTypographyConfig,
} from './typographyStudio.ts';

test('sanitizeTypographyConfig clamps extreme out-of-range font values safely', () => {
  const sanitized = sanitizeTypographyConfig({
    desktopBodyPx: 7,
    mobileBodyPx: 40,
    tableCellPx: 8,
    minReadablePx: 6,
    lineHeight: 0.5,
    urduLineHeight: 4.5,
  });

  assert.equal(sanitized.desktopBodyPx, 14);
  assert.equal(sanitized.mobileBodyPx, 20);
  assert.equal(sanitized.tableCellPx, 13);
  assert.equal(sanitized.minReadablePx, 12);
  assert.equal(sanitized.lineHeight, 1.4);
  assert.equal(sanitized.urduLineHeight, 2.45);
});

test('buildTypographyCssVars applies dark mode optical compensation and heading scale math', () => {
  const lightVars = buildTypographyCssVars(DEFAULT_TYPOGRAPHY_STUDIO, 'light');
  const darkVars = buildTypographyCssVars(DEFAULT_TYPOGRAPHY_STUDIO, 'dark');

  assert.equal(lightVars['--type-body-desktop'], '15px');
  assert.equal(lightVars['--type-body-mobile'], '16.5px');
  assert.equal(lightVars['--type-letter-spacing'], '0.000em');
  assert.equal(lightVars['--font-weight-base'], '400');

  // Dark mode boosts optical letter-spacing & gently lifts regular body weight
  assert.equal(darkVars['--type-letter-spacing'], '0.010em');
  assert.equal(darkVars['--font-weight-base'], '450');
  assert.ok(parseFloat(darkVars['--type-page-title']) > parseFloat(darkVars['--type-section-heading']));
  assert.ok(parseFloat(darkVars['--type-section-heading']) > parseFloat(darkVars['--type-card-heading']));
});

test('export and parse roundtrip preserves TypographyStudioConfig cleanly', () => {
  const custom = sanitizeTypographyConfig({
    ...TYPOGRAPHY_SCALE_PRESETS.comfortable,
    scalePreset: 'comfortable',
    fontPreset: 'ibm_plex',
    bodyWeight: 500,
    headingWeight: 800,
    labelTransform: 'uppercase',
  });
  const json = exportTypographyConfigJson(custom);
  const parsed = parseTypographyConfigJson(json);

  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.deepEqual(parsed.config, custom);
  }
});
