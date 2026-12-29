# temps bloqué au clic + première image, page par page, PC 4x plus lent ; médiane de 5
from playwright.sync_api import sync_playwright
import shutil,sys,statistics as st
for F in ('perfold','perf'):
  with sync_playwright() as p:
    shutil.rmtree('/tmp/pp',ignore_errors=True); shutil.copytree('/tmp/pfilm','/tmp/pp'); c=p.chromium.launch_persistent_context('/tmp/pp',headless=True,locale='fr-FR',viewport={'width':1870,'height':960}); g=c.new_page(); g.goto(f'http://localhost:8766/{F}.html'); g.wait_for_timeout(7000); g.evaluate("()=>document.querySelector('#qui')?.remove()"); s=c.new_cdp_session(g); s.send('Emulation.setCPUThrottlingRate',{'rate':4}); R={}
    for t in range(5):
        for v in ('tournois','stats','finales','pr','armes','scrims'):
            r=g.evaluate(f"()=>new Promise(ok=>{{const t=performance.now();document.getElementById('v-{v}').click();const a=performance.now();let d=a,m=0,n=0;const f=x=>{{const y=performance.now();m=Math.max(m,y-d);d=y;if(y-t<1200)requestAnimationFrame(f);else ok([a-t,m])}};requestAnimationFrame(f)}})"); R.setdefault(v,[]).append(r)
    for v,L in R.items(): print(F,f'{v:9} 1er clic {L[0][0]:.0f} ms (pire image ensuite {L[0][1]:.0f}), après {st.median(x[0] for x in L[1:]):.0f} ms (pire {st.median(x[1] for x in L[1:]):.0f})',flush=True)
    s.send('Profiler.enable'); s.send('Profiler.setSamplingInterval',{'interval':200}); s.send('Profiler.start'); g.evaluate("()=>document.getElementById('v-tournois').click()"); P=s.send('Profiler.stop')['profile']; nd={x['id']:x for x in P['nodes']}; par={k:x['id'] for x in P['nodes'] for k in x.get('children',[])}; import collections; T=collections.Counter()
    for i,dt in zip(P['samples'],P['timeDeltas']):
        vu=set(); q=i
        while q:
            fn=nd[q]['callFrame']['functionName']
            if fn and fn not in vu and fn not in('(root)','(program)','(idle)'): vu.add(fn); T[fn]+=dt/1000
            q=par.get(q)
    print('  ',' '.join(f'{k}:{v:.0f}' for k,v in T.most_common(22))); c.close()
