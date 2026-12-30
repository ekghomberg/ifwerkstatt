#!/bin/sh
# Vor jedem Hochladen: bauen, Server starten, Rauchtest + Spieltests der Laptop-Stationen. Bricht beim ersten Fehler ab.
set -e
cd "$(dirname "$0")/.."
python3 build.py
python3 -m http.server 8765 >/dev/null 2>&1 & S=$!
trap 'kill $S' EXIT
sleep 1
python3 tests/rauch.py
for t in tests/spiel_*.py; do echo "== $t"; python3 "$t"; done
echo "Alle Tests bestanden."
