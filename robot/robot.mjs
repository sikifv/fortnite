// Le robot : tourne tout seul sur GitHub, toutes les heures. Il cherche les cups finies, lit les games et met le site à jour.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import zlib from 'node:zlib';
import { calendrier, classements, top30, couvre, nosCups, changements, changeCartes, page } from './collecte.mjs'; import { powerRankings, europe, rangs, warLegend, noble } from './autour.mjs'; import { annonces, logos } from './discord.mjs'; import { assemble } from './assemble.mjs'; import { deverrouille, publie, verrouille } from './coffre.mjs';
const ICI = path.dirname(fileURLToPath(import.meta.url)), E = process.env, OSI = E.OSIRION || 'https://fnapi.osirion.gg', SRV = E.SERVEUR || 'https://prod.api-fortnite.com', CLE = (E.CLE_API_FORTNITE || '').trim(), now = E.MAINTENANT ? Date.parse(E.MAINTENANT) : Date.now(), MAX = 7, vite = E.VITE ? 0 : 1;
const f = n => path.join(ICI, 'etat', n + '.json'), lit = (n, d = {}) => { try { return JSON.parse(fs.readFileSync(f(n), 'utf8')); } catch { return d; } }, ecrit = (n, o) => { fs.writeFileSync(f(n) + '.tmp', JSON.stringify(o)); fs.renameSync(f(n) + '.tmp', f(n)); };
const dit = t => console.log(t), attends = ms => new Promise(r => setTimeout(r, ms * vite)), res = id => path.join(ICI, 'resultats', id + '.json.gz');
const BASE = path.join(ICI, '..'); let COFFRE; try { COFFRE = await deverrouille(BASE, (E.CODE_CHEF || '').trim()); } catch (e) { // sans le bon code chef, on ne touche à rien : le site reste comme il est
  const m = { 'chef-absent': 'Le secret CODE_CHEF a disparu : remets-le.', 'chef-change': 'Le secret CODE_CHEF a changé : remets l\'ancien.', 'chef-court': 'Le secret CODE_CHEF est trop court : utilise celui que l\'appli génère.' }[e.message]; if (!m) throw e; dit(m); if (E.GITHUB_STEP_SUMMARY) fs.appendFileSync(E.GITHUB_STEP_SUMMARY, m + '\n'); process.exit(1); }
for (const d of ['etat', 'resultats']) fs.mkdirSync(path.join(ICI, d), { recursive: true });
const S = { seuils: lit('seuils'), cups: lit('cups'), mes: lit('nos-cups'), absents: lit('absents'), credits: lit('credits'), vie: lit('vie', { ok: now }), cal: lit('calendrier', []), nouv: lit('nouveautes', []), cartes: lit('cartes'), pr: lit('pr'), eu: lit('europe'), eq: lit('equipe'), ag: lit('agenda') }, joueurs = JSON.parse(fs.readFileSync(path.join(ICI, 'base', 'joueurs.json'), 'utf8')); let probleme = '', code = 0;
const J = async u => { for (let i = 0; ; i++) { const r = await fetch(OSI + u, { signal: AbortSignal.timeout(40000) }).catch(e => ({ ok: false, status: 0, m: e.message })); if (r.ok) return r.json(); if (i >= 2 || (r.status && r.status !== 429 && r.status < 500)) throw new Error(`réponse ${r.status || r.m}`); await attends(20000 * (i + 1)); } };
const garde = () => { ecrit('seuils', S.seuils); ecrit('cups', S.cups); ecrit('nos-cups', S.mes); };

const POUSSE = E.GITHUB_EVENT_NAME === 'push' && fs.existsSync(f('vie')), LEGER = !!E.CRON && E.CRON !== '23 * * * *' && fs.existsSync(f('vie')), RAPIDE = POUSSE || LEGER; // entre deux tours complets, un tour léger tous les quarts d'heure ne relit que les horaires de scrim et War Legend
 // la liste des membres ou l'appli vient de changer : on remet le site en ligne tout de suite, le reste attend l'heure suivante
if (RAPIDE) dit('Remise en ligne rapide.'); else try {
  const TT = (await J('/v1/tournaments?region=EU')).tournaments || []; if (!TT.length) throw new Error('aucun tournoi renvoyé');
  const cal = calendrier(TT, now), premier = !fs.existsSync(f('vie')), N = premier ? [] : changements(S.cal, cal, now); // premier passage : rien à comparer
  if (cal.length) { S.cal = cal; ecrit('calendrier', cal); } try { const c = changeCartes(S.cartes, (await J('/v1/maps?lang=fr')).maps, now); N.push(...c.N); S.cartes = c.S; ecrit('cartes', S.cartes); } catch (e) { dit(`Maps pas vérifiées : ${e.message}`); }
  if (N.length) dit(`Changements : ${N.map(n => n.k + ' ' + n.id).join(', ')}`); S.nouv = [...N, ...S.nouv].filter(n => now - Date.parse(n.t) < 21 * 864e5).slice(0, 40); ecrit('nouveautes', S.nouv); await classements(TT, { J, attends, garde, now, seuils: S.seuils, cups: S.cups, dit }); await top30(TT, { J, attends, garde, now, seuils: S.seuils, dit }); await nosCups(TT, { J, attends, garde, now, mes: S.mes, joueurs, dit }); S.vie.ok = now;
} catch (e) { dit(`Classements injoignables : ${e.message}`); if (now - S.vie.ok > 48 * 36e5) { probleme = 'classements'; code = 1; } }

// le reste ne doit jamais bloquer les cups : si un site ne répond pas, on garde ce qu'on avait
if (!POUSSE) { const essaie = async (nom, k, f) => { try { S[k] = await f(); ecrit({ pr: 'pr', eu: 'europe', eq: 'equipe', ag: 'agenda' }[k], S[k]); } catch (e) { dit(`${nom} pas à jour : ${e.message}`); } };
  if (!LEGER) await essaie('Rangs', 'eq', () => rangs({ J, attends, joueurs, eq: S.eq })); await essaie('War Legend', 'ag', async () => ({ ...S.ag, ...await warLegend({ ag: S.ag, now, dit }) })); await essaie('Noble', 'ag', async () => ({ ...S.ag, ...await noble({ now, attends }) }));
  const jeton = (E.JETON_DISCORD || '').trim(); if (jeton) await essaie('Discord', 'ag', async () => ({ ...S.ag, dc: await annonces({ jeton, attends, now, dit }), dcLu: new Date(now).toISOString() })); else dit('Pas de jeton Discord : les horaires annoncés ne sont pas lus.');
  if (!LEGER) await essaie('Logos', 'ag', async () => ({ ...S.ag, logos: await logos(S.ag.logos) }));
  if (!LEGER) await essaie('Power Rankings', 'pr', () => powerRankings({ J, attends, now, pr: S.pr, dit })); if (!LEGER && S.pr.r?.length) await essaie('Joueurs EU', 'eu', async () => europe({ J, attends, TT: (await J('/v1/tournaments?region=EU')).tournaments || [], eu: S.eu, pr: S.pr, dit, page, now })); }

// curl télécharge le replay ; la clé passe par l'entrée standard et n'est jamais envoyée à un autre site en cas de redirection
function telecharge(u, sortie, cle = CLE, n = 0) {
  const t = [`url = "${u}"`, `output = "${sortie}"`, 'silent', 'max-time = 900', 'connect-timeout = 30', 'write-out = "%{http_code} %{redirect_url}"', ...(cle ? [`header = "x-api-key: ${cle.replace(/["\\\r\n]/g, '')}"`] : [])].join('\n'), x = spawnSync('curl', ['-K', '-'], { input: t, encoding: 'utf8' }), [k, vers] = (x.stdout || '').trim().split(' ');
  if (+k >= 300 && +k < 400 && vers && n < 3) return telecharge(vers, sortie, new URL(vers).host === new URL(u).host ? cle : '', n + 1); return x.status === 0 || +k >= 400 ? +k : 0;
}
// games à lire : les nôtres passent un peu devant les finales, les plus récentes d'abord
const absent = id => { S.absents[id] = { n: (S.absents[id]?.n || 0) + 1, t: now }; }, perdue = id => (S.absents[id]?.n || 0) >= 5, dispo = id => !perdue(id) && now - (S.absents[id]?.t || 0) > 7 * 36e5; // un replay peut arriver en retard : 5 essais espacés
const complet = id => [res(id), path.join(ICI, 'secours', id + '.json.gz')].some(f => { try { return JSON.parse(zlib.gunzipSync(fs.readFileSync(f))).v >= 4; } catch { return false; } });
const VIE = 30 * 864e5; // Epic garde les replays environ 30 jours
function aFaire() { // à tour de rôle : une game d'Oasis, une game de finale, une de nos cups (celles qui expirent en premier d'abord)
  const vus = new Set(), bon = g => /^[0-9a-f]{32}$/i.test(g), ok = c => Date.parse(c.fin || c.f) > now - VIE, liste = (L, x = '') => L.flatMap(c => c.g.filter(bon).map((id, i) => ({ id, nom: c.nom + x, n: i + 1 }))), lue = g => fs.existsSync(res(g.id)), dejaPC = g => fs.existsSync(path.join(ICI, 'secours', g.id + '.json.gz')), t = c => Date.parse(c.fin || c.f);
  const Oc = Object.values(S.seuils).filter(c => c.top && ok(c)).sort((a, b) => t(b) - t(a)), O30 = Oc.find(c => c.t30), cv = O30 ? couvre(O30.t30.slice(0, 20), complet, id => !dispo(id)) : [], O = liste([...(cv.length ? [{ nom: 'Oasis, top 20 de ' + O30.n, g: cv.map(q => q[0]) }] : []), ...Oc.map(c => ({ nom: 'Oasis, top 3 de ' + c.n, g: c.top }))]), sais = k => +(/^S(\d+)_/.exec(k)?.[1] || 0), ici = Math.max(0, ...Object.keys(S.cups).map(sais)), F = liste(Object.entries(S.cups).filter(([k, c]) => ok(c) && sais(k) === ici).map(e => e[1]).sort((a, b) => t(b) - t(a)).map(c => ({ nom: 'Finale ' + c.nom, g: c.games }))), M = liste(Object.values(S.mes).filter(c => c.h && ok(c)).sort((a, b) => t(a) - t(b)).map(c => ({ nom: c.nom, g: c.h.map(h => h[0]) })), ' (la nôtre)'); // nos games déjà lues depuis le PC passent en dernier
  const reste = L => L.filter(g => !lue(g) && dispo(g.id)), oa = reste(O).slice(0, Math.max(0, 40 - O.filter(lue).length)), neuves = L => reste(L).filter(g => !dejaPC(g)), vM = new Set(Object.entries(S.mes).filter(([k]) => sais(k) < ici).flatMap(([, c]) => (c.h || []).map(h => h[0]))), N = neuves(M).filter(g => !vM.has(g.id)), Fn = neuves(F), dbl = O.filter(lue).length < 16, A = dbl ? [oa.filter((g, i) => !(i % 2)), oa.filter((g, i) => i % 2), N, Fn] : [oa, Fn, N], R = []; // tant que la map Oasis est incomplète, elle passe deux fois plus souvent
   while (A.some(q => q.length)) for (const q of A) { const g = q.shift(); if (g && !vus.has(g.id)) { vus.add(g.id); R.push(g); } } // la dernière finale doit être lue en entier (trajets complets) : le gameplan copié en dépend. Les lectures d'avant repassent en premier
  const FC = Object.entries(S.cups).filter(([k, c]) => c.games && ok(c) && sais(k) === ici).sort((a, b) => t(b[1]) - t(a[1])), der = [FC.find(([k]) => !/Reload/.test(k)), FC.find(([k]) => /Reload/.test(k))].filter(Boolean).flatMap(([, c]) => liste([{ nom: 'Finale ' + c.nom, g: c.games }], ', en entier')), tete = der.filter(g => !complet(g.id) && dispo(g.id)); tete.unshift(...liste([{ nom: O30 ? 'Oasis, top 20 de ' + O30.n : '', g: cv.filter(q => q[1] === 1).map(q => q[0]) }])); for (const g of tete) vus.add('+' + g.id); // d'abord chaque équipe du top 20 Reload, au moins une fois
  return [...tete, ...[...R, ...[...reste(F), ...reste(M)].filter(g => dejaPC(g) && !vus.has(g.id))].filter(g => !vus.has('+' + g.id))]; }
const jour = new Date(now).toISOString().slice(0, 10); if (S.credits.jour !== jour) S.credits = { jour, n: 0 }; let quota = false;
if (RAPIDE) probleme = S.vie.p || ''; else if (!CLE) { dit('Pas de clé api-fortnite.com : je ne lis pas de replay.'); probleme ||= 'cle-absente'; }
else for (const g of aFaire()) {
  if (S.credits.n >= MAX) { quota = true; break; } const d = fs.mkdtempSync(path.join(os.tmpdir(), 'replay-')), r = path.join(d, 'game.replay'); dit(`${g.nom}, game ${g.n} : téléchargement`);
  try {
    const q = telecharge(`${SRV}/api/v1/replays/${g.id}`, r);
    if (q === 429 || q === 402) { S.credits.n = MAX; quota = true; break; } if (q === 401 || q === 403) { probleme = 'cle-refusee'; code = 1; break; }
    if (q === 404 || q === 410) { absent(g.id); dit('  replay introuvable'); continue; } if (q !== 200) throw new Error(q ? `réponse ${q}` : 'téléchargement coupé'); S.credits.n++;
    const x = spawnSync('dotnet', [path.join(ICI, 'lecteur', 'AppliReplayReader.dll'), '--lire', r, res(g.id)], { encoding: 'utf8', timeout: 6e5 }); if (x.status !== 0 || !fs.existsSync(res(g.id))) { absent(g.id); dit(`  illisible : ${(x.stdout || x.stderr || '').slice(-300)}`); } else dit('  lue');
  } catch (e) { dit(`  raté : ${e.message}`); S.rate = (S.rate || 0) + 1; if (S.rate >= 3) break; } finally { fs.rmSync(d, { recursive: true, force: true }); ecrit('credits', S.credits); ecrit('absents', S.absents); }
}
ecrit('credits', S.credits); ecrit('absents', S.absents); S.vie.p = probleme; ecrit('vie', S.vie);
const suite = aFaire(), reste = suite.length, r = await assemble({ base: BASE, etat: S, joueurs, now, reste, quota, probleme }); dit(`Site à jour : ${r.finales} finales, ${r.nos} de nos cups, ${reste} games encore à lire.`);
for (const c of Object.values(S.seuils).filter(c => c.t30)) dit(`Top 20 de ${c.n} (${c.d.slice(0, 10)}) : ${c.t30.slice(0, 20).filter(e => e.g.some(g => fs.existsSync(res(g[0])))).length} équipes déjà vues.`); if (suite.length) dit(`Prochaines lectures : ${suite.slice(0, 14).map(g => `${g.nom} ${g.n}`).join(' ; ')}`);
await publie(BASE, COFFRE); await verrouille(BASE, COFFRE);
if (E.GITHUB_OUTPUT) fs.appendFileSync(E.GITHUB_OUTPUT, `garde=${r.garde && !LEGER || COFFRE?.premier ? 1 : 0}\n`);
if (E.GITHUB_STEP_SUMMARY) fs.appendFileSync(E.GITHUB_STEP_SUMMARY, `Finales : ${r.finales}. Nos cups : ${r.nos}. Games à lire : ${reste}.${probleme ? ` Problème : ${probleme}.` : ''}\n`);
process.exit(code);
