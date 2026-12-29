#!/bin/bash
# fausse base Supabase pour les essais des comptes (Postgres 5544 + faux serveur 8790)
cd "$(dirname "$0")"; P=$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null) || { apt-get install -y -q postgresql >/dev/null 2>&1; P=$(ls -d /usr/lib/postgresql/*/bin); }
[ -d /tmp/pgd ] || { mkdir -p /tmp/pgd && chown postgres /tmp/pgd && su postgres -c "$P/initdb -D /tmp/pgd -A trust" >/dev/null; NEUF=1; }
su postgres -c "$P/pg_ctl -D /tmp/pgd -o '-p 5544 -k /tmp' -l /tmp/pgd/log -w start" >/dev/null 2>&1
[ "$NEUF" ] && psql -q -h localhost -p 5544 -U postgres -f faux-supabase.sql -f ../../outils/comptes/base.sql -f ../../outils/comptes/roles.sql -f ../../outils/comptes/offres.sql
(setsid python3 sbfaux.py >/tmp/sb.log 2>&1 &)
