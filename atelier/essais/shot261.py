# rôles : porte, chef avec code, VIP, membre, sans rôle, retrait, avec un site vraiment chiffré par le code du robot
from playwright.sync_api import sync_playwright
import shutil,time,json,urllib.request,subprocess,os,re,threading,http.server,functools
KO=[]
def ok(n,c,x=''): print(('ok  ' if c else 'KO  ')+n,x if not c else '',flush=True); (None if c else KO.append(n))
S=lambda **k: json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8790/_',json.dumps(k).encode(),method='POST')).read())
Q=lambda s: subprocess.run(['psql','-h','localhost','-p','5544','-U','postgres','-tAc',s],capture_output=True,text=True).stdout.strip()
urllib.request.urlopen('http://localhost:8790/_0'); Q('delete from storage.objects; delete from auth.users; delete from public.cles; update public.site set epoque=0'); S(dis=True,panne=0,qui='siki')
shutil.rmtree('/tmp/s261',ignore_errors=True); os.makedirs('/tmp/s261')
for f in os.listdir('site'):
    if f not in('donnees','index.html','perf.html','perfc.html'): os.symlink(os.path.abspath('site/'+f),'/tmp/s261/'+f)
h=open('site/perf.html').read(); h=re.sub(r"const CPT = \{ u: '[^']*', k: '[^']*'","const CPT = { u: 'http://localhost:8790', k: 'cle'",h); open('/tmp/s261/index.html','w').write(h)
for n in('icone-192.png',): os.path.exists('/tmp/s261/'+n) or shutil.copy('../'+n,'/tmp/s261/'+n)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
threading.Thread(target=http.server.ThreadingHTTPServer(('',8767),functools.partial(H,directory='/tmp/s261')).serve_forever,daemon=True).start()
pub=lambda e:json.loads(subprocess.run(['node','essais/pub.mjs','/tmp/pub261',str(e),'astra'],capture_output=True,text=True).stdout); CA=pub(0)[0]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    def app(tel=0):
        c=b.new_context(locale='fr-FR',**(dict(viewport={'width':414,'height':860},has_touch=True,is_mobile=True) if tel else dict(viewport={'width':1400,'height':860}))); g=c.new_page(); g.er=[]; g.set_default_timeout(30000); g.on('pageerror',lambda e:g.er.append((e.stack or str(e))[:500])); g.on('console',lambda m:g.er.append(m.text[:300]) if m.type=='error' and 'Failed to load' not in m.text else 0); g.goto('http://localhost:8767/'); g.wait_for_timeout(2500); return g
    D=lambda g,x:g.evaluate('x=>DBG(x)',x); att=lambda g,x:g.wait_for_function('x=>{try{return window.DBG&&DBG(x)}catch{return 0}}',arg=x); clos=lambda g:g.evaluate("document.body.classList.contains('clos')")
    fin=lambda g:(g.wait_for_timeout(500),att(g,"!synP&&(!!CPT.vu||['hors','ko'].includes(CPT.etat))"),g.wait_for_timeout(300)); syn=lambda g:(D(g,"synchro(),0"),fin(g))
    men=lambda g:g.evaluate("[...document.querySelectorAll('[data-vue][id^=v-]')].map(b=>b.id.slice(2))")
    a=app(); ok('porte fermée, bouton Discord',clos(a) and a.locator('#porte .pd').inner_text()=='Continuer avec Discord'); a.screenshot(path='/tmp/r_porte.png')
    a.fill('#pcle','TESTTESTTESTTESTTESTTEST'); a.click('#porte button:not([type])'); att(a,"!!ACC?.M"); ok('code chef : tout',not clos(a) and 'membres' in men(a) and len(men(a))>=15,men(a))
    a.click('#v-compte'); a.click('[data-cpt="entre"]'); att(a,"!!CPT.s"); fin(a); Q("insert into droits(uid,offre) select uid,'chef' from profils"); syn(a); ok('clés déposées',Q('select count(*) from cles')=='100',a.er)
    # un compte neuf : attend
    S(qui='astra'); v=app(1); v.click('#porte .pd'); att(v,"!!CPT.s"); v.wait_for_timeout(1500); ok('sans rôle : la porte reste fermée',clos(v) and 'bien créé' in v.inner_text('#ptx') and v.locator('#pcle').is_hidden(),v.inner_text('#porte')); v.screenshot(path='/tmp/r_attente.png')
    ok('sans rôle : aucune clé dans la page',D(v,"!ACC&&!lsC('cpt-cle')")); S(qui='mia'); m=app(); m.click('#porte .pd'); att(m,"!!CPT.s"); m.wait_for_timeout(1000)
    D(a,"(CPT.L=null,CPT.Lch=0,E.vue='membres',affiche(),0)"); a.wait_for_selector('[data-rolec]'); a.wait_for_timeout(300); a.screenshot(path='/tmp/r_chef.png'); N=D(a,"CPT.L.map(q=>q.pseudo.slice(0,3))")
    a.select_option(f'[data-rolec="{N.index("ast")}"]','vip'); att(a,"CPT.L.some(q=>q.offre==='vip')"); a.select_option(f'[data-rolec="{D(a,"CPT.L.findIndex(q=>q.pseudo.startsWith(`mia`))")}"]','membre'); att(a,"CPT.L.some(q=>q.offre==='membre')")
    v.click('[data-cpt="porte"]'); att(v,"ACC?.role==='vip'"); v.wait_for_timeout(1500); fin(v); L=men(v); ok('VIP : tout sauf Membres',not clos(v) and 'membres' not in L and {'drop','plan','revue','finales','compte'}<=set(L),L); ok('VIP : données lues',D(v,"!!IX&&FL.length>0"),v.er); D(v,"(E.vue='membres',affiche(),0)"); ok('VIP : page Membres refusée',D(v,"E.vue")=='accueil'); D(v,"(E.vue='compte',affiche(),0)"); v.wait_for_timeout(400); ok('VIP : pas de liste des comptes',v.locator('[data-rolec]').count()==0 and 'VIP' not in v.inner_text('body') and 'Accès complet' in v.inner_text('.cpm'),v.inner_text('.cpm')); v.screenshot(path='/tmp/r_vip.png')
    m.click('[data-cpt="porte"]'); att(m,"ACC?.role==='membre'"); m.wait_for_timeout(1500); fin(m); ok('membre : arrive sur l\'accueil, à son nom',D(m,"E.vue")=='accueil' and 'mia' in m.inner_text('.moi'),m.inner_text('.moi')); L=men(m); ok('membre : accueil et compte',set(L)=={'accueil','compte'},L); m.screenshot(path='/tmp/r_membre.png'); ok('membre : ne lit pas les vraies données',m.evaluate("""async()=>{const r=await fetch('donnees/index.json.clef');try{await Serrure.ouvre(DBG('ACC.K'),'index.json',new Uint8Array(await r.arrayBuffer()));return 0}catch{return 1}}""")==1)
    for w in 'revue','m3','plan','tournois','compte': D(m,f"(E.vue='{w}',affiche(),0)"); m.wait_for_timeout(150); ok('membre : '+w,D(m,"E.vue")==('compte' if w=='compte' else 'accueil'))
    D(m,"(E.vue='accueil',affiche(),0)"); ok('membre : rien de cliquable vers le reste',m.locator('#contenu button,#contenu a,#contenu [data-vue]').count()==0,m.locator('#contenu').inner_html()[:300])
    # rechargement : la clé gardée suffit
    n=len(S()['compte']); v.reload(); att(v,"ACC?.role==='vip'"); fin(v); ok('VIP : rechargé sans redemander la clé',not any('cle_site' in x[1] for x in S()['compte'][n:])); S(panne=1); v.reload(); att(v,"ACC?.role==='vip'"); ok('VIP : entre même si la base est en panne',not clos(v)); S(panne=0)
    # membre passe VIP
    sel=lambda q,r:(D(a,"(rpcC('comptes').then(L=>{CPT.L=L;affiche()}),0)"),a.wait_for_timeout(800),a.select_option(f'[data-rolec="{D(a,f"CPT.L.findIndex(q=>q.pseudo.startsWith(`{q}`))")}"]',r),a.wait_for_timeout(1000)); sel('mia','vip'); D(m,"synchro(),0"); m.wait_for_timeout(1500); att(m,"ACC?.role==='vip'"); ok('membre devenu VIP tout seul',len(men(m))>12)
    # retrait
    sel('ast',''); ok('retrait : époque suivante',Q('select epoque from site')=='1'); D(v,"synchro(),0"); v.wait_for_timeout(2500); ok('retiré : porte fermée tout de suite',clos(v) and D(v,"!ACC"),v.inner_text('#porte')); m.reload(); att(m,"ACC?.role==='vip'"); ok('l\'autre VIP entre avant le passage du robot',not clos(m))
    pub(1); m.reload(); att(m,"ACC?.role==='vip'"); m.wait_for_timeout(1000); ok('et après, avec la nouvelle clé',not clos(m) and D(m,"!!IX")); a.reload(); att(a,"!!ACC?.M"); ok('le chef entre toujours',not clos(a))
    # l'ancien code de membre, et chef sur un appareil sans code
    z=app(); z.fill('#pcle',CA); z.click('#porte button:not([type])'); att(z,"ACC?.role==='vip'"); ok('le code d\'un mate marche encore',not clos(z)); S(qui='siki'); y=app(1); y.click('#porte .pd'); att(y,"ACC?.role==='chef'"); fin(y); D(y,"(E.vue='membres',affiche(),0)"); y.wait_for_selector('[data-rolec]'); ok('chef sur son tel, sans code',not clos(y)); y.wait_for_timeout(400); y.screenshot(path='/tmp/r_cheftel.png')
    for g,n in((a,'chef'),(v,'vip'),(m,'membre'),(z,'code'),(y,'tel')): ok('sans erreur '+n,not g.er,g.er[:3])
print('BILAN',len(KO),'KO',KO)
