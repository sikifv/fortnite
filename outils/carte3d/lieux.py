# Les lieux refaits à la main : on aplanit le terrain dessous, on retire ce que l'appli avait posé toute seule, et on garde leur volume pour l'ombre portée au sol
import numpy as np,cv2
M=1.4678
def px(P): return [[1154+x/M,956+z/M] for x,z in P]
R=lambda a,b,c,d:[[a,c],[b,c],[b,d],[a,d]]
TER=[[-56,-30],[52,-30],[52,20],[41,20],[41,27.5],[-56,27.5]]
PLAT=[(R(-60,60,-108,-28),23.0),(R(-62,60,20,80),23.0),(R(-75,-50,-34,34),None),(TER,26.2)]
VOL=[(TER,26.84),(R(-36.8,-10.5,-17,17.6),46.),(R(4.4,36,-17,15.4),42.2),(R(-38.6,38.2,-17.8,18),48.),(R(-48,-25.7,-70.5,-33.7),34.6),(R(-44,-25.7,-84.1,-70.5),30.7),(R(3.5,19.3,-103,-87.1),28.5),(R(39.5,53.7,54.9,72.9),29.)]
PAVE=[R(-50,28,-87.5,-30),R(28,59,-46,-30),R(-3,22,-105,-83),TER,R(-19,10,27,38.6),R(21,58,26,76),R(50,59,-46,28)]
VIDE=[R(-60,58,-108,40),R(8,60,26,78)]                      # plus rien d'automatique ici
def dans(x,y,L): return any(cv2.pointPolygonTest(np.float32(px(P)),(float(x),float(y)),False)>=0 for P in L)
def relief(H): # H 1024, une case = 2 px
    n=H.shape[0]; H=H.copy()
    for P,h in PLAT:
        if h is None: continue
        m=np.zeros((n*4,n*4),np.uint8); cv2.fillPoly(m,[np.int32(np.array(px(P))*2)],255); m=cv2.resize(m,(n,n),interpolation=cv2.INTER_AREA).astype(np.float32)/255
        if h==26.2: m=(cv2.erode((m>.99).astype(np.uint8),np.ones((3,3),np.uint8))>0).astype(np.float32)
        else: m=cv2.GaussianBlur(m,(0,0),1.1)*(np.abs(H-h)<5) # les vraies pentes autour ne bougent pas
        H=H*(1-m)+h*m
    return H.astype(np.float32)
def menage(d):
    a=len(d['bat']),len(d['arbres']),len(d['obj'])
    d['bat']=[b for b in d['bat'] if not dans(*np.array(b[3:]).reshape(-1,2).mean(0),VIDE)]; d['arbres']=[t for t in d['arbres'] if not dans(t[0],t[1],VIDE)]; d['obj']=[o for o in d['obj'] if not dans(o[1],o[2],VIDE) or o[0] in('camion',) and o[2]>970]
    print('lieux : bâtiments, arbres, objets',a,'->',(len(d['bat']),len(d['arbres']),len(d['obj'])))
def volumes(S): return [(np.int32(np.array(px(P))*S/2048),h) for P,h in VOL]

CH=[[[845,790],[760,790],[700,810],[660,845],[620,900],[610,950],[640,1020],[670,1080],[665,1150],[690,1215],[760,1250],[830,1265],[890,1300],[940,1350],[985,1400]],[[660,845],[600,835],[520,828],[460,850],[415,900],[395,960],[385,1030],[430,1110],[465,1190],[465,1265],[520,1320],[590,1370],[650,1430],[700,1500],[740,1570],[800,1620],[860,1620],[920,1590],[960,1540],[985,1480],[985,1400]],[[1120,1150],[1120,1200],[1095,1270],[1050,1310],[1000,1360],[985,1400]],[[1095,1270],[1130,1340],[1180,1410],[1220,1470],[1260,1530]]]
ZONE=np.int32([[1062,845],[1234,845],[1234,1035],[1215,1050],[1062,1050]])
def zone(): m=np.zeros((2048,2048),np.uint8); cv2.fillPoly(m,[ZONE],1); return m
def matieres(Z): # autour du musée : de l'herbe, et de la terre orange le long des chemins, des routes, des murs et de l'eau
    z=zone()>0; bz=cv2.GaussianBlur(np.random.default_rng(8).normal(size=(2048,2048)).astype(np.float32),(0,0),2.2)*4
    t=np.full((4096,4096),255,np.uint8); [cv2.polylines(t,[np.int32((np.float64(c)/8+[1010,840])*32)],False,0,1,cv2.LINE_8,4) for c in CH]; [cv2.fillPoly(t,[np.int32(np.array(px(P))*2)],0) for P in PAVE]
    d=cv2.resize(cv2.distanceTransform(t,cv2.DIST_L2,5),(2048,2048),interpolation=cv2.INTER_AREA)*M/2; ro=cv2.distanceTransform((Z['route']<.5).astype(np.uint8),cv2.DIST_L2,5)*M; ea=cv2.distanceTransform((Z['eau']<.5).astype(np.uint8),cv2.DIST_L2,5)*M
    b=lambda x,l:np.clip((l-x+bz*.9)/1.1,0,1); te=np.maximum.reduce([b(d,2.9),b(ro,3.2),b(ea,4.2)]); rch=np.clip(Z['roche'],0,1)*(ro>6)*(d>5)
    for n in ('neige','sable','dalle','rouge','jaune'): Z[n]=np.where(z,0,Z[n]).astype(np.float32)
    pv=np.zeros((2048,2048),np.uint8); [cv2.fillPoly(pv,[np.int32(np.array(px(P)))],1) for P in PAVE]; pv=pv>0; te=np.where(pv,0,te); Z['dalle']=np.where(pv&z,1,Z['dalle']).astype(np.float32)
    Z['roche']=np.where(z,rch*.0,Z['roche']).astype(np.float32); Z['terre']=np.where(z,te,Z['terre']).astype(np.float32); Z['herbe']=np.where(z,np.where(pv,0,1-te),Z['herbe']).astype(np.float32)
def herbe(tg): m=cv2.GaussianBlur(zone().astype(np.float32),(0,0),6)[...,None]; return tg*(1-m)+m*(tg*.35+np.float32([22,142,108])*.65)
def arbres(d):
    for t in d['arbres']:
        c=[int(t[3][i:i+2],16) for i in(0,2,4)]
        if cv2.pointPolygonTest(np.float32(ZONE),(float(t[0]),float(t[1])),False)>=0 and c[0]>200 and c[2]<90: k=.86+.2*((t[0]*3.7+t[1]*1.9)%1); t[3]='%02x%02x%02x'%tuple(int(min(255,v*k)) for v in (214,152,40))
