#!/usr/bin/env node
/**
 * CI Contrast Gate — Verifies ALL skins in DESIGN-TOKENS/skins/*.json meet WCAG 2.2 AA
 * (>= 4.5:1 normal text, >= 3.0:1 UI/borders) in BOTH light and dark modes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'skins');
const lum = (hex) => {
  const c = hex.replace('#', '');
  const ch = (i) => {
    const s = parseInt(c.slice(i, i + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(0) + 0.7152 * ch(2) + 0.0722 * ch(4);
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)];
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

let checked = 0;
const fails = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const skin = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  for (const mode of ['light', 'dark']) {
    const p = skin[mode];
    const pairs = [
      ['text/bg', p.text, p.bg, 4.5],
      ['text/surface', p.text, p.surface, 4.5],
      ['textSecondary/surface', p.textSecondary, p.surface, 4.5],
      ['muted/surface', p.muted, p.surface, 4.5],
      ['muted/bg', p.muted, p.bg, 4.5],
      ['onPrimary/primary', p.onPrimary, p.primary, 4.5],
      ['primary/surface', p.primary, p.surface, 4.5],
      ['success/surface', p.success, p.surface, 4.5],
      ['warning/surface', p.warning, p.surface, 4.5],
      ['danger/surface', p.danger, p.surface, 4.5],
      ['info/surface', p.info, p.surface, 4.5],
      ['border/surface', p.border, p.surface, 3.0],
    ];
    for (const [label, fg, bg, min] of pairs) {
      checked++;
      const r = ratio(fg, bg);
      if (r < min) fails.push(`${skin.id}.${mode} ${label}: ${r.toFixed(2)} < ${min}`);
    }
  }
}

if (fails.length > 0) {
  console.error('WCAG 2.2 AA CONTRAST GATE FAILED:\n - ' + fails.join('\n - '));
  process.exit(1);
}
console.log(`PASS: All ${checked} WCAG 2.2 AA contrast pairs passed across ${fs.readdirSync(dir).length} skins.`);
