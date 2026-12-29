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
  // Un replay de PC garde aussi des coffres ouverts bien avant, vus de loin, avec du loot resté au sol ailleurs : là, on ne croit que l'ouverture complète, faite par un joueur juste à côté.
  // Dans une game de tournoi complète, tout est vu en direct. Dès 5 games complètes sur une map, un coffre que personne n'a jamais ouvert n'est plus affiché
  const entiere = j => j.j.length > 19, sur = (j, c) => entiere(j) || c.d >= 0 && c.d < 400 && (c.k === 1 ? c.b?.some(b => b.includes('AmmoData')) && !c.b.some(b => /^WID_(Shotgun|SMG|Assault|Pistol|Sniper)/.test(b)) : c.b?.length > 3 && c.b.some(b => b.includes('AmmoData')) && c.b.some(b => b.endsWith('ItemData')));
  function base(J, T, deja = []) {
    const K = deja.map(k => [...k]), G = {}, cle = (x, y) => (x / 4 | 0) + ',' + (y / 4 | 0), met = (k, i) => (G[cle(k[0], k[1])] ??= []).push(i), V = {}; K.forEach(met); for (const j of J) for (const c of j.c) if (sur(j, c)) (V[c.i] ??= []).push(c); const vus = J.filter(entiere).length > 4;
    for (const i in V) { let b = []; for (const c of V[i]) { const g = V[i].filter(d => dist(c.p, d.p) < 300); if (g.length > b.length) b = g; } const p = [0, 1, 2].map(a => med(b.map(c => c.p[a]))), [x, y] = XY(T, p[0], p[1]); let h = -1; for (let a = -1; a < 2; a++) for (let e = -1; e < 2; e++) for (const n of G[cle(x + a * 4, y + e * 4)] || []) if (K[n][5] !== 'c' && Math.hypot(K[n][0] - x, K[n][1] - y) < .8 && (K[n][4] == null || Math.abs(K[n][4] - p[2]) < 120)) h = n; if (h < 0) { h = K.push([x, y, b[0].k, 0, p[2]]) - 1; met(K[h], h); } K[h][3] += b.length; }
    return K.filter(k => vus ? k[3] > 0 : k[5] !== 'c' || !K.some(q => q[5] !== 'c' && q[2] !== 1 && Math.hypot(q[0] - k[0], q[1] - k[1]) < 3)); // posé d'après une capture : dès qu'une game l'ouvre, la position exacte prend la place
  }
  // ce qu'on ose afficher : rien hors de l'image de la map (le jeu y range des objets que personne ne peut atteindre en game), et dès 20 games complètes, seulement les coffres ouverts dans 2 games ou plus
  const dedans = (x, y) => x >= 0 && y >= 0 && x <= 2048 && y <= 2048, propre = (K, completes) => { const S = []; for (const k of [...K].sort((a, b) => b[3] - a[3])) { if (!dedans(k[0], k[1]) || completes >= 20 && k[3] < 2) continue;
      const d = S.find(q => (q[2] === 1) === (k[2] === 1) && Math.hypot(q[0] - k[0], q[1] - k[1]) < 1 && (q[4] == null || k[4] == null || Math.abs(q[4] - k[4]) < 100)); if (d) d[3] += k[3]; else S.push([...k]); } return S; }; // deux points à moins d'un mètre et demi, à la même hauteur : c'est le même coffre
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
    for (const j of J) for (const p of j.vm || []) { const [x, y] = XY(T, p[0], p[1]); if (!D.some(d => d.k === 'vente' && Math.hypot(d.x - x, d.y - y) < 2)) D.push({ k: 'vente', x, y }); }
    for (const o of croise(J, 3, 45, new Set(Object.keys(M)))) { const [x, y] = XY(T, o.p[0], o.p[1]); met({ i: o.i, k: o.k, x, y }); } return D;
  }
  // où chaque équipe se pose et ce qu'elle devient. L : [game, n° de game]. Une ligne = [n°, place, secondes en vie, éliminations, coffres en 2 min, noms, positions]
  function drops(L, T) {
    return L.flatMap(([j, n]) => { const S = {}, E = {}; for (const x of j.s || []) S[x.c.toLowerCase().slice(0, 12)] = x.s; for (const q of j.j) if (q.l) (E[q.e] ??= []).push(q);
      return Object.values(E).map(m => { const I = m.map(q => q.q), vie = m.map(q => S[q.c.toLowerCase().slice(0, 12)]?.du ?? (q.r.at(-3) < 170 ? q.r.at(-3) : 999)); return [n, Math.min(...m.map(q => q.p)), Math.round(Math.max(...vie)), m.reduce((a, q) => a + q.k, 0), j.c.filter(c => c.k !== 1 && I.includes(c.q) && c.t <= m[I.indexOf(c.q)].t + 120).length, m.map(q => q.n), m.flatMap(q => XY(T, q.l[0], q.l[1]).map(Math.round))]; }).sort((a, b) => a[1] - b[1]); });
  }
  // pour le bot de gameplan : ce que fait chaque équipe, combien d'équipes elle a en face au drop, et ce que ça donne. L : [game, n°], rc : distance d'un contest, ray : taille d'un spot (m)
  function plans(L, T, rc, ray, fin = new Set(), rg = null) {
    const M = 1 / T.s / 100, P = [], tous = [], arr = Math.round; for (const [j, n] of L) {
      const S = {}, E = {}; for (const x of j.s || []) S[x.c.toLowerCase().slice(0, 12)] = x.s; for (const q of j.j) if (q.l) (E[q.e] ??= []).push(q); const eq = Object.values(E).map(m => { m.sort((a, b) => a.t - b.t); return { m, S: m.map(q => XY(T, q.l[0], q.l[1])) }; }), de = Math.max(...j.j.map(q => q.p));
      for (const e of eq) { const { m } = e, t0 = m[0].t, I = m.map(q => q.q), adv = eq.filter(o => o !== e && o.S.some(a => e.S.some(b => Math.hypot(a[0] - b[0], a[1] - b[1]) * M < rc))), vie = m.map(q => { const d = S[q.c.toLowerCase().slice(0, 12)]?.du; return d != null ? d : q.r.at(-3) < 170 ? q.r.at(-3) : 999; });
        const cof = j.c.filter(c => c.k !== 1 && I.includes(c.q)).map(c => ({ c, t: c.t - t0 })).filter(q => q.t >= -2).sort((a, b) => a.t - b.t); let ec = 0; for (const a of e.S) for (const b of e.S) ec = Math.max(ec, Math.hypot(a[0] - b[0], a[1] - b[1]) * M);
        const o = { g: n, p: Math.min(...m.map(q => q.p)), de, d: arr(Math.max(...vie)), k: m.reduce((a, q) => a + q.k, 0), nc: adv.length, e: arr(ec), t1: cof.length ? arr(cof[0].t) : null, c45: cof.filter(q => q.t <= 45).length }; tous.push(o);
        const long = m[vie.indexOf(Math.max(...vie))], cx = e.S.reduce((a, s) => a + s[0], 0) / e.S.length, cy = e.S.reduce((a, s) => a + s[1], 0) / e.S.length, px = f => { const v = []; for (let i = 0; i < f.length; i += 3) v.push([f[i], ...XY(T, f[i + 1], f[i + 2])]); return v; };
        const tr = long.f ? (() => { const v = []; for (let i = 0; i < long.f.length; i += 3) v.push([long.f[i] + long.t - t0, ...XY(T, long.f[i + 1] * 100, long.f[i + 2] * 100)]); return v; })() : px(long.r).map(q => [q[0] + long.t - t0, q[1], q[2]]), loin = q => Math.hypot(q[1] - cx, q[2] - cy) * M > ray; let q = null; for (let i = 0; i < tr.length && q == null; i++) if (loin(tr[i]) && tr.slice(i).filter(z => z[0] < tr[i][0] + 40).every(loin)) q = arr(tr[i][0]);
        const simp = (v, e) => rdp(v.map(z => [z[1], z[2], z[0]]), e).map(z => [arr(z[2]), arr(z[0]), arr(z[1])]).flat();
        const r3 = rg?.(m.map(z => z.c.toLowerCase().slice(0, 12)), n); P.push({ ...o, ...(r3 ? { rk: r3[0], ...(r3[1] ? { ng: r3[1] } : {}) } : {}), q, j: m.map(z => z.n), s: e.S.flatMap(z => z.map(r1)), dt: m.map(z => arr(z.t - t0)), w: m.map(z => { const w = []; for (const a of z.a) { const n = nom(a, AR); if (n && !w.includes(n)) w.push(n); } return w; }), r: m.map(z => { const v = px(z.r), fin = v.at(-1)?.[0] ?? 0; if (z.f && fin < 175) for (let i = 0; i < z.f.length; i += 3) if (z.f[i] > fin + 1 && z.f[i] <= 180) v.push([z.f[i], ...XY(T, z.f[i + 1] * 100, z.f[i + 2] * 100)]); // après un reboot, le trajet continue
            const L = []; let s = []; for (const q of v) { const d = s.at(-1); if (d && Math.hypot(q[1] - d[1], q[2] - d[2]) * M > Math.max(130, 45 * (q[0] - d[0]))) { L.push(s); s = []; } s.push(q); } if (s.length) L.push(s); return L.flatMap(s => simp(s.map(q => [q[0] + z.t - t0, q[1], q[2]]), 2.2)); }),
          c: cof.filter(z => z.t <= 180).map(({ c, t }) => [...XY(T, c.p[0], c.p[1]), arr(t), I.indexOf(c.q), c.k, c.b.flatMap(w => { const a = nom(w, AR), s = nom(w, SO); return [...a ? [a + '|' + rar(w)] : [], ...s ? [s] : []]; }).slice(0, 4)]), mu: j.c.filter(c => c.k === 1 && I.includes(c.q) && c.t - t0 >= -2 && c.t - t0 <= 180).map(c => [...XY(T, c.p[0], c.p[1]), arr(c.t - t0), I.indexOf(c.q)]).flat(), cl: cof.filter(z => z.t > 180).map(({ c, t }) => [...XY(T, c.p[0], c.p[1]).map(arr), arr(t)]).slice(0, 30).flat(),
          ...(long.f ? { ro: simp(tr.filter(z => z[0] >= 150), 2.5) } : {}), ...(j.z?.length ? { z: j.z.slice(0, 9).map(z => [arr(z[0] - t0), arr(z[1] - t0), z[2], ...XY(T, z[3], z[4]).map(arr)]) } : {}), ...(j.x ? { kt: j.x.filter(x => I.includes(x[2]) && !I.includes(x[1])).map(x => arr(x[0] - t0)), mt: j.x.filter(x => I.includes(x[1])).map(x => arr(x[0] - t0)) } : {}) }); } }
    const pc = o => o.de > 1 ? (o.p - 1) / (o.de - 1) : 0, med2 = L => L.length ? r1(med(L)) : null, st = [0, 1, 2, 3].map(n => { const G = tous.filter(o => n < 3 ? o.nc === n : o.nc > 2); return [G.length, G.filter(o => o.d < 180).length, G.length ? r1(G.reduce((a, o) => a + o.p, 0) / G.length) : null]; });
    const cm = f => { const G = tous.filter(o => o.nc > 0 && (o.d < 180) === f); return [G.length, med2(G.map(o => o.e)), med2(G.map(o => o.t1).filter(t => t != null)), med2(G.map(o => o.c45))]; };
    return { st, vif: cm(false), mort: cm(true), P: P.filter(o => fin.size ? fin.has(o.g) : o.rk || pc(o) <= .5).sort((a, b) => fin.has(b.g) - fin.has(a.g) || !!b.rk - !!a.rk || pc(a) - pc(b)).slice(0, 420) };
  }
  R.Analyse = { dedans, propre, XY, drops, plans, decor, repare, equipes, finale, base, croise };
})(typeof window === 'undefined' ? globalThis : window);
