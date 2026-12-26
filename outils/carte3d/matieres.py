# fabrique les 8 matières et les range dans deux grandes images (4 x 2 cases de 1024) : couleur relative, et relief
import numpy as np,cv2,ctypes
C=ctypes.CDLL('/tmp/ter/matieres.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); C.matiere.argtypes=[ctypes.c_int,fp,fp]; D='/home/claude/drop/site/data/'; A=np.zeros((2048,4096,3),np.uint8); B=A.copy(); vue=[]
for k in range(8):
    c=np.zeros((1024,1024,3),np.float32); n=c.copy(); C.matiere(k,c,n); c/=c.reshape(-1,3).mean(0); n[...,:2]=np.clip(n[...,:2],-1,1); lo,hi=np.percentile(n[...,2],[1,99]); n[...,2]=np.clip((n[...,2]-lo)/(hi-lo),0,1)
    s=(slice(k//4*1024,k//4*1024+1024),slice(k%4*1024,k%4*1024+1024)); A[s]=np.clip(c[...,::-1]*.5*255+.5,0,255); B[s]=np.clip(np.dstack([n[...,2],n[...,1]*.5+.5,n[...,0]*.5+.5])*255+.5,0,255)
    li=np.clip((n[...,0]*-.5+n[...,1]*-.4+.75),0,1.4)/.9; vue.append(np.clip(c*li[...,None]*np.float32([[.42,.60,.15],[.92,.95,1],[.93,.80,.62],[.60,.40,.23],[.58,.55,.53],[.64,.63,.61],[.55,.36,.2],[.33,.31,.32]][k])*255,0,255)[...,::-1])
cv2.imwrite(D+'sol-couleur.webp',A,[cv2.IMWRITE_WEBP_QUALITY,80]); cv2.imwrite(D+'sol-relief.webp',B,[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite('/tmp/k.jpg',cv2.resize(np.vstack([np.hstack(vue[:4]),np.hstack(vue[4:])]),(2000,1000),interpolation=3),[1,93])
