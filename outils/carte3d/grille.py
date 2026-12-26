import cv2,numpy as np,sys
D='/home/claude/drop/site/data/'
def g(k,x,y,w=120,f=8):
    I=cv2.imread(D+k+'-ile.webp')[y:y+w,x:x+w]; q=cv2.resize(I,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
    for i in range(0,w,10):
        c=(255,255,255) if i%50 else (0,255,255); cv2.line(q,(i*f,0),(i*f,w*f),c,1); cv2.line(q,(0,i*f),(w*f,i*f),c,1)
        if i%20==0:
            for a in ((i*f+2,10),(2,i*f+10)): cv2.putText(q,str(i),a,0,.38,(0,0,0),3); cv2.putText(q,str(i),a,0,.38,(255,255,255),1)
    return q
A=[a.split(',') for a in sys.argv[1:]]
cv2.imwrite('/tmp/g.png',np.hstack([g(k,int(x),int(y)) for k,x,y in A]))
