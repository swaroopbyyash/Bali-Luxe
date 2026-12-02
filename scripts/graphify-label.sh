#!/bin/bash
# Step 5 - apply community labels, regenerate report, re-export graph.json with labels
cd "/Users/yash/Code/Bali luxe"
PY="$(cat graphify-out/.graphify_python)"

"$PY" -c "
import json
from graphify.build import build_from_json
from graphify.cluster import score_all
from graphify.analyze import god_nodes, surprising_connections, suggest_questions
from graphify.report import generate
from graphify.export import to_json
from pathlib import Path

extraction = json.loads(Path('graphify-out/.graphify_extract.json').read_text(encoding='utf-8'))
detection  = json.loads(Path('graphify-out/.graphify_detect.json').read_text(encoding='utf-8'))
analysis   = json.loads(Path('graphify-out/.graphify_analysis.json').read_text(encoding='utf-8'))
INPUT_PATH = Path('graphify-out/.graphify_root').read_text(encoding='utf-8-sig').strip()

G = build_from_json(extraction, root=INPUT_PATH, directed=False)
communities = {int(k): v for k, v in analysis['communities'].items()}
cohesion = {int(k): v for k, v in analysis['cohesion'].items()}
tokens = {'input': extraction.get('input_tokens',0), 'output': extraction.get('output_tokens',0)}

labels = {
    0: 'Villas & Listings Pages',
    1: 'Auth & Blog API Routes',
    2: 'Home Page & Global Layout',
    3: 'Test Automation Scripts',
    4: 'Villa Detail & Services Pages',
    5: 'Gallery Media Manifest',
    6: 'Next.js Config & Seed Scripts',
    7: 'Property & Admin Pages',
    8: 'Media Audit & AI-Placeholder Flags',
    9: 'CSS Width Audit Scripts',
    10: 'Sitemap & Data Model',
    11: 'Project Identity (package.json)',
    12: 'Core Dependencies',
    13: 'npm Scripts',
    14: 'Motion & Transition Plans',
    15: 'Blog & Newsletter Components',
    16: 'Admin Dashboard & Image Optimizer',
    17: 'Admin Auth Gate',
    18: 'Cloudinary Upload Pipeline',
    19: 'Hero Image Optimization',
    20: 'Vanta 3D Background',
    21: 'Home Page Build Spec',
    22: 'Privacy Policy Page',
    23: 'Gallery Cleanup & Media Reuse Flags',
    24: 'JSConfig & Path Aliases',
    25: 'Reviews Component',
    26: 'Tilt Card Motion Component',
    27: 'Graphify Detect Script',
    28: 'Graphify Step 1 Script',
    29: 'Graphify Step 2 Script',
    30: 'Graphify Summary Script',
    31: 'Preview Motion Styles',
}

questions = suggest_questions(G, communities, labels)
report = generate(G, communities, cohesion, labels, analysis['gods'], analysis['surprises'], detection, tokens, INPUT_PATH, suggested_questions=questions)
Path('graphify-out/GRAPH_REPORT.md').write_text(report, encoding='utf-8')
Path('graphify-out/.graphify_labels.json').write_text(json.dumps({str(k): v for k, v in labels.items()}, ensure_ascii=False), encoding='utf-8')
wrote = to_json(G, communities, 'graphify-out/graph.json', community_labels=labels)
if not wrote:
    print('ERROR: refused to shrink graph.json (#479)')
    raise SystemExit(1)
print('Report updated with community labels')
print('Suggested questions:')
for q in questions:
    print('  -', q)
"
