// Transforme les games lues en fichiers prêts à afficher, dans le dossier donnees/
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url'; import './analyse.js'; import { CALAGE, quelleCarte } from './cartes.mjs';
const ICI = path.dirname(fileURLToPath(import.meta.url)), A = globalThis.Analyse, court = c => c.toLowerCase().slice(0, 12), json = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } }, propre = id => id.replace(/[^\w#-]/g, '').replace('#', '-');
// Serveurs de practice : activité relevée + ce que le staff annonce sur Discord (base/annonces.json sert de départ, avant la première annonce reçue)
const POYO = [['pprest', 'Poyo Prestige Division'], ['pleg', 'Poyo Legends Division'], ['pmas', 'Poyo Master Division'], ['pnzr', 'Poyo No Zone Rules'], ['psolo', 'Poyo Solo Division']], RANG = ['pro', 'd1', 'd2', 'd3', 'd0', 'closed', 'solos', ...POYO.map(p => p[0])];
function practice(ag, now) {
  const D = json(path.join(ICI, 'base', 'annonces.json'), {}), vit = a => a && ((a.s || []).some(s => s.h > now - 6 * 36e5) || a.pause?.d > now || a.suite > now - 36e5), T = [...(ag.sc || []), ...POYO.map(([k, n]) => ({ k, n, s: null }))];
  return T.sort((a, b) => RANG.indexOf(a.k) - RANG.indexOf(b.k)).map(q => { const a = ag.dc?.[q.k], b = D[q.k], x = vit(a) ? { ...a, s: [...(a.s || []), ...(b?.s || []).filter(s => !(a.s || []).some(z => Math.abs(z.h - s.h) < 21 * 6e4 && z.n === s.n))].sort((u, v) => u.h - v.h) } : vit(b) ? b : null; return x ? { ...q, a: { s: (x.s || []).filter(s => s.h > now - 12 * 36e5), pause: x.pause?.d > now ? x.pause : null, suite: x.suite > now - 36e5 ? x.suite : null } } : q; });
}
export async function assemble({ base, etat, joueurs, now, reste, quota, probleme }) {
  const D = path.join(base, 'donnees'), POI = json(path.join(ICI, 'base', 'villes.json'), {}), FIXE = json(path.join(ICI, 'base', 'objets.json'), {}); for (const d of ['f', 'g', 'c']) fs.mkdirSync(path.join(D, d), { recursive: true });
  let ecrits = 0; const garde = new Set(), ecrit = (n, o) => { const t = JSON.stringify(o), f = path.join(D, n); garde.add(n); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== t) { fs.writeFileSync(f, t); ecrits++; } };
  const lues = {}, J = {}; for (const d of ['secours', 'resultats']) { const p = path.join(ICI, d); if (fs.existsSync(p)) for (const f of fs.readdirSync(p)) if (f.endsWith('.json.gz')) lues[f.slice(0, -8)] = path.join(p, f); }
  for (const id in lues) try { J[id] = JSON.parse(zlib.gunzipSync(fs.readFileSync(lues[id]))); } catch { }
  const M = {}, inconnues = new Set(); for (const id in J) { const k = quelleCarte(J[id], POI); J[id].k = k; if (k) (M[k] ??= []).push(id); else if (J[id].map) inconnues.add(J[id].map); }
  // coffres et barils, par map, avec les games de la saison en cours seulement
  const sais = id => +(/^S(\d+)_/.exec(id)?.[1] || 0), ici = Math.max(0, ...[...Object.keys(etat.cups), ...Object.keys(etat.mes)].map(sais)), vieilles = new Set([...Object.entries(etat.cups).flatMap(([k, c]) => sais(k) < ici ? c.games || [] : []), ...Object.entries(etat.mes).flatMap(([k, c]) => sais(k) < ici ? (c.h || []).map(h => h[0]) : [])]);
  const P = {}, cartes = {}; for (const k of new Set([...Object.keys(M), ...Object.keys(FIXE)])) { const T = P[k] = { ...CALAGE[k], poi: POI[k] || [] }, G = (M[k] || []).filter(i => !vieilles.has(i)).map(i => J[i]); A.repare(G); const x = FIXE[k] || {}; ecrit(`c/${k}.json`, { coffres: A.base(G, T, x.coffres || []).filter(c => c[2] !== 1).map(c => c.slice(0, 3)), decor: A.decor(G, T, x.decor || []).filter(d => d.k === 'baril' || d.k === 'camion' || d.k === 'cuve').map(d => [d.x, d.y, d.k]) }); cartes[k] = G.length; }
  // finales
  const F = []; for (const [id, c] of Object.entries(etat.cups)) { const g = c.games.map(i => J[i] || null), k = g.find(Boolean)?.k; if (!k) continue; const G = g.map(j => j && j.k === k ? j : null), f = A.finale(c, G, P[k]), n = propre(id); f.EQ.forEach((e, i) => { if (e) ecrit(`g/${n}-${i + 1}.json`, e.map(({ id: _, ...q }) => q)); });
    ecrit(`f/${n}.json`, { T: f.T, S: f.S }); F.push({ id: n, k, cup: c.nom, sous: c.sous || null, date: c.debut, nb: f.nb, n: f.n, use: f.use, lues: G.map(x => !!x) }); }
  F.sort((a, b) => b.date.localeCompare(a.date));
  // nos cups, avec le cumul des games lues
  const nos = Object.entries(etat.mes).filter(([, c]) => c.h).map(([id, c]) => { const ids = c.j.map(j => court(j[0])), Q = {}, vu = new Set(); let g = 0; for (const h of c.h) { const s = J[h[0]]?.s?.filter(x => ids.includes(court(x.c))); if (!s?.length) continue; g++; for (const x of s) { const q = Q[court(x.c)] ??= { n: x.n, s: {} }; for (const z in x.s) q.s[z] = (q.s[z] || 0) + x.s[z]; } }
    return { id, ...c, h: c.h.map(h => h.slice(0, 5)), stats: g ? { g, j: ids.map(i => Q[i]).filter(Boolean) } : null }; }).sort((a, b) => b.debut.localeCompare(a.debut));
  if (etat.pr?.r?.length) { const EU = new Set(etat.eu?.ids || []); ecrit('pr.json', { date: etat.pr.date, r: etat.pr.r.map(q => [...q, EU.has(q[0]) ? 1 : 0]), eu: EU.size }); }
  if (etat.ag?.wlLu || etat.ag?.scLu) fs.writeFileSync(path.join(D, 'agenda.json'), JSON.stringify({ ...etat.ag, dc: undefined, sc: practice(etat.ag, now), equipe: etat.eq || {}, prt: json(path.join(ICI, 'base', 'pr-team.json'), null) })); // change à chaque passage : ne compte pas comme une nouveauté à archiver
  ecrit('nos-cups.json', nos); ecrit('tournois.json', { venir: etat.cal, passes: etat.seuils });
  const ix = { finales: F, cartes, joueurs: joueurs.map(j => j.nom), reste, quota: !!quota, probleme: probleme || null, inconnues: [...inconnues], nouv: etat.nouv || [] }, vieux = json(path.join(D, 'index.json'), {}), { maj: _m, vu: _v, garde: _g, ...av } = vieux, change = JSON.stringify(av) !== JSON.stringify(ix) || ecrits > 0;
  // l'heure de vérification part à chaque passage ; on n'archive que s'il y a du nouveau, ou une fois par jour
  const garde2 = change || !vieux.garde || now - Date.parse(vieux.garde) > 24 * 36e5; fs.writeFileSync(path.join(D, 'index.json'), JSON.stringify({ maj: change || !vieux.maj ? new Date(now).toISOString() : vieux.maj, vu: new Date(now).toISOString(), garde: garde2 ? new Date(now).toISOString() : vieux.garde, ...ix }));
  for (const d of ['f', 'g', 'c']) for (const f of fs.readdirSync(path.join(D, d))) if (!garde.has(`${d}/${f}`)) fs.rmSync(path.join(D, d, f)); return { finales: F.length, nos: nos.length, garde: garde2 };
}
