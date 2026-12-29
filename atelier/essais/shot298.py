# offres : compte gratuit (limites comptées par la base), aperçu du chef, ouverture et fermeture
from playwright.sync_api import sync_playwright
import shutil,time,json,urllib.request,subprocess,os,re,threading,http.server,functools
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
S=lambda **k: json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8790/_',json.dumps(k).encode(),method='POST')).read())
Q=lambda s: subprocess.run(['psql','-h','localhost','-p','5544','-U','postgres','-tAc',s],capture_output=True,text=True).stdout.strip()
urllib.request.urlopen('http://localhost:8790/_0'); Q('delete from storage.objects; delete from auth.users; delete from public.cles; update public.site set epoque=0, offres=false'); S(dis=True,panne=0,qui='siki')
shutil.rmtree('/tmp/s261',ignore_errors=True); os.makedirs('/tmp/s261')
for f in os.listdir('site'):
    if f not in('donnees','index.html','perf.html','perfc.html'): os.symlink(os.path.abspath('site/'+f),'/tmp/s261/'+f)
h=open('site/perf.html').read(); h=re.sub(r"const CPT = \{ u: '[^']*', k: '[^']*'","const CPT = { u: 'http://localhost:8790', k: 'cle'",h); open('/tmp/s261/index.html','w').write(h)
for n in('icone-192.png',): os.path.exists('/tmp/s261/'+n) or shutil.copy('../'+n,'/tmp/s261/'+n)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
threading.Thread(target=http.server.ThreadingHTTPServer(('',8767),functools.partial(H,directory='/tmp/s261')).serve_forever,daemon=True).start()
pub=lambda e,o='':json.loads(subprocess.run(['node','essais/pub.mjs','/tmp/pub261',str(e),'astra'],capture_output=True,text=True,env={**os.environ,'OFFRES':o}).stdout); CA=pub(0)[0]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    def app(tel=0):
        c=b.new_context(locale='fr-FR',**(dict(viewport={'width':414,'height':860},has_touch=True,is_mobile=True) if tel else dict(viewport={'width':1400,'height':860}))); g=c.new_page(); g.er=[]; g.set_default_timeout(30000); g.on('pageerror',lambda e:g.er.append((e.stack or str(e))[:500])); g.on('console',lambda m:g.er.append(m.text[:300]) if m.type=='error' and 'Failed to load' not in m.text else 0); g.goto('http://localhost:8767/'); g.wait_for_timeout(2500); return g
    D=lambda g,x:g.evaluate('x=>DBG(x)',x); att=lambda g,x:g.wait_for_function('x=>{try{return window.DBG&&DBG(x)}catch{return 0}}',arg=x); clos=lambda g:g.evaluate("document.body.classList.contains('clos')")
    fin=lambda g:(g.wait_for_timeout(500),att(g,"!synP&&(!!CPT.vu||['hors','ko'].includes(CPT.etat))"),g.wait_for_timeout(300)); syn=lambda g:(D(g,"synchro(),0"),fin(g))
    men=lambda g:g.evaluate("[...document.querySelectorAll('[data-vue][id^=v-]')].map(b=>b.id.slice(2))")
    a=app(); a.fill('#pcle','TESTTESTTESTTESTTESTTEST'); a.click('#porte button:not([type])'); att(a,"!!ACC?.M"); a.click('#v-compte'); a.click('[data-cpt="entre"]'); att(a,"!!CPT.s"); fin(a); Q("insert into droits(uid,offre) select uid,'chef' from profils"); syn(a)
    S(qui='mia'); m=app(); m.click('#porte .pd'); att(m,"!!CPT.s"); m.wait_for_timeout(800); Q("insert into droits(uid,offre) select uid,'membre' from profils where pseudo like 'mia%'"); m.click('[data-cpt="porte"]'); att(m,"ACC?.role==='membre'"); fin(m)
    ok('fermé : le membre garde l\'accueil seul',set(men(m))=={'accueil','compte'},men(m)); D(m,"(E.vue='offres',affiche(),0)"); ok('fermé : pas de page Offres',D(m,"E.vue")=='accueil')
    # poser un drop : spot, puis les deux flèches du bus
    pose=lambda g,x=0:(D(g,f"(E.vue='drop',sauve(),affiche(),0)"),g.wait_for_timeout(900),D(g,f"(Object.assign(S(),{{cible:{{x:{900+x},y:900}},a:{{x:300,y:700}},b:{{x:1700,y:1100}}}}),outil=null,calcule(),0)"),g.wait_for_timeout(300))
    # le chef regarde comme un compte gratuit
    D(a,"(E.vue='membres',affiche(),0)"); a.wait_for_selector('[data-off="essai"]'); a.wait_for_timeout(900); a.locator('[data-off="essai"]').scroll_into_view_if_needed(); a.screenshot(path='/tmp/o_chef.png'); a.click('[data-off="essai"]'); a.wait_for_timeout(900); ok('aperçu : page Offres et bandeau',D(a,"E.vue")=='offres' and a.locator('#essaiG').is_visible() and 'membres' not in men(a),men(a)); a.screenshot(path='/tmp/o_offres.png')
    pose(a); ok('aperçu : le calcul attend mon clic',D(a,"!R&&dG===1") and a.locator('[data-off="jour"]').is_visible(),a.inner_text('#barre')); a.screenshot(path='/tmp/o_drop1.png'); a.click('[data-off="jour"]'); att(a,"!!R"); ok('aperçu : le drop sort',a.locator('#blocs .g').is_visible()); a.screenshot(path='/tmp/o_drop2.png')
    pose(a,60); ok('aperçu : un 2e drop est refusé',D(a,"!R") and 'utilisé' in a.inner_text('#consigne') and a.locator('#neuf').is_hidden(),a.inner_text('#barre')); a.wait_for_timeout(300); a.screenshot(path='/tmp/o_drop3.png'); a.click('[data-off="revoir"]'); a.wait_for_timeout(400); ok('aperçu : mon drop revient',D(a,"!!R&&S().cible.x===900"))
    D(a,"(E.vue='plan',affiche(),0)"); a.wait_for_timeout(500); a.screenshot(path='/tmp/o_plan.png'); a.click('#botb'); a.wait_for_timeout(300); ok('aperçu : AI Gameplan mène aux offres',D(a,"E.vue")=='offres' and not D(a,"botO"))
    a.click('#essaiG button'); a.wait_for_timeout(500); ok('aperçu fini : tout revient',D(a,"E.vue")=='membres' and a.locator('#essaiG').count()==0); pose(a,60); ok('chef : illimité',D(a,"!!R")); ok('aperçu : la base n\'a rien compté',Q('select count(*) from usages')=='0')
    # ouvrir pour de bon
    D(a,"(E.vue='membres',affiche(),0)"); a.wait_for_timeout(300); a.click('[data-off="ouvre"]'); ok('ouvrir : un 2e clic confirme',Q('select offres from site')=='f' and 'Confirmer' in a.inner_text('[data-off="ouvre"]')); a.click('[data-off="ouvre"]'); a.wait_for_timeout(700); ok('ouvert dans la base',Q('select offres from site')=='t',a.er); a.screenshot(path='/tmp/o_chef2.png')
    pub(0,'1'); m.reload(); att(m,"ACC?.role==='membre'"); fin(m); L=men(m); ok('gratuit : toutes les pages, sauf Membres',{'drop','plan','revue','finales','offres','compte','tournois'}<=set(L) and 'membres' not in L,L); ok('gratuit : vraies données lues',D(m,"!!IX&&FL.length>0"),m.er)
    ok('gratuit : AI Gameplan fermé à clé',m.evaluate("""async()=>{const r=[];for(const n of ['c/bot-br.json','c/plans-br.json']){const a=await fetch('donnees/m/'+n+'.clef');const b=await fetch('donnees/'+n+'.clef');let o=0;try{await Serrure.ouvre(DBG('ACC.K'),n,new Uint8Array(await b.arrayBuffer()));o=1}catch{}r.push(a.status===404&&b.ok&&!o)}return r.every(x=>x)}"""))
    pose(m); ok('gratuit : rien compté sans clic',Q("select count(*) from usages")=='0' and D(m,"dG===1")); m.click('[data-off="jour"]'); att(m,"!!R"); ok('gratuit : 1 drop compté',Q("select n from usages where quoi='drop'")=='1')
    m.reload(); att(m,"ACC?.role==='membre'"); fin(m); D(m,"(E.vue='drop',affiche(),0)"); m.wait_for_timeout(1500); ok('gratuit : rechargé, mon drop est encore là',D(m,"!!R")); m.keyboard.press('n'); m.wait_for_timeout(300); ok('gratuit : nouvelle game refusée',D(m,"!R") and 'utilisé' in m.inner_text('#consigne'),m.inner_text('#barre'))
    S(qui='mia'); t=app(1); t.click('#porte .pd'); att(t,"ACC?.role==='membre'"); fin(t); pose(t,90); ok('gratuit : même limite sur le téléphone',D(t,"!R&&usG('drop').reste===0"),t.inner_text('#barre')); t.wait_for_timeout(400); t.screenshot(path='/tmp/o_tel1.png'); D(t,"(E.vue='offres',affiche(),0)"); t.wait_for_timeout(500); t.screenshot(path='/tmp/o_tel2.png')
    # review : la base compte, un seul nouveau replay
    r=m.evaluate("async()=>[await DBG(\"utiliseC('review','g1')\"),await DBG(\"utiliseC('review','g1')\"),await DBG(\"utiliseC('review','g2')\")]"); ok('gratuit : 1 review, la même se rouvre, la 2e est refusée',r==[True,True,False],r); D(m,"(E.vue='revue',affiche(),0)"); m.wait_for_timeout(900); ok('gratuit : Review le dit','utilisée' in m.inner_text('#contenu'),m.inner_text('#contenu')[:300]); D(m,"(ajouteRv([{name:'x.replay',size:2e6,lastModified:1}]),0)"); m.wait_for_timeout(500); ok('gratuit : pas de lecture inutile',D(m,"!RV.etat&&RV.lim===1")); m.screenshot(path='/tmp/o_revue.png'); D(m,"(E.vue='compte',affiche(),0)"); m.wait_for_timeout(500); m.screenshot(path='/tmp/o_compte.png')
    ok('gratuit : le mot VIP n\'existe pas pour lui',all('VIP' not in (D(m,f"(E.vue='{w}',affiche(),0)"),m.inner_text('body'))[1] for w in('compte','offres','accueil','revue')))
    # deux vrais replays d'un coup : un seul est lu
    Q("delete from usages where quoi='review'"); syn(m); D(m,"(RV.lim=0,E.vue='revue',affiche(),0)"); m.wait_for_timeout(600); m.set_input_files('#rvi',['site/t2.replay','site/t3.replay']); m.wait_for_function("DBG('RV.G.size>=1&&!RV.etat')",timeout=120000); m.wait_for_timeout(1200); ok('gratuit : 2 replays donnés, 1 lu',D(m,"RV.G.size")==1 and Q("select n from usages where quoi='review'")=='1' and D(m,"Object.keys(RV.F).length")==1,D(m,"JSON.stringify([RV.G.size,RV.F])")); m.screenshot(path='/tmp/o_revue2.png'); m.set_input_files('#rvi',['site/t2.replay','site/t3.replay']); m.wait_for_timeout(1500); ok('gratuit : le 2e attend demain',D(m,"RV.G.size===1&&RV.lim===1&&!RV.etat")); m.screenshot(path='/tmp/o_revue3.png')
    # le lendemain
    Q('update usages set jour=jour-1'); syn(m); pose(m,120); ok('lendemain : un nouveau drop',D(m,"dG===1&&usG('drop').reste===1")); D(m,"(CPT.moi.us={...CPT.moi.us,quand:new Date(Date.now()-1e3).toISOString(),drop:{max:1,reste:0,ref:'x'}},calcule(),0)"); ok('minuit passé sans recharger : le compteur repart',D(m,"usG('drop').reste")==1)
    # panne au moment du clic
    S(panne=1); m.click('[data-off="jour"]'); m.wait_for_timeout(900); ok('panne : dit, et rien compté','connexion' in m.inner_text('#consigne') and D(m,"!R"),m.inner_text('#barre')); S(panne=0); m.click('[data-off="jour"]'); att(m,"!!R"); ok('panne finie : le drop sort',D(m,"!!R"))
    # il passe en accès complet, puis les offres ferment
    Q("update droits set offre='vip' where offre='membre'"); syn(m); m.wait_for_timeout(1500); att(m,"ACC?.role==='vip'"); fin(m); pose(m,150); ok('accès complet : illimité, sans page Offres',D(m,"!!R") and 'offres' not in men(m)); Q("update droits set offre='membre' where offre='vip'; update site set offres=false"); pub(0); m.evaluate("localStorage.clear&&0"); syn(m); m.wait_for_timeout(1500); att(m,"ACC?.role==='membre'"); fin(m); ok('offres fermées : retour à l\'accueil seul',set(men(m))=={'accueil','compte'},men(m))
    for g,n in((a,'chef'),(m,'membre'),(t,'tel')): ok('sans erreur '+n,not g.er,g.er[:3])
print('BILAN',len(KO),'KO',KO)
