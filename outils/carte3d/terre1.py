# 1re étape : quelle matière où. Résultat : /tmp/ter/{k}-mat.npz (masques 2048, 0 à 1)
import numpy as np,cv2,json,sys,math
from skimage.graph import route_through_array
sys.path.insert(0,'/home/claude/drop/tri/decor'); import routes
D='/home/claude/drop/site/data/'; G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def net(m,ouv,mini,trou): # nettoie : bosses, miettes, trous
    m=m.astype(np.uint8)
    if ouv: k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(ouv,ouv)); m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_CLOSE,k),cv2.MORPH_OPEN,k)
    for v,seuil in ((1,mini),(0,trou)):
        n,l,s,_=cv2.connectedComponentsWithStats((m==v).astype(np.uint8),connectivity=8 if v else 4); p=s[:,4]<seuil; p[0]=False; m[p[l]]=1-v
    return m>0
for k,M in (('br',1.4678),('oasis',.85285)):
    if len(sys.argv)>1 and k not in sys.argv[1:]: continue
    I=cv2.imread(D+k+'-ile.webp'); T=cv2.resize(cv2.imread(f'/tmp/sol_{k}.jpg'),(2048,2048),interpolation=cv2.INTER_AREA); d=json.load(open(f'/tmp/decor2_{k}.json')); lab=lambda x:cv2.cvtColor((x/255).astype(np.float32),cv2.COLOR_BGR2LAB)
    A=lab(cv2.bilateralFilter(I,5,28,3)); B=lab(cv2.bilateralFilter(T,7,24,4)); L,a,b=[B[...,i] for i in range(3)]; Li,ai,bi=[A[...,i] for i in range(3)]; C=np.hypot(a,b); yy,xx=np.mgrid[0:2048,0:2048]
    arb=np.zeros((2048,2048),np.uint8); [cv2.circle(arb,(int(q[0]),int(q[1])),int(q[2]/M+2),1,-1) for q in d['arbres']]; bat=np.zeros_like(arb); [cv2.fillPoly(bat,[np.int32(np.array(q[3:]).reshape(-1,2))],1) for q in d['bat']]
    H=cv2.resize(np.load(f'/tmp/rel3/H2_{k}.npy').astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
    # l'eau : franchement bleue ou turquoise, sans violet. Les ombres sur la neige sont plus violettes
    eau=((bi<-14)&(ai<-3))|((ai<-20)&(bi<2)&(bi>-60))|((bi<-22)&(ai<14)&(Li<33)&(H<0)) if k=='br' else ((bi<-10)&(ai<4))|((ai<-14)&(bi<0))
    if k=='br':
        eau|=(ai<-5)&(bi<3)&(Li<52)&(yy>420)
        eau&=~((xx>1395)&(yy<470)|(xx>1150)&(yy<190)|(xx>1540)|((xx+yy*.75)>2470)&(yy>1050)|(yy>1690)&(xx>960)); n_,l_=cv2.connectedComponents((H<-1.2).astype(np.uint8)); mer=l_==l_[1200,40]; eau|=mer
    else: eau|=(bi<-26)|(np.hypot(xx-1110,yy-1240)>980)
    eau=net(eau&(bat==0),5,90,130); dist=cv2.distanceTransform(eau.astype(np.uint8),cv2.DIST_L2,5)
    ext=np.zeros_like(arb) # les montagnes continuent sous le brouillard de l'image
    if k=='br': cv2.fillPoly(ext,[np.int32([(575,205),(590,70),(700,36),(1080,30),(1190,70),(1250,210),(1180,240),(640,240)]),np.int32([(985,1690),(1130,1560),(1400,1430),(1452,1500),(1420,1700),(1290,1850),(1080,1880),(1000,1800)])],1); rg=np.random.default_rng(8); bz=sum(cv2.resize(rg.normal(size=(q,q)).astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)*w for q,w in((40,.20),(110,.10),(300,.05))); ext=((G(ext,20)+bz*(cv2.dilate(ext,np.ones((81,81),np.uint8))>0))>.42).astype(np.uint8); eau&=ext==0
    dist=cv2.distanceTransform(eau.astype(np.uint8),cv2.DIST_L2,5)
    # les routes
    rt=np.zeros((2048,2048),np.float32)
    if 1:
        A8=A; axes=[]; ref=np.array([42.,2.,8.] if k=='br' else [43.,9.,-1.])
        for ch in (routes.BR if k=='br' else routes.OASIS):
            N=[tuple(map(int,q.split(','))) for q in ch.split()]; P=[]
            for (x0,y0),(x1,y1) in zip(N,N[1:]):
                ax,bx,ay,by=min(x0,x1)-22,max(x0,x1)+22,min(y0,y1)-22,max(y0,y1)+22; w=A8[ay:by,ax:bx]; t=np.linspace(0,1,24); q=np.array([A8[int(y0+(y1-y0)*u),int(x0+(x1-x0)*u)] for u in t])
                c=np.abs(w-ref)@np.array([.055,.075,.05]); seg=np.hypot(x1-x0,y1-y0)+1e-6; ec=np.abs((xx[ay:by,ax:bx]-x0)*(y1-y0)-(yy[ay:by,ax:bx]-y0)*(x1-x0))/seg; c=.25+np.minimum(c,2.2)+(ec/16)**2*.5; p,_=route_through_array(c,(y0-ay,x0-ax),(y1-ay,x1-ax),fully_connected=True,geometric=True); P+=[(q[1]+ax,q[0]+ay) for q in p[:-1]]
            P+=[N[-1]]; P=np.array(P,float); n=len(P); s=9; Q=np.pad(P,((3*s,3*s),(0,0)),mode='reflect',reflect_type='odd'); g=np.exp(-(np.arange(-3*s,3*s+1)/s)**2/2); g/=g.sum(); Q=np.column_stack([np.convolve(Q[:,i],g,'valid') for i in(0,1)]); axes.append(Q)
        trait=np.zeros((8192,8192),np.uint8); [cv2.polylines(trait,[np.int32((q+.5)*4*16)],False,255,21 if k=='br' else 40,cv2.LINE_AA,4) for q in axes]; rt=cv2.resize(trait,(2048,2048),interpolation=cv2.INTER_AREA).astype(np.float32)/255; trait=None
        np.save(f'/tmp/ter/{k}-axes.npy',np.array(axes,dtype=object),allow_pickle=True)
    if k=='oasis':
        m=(np.abs(Li-43)<11)&(np.abs(ai-9)<8)&(np.abs(bi+1)<9)&(bat==0); m=net(m&(G(bat,16)>.05),5,200,60); rt=np.maximum(rt,np.clip((G(m,1.8)-.38)/.24,0,1))
    # ville : dalles, béton
    pres=G(bat,9)>.10; dal=(C<13)&(L>22)&(L<86)&pres&~eau&(rt<.3) if k=='br' else (C<17)&(L>38)&pres&~eau&(rt<.3)&(np.abs(a)<12)&(b<14); dal=net((dal&~((L>62)&(b<9)&(k=='br')))|((cv2.dilate(bat,np.ones((3,3),np.uint8))>0)&(C<26)),3,60,60)
    if k=='br':
        neige=((L>66)&(C<17))|((L>42)&(b<-3)&(a>-4)); ouest=np.zeros_like(arb); cv2.fillPoly(ouest,[np.int32([(0,0),(690,0),(690,200),(800,270),(850,330),(850,480),(820,520),(860,600),(870,740),(1000,790),(1060,860),(880,870),(790,960),(640,960),(420,1000),(0,1000)])],1); pale=neige&(ouest>0)&(L>60); neige=net(neige&~eau&(ouest==0),5,160,120); biome=G(neige,26)
        rouge=net((a>34)&(L>14)&(L<52)&(xx<330)&(yy>960)&(yy<1200),3,60,60); jaune=net((b>46)&(a>2)&(L>52)&(xx<480)&(xx>300)&(yy>980)&(yy<1210),5,120,60)
        herbe=(a<-7)&(b>14); sable=(L>68)&(C>=9)&(b>4)&(a>-6)&(b<56)&~neige
        cote=cv2.distanceTransform((~(eau&(H<-1))).astype(np.uint8),cv2.DIST_L2,5)*M; sable|=((b>34)&(L>56)&(a>-7)&(cote<60)&(biome<.4)); sable&=(cote<150)|(b<24)
        sable|=pale; terre=(a>4)&(b>16)&(L>18)&~sable; roche=~(neige|herbe|sable|terre|rouge|jaune|eau|dal)
        roche|=(C<17)&(L<66)&~neige&~dal&~eau
    else:
        neige=np.zeros_like(eau); rouge=jaune=neige; herbe=(a<-4)&(b>16); terre=(a>14)&(L<58)&(b>14); roche=terre; terre=np.zeros_like(eau); sable=~(herbe|roche|eau|dal)
    pente=np.hypot(cv2.Sobel(G(H,3),cv2.CV_32F,1,0,ksize=3),cv2.Sobel(G(H,3),cv2.CV_32F,0,1,ksize=3))/8/M; roche|=(pente>.95)&~eau&~dal
    if k=='br': fl_=(ext>0)&~(neige|roche|herbe|terre|sable); neige|=fl_; dal&=ext==0; sable&=ext==0; neige|=(ext>0)&~(roche|herbe|terre)&(L>30)
    M_={'eau':eau,'neige':neige,'sable':sable,'terre':terre,'roche':net(roche,5,40,40),'rouge':rouge,'jaune':jaune,'dalle':dal,'herbe':herbe}; ext_=ext
    # sous les arbres et les bâtiments l'image ne dit rien : la matière d'à côté
    sg={'eau':1.1,'neige':1.8,'sable':2.,'terre':1.5,'roche':1.7,'rouge':.8,'jaune':1.4,'dalle':1.,'herbe':1.9}; fl={n:G(m,sg[n]) for n,m in M_.items()}; tot=sum(v for n,v in fl.items() if n!='eau')+1e-4; out={n:(v if n=='eau' else v/tot) for n,v in fl.items()}; out['route']=rt; out['ext']=ext_.astype(np.float32); out['prof']=dist*M; out['bio']=G(neige,30) if k=='br' else G(herbe,20)
    np.savez_compressed(f'/tmp/ter/{k}-mat.npz',**{n:v.astype(np.float16) for n,v in out.items()})
    CO={'eau':(190,140,20),'neige':(250,240,236),'sable':(170,205,235),'terre':(50,105,170),'roche':(120,125,135),'rouge':(20,20,170),'jaune':(20,170,240),'dalle':(190,190,190),'herbe':(30,150,80)}; Z=sum(out[n][...,None]*np.float32(CO[n]) for n in CO if n!='eau'); Z=Z*(1-rt[...,None])+rt[...,None]*np.float32((60,55,60)); e=np.clip((out['eau']-.42)/.16,0,1)[...,None]; Z=Z*(1-e)+e*np.float32(CO['eau']); cv2.imwrite(f'/tmp/ter/{k}-mat.jpg',Z,[1,92]); print(k,{n:round(float(v.mean()*100),1) for n,v in M_.items()})
