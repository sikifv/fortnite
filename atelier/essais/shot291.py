# Mes stats : scrims séparés par session, dans leur onglet, à part des cups et des cups skin
from playwright.sync_api import sync_playwright
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
# chaque ligne : heure UTC, playlist, cup reliée ou non
DU='Playlist_ShowdownAlt_Duos';TR='Playlist_ShowdownTournament_FN_Trios';OA='Playlist_ShowdownTournament_PunchBerryDuo_PBM'
J=[('2026-12-18T17:00:00',DU),('2026-12-18T17:28:00',DU),('2026-12-18T17:58:00',DU),  # session 1
   ('2026-12-18T20:00:00',DU),('2026-12-18T20:30:00',DU),                            # 2 h après : session 2
   ('2026-12-18T20:55:00',TR),                                                      # autre format : session 3
   ('2026-12-18T21:10:00',OA),                                                      # autre mode : session 4
   ('2026-12-18T23:50:00',DU),('2026-12-19T00:15:00',DU),                            # passe minuit : une seule session 5
   ('2026-11-02T19:00:00',TR)]                                                      # avant le premier horaire connu : à confirmer
with sync_playwright() as p:
    b=p.chromium.launch()
    for page,loc in(('perf','fr-FR'),('perfen','en-US')):
      for tel in(0,1):
        c=b.new_context(locale=loc,**(dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]))
        g.goto(f'http://localhost:8766/{page}.html'); g.wait_for_timeout(2500); D=lambda x:g.evaluate('x=>DBG(x)',x)
        D("(()=>{ACC={role:'vip',cpt:1,pre:''};E.moi='Kxnttt';E.vue='revue';sauve();affiche();return 0})()"); g.wait_for_timeout(900); g.set_input_files('#rvi',['site/t2.replay','site/t3.replay']); g.wait_for_function("DBG('RV.G.size>=2&&!RV.etat')",timeout=120000); g.wait_for_timeout(800)
        g.evaluate("""J=>{window.J_=J}""",J)
        D("(()=>{const m=[...RV.G.values()][0];window.J_.forEach(([t,l],i)=>RV.G.set('x'+i,{...m,id:'x'+i,t,w:null,w0:null,d:{...m.d,liste:l}}));const s={...m,id:'sk',t:'2026-12-16T19:00:00',w:{id:'S44_SantaPeterCup_EU',n:'Santa Peter Cup',d:'2026-12-16T18:00:00Z',f:'2026-12-16T21:00:00Z',pl:m.d.liste,s:{100:484},g:11}};RV.G.set('sk',s);E.vue='stats';sV='moi';affiche();return 0})()"); g.wait_for_timeout(700)
        n=f'{page} {"tel" if tel else "pc"}'; R=D("[...mesC()].map(m=>[m.gen||'cup',m.nom,m.debut,m.h.length,!!m.dou])"); s=[r for r in R if r[0]=='scrim']
        ok(n+' : 6 sessions',[r[3] for r in s]==[2,1,1,2,3,1],s); ok(n+' : à confirmer seulement avant les horaires connus',[r[4] for r in s]==[False]*5+[True],s); ok(n+' : cup et cup skin à part',sum(r[0]=='cup' for r in R)>=1 and all('Cup' in r[1] or 'Eval' in r[1] for r in R if r[0]=='cup') and sum(r[0]=='skin' for r in R)==1,R)
        t=g.locator('.deux').inner_text(); ok(n+' : ouvre sur les cups',g.locator('[data-sm=cup]').get_attribute('aria-pressed')=='true' and 'Santa' not in t and 'cup' in t.lower(),t[:300]); g.screenshot(path=f'/tmp/b_{page}{tel}_cup.png')
        g.locator('[data-sm=scrim]').click(); g.wait_for_timeout(700); t=g.locator('.deux').inner_text(); ok(n+' : 6 blocs plus le résumé',g.locator('.frise button').count()==7,t); ok(n+' : pas de cup dans les scrims','Cash' not in t and 'Santa' not in t,t); print(t[:1100].replace('\n',' | ')); g.screenshot(path=f'/tmp/b_{page}{tel}_scrim.png')
        g.locator('.frise button').last.click(); g.wait_for_timeout(600); print(g.locator('.fiche').inner_text()[:420].replace('\n',' | ')); g.screenshot(path=f'/tmp/b_{page}{tel}_une.png')
        # War Legend : proposée à la bonne heure, au bon format, jamais décidée toute seule ; un clic la nomme, un clic l'enlève
        D("(()=>{AG={...AG,wlp:{'99':{n:'Solary <Cup>',f:'Duo',t:'Battle Royale',r:'EU',i:'',m:[['Open',Date.parse('2026-12-18T17:00:00Z'),Date.parse('2026-12-18T19:00:00Z')],['Finale',Date.parse('2026-12-20T17:00:00Z'),Date.parse('2026-12-20T19:00:00Z')]]},'98':{n:'Trio Cup',f:'Trio',t:'Battle Royale',r:'EU',i:'',m:[['Open',Date.parse('2026-12-18T17:00:00Z'),Date.parse('2026-12-18T19:00:00Z')]]}}};mN=-1;affiche();return 0})()"); g.wait_for_timeout(400)
        s=D("mesV().map(m=>[m.nom,m.h.length,(m.pw||[]).map(q=>q.w.n),!!m.wl])"); ok(n+' : War Legend proposée sur la bonne session',[len(x[2]) for x in s]==[0,0,0,0,1,0] and not any(x[3] for x in s),s)
        g.locator('.frise button').nth(5).click(); g.wait_for_timeout(500); g.screenshot(path=f'/tmp/b_{page}{tel}_wl0.png'); g.locator('.qwl [data-wlv="1"]').click(); g.wait_for_timeout(600); s=D("mesV().map(m=>[m.nom,m.h.length,!!m.wl])"); t=g.locator('.fiche').inner_text(); ok(n+' : un clic la nomme',s[4][1:]==[3,True] and 'Solary <Cup>' in t and 'War Legend' in t,[s,t[:200]]); g.screenshot(path=f'/tmp/b_{page}{tel}_wl1.png')
        ok(n+' : choix gardé',D("JSON.parse(localStorage.getItem(CLE)).wlc")!=None); g.locator('.fiche [data-wlv="0"]').click(); g.wait_for_timeout(500); s=D("mesV().map(m=>[m.nom,!!m.wl,(m.pw||[]).length])"); ok(n+' : un clic l\'enlève',s[4][1:]==[False,0] and 'Duo' in s[4][0],s)
        g.locator('[data-sm=skin]').click(); g.wait_for_timeout(600); t=g.locator('.deux').inner_text(); ok(n+' : cup skin seule','Santa' in t and g.locator('.frise button').count()==2,t)
        D("(()=>{RV.G.delete('sk');affiche();return 0})()"); g.wait_for_timeout(500); t=g.locator('.fiche').inner_text(); ok(n+' : onglet vide clair',len(t)>20,t); print(t.replace('\n',' | '))
        ok(n+' : rien ne dépasse',g.evaluate('document.documentElement.scrollWidth<=innerWidth')); ok(n+' : sans erreur',not er,er[:2]); c.close()
print('BILAN',len(KO),KO)
