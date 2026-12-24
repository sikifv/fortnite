// Ce qui entoure les cups : Power Rankings officiel, rangs de la team, tournois War Legend, activité des serveurs de scrims Noble
const JOUR = 864e5, UA = { 'user-agent': 'appli-de-la-team/1.0 (+https://github.com/sikifv/fortnite)', accept: 'application/json' }, PRL = p => `/v1/tournaments/leaderboard?leaderboardEventId=epicgames_dreamyparadox&leaderboardEventWindowId=dreamyparadox&page=${p}`;
export const idc = i => i.toLowerCase().slice(0, 12);
export const NOBLE = [['d3', 'Noble Division 3', '902656971113644132'], ['d2', 'Noble Division 2', '1539238647587405884'], ['d1', 'Noble Division 1', '757573638995050608'], ['d0', 'Noble Division 0', '1275856938940502047'], ['pro', 'Noble Pro Scrims', '797443677403217940'], ['solos', 'Noble Solos', '1098721307077652630']];
const lis = async u => { for (let i = 0; ; i++) { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(30000) }).catch(e => ({ ok: false, status: 0, m: e.message })); if (r.ok) return r.json(); if (i || (r.status && r.status < 500 && r.status !== 429)) throw new Error(`réponse ${r.status || r.m}`); await new Promise(o => setTimeout(o, 5000)); } };

// Le PR d'Epic change une fois par semaine : 100 pages lues seulement quand la date change
export async function powerRankings({ J, attends, now, pr, dit }) {
  const p0 = (await J(PRL(0))).leaderboard, date = p0?.entries?.[0]?.sessionHistory?.[0]?.endTime; if (!date) throw new Error('PR vide'); if (pr.date === date && pr.r?.length) return pr; dit(`Power Rankings du ${date.slice(0, 10)}`);
  const r = [], prend = L => { for (const e of L) { const s = e.sessionHistory?.[0]?.trackedStats || {}, j = e.players?.[0]; r.push([j?.accountId ? idc(j.accountId) : '', j?.username || 'Compte sans nom', e.pointsEarned, s.deltaPR || 0, s.deltaPosition || 0, s.countingEvents || 0, s.peakPerf || 0, s.peakPR || 0]); } }; prend(p0.entries);
  for (let p = 1; p < Math.min(p0.totalPages || 1, 100); p++) { await attends(1100); prend((await J(PRL(p))).leaderboard?.entries || []); } return { date, lu: new Date(now).toISOString(), r };
}
// Qui joue en Europe : le PR est mondial, on repère les joueurs vus dans les classements des cups EU
export async function europe({ J, attends, TT, eu, pr, dit, page, now }) {
  const top = new Set(pr.r.map(q => q[0])), S = new Set(eu.ids || []), vues = new Set(eu.vues || []), W = TT.flatMap(t => t.eventWindows || []).filter(w => /(TriosCashCup|ReloadDuosCashCup|PerformanceEvaluation\w*)_Event\d+Round1_EU$/.test(w.eventWindowId) && Date.parse(w.endTime) < now - 36e5 && Date.parse(w.endTime) > now - 26 * JOUR && !vues.has(w.eventWindowId)).sort((a, b) => Date.parse(b.endTime) - Date.parse(a.endTime)).slice(0, 2);
  for (const w of W) { dit(`Joueurs EU : ${w.eventWindowId}`); let tot = 1; for (let p = 0; p < tot && p < 50; p++) { await attends(1100); const lb = (await J(page(w, p))).leaderboard; tot = lb.totalPages || 1; for (const e of lb.entries || []) for (const j of e.players || []) { if (!j?.accountId) continue; const i = idc(j.accountId); if (top.has(i)) S.add(i); } } vues.add(w.eventWindowId); } return { ids: [...S], vues: [...vues].slice(-40) };
}
const BONUS = [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250, 275, 300, 325, 350, 400, 450, 500, 600, 700, 800, 1000];
export async function rangs({ J, attends, joueurs, eq }) {
  const o = {}; for (const j of joueurs) { await attends(1300); const M = (await J(`/v1/ranked/account-ranks?accountId=${j.id}`)).modes || [], d = t => { const m = M.find(m => m.rankingType === t)?.currentDivision; return m ? { d: m.division, n: m.divisionName, b: BONUS[Math.min(m.division, BONUS.length - 1)] } : null; }; o[idc(j.id)] = { nom: j.nom, br: d('ranked-br-combined') || eq[idc(j.id)]?.br || null, rl: d('ranked-blastberry-combined') || eq[idc(j.id)]?.rl || null }; } return o;
}
// War Legend : seulement les infos utiles au planning, avec le lien vers leur page
export async function warLegend({ ag, now, dit }) {
  const E = await lis('https://www.wls.gg/api/v5/search/events?size=20&from=0&!owner.name=EpicGames'), L = []; for (const e of E.current_events || []) { const w = e.window || {}, t = e.tags || []; if (!e.public || !+w.start_time) continue; L.push({ id: 'wl' + e.id + '-' + w.id, n: String(e.name).trim().slice(0, 80), f: { Squad: 'Section' }[e.game_mode] || e.game_mode || '', r: e.region || '', p: e.prizepool_total?.display || '', d: new Date(+w.start_time * 1000).toISOString(), e: new Date(+w.end_time * 1000).toISOString(), t: t.includes('t:zb') || t.includes('t:zerobuild') ? 'Zéro construction' : t.includes('t:reload') ? 'Reload' : t.includes('t:br') ? 'Battle Royale' : '', l: 'https://www.wls.gg/' + String(e.vanity).replace(/[^\w/%-]/g, '') }); }
  try { for (const c of (await lis('https://www.wls.gg/_wls/creative-cups')).cups || []) if (c.public && c.startAt > now - 6 * 36e5) L.push({ id: 'wc' + c.id, n: String(c.name).trim().slice(0, 80), f: c.teamMode || '', r: (c.regionCodes || [])[0] || c.region || '', p: String(c.cashPrize || '').slice(0, 30), d: new Date(c.startAt).toISOString(), e: null, t: 'Créatif, ' + String(c.gameMode || '').toLowerCase(), l: /^https:\/\/creative\.wls\.gg\//.test(c.url) ? c.url : 'https://creative.wls.gg/creative' }); } catch (e) { dit(`War Legend créatif : ${e.message}`); }
  const vus = new Set(L.map(x => x.id)), garde = (ag.wl || []).filter(x => !vus.has(x.id) && Date.parse(x.e || x.d) > now - 12 * 36e5 && Date.parse(x.d) < now); return { wl: [...L, ...garde].sort((a, b) => a.d.localeCompare(b.d)), wlLu: new Date(now).toISOString() };
}
// Noble : les maps de spawn que le staff ouvre à chaque session. Ça dit quand un serveur est actif, pas ce qui est annoncé.
export async function noble({ now, attends }) {
  const o = []; for (const [k, n, g] of NOBLE) { await attends(800); const L = ((await lis(`https://map.nobleprac.com/api/sessions?guildId=${g}`)).sessionDatas || []).filter(s => Date.parse(s.createdAt) > now - 29 * JOUR).map(s => [String(s.sessionName).replace(/^Copy of /, '').replace(/\s*\[.*?\]\s*/g, ' ').trim().slice(0, 60), s.createdAt.slice(0, 16) + 'Z']); o.push({ k, n, s: L }); } return { sc: o, scLu: new Date(now).toISOString() };
}

// Le rang exact d'un joueur, même loin du top 10 000 : la recherche publique de la page officielle d'Epic. Si leur site refuse le robot, on n'insiste pas.
const EPIC = 'https://www.fortnite.com/competitive/power-rankings.data', AG = { ...UA, accept: '*/*' };
export function decode(t) { // le format de leur page : un tableau où chaque nombre renvoie à une autre case
  const A = JSON.parse(t.split('\n')[0]), v = (i, n = 0) => { if (i < 0 || n > 12) return null; const x = A[i]; if (Array.isArray(x)) return x.map(k => typeof k === 'number' ? v(k, n + 1) : k); if (x && typeof x === 'object') { const o = {}; for (const k in x) o[A[+k.slice(1)]] = v(x[k], n + 1); return o; } return x; }; return Object.values(v(0)).find(q => q?.data)?.data || {};
}
export async function prExact(nom) {
  const r = await fetch(`${EPIC}?user=${encodeURIComponent(nom)}&region=EU&_routes=routes%2Fcompetitive.power-rankings`, { headers: AG, signal: AbortSignal.timeout(30000) }); if (r.status !== 200) throw new Error(`Epic refuse le robot (${r.status}${r.headers.get('x-amzn-waf-action') || r.headers.get('cf-mitigated') ? ', vérification' : ''})`);
  const d = decode(await r.text()), q = d.searchResult; return d.searchStatus === 'found' && q ? { n: q.displayName, rg: q.rank, pr: q.score, d: q.deltaScore || 0, dp: q.deltaPosition || 0, pk: q.peakScore || 0, c: q.country || '' } : { n: nom, no: d.searchStatus || 'inconnu' };
}
// La team et les pseudos de amis.txt : relus quand Epic recalcule le PR, quand la liste change, sinon deux fois par jour
export async function exacts({ J, attends, joueurs, amis, ex, pr, now, dit }) {
  const noms = {}; try { for (const a of (await J(`/v1/accounts/lookup-by-account-id-bulk?accountIds=${joueurs.map(j => j.id).join(',')}`)).accounts || []) if (a.accountDetails?.epic) noms[idc(a.accountId)] = a.accountDetails.epic; } catch (e) { dit(`Pseudos de la team : ${e.message}`); }
  const D = joueurs.map(j => ({ id: idc(j.id), nom: noms[idc(j.id)] || ex.r?.find(q => q.id === idc(j.id))?.n })).concat(amis.map(nom => ({ id: '', nom }))).filter(j => j.nom), cle = JSON.stringify(D), vieux = now - Date.parse(ex.lu || 0) > 12 * 36e5; if (!vieux && ex.cle === cle && ex.date === pr.date) return ex;
  const r = []; for (const j of D) { await attends(2500); const q = await prExact(j.nom); r.push({ ...q, id: j.id }); } dit(`Rang exact lu pour ${r.filter(q => !q.no).length} joueurs sur ${r.length}`); return { cle, date: pr.date, lu: new Date(now).toISOString(), r };
}
