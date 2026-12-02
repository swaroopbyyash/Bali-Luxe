import { readFileSync } from 'node:fs';

const g = JSON.parse(readFileSync('graphify-out/graph.json', 'utf8'));
console.log('graph.json top-level keys:', Object.keys(g).join(', '));
console.log('nodes:', (g.nodes || []).length, 'edges:', (g.links || g.edges || []).length);

const n0 = (g.nodes || [])[0] || {};
console.log('node[0] keys:', Object.keys(n0).join(', '));

const withLabel = (g.nodes || []).filter(n => n.community_label || n.communityLabel).length;
console.log('nodes carrying a community_label:', withLabel);

// look for a labels map anywhere in the top-level structure
const labelKeys = Object.keys(g).filter(k => /label|communit/i.test(k));
console.log('top-level label/community keys:', labelKeys.join(', ') || '(none at top level)');
if (g.graph) {
  const gkeys = Object.keys(g.graph).filter(k => /label|communit/i.test(k));
  console.log('g.graph label/community keys:', gkeys.join(', ') || '(none)');
}

const m = JSON.parse(readFileSync('graphify-out/manifest.json', 'utf8'));
console.log('manifest top-level keys:', Object.keys(m).join(', '));

const c = JSON.parse(readFileSync('graphify-out/cost.json', 'utf8'));
console.log('cost.json:', JSON.stringify(c));
