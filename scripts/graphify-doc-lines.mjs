import { readFileSync } from 'node:fs';

const d = JSON.parse(readFileSync('graphify-out/.graphify_detect.json', 'utf8'));
let total = 0;
for (const f of d.files.document) {
  const n = readFileSync(f, 'utf8').split('\n').length;
  total += n;
  console.log(String(n).padStart(6), f.replace('/Users/yash/Code/Bali luxe/', ''));
}
console.log('TOTAL doc lines:', total);
