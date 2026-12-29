#!/bin/bash
# app.html est LA source de l'appli : on la modifie directement, puis ce script fabrique atelier/site/ pour les essais
cd "$(dirname "$0")" || exit 1; [ -d langue/node_modules/acorn ] || (cd langue && npm i --no-save --silent acorn)
mkdir -p site/data; for f in ../data ; do rm -rf site/data; ln -sfn ../../data site/data; done
for f in lecteur lecteur.js vol.js serrure.js manifest.webmanifest robots.txt icone-192.png icone-512.png membres.txt; do ln -sfn ../../$f site/$f; done
cp app.html site/index.html
python3 - <<'P'
s=open('app.html').read();a="const petitI = ()";assert s.count(a)==1
open('site/perf.html','w').write(s.replace(a,"window.DBG = x => eval(x);\n"+a)) # DBG : seulement pour les essais, jamais publié
P
python3 synt.py && node langue/batit.js site/perf.html site/perfen.html /tmp/manquants.txt && node langue/idem.js && for l in es pt de pl; do node langue/batit.js site/perf.html site/perf$l.html /tmp/manquants-$l.txt $l && node langue/idem.js $l | tail -1; done
