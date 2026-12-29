# nouveau visiteur : l'accueil ne doit jamais apparaître avant la porte, même avec un réseau lent
from playwright.sync_api import sync_playwright
import os,re,shutil,threading,http.server,functools,time
os.makedirs('/tmp/s261',exist_ok=True); h=open('site/perf.html').read(); h=re.sub(r"const CPT = \{ u: '[^']*', k: '[^']*'","const CPT = { u: 'http://localhost:8790', k: 'cle'",h); open('/tmp/s261/index.html','w').write(h)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def do_GET(s):
        if 'acces.json' in s.path: time.sleep(1.5)
        super().do_GET()
threading.Thread(target=http.server.ThreadingHTTPServer(('',8768),functools.partial(H,directory='/tmp/s261')).serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(locale='fr-FR',viewport=dict(width=1400,height=860)); g=c.new_page()
    g.add_init_script("window.vu=[];(function f(){const m=document.getElementById('menu')||document.querySelector('nav,main');if(m&&document.body)vu.push([Math.round(performance.now()),getComputedStyle(m).visibility,!!document.getElementById('porte')]);requestAnimationFrame(f)})()")
    g.goto('http://localhost:8768/'); g.wait_for_timeout(4000); v=g.evaluate('vu'); print('images',len(v),'accueil visible',sum(x[1]=='visible' for x in v),v[:2],v[-1])
