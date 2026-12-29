# L'atelier de siki data app

Tout ce qu'il faut pour continuer l'appli depuis une nouvelle session.

| Fichier | Rôle |
|---|---|
| `app.html` | **La source de l'appli.** On la modifie directement. `index.html` et les pages de langue (`en`, `es`, `pt`, `de`, `pl`), à la racine, sont fabriquées : ne jamais les toucher. |
| `langue/` | Six langues. Anglais : `textes.json`, `mots.json`, `villes.json`, `vite.js`. Espagnol, portugais du Brésil, allemand, polonais : `textes.XX.json`, `mots.XX.json` (`mots` = texte entier, `petits` = mot dans une phrase), `regles.js` (dates, pluriels), `vite-x.js`. `batit.js` fabrique chaque page, `idem.js XX` contrôle qu'un texte traduit n'est pas retraduit. Un nouveau texte français se traduit dans les cinq fichiers : les oublis sont dans `/tmp/manquants.txt` et `/tmp/manquants-XX.txt`. |
| `construit.sh` | Fabrique `site/` pour les essais : `perf.html` (français) et `perfen.html` (anglais), avec `window.DBG(code)` pour regarder l'intérieur. Les textes sans traduction vont dans `/tmp/manquants.txt`. |
| `donnees-essai.sh` | Ouvre les données d'essai chiffrées (phrase demandée). |
| `serveur.sh` | Sert `site/` sur le port 8766. |
| `publie.sh "message"` | Construit, contrôle, envoie. GitHub Actions met en ligne en 2 minutes environ ; vérifier `data/version.txt` sur le site. |
| `essais/` | Contrôles Playwright, à lancer depuis `atelier/`. |

## Remettre en route
```
pip install playwright --break-system-packages   # si besoin
PHRASE='…' ./donnees-essai.sh && ./construit.sh
(setsid ./serveur.sh >/dev/null 2>&1 &)
python3 essais/profil.py        # navigateur avec des games déjà lues
bash essais/base.sh             # fausse base, seulement pour 260, 261 et 298 (demande psycopg2-binary)
```

## Les essais
| Essai | Ce qu'il contrôle |
|---|---|
| 291 | Mes stats : scrims par session, dans leur onglet, à part des cups et des cups skin |
| 298 | Offres : limites du compte gratuit comptées par la base, aperçu du chef, ouverture, fermeture, panne, vrais replays (demande `base.sh`) |
| 297 | Heatmaps : finales seulement, games lues et date, nouvelle saison |
| 296 `[perfXX locale]` | Mes stats et Finales : qui, quelle cup, équipes, trajets, spawns |
| 295 `[perfXX locale]` | Review : tendances justes, éliminations sur la map, aucun conseil nulle part |
| 294 | Taux de spawn : coffres Battle Royale au taux du jeu, le reste compté en tournoi |
| 293 `[es,pt,de,pl]` | Toutes les langues sur toutes les pages : erreurs, débordements, mots français oubliés |
| 292 | Tournois : les autres régions arrivent sans redessiner la page |
| 290 | Une personne extérieure : rien de la team du chef nulle part, sa team vient de ses replays, stats, profils |
| 260, 261 | Comptes, synchronisation, rôles, porte |
| `fluide.py` | Images par seconde et 1 % low pendant 12 changements de page, sur un ordinateur ralenti |
| 283 | Langues, estimation War Legend |
| 281, 282 `[graine]` | Clics au hasard, anglais et français |
| 270, 271 | Review sans 3D, traits de tir (demandent un profil avec beaucoup de games : bloquent avec les 2 replays d'essai) |
| 280, 284, 285 | Pages en anglais, porte, nouveau visiteur |

## Pièges connus
- Les dates ne se traduisent pas à la fabrication (l'appli les relit) : seulement à l'affichage.
- Un mot peut exister dans les deux langues (« Or ») : lancer `idem.js` après chaque ajout dans `vite.js`.
- `TEAMN()` donne la team de la personne : celle du chef si `nousE()`, sinon celle lue dans ses replays (`saTeam()`).
- Le navigateur d'essai doit être en `locale='fr-FR'`, sinon il part sur la page anglaise.
- Le robot (`robot/`) tourne dans GitHub Actions. Un envoi remet le site en ligne vite, sans relire l'agenda ; pour un passage complet : `gh api -X POST repos/sikifv/fortnite/actions/workflows/robot.yml/dispatches -f ref=main`.
- Le dépôt et ses journaux sont publics : aucune clé, aucune donnée privée, jamais la réponse de `/v1/aes`.
- **Fluidité** : le décor (`Fond`) avance à 60 i/s même sur un écran 180 Hz et s'allège seul (`leger`) si le PC ne suit pas. Tout ce qui bouge sans fin a `will-change`. Jamais de `toLocale…` sans passer par la version gardée en haut du script.
- **Offres** : la base (`outils/comptes/offres.sql`) compte les drops et reviews des comptes gratuits (`utilise`), l'interrupteur `site.offres` est dans la page Membres du chef. Ouvert, le robot prépare pour eux `donnees/m/` avec tout sauf l'AI Gameplan. Une limite se change dans `par_jour`. Le calcul reste fait dans le navigateur : la limite arrête une personne normale, pas un technicien ; l'AI Gameplan, lui, est vraiment fermé à clé.
- **Nouvelle saison** : le robot la voit à la version du jeu (`S.vie.sais`). Coffres Battle Royale, heatmaps, loot et zones repartent à zéro, les premières cups sont lues en priorité (`S.neuve`), les maps Reload gardent leurs coffres. À faire à la main : le nouveau fond de map et son calage, puis `SAIS` et `TOTAUX` dans `app.html`, `BASE_S` dans `robot/assemble.mjs`.
