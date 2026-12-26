# 3e étape : la lumière (soleil et creux) et les images à envoyer. Reprend l'éclairage de sol.py sur le nouveau relief
import numpy as np,cv2,json,os,sys,math; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import lieux as LX
D='/home/claude/drop/site/data/'; hexa=lambda h:np.array([int(h[i:i+2],16)/255 for i in (1,3,5)]); lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
AMB={'jour':(2.35,.82,'#fff1d8',1.75,'#a9c4ea',.72),'soir':(3.75,.20,'#ffb070',2.35,'#9583c0',.8),'nuit':(2.6,.62,'#9fb8ff',.95,'#4458a0',.85)}
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s); W8=lambda n,a,q:cv2.imwrite(D+n,np.uint8(np.clip(a,0,1)*255+.5),[cv2.IMWRITE_WEBP_QUALITY,q]); ad=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def creux(c,w): # moyenne des couleurs là où la matière est présente, étalée partout ailleurs
    P=[(c*w[...,None],w)]
    while P[-1][0].shape[0]>8: a,b=P[-1]; P.append((cv2.resize(a,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA),cv2.resize(b,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)))
    a,b=P[-1]; R=a/np.maximum(b,1e-4)[...,None]
    for a,b in P[-2::-1]: R=cv2.resize(R,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR); k=np.clip(b*1.4,0,1)[...,None]; R=R*(1-k)+a/np.maximum(b,1e-4)[...,None]*k
    return R
PAL={'neige':(.93,.95,1.0),'sable':(.95,.84,.70),'terre':(.66,.42,.22),'roche':(.60,.565,.55),'dalle':(.66,.645,.63),'route':(.30,.275,.28)}
PALO=dict(PAL,sable=(.92,.72,.45),roche=(.70,.42,.24),route=(.37,.32,.35),dalle=(.70,.68,.68))
for k,M in (('br',1.4678),('oasis',.85285)):
    if len(sys.argv)>1 and k not in sys.argv[1:]: continue
    S=4096; m=M/2; Z={n:v.astype(np.float32) for n,v in np.load(f'/tmp/ter/{k}-mat.npz').items()}; R_=np.load(f'/tmp/ter/{k}-rel.npz'); Hs=R_['H'].copy(); Wn=R_['W']; e1=cv2.resize(Z['eau'],(1024,1024),interpolation=cv2.INTER_AREA); pr=cv2.dilate((e1>.5).astype(np.uint8),np.ones((5,5),np.uint8))>0; Hs=np.where((e1>.5)|(pr&(Hs<Wn)),Wn,Hs).astype(np.float32); Hs=LX.relief(Hs) if k=='br' else Hs; np.save(f'/tmp/ter/{k}-S.npy',Hs)
    v=np.uint16(np.clip((Hs+100)*100+.5,0,65535)); cv2.imwrite(D+f'{k}-3d.png',cv2.merge([np.zeros_like(v,np.uint8),(v&255).astype(np.uint8),(v>>8).astype(np.uint8)]),[cv2.IMWRITE_PNG_COMPRESSION,9])
    H=cv2.resize(Hs,(S,S),interpolation=cv2.INTER_CUBIC); d=json.load(open(f'/tmp/decor2_{k}.json')); P_=PAL if k=='br' else PALO
    if k=='br': LX.menage(d); LX.matieres(Z); LX.arbres(d)
    for q in d['arbres']: # palmiers et sapins : l'image donne la couleur du sable autour, on leur rend leur vert
        c=np.array([int(q[3][i:i+2],16) for i in(0,2,4)],float)
        if q[4] in(1,3,7) and c.min()<150 and c[0]>c[1]*.80: v=np.array([96,142,44] if q[4]!=3 else [58,108,48],float)*(.85+.3*((q[0]*7.3+q[1]*3.1)%1)); c=c*.15+v*.85; q[3]='%02x%02x%02x'%tuple(int(x) for x in np.clip(c,0,255))
    d['obj']=[q for q in d['obj'] if q[0]!='falaise'] # les parois sont maintenant dans le relief
    for q in d['obj']:
        if q[0][:3]=='roc' or q[0]=='amas': c=np.array([int(q[5][i:i+2],16) for i in(0,2,4)],float); q[5]='%02x%02x%02x'%tuple(int(v) for v in np.clip(c*.30+np.array(P_['roche'])*255*.78,0,255))
    # sur la montagne et les parois, c'est la pente qui décide entre neige, herbe et roche
    pt,mo,fa=[cv2.resize(R_[n],(2048,2048),interpolation=cv2.INTER_LINEAR) for n in('pente','mont','fal')]; rg=np.random.default_rng(4); bz=G(rg.normal(size=(2048,2048)),2.5)*1.3+G(rg.normal(size=(2048,2048)),7)*3.; veut=ad(.62,.86,pt+bz*.16); ks=np.clip(mo*1.6,0,1); ro=Z['roche']*(1-ks)+veut*ks; ro=np.maximum(ro,ad(.85,1.25,pt+bz*.1)*(1-Z['dalle'])); ro=np.where((mo<.2)&(pt<.10),ro*.35,ro)
    cp=np.clip((G(Z['jaune'],1.2)+Z['rouge'])*1.5,0,1); [Z.__setitem__(n,Z[n]*(1-cp)) for n in('terre','herbe','sable','dalle')]; Z['jaune']=cp*(Z['rouge']<=Z['jaune']); Z['rouge']=cp-Z['jaune']
    ro=ro*(1-cp); seche=np.maximum(1-ro,1e-3); tot=sum(Z[n] for n in('neige','sable','terre','rouge','jaune','dalle','herbe'))+1e-3; ma={n:Z[n]/tot*seche for n in('neige','sable','terre','rouge','jaune','dalle','herbe')}; ma['roche']=ro
    if k=='br': nn=ks*seche*ad(40,75,cv2.resize(Hs,(2048,2048))); [ma.__setitem__(n,ma[n]*(1-nn)) for n in ma if n!='roche']; ma['neige']+=nn
    e=Z['eau']; di=cv2.distanceTransform((e>.5).astype(np.uint8),cv2.DIST_L2,5)-cv2.distanceTransform((e<=.5).astype(np.uint8),cv2.DIST_L2,5); sd=G(di,1.3)*M
    ax=np.load(f'/tmp/ter/{k}-axes.npy',allow_pickle=True); tr=np.full((4096,4096),255,np.uint8); [cv2.polylines(tr,[np.int32((np.array(a,float)+.5)*2*16)],False,0,1,cv2.LINE_8,4) for a in ax]; da=cv2.distanceTransform(tr,cv2.DIST_L2,5)*m; da=cv2.resize(G(da,1.),(2048,2048),interpolation=cv2.INTER_AREA); larg=3.9 if k=='br' else 4.3; rv=1-np.clip(da/(larg*2),0,1) # 1 sur l'axe, .5 au bord, 0 au-delà
    if k=='oasis': rm=Z['route']>.5; loin_=da>larg*1.5; dm=G(cv2.distanceTransform(rm.astype(np.uint8),cv2.DIST_L2,5)-cv2.distanceTransform((~rm).astype(np.uint8),cv2.DIST_L2,5),1)*M; rv=np.maximum(rv,np.clip(.5+np.minimum(dm,.0+dm)/(larg*2),0,.68))
    I=cv2.imread(D+k+'-ile.webp'); T8=cv2.resize(cv2.imread(f'/tmp/sol_{k}.jpg'),(2048,2048),interpolation=cv2.INTER_AREA).astype(np.float32); gz=cv2.erode((ma['herbe']>.75).astype(np.uint8),np.ones((3,3),np.uint8)).astype(np.float32); tg=G(creux(T8,gz),7); tg=tg*np.float32([.55,1.,.93])+np.float32([0,4,0]); tg=LX.herbe(tg) if k=='br' else tg # l'herbe du jeu : plus franche, presque sans bleu
    ch=np.clip((ma['jaune']+ma['rouge'])*1.6,0,1)[...,None]; I=I; Ib=cv2.bilateralFilter(I,9,40,6).astype(np.float32); cJ=cv2.cvtColor((Ib/255),cv2.COLOR_BGR2LAB); Ib=Ib*(1-.24*(Z['rouge']>.4)[...,None]); tc=creux(Ib,((ma['jaune']+ma['rouge'])>.6).astype(np.float32)*(cJ[...,2]>26)*(cJ[...,0]>15)); eI=creux(I.astype(np.float32),cv2.erode((e>.5).astype(np.uint8),np.ones((7,7),np.uint8)).astype(np.float32)*(I.max(2)<246)*(((np.ptp(I,axis=2)>95)&(cv2.cvtColor(I,cv2.COLOR_BGR2LAB)[...,2]<118)) if k=='br' else (I.max(2)<175))); eI=G(eI,5)
    if k=='br': X_,Y_=np.meshgrid(np.arange(2048.),np.arange(2048.)); lar=(ad(1130,1330,X_)*ad(-1,-1.2,cv2.resize(Hs,(2048,2048)))+ad(10,40,cv2.distanceTransform((e>.5).astype(np.uint8),cv2.DIST_L2,5))*ad(60,0,Y_)).clip(0,1)[...,None]; pf=np.exp(-cv2.distanceTransform((e>.5).astype(np.uint8),cv2.DIST_L2,5)/26)[...,None]; eI=eI*(1-lar)+lar*(np.float32([150,96,14])*(1-pf)+np.float32([190,175,40])*pf)
    tin=tg*(1-ch)+tc*ch; w=np.clip((e-.3)/.4,0,1)[...,None]; tin=tin*(1-w)+eI*w; t1=np.uint8(np.clip(cv2.resize(tin,(1024,1024),interpolation=cv2.INTER_AREA),0,255)); cv2.imwrite(D+f'{k}-teinte.webp',t1,[cv2.IMWRITE_WEBP_QUALITY,90])
    c8=lambda a:np.uint8(np.clip(a,0,1)*255+.5); cv2.imwrite(D+f'{k}-sol1.webp',cv2.merge([c8(ma['terre']),c8(ma['sable']),c8(ma['neige'])]),[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite(D+f'{k}-sol2.webp',cv2.merge([c8(ma['jaune']+ma['rouge']),c8(ma['dalle']),c8(ma['roche'])]),[cv2.IMWRITE_WEBP_QUALITY,86]); W8(f'{k}-bord.webp',np.hstack([np.clip(.5+sd/24,0,1),rv]),90)
    # l'image à plat, pour les téléphones, les PC sans carte graphique et les toits
    up=lambda a:cv2.resize(a.astype(np.float32),(S,S),interpolation=cv2.INTER_CUBIC); A=np.zeros((S,S,3),np.float32); den=np.full((S,S),1e-4,np.float32); bz4=up(bz)
    for n in ('herbe','neige','sable','terre','roche','dalle','champ'):
        wn=np.clip(up(ma['jaune']+ma['rouge'] if n=='champ' else ma[n])+bz4*.05,0,1)**5; col=up(tin)[...,::-1]/255 if n in('herbe','champ') else np.float32(P_[n]); A+=wn[...,None]*col; den+=wn
    A/=den[...,None]; gn=G(rg.normal(size=(S,S)),1.4)*.10+G(rg.normal(size=(S//4,S//4)),3).repeat(4,0).repeat(4,1)*.35; A*=1+np.clip(gn,-.2,.2)[...,None]*(1-.5*up(ma['neige'])[...,None]); r4=up(rv); rr=ad(.47,.53,r4)[...,None]; lj=(ad(.555,.575,r4)*(1-ad(.60,.62,r4)))[...,None]; rc=np.float32(P_['route'])*(1-lj*.8)+np.float32((.80,.66,.22))*lj*.8; A=A*(1-rr)+rc*rr; s4=up(sd); ee=ad(-.35,.35,s4)[...,None]; ec=(ad(-.3,.2,s4)*(1-ad(.7,2.2,s4+bz4*1.5)))[...,None]; A=A*(1-ee)+up(tin)[...,::-1]/255*ee; A=A*(1-ec*.55)+ec*.55*np.float32((.86,.96,.98))
    # les toits : la couleur dominante de l'image, posée proprement, avec juste un peu des nuances d'origine
    toitI=cv2.GaussianBlur(cv2.resize(I,(S,S),interpolation=cv2.INTER_CUBIC),(0,0),2.2)[...,::-1].astype(np.float32)/255; bt=np.zeros((S,S),np.uint8)
    for b in d['bat']:
        P=np.int32(np.array(b[3:]).reshape(-1,2)*2); x,y,w_,h_=cv2.boundingRect(P); x,y=max(0,x-2),max(0,y-2); sl=(slice(y,y+h_+4),slice(x,x+w_+4)); mk=np.zeros((h_+4,w_+4),np.uint8); cv2.fillPoly(mk,[P-[x,y]],1); mk=mk[:toitI[sl].shape[0],:toitI[sl].shape[1]]; q=toitI[sl]; md=np.median(q[mk>0],0) if mk.any() else np.float32([.6]*3); gq=float(md.mean()); md=md*.8+gq*.2; md=md*np.clip(.34/max(gq,.05),1,1.9); q[:]=np.where(cv2.dilate(mk,np.ones((5,5),np.uint8))[...,None]>0,md+(np.clip(q,md-.14,md+.14)-md)*.42,q); bt[sl]|=mk
    A=np.where(cv2.dilate(bt,np.ones((3,3),np.uint8))[...,None]>0,toitI,A); T=lin(np.clip(A,0,1)).astype(np.float32); toitI=A=None
    # 2. le relief avec ce qui est posé dessus : c'est lui qui fait de l'ombre
    e=4; gx=np.roll(H,e,1)-np.roll(H,-e,1); gz=np.roll(H,e,0)-np.roll(H,-e,0); n=np.stack([gx,np.full_like(H,2*e*m),gz],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); Ob=H.copy(); Re=H.copy(); yy,xx=np.mgrid[0:S,0:S].astype(np.float32) if 0 else (None,None); solB=np.zeros((S,S),np.float32); toit=np.zeros((S,S),np.uint8)
    for b in d['bat']:
        P=np.int32(np.array(b[3:]).reshape(-1,2)*2); x,y,w,h=cv2.boundingRect(P); x,y=max(0,x),max(0,y); t=np.zeros((h+1,w+1),np.uint8); cv2.fillPoly(t,[P-[x,y]],1); s=(slice(y,y+h+1),slice(x,x+w+1)); t=t[:Ob[s].shape[0],:Ob[s].shape[1]]>0
        if not t.any(): continue
        lo,hi=H[s][t].min(),H[s][t].max(); y_=min(hi,lo+6)+b[0]; Ob[s][t]=np.maximum(Ob[s][t],y_); Re[s][t]=y_; toit[s][t]=1
    if k=='br':
        for P,h_ in LX.volumes(S): t=np.zeros((S,S),np.uint8); cv2.fillPoly(t,[P],1); t=t>0; Ob[t]=np.maximum(Ob[t],h_); Re[t]=h_; toit[t]=1
    ao=np.ones_like(H); q4=lambda A:cv2.resize(A,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA)
    for s,w in ((3,.05),(9,.022),(30,.010)): ao*=np.clip(1-(cv2.resize(cv2.GaussianBlur(q4(H),(0,0),s),(S,S))-H)*w,.55,1.12)
    pied=cv2.GaussianBlur((Ob-Re>1.5).astype(np.float32),(0,0),2.6/m*.55); ao=np.clip(ao,.42,1.16)*(1-.42*np.clip(pied*1.35,0,1)); ao=np.where(toit>0,np.maximum(ao,.92),ao); tr=np.zeros((S,S),np.uint8)
    for x,y,r,c,t in d['arbres']: cv2.circle(tr,(int(x*2),int(y*2)),max(2,int(r/m*(.30 if t<2 else .8))),1,-1)
    ao*=1-.34*cv2.GaussianBlur(tr.astype(np.float32),(0,0),3.2)
    # les objets : emprise au sol et hauteur, pour leur ombre et le contact avec le sol
    DIM={'voiture':(4.6,1.9,1.4),'pickup':(5.2,2,1.7),'camion':(6,2.4,2.9),'remorque':(11.6,2.5,3.8),'campingcar':(7.2,2.4,3),'bus':(9,2.45,3),'tracteur':(4,2,2.3),'bateau':(5.8,2,1),'conteneur':(6,2.44,2.6),'foodtruck':(5.8,2.2,2.8),'caisse':(1.3,1.3,1.25),'tonneau':(.8,.8,1),'tente':(3.6,4.2,1.7),'auvent':(3.5,3.5,2.6),'cuve':(3.2,3.2,5),'benne':(2.2,1.3,1.3),'haie':(5,1.1,1.2),'buisson':(2.3,2.3,1.1),'statue':(1.4,1.4,3),'foin':(1.4,1.4,1.4),'fete':(4,4,5.5),'mur':(5,.4,2.4),'joshua':(2.4,2.4,4),'cactus':(.8,.8,3),'cloture':(5,.16,1.1),'lampadaire':(.2,.2,5.8),'poteau':(.25,.25,8.6),'gravats':(2,1.8,.6),'dino':(5,1.9,2.9),'table':(1.9,1.6,.75),'banc':(1.7,.5,.9),'sucre':(.6,.3,2.9),'mort':(1.6,1.6,4),'wagon':(1.8,1.1,1.3),'echaf':(4.9,1.6,3.6),'tapis':(5,1.6,1),'bananeG':(4.6,1.2,1.8)}
    EM=[]
    for q in d.get('obj',[]):
        fo,x,y,t,a=q[0],q[1]*2,q[2]*2,q[3],q[4]; roc=fo[:3] in('roc','fal','ama')
        if roc: L_,W_,h_=(2.1*t,.8*t,.95*t*q[6]) if fo=='falaise' else (1.65*t,1.6*t,.66*t*q[6]) if fo!='amas' else (1.5*t,1.4*t,.32*t)
        elif fo in DIM: L_,W_,h_=[v*t for v in DIM[fo]]
        else: continue
        n_=10 if roc or fo in('cuve','buisson','statue','joshua','fete','mort') else 4; an_=[i*2*math.pi/n_+(0 if n_>4 else math.pi/4) for i in range(n_)]; k_=1 if n_>4 else math.sqrt(2); ca_,sa_=math.cos(a),math.sin(a); Pq=[(math.cos(v)*L_/2*k_/m,math.sin(v)*W_/2*k_/m) for v in an_]; EM.append((np.array([[x+u*ca_+v*sa_,y-u*sa_+v*ca_] for u,v in Pq]),h_,.62 if roc else .35 if fo in('fete','joshua','mort') else 1,.7 if fo in('joshua','mort','cloture') else 1))
    ct=np.zeros((S,S),np.uint8)
    for P,h_,_,_ in EM: cv2.fillConvexPoly(ct,np.int32(P*16),255,cv2.LINE_AA,4)
    ao*=1-.40*np.clip(cv2.GaussianBlur(ct.astype(np.float32)/255,(0,0),2.4)*1.3,0,1)
    nt=n.copy(); nt[toit>0]=[0,1,0]
    for a,(az,el,cs,fs,ca,fa) in AMB.items():
        sun=np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)],np.float32); h=np.hypot(sun[0],sun[2]); dx,dz=sun[0]/h,sun[2]/h; ta=sun[1]/h; z=np.zeros_like(H); d_=1.6
        while d_<900 and ta*d_<270:
            o=Ob if ta*d_<46 else H; q=cv2.warpAffine(o,np.float32([[1,0,-dx*d_/m],[0,1,-dz*d_/m]]),(S,S),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); z=np.maximum(z,(q-(Re+.5+ta*d_))/(.8+d_*.035)); d_*=1.075
        om2=1-np.clip(z,0,1)**2*(3-2*np.clip(z,0,1)); om2=cv2.GaussianBlur(om2,(0,0),1.3);
        # l'ombre d'un arbre : celle de son feuillage, décalée et étirée par le soleil, plus le trait du tronc
        sa=np.zeros((S,S),np.uint8); an=math.degrees(math.atan2(dz,dx)); et=min(2.3,1/math.sin(el)); sh=4
        for x,y,r,c,t in d['arbres']:
            R=r/m; hc=(1.42 if t==0 else 1.72 if t==1 else .45)*R; k_=min(hc/ta,3.6*R); X,Y=x*2-dx*k_,y*2-dz*k_; p=lambda v:int(round(v*16))
            if t<2: cv2.line(sa,(p(x*2),p(y*2)),(p(X),p(Y)),150,max(1,int(R*.16)),cv2.LINE_AA,sh)
            if t==1:
                for q in range(9): w=q*2*math.pi/9; cv2.ellipse(sa,(p(X+math.cos(w)*R*.5),p(Y+math.sin(w)*R*.5)),(p(R*.52),p(R*.13)),math.degrees(w),0,360,205,-1,cv2.LINE_AA,sh)
            else:
                for u,v_,w in ((0,0,.80),(.42,.18,.48),(-.38,-.26,.46),(-.16,.44,.42),(.2,-.42,.42)): cv2.ellipse(sa,(p(X+(u*dx*et-v_*dz)*R),p(Y+(u*dz*et+v_*dx)*R)),(p(R*w*et),p(R*w)),an,0,360,205,-1,cv2.LINE_AA,sh)
        for P,h_,red,fo_ in EM:
            c_=P.mean(0); T_=(P-c_)*red+c_-np.array([dx,dz])*min(h_/ta,h_*4.2)/m; cv2.fillConvexPoly(sa,np.int32(cv2.convexHull(np.float32(np.vstack([P,T_])))[:,0]*16),int(215*fo_),cv2.LINE_AA,4)
        sa=cv2.GaussianBlur(sa,(0,0),1.5).astype(np.float32)/255; sa[toit>0]*=.0; om2*=1-sa*(.80-.26*np.clip((cv2.GaussianBlur(T.min(2),(0,0),6)-.35)/.3,0,1))
        ndl=np.clip(nt@sun,0,None); SO=(ndl*om2).astype(np.float32); l=(lin(hexa(cs))*fs).astype(np.float32)[None,None]*(ndl*om2)[...,None]+(lin(hexa(ca))*fa).astype(np.float32)[None,None]*((.62+.38*nt[...,1])*ao)[...,None]
        W8(f'{k}-soleil-{a}.webp',cv2.GaussianBlur(SO,(0,0),.6),76)
        c=T*l*1.25; c=c*(1+c*.2)/(1+c*.75)*.87; c=np.clip(srgb(c),0,1); o8=cv2.cvtColor((c*255+.5).astype(np.uint8),cv2.COLOR_RGB2BGR); cv2.imwrite(D+f'{k}-3d-{a}-hd.webp',o8,[cv2.IMWRITE_WEBP_QUALITY,74]); cv2.imwrite(D+f'{k}-3d-{a}.webp',cv2.resize(o8,(2048,2048),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80]); print(k,a,[os.path.getsize(D+f'{k}-{n}.webp')//1024 for n in(f'3d-{a}-hd',f'3d-{a}',f'soleil-{a}')],flush=True)
    W8(f'{k}-creux.webp',cv2.resize(ao*(.62+.38*nt[...,1])/1.2,(2048,2048),interpolation=cv2.INTER_AREA),82); print([(n,os.path.getsize(D+f'{k}-{n}')//1024) for n in('sol1.webp','sol2.webp','bord.webp','teinte.webp','creux.webp','3d.png')])
    json.dump(d,open(D+k+'-decor.json','w'),separators=(',',':'))
