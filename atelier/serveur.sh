#!/bin/bash
# sert atelier/site sur le port 8766 : (setsid ./serveur.sh >/dev/null 2>&1 &)
cd "$(dirname "$0")/site" && exec python3 -m http.server 8766
