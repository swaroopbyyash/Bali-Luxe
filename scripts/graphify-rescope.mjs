import { readFileSync, writeFileSync } from 'node:fs';

const p = 'graphify-out/.graphify_detect.json';
const d = JSON.parse(readFileSync(p, 'utf8'));

// Keep: all code files + only real docs (.md). Drop images/papers/video and unclassified noise.
const keepDoc = d.files.document.filter((f) => f.toLowerCase().endsWith('.md'));
d.files.code = d.files.code;
d.files.document = keepDoc;
d.files.paper = d.files.paper || [];
d.files.image = [];
d.files.video = d.files.video || [];
d.unclassified = [];

d.total_files = (d.files.code.length + d.files.document.length +
  d.files.paper.length + d.files.image.length + d.files.video.length);
// Recompute a rough word count only over the kept corpus so the size gate stays meaningful.
const readFileSync_ = readFileSync;
let words = 0;
const all = [...(d.files.code || []), ...d.files.document];
for (const f of all) {
  try {
    const txt = readFileSync_(f, 'utf8');
    words += (txt.match(/\S+/g) || []).length;
  } catch { /* binary or missing */ }
}
d.total_words = words;
delete d.warning;
delete d.unclassified_warning;

writeFileSync(p, JSON.stringify(d, null, 2));
console.log(`Rescoped: ${d.files.code.length} code + ${d.files.document.length} docs = ${d.total_files} files, ~${d.total_words.toLocaleString()} words`);
console.log('Docs kept:', d.files.document.map((f) => f.split('Bali luxe/')[1] || f).join('\n  '));
