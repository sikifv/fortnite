// Moteur de vol. Tout est en mètres et secondes. Vitesses mesurées sur replays (build 44).
const VOL = {
  bus: 75, altBus: 798.5, ouvre: 100, g: 28,
  vh: 18.1,                  // vitesse au sol maximale, en piqué comme sous planeur. Recalée sur 99 drops de la finale du 20/12 : le calcul tombe à 0,15 s des plus rapides
  piquePlat: 43.8, piqueLong: 36.5, // piqueLong : piqué le plus à plat, mesuré sur un drop filmé le 23/12
   piqueDroit: 60, courbe: 0.0414,
  planeur: 5, freinA: 7.2, freinB: 2.39, attente: 2,
  chute: 40, reouvre: 13.4
};
// Vitesse de descente d'un piqué qui avance à vh m/s.
function descente(vh, P) {
  const u = Math.min(1, vh / P.vh) ** 2, t = P.piqueDroit ** 2;
  return Math.sqrt(t - (t - P.piquePlat ** 2) * ((1 - P.courbe) * u + P.courbe * u * u));
}
// Simule un saut pas à pas au-dessus du relief. sol(x) = hauteur du sol à x mètres du saut.
// o.plane : secondes de planeur dès la sortie du bus. o.vh : vitesse au sol en piqué. o.garde : secondes de planeur en plus avant de couper.
function simule(o, h, sol, P, dt = 0.03, trace) {
  let x = 0, z = P.altBus, vz = 0, vx = 0, t = 0, phase = o.plane > 0 ? 'plane' : 'pique', tOuvre = 0;
  const e = {}, vPique = o.vs || descente(o.vh, P);
  while (z > h && t < 160) {
    const s = sol(x), haut = z - s;
    if (haut < 0 && z > h + 1) { e.choc = { x, z }; break; }
    if (phase === 'plane' && (t >= o.plane)) { phase = 'pique'; e.finPlane = { t, x, z, haut }; }
    if (phase === 'pique' && haut <= P.ouvre) { phase = 'ouvert'; tOuvre = t; e.ouvre = { t, x, z, haut, sol: s }; }
    if (phase === 'ouvert' && t - tOuvre >= P.attente + o.garde && haut > P.reouvre) { phase = 'chute'; e.coupe = { t, x, z, haut }; }
    if (phase === 'chute' && haut <= P.reouvre) { phase = 'fin'; e.reouvre = { t, x, z, haut }; }
    if (trace) trace.push({ t, x, z, phase });
    const sousPlaneur = phase === 'plane' || phase === 'ouvert' || phase === 'fin';
    const cible = sousPlaneur ? P.planeur : phase === 'pique' ? vPique : P.chute;
    if (vz < cible) vz = Math.min(cible, vz + P.g * dt);
    else if (sousPlaneur) vz = Math.max(cible, vz - (P.freinA + P.freinB * vz) * dt);
    else vz = cible;
    const vx1 = phase === 'pique' ? o.vh : P.vh;
    vx = vx < vx1 ? Math.min(vx1, vx + P.g * dt) : vx1;
    x += vx * dt; z -= vz * dt; t += dt;
  }
  e.t = t; e.x = x;
  return e;
}
// Vol le plus rapide pour couvrir d mètres. Trois familles, essayées de la plus rapide à la plus lente :
// piqué de plus en plus à plat, planeur gardé plus longtemps, planeur ouvert dès le bus. On balaie chaque famille
// au lieu de supposer que « plus » va toujours plus loin : une colline casse cette règle.
function vol(d, h, sol, P, dt = 0.03) {
  const S = o => simule(o, h, sol, P, dt), ok = e => !e.choc && e.x >= d;
  const famille = (f, a, b, pas) => { // garde le plus rapide de la famille, affiné entre deux essais
    let top = null;
    for (let p = a, avant = null; p <= b + 1e-9; p += pas) {
      let e = S(f(p));
      if (ok(e)) {
        let bon = p; if (avant != null) { let non = avant; for (let i = 0; i < 7; i++) { const m = (bon + non) / 2, r = S(f(m)); if (ok(r)) { bon = m; e = r; } else non = m; } }
        const t = Math.max(e.t, d / P.vh); if (!top || t < top.t - 1e-6) top = { o: f(bon), e, t };
        avant = null;
      } else avant = p;
      if (top && top.t < d / P.vh + 0.4) break; // on ne fera pas mieux
    }
    return top;
  };
  const r = [famille(v => ({ plane: 0, vh: v, garde: 0 }), 0, P.vh, P.vh / 6), famille(k => ({ plane: 0, vh: P.vh, vs: P.piquePlat - k, garde: 0 }), 0, P.piquePlat - P.piqueLong, 1), famille(g => ({ plane: 0, vh: P.vh, vs: P.piqueLong, garde: g }), 0.5, 16, 0.75)].filter(Boolean);
  if (!r.length || Math.min(...r.map(q => q.t)) > d / P.vh + 6) { const max = Math.min((P.altBus - h) / P.planeur, 90), c = famille(p => ({ plane: p, vh: P.vh, garde: 0 }), P.attente, max, 3); if (c) r.push(c); }
  // à 0,15 s près, on garde le vol le plus simple à jouer (les familles sont rangées du plus simple au plus dur)
  const mini = Math.min(...r.map(q => q.t)); return r.find(q => q.t <= mini + 0.15) || null;
}
// Meilleur saut sur la ligne du bus. a, b, cible en mètres ; solMap(x, y) = hauteur du sol ou null ;
// solMap.bati(x, y) = hauteur du toit à cet endroit ou null. Si un bâtiment gêne l'arrivée directe, on essaie
// aussi d'arriver par un point dégagé à 14 m de la cible (chemin en deux segments).
function meilleur(a, b, cible, h, solMap, P, marge = 0) {
  const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, bati = solMap.bati || (() => null);
  const libre = (p, q) => { for (let i = 0; i <= 10; i++) { const z = bati(p.x + (q.x - p.x) * i / 10, p.y + (q.y - p.y) * i / 10); if (z != null && z > h + 2) return false; } return true; };
  const entrees = []; for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, e = { x: cible.x + 14 * Math.cos(t), y: cible.y + 14 * Math.sin(t) }; if (libre(e, cible)) entrees.push(e); }
  let best = null;
  const essai = (s, dt) => {
    const j = { x: a.x + ux * s, y: a.y + uy * s }, d0 = Math.hypot(cible.x - j.x, cible.y - j.y) || 0.01;
    if (best && s / P.bus + d0 / P.vh >= best.total) return;
    const tente = chemin => {
      const d = longueur(chemin); if (best && s / P.bus + d / P.vh >= best.total) return;
      const v = vol(d + marge, h, solLigne(chemin, h, solMap), P, dt); if (!v) return;
      const total = s / P.bus + v.t; if (!best || total < best.total) best = { ...v, s, j, d, chemin, bus: s / P.bus, total };
    };
    tente([j, cible]);
    if (entrees.length < 16) for (const e of entrees) if ((e.x - cible.x) * (j.x - cible.x) + (e.y - cible.y) * (j.y - cible.y) > -0.5 * 14 * d0) tente([j, e, cible]);
  };
  const proche = Math.max(0, Math.min(L, (cible.x - a.x) * ux + (cible.y - a.y) * uy)), pas = Math.max(12, L / 160), S = [];
  for (let s = 0; s <= L; s += pas) S.push(s);
  S.sort((p, q) => Math.abs(p - proche) - Math.abs(q - proche)); for (const s of S) essai(s, 0.08);
  if (!best) return null;
  const c = best.s; best = null;
  for (let s = Math.max(0, c - 2 * pas); s <= Math.min(L, c + 2 * pas); s += pas / 4) essai(s, 0.03);
  if (best) best.proche = proche;
  return best;
}
const longueur = c => { let d = 0; for (let i = 1; i < c.length; i++) d += Math.hypot(c[i].x - c[i - 1].x, c[i].y - c[i - 1].y); return d; };
// Point du chemin à x mètres du saut, décalé de cote mètres sur le côté.
function surChemin(c, x, cote = 0) {
  for (let i = 1; i < c.length; i++) {
    const p = c[i - 1], q = c[i], l = Math.hypot(q.x - p.x, q.y - p.y) || 1e-6;
    if (x <= l || i === c.length - 1) { const u = (q.x - p.x) / l, v = (q.y - p.y) / l; return { x: p.x + u * x - v * cote, y: p.y + v * x + u * cote }; }
    x -= l;
  }
}
// Profil du sol sous le chemin, toits compris. Tout près de la cible, le sol est la hauteur d'arrivée.
function solLigne(c, h, solMap, cote = 0) {
  const d = longueur(c), N = Math.ceil(d / 2) + 1, T = new Float32Array(N), bati = solMap.bati || (() => null);
  for (let i = 0; i < N; i++) {
    const x = i * 2, p = surChemin(c, x, cote), t = bati(p.x, p.y);
    if (d - x < (cote ? 30 : 10)) { T[i] = !cote && t != null && d - x > 1.5 ? Math.max(h, t) : h; continue; }
    const g = solMap(p.x, p.y); T[i] = Math.max(g ?? h, t ?? -99);
  }
  return x => x >= d ? h : T[Math.max(0, Math.min(N - 1, Math.round(x / 2)))];
}
if (typeof module !== 'undefined') module.exports = { VOL, simule, vol, meilleur, solLigne, surChemin, longueur, descente };
