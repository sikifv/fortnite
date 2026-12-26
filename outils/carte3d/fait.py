# range les arbres et les bâtiments trouvés dans un petit fichier pour l'appli
import json,sys; from apprend import *; from trouve import batiments
for k,M in (('br',1.4678),('oasis',.85)):
    I=IMG[k]; Z=np.load(f'/tmp/dec_{k}.npz'); C,Rr,B=[Z[q].astype(np.float32) for q in 'CRB']; hsv=cv2.cvtColor(I,cv2.COLOR_BGR2HSV); H0=cv2.resize(np.load(f'/tmp/rel3/H_{k}.npy').astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC); dj=json.load(open(f'/home/claude/drop/site/donnees/c/{k}.json')); hh=json.load(open('/tmp/coffres_h.json'))[k]; cof=[(a,b,h) for a,b,h in hh]+[(c[0],c[1],None) for c in dj['coffres'] if not any(math.hypot(c[0]-a,c[1]-b)<2 for a,b,_ in hh)]
    cam=np.zeros((2048,2048),np.uint8)
    # --- toits : les formes nettes que le modèle reconnaît, plus celles qui entourent un coffre
    P=cv2.GaussianBlur(B,(0,0),1.); S=batiments(I,[c[:2] for c in cof],M,0); L=[]
    for b in S:
        m=np.zeros((2048,2048),np.uint8) if 0 else None; c=np.int32(np.round(b['c'])); c=np.clip(c,0,2046); x,y,w,h=cv2.boundingRect(c); q=np.zeros((h,w),np.uint8); cv2.fillPoly(q,[c-[x,y]],1); p=float(P[y:y+h,x:x+w][q>0].mean()); a=float(C[y:y+h,x:x+w][q>0].mean()); co=[t for t in cof if cv2.pointPolygonTest(np.float32(b['c']),(float(t[0]),float(t[1])),True)>-1.5]
        s=p+(.22 if co else 0)+(.10 if b['om']>18 else 0)+(b['rec']-.75)*.5-a*.6
        if b['rec']>.6 and b['al']<6 and s>.42 and p>.12: L.append((s,b['c'],co,b['A'],p))
    n,La,st,_=cv2.connectedComponentsWithStats((cv2.morphologyEx((P>.5).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))),connectivity=4)
    for i in range(1,n):
        if st[i][4]*M*M<45: continue
        x,y,w,h=st[i][:4]; c,_=cv2.findContours((La[y:y+h,x:x+w]==i).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(c,key=cv2.contourArea).reshape(-1,2)+[x,y]; A=cv2.contourArea(c)*M*M
        if A<40: continue
        co=[t for t in cof if cv2.pointPolygonTest(np.float32(c),(float(t[0]),float(t[1])),True)>-1.5]; L.append((.4,c.astype(np.float32),co,A,.6))
    L.sort(key=lambda q:-q[0]); bat=[]; occ=np.zeros((2048,2048),np.uint8)
    for s,c,co,A,p in L:
        (cx,cy),(rw,rh),an=cv2.minAreaRect(np.float32(c)); 
        if min(rw,rh)*M<3.2: continue
        rec=cv2.contourArea(np.float32(c))/max(1,rw*rh)
        # presque un rectangle : on prend le rectangle, sinon le contour simplifié
        poly=cv2.boxPoints(((cx,cy),(rw,rh),an)) if rec>.80 else cv2.approxPolyDP(np.float32(c).reshape(-1,1,2),1.5,True).reshape(-1,2)
        if len(poly)<4 or len(poly)>18: continue
        t=np.zeros((2048,2048),np.uint8); cv2.fillPoly(t,[np.int32(np.round(poly))],1); v=t>0
        if occ[v].mean()>.25 or C[v].mean()>.45: continue
        h=[z for _,_,z in co if z is not None and z>-3]; hmax=max(h) if h else None; ht=(max(0,round(max(0,hmax)/3.84))+1)*3.84+.6 if hmax is not None else (4.2 if A<110 else 7.9 if A<520 else 9.5); ht=min(ht,31)
        if A<60 and ht>9: ht=8
        occ[v]=1; cam[v]=1; e=cv2.erode(t,np.ones((3,3),np.uint8))>0; col=I[e if e.sum()>4 else v].reshape(-1,3); col=np.median(col,0)[::-1]; bat.append([round(float(ht),1),'%02x%02x%02x'%tuple(int(z) for z in col)]+[round(float(z),1) for z in poly.ravel()])
    # un coffre à plus de 3 m du sol, sans bâtiment reconnu : il y en a forcément un. On regroupe les coffres voisins et on prend leur emprise
    dans=lambda t,mg=2.5:any(cv2.pointPolygonTest(np.float32(b[2:]).reshape(-1,2),(float(t[0]),float(t[1])),True)>-mg/M for b in bat)
    reste=[t for t in cof if t[2] is not None and -3<t[2]<34 and not dans(t)]; G=list(range(len(reste)))
    def ch(i):
        while G[i]!=i: i=G[i]
        return i
    for i in range(len(reste)):
        for j in range(i):
            if math.hypot(reste[i][0]-reste[j][0],reste[i][1]-reste[j][1])*M<9.5: G[ch(i)]=ch(j)
    K={}
    for i in range(len(reste)): K.setdefault(ch(i),[]).append(reste[i])
    aj=0; g8=cv2.cvtColor(I,cv2.COLOR_BGR2GRAY).astype(np.float32); sx=cv2.Sobel(cv2.GaussianBlur(g8,(0,0),1),cv2.CV_32F,1,0); sy=cv2.Sobel(cv2.GaussianBlur(g8,(0,0),1),cv2.CV_32F,0,1)
    for g in K.values():
        hm=max(t[2] for t in g)
        if hm<3: continue
        cxx,cyy=int(np.mean([t[0] for t in g])),int(np.mean([t[1] for t in g])); q8=int(11/M); pente=np.ptp(H0[max(0,cyy-q8):cyy+q8+1,max(0,cxx-q8):cxx+q8+1])
        if pente>hm*.75+1.5 or (len(g)==1 and hm>12.5): continue # sur une falaise, la hauteur vient du relief, pas d'un bâtiment
        P0=np.float32([[t[0],t[1]] for t in g]); cx,cy=P0.mean(0); y0,y1,x0,x1=max(0,int(cy)-9),int(cy)+10,max(0,int(cx)-9),int(cx)+10; gx,gy=sx[y0:y1,x0:x1].ravel(),sy[y0:y1,x0:x1].ravel(); w=np.hypot(gx,gy)**1.5; th=np.arctan2(gy,gx); an=np.arctan2((w*np.sin(4*th)).sum(),(w*np.cos(4*th)).sum())/4 # l'orientation des murs, lue sur l'image
        u=np.array([math.cos(an),math.sin(an)]); v=np.array([-u[1],u[0]]); a=P0@u; b=P0@v; mg=4.6/M; a0,a1,b0,b1=a.min()-mg,a.max()+mg,b.min()-mg,b.max()+mg
        if (a1-a0)*M>46 or (b1-b0)*M>46: continue
        poly=np.array([u*p+v*q for p,q in ((a0,b0),(a1,b0),(a1,b1),(a0,b1))]); t=np.zeros((2048,2048),np.uint8); cv2.fillPoly(t,[np.int32(np.round(poly))],1); m=t>0
        if m.sum()<4 or occ[m].mean()>.35: continue
        occ[m]=1; cam[m]=1; col=np.median(I[m].reshape(-1,3),0)[::-1]; ht=min(31,(round(hm/3.84)+1)*3.84+.6); bat.append([round(float(ht),1),'%02x%02x%02x'%tuple(int(z) for z in col)]+[round(float(z),1) for z in poly.ravel()]); aj+=1
    print(aj,'bâtiments ajoutés grâce aux coffres en hauteur, sur',sum(t[2] is not None and t[2]>=3 for t in cof),'coffres en hauteur')
    # --- arbres
    gris=cv2.dilate(cam,np.ones((3,3),np.uint8)); T=[]
    for x,y,r,s in sommets(C,Rr,.27 if k=='br' else .27):
        if gris[y,x] or r*M<2.2: continue
        yy,xx=np.mgrid[max(0,y-int(r)):min(2048,y+int(r)+1),max(0,x-int(r)):min(2048,x+int(r)+1)]; d=np.hypot(xx-x,yy-y)<r*.8; px=I[yy[d],xx[d]].astype(np.float32); l=px@np.array([.11,.59,.30]); px=px[l>=np.percentile(l,45)].mean(0)[::-1]; hh,ss,vv=hsv[y,x]
        if vv<30: continue
        if k=='br': pal=int(np.hypot(x-720,y-780)<185 and r>6.5 and 38<hh<75 and ss>150)
        else:
            t=np.linspace(0,6.28,24); ax=np.clip((x+np.cos(t)*r*1.35).astype(int),0,2047); ay=np.clip((y+np.sin(t)*r*1.35).astype(int),0,2047); pal=int((hsv[ay,ax,0]<26).mean()>.62 and r<7.5)
        px=np.clip(px*1.04,0,255); T.append([x+.5,y+.5,round(float(r*M*.97),1),'%02x%02x%02x'%tuple(int(z) for z in px),pal])
    print(k,len(T),'arbres dont',sum(t[4] for t in T),'palmiers,',len(bat),'bâtiments, coffres dans un bâtiment :',sum(any(cv2.pointPolygonTest(np.float32(b[2:]).reshape(-1,2),(float(c[0]),float(c[1])),True)>-2 for b in bat) for c in cof),'/',len(cof))
    json.dump({'arbres':[[t[0],t[1],t[2],t[3]]+([1] if t[4] else []) for t in T],'bat':bat},open(D+k+'-decor.json','w'),separators=(',',':')); print(os.path.getsize(D+k+'-decor.json')//1024,'Ko')
