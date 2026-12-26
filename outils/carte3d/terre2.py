# 2e étape : le relief fin. Montagnes érodées, parois redressées, eau à son niveau, routes à plat. Résultat : /tmp/ter/{k}-H.npy (1024) et masques à jour
import numpy as np,cv2,ctypes,sys
C=ctypes.CDLL('/tmp/ter/erosion.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); C.pluie.argtypes=[fp,fp,ctypes.c_int,ctypes.c_int]+[ctypes.c_float]*6
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s); N=1024; ad=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); R4=lambda a:cv2.resize(a.astype(np.float32),(N,N),interpolation=cv2.INTER_AREA); NIV=-1.5
def bruit(n,f,g): z=np.random.default_rng(g).normal(size=(f+3,f+3)).astype(np.float32); return cv2.resize(z,(n*(f+3)//f,)*2,interpolation=cv2.INTER_CUBIC)[:n,:n]
def crete(n,g,oct=5,f0=9): # des arêtes : le bruit plié en deux, de plus en plus fin
    s=np.zeros((n,n),np.float32); a=1.; p=1.
    for i in range(oct): b=1-np.abs(np.clip(bruit(n,f0*2**i,g+i),-1.6,1.6))/1.0; s+=a*b*p; p=np.clip(b,0,1)*.7+.3; a*=.5
    return s
yy,xx=np.mgrid[0:N,0:N]*2.
for k,M in (('br',1.4678),('oasis',.85285)):
    if len(sys.argv)>1 and k not in sys.argv[1:]: continue
    m=2*M; Z=dict(np.load(f'/tmp/ter/{k}-mat.npz')); Z={n:v.astype(np.float32) for n,v in Z.items()}; H0=cv2.resize(np.load(f'/tmp/rel3/H2_{k}.npy').astype(np.float32),(N,N),interpolation=cv2.INTER_CUBIC); H=H0.copy(); eau=R4(Z['eau']); roc=R4(Z['roche'])
    _,l=cv2.connectedComponents((eau>.5).astype(np.uint8)); mer=l==l[600,8]
    trou=np.zeros((N,N),bool)
    if k=='br': # des joueurs sous terre avaient creusé un faux trou
        trou=(H<1.5)&~cv2.dilate(mer.astype(np.uint8),np.ones((9,9)))>0; trou&=(xx>850)&(yy>1130)&(yy<1560); trou=cv2.dilate(trou.astype(np.uint8),np.ones((13,13),np.uint8))>0
        w=(~trou).astype(np.float32); c=H*w; P=[(c,w)]
        while P[-1][0].shape[0]>8: a,b=P[-1]; P.append(tuple(cv2.resize(q,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA) for q in(a,b)))
        a,b=P[-1]; Q=a/np.maximum(b,1e-4)
        for a,b in P[-2::-1]: Q=cv2.resize(Q,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_CUBIC); kk=np.clip(b*2,0,1); Q=Q*(1-kk)+a/np.maximum(b,1e-4)*kk
        al=G(trou,3); H=H*(1-al)+(G(Q,2)+bruit(N,40,5)*1.1)*al
        for x,y,r,p in ((1110,1290,17,12),(1110,1350,29,17),(1051,1290,8,6),(1055,1332,11,7),(1165,1352,14,7)): d=np.hypot(xx-x,yy-y)+bruit(N,120,int(x))*1.2; H-=p*(1-ad(r*.72,r*1.02,d)); roc=np.maximum(roc,(1-ad(r*1.0,r*1.25,d))*ad(r*.62,r*.8,d))
        # la chaîne du nord et celle du sud-est continuent au-delà du bord
        ex=R4(Z['ext'])>.5; bord=cv2.distanceTransform((eau<.5).astype(np.uint8),cv2.DIST_L2,5); vieux=ad(20,60,G(H0,4)); zone=G(ex,7)*(1-vieux*ad(0,30,cv2.distanceTransform((~ex).astype(np.uint8),cv2.DIST_L2,5)))
        tgt=(34+np.clip(crete(N,5,4,9)-.5,0,2)*52+np.clip(crete(N,61,4,26)-.5,0,2)*46+bruit(N,9,2)*16)*ad(0,17,bord+bruit(N,60,9)*4)+NIV; zone=np.where(G(H0,6)>45,zone*.35,zone); H=H*(1-zone)+np.maximum(tgt,H*.8)*zone
    hm=G(H,5); mont=ad(58,92,hm)*(ad(.18,.42,np.hypot(cv2.Sobel(hm,cv2.CV_32F,1,0),cv2.Sobel(hm,cv2.CV_32F,0,1))/8/m)) if k=='br' else np.zeros((N,N),np.float32)
    if k=='br': mont=np.maximum(mont,G(ex,8)*ad(4,30,bord))
    mont=np.clip(G(mont,5)*1.35,0,1)*(1-G(R4(Z['dalle'])+R4(Z['route']),5).clip(0,.5)*2)
    if k=='br':
        cr=crete(N,21,6,14); H+=mont*(cr-1.05)*15; K=np.ascontiguousarray(mont.astype(np.float32)); H=np.ascontiguousarray(H.astype(np.float32)); C.pluie(H,K,N,900000,.08,5.,.32,.25,.02,m); H=H*(1-mont*.35)+G(H,1.)*mont*.35
    else: H=np.ascontiguousarray(H.astype(np.float32))
    # parois : là où c'est de la roche en pente, la pente douce devient une vraie falaise
    pt=np.hypot(cv2.Sobel(G(H,2),cv2.CV_32F,1,0),cv2.Sobel(G(H,2),cv2.CV_32F,0,1))/8/m; fal=np.clip(G(roc,1.6)*1.7,0,1)*ad(.16,.42,pt)*(1-mont*.8)
    kr=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)); bas,haut=cv2.erode(H,kr),cv2.dilate(H,kr)
    for i in range(26): b=G(H,2.4); lp=cv2.Laplacian(b,cv2.CV_32F); gx,gy=cv2.Sobel(H,cv2.CV_32F,1,0)/8,cv2.Sobel(H,cv2.CV_32F,0,1)/8; H=np.clip(H-np.tanh(lp*9)*np.hypot(gx,gy)*.34*fal,bas,haut)
    H+=fal*(crete(N,77,3,90)-1.0)*1.1*ad(.2,.8,pt)
    # l'eau : la mer au niveau zéro, chaque rivière et chaque lac à sa hauteur
    e=eau>.5; q=np.where(e,np.minimum(H0,G(H0,3)),0); W=G(q,9)/np.maximum(G(e,9),1e-3); lac=e&~mer; W=np.where(mer,NIV,W); W=np.maximum(W,NIV); f=e.astype(np.float32); W=np.where(e,G(W*f,5)/np.maximum(G(f,5),1e-3),W); W=np.where(mer&(cv2.distanceTransform(mer.astype(np.uint8),cv2.DIST_L2,5)>14),NIV,W)
    hors=cv2.distanceTransform((~e).astype(np.uint8),cv2.DIST_L2,5)*m; ded=cv2.distanceTransform(e.astype(np.uint8),cv2.DIST_L2,5)*m; f=G(f,7); WW=np.where(e,W,G(np.where(e,W,0),7)/np.maximum(G(e,7),1e-3)); pr=1-ad(1.5,16,hors); rive=WW+.12+hors*.20
    H=np.where(e,W-.05-np.minimum(ded*.28,4.2),np.where(pr>0,np.maximum(H,rive*1.)*pr+H*(1-pr),H)); H=np.where(~e&(hors<9),np.minimum(H,WW+.25+hors*1.9+30*fal),H)
    ax=np.load(f'/tmp/ter/{k}-axes.npy',allow_pickle=True); rt=np.zeros((N*2,N*2),np.uint8); [cv2.polylines(rt,[np.int32((np.array(a,float)+.5)*16)],False,1,int(9 if k=='br' else 14),cv2.LINE_8,4) for a in ax]; rt=cv2.resize(rt.astype(np.float32),(N,N),interpolation=cv2.INTER_AREA); wr=G(rt,2.); li=G(H*rt,3.2)/np.maximum(G(rt,3.2),1e-3); al=np.clip(wr*1.7,0,1)*(eau<.2); H=H*(1-al)+li*al
    li=(1-mont)*(1-fal)*(~trou)*(~e); print(k,'écart hors roche : médiane %.2f, 95%% %.2f m'%tuple(np.percentile(np.abs(H-H0)[(li>.95)&(H0>1)],[50,95])),'eau',{n:round(float(v),1) for n,v in zip('mM',(W[lac].min(),W[lac].max()))} if lac.any() else '')
    pt=np.hypot(cv2.Sobel(H,cv2.CV_32F,1,0),cv2.Sobel(H,cv2.CV_32F,0,1))/8/m; np.savez_compressed(f'/tmp/ter/{k}-rel.npz',H=H.astype(np.float32),W=WW.astype(np.float32),mont=mont,fal=fal,pente=pt,roc=roc)
    gx,gy=cv2.Sobel(H,cv2.CV_32F,1,0)/8/m,cv2.Sobel(H,cv2.CV_32F,0,1)/8/m; s=np.clip((gx*.6+gy*.5+.62)/np.sqrt(1+gx*gx+gy*gy),0,1.); I=cv2.resize(cv2.imread(f'/tmp/ter/{k}-mat.jpg'),(N,N),interpolation=3); cv2.imwrite(f'/tmp/ter/{k}-rel.jpg',I*(.25+.9*s[...,None]),[1,93])
