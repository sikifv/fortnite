# mots affichés en anglais qui ne sont dans aucune de nos traductions, avec des clics au hasard partout
from playwright.sync_api import sync_playwright
import shutil,time,re,json,random,sys
G=int(sys.argv[1]) if len(sys.argv)>1 else 3; W=lambda t:re.findall(r"[A-Za-zÀ-ÿ']+",t)
D=json.load(open('langue/textes.json')); M=json.load(open('langue/mots.json')); C=set(w.lower() for t in list(D.values())+list(M.values()) for w in W(t))
fr=set(w.lower() for t in list(D)+list(M) for w in W(t))-C; T={}; er=[]
with sync_playwright() as p:
    shutil.rmtree('/tmp/pn3',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pn3')
    c=p.chromium.launch_persistent_context('/tmp/pn3',headless=True,viewport={'width':1500,'height':900},locale='en-US'); g=c.new_page(); g.set_default_timeout(60000); g.on('pageerror',lambda e:er.append((e.stack or str(e))[:500])); g.on('dialog',lambda d:d.dismiss())
    g.goto('http://localhost:8766/perfen.html?t='+str(time.time())); g.wait_for_timeout(2500); d=lambda x:g.evaluate('x=>DBG(x)',x); random.seed(G)
    def R(o):
        for t in g.evaluate("[...document.querySelectorAll('body *')].flatMap(e=>e.offsetParent&&!['SCRIPT','STYLE','CODE'].includes(e.tagName)?[...[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()),...['title','aria-label','placeholder'].map(a=>e.getAttribute(a)||'')]:[]).filter(Boolean)"):
            for w in W(t):
                if w.lower() in fr or (re.search('[À-ÿ]',w)): T.setdefault(w,(o,t[:150]))
    L=g.evaluate("[...document.querySelectorAll('[id^=v-]')].map(b=>b.id.slice(2))"); f0=time.time(); n=0
    while time.time()-f0<200:
        v=random.choice(L+['plan','plan','drop','compte']); d(f"(E.vue='{v}',affiche(),0)"); g.wait_for_timeout(300); R(v)
        for _ in range(9):
            try:
                B=g.locator('button:visible:not([data-cpt]):not([data-langue]):not([data-rv=oublie]), #carte:visible'); k=B.count(); k and B.nth(random.randrange(k)).click(timeout=700,force=True); n+=1; g.wait_for_timeout(120); R(v)
            except Exception: g.keyboard.press('Escape')
        g.keyboard.press('Escape')
    c.close()
print(n,'clics, erreurs',er[:3]); [print(w,'|',o,'|',t) for w,(o,t) in sorted(T.items())]
