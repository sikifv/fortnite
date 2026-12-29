# une game lue avant la review en drone : le message, puis la relecture depuis la map 3D
from playwright.sync_api import sync_playwright
import shutil,time
with sync_playwright() as p:
    shutil.rmtree('/tmp/pn',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pn')
    c=p.chromium.launch_persistent_context('/tmp/pn',headless=True,viewport={'width':1500,'height':860},permissions=['clipboard-read','clipboard-write'],args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=c.new_page(); er=[]; g.set_default_timeout(200000); g.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]))
    g.goto('http://localhost:8766/perf.html?t='+str(time.time())); g.wait_for_timeout(2500); D=lambda x:g.evaluate('x=>DBG(x)',x)
    D("chargeRv(),0"); g.wait_for_timeout(800); print('sans film',D("[...RV.G.values()].filter(x=>!x.film&&x.k==='br').length"), D("JSON.stringify(Object.values(RV.F).reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}))"))
    ID=D("[...RV.G.values()].filter(x=>!x.film&&x.k==='br').sort((a,b)=>b.t.localeCompare(a.t))[0].id"); D("(E.vue='m3',e3().k='br',affiche(),0)"); g.wait_for_function("DBG('!!M3D.c&&M3D.c.aDecor')"); g.wait_for_timeout(1500); D(f"(e3().non.jeu=0,M3D.jid=null,M3D.vj='{ID}',jeu3(),bas3(),0)"); g.wait_for_function("DBG('!!M3D.jid')"); g.wait_for_timeout(5000); print('message',g.locator('.m3p.sf').count(),D("M3D.film")); g.screenshot(path='/tmp/v_sans.png')
    g.set_input_files('.m3p.sf input',['/mnt/user-data/uploads/Demos/UnsavedReplay-2026.12.16-18.53.29.replay']); g.wait_for_timeout(1500); print('va sur',D("E.vue"),D("!!RV.etat||!!RV.fini||RV.rien"))
    D("(CPT.on=1,CPT.s={id:'x',a:'',x:9e15},CPT.moi={offre:'chef',pseudo:'siki'},CPT.Lch=9e15,CPT.L=[{pseudo:'siki',offre:'chef'}],ACC={role:'chef',M:1,codes:[['astra','A'],['nougat','B']]},E.vue='membres',affiche(),0)"); g.wait_for_timeout(1500); g.screenshot(path='/tmp/v_mem.png'); print(er); c.close()
