// Ce que le bot AI Gameplan retient de TOUTES les games lues : où l'on marche, quels coffres s'ouvrent, comment finissent les fights, quand on part, où tombent les zones.
// Un résumé par game, puis des sommes : rien de nominatif n'est gardé.
const med = L => { if (!L.length) return null; const v = [...L].sort((a, b) => a - b); return v[v.length >> 1]; }, r1 = v => Math.round(v * 10) / 10, ro = Math.round;
import { horaire } from './releve.mjs';
export const COTE = { br: 5 }; // taille d'une case du plan des passages, en mètres (4 m en Reload)
export const vide = () => ({ ids: [], cel: {}, ch: [], eq: [], z: [], pos: [], ry: [], srv: 0 });
export function resume(j, id, T, A, k) {
  const M = 1 / T.s / 100, cote = COTE[k] || 4, nb = Math.ceil(2048 * M / cote), o = vide(); o.ids.push(id); const XY = (X, Y) => A.XY(T, X, Y), cel = {}, S = {}; for (const x of j.s || []) S[x.c.toLowerCase().slice(0, 12)] = x.s;
  const P = j.j.filter(q => q.l && q.t != null); if (!P.length) return o;
  // les passages : chaque joueur compte une fois par case
  const passe = (L, max) => { const vu = new Set(), met = (x, y) => { const a = Math.floor(x * M / cote), b = Math.floor(y * M / cote); if (a >= 0 && b >= 0 && a < nb && b < nb) vu.add(b * nb + a); }; for (let i = 0; i < L.length; i++) { const [t, x, y] = L[i]; met(x, y); const p = L[i - 1]; if (!p) continue; const d = Math.hypot(x - p[1], y - p[2]) * M; if (d < cote || d > max || d / Math.max(1, t - p[0]) > 14) continue; const n = Math.ceil(d / cote * 1.5); for (let s = 1; s < n; s++) met(p[1] + (x - p[1]) * s / n, p[2] + (y - p[2]) * s / n); } for (const c of vu) cel[c] = (cel[c] || 0) + 1; };
  const px = (f, e = 1) => { const v = []; for (let i = 0; i < (f || []).length; i += 3) v.push([f[i], ...XY(f[i + 1] * e, f[i + 2] * e)]); return v; };
  for (const q of P) { const r = px(q.r), f = px(q.f, 100); passe(r, 60); const fin = r.at(-1)?.[0] ?? 0; passe(f.filter(z => z[0] > fin), 45); } o.cel = cel;
  // équipes : le drop, le fight, le départ
  const E = {}; for (const q of P) (E[q.e] ??= []).push(q); const eq = Object.values(E).map(m => ({ m: m.sort((a, b) => a.t - b.t), s: m.map(q => XY(q.l[0], q.l[1])) })), de = Math.max(...j.j.map(q => q.p || 0)), rc = k === 'br' ? 100 : 75, ray = k === 'br' ? 150 : 100;
  for (const e of eq) { const { m, s } = e, t0 = m[0].t, I = m.map(q => q.q), adv = eq.filter(z => z !== e && z.s.some(a => s.some(b => Math.hypot(a[0] - b[0], a[1] - b[1]) * M < rc))), vie = m.map(q => { const d = S[q.c.toLowerCase().slice(0, 12)]?.du; return d != null ? d : q.r.at(-3) < 170 ? q.r.at(-3) : 999; }), C = j.c.filter(c => I.includes(c.q) && c.t - t0 >= -2).map(c => [c.k, c.t - t0]).sort((a, b) => a[1] - b[1]);
    const cx = s.reduce((a, q) => a + q[0], 0) / s.length, cy = s.reduce((a, q) => a + q[1], 0) / s.length; let ec = 0; for (const a of s) for (const b of s) ec = Math.max(ec, Math.hypot(a[0] - b[0], a[1] - b[1]) * M); const l = m[vie.indexOf(Math.max(...vie))], tr = px(l.r).map(q => [q[0] + l.t - t0, q[1], q[2]]); if (l.f) { const fin = tr.at(-1)?.[0] ?? 0; for (const q of px(l.f, 100)) if (q[0] + l.t - t0 > fin) tr.push([q[0] + l.t - t0, q[1], q[2]]); }
    const loin = q => Math.hypot(q[1] - cx, q[2] - cy) * M > ray; let q = null; for (let i = 0; i < tr.length && q == null; i++) if (loin(tr[i]) && tr.slice(i).filter(z => z[0] < tr[i][0] + 40).every(loin)) q = ro(tr[i][0]); let b = null, dist = 0; for (let i = 0; i < tr.length; i++) { if (tr[i][0] > 182) break; if (i) { const d = Math.hypot(tr[i][1] - tr[i - 1][1], tr[i][2] - tr[i - 1][2]) * M; if (d < 130) dist += d; } b = tr[i]; }
    const coffres = C.filter(c => c[0] !== 1), t1a = Math.min(999, ...adv.map(z => z.m[0].t));
    o.eq.push([r1(cx), r1(cy), adv.length, ro(ec), ro(Math.min(999, Math.max(...vie))), Math.min(...m.map(q => q.p)), de, m.reduce((a, q) => a + q.k, 0), coffres.length ? ro(coffres[0][1]) : -1, coffres.filter(c => c[1] <= 45).length, coffres.filter(c => c[1] <= 180).length, q ?? -1, b && b[0] > 120 ? ro(b[1]) : -1, b && b[0] > 120 ? ro(b[2]) : -1, adv.length ? t0 <= t1a ? 1 : 0 : -1, m.length, ro(Math.min(999, ...vie)), ro(dist), P.length > 19 ? 1 : 0]); }
  // coffres ouverts (positions exactes), avec le temps depuis l'atterrissage de celui qui l'ouvre
  const par = Object.fromEntries(P.map(q => [q.q, q])); for (const c of j.c) { const [x, y] = XY(c.p[0], c.p[1]), q = par[c.q]; o.ch.push([r1(x), r1(y), ro((c.p[2] || 0) / 100), c.k, 1, q && c.t >= q.t && c.t - q.t < 180 ? 1 : 0]); }
  // le rythme : secondes par coffre, chez ceux qui en ouvrent au moins 4 en 3 min
  for (const q of P) { const L = j.c.filter(c => c.k !== 1 && c.q === q.q && c.t >= q.t - 1 && c.t <= q.t + 180).map(c => c.t).sort((a, b) => a - b); if (L.length > 3) o.ry.push(r1((L.at(-1) - L[0]) / (L.length - 1))); } if (P.length > 19) o.srv = 1;
  // zones, en secondes depuis l'atterrissage du lobby. Seulement les games complètes : dans une game enregistrée sur un PC, l'heure des zones est celle du serveur et celle des joueurs est celle du PC
  const t0 = med(P.map(q => q.t)); if (j.z?.length && P.length > 19) { o.z.push(j.z.slice(0, 9).map(z => [z[2], ro(z[0] - t0), ro(z[1] - t0)])); // place des équipes dans la zone quand elle se ferme : distance au centre / rayon
    for (const [i, z] of j.z.slice(0, 7).entries()) { const [zx, zy] = XY(z[3], z[4]); for (const e of eq) { const D = e.m.filter(q => q.f).map(q => { let b = null; for (let a = 0; a < q.f.length; a += 3) { const t = q.f[a] + q.t; if (Math.abs(t - z[1]) <= 9) b = XY(q.f[a + 1] * 100, q.f[a + 2] * 100); } return b; }).filter(Boolean); if (D.length) { const x = D.reduce((a, d) => a + d[0], 0) / D.length, y = D.reduce((a, d) => a + d[1], 0) / D.length; o.pos.push([i, r1(Math.hypot(x - zx, y - zy) * M / z[2] * 10), Math.min(...e.m.map(q => q.p)) <= Math.max(3, de * .2) ? 1 : 0]); } } } }
  return o;
}
export function ajoute(a, b) { // somme de deux résumés, sans compter deux fois la même game
  if (b.ids.some(i => a.ids.includes(i))) return a; a.ids.push(...b.ids); for (const c in b.cel) a.cel[c] = (a.cel[c] || 0) + b.cel[c]; a.eq.push(...b.eq); a.z.push(...b.z); a.pos.push(...b.pos); a.ry.push(...b.ry); a.srv += b.srv;
  const G = a.G ??= {}; if (!a.gp) { a.gp = 1; for (const c of a.ch) (G[(c[0] >> 2) + ',' + (c[1] >> 2)] ??= []).push(c); } for (const c of b.ch) { let m = null; for (let i = -1; i < 2 && !m; i++) for (let j = -1; j < 2 && !m; j++) m = (G[((c[0] >> 2) + i) + ',' + ((c[1] >> 2) + j)] || []).find(z => z[3] === c[3] && Math.abs(z[2] - c[2]) < 2 && Math.hypot(z[0] - c[0], z[1] - c[1]) < 1.1); if (m) { m[4] += c[4]; m[5] += c[5]; } else { const n = [...c]; a.ch.push(n); (G[(n[0] >> 2) + ',' + (n[1] >> 2)] ??= []).push(n); } }
  return a;
}
export const nu = a => { const { G, gp, ...o } = a; return o; };
// le fichier que lit la page
export function publie(a, K, T, k, PH, centres) {
  const M = 1 / T.s / 100, cote = COTE[k] || 4, nb = Math.ceil(2048 * M / cote), rle = []; let v = 0, n = 0; const cl = c => c >= 4 ? 3 : c >= 2 ? 2 : c ? 1 : 0; for (let i = 0; i < nb * nb; i++) { const c = cl(a.cel[i] || 0); if (c === v) n++; else { rle.push(n * 4 + v); v = c; n = 1; } } rle.push(n * 4 + v);
  const ch = K.map(q => [r1(q[0]), r1(q[1]), q[4] == null ? null : ro(q[4] / 100), q[2], 0, 0]), pris = new Map(ch.map((c, i) => [i, c])); for (const c of a.ch) { let b = null, m = 1.3; for (const q of pris.values()) { const d = Math.hypot(q[0] - c[0], q[1] - c[1]); if (d < m && (q[3] === 1) === (c[3] === 1) && (q[2] == null || Math.abs(q[2] - c[2]) < 2)) { m = d; b = q; } } if (b) { b[4] += c[4]; b[5] += c[5]; if (b[2] == null) b[2] = c[2]; } }
  const ph = horaire(k, a.z).ph.slice(0, 8), pos = [0, 1, 2, 3, 4, 5, 6].map(i => { const L = a.pos.filter(p => p[0] === i), b = L.filter(p => p[2]).map(p => p[1] / 10), c = L.filter(p => !p[2]).map(p => p[1] / 10); return [b.length, b.length ? r1(med(b)) : null, c.length, c.length ? r1(med(c)) : null]; });
  return { ng: a.ids.length, gs: Math.max(1, a.srv), ry: a.ry.length > 7 ? [...a.ry].sort((x, y) => x - y)[a.ry.length >> 2] : null, cote, nb, cel: rle, ch, eq: a.eq, ph, pos, z: centres };
}
