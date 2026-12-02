#!/bin/bash
# Step 6 - generate HTML visualization
cd "/Users/yash/Code/Bali luxe"
echo "=== graph.html (community view) ==="
/Users/yash/.local/bin/graphify export html 2>&1 | tail -5
echo "=== files ==="
ls -la graphify-out/graph.html graphify-out/GRAPH_REPORT.md graphify-out/graph.json 2>&1
