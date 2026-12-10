#!/bin/sh
cd "$(dirname "$0")"
echo "Open http://localhost:8000  (Ctrl+C to stop)"
(command -v xdg-open >/dev/null && xdg-open http://localhost:8000 || open http://localhost:8000) 2>/dev/null &
python3 -m http.server 8000
