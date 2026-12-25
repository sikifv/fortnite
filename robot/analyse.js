// Transforme les games lues (résultats bruts) en finales, coffres et objets pour l'appli
(function (R) {
  const AR = { ThunderPump: 'Thunder Shotgun', LastGasp: 'Last Gasp Pistol', Crownholder: 'Crown Holder AR', RicochetSlug: 'Shatterpoint Shotgun', FastAR: 'Shield Breaker AR', FeralCorgi: 'Striker AR', HammerDown: 'Stampede SMG', LoopSiphon: 'Knock Tally Shotgun', Fang_Pistol: 'Lancehead Pistol', Lancehead: 'Lancehead Pistol', Thermal: 'Wall Warden DMR', WallWarden: 'Wall Warden DMR', FirePetal_Athena: 'Veiled Precision SMG', SMG_FirePetal: 'Veiled Precision SMG', IcicleCrossbow: 'Hailstorm', IcicileCrossbow: 'Hailstorm' };
  const SO = { ShieldSmall: 'Mini-potion', ShieldPot: 'Potion', MedBox: 'Medkit', Bandage: 'Bandages', SlurpJuice: 'Slurp Juice', AppleSunSmall: 'Crash Pad Jr.', ChillBronco: 'Chug Splash', BlizzardGrenade: 'Grenade de blizzard', ShieldGenerator: 'Bulle de bouclier', TreelightChains: 'Grappin de Noël', OctArms: 'Bras de Doc Ock' };
  const RA = { C: 'C', UC: 'U', R: 'R', VR: 'E', SR: 'L' }, nom = (w, D) => { const l = w.toLowerCase(); for (const k in D) if (l.includes(k.toLowerCase())) return D[k]; }, rar = w => { const m = /_(C|UC|R|VR|SR)$/.exec(w); return m ? RA[m[1]] : ''; };
  const XY = (T, X, Y) => T.a ? [r1(T.a[0] * X + T.a[1] * Y + T.a[2]), r1(T.a[3] * X + T.a[4] * Y + T.a[5])] : [r1(X * T.s + T.x), r1(Y * T.s + T.y)];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], (a[2] || 0) - (b[2] || 0)), r1 = v => Math.round(v * 10) / 10;
  const med = L => { const s = [...L].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  function rdp(p, e) { if (p.length < 3) return p; const a = p[0], b = p.at(-1), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; let m = -1, i = 0; for (let j = 1; j < p.length - 1; j++) { const c = p[j], d = L > 1e-6 ? Math.abs((b[0] - a[0]) * (a[1] - c[1]) - (a[0] - c[0]) * (b[1] - a[1])) / L : Math.hypot(a[0] - c[0], a[1] - c[1]); if (d >= m) { m = d; i = j; } } return m > e ? [...rdp(p.slice(0, i + 1), e).slice(0, -1), ...rdp(p.slice(i), e)] : [a, b]; }
  const perms = n => n < 2 ? [[0]] : perms(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
  // deux conteneurs ouverts dans la même image peuvent échanger leur identité : on la rend grâce aux autres games
  function repare(J) {
    const G = [], ref = {}; for (const j of J) { let g = null; for (const c of [...j.c].sort((a, b) => a.t - b.t)) { if (g && c.t - g.at(-1).t < .12) g.push(c); else G.push(g = [c]); } }
    for (const x of G) if (x.length === 1) (ref[x[0].i] ??= []).push(x[0].p);
    for (let tour = 0; tour < 3; tour++) { const M = {}; for (const k in ref) M[k] = [0, 1, 2].map(a => med(ref[k].map(p => p[a])));
      for (const x of G) { const n = x.length; if (n < 2 || n > 6) continue; let b = 1e18, bp; for (const p of perms(n)) { let s = 0; for (let i = 0; i < n; i++) s += M[x[i].i] ? Math.min(dist(M[x[i].i], x[p[i]].p), 5e3) : 2500; if (s < b - 1e-6 || Math.abs(s - b) < 1e-6 && p.every((v, i) => v === i)) { b = s; bp = p; } }
        const id = x.map(c => [c.i, c.k]); bp.forEach((v, i) => { [x[v].i, x[v].k] = id[i]; }); for (const c of x) if (!M[c.i] || dist(M[c.i], c.p) < 200) (ref[c.i] ??= []).push(c.p); } }
  }
  // une game brute -> équipes affichables (T : projection de la map)
  function equipes(j, T) {
    const px = p => XY(T, p[0], p[1]), E = {}; for (const q of j.j) (E[q.e] ??= []).push(q); const L = [];
    for (const m of Object.values(E)) {
      m.sort((a, b) => a.t - b.t); const t0 = m[0].t, S = m.map(q => px(q.l)), I = m.map(q => q.q);
      const J = m.map(q => { const v = []; for (let i = 0; i < q.r.length; i += 3) v.push([q.r[i], ...px([q.r[i + 1], q.r[i + 2]])]); const w = []; for (const a of q.a) { const n = nom(a, AR); if (n && !w.includes(n)) w.push(n); } return { n: q.n, t: Math.round(q.t - t0), k: q.k, w, r: [0, 1, 2].map(s => { const o = v.filter(p => p[0] >= s * 60 - 1 && p[0] <= s * 60 + 60).map(p => [p[1], p[2]]); return rdp(o, .35).flat(); }) }; });
      const C = j.c.filter(c => I.includes(c.q) && c.t <= m[I.indexOf(c.q)].t + 180).sort((a, b) => a.t - b.t).map(c => [...px(c.p), Math.round(c.t - t0), I.indexOf(c.q), c.k, c.b.flatMap(w => { const a = nom(w, AR), s = nom(w, SO); return [...a ? [a + '|' + rar(w)] : [], ...s ? [s] : []]; })]);
      const n = {}; for (const s of S) { const v = T.poi.reduce((a, b) => Math.hypot(a.x - s[0], a.y - s[1]) <= Math.hypot(b.x - s[0], b.y - s[1]) ? a : b).n; n[v] = (n[v] || 0) + 1; }
      let ec = 0; for (const a of S) for (const b of S) ec = Math.max(ec, Math.hypot(a[0] - b[0], a[1] - b[1])); L.push({ p: Math.min(...m.map(q => q.p)), s: Object.entries(n).sort((a, b) => b[1] - a[1])[0][0], e: Math.round(ec / T.s / 100), j: J, c: C, id: m.map(q => q.c) });
    }
    return L.sort((a, b) => a.p - b.p);
  }
  // toutes les games d'une finale -> résumé
  function finale(cup, J, T) {
    const n = cup.games.length, use = {}, EQ = J.map(j => j && equipes(j, T)), t = []; let tot = 0;
    for (const j of J) if (j) for (const q of j.j) { tot++; for (const w of new Set(q.a.map(a => nom(a, AR)).filter(Boolean))) use[w] = (use[w] || 0) + 1; }
    EQ.forEach((L, i) => L && L.forEach((e, z) => { let o = t.find(o => e.id.some(k => o.id.has(k))); if (!o) t.push(o = { id: new Set(), j: [], r: Array(n).fill(null) }); e.id.forEach((k, x) => { if (!o.id.has(k)) { o.id.add(k); o.j.push(e.j[x].n); } }); o.r[i] = [e.p, e.s, e.c.filter(c => c[4] !== 1).length, e.j.reduce((a, j) => a + j.k, 0), z]; }));
    const court = k => k.toLowerCase().slice(0, 12), ST = {}; J.forEach((j, i) => { if (j && j.s) ST[i + 1] = j.s.map(x => ({ c: court(x.c), n: x.n, p: x.p, s: x.s })); });
    for (const o of t) { const ids = new Set([...o.id].map(k => k.toLowerCase())), x = (cup.eq || []).find(q => q.j.some(k => [...ids].some(z => z.startsWith(k[0].toLowerCase())))); if (x) { o.o = x.r; o.pts = x.p; } o.ids = [...o.id].map(court); delete o.id; }
    const moy = o => { const L = o.r.filter(Boolean); return L.reduce((a, q) => a + q[0], 0) / L.length; }; t.sort((a, b) => (a.o || 999) - (b.o || 999) || moy(a) - moy(b)); return { nb: n, n: tot, use, T: t, EQ, S: ST };
  }
  // conteneurs vus dans toutes les games -> un seul par objet, à la position la plus souvent observée ([x, y, type, games])
  function base(J, T, deja = []) {
    const K = deja.map(k => [...k]), G = {}, cle = (x, y) => (x / 4 | 0) + ',' + (y / 4 | 0), met = (k, i) => (G[cle(k[0], k[1])] ??= []).push(i), V = {}; K.forEach(met); for (const j of J) for (const c of j.c) (V[c.i] ??= []).push(c);
    for (const i in V) { let b = []; for (const c of V[i]) { const g = V[i].filter(d => dist(c.p, d.p) < 300); if (g.length > b.length) b = g; } const p = [0, 1, 2].map(a => med(b.map(c => c.p[a]))), [x, y] = XY(T, p[0], p[1]); let h = -1; for (let a = -1; a < 2; a++) for (let e = -1; e < 2; e++) for (const n of G[cle(x + a * 4, y + e * 4)] || []) if (Math.hypot(K[n][0] - x, K[n][1] - y) < .8 && (K[n][4] == null || Math.abs(K[n][4] - p[2]) < 120)) h = n; if (h < 0) { h = K.push([x, y, b[0].k, 0, p[2]]) - 1; met(K[h], h); } K[h][3] += b.length; }
    return K;
  }
  // objets de décor : on sait quand, pas où. Le même objet touché dans 3 games ou plus : le seul endroit où il y avait un joueur à chaque fois.
  function croise(J, min = 3, R0 = 45, exact = null) {
    const O = {}; J.forEach((j, g) => { for (const o of j.o || []) if (o.c && !(exact && exact.has(o.i))) (O[o.i] ??= { k: o.k, v: [] }).v.push(o.c); }); const S = [];
    for (const i in O) { const { k, v } = O[i]; if (v.length < min) continue; const A = v.reduce((a, b) => b.length < a.length ? b : a), P = [];
      for (const s of v.length > min ? v : [A]) for (const p of s) { const L = []; for (const c of v) { let b = null, m = R0; for (const q of c) { if (Math.abs(q[0] - p[0]) > m || Math.abs(q[1] - p[1]) > m) continue; const d = dist(p, q); if (d < m) { m = d; b = q; } } if (b) L.push(b); } if (L.length >= min) { const c = [0, 1, 2].map(a => med(L.map(q => q[a]))); P.push({ n: L.length, c, e: L.reduce((a, q) => a + dist(q, c), 0) / L.length }); } }
      P.sort((a, b) => b.n - a.n || a.e - b.e); const a = P[0]; if (!a || P.some(b => b.n === a.n && dist(a.c, b.c) > 150)) continue; if (a.n < Math.ceil(v.length * .6)) continue; S.push({ i, k, p: a.c.map(x => x * 10), n: a.n }); }
    return S;
  }
  // un coup sur l'objet donne sa position exacte ; sinon on croise les games. deja : [x, y, type] déjà connus
  function decor(J, T, deja = []) {
    const M = {}, D = deja.map(d => ({ x: d[0], y: d[1], k: d[2], i: d[3] })), vus = new Set(D.map(d => d.i)), met = o => { if (o.k === 'peche' ? !D.some(d => d.k === o.k && Math.hypot(d.x - o.x, d.y - o.y) < 1) : !vus.has(o.i)) { vus.add(o.i); D.push(o); } }; for (const j of J) for (const o of j.o || []) if (o.p) (M[o.i] ??= { k: o.k, v: [] }).v.push(o.p);
    for (const i in M) { const c = [0, 1].map(a => med(M[i].v.map(p => p[a]))); const [x, y] = XY(T, c[0], c[1]); met({ i, k: M[i].k, x, y }); }
    for (const o of croise(J, 3, 45, new Set(Object.keys(M)))) { const [x, y] = XY(T, o.p[0], o.p[1]); met({ i: o.i, k: o.k, x, y }); } return D;
  }
  // où chaque équipe se pose et ce qu'elle devient. L : [game, n° de game]. Une ligne = [n°, place, secondes en vie, éliminations, coffres en 2 min, noms, positions]
  function drops(L, T) {
    return L.flatMap(([j, n]) => { const S = {}, E = {}; for (const x of j.s || []) S[x.c.toLowerCase().slice(0, 12)] = x.s; for (const q of j.j) if (q.l) (E[q.e] ??= []).push(q);
      return Object.values(E).map(m => { const I = m.map(q => q.q), vie = m.map(q => S[q.c.toLowerCase().slice(0, 12)]?.du ?? (q.r.at(-3) < 170 ? q.r.at(-3) : 999)); return [n, Math.min(...m.map(q => q.p)), Math.round(Math.max(...vie)), m.reduce((a, q) => a + q.k, 0), j.c.filter(c => c.k !== 1 && I.includes(c.q) && c.t <= m[I.indexOf(c.q)].t + 120).length, m.map(q => q.n), m.flatMap(q => XY(T, q.l[0], q.l[1]).map(Math.round))]; }).sort((a, b) => a[1] - b[1]); });
  }
  R.Analyse = { XY, drops, decor, repare, equipes, finale, base, croise };
})(typeof window === 'undefined' ? globalThis : window);
