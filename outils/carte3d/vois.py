import sys; from apprend import *
O=[]
for a in sys.argv[1:]:
    k,x,y=a.split(','); x,y=int(x),int(y); w=120; f=5.4; Z=np.load(f'/tmp/dec_{k}.npz'); s=(slice(y,y+w),slice(x,x+w)); C,Rr,B=[Z[q][s].astype(np.float32) for q in 'CRB']; q=cv2.resize(IMG[k][s],None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
    m=cv2.resize(B,(q.shape[1],q.shape[0]))>.5; e=m^(cv2.erode(m.astype(np.uint8),np.ones((5,5),np.uint8))>0); q[e]=(0,0,255)
    for i,j,r,v in sommets(C,Rr,.25): cv2.circle(q,(int((i+.5)*f),int((j+.5)*f)),int(r*f),(255,0,255) if v>.4 else (255,200,0),2)
    for i in range(0,w,20): cv2.putText(q,str(i),(int(i*f),10),0,.36,(255,255,255),1); cv2.putText(q,str(i),(0,int(i*f)+10),0,.36,(255,255,255),1)
    cv2.putText(q,a,(200,14),0,.5,(0,255,255),1); O.append(q)
n=3; cv2.imwrite('/tmp/k.jpg',np.vstack([np.hstack(O[i:i+n]) for i in range(0,len(O),n)]))
