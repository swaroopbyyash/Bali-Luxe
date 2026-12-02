#!/usr/bin/env bash
set -euo pipefail
cd "/Users/yash/Code/Bali luxe"
PY="$(cat graphify-out/.graphify_python)"

"$PY" - <<'PYEOF'
import json
from pathlib import Path
from collections import Counter

d = json.loads(Path('graphify-out/.graphify_detect.json').read_text(encoding='utf-8'))
files = d.get('files', {})
print('total_files:', d.get('total_files'))
print('total_words:', d.get('total_words'))
print('scan_root:', d.get('scan_root'))
for cat, lst in files.items():
    if lst:
        exts = Counter(Path(f).suffix.lower() for f in lst)
        print(f'{cat:10s} {len(lst):4d}  {dict(exts.most_common(8))}')
sk = d.get('skipped_sensitive') or []
print('skipped_sensitive:', len(sk))
for s in sk[:20]:
    print('   ', s)
print('other keys:', [k for k in d.keys() if k not in ('files','total_files','total_words','scan_root','skipped_sensitive')])
PYEOF
