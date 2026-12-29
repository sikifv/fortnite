# comptes : PC et téléphone d'une même personne, puis une autre personne, contre une vraie base et ses règles
from playwright.sync_api import sync_playwright
import shutil,time,json,urllib.request,subprocess
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x,flush=True); (None if c else KO.append(n))
S=lambda **k: json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8790/_',json.dumps(k).encode(),method='POST')).read())
FI=lambda: json.loads(urllib.request.urlopen('http://localhost:8790/_f').read())
Q=lambda s: subprocess.run(['psql','-h','localhost','-p','5544','-U','postgres','-tAc',s],capture_output=True,text=True).stdout.strip()
urllib.request.urlopen('http://localhost:8790/_0'); Q('delete from storage.objects; delete from auth.users'); A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
h=open('site/perf.html').read(); import re; h=re.sub(r"const CPT = \{ u: '[^']*', k: '[^']*'","const CPT = { u: 'http://localhost:8790', k: 'cle'",h); open('site/perfc.html','w').write(h)
with sync_playwright() as p:
    def app(prof,src=None,tel=0):
        shutil.rmtree(prof,ignore_errors=True)
        if src: shutil.copytree(src,prof)
        c=p.chromium.launch_persistent_context(prof,headless=True,args=A,**(dict(viewport={'width':414,'height':860},has_touch=True,is_mobile=True) if tel else dict(viewport={'width':1400,'height':860}))); g=c.new_page(); g.er=[]; g.set_default_timeout(60000); g.on('pageerror',lambda e:g.er.append((e.stack or str(e))[:500])); g.on('console',lambda m:g.er.append(m.text[:300]) if m.type=='error' and 'Failed to load' not in m.text else 0)
        g.goto('http://localhost:8766/perfc.html'); g.wait_for_timeout(2500); return c,g
    D=lambda g,x:g.evaluate('x=>DBG(x)',x); fin=lambda g:(g.wait_for_timeout(400),g.wait_for_function("DBG('!synP&&!!CPT.vu||CPT.etat===\"hors\"||CPT.etat===\"ko\"')"),g.wait_for_timeout(300)); syn=lambda g:(D(g,"synchro(),0"),fin(g))
    def entre(g): D(g,"(document.querySelector('#qui')?.remove(),0)"); g.click('#v-compte'); g.click('[data-cpt="entre"]'); g.wait_for_function("window.DBG&&DBG('!!CPT.s')"); fin(g)
    S(dis=False,qui='siki',panne=0); c0,z=app('/tmp/c0'); ok('connexion pas encore ouverte : pas de bouton',z.locator('#v-compte').count()==0 and z.locator('#qui [data-cpt]').count()==0,z.er); c0.close(); S(dis=True)
    c1,pc=app('/tmp/c1','/tmp/pfilm'); D(pc,"(E.br.plans.push({n:'Plan PC',notes:'a',it:[{k:'x',p:[1,2]}]}),E.br.spots.push({n:'Spot PC',x:1,y:2}),E.moi='astra',sauve(),0)"); n0=D(pc,"E.br.plans.length")
    entre(pc); ok('PC connecté, page compte',D(pc,"E.vue")=='compte' and '?' not in pc.url,pc.url); ok('rien perdu sur le PC',D(pc,"E.br.plans.length")==n0 and D(pc,"E.moi")=='astra'); ok('pseudo sans balise',"<b>" in pc.inner_text('.cpm b')); pc.screenshot(path='/tmp/c_pc.png')
    ok('sans accès : pas de games envoyées',FI()=={},FI()); Q("insert into droits(uid,offre) select uid,'chef' from profils"); syn(pc); f=FI(); ng=D(pc,"RV.G.size"); nf=0; ok('games envoyées',len([k for k in f if k.endswith('.g')])==ng and len([k for k in f if k.endswith('.f')])==nf,(ng,nf,len(f),D(pc,"CPT.etat"),pc.er[:2]))
    c2,te=app('/tmp/c2',tel=1); D(te,"(document.querySelector('#qui')&&document.querySelector('#qui [data-cpt]')?window.QUI=1:0,document.querySelector('#qui')?.remove(),E.br.plans.push({n:'Plan TEL',notes:'',it:[]}),sauve(),0)"); entre(te); N=D(te,"E.br.plans.map(p=>p.n)"); ok('téléphone : gameplans des deux',{'Plan PC','Plan TEL'}<=set(N),N); ok('téléphone : profil',D(te,"E.moi")=='astra'); ok('téléphone : games',D(te,"RV.G.size")==ng,D(te,"RV.G.size")); te.screenshot(path='/tmp/c_tel.png')
    D(te,"(E.vue='revue',affiche(),0)"); te.wait_for_timeout(1200); te.screenshot(path='/tmp/c_tel2.png')
    syn(pc); ok('PC reçoit le plan du téléphone','Plan TEL' in D(pc,"E.br.plans.map(p=>p.n)"))
    # les deux changent sans se voir
    D(pc,"(E.br.plans.find(p=>p.n=='Plan PC').notes='vu du PC',E.br.spots.push({n:'A',x:5,y:5}),sauve(),0)"); D(te,"(E.br.plans.splice(E.br.plans.findIndex(p=>p.n=='Plan TEL'),1),E.br.spots.push({n:'B',x:6,y:6}),E.oasis.plans.push({n:'Oasis TEL',it:[]}),sauve(),0)")
    pc.wait_for_timeout(3000); fin(pc); fin(te); syn(pc); syn(te); syn(pc)
    e=lambda g:D(g,"canon([E.br.plans,E.br.spots,E.oasis.plans.map(p=>p.n),E.moi])"); a,b=e(pc),e(te); ok('les deux appareils pareils',json.loads(a)[2:]==json.loads(b)[2:] and sorted(map(str,json.loads(a)[1]))==sorted(map(str,json.loads(b)[1]))); ok('changement gardé, suppression gardée','vu du PC' in b and 'Plan TEL' not in a and '"A"' in b and '"B"' in a,(a,b))
    n=len(S()['compte']); syn(pc); L=[x for x in S()['compte'][n:]]; ok('rien à faire : rien envoyé',not any('ecrit' in x[1] or x[1].startswith('/storage') for x in L),L)
    # hors connexion
    S(panne=1); D(te,"(E.br.plans.push({n:'Hors ligne',it:[]}),sauve(),0)"); te.wait_for_timeout(3200); fin(te); ok('panne : dit et gardé',D(te,"CPT.etat")=='hors'); S(panne=0); te.reload(); te.wait_for_timeout(2500); fin(te); syn(pc); ok('repris après la panne','Hors ligne' in D(pc,"E.br.plans.map(p=>p.n)"))
    # jeton périmé
    D(te,"(CPT.s.a='x~1~y',lsC('cpt',CPT.s),0)"); syn(te); ok('jeton renouvelé',D(te,"CPT.etat")=='ok',D(te,"CPT.etat"))
    # supprimer une game
    gid=D(pc,"[...RV.G.keys()][1]"); D(pc,f"(rvI='{gid}',E.vue='revue',affiche(),0)"); D(pc,f"(async()=>{{const id='{gid}';oublieC(id);RV.G.delete(id);await dbRv('g','readwrite',s=>s.delete(id));}})()"); pc.wait_for_timeout(3000); fin(pc); syn(te); ok('game supprimée partout',D(te,"RV.G.size")==ng-1 and len([k for k in FI() if k.endswith('.g')])==ng-1,(D(te,"RV.G.size"),ng)); 
    # un mate sur son PC, puis il prête le PC du premier
    S(qui='nougat'); c3,m=app('/tmp/c3'); m.click('#qui [data-cpt]'); m.wait_for_function("window.DBG&&DBG('!!CPT.s')"); fin(m); m.wait_for_timeout(500); D(m,"(document.querySelector('#qui')?.remove(),E.moi='nougat 10ǃ',sauve(),0)"); ok('le mate ne voit rien de moi',D(m,"E.br.plans.length")==0 and D(m,"RV.G.size")==0 and D(m,"E.moi")!='astra',D(m,"[E.moi,E.br.plans.length,RV.G.size,CPT.moi,CPT.dit,CPT.etat,location.href]")); m.screenshot(path='/tmp/c_mate.png')
    pc.wait_for_timeout(8200); D(pc,"(ACC.role='chef',E.vue='membres',affiche(),0)"); pc.wait_for_timeout(1500);  pc.wait_for_selector("[data-rolec]",timeout=5000); pc.screenshot(path='/tmp/c_chef.png'); pc.select_option('[data-rolec]','vip'); pc.wait_for_function("DBG('CPT.L.some(q=>q.offre===\"vip\")')"); syn(m); ok('accès donné par le chef',D(m,"CPT.moi.offre")=='vip')
    (D(pc,"(E.vue='compte',affiche(),0)"),pc.click('[data-cpt="sors"]')); pc.wait_for_timeout(4000); ok('déconnecté : appareil vide',D(pc,"!CPT.s&&E.br.plans.length===0&&SUF==='-invite'")); D(pc,"chargeRv(),0"); pc.wait_for_timeout(600); ok('déconnecté : pas de games',D(pc,"RV.G.size")==0)
    entre(pc); pc.wait_for_timeout(1500); fin(pc); ok('autre compte sur ce PC : rien de moi',D(pc,"SUF").startswith('-') and D(pc,"SUF")!='-invite' and D(pc,"E.br.plans.length")==0 and D(pc,"CPT.moi.pseudo").startswith('nougat'),D(pc,"SUF"))
    D(pc,"(E.br.plans.push({n:'Plan nougat',it:[]}),sauve(),0)"); syn(pc); D(pc,"(document.querySelector('#qui')?.remove(),0)"); pc.click('#v-compte'); (D(pc,"(E.vue='compte',affiche(),0)"),pc.click('[data-cpt="sors"]')); pc.wait_for_timeout(4000); S(qui='siki'); entre(pc); pc.wait_for_timeout(1500); fin(pc); N=D(pc,"E.br.plans.map(p=>p.n)"); ok('je reviens : tout est là, rien du mate','Plan PC' in N and 'Plan nougat' not in N and D(pc,"SUF")=='',N)
    pc.click('#v-compte'); pc.click('[data-cpt="efface"]'); ok('demande confirmation',Q("select count(*) from auth.users")=='2'); pc.click('[data-cpt="efface"]'); pc.wait_for_function("DBG('!CPT.s')"); ok('compte supprimé en ligne',Q("select count(*) from auth.users")=='1' and FI()=={},FI()); ok('gardé sur l\'appareil','Plan PC' in D(pc,"E.br.plans.map(p=>p.n)")); syn(te); ok('téléphone : prévenu, rien perdu',D(te,"E.br.plans.length>0&&!CPT.s"),D(te,"[CPT.etat,CPT.dit]"))
    for g,n in((pc,'pc'),(te,'tel'),(m,'mate')): ok('sans erreur '+n,not g.er,g.er[:3])
    for c in(c1,c2,c3): c.close()
print('BILAN',len(KO),'KO',KO)
