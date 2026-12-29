# sans la 3D : rien n'y mène, la review marche, l'appli est plus légère
from playwright.sync_api import sync_playwright
import shutil,time
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x,flush=True); (None if c else KO.append(n))
with sync_playwright() as p:
  for tel in(0,1):
    shutil.rmtree('/tmp/pn',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pn')
    c=p.chromium.launch_persistent_context('/tmp/pn',headless=True,**(dict(viewport={'width':414,'height':860},has_touch=True,is_mobile=True) if tel else dict(viewport={'width':1500,'height':900}))); g=c.new_page(); er=[]; req=[]; g.set_default_timeout(60000); g.on('pageerror',lambda e:er.append((e.stack or str(e))[:500])); g.on('request',lambda q:req.append(q.url))
    g.goto('http://localhost:8766/perf.html?t='+str(time.time())); g.wait_for_timeout(2000); D=lambda x:g.evaluate('x=>DBG(x)',x)
    L=g.evaluate("[...document.querySelectorAll('[id^=v-]')].map(b=>b.id.slice(2))"); ok('menu sans Map 3D','m3' not in L and len(L)==13,len(L))
    D("(E.vue='m3',affiche(),0)"); g.wait_for_timeout(500); ok('ancienne page 3D : va sur Review',D("E.vue")=='revue')
    for v in L: 
        D(f"(E.vue='{v}',affiche(),0)"); g.wait_for_timeout(500); T=g.evaluate("[...document.querySelectorAll('body *')].filter(e=>!e.children.length&&e.offsetParent&&!['SCRIPT','STYLE'].includes(e.tagName)&&/\\b3D\\b/.test(e.textContent)).map(e=>e.textContent.slice(0,60))"); M=g.evaluate("[...document.querySelectorAll('[data-m3]')].filter(e=>e.offsetParent).length"); 
        if T or M: ok('rien de 3D sur '+v,0,(T,M))
    ID=D("[...RV.G.values()].filter(x=>x.k==='br'&&revRv(x.id)?.M?.[0]?.c!=null)[0]?.id"); D(f"(rvI='{ID}',E.vue='revue',affiche(),0)"); g.wait_for_timeout(1200); b=g.locator('.rv1 [data-rvt]'); ok('erreur principale : bouton Revoir',b.count()==1,b.first.inner_text()); b.first.click(); g.wait_for_timeout(1500); g.screenshot(path=f'/tmp/t_{tel}.png'); ok('la game se rejoue sur la map',g.locator('#rvcv').is_visible(),g.locator('#rvz').inner_text())
    ok('aucun fichier 3D chargé',not [u for u in req if 'carte3d' in u or '-3d' in u or 'three' in u]); 
    import random; random.seed(7+tel); D("(E.vue='accueil',affiche(),0)"); f=0
    for i in range(220):
        try:
            B=g.locator('button:visible:not([data-cpt]):not([data-rv=oublie])'); n=B.count(); n and B.nth(random.randrange(n)).click(timeout=900,force=True); f+=1
        except Exception: g.keyboard.press('Escape')
        if i%25==24: g.keyboard.press('Escape'); D("(E.vue='"+random.choice(L)+"',affiche(),0)")
    ok('220 clics au hasard sur tous les boutons',f>120,f)
    if False: g.set_input_files('#rvi',['/mnt/user-data/uploads/finale-20-12-game-1.replay']) if g.locator('#rvi').count() else None
    ok('sans erreur',not er,er[:2]); c.close()
print('BILAN',len(KO),KO)
