// War Legend : le score qu'il faudra sans doute à l'open suivant, d'après les opens déjà joués de la même cup.
// Rien s'il n'y a pas encore eu d'open, rien pour les demi-finales, dernières chances et finales.
const PAS = /finale?|demi|semi|closed|last|derni|chance|invit|heat/i, net = t => String(t || '').replace(/[*_`~]|&nbsp;/g, '').replace(/[ \t\u00a0]+/g, ' ');
const est = (w, e) => { const g = e.groups?.[w.group]?.name || '', n = w.name || ''; return !PAS.test(n) && !(PAS.test(g) && !/open/i.test(n)) && /open|qualif/i.test(g + ' ' + n); };
// combien passent à chaque open : lu dans le règlement de la cup
export function places(desc, i) {
  const t = net(desc), M = new Map(); let m; const r = /open\s*(?:#|n°)?\s*(\d+)?\s*[:→|–-]*\s*(?:les\s+)?top\s*(\d+)(?!\d)(?!\s*\d)/gi;
  while (m = r.exec(t)) { const k = m[1] ? +m[1] : 0; if (!M.has(k)) M.set(k, +m[2]); }
  if (M.size) return { q: M.get(i) || M.get(0) || [...M.values()].at(-1) };
  for (const x of [/top\s*(\d+)\s*(?:\p{L}+\s*){0,3}(?:from|of|de|à|in|par|per)\s*(?:each|chaque|every)\s*open/iu, /(\d+)\s*(?:meilleure?s?)\s*[^\n]{0,60}qualifi/i, /top\s*(\d+)(?!\d)(?!\s*\d)[^\n]{0,40}(?:qualif|awansuj|advance)/i]) if (m = x.exec(t)) return { q: +m[1] };
  if (/open[^\n]{0,12}top\s*1\s+\d+\s*(?:€|\$|chf|zł)/i.test(t)) return { q: 1, gain: 1 }; return null;
}
export async function qualifWL(e, lis, now) {
  const W = [...(e.windows || [])].sort((a, b) => a.start_time - b.start_time), O = W.filter(w => est(w, e)), n = O.findIndex(w => +w.end_time * 1000 > now); if (n < 1) return null;
  const w = O[n], P = places(e.description, n + 1); if (!P?.q || P.q > 1000) return null; const du = x => x.end_time - x.start_time, s = [];
  for (const x of O.slice(0, n).filter(x => +x.end_time * 1000 < now - 6e5).reverse()) { if (s.length === 3) break; if (!/^[\w-]{5,60}$/.test(x.leaderboard || '')) continue; await new Promise(o => setTimeout(o, 400));
    const pg = Math.floor((P.q - 1) / 100), L = await lis(`https://www.wls.gg/api/v5/leaderboards/${x.leaderboard}?page=${pg}`), T = (L.teams || []).find(t => t.place === P.q) || (L.teams || [])[(P.q - 1) % 100]; if (L.page === pg && T?.points > 0 && Math.abs(T.place - P.q) < 3) s.push([+x.start_time * 1000, Math.round(T.points), L.total_entries || 0]); }
  if (!s.length) return null; const p = s.map(x => x[1]), a = p.length > 1 ? [Math.min(...p), Math.max(...p)] : [p[0] * .95, p[0] * 1.05];
  return { d: +w.start_time * 1000, q: P.q, g: P.gain || 0, s, est: [Math.floor(a[0] / 5) * 5, Math.ceil(a[1] / 5) * 5] };
}
