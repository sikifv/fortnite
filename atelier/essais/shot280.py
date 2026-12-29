# l'appli en anglais : toutes les pages, sans erreur, et ce qui reste en français
from playwright.sync_api import sync_playwright
import shutil,time,re,json,sys
KO=[]; tel='tel' in sys.argv
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
FR=re.compile(r"[àâçéèêëîïôûùœ]|\b(le|la|les|un|une|des|du|et|sur|pour|par|pas|ton|tes|vous|aux|dans|avec|sans|est|sont|jour|cette|chaque|équipe|coffres|voir|toutes?|aucune?)\b",re.I)
V={}
with sync_playwright() as p:
    shutil.rmtree('/tmp/pn2',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pn2')
    c=p.chromium.launch_persistent_context('/tmp/pn2',headless=True,locale='en-US',**(dict(viewport={'width':414,'height':860},has_touch=True,is_mobile=True) if tel else dict(viewport={'width':1500,'height':900}))); g=c.new_page(); er=[]; g.set_default_timeout(60000); g.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]))
    g.goto('http://localhost:8766/perfen.html?t='+str(time.time())); g.wait_for_timeout(2500); D=lambda x:g.evaluate('x=>DBG(x)',x)
    def releve(o):
        for t in g.evaluate("[...document.querySelectorAll('body *')].flatMap(e=>e.offsetParent&&!['SCRIPT','STYLE'].includes(e.tagName)?[...[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()),...['title','aria-label','placeholder'].map(a=>e.getAttribute(a)||'')]:[]).filter(Boolean)"):
            if FR.search(t): V.setdefault(t,o)
    L=g.evaluate("[...document.querySelectorAll('[id^=v-]')].map(b=>b.id.slice(2))"); ok('13 pages',len(L)>=13,L)
    for v in L+['membres','compte']:
        for m in ('br','reload'):
            D(f"(E.vue='{v}',E.m!=='{m}'&&document.getElementById('m-{m}')?.click(),affiche(),0)"); g.wait_for_timeout(700); releve(v)
            if v in('accueil','drop','armes','wl') and m=='br': g.screenshot(path=f'/tmp/en_{v}{int(tel)}.png')
            for k in range(14): # les onglets de la page
                B=g.locator('#contenu .onglets button:visible, #contenu [role=tab]:visible'); 
                if k>=B.count(): break
                try: B.nth(k).click(timeout=800); g.wait_for_timeout(250); releve(v+' onglet')
                except Exception: pass
    ID=D("[...RV.G.values()].filter(x=>x.k==='br'&&revRv(x.id)?.M?.length).map(x=>x.id)")
    for i in ID[:6]: D(f"(rvK='br',rvI='{i}',E.vue='revue',affiche(),0)"); g.wait_for_timeout(500); releve('game')
    g.screenshot(path=f'/tmp/en_game{int(tel)}.png'); ok('sans erreur',not er,er[:3]); c.close()
print('BILAN',len(KO),KO,'| reste',len(V)); json.dump(V,open('/tmp/reste.json','w'),ensure_ascii=False)
for t,o in list(V.items())[:150]: print(f'{o[:9]}: {t[:170]}')
