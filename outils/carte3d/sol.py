# le sol de la map 3D : image affinée, arbres peints effacés, puis soleil, ombres des arbres et des bâtiments, creux. Tout est calculé une fois ici
import numpy as np,cv2,json,os,sys,math
D='/home/claude/drop/site/data/'; hexa=lambda h:np.array([int(h[i:i+2],16)/255 for i in (1,3,5)]); lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
AMB={'jour':(2.35,.82,'#fff1d8',1.75,'#a9c4ea',.72),'soir':(3.75,.20,'#ffb070',2.35,'#9583c0',.8),'nuit':(2.6,.62,'#9fb8ff',.95,'#4458a0',.85)}
def affine(I):
    s=cv2.dnn_superres.DnnSuperResImpl_create(); s.readModel('/tmp/LapSRN_x2.pb'); s.setModel('lapsrn',2); O=np.zeros((4096,4096,3),np.uint8); P=cv2.copyMakeBorder(I,16,16,16,16,cv2.BORDER_REFLECT)
    for y in range(0,2048,256):
        for x in range(0,2048,256): O[y*2:y*2+512,x*2:x*2+512]=s.upsample(P[y:y+288,x:x+288])[32:544,32:544]
    f=cv2.GaussianBlur(O,(0,0),1.6); return cv2.addWeighted(O,1.45,f,-.45,0)
def bouche(I,m): # remplit les trous avec les couleurs du sol autour, du plus fin au plus large
    w=(1-m).astype(np.float32); c=I.astype(np.float32)*w[...,None]; P=[(c,w)]
    while P[-1][0].shape[0]>16: a,b=P[-1]; P.append((cv2.resize(a,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA),cv2.resize(b,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)))
    a,b=P[-1]; R=a/np.maximum(b,1e-4)[...,None]
    for a,b in P[-2::-1]: R=cv2.resize(R,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR); k=np.clip(b*1.6,0,1)[...,None]; R=R*(1-k)+a/np.maximum(b,1e-4)[...,None]*k
    return R
for k,M in (('br',1.4678),('oasis',.85)):
    if len(sys.argv)>1 and k not in sys.argv[1:]: continue
    S=4096; m=M/2; H0=np.load(f'/tmp/rel3/H_{k}.npy').astype(np.float32); H=cv2.GaussianBlur(cv2.resize(H0,(S,S),interpolation=cv2.INTER_CUBIC),(0,0),3.2); d=json.load(open(f'/tmp/decor_{k}.json')); I=affine(cv2.imread(D+k+'-ile.webp')); lab=cv2.cvtColor(I,cv2.COLOR_BGR2LAB); Lu=lab[...,0].astype(np.float32)
    # 1. on efface les arbres peints et leur ombre
    ma=np.zeros((S,S),np.uint8); om=ma.copy()
    for x,y,r,c,t in d['arbres']:
        X,Y,R=x*2,y*2,r/m; cv2.circle(ma,(int(X),int(Y)),int(R*1.12+1.5),1,-1); cv2.circle(om,(int(X+R*.28),int(Y+R*.80)),int(R*1.10+1),1,-1); cv2.circle(om,(int(X+R*.1),int(Y+R*.35)),int(R*1.12+1),1,-1)
    b0=np.zeros((S,S),np.uint8)
    for b in d['bat']: cv2.fillPoly(b0,[np.int32(np.array(b[3:]).reshape(-1,2)*2)],1)
    loc=cv2.GaussianBlur(cv2.resize(Lu,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),14); loc=cv2.resize(loc,(S,S)); eau=(lab[...,2]<112)&(lab[...,1]<124); trou=((ma>0)|((om>0)&(Lu<loc*.93)))&(b0==0); trou=cv2.dilate(trou.astype(np.uint8),np.ones((3,3),np.uint8)); trou[(b0>0)]=0; sale=trou|((om>0)&(b0==0)).astype(np.uint8)
    F=bouche(I,np.maximum(trou,0)); rng=np.random.default_rng(3); g=rng.normal(size=(S,S)).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),1.1)*2.2+cv2.GaussianBlur(g,(0,0),3.2)*4.; tx=cv2.GaussianBlur(np.abs(Lu-cv2.GaussianBlur(Lu,(0,0),3)),(0,0),20); F=F+(g*np.clip(tx,1.5,7)*.75)[...,None]
    al=cv2.GaussianBlur(trou.astype(np.float32),(0,0),1.6)[...,None]; T8=np.clip(I*(1-al)+F*al,0,255); cv2.imwrite(f'/tmp/sol_{k}.jpg',T8.astype(np.uint8))
    T=lin(T8[...,::-1].astype(np.float32)/255).astype(np.float32); gr=T@np.array([.3,.5,.2],np.float32); T=T*.9+gr[...,None]*.1
    # 2. le relief avec ce qui est posé dessus : c'est lui qui fait de l'ombre
    e=4; gx=np.roll(H,e,1)-np.roll(H,-e,1); gz=np.roll(H,e,0)-np.roll(H,-e,0); n=np.stack([gx,np.full_like(H,2*e*m),gz],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); Ob=H.copy(); Re=H.copy(); yy,xx=np.mgrid[0:S,0:S].astype(np.float32) if 0 else (None,None); solB=np.zeros((S,S),np.float32); toit=np.zeros((S,S),np.uint8)
    for b in d['bat']:
        P=np.int32(np.array(b[3:]).reshape(-1,2)*2); x,y,w,h=cv2.boundingRect(P); x,y=max(0,x),max(0,y); t=np.zeros((h+1,w+1),np.uint8); cv2.fillPoly(t,[P-[x,y]],1); s=(slice(y,y+h+1),slice(x,x+w+1)); t=t[:Ob[s].shape[0],:Ob[s].shape[1]]>0
        if not t.any(): continue
        lo,hi=H[s][t].min(),H[s][t].max(); y_=min(hi,lo+6)+b[0]; Ob[s][t]=np.maximum(Ob[s][t],y_); Re[s][t]=y_; toit[s][t]=1
    ao=np.ones_like(H); q4=lambda A:cv2.resize(A,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA)
    for s,w in ((3,.05),(9,.022),(30,.010)): ao*=np.clip(1-(cv2.resize(cv2.GaussianBlur(q4(H),(0,0),s),(S,S))-H)*w,.55,1.12)
    pied=cv2.GaussianBlur((Ob-Re>1.5).astype(np.float32),(0,0),2.6/m*.55); ao=np.clip(ao,.42,1.16)*(1-.42*np.clip(pied*1.35,0,1)); ao=np.where(toit>0,np.maximum(ao,.92),ao); tr=np.zeros((S,S),np.uint8)
    for x,y,r,c,t in d['arbres']: cv2.circle(tr,(int(x*2),int(y*2)),max(2,int(r/m*(.30 if t<2 else .8))),1,-1)
    ao*=1-.34*cv2.GaussianBlur(tr.astype(np.float32),(0,0),3.2)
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
        sa=cv2.GaussianBlur(sa,(0,0),1.5).astype(np.float32)/255; sa[toit>0]*=.0; om2*=1-sa*(.80-.26*np.clip((cv2.GaussianBlur(T.min(2),(0,0),6)-.35)/.3,0,1))
        ndl=np.clip(nt@sun,0,None); l=(lin(hexa(cs))*fs).astype(np.float32)[None,None]*(ndl*om2)[...,None]+(lin(hexa(ca))*fa).astype(np.float32)[None,None]*((.62+.38*nt[...,1])*ao)[...,None]
        c=T*l*1.25; c=c*(1+c*.2)/(1+c*.75)*.87; c=srgb(c); f=cv2.GaussianBlur(c,(0,0),2.2); c=np.clip(c+(c-f)*.35,0,1); o8=cv2.cvtColor((c*255+.5).astype(np.uint8),cv2.COLOR_RGB2BGR); cv2.imwrite(D+f'{k}-3d-{a}-hd.webp',o8,[cv2.IMWRITE_WEBP_QUALITY,76]); cv2.imwrite(D+f'{k}-3d-{a}.webp',cv2.resize(o8,(2048,2048),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80]); print(k,a,os.path.getsize(D+f'{k}-3d-{a}-hd.webp')//1024,'Ko,',os.path.getsize(D+f'{k}-3d-{a}.webp')//1024,'Ko',flush=True)
        if a=='jour': cv2.imwrite('/tmp/bake.jpg',np.hstack([o8[1640:2440,2160:2960],o8[2280:3080,1200:2000]]) if k=='br' else o8[1900:2700,2080:2880])
    json.dump(d,open(D+k+'-decor.json','w'),separators=(',',':'))
