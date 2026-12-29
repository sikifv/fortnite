// essai unique : modes couverts et unité des taux. Seulement des noms de modes et des totaux
const B = 'https://prod.api-fortnite.com/api', K = (process.env.CLE_API_FORTNITE || '').trim(), w = () => new Promise(r => setTimeout(r, 2000)), G = async u => { const r = await fetch(B + u, { headers: { 'x-api-key': K }, signal: AbortSignal.timeout(40000) }); return r.json(); };
const a = await G('/v2/weapons/lootpool?gamemode=xx'); console.log('MODES', JSON.stringify(a.availableGamemodes)); await w();
const m = await G('/v1/map'); console.log('MAPS', JSON.stringify(m.data?.modes)); await w();
const o = await G('/v2/map/objects/versions'); console.log('OBJETS', JSON.stringify(o)); await w();
const T = {}; for (const g of (a.availableGamemodes || []).map(x => x.gamemode || x.name || x.id || x).slice(0, 14)) { const d = (await G('/v2/weapons/lootpool?gamemode=' + g)).data || []; const S = {}; for (const x of d) for (const c of ['Loot_AthenaTreasure', 'Loot_AthenaFloorLoot', 'Loot_ApolloTreasure_Rare', 'Loot_AthenaSupplyDrop']) if (x.containers?.[c] != null) { (S[c] ??= [0, 0])[0]++; S[c][1] += x.containers[c]; } console.log('TOTAL', g, d.length, JSON.stringify(S)); await w(); }
