import { readFileSync } from 'node:fs';

const css = readFileSync('app/globals.css', 'utf8');
const lines = css.split('\n');

function ownerSelector(i) {
  let inMedia = 0;
  for (let j = i; j >= 0; j--) {
    const t = lines[j].trim();
    if (t === '') continue;
    if (t === '}') continue;
    const opens = t.endsWith('{');
    if (opens) {
      if (/^@media/.test(t)) { inMedia++; continue; }
      return { sel: t.replace(/\{$/, '').trim(), inMedia };
    }
  }
  return { sel: '(root)', inMedia };
}

const media = [];
for (let i = 0; i < lines.length; i++) {
  const t = lines[i].trim();
  const w = t.match(/^max-width:\s*(\d+)px/);
  if (w) {
    const { sel, inMedia } = ownerSelector(i);
    if (inMedia) media.push({ line: i + 1, width: +w[1], sel });
  }
}

console.log(`=== MEDIA-scoped max-width overrides: ${media.length} ===`);
media.sort((a, b) => b.width - a.width).forEach(r =>
  console.log(`  ${String(r.width).padStart(4)}px  ${r.sel.slice(0, 60).padEnd(60)} L${r.line}`));
