# toutes les langues, toutes les pages, PC et téléphone : pas d'erreur, rien qui dépasse, pas de mot français oublié
from playwright.sync_api import sync_playwright
import json,re,sys
LG={'en':'en-GB','es':'es-ES','pt':'pt-BR','de':'de-DE','pl':'pl-PL'}; CH=sys.argv[1].split(',') if len(sys.argv)>1 else list(LG); KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
W=lambda t:set(w.lower() for w in re.findall(r"[A-Za-zÀ-ž]+",t))
T=json.load(open('langue/textes.json')); FR=set().union(*[W(k) for k in T])|set().union(*[W(k) for k in json.load(open('langue/mots.json'))]); EN=set().union(*[W(v) for v in T.values()])
with sync_playwright() as p:
    b=p.chromium.launch()
    for l in CH:
        X=json.load(open('langue/textes.json' if l=='en' else f'langue/textes.{l}.json')); M=json.load(open('langue/mots.json')) if l=='en' else json.load(open(f'langue/mots.{l}.json')); bons=set().union(*[W(v) for v in X.values()])|set().union(*[W(v) for v in (M.values() if l=='en' else list(M['mots'].values())+list(M['petits'].values()))])|EN; vus={}
        for tel in(0,1):
            c=b.new_context(locale=LG[l],**(dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]))
            g.goto(f'http://localhost:8766/perf{l}.html'); g.wait_for_timeout(2300); D=lambda x:g.evaluate('x=>DBG(x)',x); D("(ACC={role:'chef',cpt:1,pre:''},E.moi='sikïifv',E.vue='accueil',sauve(),affiche(),0)"); ok(f'{l} langue',g.evaluate("DBG('LANGUE')")==l)
            for v in ['accueil','drop','plan','ou','armes','zones','tournois','stats','finales','pr','wl','scrims','revue','compte','stats moi']:
                D(f"(E.vue='{v.split()[0]}',sV='{'moi' if 'moi' in v else 'equipes'}',affiche(),0)"); g.wait_for_timeout(1100)
                d=g.evaluate("[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('#page button,#menu button,.onglets')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflowX!=='auto').map(e=>e.textContent.slice(0,50)).slice(0,6)]")
                if d[0]>0 or d[1]: print('   déborde',l,tel,v,d)
                if d[0]>0: ok(f'{l} {tel} {v} dépasse',0,d)
                for t in g.evaluate("[...document.querySelectorAll('body *')].flatMap(e=>e.offsetParent&&!['SCRIPT','STYLE'].includes(e.tagName)?[...[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()),...['title','aria-label','placeholder'].map(a=>e.getAttribute(a)||'')]:[]).filter(Boolean)"):
                    for w in W(t):
                        if len(w)>2 and w in FR and w not in bons: vus.setdefault(w,(v,t[:110]))
                if v in('accueil','tournois','stats moi','armes','revue','plan'): g.screenshot(path=f'/tmp/l_{l}{tel}_{v[:4].strip()}{"m" if "moi" in v else ""}.png')
            ok(f'{l} {tel} sans erreur',not er,er[:2]); c.close()
        print(f'-- {l} : {len(vus)} mots français possibles'); [print('  ',w,'|',*x) for w,x in sorted(vus.items())]
print('BILAN',len(KO),KO)
