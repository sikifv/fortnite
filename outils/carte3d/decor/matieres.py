# deux textures qui se répètent : des feuilles, et le détail du sol (R herbe, G neige, B terre)
import numpy as np,cv2,math
D='/home/claude/drop/site/data/'; R=np.random.default_rng(8); S=512
def rep(f,n):
    I=np.zeros((S*3,S*3),np.float32)+.42
    for _ in range(n):
        x,y=R.uniform(0,S,2); a=f(); 
        for i in (0,1,2):
            for j in (0,1,2): a(I,x+i*S,y+j*S)
    return I[S:2*S,S:2*S]
def feuille():
    l,w,an,c=R.uniform(26,44),R.uniform(10,17),R.uniform(0,360),float(np.clip(R.normal(.55,.2),.12,1))
    def f(I,x,y): cv2.ellipse(I,((x,y),(l*1.12,w*1.3),an),max(0,c-.26),-1,cv2.LINE_AA); cv2.ellipse(I,((x,y),(l,w),an),c,-1,cv2.LINE_AA); cv2.line(I,(int(x-math.cos(math.radians(an))*l*.4),int(y-math.sin(math.radians(an))*l*.4)),(int(x+math.cos(math.radians(an))*l*.4),int(y+math.sin(math.radians(an))*l*.4)),min(1,c+.12),1,cv2.LINE_AA)
    return f
F=cv2.GaussianBlur(rep(feuille,1500),(0,0),.8); cv2.imwrite(D+'feuilles.webp',cv2.resize((F*255).astype(np.uint8),(256,256),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88])
def brin():
    l,an,c=R.uniform(14,34),R.normal(-90,26),float(np.clip(R.normal(.5,.22),.05,1)); q=R.uniform(-9,9)
    def f(I,x,y): x2,y2=x+math.cos(math.radians(an))*l,y+math.sin(math.radians(an))*l; cv2.polylines(I,[np.int32([[x,y],[(x+x2)/2+q*.4,(y+y2)/2],[x2+q,y2]])],False,c,2,cv2.LINE_AA)
    return f
def bruit(L):
    a=np.zeros((S,S),np.float32)
    for s,w in L: b=cv2.GaussianBlur(np.tile(R.normal(size=(S,S)).astype(np.float32),(3,3)),(0,0),s)[S:2*S,S:2*S]; a+=b/b.std()*w
    return a/a.std()
H=rep(brin,5200); H=(H-H.mean())/H.std()*.17+.5+bruit([(22,1)])*.05
N=.5+bruit([(3,.5),(10,1),(26,1.2)])*.15; g=bruit([(1.1,1),(4,.8),(14,.7)]); T=.5+g*.13
for _ in range(260):
    x,y,r=R.uniform(0,S),R.uniform(0,S),R.uniform(2,6)
    for i in (-S,0,S):
        for j in (-S,0,S): cv2.circle(T,(int(x+i),int(y+j+1)),int(r),.22,-1,cv2.LINE_AA); cv2.circle(T,(int(x+i),int(y+j)),int(r),float(R.uniform(.55,.85)),-1,cv2.LINE_AA)
T=cv2.GaussianBlur(T,(0,0),.8); o=np.dstack([T,N,H]); cv2.imwrite(D+'detail.webp',(np.clip(o,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80]); import os; print([os.path.getsize(D+n)//1024 for n in('feuilles.webp','detail.webp')],'Ko')
