# rochers : taches grises, peu colorées, avec leur ombre au sud, posées sur de l'herbe, du sable ou de la terre
import sys; from trouve import *
def rochers(I,M,masque):
    lab=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); hsv=cv2.cvtColor(I,cv2.COLOR_BGR2HSV).astype(np.float32); L,S,Vv=lab[...,0],hsv[...,1],hsv[...,2]; A=[]
    for m in (1.8,2.6,3.6,5,7):
        r=m/M
        if r<1.4: continue
        d=disque(r*.85); sd=F(S,d); vd=F(Vv,d); ld=F(L,d); so=F(S,anneau(r,-180,180,1.25,1.9)); lo=F(L,anneau(r,15,130,1.0,1.55)); lh=F(L,anneau(r,-160,-40,1.1,1.6))
        sc=np.clip(so-sd,0,120)*.45+np.clip(ld-lo,0,50)*.9; ok=(sd<62)&(vd>95)&(vd<222)&(so>95)&(ld-lo>10)&(so-sd>45)&(masque==0)&(lh-lo>4); sc=np.where(ok,sc,0); mx=cv2.dilate(sc,np.ones((2*int(max(1,r))+1,)*2,np.uint8)); y,x=np.nonzero((sc>=mx-1e-3)&(sc>38)); A+=[(float(sc[j,i])*(1+.12*math.log(m)),i,j,m) for j,i in zip(y,x)]
    A.sort(reverse=True); G=[]; pris=np.zeros(L.shape,np.uint8)
    for s,x,y,m in A:
        if pris[y,x]: continue
        cv2.circle(pris,(x,y),int(round(m/M*1.5)),1,-1); c=I[max(0,y-1):y+2,max(0,x-1):x+2].reshape(-1,3).mean(0)[::-1]; G.append((x+.5,y+.5,m,'%02x%02x%02x'%tuple(int(v) for v in c)))
    return G
if __name__=='__main__':
    for k,M in (('br',1.4678),('oasis',.85)):
        I=cv2.imread(D+k+'-ile.webp'); de=json.load(open(D+k+'-decor.json')); m=np.zeros(I.shape[:2],np.uint8)
        for a in de['arbres']: cv2.circle(m,(int(a[0]),int(a[1])),max(1,int(a[2]/M*.95)),1,-1)
        for b in de['bat']: cv2.fillPoly(m,[np.int32(np.array(b[2:]).reshape(-1,2))],1)
        m=cv2.dilate(m,np.ones((3,3),np.uint8)); R=rochers(I,M,m); print(k,len(R)); O=[]
        for x,y in ([(560,740),(1000,900),(480,560),(700,930),(300,1050),(1240,860)] if k=='br' else [(1050,960),(820,1180),(1280,1330),(1180,1040),(900,1000),(1340,900)]):
            q=cv2.resize(I[y:y+120,x:x+120],None,fx=5.4,fy=5.4,interpolation=cv2.INTER_CUBIC)
            for a,b,r,_ in R:
                if x<a<x+120 and y<b<y+120: cv2.circle(q,(int((a-x)*5.4),int((b-y)*5.4)),int(r/M*5.4),(255,0,255),2)
            O.append(q)
        cv2.imwrite(f'/tmp/r_{k}.jpg',np.vstack([np.hstack(O[:3]),np.hstack(O[3:])])); json.dump(R,open(f'/tmp/roc_{k}.json','w'))
