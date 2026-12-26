# les matières vues de près, dessinées par nous, qui se répètent sans couture. mat-a : herbe, neige, sable, terre ; roc : pente x, pente y, clarté
import numpy as np,cv2
from scipy.spatial import cKDTree
S=1024; rng=np.random.default_rng(12); D='/home/claude/drop/site/data/'
def br(f,g=None): # bruit sans couture
    z=(g or rng).normal(size=(f,f)).astype(np.float32); z=np.pad(z,3,mode='wrap'); u=S//f; b=cv2.resize(z,((f+6)*u,)*2,interpolation=cv2.INTER_CUBIC); r=b[3*u:3*u+f*u,3*u:3*u+f*u]; return cv2.resize(r,(S,S),interpolation=cv2.INTER_CUBIC) if r.shape[0]!=S else r
def Gw(a,s): p=int(s*4)+2; return cv2.GaussianBlur(np.pad(a.astype(np.float32),p,mode='wrap'),(0,0),s)[p:-p,p:-p]
n01=lambda a,lo=1,hi=99:np.clip((a-np.percentile(a,lo))/(np.percentile(a,hi)-np.percentile(a,lo)),0,1)
# herbe : grandes nappes douces, touffes, brins peints
h=br(4)*.7+br(8)*.6+br(16)*.45+br(32)*.28; im=np.zeros((S,S),np.float32)
for i in range(26000):
    x,y=rng.integers(0,S,2); a=rng.normal(-1.57,.5); l=rng.uniform(5,13); v=float(rng.uniform(-1,1)); p=(int(x),int(y)); q=(int(x+np.cos(a)*l),int(y+np.sin(a)*l))
    for ox in((0,) if 16<x<S-16 else (-S,0,S)):
        for oy in((0,) if 16<y<S-16 else (-S,0,S)): cv2.line(im,(p[0]+ox,p[1]+oy),(q[0]+ox,q[1]+oy),v,1,cv2.LINE_AA)
herbe=n01(h*.55+Gw(im,.7)*.55)
neige=n01(br(4)*.5+br(8)*.8+br(16)*.5+Gw(rng.normal(size=(S,S)),1.2)*.9)
yy,xx=np.mgrid[0:S,0:S]/S; o=br(4)*.05+br(8)*.03; sable=n01(np.sin((yy*22+o*9)*2*np.pi)*.42+br(8)*.55+br(32)*.25+Gw(rng.normal(size=(S,S)),.8)*.9)
def cailloux(n,g):
    P=g.uniform(0,S,(n,2)); Q=np.vstack([P+[a,b] for a in(-S,0,S) for b in(-S,0,S)]); t=cKDTree(Q); d,i=t.query(np.column_stack([a.ravel() for a in np.mgrid[0:S,0:S]]),k=2); return d[:,0].reshape(S,S),d[:,1].reshape(S,S),(i[:,0]%n).reshape(S,S)
d1,d2,i1=cailloux(2600,rng); ton=rng.uniform(-1,1,2600)[i1]; ca=np.clip((d2-d1)/7,0,1); terre=n01(br(8)*.5+br(16)*.4+br(64)*.35+(ca*.9+ton*.5)*(rng.random(2600)[i1]<.30)*1.2+Gw(rng.normal(size=(S,S)),1.)*.5)
# la roche : de grandes facettes planes, leurs arêtes claires, des fissures
def facettes(n,g,rel):
    P=g.uniform(0,S,(n,2)); nx,ny=g.normal(0,rel,(2,n)); Q=np.vstack([P+[a,b] for a in(-S,0,S) for b in(-S,0,S)]); t=cKDTree(Q); dy,dx=br(16)*6+br(32)*4,br(16)*6+br(32)*4; g0=np.mgrid[0:S,0:S].astype(np.float32); d,i=t.query(np.column_stack([(g0[0]+dy).ravel(),(g0[1]+dx).ravel()]),k=2); ii=(i[:,0]%n).reshape(S,S); v=Q[i[:,0]]; hh=(((g0[0].ravel()+0)-v[:,0])*ny[ii.ravel()]+((g0[1].ravel()+0)-v[:,1])*nx[ii.ravel()]).reshape(S,S); return nx[ii],ny[ii],np.clip((d[:,1]-d[:,0]).reshape(S,S)/16,0,1),g.uniform(-1,1,n)[ii]
ax,ay,ab,at=facettes(34,rng,.42); bx,by,bb,bt=facettes(230,rng,.26); sx,sy=ax+bx*.75,ay+by*.75; sx,sy=Gw(sx,2.2),Gw(sy,2.2); f=br(32)*.5+br(64)*.4; sx+=cv2.Sobel(np.pad(f,2,mode='wrap'),cv2.CV_32F,1,0)[2:-2,2:-2]*.05; sy+=cv2.Sobel(np.pad(f,2,mode='wrap'),cv2.CV_32F,0,1)[2:-2,2:-2]*.05
cl=.5+at*.13+bt*.08+Gw((1-ab)**3,1.5)*.08+Gw((1-bb)**4,1)*.05-.34*Gw(np.clip(1-ab*5,0,1)*(br(16)>.4),1.1)+br(16)*.03+Gw(rng.normal(size=(S,S)),1)*.05
im=lambda a:np.uint8(np.clip(a,0,1)*255+.5)
def ecrit(n,B,G_,R,q=88): cv2.imwrite(D+n,cv2.merge([im(B),im(G_),im(R)]),[cv2.IMWRITE_WEBP_QUALITY,q])
ecrit('mat-a.webp',sable,neige,herbe,84); ecrit('mat-b.webp',np.clip(cl,0,1),.5+sy*.62,.5+sx*.62,92); cv2.imwrite(D+'mat-c.webp',im(terre),[cv2.IMWRITE_WEBP_QUALITY,84])
cv2.imwrite('/tmp/k.jpg',np.hstack([im(q) for q in (herbe,neige,sable,terre,cl)])[::2,::2])
