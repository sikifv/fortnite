# Review : plus aucun conseil, des tendances calculées juste, la map des éliminations, la map 2D qui marche toujours
from playwright.sync_api import sync_playwright
import sys,re
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
NON=re.compile(r'coach|à corriger|à faire|point faible|tes notes|à travailler|objectif du jour|ce qui a marché',re.I)
with sync_playwright() as p:
    b=p.chromium.launch()
    for page,loc in([(sys.argv[1],sys.argv[2])] if len(sys.argv)>2 else [('perf','fr-FR'),('perfen','en-US')]):
      for tel in(0,1):
        c=b.new_context(locale=loc,**(dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append((e.stack or str(e))[:400])); n=f'{page} {"tel" if tel else "pc"}'
        g.goto(f'http://localhost:8766/{page}.html'); g.wait_for_timeout(2300); D=lambda x:g.evaluate('x=>DBG(x)',x); D("(ACC={role:'chef',cpt:1,pre:''},E.moi='sikïifv',E.vue='revue',sauve(),affiche(),0)"); g.wait_for_timeout(700); ok(n+' : page vide sans conseil',not NON.search(g.locator('#page').inner_text()))
        g.set_input_files('#rvi',['site/t2.replay','site/t3.replay']); g.wait_for_function("DBG('RV.G.size>=2&&!RV.etat')",timeout=120000); g.wait_for_timeout(900); ok(n+' : 2 games, pas de comparaison forcée',g.locator('.tdc').count()>=6 and g.locator('.tdc .up,.tdc .dn').count()==0,g.locator('.tdc').count()); print(D("JSON.stringify([...RV.G.keys()].map(i=>revRv(i).v))")); print(D("JSON.stringify([...RV.G.keys()].map(i=>revRv(i).mort.map(m=>[Math.round(m.c),m.z])))"))
        # 12 games fabriquées à partir des vraies, avec des valeurs connues : les 5 dernières font 200 dégâts, les 7 d'avant 100
        D("(()=>{const G=[...RV.G.values()];for(let i=0;i<12;i++){const o=G[i%2],id='f'+i,r=revRv(o.id);RV.G.set(id,{...o,id,t:new Date(Date.parse('2026-12-20T18:00:00Z')-i*36e5).toISOString().slice(0,19),w:i%3?null:o.w});RV.R.set(id,{...r,v:{...r.v,don:i<5?200+i:100,mate:20,pl:i<5?9:4}})}for(const o of G)RV.G.delete(o.id);affiche();return 0})()"); g.wait_for_timeout(700)
        t=D("JSON.stringify(['don','pl','mate'].map(k=>{const t=tendRv(filtRv('oasis'),k);return [t.a,t.b,t.n,t.sens]}))"); ok(n+' : tendances justes',t=='[[202,100,5,"up"],[9,4,5,"dn"],[20,20,5,""]]',t)
        x=g.locator('#page').inner_text(); ok(n+' : aucun conseil',not NON.search(x),NON.findall(x)); ok(n+' : points sur la map',g.locator('.tdk button').count()>=1); g.locator('#page').evaluate('e=>e.scrollTop=0'); g.screenshot(path=f'/tmp/r_{page}{tel}.png'); g.locator('.tdm').scroll_into_view_if_needed(); g.wait_for_timeout(500); g.screenshot(path=f'/tmp/r_{page}{tel}m.png')
        d=g.evaluate("[...document.querySelectorAll('.tdk button')].every(b=>{const x=parseFloat(b.style.left),y=parseFloat(b.style.top);return x>0&&x<100&&y>0&&y<100})"); ok(n+' : points dans la map',d)
        g.locator('[data-rvf=cup]').click(); g.wait_for_timeout(400); a=D("filtRv('oasis').length"); g.locator('[data-rvf=scrim]').click(); g.wait_for_timeout(400); ok(n+' : filtre cups et scrims',a==4 and D("filtRv('oasis').length")==8,[a]); g.locator('[data-rvf=tout]').click(); g.wait_for_timeout(300)
        g.locator('.tdk button').last.click(); g.wait_for_timeout(1500); ok(n+' : la scène s\'ouvre et joue',g.locator('#rvcv').count()==1 and D('rvP')==1); x=g.locator('#page').inner_text(); ok(n+' : fiche sans conseil',not NON.search(x),NON.findall(x)); ok(n+' : comparée à mes games',g.locator('.rvc4>div').count()>5); g.screenshot(path=f'/tmp/r_{page}{tel}g.png')
        D("(E.vue='accueil',affiche(),0)"); g.wait_for_timeout(900); x=g.locator('#aco').inner_text(); ok(n+' : accueil en chiffres',not NON.search(x) and re.search(r'\d',x) is not None,x); g.screenshot(path=f'/tmp/r_{page}{tel}a.png'); g.locator('.dgm').click(); g.wait_for_timeout(600); ok(n+' : dernière game',g.locator('#rvcv').count()==1)
        D("(E.vue='scrims',affiche(),0)"); g.wait_for_timeout(600); x=g.locator('.pg2').inner_text(); ok(n+' : Practice sans conseil',not NON.search(x),x)
        D("(E.vue='plan',botO=true,E.m='oasis',affiche(),0)"); g.wait_for_timeout(1500); ok(n+' : AI Gameplan s\'ouvre',g.locator('#botp').count()==1); ok(n+' : rien ne dépasse',g.evaluate('document.documentElement.scrollWidth<=innerWidth')); ok(n+' : sans erreur',not er,er[:2]); c.close()
print('BILAN',len(KO),KO)
