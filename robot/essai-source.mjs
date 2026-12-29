// essai : relève les taux de loot du jeu pour préparer l'affichage. Le résultat sort chiffré, illisible dans le journal public
import crypto from 'node:crypto'; import zlib from 'node:zlib';
const B = 'https://prod.api-fortnite.com/api', K = (process.env.CLE_API_FORTNITE || '').trim(), o = {};
for (const g of ['br', 'br_ranked', 'reload', 'reload_ranked']) { const r = await fetch(`${B}/v2/weapons/lootpool?gamemode=${g}`, { headers: { 'x-api-key': K }, signal: AbortSignal.timeout(40000) }), d = (await r.json()).data || []; o[g] = d.map(x => [x.displayName, x.rarity, x.itemType, x.item, x.category, x.minCount, x.maxCount, x.containers]); console.log(g, r.status, d.length); await new Promise(r => setTimeout(r, 2000)); }
const k = crypto.randomBytes(32), iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', k, iv), z = Buffer.concat([c.update(zlib.gzipSync(JSON.stringify(o))), c.final()]);
const P = `-----BEGIN PUBLIC KEY-----
MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAq+L5txlGpE97DYgzxrm3
17favRcUdjh4kk4UvE55xqR9pmN8ImPj3XPBhwxHPGmjr3wO6cFJLdx3mO1BrEal
sBr2SyrDdkBw6LHYIn59YeJzgrmhBZG2HV/O3qMx6e07s5LlnJ2RXBYAL334tmdm
zmxnq0ZHRIniLXqUBLWSBND510oDcV0FNT1ea5WUMRcDGLlLKXuz3oLPgy+9UUO7
bpKUBUhI8Z55P6To1uP9WA1d5/zfndm8aQkRJ9bBV7dmUnsunScfwcUZREEufe49
P2qu/XR9SFaGhkokvHH8N3G9ZRp0CX9YuDxHxcCjH6ePaberc1t0dS12dTmeSceU
zqA3i8ypTzwXy71GvXuJZW5xrrflv1GV+LHnUC1C4B01w30BDnewMkPxGzdlJ0V6
50S9Tj/7tDz/0tr4EvLPmV5/y6lf3GgR1R8HCWLwVSsa1cMEh+TexqEph+Wo3kfB
Vqq3YatsLlcWu2BEEdvf+87Znc7HgCIG+cCC8iCrY8RDAgMBAAE=
-----END PUBLIC KEY-----`;
const t = Buffer.concat([crypto.publicEncrypt(P, k), iv, c.getAuthTag(), z]).toString('base64'); for (let i = 0; i < t.length; i += 4000) console.log('BLOC ' + t.slice(i, i + 4000));
