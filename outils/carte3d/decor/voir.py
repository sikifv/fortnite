import sys; sys.path.insert(0,'.'); from trouve import *
k,M=('br',1.4678) if len(sys.argv)<2 or sys.argv[1]=='br' else ('oasis',.85)
I=cv2.imread(D+k+'-ile.webp'); B=batiments(I,[],M,0); print(len(B))
def bon(b): return b['rec']>.74 and b['al']<4.5 and b['om']>8 and b['t']<9 and b['A']>40
J=cv2.resize(I,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC) if 0 else I
P=[(560,740),(980,820),(1130,320),(380,960),(900,1200),(1000,1050)] if k=='br' else [(1000,900),(700,1100),(1200,1300),(1000,1200),(900,700),(1300,1000)]
O=[]
Bb=[b for b in B if bon(b)]; print('bons',len(Bb)); m=np.zeros(I.shape[:2],np.uint8)
for b in Bb: cv2.drawContours(m,[np.int32(b['c'])],-1,1,-1)
A,_,_=arbres(I,M,cv2.dilate(m,np.ones((3,3),np.uint8))); print('arbres',len(A))
for x,y in P:
    w=200; q=cv2.resize(I[y:y+w,x:x+w],(660,660),interpolation=cv2.INTER_CUBIC); f=660/w
    for b in Bb:
        if x-20<b['cx']<x+w+20 and y-20<b['cy']<y+w+20: cv2.polylines(q,[np.int32((b['c']-[x,y])*f)],True,(0,0,255),2)
    for a,c,mm,s in A:
        if x<a<x+w and y<c<y+w: cv2.circle(q,(int((a-x)*f),int((c-y)*f)),int(mm/M*f),(255,0,255),2)
    O.append(q)
cv2.imwrite('/tmp/k.jpg',np.vstack([np.hstack(O[:3]),np.hstack(O[3:])]))
