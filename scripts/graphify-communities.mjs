import { readFileSync } from 'node:fs';

const a = JSON.parse(readFileSync('graphify-out/.graphify_analysis.json', 'utf8'));
const g = JSON.parse(readFileSync('graphify-out/graph.json', 'utf8'));

// Build a label lookup from graph nodes
const labels = {};
const nodes = g.nodes || g.links ? (g.nodes || []) : [];
if (Array.isArray(nodes)) {
  for (const n of nodes) labels[n.id] = n.label;
} else {
  // maybe nodes are keyed
  for (const [id, n] of Object.entries(nodes)) labels[id] = n.label;
}

console.log('communities:', Object.keys(a.communities).length);
for (const [cid, members] of Object.entries(a.communities)) {
  const size = Array.isArray(members) ? members.length : Object.keys(members).length;
  const top = (Array.isArray(members) ? members : Object.keys(members)).slice(0, 8);
  console.log(`\n## C${cid} (${size} nodes)`);
  for (const id of top) {
    console.log('   ', labels[id] || id, id !== (labels[id] || id) ? `(${id})` : '');
  }
}
