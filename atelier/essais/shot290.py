# une personne qui n'est pas de la team : rien de nous nulle part, sa team vient de ses replays, ses stats aussi
from playwright.sync_api import sync_playwright
import sys
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
import re
NOUS=re.compile(r'sik[iï]|astra\b|nougat',re.I)
with sync_playwright() as p:
    b=p.chromium.launch()
    for tel in(0,1):
        c=b.new_context(locale='fr-FR',**(dict(viewport={'width':414,'height':860},is_mobile=True,has_touch=True) if tel else dict(viewport={'width':1500,'height':900}))); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]))
        g.goto('http://localhost:8766/perf.html'); g.wait_for_timeout(2500); D=lambda x:g.evaluate('x=>DBG(x)',x)
        D("(()=>{document.getElementById('qui')?.remove();ACC={role:'vip',cpt:1,pre:''};E.moi='';menu();quiEs();return 0})()"); ok('form sans nos noms',not NOUS.search(g.locator('#qui').inner_text()),g.locator('#qui').inner_text()); g.fill('#quin','Kxnttt'); g.click('#qui button:not([type])')
        vues=g.evaluate("[...document.querySelectorAll('[data-vue][id^=v-]')].map(b=>b.id.slice(2))")
        for v in vues+['plan']:
            D(f"(E.vue='{v}',sauve(),affiche(),0)"); g.wait_for_timeout(700)
            if v=='plan': D("(()=>{botO=true;affiche();return 0})()"); g.wait_for_timeout(1500)
            t=g.locator('#page').inner_text() if g.locator('#page').count() else g.locator('body').inner_text(); m=[l for l in t.split('\n') if NOUS.search(l)]; ok(f'{tel} {v} : rien de nous',not m,m[:6])
        D("(E.vue='pr',affiche(),0)"); g.wait_for_timeout(700); ok('aucun profil au départ',g.locator('.pfc').count()==0,g.locator('.pfc').count()); g.fill('#prq','joueur inconnu 42'); g.wait_for_timeout(500); g.locator('.loin [data-pfa]').click(); g.wait_for_timeout(400); ok('joueur hors top 10 000 ajouté',g.locator('.pfc').count()==1 and 'joueur inconnu 42' in g.locator('.pfc').inner_text(),g.locator('.equ').inner_text()); g.fill('#prq','big'); g.wait_for_timeout(400); g.locator('.plu').first.click(); g.wait_for_timeout(400); ok('joueur du top ajouté',g.locator('.pfc').count()==2); g.locator('.pfc').first.scroll_into_view_if_needed(); g.screenshot(path=f'/tmp/a_pr{tel}.png')
        D("(E.vue='tournois',affiche(),0)"); g.wait_for_timeout(900); g.locator('#page [data-c]').first.click() if g.locator('#page [data-c]').count() else print('?',g.locator('#page').inner_html()[:1500]); g.wait_for_timeout(1500); g.screenshot(path=f'/tmp/a_to{tel}.png'); g.keyboard.press('Escape'); g.wait_for_timeout(600); g.evaluate("document.querySelector('#b-langue').click()"); g.wait_for_timeout(400); g.screenshot(path=f'/tmp/a_lg{tel}.png'); g.keyboard.press('Escape'); D("(E.prf=null,sauve(),0)")
        if not tel:
            D("(E.vue='revue',affiche(),0)"); g.wait_for_timeout(900); g.set_input_files('#rvi',['site/t2.replay','site/t3.replay']); g.wait_for_function("DBG('RV.G.size>=1&&!RV.etat')",timeout=120000); g.wait_for_timeout(1500); print('games',D("[...RV.G.values()].map(g=>[g.k,g.t,g.d.liste,g.w?.id])")); print('team',D("saTeam()"))
            for sc in('normal','skin','inconnue'):
                D({'normal':"0",'skin':"(()=>{const v=[...RV.G.values()];v[0].w={id:'S44_SantaPeterCup_EU',n:'Santa Peter Cup',d:v[0].t,f:v[0].t,pl:v[0].d.liste,s:{100:484},g:11};return 0})()",'inconnue':"(()=>{for(const g of RV.G.values()){g.w=null;g.d.liste='Playlist_ShowdownTournament_FN_Trios'}return 0})()"}[sc]); D("(E.vue='stats',sV='moi',affiche(),0)"); g.wait_for_timeout(700); t=g.locator('#page').inner_text(); ok(f'stats {sc}','cup' in t.lower() and 'arrivent avec' not in t,t[:300]); print(t[:900].replace('\n',' | ')); g.screenshot(path=f'/tmp/a_st_{sc}.png')
            for f in g.locator('.frise button').all()[-1:]: f.click(); g.wait_for_timeout(500); print(g.locator('.fiche').inner_text()[:700].replace('\n',' | '))
            D("(E.vue='pr',affiche(),0)"); g.wait_for_timeout(600); print('profil', g.locator('.equ').inner_text())
        ok('sans erreur',not er,er[:3]); c.close()
print('BILAN',len(KO),KO)
