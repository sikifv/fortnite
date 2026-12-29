// Avec un code chef, tout ce que le robot range dans le dépôt est chiffré, et le site ne s'ouvre qu'avec un code de membre.
import fs from 'node:fs'; import path from 'node:path'; import '../serrure.js';
const V = globalThis.Serrure, RANGE = ['donnees', 'robot/etat', 'robot/resultats'], marche = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? marche(path.join(d, f.name)) : [path.join(d, f.name)]) : [];
export const membres = base => { try { return fs.readFileSync(path.join(base, 'membres.txt'), 'utf8').split(/\r?\n/).map(l => l.replace(/^\uFEFF/, '').trim()).filter(l => l && !l.startsWith('#')); } catch { return []; } };
export async function deverrouille(base, chef) { // avant de travailler : remet les fichiers en clair, sur la machine du robot seulement
  const F = RANGE.flatMap(d => marche(path.join(base, d))), clos = F.filter(f => f.endsWith('.clef')); if (!chef) { if (clos.length) throw new Error('chef-absent'); return null; } if (V.net(chef).length < 16) throw new Error('chef-court');
  const M = await V.chef(chef), k = await V.archives(M); for (const f of clos) { const n = path.relative(base, f).split(path.sep).join('/').slice(0, -5); let u; try { u = await V.ouvre(k, n, new Uint8Array(fs.readFileSync(f))); } catch { throw new Error('chef-change'); } fs.writeFileSync(f.slice(0, -5), u); }
  return { M, k, premier: F.length > clos.length };
}
// ce que voit un compte « membre » : juste de quoi remplir l'accueil. Offres ouvertes : toutes les données, sauf celles de l'AI Gameplan
const COMPLET = /^c\/(bot|plans)-/;
const ACCUEIL = { 'index.json': d => ({ maj: d.maj, vu: d.vu, garde: d.garde, finales: [], cartes: {}, drops: {}, joueurs: 0, inconnues: [], nouv: d.nouv || [], villes: {} }), 'tournois.json': d => ({ venir: d.venir || [], passes: {}, stats: [], regs: [] }), 'agenda.json': d => ({ wl: [], sc: d.sc || [], scLu: d.scLu, dcLu: d.dcLu, logos: d.logos || {} }) };
export async function publie(base, C, epoque = 0, offres = false) { // le site : en clair sans code chef, chiffré sinon
  const S = path.join(base, '_site', 'donnees'), D = path.join(base, 'donnees'); fs.rmSync(S, { recursive: true, force: true }); fs.mkdirSync(S, { recursive: true }); const F = marche(D).filter(f => !f.endsWith('.clef')); let K = null; if (C) { const a = await V.acces(C.M, membres(base), epoque); K = a.K; if (offres) { a.fichier.a.o = 1; for (const f of F) { const n = path.relative(D, f).split(path.sep).join('/'), s = path.join(S, 'm', n + '.clef'); if (COMPLET.test(n)) continue; fs.mkdirSync(path.dirname(s), { recursive: true }); fs.writeFileSync(s, await V.ferme(a.Ka, 'm/' + n, new Uint8Array(fs.readFileSync(f)))); } } else for (const [n, f] of Object.entries(ACCUEIL)) { let d; try { d = JSON.parse(fs.readFileSync(path.join(D, n), 'utf8')); } catch { continue; } fs.mkdirSync(path.join(S, 'm'), { recursive: true }); fs.writeFileSync(path.join(S, 'm', n + '.clef'), await V.ferme(a.Ka, 'm/' + n, new TextEncoder().encode(JSON.stringify(f(d))))); } fs.writeFileSync(path.join(S, 'acces.json'), JSON.stringify(a.fichier)); }
  for (const f of F) { const n = path.relative(D, f).split(path.sep).join('/'), s = path.join(S, n) + (K ? '.clef' : ''); fs.mkdirSync(path.dirname(s), { recursive: true }); if (K) fs.writeFileSync(s, await V.ferme(K, n, new Uint8Array(fs.readFileSync(f)))); else fs.copyFileSync(f, s); }
}
export async function verrouille(base, C) { // après : chiffre, puis efface les versions en clair avant l'envoi dans le dépôt public
  if (!C) return; const vus = new Set(); for (const d of RANGE) for (const f of marche(path.join(base, d))) { if (f.endsWith('.clef')) continue; const n = path.relative(base, f).split(path.sep).join('/'), u = await V.ferme(C.k, n, new Uint8Array(fs.readFileSync(f))); vus.add(f + '.clef'); fs.writeFileSync(f + '.clef', u); fs.rmSync(f); }
  for (const d of RANGE) for (const f of marche(path.join(base, d))) if (!vus.has(f)) fs.rmSync(f);
}
