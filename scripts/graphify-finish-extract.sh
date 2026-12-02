#!/bin/bash
# Steps B3 + B3.5 + Part C - collect chunks, verify coverage, merge AST+semantic
cd "/Users/yash/Code/Bali luxe"
PY="$(cat graphify-out/.graphify_python)"
SPEC="/Users/yash/.claude/skills/graphify/references/extraction-spec.md"

# Optional: patch token counts into the chunk file if provided as args ($1=in $2=out)
if [ -n "$1" ] && [ -n "$2" ]; then
  "$PY" -c "
import json, glob
from pathlib import Path
for c in glob.glob('graphify-out/.graphify_chunk_*.json'):
    d = json.loads(Path(c).read_text(encoding='utf-8'))
    d['input_tokens'] = int('$1'); d['output_tokens'] = int('$2')
    Path(c).write_text(json.dumps(d, ensure_ascii=False), encoding='utf-8')
print('patched token counts into', len(glob.glob('graphify-out/.graphify_chunk_*.json')), 'chunk(s)')
"
fi

# B3 - verify chunk files exist on disk
"$PY" -c "
import json, glob
from pathlib import Path
found = sorted(glob.glob('graphify-out/.graphify_chunk_*.json'))
ok = 0
for c in found:
    try:
        d = json.loads(Path(c).read_text(encoding='utf-8'))
        if 'nodes' in d and 'edges' in d:
            ok += 1
    except Exception as e:
        print('WARN: invalid JSON in', c, e)
print(f'B3: {ok}/{len(found)} chunk file(s) valid on disk')
if not found:
    raise SystemExit('ERROR: no chunk files found - subagent may have been read-only or failed')
" || exit 1

# B3 - merge chunks into .graphify_semantic_new.json
"$PY" -c "
import json, glob
from pathlib import Path
chunks = sorted(glob.glob('graphify-out/.graphify_chunk_*.json'))
all_nodes, all_edges, all_hyperedges = [], [], []
total_in, total_out = 0, 0
for c in chunks:
    d = json.loads(Path(c).read_text(encoding='utf-8'))
    all_nodes += d.get('nodes', []); all_edges += d.get('edges', []); all_hyperedges += d.get('hyperedges', [])
    total_in += d.get('input_tokens', 0); total_out += d.get('output_tokens', 0)
Path('graphify-out/.graphify_semantic_new.json').write_text(json.dumps({'nodes': all_nodes, 'edges': all_edges, 'hyperedges': all_hyperedges, 'input_tokens': total_in, 'output_tokens': total_out}, indent=2, ensure_ascii=False), encoding='utf-8')
print(f'Merged {len(chunks)} chunk(s): {total_in:,} in / {total_out:,} out tokens -> {len(all_nodes)} nodes, {len(all_edges)} edges')
"

# B3.5 - verify each file was read to its end
"$PY" -c "
import json, glob
from pathlib import Path
from graphify.cache import drop_unreported_chunk_sources
INPUT_PATH = Path('graphify-out/.graphify_root').read_text(encoding='utf-8-sig').strip()
covered = {}
for c in sorted(glob.glob('graphify-out/.graphify_chunk_*.json')):
    d = json.loads(Path(c).read_text(encoding='utf-8'))
    for src, n in (d.get('coverage') or {}).items():
        covered[src] = max(covered.get(src, 0), int(n))
partial = []
for src, n in sorted(covered.items()):
    p = Path(src)
    if not p.is_absolute():
        p = Path(INPUT_PATH) / src
    if not p.is_file():
        continue
    total = sum(1 for _ in p.open(encoding='utf-8', errors='replace'))
    if total and n < total:
        partial.append((src, n, total))
unread, dropped = drop_unreported_chunk_sources(Path('graphify-out'), Path(INPUT_PATH))
Path('graphify-out/.graphify_partial.txt').write_text('\n'.join(dict.fromkeys([s for s, _, _ in partial] + unread)), encoding='utf-8')
if unread:
    print(f'WARNING: {len(unread)} file(s) reported no coverage. Dropped {dropped} item(s).')
if partial:
    print(f'WARNING: {len(partial)} file(s) partly read:')
    for src, n, total in partial:
        print(f'  {src}: read {n} of {total} lines')
elif not unread:
    print('Coverage OK - every file was read to its last line')
"

# B3 - save new results to cache + merge cached+new into .graphify_semantic.json
"$PY" -c "
import json
from graphify.cache import save_semantic_cache
from pathlib import Path
new = json.loads(Path('graphify-out/.graphify_semantic_new.json').read_text(encoding='utf-8')) if Path('graphify-out/.graphify_semantic_new.json').exists() else {'nodes':[],'edges':[],'hyperedges':[]}
uncached = [l for l in Path('graphify-out/.graphify_uncached.txt').read_text(encoding='utf-8').splitlines() if l] if Path('graphify-out/.graphify_uncached.txt').exists() else []
partial = [l for l in Path('graphify-out/.graphify_partial.txt').read_text(encoding='utf-8').splitlines() if l] if Path('graphify-out/.graphify_partial.txt').exists() else []
INPUT_PATH = Path('graphify-out/.graphify_root').read_text(encoding='utf-8-sig').strip()
saved = save_semantic_cache(new.get('nodes',[]), new.get('edges',[]), new.get('hyperedges',[]), root=INPUT_PATH, allowed_source_files=uncached, prompt_file='$SPEC', partial_source_files=partial)
print(f'Cached {saved} file(s)' + (' (' + str(len(partial)) + ' partial)' if partial else ''))
"

"$PY" -c "
import json
from pathlib import Path
cached = json.loads(Path('graphify-out/.graphify_cached.json').read_text(encoding='utf-8')) if Path('graphify-out/.graphify_cached.json').exists() else {'nodes':[],'edges':[],'hyperedges':[]}
new = json.loads(Path('graphify-out/.graphify_semantic_new.json').read_text(encoding='utf-8')) if Path('graphify-out/.graphify_semantic_new.json').exists() else {'nodes':[],'edges':[],'hyperedges':[]}
all_nodes = cached['nodes'] + new.get('nodes', [])
all_edges = cached['edges'] + new.get('edges', [])
all_hyperedges = cached.get('hyperedges', []) + new.get('hyperedges', [])
seen = set(); deduped = []
for n in all_nodes:
    if n['id'] not in seen:
        seen.add(n['id']); deduped.append(n)
Path('graphify-out/.graphify_semantic.json').write_text(json.dumps({'nodes': deduped, 'edges': all_edges, 'hyperedges': all_hyperedges, 'input_tokens': new.get('input_tokens',0), 'output_tokens': new.get('output_tokens',0)}, indent=2, ensure_ascii=False), encoding='utf-8')
print(f'Extraction complete - {len(deduped)} semantic nodes, {len(all_edges)} edges ({len(cached[\"nodes\"])} cached, {len(new.get(\"nodes\",[]))} new)')
"

# Part C - merge AST + semantic into .graphify_extract.json
"$PY" -c "
import json
from pathlib import Path
ast = json.loads(Path('graphify-out/.graphify_ast.json').read_text(encoding='utf-8'))
sem = json.loads(Path('graphify-out/.graphify_semantic.json').read_text(encoding='utf-8'))
for n in sem['nodes']: n.setdefault('_origin','semantic')
for e in sem['edges']: e.setdefault('_origin','semantic')
seen = {n['id'] for n in ast['nodes']}
merged_nodes = list(ast['nodes'])
for n in sem['nodes']:
    if n['id'] not in seen:
        merged_nodes.append(n); seen.add(n['id'])
merged_edges = ast['edges'] + sem['edges']
merged_hyperedges = sem.get('hyperedges', [])
Path('graphify-out/.graphify_extract.json').write_text(json.dumps({'nodes': merged_nodes, 'edges': merged_edges, 'hyperedges': merged_hyperedges, 'input_tokens': sem.get('input_tokens',0), 'output_tokens': sem.get('output_tokens',0)}, indent=2, ensure_ascii=False), encoding='utf-8')
print(f'Part C merged: {len(merged_nodes)} nodes, {len(merged_edges)} edges ({len(ast[\"nodes\"])} AST + {len(sem[\"nodes\"])} semantic)')
"

# cleanup temp
rm -f graphify-out/.graphify_cached.json graphify-out/.graphify_uncached.txt graphify-out/.graphify_semantic_new.json
find graphify-out -maxdepth 1 -name '.graphify_chunk_*.json' -delete 2>/dev/null
echo "DONE: .graphify_extract.json ready for build"
