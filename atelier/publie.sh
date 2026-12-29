#!/bin/bash
# construit, contrôle et envoie : ./publie.sh "message"
cd "$(dirname "$0")" && ./construit.sh || exit 1; cd .. && git pull -q --rebase --autostash
grep -q "window.DBG" atelier/app.html && { echo "DBG présent"; exit 1; }
VER=$(date +%y%m%d%H%M%S); sed "s/__VER__/$VER/" atelier/app.html > index.html; echo $VER > data/version.txt
for l in en es pt de pl; do node atelier/langue/batit.js index.html $l.html '' $l && grep -q $VER $l.html || { echo "page $l ratée"; exit 1; }; done
for h in $(git log -8 --format=%H -- index.html); do git show $h:index.html; done > /tmp/avant_index.html; for f in data/v/*; do b=$(basename $f); grep -qF "$b" index.html /tmp/avant_index.html || rm $f; done
for n in $(grep -o '"[a-z0-9-]*\.[0-9a-f]\{8\}\.[a-z]*"' index.html | tr -d '"' | sort -u); do [ -f data/v/$n ] || { echo "manque v/$n"; exit 1; }; done
for f in $(grep -o "data/[A-Za-z0-9_.-]*\.\(svg\|webp\|png\|json\|txt\|woff2\|jpg\)" index.html | sort -u); do [ -f $f ] || echo "manque $f"; done
git status --short | head -20; git add -A; git -c user.name=siki -c user.email=siki@users.noreply.github.com commit -qm "$1" && { git push -q || { git pull -q --rebase && git push -q; }; } && git log --oneline -1
