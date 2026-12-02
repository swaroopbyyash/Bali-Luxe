#!/usr/bin/env bash
# graphify Step 1 - resolve interpreter and scan root
set -euo pipefail
cd "/Users/yash/Code/Bali luxe"
mkdir -p graphify-out

PY="/Users/yash/Library/Application Support/pipx/venvs/graphifyy/bin/python3"

echo "python: $PY"
"$PY" -c "import graphify; print('graphify import OK')"

"$PY" -c "import sys; open('graphify-out/.graphify_python','w',encoding='utf-8').write(sys.executable)"
pwd > graphify-out/.graphify_root

echo "interpreter written: $(cat graphify-out/.graphify_python)"
echo "scan root: $(cat graphify-out/.graphify_root)"
