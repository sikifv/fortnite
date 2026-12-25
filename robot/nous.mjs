// Nos propres games : où on se pose, ce qui se passe au drop, et le résultat. C'est ce qui permet à AI Gameplan de faire un plan pour nous et pas pour tout le monde
export const NOUS = [['sikïifv', 'sikïifv'], ['astra', 'sɐ astra'], ['nougat', 'nougat 10']];
const qui = n => NOUS.findIndex(([, t]) => (n || '').toLowerCase().includes(t));
export function nosGames(L, T, A, k) { // L : [game, infos] où infos = { d: date, t: type, p: place, e: élims, du: secondes en vie } quand on les connaît
  const G = L.filter(([j]) => j.j?.some(q => qui(q.n) >= 0)); if (!G.length) return []; const br = k === 'br', { P } = A.plans(G.map(([j], n) => [j, n]), T, br ? 100 : 75, br ? 150 : 100, new Set(G.keys())), R = [], r1 = v => Math.round(v * 10) / 10;
  for (const e of P) { const id = e.j.map(qui), n = id.filter(i => i >= 0).length; if (!n || n * 2 < e.j.length || e.j.length < 2) continue; const x = G[e.g][1], c3 = e.c.filter(c => c[2] <= 180), j = {}; id.forEach((i, m) => { if (i < 0) return; const c = c3.filter(c => c[3] === m).map(c => c[2]); j[i] = [r1(e.s[m * 2]), r1(e.s[m * 2 + 1]), c.length, c[0] ?? -1, c.at(-1) ?? -1]; });
    R.push({ d: x.d, t: x.t, p: x.p ?? (e.p < 90 ? e.p : 0), k: x.e ?? e.k, du: x.du ?? (e.d || 0), nc: e.nc, q: e.q ?? -1, c: c3.length, n: e.j.length, j }); }
  return R.sort((a, b) => a.d.localeCompare(b.d));
}
