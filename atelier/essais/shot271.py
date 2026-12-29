from playwright.sync_api import sync_playwright
import shutil,time,json
with sync_playwright() as p:
  for tel in(0,1):
    shutil.rmtree('/tmp/pn',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pn')
    c=p.chromium.launch_persistent_context('/tmp/pn',headless=True,**(dict(viewport={'width':414,'height':860},has_touch=True,is_mobile=True) if tel else dict(viewport={'width':1500,'height':900}))); g=c.new_page(); er=[]; g.set_default_timeout(60000); g.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]))
    g.goto('http://localhost:8766/perf.html?t='+str(time.time())); g.wait_for_timeout(2000); D=lambda x:g.evaluate('x=>DBG(x)',x)
    M=json.loads(D("JSON.stringify([...RV.G.values()].flatMap(x=>{const r=revRv(x.id);if(!r)return[];return r.g.H.map(h=>{const q=tirRv(r.g,h);return q?[x.id,h.c,q[2],+!!h.nous,h.di]:null}).filter(Boolean)}))")); T=D("[...RV.G.values()].reduce((a,x)=>a+(revRv(x.id)?.g.H.length||0),0)")
    e=sorted(abs(m[2]-m[4]) for m in M if m[4] and m[4]>0); print('coups',T,'situés',len(M),'écart distance calculée/donnée : médiane',e and round(e[len(e)//2],1),'9 sur 10 sous',e and round(e[int(len(e)*.9)],1),len(e))
    pr=[m for m in M if m[2]<10 and not m[3]][0]; lo=[m for m in M if 45<m[2]<90 and not m[3]][0]; nous=[m for m in M if 15<m[2]<40 and m[3]][0]; vues=[]
    for n,m in enumerate((pr,lo,nous)):
        D(f"(rvK=RV.G.get('{m[0]}').k,rvI='{m[0]}',RV.v=null,E.vue='revue',affiche(),0)"); g.wait_for_timeout(700); D(f"(rvP=0,rvX=1,rvT={m[1]}+.25,RV.auto=1,bougeRv(),0)"); g.wait_for_timeout(2600); g.locator('.rvw').scroll_into_view_if_needed(); g.locator('.rvw').screenshot(path=f'/tmp/f_{tel}{n}.png')
    g.locator('.rvk').screenshot(path=f'/tmp/f_{tel}l.png')
    # fluidité pendant la lecture
    D("(rvT-=6,rvP=1,rvX=1,bougeRv(),0)"); f=g.evaluate("new Promise(r=>{let n=0,t=performance.now();const q=()=>{n++;performance.now()-t>4000?r(n/4):requestAnimationFrame(q)};q()})"); print('images/s',f,er); c.close()
