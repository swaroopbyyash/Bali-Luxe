import { readFileSync } from 'node:fs';

const css = readFileSync('app/globals.css', 'utf8');
const lines = css.split('\n');

// For each line containing `max-width: Npx`, walk backwards to find the governing
// selector. A declaration line ends with ';' (or is empty/comment); a rule opens
// with a line ending in '{'. We may pass through @media blocks — climb past those
// to reach the real selector, and record whether we're inside a media query.
function ownerSelector(i) {
  let inMedia = 0;
  let depth = 0;
  for (let j = i; j >= 0; j--) {
    const t = lines[j].trim();
    if (t === '') continue;
    if (t === '}' ) { depth++; continue; }
    if (t.endsWith('}') && t !== '}') { /* e.g. `} @media` */ depth = 0; }
    const opens = t.endsWith('{');
    if (opens) {
      // count how many { are on this line vs }
      const opensCount = (t.match(/\{/g) || []).length;
      const closesCount = (t.match(/\}/g) || []).length;
      depth = depth - closesCount + opensCount;
      if (/^@media/.test(t)) { inMedia++; continue; }
      // a real selector line
      return { sel: t.replace(/[{]$/, '').trim(), inMedia };
    }
  }
  return { sel: '(root)', inMedia };
}

const rows = [];
for (let i = 0; i < lines.length; i++) {
  const t = lines[i].trim();
  const w = t.match(/^max-width:\s*(\d+)px/);
  if (w) {
    const { sel, inMedia } = ownerSelector(i);
    rows.push({ line: i + 1, width: +w[1], sel, inMedia });
  }
}

const base = rows.filter(r => !r.inMedia);
const media = rows.filter(r => r.inMedia);

console.log('=== BASE max-width histogram ===');
const by = {};
for (const r of base) by[r.width] = (by[r.width] || 0) + 1;
Object.entries(by).sort((a, b) => b[0] - a[0]).forEach(([w, c]) => console.log(`  ${w}px x ${c}`));

console.log('\n=== BASE rules: width <- selector (line) ===');
base.sort((a, b) => b.width - a.width).forEach(r =>
  console.log(`  ${String(r.width).padStart(4)}px  ${r.sel.slice(0, 70).padEnd(70)} L${r.line}`));

console.log('\n=== MEDIA rules: width <- selector (inMedia) ===');
media.sort((a, b) => b.width - a.width).forEach(r =>
  console.log(`  ${String(r.width).padStart(4)}px  ${r.sel.slice(0, 60).padEnd(60)} L${r.line}`));
