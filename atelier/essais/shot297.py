# Heatmaps : la source est dite ; panneau des maps : games lues et dernière date ; nouvelle saison annoncée
from playwright.sync_api import sync_playwright
import sys
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
with sync_playwright() as p:
    b=p.chromium.launch()
    for page,loc in([(sys.argv[1],sys.argv[2])] if len(sys.argv)>2 else [('perf','fr-FR'),('perfde','de-DE')]):
      for tel in(0,1):
        c=b.new_context(locale=loc,**(dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append((e.stack or str(e))[:300])); n=f'{page} {"tel" if tel else "pc"}'
        g.goto(f'http://localhost:8766/{page}.html'); g.wait_for_timeout(2300); D=lambda x:g.evaluate('x=>DBG(x)',x); D("(ACC={role:'chef',cpt:1,pre:''},E.moi='sikïifv',IX.relu={br:{n:79,d:'2026-12-28T20:30'},oasis:{n:105,d:'2026-12-15T19:00'}},IX.sais=44,E.vue='ou',dK='br',affiche(),0)"); g.wait_for_timeout(1800); t=g.locator('.srcD').inner_text(); ok(n+' : heatmap BR sur les finales',D("DRP.br.src")=='f' and 'Trios Cash Cup' in t,t); print(t.replace('\n',' | ')); g.screenshot(path=f'/tmp/h_{page}{tel}.png')
        D("(dK='oasis',affiche(),0)"); g.wait_for_timeout(1500); t=g.locator('.srcD').inner_text(); ok(n+' : Oasis, repli dit',D("DRP.oasis.src")=='t' and len(t)>30,t); print(t.replace('\n',' | '))
        D("(E.m='br',E.vue='drop',affiche(),0)"); g.wait_for_timeout(1500); t=D("reste()"); ok(n+' : nombre de games et date','79' in t and '28' in t,t); print(t); D("(IX.sais=45,IX.relu.br={n:0,d:null},COF.br=[],delete IX.drops.br,affiche(),0)"); t=D("reste()"); ok(n+' : nouvelle saison annoncée','45' not in t and len(t)>40 and '1223' not in t,t); print(t); D("(dK='br',DRP.br=null,delete DRP.br,E.vue='ou',affiche(),0)"); g.wait_for_timeout(700); ok(n+' : heatmap vide propre',g.locator('.hm').count()==1 and g.locator('.srcD').count()==0); ok(n+' : sans erreur',not er,er[:2]); c.close()
print('BILAN',len(KO),KO)
