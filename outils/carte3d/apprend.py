# un petit modèle apprend, à partir de mes annotations, à reconnaître le cœur des arbres, leur taille et les toits
import cv2,numpy as np,lightgbm as lgb,math,json,sys,os
from notes import N
D='/home/claude/drop/site/data/'
def traits(I):
    lab=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); f=[]; G={s:cv2.GaussianBlur(lab,(0,0),s) if s else lab for s in (0,1,2,4,9)}
    for s in G: f.append(G[s])
    for s in (0,1,2,4): f.append(G[s]-G[9])
    f.append((np.abs(lab-G[1]))); f.append(cv2.GaussianBlur(np.abs(lab-G[1]),(0,0),2.5)); f.append(cv2.GaussianBlur(np.abs(lab-G[2]),(0,0),5))
    gx=cv2.Sobel(G[1][...,0],cv2.CV_32F,1,0); gy=cv2.Sobel(G[1][...,0],cv2.CV_32F,0,1); T=[cv2.GaussianBlur(q,(0,0),3) for q in (gx*gx,gy*gy,gx*gy)]; co=np.sqrt((T[0]-T[1])**2+4*T[2]**2)/(T[0]+T[1]+1); f.append(np.dstack([gx,gy,np.sqrt(T[0]+T[1]),co]))
    H,W=lab.shape[:2]
    for r,b in ((3,1),(6,1),(10,2),(15,2)):
        for a in range(0,360,45):
            dx,dy=r*math.cos(math.radians(a)),r*math.sin(math.radians(a)); q=cv2.warpAffine(G[b],np.float32([[1,0,-dx],[0,1,-dy]]),(W,H),borderMode=cv2.BORDER_REFLECT); f.append(q[...,:1] if r in(3,15) else q); f.append(G[1][...,:1]-q[...,:1])
    return np.dstack(f).astype(np.float32)
def cibles(T,Tt,Ig,w=120):
    y,x=np.mgrid[:w,:w].astype(np.float32); c=np.zeros((w,w),np.float32); r=np.zeros((w,w),np.float32); m=np.zeros((w,w),np.uint8); ig=np.zeros((w,w),np.uint8)
    for a,b,q in T: v=np.clip(1-np.hypot(x+.5-a,y+.5-b)/q,0,1); k=v>c; r[k]=q; c=np.maximum(c,v)
    for P in Tt: cv2.fillPoly(m,[np.int32(P)],1)
    for P in Ig: cv2.fillPoly(ig,[np.int32(P)],1)
    return c,r,m,ig
IMG={k:cv2.imread(D+k+'-ile.webp') for k in ('br','oasis')}
# petites variantes de taille et de couleur : le modèle voit plus de cas que mes 10 morceaux
def jeu(n,var):
    k,x,y,T,B,Ig=N[n]; I=IMG[k][y-24:y+144,x-24:x+144]; e,cl,sa=var; w=int(round(168*e)); J=cv2.resize(I,(w,w),interpolation=cv2.INTER_AREA if e<1 else cv2.INTER_CUBIC); h=cv2.cvtColor(J,cv2.COLOR_BGR2HSV).astype(np.float32); h[...,1]*=sa; h[...,2]=h[...,2]*cl; J=cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR); b=int(round(24*e)); s=int(round(120*e)); X=traits(J)[b:b+s,b:b+s]
    S=lambda L:[[(a*e,c*e) for a,c in P] for P in L]; c,r,m,ig=cibles([(a*e,q*e,z*e) for a,q,z in T],S(B),S(Ig),s); return X.reshape(-1,X.shape[2]),c.ravel(),r.ravel(),m.ravel(),ig.ravel()
P=dict(num_leaves=63,learning_rate=.07,min_data_in_leaf=60,feature_fraction=.5,bagging_fraction=.6,bagging_freq=1,verbose=-1,num_threads=2,lambda_l2=5)
def entraine(ids,vars_,n=260):
    g=np.random.default_rng(1); A=[]
    for i in ids:
        for v in vars_:
            X,c,r,m,ig=jeu(i,v); k=((ig==0)|(c>0)|(m>0))&(g.random(len(c))<np.where((c>0)|(m>0),.55,.28)); A.append((X[k],c[k],r[k],m[k]))
    X=np.concatenate([a[0] for a in A]); c,r,m=[np.concatenate([a[q] for a in A]) for q in (1,2,3)]; del A; k=np.ones(len(c),bool); print(X.shape,flush=True)
    M1=lgb.train({**P,'objective':'l2'},lgb.Dataset(X,c),n); M3=lgb.train({**P,'objective':'binary'},lgb.Dataset(X,m),n); t=k&(c>.15); M2=lgb.train({**P,'objective':'l2'},lgb.Dataset(X[t],np.log(r[t])),n//2); return M1,M2,M3
def sommets(c,r,s0=.3):
    c=cv2.GaussianBlur(c,(0,0),.8); mx=cv2.dilate(c,np.ones((3,3),np.uint8)); y,x=np.nonzero((c>=mx-1e-6)&(c>s0)); O=sorted(((float(c[j,i]),i,j,float(math.exp(r[j,i]))) for j,i in zip(y,x)),reverse=True); G=[]; pris=[]
    for s,i,j,q in O:
        if any((i-a)**2+(j-b)**2<(.72*max(q,z))**2 for a,b,z in pris[-4000:]): continue
        pris.append((i,j,q)); G.append((i,j,q,s))
    return G
if __name__=='__main__':
    V=[(1,1,1),(.85,.9,1.1),(1.18,1.05,.9)]; tp=fp=fn=0; bi=bu=0
    for n in range(len(N)):
        M=entraine([i for i in range(len(N)) if i!=n],V[:2],150); X,c,r,m,ig=jeu(n,(1,1,1)); q=lambda i:M[i].predict(X,num_threads=2).reshape(120,120).astype(np.float32); C,Rr,B=q(0),q(1),q(2); g=ig.reshape(120,120); G=[t for t in sommets(C,Rr) if not g[t[1],t[0]]]; T=[t for t in N[n][3] if 0<=t[0]<120 and 0<=t[1]<120]; pr=set(); a=0
        for x,y,z in T:
            b=[(math.hypot(x-u[0],y-u[1]),i) for i,u in enumerate(G) if i not in pr]
            if b and min(b)[0]<max(3,z*.7): pr.add(min(b)[1]); a+=1
        tp+=a; fn+=len(T)-a; fp+=len(G)-len(pr); mb=(B>.5)&(g==0); mt=(m.reshape(120,120)>0)&(g==0); bi+=(mb&mt).sum(); bu+=(mb|mt).sum(); print(N[n][:3],'arbres',a,'/',len(T),'en trop',len(G)-len(pr),'toits commun',round((mb&mt).sum()/max(1,(mb|mt).sum()),2),flush=True)
    print('trouvés',round(tp/(tp+fn),2),'justes',round(tp/(tp+fp),2),'toits',round(bi/bu,2))
