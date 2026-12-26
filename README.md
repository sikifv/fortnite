# siki data app

Drop calculator, gameplans, tournois, statistiques, spawns et finales Fortnite.

- **Le site** se met à jour tout seul : un robot tourne toutes les heures (`.github/workflows/robot.yml`).
- **Ce qu'il fait** : il regarde les cups Europe finies, relève les scores, télécharge les replays des finales et de nos cups (7 par jour, limite gratuite ; avec un pack de crédits, jusqu'à 45 par heure, coffres Battle Royale et Oasis d'abord), en tire les stats, puis efface les replays.
- **La clé** api-fortnite.com est dans Settings > Secrets and variables > Actions, sous le nom `CLE_API_FORTNITE`. Elle ne doit jamais être écrite dans un fichier.
- **Horaires de scrim** : les salons d'annonces de Noble et Poyo sont suivis dans notre serveur Discord « siki data ». Un bot à nous les relit toutes les 15 minutes, avec le secret `JETON_DISCORD`. War Legend et nobleprac.com sont relus au même moment.
- **Qui a accès** : `membres.txt`, un pseudo par ligne. Avec le secret `CODE_CHEF` (généré par l'appli, page `#chef`), les données du site sont chiffrées et chacun entre avec son code personnel. Supprimer une ligne = bannir : la clé change et l'ancien code n'ouvre plus rien. Le code de l'appli, lui, reste public.
- **CODE_CHEF ne doit pas changer** : il chiffre aussi les archives du robot. S'il est modifié ou effacé, le robot s'arrête sans rien abîmer jusqu'à ce que l'ancien soit remis.
- **Joueurs suivis** : `robot/base/joueurs.json`.
- **Map 3D** : `data/carte3d.js` (source dans `outils/carte3d`). Relief (`data/*-3d.png`) et lumière (`data/*-3d-*.webp`) sont calculés d'avance par `outils/carte3d/cuit3d.py`, pour que ça reste fluide. Le relief d'Oasis est reconstruit d'après les positions des joueurs dans nos games.
- **À refaire à la main** : à chaque nouveau chapitre, caler la nouvelle map et mettre les armes à jour.

Sources : classements [Osirion](https://osirion.gg), replays api-fortnite.com, armes [Fortnite Wiki](https://fortnite.weirdgloop.org/) (CC BY-NC-SA 3.0), noms de villes en police Signika (OFL, `data/villes-licence.txt`), 3D avec [three.js](https://threejs.org/) (MIT, `data/carte3d-licence.txt`). Lecture des replays : [FortniteReplayDecompressor](https://github.com/Shiqan/FortniteReplayDecompressor) (MIT), modifié.
Projet de fan, sans lien avec Epic Games.
