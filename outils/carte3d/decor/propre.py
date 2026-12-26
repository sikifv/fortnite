# remet les bâtiments d'équerre et repère les toits à deux pentes (une moitié éclairée, l'autre à l'ombre)
import json,sys; from trouve import *
def equerre(P,M):
    P=np.float32(P); (cx,cy),(w,h),an=cv2.minAreaRect(P); A=cv2.contourArea(P); a=math.radians(an); u=np.array([math.cos(a),math.sin(a)]); v=np.array([-u[1],u[0]]); f=8
    if A/max(1,w*h)>.80: return cv2.boxPoints(((cx,cy),(w,h),an)),1
    Q=np.stack([(P-[cx,cy])@u,(P-[cx,cy])@v],1); g=2.4/M; mi=Q.min(0); n=np.ceil((Q.max(0)-mi)/g).astype(int)+1; G=np.zeros((n[1]*f,n[0]*f),np.uint8); cv2.fillPoly(G,[np.int32((Q-mi)/g*f)],1); C=cv2.resize(G.astype(np.float32),(n[0],n[1]),interpolation=cv2.INTER_AREA)>.5; C=C.astype(np.uint8); C=cv2.morphologyEx(np.pad(C,2),cv2.MORPH_OPEN,np.ones((2,2),np.uint8)); C=cv2.morphologyEx(C,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)) # une grille de 2,4 m, d'équerre avec le mur principal
    if C.sum()<2: return cv2.boxPoints(((cx,cy),(w*.9,h*.9),an)),1
    n2,L,st,_=cv2.connectedComponentsWithStats(C,connectivity=4); k=1+int(np.argmax(st[1:,4])); B=cv2.resize((L==k).astype(np.uint8),None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST); c,_=cv2.findContours(B,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); c=max(c,key=cv2.contourArea).reshape(-1,2).astype(np.float32); c=cv2.approxPolyDP(c.reshape(-1,1,2),1.6,True).reshape(-1,2); c=np.round(c/4)-2
    out=[]; 
    for i,p in enumerate(c):
        if not out or np.abs(p-out[-1]).sum()>.1: out.append(p)
    q=np.array(out)*g+mi; return q@np.stack([u,v])+[cx,cy],0
def pignon(L,box): # box : 4 coins ; dit si la ligne du milieu sépare un pan clair d'un pan sombre
    e0,e1=box[1]-box[0],box[2]-box[1]; r=[]
    for lo,la,o in ((e0,e1,box[0]),(e1,-e0,box[1])):
        S=[]
        for t in (.16,.30,.70,.84): S.append(np.array([L[int(np.clip(p[1],0,2047)),int(np.clip(p[0],0,2047))] for p in (o+lo*s+la*t for s in np.linspace(.15,.85,9))]))
        a,b=np.concatenate(S[:2]),np.concatenate(S[2:]); r.append((abs(np.median(a)-np.median(b))/(6+a.std()+b.std()),abs(np.median(a)-np.median(b))))
    k=int(r[1][0]>r[0][0]); return k if r[k][0]>1.0 and r[k][1]>15 else -1
for k,M in (('br',1.4678),('oasis',.85)):
    d=json.load(open(D+k+'-decor.json')); I=cv2.imread(D+k+'-ile.webp'); L=cv2.cvtColor(I,cv2.COLOR_BGR2LAB)[...,0].astype(np.float32); occ=np.zeros((2048,2048),np.uint8); B=[]; np_=0
    for b in sorted(d['bat'],key=lambda b:-b[0]):
        q,rect=equerre(np.array(b[2:]).reshape(-1,2),M); t=np.zeros((2048,2048),np.uint8); cv2.fillPoly(t,[np.int32(np.round(q))],1); m=t>0
        if m.sum()<4 or occ[m].mean()>.22: continue
        occ[m]=1; A=m.sum()*M*M; g=-1
        if rect and A<420 and b[0]<13: g=pignon(L,np.array(q))
        if g>=0: np_+=1
        B.append([b[0],b[1],g]+[round(float(z),1) for z in np.array(q).ravel()])
    T=[]
    for a in d['arbres']: # moins de 3,4 m de rayon : un buisson
        x,y,r,c=a[:4]; T.append([x,y,r,c,1 if len(a)>4 and a[4] else 2 if r<3.4 else 0])
    json.dump({'arbres':T,'bat':B},open(f'/tmp/decor_{k}.json','w'),separators=(',',':')); print(k,len(T),'arbres dont',sum(t[4]==2 for t in T),'buissons ;',len(B),'bâtiments dont',np_,'à deux pentes')
