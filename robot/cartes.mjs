// Calage des maps : position du jeu (cm) -> pixel de l'image. a = [xX, xY, x0, yX, yY, y0], s = pixels par cm
const droit = (s, x, y) => ({ s, a: [s, 0, x, 0, s, y] }), quart = (s, x, y) => ({ s, a: [0, s, x, -s, 0, y] });
export const CALAGE = {
  br: droit(.0068129, 964.5, 1019), oasis: quart(2048 / 174656, 1018.04, 1126.6), venture: quart(.0172812, 894.9, 1028.5), slurp: quart(.0156546, 806, 1079.7), elite: quart(.0145386, 982.6, 1256.9),
  nitemare: droit(.0146604, 1068.9, 1097.2), springfield: droit(.0136471, 840.6, 1024.6), squid: droit(.0164137, 1154.55, 1176.13), surf: { s: .0185225, a: [0, -.0185225, 940.9, .0185225, 0, 872.7] } };
// nom de la map ou du mode dans le replay -> map de l'appli
const NOMS = [[/Vega_Terrain|carte br/, 'br'], [/PunchBerry/, 'oasis']];
export function quelleCarte(j, POI) {
  const t = `${j.map || ''} ${j.liste || ''}`; for (const [r, k] of NOMS) if (r.test(t)) return k;
  if (/_Terrain/.test(j.map || '')) return null; // nouvelle map : à caler avant de l'afficher
  if (/Tournament_FN_|Showdown_CTS|Habanero(Solo|Duo|Trio|Squad)|Playlist_Default(Solo|Duo|Trio|Squad)/.test(t)) return 'br'; if (!/RE_|Berry|Blast|Reload|Punch|Piper/i.test(t)) return null;
  // map Reload inconnue : celle dont les villes collent le mieux aux atterrissages, si l'écart est net
  const L = j.j.map(q => q.l).filter(Boolean); if (L.length < 20) return null; const N = Object.keys(CALAGE).filter(k => k !== 'br' && POI[k]).map(k => { const { a, s } = CALAGE[k]; return [k, L.reduce((m, p) => { const x = a[0] * p[0] + a[1] * p[1] + a[2], y = a[3] * p[0] + a[4] * p[1] + a[5]; return m + Math.min(...POI[k].map(q => Math.hypot(q.x - x, q.y - y))) / s; }, 0) / L.length]; }).sort((u, v) => u[1] - v[1]); j.sc = N.slice(0, 3).map(q => q[0] + ' ' + Math.round(q[1] / 100)).join(', '); return N[0][1] < N[1][1] * .8 ? N[0][0] : null;
}

// Les villes officielles, relevées par le robot : une ville ajoutée ou déplacée par une mise à jour arrive toute seule sur nos maps, une ville retirée en sort. Pour celles qu'on a déjà, on garde la place exacte du nom sur la map du jeu
const IDC = { br: 'br', oasis: 'reload-oasis', venture: 'reload', slurp: 'reload-slurp', squid: 'reload-timberstake', nitemare: 'reload-sourspawn', surf: 'reload-surfcity', elite: 'reload-elitestronghold', springfield: 'reload-springfield' }, net = n => n.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
export function villesDe(base, cartes) {
  const o = {}; for (const k in base) { const T = CALAGE[k], B = base[k], O = (cartes[IDC[k]]?.p || []).filter(q => /^(POI|Generic)\./.test(q[3] || '')).map(([n, X, Y]) => ({ n, x: T ? T.a[0] * X + T.a[1] * Y + T.a[2] : 0, y: T ? T.a[3] * X + T.a[4] * Y + T.a[5] : 0 })); o[k] = B; if (!T || O.length < 5 || O.length > B.length + 3) continue;
    const paires = O.map(q => [q, B.find(b => net(b.n) === net(q.n))]), bons = paires.filter(([q, b]) => b && Math.hypot(q.x - b.x, q.y - b.y) < 60); if (bons.length < Math.min(B.length, O.length) * .6) continue; // le calage de la map doit tomber juste avant de toucher à quoi que ce soit
    o[k] = paires.map(([q, b]) => b && Math.hypot(q.x - b.x, q.y - b.y) < 90 ? b : { n: b?.n || q.n, x: Math.round(q.x * 10) / 10, y: Math.round(q.y * 10) / 10 }); } return o;
}
