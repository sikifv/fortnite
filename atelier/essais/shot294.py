# Taux de spawn : les coffres Battle Royale prennent les taux du jeu, vérifiés avec nos comptes ; le reste garde ce qu'on a compté
from playwright.sync_api import sync_playwright
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
IT=[['Stampede SMG','Poing',12,[0,9,3,0,0]],['Thunder Shotgun','Pompe',9.6,[0,7.6,2,0,0]],['Potion','Shield',12,[0]*5],['Pierre','Matériaux',50,[0]*5],['Métal','Matériaux',50,[0]*5]]
with sync_playwright() as p:
    b=p.chromium.launch()
    for page,loc in(('perf','fr-FR'),('perfde','de-DE')):
      for tel in(0,1):
        c=b.new_context(locale=loc,**(dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#qui{display:none!important}';document.head.append(s)})"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append((e.stack or str(e))[:300])); n=f'{page} {"tel" if tel else "pc"}'
        g.goto(f'http://localhost:8766/{page}.html'); g.wait_for_timeout(2200); D=lambda x:g.evaluate('x=>DBG(x)',x); g.evaluate('x=>{window.TX=x}',{'v':'44.10','coffre':{'it':IT,'f':{}},'sol':{'it':IT,'f':{}}})
        D("(ACC={role:'chef',cpt:1,pre:''},E.moi='sikïifv',E.vue='armes',lP='taux',lS='coffre',affiche(),0)"); g.wait_for_timeout(1500); D("(LZ.p.tx??=window.TX,tauxG(),affiche(),0)"); g.wait_for_timeout(700); t=g.locator('#page').inner_text(); ok(n+' : coffre au taux du jeu',D("LZ.l.br.coffre.jeu")=='44.10' and '44.10' in t and '3' in t); g.screenshot(path=f'/tmp/x_{page}{tel}.png'); print(g.locator('.ltx p.n').inner_text()); print('écart',D("LZ.l.br.coffre.ec"),D("JSON.stringify(LZ.l.br.coffre.f)"))
        ok(n+' : SMG reste une SMG',D("LZ.l.br.coffre.it.find(q=>q[0]==='Stampede SMG')[1]")=='SMG'); ok(n+' : sol, rare et largage comptés',not D("LZ.l.br.sol.jeu||LZ.l.br.rare.jeu||LZ.l.br.largage.jeu||0"))
        D("(LZ.l.br.ver='44.00',tauxG(),lS='sol',affiche(),0)"); g.wait_for_timeout(400); ok(n+' : jour de mise à jour, le sol aussi',D("LZ.l.br.sol.jeu")=='44.10'); D("(aM='R',lS='coffre',affiche(),0)"); g.wait_for_timeout(500); ok(n+' : Reload compté',not D("LZ.l.oasis.coffre.jeu||0")); print(g.locator('.ltx p.n').inner_text())
        D("(aM='B',lP='armes',affiche(),0)"); g.wait_for_timeout(500); ok(n+' : fiche arme',g.locator('.ouD').count()>0); ok(n+' : sans erreur',not er,er[:2]); c.close()
print('BILAN',len(KO),KO)
