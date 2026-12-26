# pose les objets de la map 3D : leur nom et leur place viennent des impacts relevés dans les games, la forme vient de nos modèles (objets.js)
import sys,re,json,math,collections,numpy as np,cv2; sys.path.insert(0,'/tmp/obj'); from base import *
D='/home/claude/drop/site/data/'; R_,T_,ng=charge(); print('games',dict(ng),{k:len(v) for k,v in R_.items()})
F={'br':(1.4678,lambda x,y:(x*.0068129+964.5,y*.0068129+1019)),'oasis':(.85285,lambda x,y:(y*.0117259+1018.04,-x*.0117259+1126.6))}
CAR=['c8402f','2f6fb5','e2e2de','2f3238','e0a02c','4d8f5a','7d8794','a8553a']; TOI=['d9583a','3b7fc0','e0b23a','5a9a5e']; BOI=['a97c4f','8f6a45','b58a5c']
REG=[(r'Giant_Banana','bananeG',1),(r'Mine_?Track|Track_Straight','rail',1),(r'MineCart|CartWithWheels','wagon',1),(r'Scaffold|Girders_Full','echaf',1),(r'Conveyor','tapis',1),(r'GuardRail','rambarde',1),(r'Pallets|CardboardBox','caisse',1),(r'UrbanLight','lampadaire',1),(r'IronFence|PicketFence','cloture',1),(r'Rock_\w*(Indestructible)|LargeBoulder','roc',6.4),(r'Rock\w*_Pile|Rubble_A|Rock\w*Rubble|TempleRuins_Prop_Rubble','amas',2.6),(r'(Vega|Hera|Hermes|Helios)_Cliff\w*(Large|MtnTop)','falaise',8.5),(r'(Vega|Hera|Hermes|Helios)_Cliff\w*(Medium|Med)','falaise',6.2),(r'(Vega|Hera|Hermes|Helios)_Cliff\w*(Blob)','roc',5.6),(r'(Vega|Hera|Hermes|Helios)_Cliff','falaise',4.2),(r'(Rock|Boulder)\w*Large|LargeRock','roc',3.9),(r'(Rock|Boulder)\w*(Medium|Med)|MediumRock','roc',2.6),(r'(Rock|Boulder)\w*Small|SmallRock|_Boulder|Boulder_','roc',1.6),(r'Vega_Rock|Prop_\w*Rock_\d','roc',2.6),
 (r'JoshuaTree','joshua',1.25),(r'Cactus','cactus',1.0),(r'DeadTree','mort',1.2),(r'HolidayTree','fete',1.0),(r'CandyCane','sucre',1.0),(r'dinosaur','dino',1.3),
 (r'SemiTruck_(Flatbed|Tanker|Trailer|Box)|Trailer_|Truck_Trailer','remorque',1),(r'SemiTruck','camion',1),(r'Car_RV|_RV_|Camper','campingcar',1),(r'FoodTruck','foodtruck',1),(r'(^|_)Bus(_|$)|Van_','bus',1),(r'Pickup','pickup',1),(r'^Car_|_Car_|Car_(Sedan|Taxi|Sport|Compact|KCar|Rat|Stocker|Cop)','voiture',1),(r'Tractor|Loader|Forklift','tracteur',1),(r'Boat','bateau',1),
 (r'ShippingContainer|CargoContainer','conteneur',1),(r'StorageTank|GasTank|Silo|WaterTower','cuve',1),(r'Dumpster','benne',1),(r'HardCase|TankCrate|Crate|GiftBox|Palettes','caisse',1),(r'Barrel','tonneau',1),(r'HayBale|Hay_','foin',1),
 (r'Lamp_?Post|Lightpost|Street_?La?mp|Street_?Light','lampadaire',1),(r'TelegraphPole|ElectricPole|PowerPole|TelephonePole','poteau',1),
 (r'Chain_?link|FenceMetal|Barbed','grillage',1),(r'Wood\w*_Fence|Fence_Rural|Fence_Wood|Fence_','cloture',1),(r'Railing','rambarde',1),(r'Hedge_Sphere','buisson',.8),(r'Hedge','haie',1),(r'Bush|Shrub','buisson',1.15),
 (r'Tent','tente',1),(r'Awning|Umbrella(?!_Classic|_Autumn)|Canopy','auvent',1),(r'PicnicTable|Picnic_Table|SimpleTable','table',1),(r'Bench|LoungeChair','banc',1),(r'Statue|Bust_|Grave|Tomb','statue',1),(r'Rubble','gravats',1.1),(r'Retaining_Wall|ConcreteBarrier|Jersey|LowWall','mur',1)]
REG=[(re.compile(a,re.I),b,c) for a,b,c in REG]; ARB=[(re.compile(a),b,r) for a,b,r in [(r'BlackPine|Pine|Conifer|Spruce|Fir_',3,3.4),(r'Tree_Umbrella|Umbrella_(Classic|Autumn)',4,6.2),(r'Willow|Cypress',5,4.2),(r'Banyan|StranglerFig',6,6.0),(r'Banana_Tree',7,2.6),(r'Palm',1,4.0),(r'Manzanita',0,2.4),(r'Tree|Oak|Alder|Albizia|HolmOak|Birch|Maple',0,4.0)]]; PASARB=re.compile(r'JoshuaTree|DeadTree|HolidayTree|Prop_\w*Stump|Log_|StreetTree_Grate|TreeHouse|Rubber_Tropical_Leaf',re.I)
STR=re.compile(r'Wall|Floor|Roof|Solid|Window|Door|Arch|Stair|Pillar|Column|Trim|Ceiling|Balcony|Beam|Frame|Support|BrickSimple',re.I); NONSTR=re.compile(r'Retaining|Shelf|Fence|Railing|WaterWall|Barrier|MarketStall',re.I); LONG={'grillage','cloture','rambarde','haie','mur','rail','tapis','echaf'}; hexa=lambda b:'%02x%02x%02x'%tuple(int(np.clip(v,0,255)) for v in b[::-1])
for k in ('br','oasis'):
    M,f=F[k]; I=cv2.imread(D+k+'-ile.webp'); G=cv2.GaussianBlur(I,(0,0),2.2); d=json.load(open(f'/tmp/decor_{k}.json')); rng=np.random.default_rng(4)
    # 1. le relief, recalé sur les vrais impacts au sol
    H0=np.load(f'/tmp/rel3/H_{k}.npy').astype(np.float32); P=np.array(T_[k],float); u,v=f(P[:,0],P[:,1]); ok=(u>4)&(u<2044)&(v>4)&(v<2044); u,v,z=u[ok],v[ok],P[ok,2]/100; s=H0.shape[0]/2048
    lit=lambda H,u,v:cv2.remap(H.astype(np.float32),np.float32(u*s-.5).reshape(1,-1),np.float32(v*s-.5).reshape(1,-1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
    H=H0.copy(); med=float(np.median(z-lit(H,u,v))); H+=med
    for sig in (26,13,6.5,3.2,1.7):
        r=np.clip(z-lit(H,u,v),-9,9); a=np.zeros((512,512),np.float32); w=a.copy(); i,j=np.clip((v*s).astype(int),0,511),np.clip((u*s).astype(int),0,511); np.add.at(a,(i,j),r.astype(np.float32)); np.add.at(w,(i,j),1); n=np.maximum(w,1); a,w=a/n*np.minimum(w,3),np.minimum(w,3); a=cv2.GaussianBlur(a,(0,0),sig); w=cv2.GaussianBlur(w,(0,0),sig); H+=a/(w+.10/(sig*sig*6.28)*2.2)*(w>1e-6)
    w=np.clip((H0+1.9)/2.2,0,1); w=w*w*(3-2*w); H=H0+(H-H0)*w # l'eau garde son niveau
    e=z-lit(H,u,v); print(k,'relief : décalage',round(med,2),'écart avant',np.percentile(np.abs(z-lit(H0+med,u,v)),[50,90]).round(2),'après',np.percentile(np.abs(e),[50,90]).round(2)); np.save(f'/tmp/rel3/H2_{k}.npy',H)
    sol=lambda x,y:float(lit(H,np.array([x]),np.array([y]))[0]); gh,gw=np.gradient(cv2.GaussianBlur(H,(0,0),1.2)); pente=np.hypot(gh,gw)/(2048/512*M)
    bat=[np.array(b[3:],np.float32).reshape(-1,2) for b in d['bat']]; mb=np.zeros((2048,2048),np.uint8); [cv2.fillPoly(mb,[np.int32(b)],1) for b in bat]; mb1=cv2.dilate(mb,np.ones((3,3),np.uint8))
    def bio(x,y):
        c=G[int(np.clip(y,0,2047)),int(np.clip(x,0,2047))].astype(float); b,g,r=c; return 1 if min(c)>168 or (b>150 and b>r*1.05 and min(c)>120 and k=='br') else .5 if g>r*1.02 and g>b*1.25 else .1 if r>g*1.08 and k=='oasis' else 0
    # 2. ce que chaque nom veut dire
    O=[]; A=[]; SS=[]; autres=collections.Counter()
    for n,o in R_[k].items():
        b=B(n); x,y,zz=[o[7+i]/o[0] for i in range(3)]; X,Y=f(x,y); 
        if not(2<X<2046 and 2<Y<2046): continue
        ext=((o[4]-o[1])/100,(o[5]-o[2])/100); zmin,zmax=o[3]/100,o[6]/100; g0=sol(X,Y); q=next(((fo,t) for re_,fo,t in REG if re_.search(b)),None); ar=None if PASARB.search(b) else next(((t,r) for re_,t,r in ARB if re_.search(b)),None)
        if ar and not (q and q[0] in('joshua','mort','fete')): 
            if zmin-g0<9: A.append((X,Y,ar[0],ar[1],b))
            continue
        if q: O.append([q[0],X,Y,q[1],zmin-g0,ext,b,o[0],(o[1:4],o[4:7])]); continue
        if STR.search(b) and not NONSTR.search(b): SS.append((X,Y,zmin-g0,zmax-g0,zmax,b)); continue
        autres[b]+=1
    print('non traduits',autres.most_common(25)); C=collections.Counter(); garde=[]; pris=collections.defaultdict(list)
    O.sort(key=lambda o:-o[7]); parF=collections.defaultdict(list); [parF[o[0]].append(o) for o in O]
    for fo,X,Y,t,dz,ext,b,n,bb in O:
        roc=fo in('roc','amas','falaise'); xi,yi=int(X),int(Y)
        if not roc and (dz>3.2 or dz<-3) or roc and (dz>9 or dz<-9): continue
        if not roc and mb1[yi,xi]: continue
        mini={'roc':t*.55,'falaise':t*.8,'amas':1.5,'remorque':4,'camion':3,'voiture':2.5,'pickup':2.5,'grillage':2,'cloture':2,'rambarde':2,'haie':2,'rail':2.5,'tapis':2,'echaf':2}.get(fo,.8)/M
        if any(abs(X-p[0])<mini and abs(Y-p[1])<mini for p in pris[fo]): continue
        pris[fo].append((X,Y)); h=zmax_=1; ang=0
        if fo in LONG or fo in('remorque','camion','bus','campingcar','voiture','pickup','conteneur','bateau','table','tente','foodtruck','tracteur'):
            V=sorted(((p[1]-X)**2+(p[2]-Y)**2,p) for p in parF[fo] if fo in LONG and p[2]!=Y); 
            if V and (V[0][0]**.5)*M<8.5: p=V[0][1]; ang=math.atan2(-(p[2]-Y),p[1]-X)
            elif max(ext)>2.2 and min(ext)<max(ext)*.45: # allongé dans l'axe du jeu
                gx=ext[0]>ext[1]; a_,b_=f(0,0),f(1000 if gx else 0,0 if gx else 1000); ang=math.atan2(-(b_[1]-a_[1]),b_[0]-a_[0])
            else: ang=[0,math.pi/2][int(X*7+Y*3)%2] if fo not in LONG else [0,math.pi/2][ext[1]>ext[0]]
            q=round(ang/(math.pi/2))*(math.pi/2); ang=q if abs(ang-q)<.35 or fo in LONG and abs(ang-q)<.5 else ang
        elif fo=='falaise': g_=(gw[min(511,int(Y*s)),min(511,int(X*s))],gh[min(511,int(Y*s)),min(511,int(X*s))]); ang=math.atan2(-g_[0],-g_[1])
        else: ang=(X*12.9898+Y*78.233)%6.283
        B_=bio(X,Y); H_=int(X*31+Y*17); c={'roc':None,'amas':None,'falaise':None}.get(fo,0)
        if roc: base=np.array([0xb5,0x86,0x5e] if k=='oasis' else [0x93,0x8d,0x99],float)*(1+rng.uniform(-.09,.09)); c=hexa(base[::-1])
        elif fo in('voiture','pickup','camion','bus','campingcar','foodtruck','bateau','conteneur','remorque','benne','cuve'): c=CAR[H_%len(CAR)]
        elif fo in('caisse','tonneau','cloture','table','banc'): c=BOI[H_%3]
        elif fo in('haie','buisson'): c='4f8a3a' if k=='br' else '7f9048'
        elif fo in('tente','auvent'): c=TOI[H_%4]
        elif fo=='tracteur': c='e0a02c' if 'Loader' in b or 'Forklift' in b else '4d8f5a'
        elif fo in('statue','gravats','mur'): c='b9b2a6'
        elif fo in('echaf','tapis'): c='d8a83c' if H_%2 else '8f98a6'
        elif fo=='rambarde': c='d8b13c' if 'IND' in b or 'Catwalk' in b else 'c9cbd0'
        elif fo=='dino': c='6fa05a'
        elif fo=='joshua': c='7d9a4a'
        else: c='ffffff'
        nom=fo if fo!='roc' else 'roc'+str(H_%3); tt=t*(1+rng.uniform(-.12,.16) if roc else 1); garde.append([nom,round(X,1),round(Y,1),round(tt,2),round(ang,2),c,round(1+rng.uniform(-.1,.2),2) if roc else 1,0,B_]); C[fo]+=1
    # 3. les parois raides : de la roche là où le relief est à pic
    im=0
    for j in range(3,509,2):
        for i in range(3,509,2):
            if pente[j,i]<.95 or H[j,i]<1: continue
            X,Y=(i+.5+rng.uniform(-.7,.7))/s,(j+.5+rng.uniform(-.7,.7))/s
            if mb1[int(Y),int(X)] or any((X-p[0])**2+(Y-p[1])**2<(15/M)**2 for p in pris['falaise']) : continue
            pris['falaise'].append((X,Y)); c=G[int(Y),int(X)].astype(float); gr=c.mean(); base=np.array([0xb5,0x86,0x5e] if k=='oasis' else [0x93,0x8d,0x99],float)[::-1]; c=base*.75+np.clip(c,40,190)*.25; garde.append(['falaise',round(X,1),round(Y,1),round(float(rng.uniform(5.6,8.6)),2),round(math.atan2(-gw[j,i],-gh[j,i]),2),hexa(c),round(float(rng.uniform(.8,1.25)),2),0,bio(X,Y)]); im+=1
    # 4. les arbres : leur vraie espèce, et ceux que l'image ne montrait pas
    L=d['arbres']; xy=np.array([[a[0],a[1]] for a in L]); vus=np.zeros(len(L),bool); esp=collections.Counter(); neufs=[]; conn=[]
    retire=set()
    for fo,x,y,*_ in garde:
        if fo in('joshua','cactus','mort','fete'):
            q=np.hypot(*(xy-[x,y]).T); 
            for i in np.where(q*M<3.6)[0]: retire.add(int(i))
    for X,Y,t,r,b in A:
        q=np.hypot(*(xy-[X,Y]).T); i=int(q.argmin())
        if q[i]*M<max(2.6,L[i][2]*.85) and not vus[i] and i not in retire: vus[i]=1; L[i][4]=t; esp[t]+=1; conn.append((L[i][0],L[i][1],t,L[i][3])); continue
        if q[i]*M<1.6 or any((X-p[0])**2+(Y-p[1])**2<(2.2/M)**2 for p in neufs): continue
        if mb[int(Y),int(X)]: continue
        n=bio(X,Y)==1; j=[z for z in conn if z[2]==t and (z[0]-X)**2+(z[1]-Y)**2<(160/M)**2]; co='e9eff6' if n else {3:'2f6b40',4:'4f8c33',5:'5f8f42',6:'4a7f35',7:'63a53a',1:'63a53a',0:'58a030'}[t]
        if not n and 'Autumn' in b: co=['e0a021','d8871f','e6b52a'][int(X)%3]
        neufs.append([round(X,1),round(Y,1),round(r*float(rng.uniform(.72,1.0)),2),co,t]); esp[t]+=1
    rgb=lambda h:np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
    if conn:
        CX=np.array([[c[0],c[1]] for c in conn]); CC=np.array([rgb(c[3]) for c in conn])
        for i,a in enumerate(L):
            if vus[i] or a[4]!=0: continue
            q=np.hypot(*(CX-xy[i]).T)*M; w=np.exp(-(np.linalg.norm(CC-rgb(a[3]),axis=1)/38)**2)/(q+12)**1.5; w[q>420]=0
            if w.sum()<1e-7: continue
            v_=collections.defaultdict(float); [v_.__setitem__(c[2],v_[c[2]]+p) for c,p in zip(conn,w)]; T=sorted(v_.items()); u_=((i*7919)%997)/997*sum(p for _,p in T)
            for t,p in T:
                u_-=p
                if u_<=0: a[4]=t; break
    for a in L:
        lo,hi={0:(1.2,8),1:(2.5,5.5),2:(.5,3),3:(1.5,4.3),4:(3.2,7.5),5:(2.4,6),6:(3.4,8),7:(1.6,3)}[a[4]]; a[2]=round(float(np.clip(a[2],lo,hi)),2)
    d['arbres']=[a for i,a in enumerate(L) if i not in retire]+neufs
    # 5. les bâtiments : hauteur mesurée sur les murs touchés, et ceux qui manquaient
    S_=np.array([[q[0],q[1],q[3]] for q in SS]); mieux=0
    for b,p in zip(d['bat'],bat):
        c=np.array([cv2.pointPolygonTest(p,(float(x),float(y)),True) for x,y,_ in S_])*M; ok=c>-1.6
        if ok.sum()>=4: h=float(np.percentile(S_[ok,2],92))+.7; h=min(48,h); 
        else: continue
        if h>b[0]*1.12 or (ok.sum()>14 and h<b[0]*.7): b[0]=round(max(3.2,h),1); mieux+=1
    lib=[q for q in SS if cv2.countNonZero(mb[max(0,int(q[1])-2):int(q[1])+3,max(0,int(q[0])-2):int(q[0])+3])==0 and q[2]>-2.5]; par=list(range(len(lib)))
    def ra(i):
        while par[i]!=i: par[i]=par[par[i]]; i=par[i]
        return i
    XY=np.array([[q[0],q[1]] for q in lib]) if lib else np.zeros((0,2))
    for i in range(len(lib)):
        for j in np.where(np.hypot(*(XY[i+1:]-XY[i]).T)*M<6.2)[0]: par[ra(i)]=ra(i+1+int(j))
    Gp=collections.defaultdict(list); [Gp[ra(i)].append(i) for i in range(len(lib))]; nb=0; ajout=[]
    for g in Gp.values():
        mu=[i for i in g if re.search('Wall|Solid|Window|Door|Roof|BrickSimple',lib[i][5],re.I)]
        if len(g)<6 or len(mu)<4: continue
        q0,q1=np.percentile(XY[g],[4,96],axis=0); (cx,cy),(w,h_),an=(q0+q1)/2,(q1-q0),0; w,h_=w*M,h_*M; aire=max(w,2)*max(h_,2)
        if min(w,h_)<3.4 or max(w,h_)>46 or aire/len(g)>34: continue
        t=float(np.percentile([lib[i][3] for i in g],92))+.5; bas=float(np.percentile([lib[i][2] for i in g],10))
        if t<2.4 or bas>5: continue
        bx=cv2.boxPoints(((float(cx),float(cy)),((w+.8)/M,(h_+.8)/M),an)); c=G[int(np.clip(cy,0,2047)),int(np.clip(cx,0,2047))]; ajout.append([round(min(t,40),1),hexa(c),-1]+[round(float(v),1) for v in bx.ravel()]); nb+=1
    # le style de chaque bâtiment, d'après le nom des murs touchés ; sans indice, celui du voisin le plus proche
    STY=[(r'Barn|Farm|Stable|Silo',2),(r'Factory|Industrial|Warehouse|IND_|Metal|Rust|Container|Corrugat|Hangar|Blockout_\w*Metal',4),(r'Pueblo|Adobe|Temple|Ruin|Ancients|Sanctum|Palace|Castle|Stone',3),(r'Rural|Suburban|House|Cabin|WoodM|Wood|Boardwalk|Log|Winterfest|Cozy|Chalet|Coastal|Banana|Slurp',1),(r'Modern|Glass|StoreFront|Neo_|Business|Commerce|Museum|Explorer|NeonCity|Popcorn|Office|Sigma',5),(r'Brick|City|AlleyTown|GreenTown|DarkVillage|Urban',0)]; STY=[(re.compile(a,re.I),b) for a,b in STY]
    tous=d['bat']+ajout; ctr=np.array([np.array(b[3:]).reshape(-1,2).mean(0) for b in tous]); vt=[collections.Counter() for _ in tous]
    for X,Y,_,_,_,b in SS:
        q=next((t for re_,t in STY if re_.search(b)),None)
        if q is None: continue
        for i in np.argsort(np.hypot(*(ctr-[X,Y]).T))[:4]:
            if cv2.pointPolygonTest(np.float32(tous[i][3:]).reshape(-1,2),(float(X),float(Y)),True)*M>-2.5: vt[i][q]+=1; break
    sty=[v.most_common(1)[0][0] if v else None for v in vt]; cs=collections.Counter(s_ for s_ in sty if s_ is not None); conn=[i for i,s_ in enumerate(sty) if s_ is not None]
    toits=0
    for i,b in enumerate(tous):
        s_=sty[i] if sty[i] is not None else sty[conn[int(np.hypot(*(ctr[conn]-ctr[i]).T).argmin())]] if conn else 0
        P=np.float32(b[3:]).reshape(-1,2); pi=int(b[2]); aire=abs(cv2.contourArea(P))*M*M
        if pi<0 and s_ in(1,2) and len(P)==4 and b[0]<11 and aire<420: pi=0
        b[2]=(s_+1)*10+pi+1; hs=lit(H,P[:,0],P[:,1]); base=min(hs.max(),hs.min()+6); y=base+b[0]
        if pi>=0:
            if s_==1 and aire>50: q=P.mean(0)*.55+P[i%len(P)]*.45; garde.append(['cheminee',round(float(q[0]),1),round(float(q[1]),1),1,0,'a5644a',1,round(float(y-sol(*q)-1.2),1),0]); toits+=1
            continue
        n=int(min(7,aire/75)); x0,y0,w_,h__=cv2.boundingRect(P); mis=[]
        for _ in range(n*6):
            if len(mis)>=n: break
            q=(x0+rng.uniform(0,w_),y0+rng.uniform(0,h__)); g_=2.6 if len(mis) else 3.4
            if cv2.pointPolygonTest(P,(float(q[0]),float(q[1])),True)*M<g_ or any(np.hypot(q[0]-a,q[1]-c)*M<4.6 for a,c in mis): continue
            fo='edicule' if not mis and aire>170 else ['clim','clim','verriere','bouche'][int(rng.integers(4))]; mis.append(q); garde.append([fo,round(q[0],1),round(q[1],1),1,0,b[1] if fo=='edicule' else 'ffffff',1,round(float(y-sol(*q)),1),0]); toits+=1
    print('styles',dict(cs),'équipements de toit',toits)
    d['bat']=tous; d['obj']=garde; print(k,'objets',sum(C.values()),dict(C),'| parois',im,'| arbres',len(d['arbres']),'dont nouveaux',len(neufs),'espèces sûres',dict(esp),'| hauteurs revues',mieux,'bâtiments ajoutés',nb)
    json.dump(d,open(f'/tmp/decor2_{k}.json','w'),separators=(',',':')); v=np.clip(np.round((H+100)*100),0,65535).astype(int); im_=np.zeros((512,512,3),np.uint8); im_[...,2]=v>>8; im_[...,1]=v&255; im_[...,0]=0; cv2.imwrite(f'/tmp/rel3/{k}-3d.png',im_)
    # contrôle à l'œil
    V=cv2.resize(I,(4096,4096),interpolation=cv2.INTER_CUBIC); col={'roc':(255,0,255),'falaise':(120,0,160),'amas':(200,100,255),'voiture':(0,0,255),'grillage':(255,255,0),'cloture':(0,160,255)}
    for o in garde: cv2.circle(V,(int(o[1]*2),int(o[2]*2)),max(3,int(o[3]*2/M)) if o[0][:3] in('roc','fal') else 4,col.get(re.sub(r'\d','',o[0]),(255,255,255)),2)
    for b in ajout: cv2.polylines(V,[np.int32(np.array(b[3:]).reshape(-1,2)*2)],True,(0,255,255),2)
    cv2.imwrite(f'/tmp/pose_{k}.jpg',V)
