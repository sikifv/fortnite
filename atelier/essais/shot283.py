# bascule de langue sur les vraies adresses, carte War Legend, mots cachés
from playwright.sync_api import sync_playwright
import shutil,os,threading,http.server,functools,json,time
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
shutil.rmtree('/tmp/s283',ignore_errors=True); os.makedirs('/tmp/s283/fortnite')
for f in os.listdir('site'):
    if f not in('index.html','en.html','perf.html','perfen.html','perfc.html','perfes.html','perfpt.html','perfde.html','perfpl.html'): os.symlink(os.path.abspath('site/'+f),'/tmp/s283/fortnite/'+f)
shutil.copy('site/perf.html','/tmp/s283/fortnite/index.html'); [shutil.copy(f'site/perf{l}.html',f'/tmp/s283/fortnite/{l}.html') for l in('en','es','pt','de','pl')]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
threading.Thread(target=http.server.ThreadingHTTPServer(('',8795),functools.partial(H,directory='/tmp/s283')).serve_forever,daemon=True).start(); B='http://localhost:8795/fortnite/'
with sync_playwright() as p:
    b=p.chromium.launch()
    for loc,fin in(('fr-FR',''),('en-US','en.html'),('de-DE','de.html'),('pt-PT','pt.html'),('es-MX','es.html'),('pl-PL','pl.html'),('it-IT','en.html')):
        c=b.new_context(locale=loc,viewport={'width':1500,'height':900}); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto(B+'?code=abc#x'); g.wait_for_timeout(2500); ok(f'premier passage {loc}',g.url.split('?')[0].split('#')[0]==B+fin,g.url)
        g.goto(B); g.wait_for_timeout(2000); g.locator('#b-langue').click(); g.wait_for_timeout(300); ok('six langues',g.locator('#lgp button').count()==6); cible='es' if fin!='es.html' else 'fr'; g.locator(f'#lgp [data-langue={cible}]').click(); g.wait_for_timeout(2500); aut='es.html' if cible=='es' else ''; ok(f'bascule {loc}',g.url.split('?')[0]==B+aut,g.url); ok('langue de la page',g.evaluate('document.documentElement.lang')==('es-ES' if aut else 'fr')); g.goto(B); g.wait_for_timeout(2000); ok('choix gardé',g.url.split('?')[0]==B+aut,g.url); ok('lien à envoyer sans la langue',g.evaluate("DBG('lienA()')")==B); ok('sans erreur',not er,er); c.close()
    for loc in('fr-FR','en-US'):
      for tel in(0,1):
        c=b.new_context(locale=loc,**(dict(viewport={'width':414,'height':860},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); g.goto(B); g.wait_for_timeout(2500); D=lambda x:g.evaluate('x=>DBG(x)',x)
        D("(()=>{const t=Date.now()+864e5,o=AG.wl.find(o=>/HyperX/.test(o.n));o.d=new Date(t).toISOString();o.e=new Date(t+72e5).toISOString();o.m=[{n:'Open',d:t,e:t+72e5}];o.q={d:t,q:1,g:1,s:[[t-2*864e5,530,179],[t-5*864e5,550,150],[t-9*864e5,550,150]],est:[530,550]};const s=AG.wl.find(o=>/Solary/.test(o.n));s.d=new Date(t+36e5).toISOString();s.e=new Date(t+72e5).toISOString();s.m=[{n:'Open',d:t+36e5,e:t+72e5}];s.q={d:t+36e5,q:30,g:0,s:[[t-864e5,274,500]],est:[260,290]};E.vue='wl';affiche();return 0})()"); g.wait_for_timeout(900)
        T=g.locator('#contenu').inner_text().replace('\u00a0',' '); ok(f'estimation affichée {loc}',('530 à 550 points' in T and 'Top 30' in T and '260 à 290' in T) if loc=='fr-FR' else ('530 to 550' in T and '260 to 290' in T),T[:900]); g.screenshot(path=f'/tmp/wl_{loc[:2]}{tel}.png')
        D("(()=>{for(const o of AG.wl){o.m=[{n:'Finale',d:Date.now()+95e6,e:Date.now()+1e8}]}affiche();return 0})()"); g.wait_for_timeout(400); ok('finale : rien',not g.locator('.wq,.wq1').count()); c.close()
print('BILAN',len(KO),KO)
