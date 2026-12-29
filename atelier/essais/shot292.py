# Tournois : les calendriers des autres régions arrivent après l'ouverture, sans redessiner la page ni la faire clignoter
from playwright.sync_api import sync_playwright
import time
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
with sync_playwright() as p:
    b=p.chromium.launch()
    for page,loc in(('perf','fr-FR'),('perfen','en-US')):
      for tel in(0,1):
        c=b.new_context(locale=loc,**(dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1920,'height':1000}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); n=f'{page} {"tel" if tel else "pc"}'
        AT=[]
        def lent(r): AT.append(r)
        g.route('**/c/region-*',lent); g.goto(f'http://localhost:8766/{page}.html'); g.wait_for_timeout(1800); g.evaluate("DBG(\"(ACC={role:'chef',cpt:1,pre:''},E.moi='sikïifv',E.vue='accueil',sauve(),affiche(),0)\")")
        g.evaluate("()=>{window.NR=0;new MutationObserver(L=>{for(const m of L)if(m.addedNodes.length)NR++}).observe(document.getElementById('contenu'),{childList:true})}"); g.locator('#v-tournois').click(); g.wait_for_timeout(300); av=g.locator('.autr').count(); g.evaluate("document.querySelector('.hero')._t=1"); g.wait_for_timeout(700); [r.continue_() for r in AT]; g.wait_for_timeout(2500)
        ok(n+' : une seule fois',g.evaluate('NR')==1,g.evaluate('NR')); ok(n+' : pas encore là puis posée',av==0 and g.locator('.autr').count()==1,[av,g.locator('.autr').count()]); ok(n+' : grande carte pas refaite',g.evaluate("document.querySelector('.hero')._t===1"))
        ordre=g.evaluate("[...document.querySelectorAll('.tg>div:last-child>.tc h2')].map(e=>e.textContent)"); g.locator('#page [data-cup]').nth(1).click(); g.wait_for_timeout(500); g.locator('#page [data-cup]').nth(0).click(); g.wait_for_timeout(700); o2=g.evaluate("[...document.querySelectorAll('.tg>div:last-child>.tc h2')].map(e=>e.textContent)"); ok(n+' : à sa place',ordre==o2,[ordre,o2]); g.screenshot(path=f'/tmp/c_{page}{tel}.png')
        g.locator('.autr [data-rg]').first.click(); g.wait_for_timeout(600); ok(n+' : autre région au clic',g.evaluate("DBG('rgT')")!='EU'); g.locator('.rgs [data-rg=EU]').click(); g.locator('[data-tt=passes]').click(); g.wait_for_timeout(500); ok(n+' : passés',g.locator('[data-pas]').count()>2); ok(n+' : sans erreur',not er,er); c.close()
print('BILAN',len(KO),KO)
