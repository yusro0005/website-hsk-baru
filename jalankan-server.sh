#!/bin/sh
cd "$(dirname "$0")"
echo "Buka http://127.0.0.1:5500/index.html di browser"
python3 -m http.server 5500
