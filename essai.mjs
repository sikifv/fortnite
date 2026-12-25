import fs from 'fs'; import { pool, poolSite, codes } from './robot/pool.mjs';
const base = JSON.parse(fs.readFileSync('robot/base/pool.json')), attends = ms => new Promise(r => setTimeout(r, ms)); let P = null; const photos = JSON.parse(fs.readFileSync('photos.json'));
for (let i = 0; i < 8; i++) P = await pool({ etat: P, base, photos, attends, now: Date.now(), dit: console.log });
fs.writeFileSync('p.json', JSON.stringify(P)); console.log('TAILLE', JSON.stringify(P).length); const S = poolSite(P); console.log('BR', JSON.stringify(S.br)); console.log('OA', JSON.stringify(S.oasis)); for (const a of S.arm) console.log('ARM', JSON.stringify(a)); console.log('CODES', JSON.stringify(codes(P))); console.log('IMG', Object.entries(P.img).map(([n, q]) => n + ' ' + q.length).join(', '));
