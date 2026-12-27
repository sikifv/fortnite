// Serrure de l'appli, partagée entre le site et le robot. Un code chef (secret GitHub) donne tout le reste :
// le code de chaque membre, la clé qui chiffre le site (elle change dès que la liste change) et celle des archives du robot.
(() => {
  const S = crypto.subtle, T = new TextEncoder(), A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pbk = async (t, sel, n) => new Uint8Array(await S.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: T.encode(sel), iterations: n }, await S.importKey('raw', T.encode(t), 'PBKDF2', false, ['deriveBits']), 256));
  const hm = async (k, t) => new Uint8Array(await S.sign('HMAC', await S.importKey('raw', k, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), typeof t === 'string' ? T.encode(t) : t)), aes = k => S.importKey('raw', k, 'AES-GCM', false, ['encrypt', 'decrypt']);
  const flux = async (u, F) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(F)).arrayBuffer()), colle = (...L) => { const r = new Uint8Array(L.reduce((a, b) => a + b.length, 0)); let i = 0; for (const u of L) { r.set(u, i); i += u.length; } return r; };
  const b64 = u => btoa(String.fromCharCode(...u)), d64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const nom = n => n.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' '), net = c => c.toUpperCase().replace(/[^A-Z0-9]/g, ''), joli = c => c.match(/.{4}/g).join('-');
  // même contenu, même clé : même résultat, donc rien à renvoyer quand rien n'a bougé
  async function ferme(k, chemin, u) { const p = await flux(u, new CompressionStream('deflate')), iv = (await hm(k, colle(T.encode(chemin + '|'), p))).slice(0, 12); return colle(iv, new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv, additionalData: T.encode(chemin) }, await aes(k), p))); }
  async function ouvre(k, chemin, u) { return flux(new Uint8Array(await S.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12), additionalData: T.encode(chemin) }, await aes(k), u.slice(12))), new DecompressionStream('deflate')); }
  const chef = c => pbk(net(c), 'sikiifv-chef', 300000), porte = c => pbk(net(c), 'sikiifv-porte', 100000);
  const code = async (M, n) => joli([...(await hm(M, 'membre|' + nom(n))).slice(0, 12)].map(b => A[b & 31]).join(''));
  // comptes : la clé d'un rôle pour une époque. L'appli du chef les dépose dans la base, le robot s'en sert pour emballer les clés du site
  const role = async (M, r, e) => b64(await hm(M, `acces-${r}|${e}`)), ouvreR = async (cle, w) => ouvre(d64(cle), 'porte', d64(w));
  async function acces(M, L, e = 0) { // L : noms des membres, e : époque des comptes. Rend la clé du site, celle de l'accueil des membres et le fichier public acces.json
    const N = [...new Map(L.map(n => [nom(n), n.trim()])).values()], K = await hm(M, 'site|' + N.map(nom).sort().join('\n') + (e ? '|e' + e : '')), Ka = await hm(M, 'accueil|' + e), m = []; for (const n of N) m.push([n, b64(await ferme(await porte(await code(M, n)), 'porte', K))]);
    return { K, Ka, fichier: { v: 1, m, c: b64(await ferme(await hm(M, 'chef'), 'porte', K)), a: { e, v: b64(await ferme(d64(await role(M, 'vip', e)), 'porte', K)), m: b64(await ferme(d64(await role(M, 'membre', e)), 'porte', Ka)) } } };
  }
  async function entre(c, f) { // essaie un code : membre, puis chef. null si aucun ne marche
    if (net(c).length < 8) return null; const p = await porte(c); for (const [n, w] of f.m) try { return { K: await ouvre(p, 'porte', d64(w)), nom: n }; } catch { }
    try { const M = await chef(c); return { K: await ouvre(await hm(M, 'chef'), 'porte', d64(f.c)), nom: null, M }; } catch { return null; }
  }
  const neuf = () => joli([...crypto.getRandomValues(new Uint8Array(24))].map(b => A[b & 31]).join(''));
  globalThis.Serrure = { role, ouvreR, chef, code, acces, entre, ferme, ouvre, neuf, net, archives: M => hm(M, 'archives') };
})();
