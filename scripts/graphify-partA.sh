#!/bin/bash
# Part A - Structural (AST) extraction for code files (deterministic, no LLM)
cd "/Users/yash/Code/Bali luxe"
PY="$(cat graphify-out/.graphify_python)"
"$PY" -c "
import sys, json
from graphify.extract import collect_files, extract
from pathlib import Path

code_files = []
detect = json.loads(Path('graphify-out/.graphify_detect.json').read_text(encoding='utf-8'))
INPUT_PATH = Path('graphify-out/.graphify_root').read_text(encoding='utf-8-sig').strip()
for f in detect.get('files', {}).get('code', []):
    p = Path(f)
    code_files.extend(collect_files(p) if p.is_dir() else [p])

if code_files:
    result = extract(code_files, cache_root=Path(INPUT_PATH), root=Path(INPUT_PATH))
    Path('graphify-out/.graphify_ast.json').write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding='utf-8')
    print(f'AST: {len(result[\"nodes\"])} nodes, {len(result[\"edges\"])} edges from {len(code_files)} files')
else:
    Path('graphify-out/.graphify_ast.json').write_text(json.dumps({'nodes':[],'edges':[],'input_tokens':0,'output_tokens':0}), ensure_ascii=False)
    print('No code files - skipping AST extraction')
"
