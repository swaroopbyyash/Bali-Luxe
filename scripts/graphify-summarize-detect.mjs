import { readFileSync } from 'node:fs';

const d = JSON.parse(readFileSync('graphify-out/.graphify_detect.json', 'utf8'));
console.log('total_files:', d.total_files, '| total_words:', d.total_words);
for (const [cat, arr] of Object.entries(d.files || {})) {
  if (!arr.length) continue;
  const exts = {};
  for (const f of arr) {
    const e = (f.match(/\.[^.\/]+$/) || ['(none)'])[0].toLowerCase();
    exts[e] = (exts[e] || 0) + 1;
  }
  console.log(cat, arr.length, JSON.stringify(exts));
}
console.log('skipped_sensitive:', (d.skipped_sensitive || []).length, JSON.stringify((d.skipped_sensitive || []).slice(0, 10)));
console.log('keys:', Object.keys(d).join(', '));
