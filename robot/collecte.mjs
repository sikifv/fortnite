// Interroge l'API publique d'Osirion : calendrier des cups, scores par place, finales, et nos cups.
// J(url) renvoie le JSON, attends(ms) laisse respirer l'API, garde() enregistre l'avancement.
const T = s => Date.parse(s), JOUR = 864e5;
export const exclue = id => /Mobile|Ranked|LAN|TestCup/i.test(id), zb = id => /ZB|NoBuild/i.test(id);
const lieu = w => (w.scoreLocations || []).find(s => s.isMain) || (w.scoreLocations || [])[0];
// combien de teams passent au tour suivant (null si la cup ne qualifie pour rien)
export function qualifies(w) { let m = 0; for (const p of lieu(w)?.payoutTables || []) for (const r of p.ranks || []) if (p.scoringType === 'rank' && (r.payouts || []).some(x => x.rewardType === 'token' && /^S\d+_/.test(x.value || '') && x.value !== w.eventWindowId)) m = Math.max(m, r.threshold || 0); return m || null; }
export const page = (w, p) => { const s = lieu(w); return `/v1/tournaments/leaderboard?leaderboardEventId=${encodeURIComponent(s.leaderboardEventId)}&leaderboardEventWindowId=${encodeURIComponent(s.leaderboardEventWindowId)}&page=${p}`; };
const titre = t => { const [a, b] = [t.displayData?.titleLine1, t.displayData?.titleLine2].map(x => (x || '').trim()); return (/^fortnite$/i.test(a) && b ? b : a) || t.eventId; }, st = (g, k) => g.trackedStats?.[k] || 0, sid = /^[0-9a-f]{32}$/i;

export function calendrier(TT, now) {
  const L = []; for (const t of TT) for (const w of t.eventWindows || []) { if (exclue(t.eventId) || exclue(w.eventWindowId) || T(w.endTime) < now) continue; L.push({ ev: t.eventId, id: w.eventWindowId, n: titre(t), n2: t.displayData?.titleLine2 || null, d: w.beginTime, f: w.endTime, g: w.matchCap || null, pl: w.playlistId || '', q: qualifies(w), r: w.round ?? null }); }
  return L.sort((a, b) => a.d.localeCompare(b.d));
}

// Les stats d'une cup, pour la page Statistiques : le top 50, avec place, éliminations et temps en vie à chaque game. Gardées 30 jours
const fiche = en => en.slice(0, 50).map(e => [e.rank, e.pointsEarned, (e.players || []).map(p => [p.accountId.toLowerCase().slice(0, 12), p.username]), (e.sessionHistory || []).filter(g => sid.test(g.sessionId)).map(g => [g.sessionId, st(g, 'PLACEMENT_STAT_INDEX'), st(g, 'TEAM_ELIMS_STAT_INDEX'), Math.round(st(g, 'TIME_ALIVE_STAT'))])]);
export async function fiches(TT, { J, attends, garde, now, seuils, dit }) { // relue une fois le lendemain : les points bougent quand Epic retire des tricheurs
  let vu = 0; for (const o of Object.values(seuils)) if (T(o.f) < now - 30 * JOUR) { delete o.cl; delete o.clT; } for (const t of TT) for (const w of t.eventWindows || []) { const o = seuils[w.eventWindowId], fin = T(w.endTime); if (!o || fin < now - 30 * JOUR || !lieu(w) || o.cl && (o.clT > fin + 20 * 36e5 || now < fin + 20 * 36e5)) continue;
    try { await attends(800); const en = (await J(page(w, 0))).leaderboard?.entries || []; if (!en.length) continue; if (!vu++) dit(`Stats dispo par game : ${Object.keys(en[0].sessionHistory?.[0]?.trackedStats || {}).join(' ')}`); o.cl = fiche(en); o.clT = now; garde(); } catch (e) { dit(`  stats de ${w.eventWindowId} ignorées pour cette fois : ${e.message}`); } }
  if (vu) dit(`Stats de ${vu} cups relevées`);
}
export async function classements(TT, { J, attends, garde, now, seuils, cups, dit }) {
  for (const t of TT) for (const w of t.eventWindows || []) {
    const id = w.eventWindowId, fin = T(w.endTime); if (exclue(id) || exclue(t.eventId) || seuils[id] || fin > now - 40 * 6e4 || fin < now - 30 * JOUR || !lieu(w)) continue; dit(`Classement de ${id}`);
    let lb; try { await attends(700); lb = (await J(page(w, 0))).leaderboard; } catch (e) { dit(`  ignoré pour cette fois : ${e.message}`); continue; } const en = lb?.entries || []; if (!en.length) continue;
    const q = qualifies(w), o = { ev: t.eventId, n: titre(t), n2: t.displayData?.titleLine2 || null, d: w.beginTime, f: w.endTime, g: w.matchCap || null, pl: w.playlistId || '', r: w.round ?? null, q, s: {}, win: en[0].players.map(p => p.username), pts: en[0].pointsEarned }, P = { 0: en }; let rate = 0;
    for (const r of [...new Set([q, 100, 250, 500, 1000, 2000].filter(Boolean))]) { const p = (r - 1) / 100 | 0; if (p >= (lb.totalPages || 1)) continue; try { if (!P[p]) { await attends(700); P[p] = (await J(page(w, p))).leaderboard.entries; } } catch { rate = 1; break; } const e = P[p][(r - 1) % 100]; if (e) o.s[r] = e.pointsEarned; }
    if (rate) continue;
    // une finale : une seule page, et des games que presque tout le monde partage
    const nb = {}; for (const e of en) for (const g of e.sessionHistory || []) (nb[g.sessionId] ??= { n: 0, f: g.endTime }).n++;
    const games = Object.entries(nb).filter(([k, v]) => v.n >= en.length * .7 && sid.test(k)).sort((a, b) => a[1].f.localeCompare(b[1].f)).map(z => z[0]);
    if (!zb(id) && !zb(t.eventId) && en.length >= 8 && en.length <= 100 && (lb.totalPages || 1) <= 1 && games.length >= 2 && Object.keys(nb).length <= games.length + 3) { o.finale = 1; cups[id] = { nom: o.n, sous: o.n2, debut: o.d, fin: o.f, games, eq: en.map(e => ({ r: e.rank, p: e.pointsEarned, j: e.players.map(p => [p.accountId, p.username]) })) }; }
    // Reload, sur la map du moment, n'a presque jamais de finale : les games des 3 premières teams servent à relever les coffres
    if (/PunchBerry|SourSpawn|PiperBoot|BlastBerry|Sunflower|_RE_/.test(o.pl) && !zb(id)) { const S = en.slice(0, 3).map(e => (e.sessionHistory || []).map(g => g.sessionId).filter(g => sid.test(g))); o.top = [...new Set(Array.from({ length: 20 }, (_, n) => S.map(q => q[n]).filter(Boolean)).flat())]; }
    if (o.finale) cups[id].pl = o.pl; seuils[id] = o; garde();
  }
}

// Reload n'a presque jamais de finale à lobby fermé : le top 30 du classement la remplace. On garde ses équipes et leurs games.
export async function top30(TT, { J, attends, garde, now, seuils, dit }) {
  for (const t of TT) for (const w of t.eventWindows || []) { const o = seuils[w.eventWindowId]; if (!o?.top || o.t30 || T(w.endTime) < now - 26 * JOUR || !lieu(w)) continue; dit(`Top 30 de ${w.eventWindowId}`);
    try { await attends(900); const en = (await J(page(w, 0))).leaderboard?.entries || []; if (en.length < 30) continue; o.t30 = en.slice(0, 30).map(e => ({ r: e.rank, p: e.pointsEarned, j: e.players.map(p => [p.accountId, p.username]), g: (e.sessionHistory || []).filter(g => sid.test(g.sessionId)).map(g => [g.sessionId, st(g, 'PLACEMENT_STAT_INDEX')]) })); garde(); } catch (e) { dit(`  ignoré pour cette fois : ${e.message}`); } }
}
// les games à lire pour voir tout le top 30 avec le moins de lectures : à chaque fois, celle qui montre le plus d'équipes encore jamais vues
export function couvre(L, lue = () => false, perdue = () => false, fois = 3) {
  const G = {}, vu = L.map(() => 0), R = []; L.forEach((t, i) => t.g.forEach(([id, p]) => (G[id] ??= []).push([i, p > 0 && p < 11 ? 1 : .6]))); for (const id in G) if (perdue(id)) delete G[id]; else if (lue(id)) { for (const [i] of G[id]) vu[i]++; delete G[id]; }
  for (let f = 1; f <= fois; f++) for (; ;) { let b = null, m = 0; for (const id in G) { const s = G[id].reduce((a, [i, w]) => a + (vu[i] < f ? w : 0), 0); if (s > m) { m = s; b = id; } } if (!b) break; for (const [i] of G[b]) vu[i]++; delete G[b]; R.push([b, f]); }
  return R;
}

// nos cups : je cherche nos comptes dans les 10 000 premières teams
export async function nosCups(TT, { J, attends, garde, now, mes, joueurs, dit }) {
  const nous = new Set(joueurs.map(j => j.id.toLowerCase()));
  for (const t of TT) for (const w of t.eventWindows || []) {
    const id = w.eventWindowId, fin = T(w.endTime); if (exclue(id) || exclue(t.eventId) || zb(id) || mes[id] || fin > now - 40 * 6e4 || fin < now - 26 * JOUR || !lieu(w)) continue; dit(`Je nous cherche dans ${id}`);
    const vus = new Set(), L = []; let tot = 1, rate = 0;
    for (let p = 0; p < tot && p < 100 && vus.size < nous.size; p++) { await attends(1100); let lb; try { lb = (await J(page(w, p))).leaderboard; } catch (e) { dit(`  arrêt : ${e.message}`); rate = 1; break; } tot = lb.totalPages || 1; for (const e of lb.entries || []) { const ici = e.players.filter(j => nous.has(j.accountId.toLowerCase())); if (!ici.length) continue; ici.forEach(j => vus.add(j.accountId.toLowerCase())); L.push({ nom: titre(t), debut: w.beginTime, fin: w.endTime, r: e.rank, pts: e.pointsEarned, j: e.players.map(j => [j.accountId, j.username]), h: (e.sessionHistory || []).map(g => [g.sessionId, g.endTime, st(g, 'PLACEMENT_STAT_INDEX'), st(g, 'TEAM_ELIMS_STAT_INDEX'), st(g, 'TIME_ALIVE_STAT')]) }); } }
    if (rate) continue; if (!L.length) mes[id] = { non: 1 }; else L.forEach((x, i) => { mes[id + (i ? '#' + (i + 1) : '')] = x; }); garde();
  }
}

// compare l'ancien calendrier au nouveau : horaire déplacé, cup retirée, annoncée, ou changement de map
const MAPS = [[/PunchBerry/, 'Oasis']], mapDe = pl => (MAPS.find(m => m[0].test(pl || '')) || [])[1] || null, genreDe = pl => (pl || '').replace(/_(PBM|RC)$/, '').replace(/s$/, '');
export function changements(avant, apres, now) {
  if (!avant.length || !apres.length) return []; const t = new Date(now).toISOString(), A = new Map(avant.map(w => [w.id, w])), B = new Map(apres.map(w => [w.id, w])), ev = new Set(avant.map(w => w.ev)), N = [], vus = new Set(), base = w => ({ t, id: w.id, ev: w.ev, n: w.n });
  for (const w of apres) { const a = A.get(w.id); if (a) { if (T(a.d) !== T(w.d) || T(a.f) !== T(w.f)) N.push({ ...base(w), k: 'horaire', av: [a.d, a.f], ap: [w.d, w.f] }); if (a.pl && w.pl && genreDe(a.pl) !== genreDe(w.pl)) N.push({ ...base(w), k: 'mode', map: mapDe(w.pl) }); } else if (!ev.has(w.ev) && !vus.has(w.ev)) { vus.add(w.ev); N.push({ ...base(w), k: 'cup', ap: [w.d, w.f] }); } }
  for (const a of avant) if (!B.has(a.id) && T(a.d) > now + 36e5) N.push({ ...base(a), k: 'annulee', av: [a.d, a.f] }); return N;
}
// les maps elles-mêmes : villes ajoutées ou retirées
export function changeCartes(etat, maps, now) {
  const N = [], S = {}; for (const m of maps || []) { const v = [...new Set((m.pois || []).map(p => p.name).filter(Boolean))].sort(); if (!v.length) continue; S[m.id] = { n: m.mode, v, p: (m.pois || []).filter(p => p.name && p.position && !/UnNamed/i.test(p.locationTag || '')).map(p => [p.name, Math.round(p.position.x), Math.round(p.position.y), String(p.locationTag || '').split('.').slice(-2).join('.')]) }; const a = etat[m.id]; if (!a) continue; const plus = v.filter(x => !a.v.includes(x)), moins = a.v.filter(x => !v.includes(x)); if (plus.length || moins.length) N.push({ t: new Date(now).toISOString(), k: 'map', id: m.id, n: m.mode, plus, moins }); }
  return { N, S: Object.keys(S).length ? { ...etat, ...S } : etat };
}
