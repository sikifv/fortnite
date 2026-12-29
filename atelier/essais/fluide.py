# ordinateur 4 fois plus lent : images par seconde et 1 % low pendant 12 changements de page. Pour comparer, copier une ancienne version dans site/perfold.html
from playwright.sync_api import sync_playwright
import shutil,os
with sync_playwright() as p:
    for F in [f for f in ('perfold','perf') if os.path.exists(f'site/{f}.html')]:
        shutil.rmtree('/tmp/pp',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pp'); c=p.chromium.launch_persistent_context('/tmp/pp',headless=True,locale='fr-FR',viewport={'width':1870,'height':960}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(f'http://localhost:8766/{F}.html'); g.wait_for_timeout(3000); g.evaluate("()=>document.querySelector('#qui')?.remove()"); s=c.new_cdp_session(g); s.send('Emulation.setCPUThrottlingRate',{'rate':4})
        g.evaluate("()=>{window.FR=[];let d=performance.now();const f=t=>{FR.push(t-d);d=t;requestAnimationFrame(f)};requestAnimationFrame(f)}")
        out=[]
        for tour in (1,2):
            g.evaluate('()=>{FR.length=0}')
            for v in ('revue','stats','drop','plan','ou','armes','zones','tournois','finales','pr','wl','scrims','accueil'): g.evaluate(f"()=>document.getElementById('v-{v}').click()"); g.wait_for_timeout(900)
            L=sorted(g.evaluate('()=>FR'),reverse=True); k=max(1,len(L)//100); out.append(f"tour {tour} : {len(L)/(sum(L)/1000):.0f} i/s, 1 % low {1000/(sum(L[:k])/k):.0f} i/s, pire {L[0]:.0f} ms")
        print(F,' | '.join(out),er,g.evaluate("document.documentElement.className"),flush=True); c.close()
