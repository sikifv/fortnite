# arbres et bâtiments repérés sur l'image de la map (vue du dessus) : un arbre = un rond de feuillage avec son ombre au sud ; un bâtiment = une forme nette, d'une seule couleur, avec une ombre ou un mur au sud
import cv2,numpy as np,json,sys,math
D='/home/claude/drop/site/data/'
def anneau(r,a0,a1,ri,re):
    R=int(math.ceil(r*re))+1; y,x=np.mgrid[-R:R+1,-R:R+1]; d=np.hypot(x,y); a=np.degrees(np.arctan2(y,x)); k=((d>=r*ri)&(d<=r*re)&(a>=a0)&(a<=a1)).astype(np.float32); return k/max(1,k.sum())
def disque(r): R=int(math.ceil(r))+1; y,x=np.mgrid[-R:R+1,-R:R+1]; k=(np.hypot(x,y)<=r).astype(np.float32); return k/k.sum()
F=lambda I,k:cv2.filter2D(I,cv2.CV_32F,k,borderType=cv2.BORDER_REFLECT)
def batiments(I,cof,M,neige):
    G=cv2.resize(I,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); S=cv2.pyrMeanShiftFiltering(G,7,15,maxLevel=1); lab=cv2.cvtColor(S,cv2.COLOR_BGR2LAB).astype(np.int16); n=np.zeros(G.shape[:2],np.uint8)
    # contours francs : on coupe là où la couleur saute
    gx=np.abs(np.diff(lab,axis=1,append=lab[:,-1:])).sum(2); gy=np.abs(np.diff(lab,axis=0,append=lab[-1:])).sum(2); coupe=((gx>16)|(gy>16)); n[~coupe]=1
    nb,L,st,_=cv2.connectedComponentsWithStats(n,connectivity=4); lum=cv2.cvtColor(G,cv2.COLOR_BGR2LAB)[...,0].astype(np.float32); hsv=cv2.cvtColor(G,cv2.COLOR_BGR2HSV); tex=np.sqrt(np.maximum(0,cv2.blur(lum*lum,(7,7))-cv2.blur(lum,(7,7))**2))
    C=np.zeros(G.shape[:2],np.uint8); 
    for x,y in cof: cv2.circle(C,(int(x*2),int(y*2)),5,1,-1)
    aM=lambda m2:m2/(M*M)*4; B=[]
    for i in range(1,nb):
        x,y,w,h,a=st[i]
        if a<aM(35) or a>aM(5200) or max(w,h)*M/2>150: continue
        m=(L[y:y+h,x:x+w]==i).astype(np.uint8); m=cv2.morphologyEx(cv2.copyMakeBorder(m,6,6,6,6,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
        if not c: continue
        c=max(c,key=cv2.contourArea); A=cv2.contourArea(c)
        if A<aM(30): continue
        (cx,cy),(rw,rh),an=cv2.minAreaRect(c); rec=A/max(1,rw*rh); al=max(rw,rh)/max(1,min(rw,rh))
        X,Y=x-6+cx,y-6+cy; zone=(slice(max(0,y),y+h),slice(max(0,x),x+w)); mm=(L[zone]==i); col=G[zone][mm].mean(0); hs=cv2.cvtColor(np.uint8([[col]]),cv2.COLOR_BGR2HSV)[0,0]; t=tex[zone][cv2.erode(mm.astype(np.uint8),np.ones((5,5),np.uint8))>0]; t=float(np.median(t)) if len(t) else 9.
        # l'ombre ou le mur : une bande juste au sud de la forme, plus sombre qu'elle
        mk=np.zeros((h+30,w+30),np.uint8); cv2.drawContours(mk,[c+[9,9]],-1,1,-1); s=np.roll(np.roll(mk,7,0),3,1)&(1-cv2.dilate(mk,np.ones((3,3),np.uint8))); yy,xx=np.nonzero(s); yy=yy+y-15; xx=xx+x-15; ok=(yy>=0)&(xx>=0)&(yy<L.shape[0])&(xx<L.shape[1]); om=float(lum[yy[ok],xx[ok]].mean()) if ok.any() else 255; lu=float(lum[zone][mm].mean())
        s2=np.roll(np.roll(mk,-7,0),-3,1)&(1-cv2.dilate(mk,np.ones((3,3),np.uint8))); yy,xx=np.nonzero(s2); yy=yy+y-15; xx=xx+x-15; ok=(yy>=0)&(xx>=0)&(yy<L.shape[0])&(xx<L.shape[1]); cl=float(lum[yy[ok],xx[ok]].mean()) if ok.any() else 0
        nc=int(C[zone][mm].sum()>0) or int(cv2.dilate(C,np.ones((9,9),np.uint8))[int(min(max(Y,0),L.shape[0]-1)),int(min(max(X,0),L.shape[1]-1))])
        B.append(dict(c=(c+[x-6,y-6]).reshape(-1,2)/2,cx=X/2,cy=Y/2,rw=rw/2,rh=rh/2,an=an,rec=rec,al=al,A=A/4*M*M,h=int(hs[0]),s=int(hs[1]),v=int(hs[2]),t=t,om=lu-om,cl=cl-om,nc=nc,col=col))
    return B
def arbres(I,M,masque):
    lab=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); Lu=lab[...,0]; hsv=cv2.cvtColor(I,cv2.COLOR_BGR2HSV); te=cv2.GaussianBlur(np.abs(Lu-cv2.GaussianBlur(Lu,(0,0),1.3)),(0,0),1.5); V=[]
    for m in (2.6,3.4,4.5,6,8,10.5,13.5):
        r=m/M*1.0
        if r<1.6: continue
        d=F(Lu,disque(r*.9)); o=F(Lu,anneau(r,15,110,1.0,1.5)); cl=F(Lu,anneau(r,-170,-70,1.05,1.5)); ab=np.sqrt((F(lab[...,1],disque(r*.9))-F(lab[...,1],anneau(r,-180,0,1.05,1.5)))**2+(F(lab[...,2],disque(r*.9))-F(lab[...,2],anneau(r,-180,0,1.05,1.5)))**2)
        haut=F(Lu,anneau(r,-170,-20,.35,.95)); bas=F(Lu,anneau(r,10,160,.35,.95)) # éclairé en haut, plus sombre en bas
        sc=np.minimum(d-o,cl-o)+.35*np.clip(haut-bas,-5,30)+.35*np.clip(ab,0,25)+1.2*np.clip(te,0,12); V.append((r,m,sc,d-o))
    A=[]
    for r,m,sc,do in V:
        mx=cv2.dilate(sc,np.ones((2*int(max(1,r*.7))+1,)*2,np.uint8)); y,x=np.nonzero((sc>=mx-1e-3)&(sc>34)&(do>9)&(masque==0)); A+=[(float(sc[j,i])*(1+.05*math.log(m)),i,j,m) for j,i in zip(y,x)]
    A.sort(reverse=True); G=[]; pris=np.zeros(Lu.shape,np.uint8)
    for s,x,y,m in A:
        r=m/M
        if pris[y,x]: continue
        cv2.circle(pris,(x,y),int(round(r*1.15)),1,-1); G.append((x,y,m,s))
    return G,hsv,lab
