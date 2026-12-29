const fs=require('fs');const L=process.argv[2]||'en',h=fs.readFileSync(__dirname+'/../site/perf'+L+'.html','utf8');
let i=h.indexOf('const TRM = '),j=h.indexOf('{ const vu = n =>',i);const TR=new Function(h.slice(i,j)+';return TR')();
const T=require(__dirname+(L==='en'?'/textes.json':'/textes.'+L+'.json'));let n=0;const vus=new Set();
for(const v of Object.values(T)){const s=String(v).replace(/\\'/g,"'").replace(/\$\{[^}]*\}/g,'§');for(const seg of s.split(/<[^>]*>|§/)){if(!seg.trim())continue;for(const x of[seg,seg.trim()]){const r=TR(x);if(r!==x&&!vus.has(x.trim())){vus.add(x.trim());n++;console.log(JSON.stringify(x.trim().slice(0,150)),'=>',JSON.stringify(r.trim().slice(0,150)))}}}}
console.log(L,'changés',n);
