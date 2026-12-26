# premier plan du printemps : village fleuri, moulin, moutons, rivière et son pont, grands arbres, herbes hautes et fleurs
import sys,random,math,re,json
sys.path.insert(0,'..'); src=open('../scene.py').read(); exec(compile(src[:src.index("if __name__")] if "if __name__" in src else src.split("\nD={}")[0],'scene','exec'))
R=random.Random(21); b=''; MOU=[]
def tons(*c): return c
VERT=tons('#1d5a41','#2b7450','#3f9158','#62ad5b','#93ca63','#c3e27e'); CLAIR=tons('#2f7a4b','#4a9a55','#6fb85a','#97d066','#c0e57a','#e2f4a6'); ROSE=tons('#b04a78','#d26a97','#ea8bb1','#f7aeca','#fdd0e0','#fff0f5'); BLANC=tons('#c98aa6','#e3adc2','#f3cbda','#fbe2ea','#fff3f7','#ffffff')
def bois(x,y,h,w,c='#5b3f36',cl='#7d5a4b'):
    t=h*.052; o=f'<path d="M{f(x-t*1.5)} {f(y)}C{f(x-t*.7)} {f(y-h*.1)} {f(x-t*.8)} {f(y-h*.3)} {f(x-t*.6)} {f(y-h*.5)}H{f(x+t*.6)}C{f(x+t*.9)} {f(y-h*.3)} {f(x+t*.7)} {f(y-h*.1)} {f(x+t*1.6)} {f(y)}Z" fill="{c}"/><path d="M{f(x-t*1.1)} {f(y-1)}C{f(x-t*.4)} {f(y-h*.1)} {f(x-t*.5)} {f(y-h*.3)} {f(x-t*.4)} {f(y-h*.5)}" stroke="{cl}" stroke-width="{f(t*.45)}" fill="none"/>'
    for a,l in ((-.75,.32),(.7,.30),(-.35,.34),(.32,.36)): o+=f'<path d="M{f(x)} {f(y-h*.40)}Q{f(x+math.sin(a)*h*l*.35)} {f(y-h*.50)} {f(x+math.sin(a)*h*l)} {f(y-h*.40-math.cos(a)*h*l)}" stroke="{c}" stroke-width="{f(t*.75)}" fill="none" stroke-linecap="round"/>'
    return o
def arbre(x,y,h,P,fl=None,n=230,large=.42):
    # la couronne : des centaines de touffes, sombres dessous, claires vers le soleil
    o=bois(x,y,h,1); L=[]; G=[(x+R.uniform(-1,1)*h*large*.62,y-h*R.uniform(.52,.86),h*R.uniform(.15,.25)) for _ in range(9)]+[(x,y-h*.70,h*.30)]
    for _ in range(n):
        gx,gy,gr=R.choice(G); a=R.uniform(0,6.283); d=math.sqrt(R.random()); X=gx+math.cos(a)*gr*d; Y=gy+math.sin(a)*gr*d*.86; nx,ny=(X-x)/(h*large),(Y-(y-h*.70))/(h*.32); lx,ly=(X-gx)/gr,(Y-gy)/gr; l=.46-.24*nx-.30*ny-.20*lx-.24*ly+R.gauss(0,.10); L.append((l,X,Y,h*R.uniform(.026,.055)*(1 if n<400 else .52)))
    for gx,gy,gr in G: o+=f'<circle cx="{f(gx)}" cy="{f(gy)}" r="{f(gr*.98)}" fill="{P[1]}"/>'
    for l,X,Y,r in sorted(L): o+=f'<circle cx="{f(X)}" cy="{f(Y)}" r="{f(r*(1.25-l*.5))}" fill="{P[max(0,min(5,int(l*6)))]}"/>'
    if fl:
        for l,X,Y,r in R.sample(L,int(n*(.16 if n<400 else .07))): o+=fleur5(X,Y,h*R.uniform(.018,.028),R.choice(fl),'#e2608d',R.uniform(0,6))
    return o+f'<ellipse cx="{f(x+h*.05)}" cy="{f(y+1)}" rx="{f(h*.30)}" ry="{f(h*.022)}" fill="#1f5c3a" opacity=".28"/>'
def buisson(x,y,r,P,c=None):
    o='';L=[]
    for _ in range(46): a=R.uniform(3.14,6.283); d=math.sqrt(R.random()); X=x+math.cos(a)*r*1.3*d; Y=y+math.sin(a)*r*d; L.append((.55-.3*(X-x)/r/1.3-.45*(Y-y+r*.5)/r+R.gauss(0,.09),X,Y))
    o+=f'<ellipse cx="{f(x)}" cy="{f(y-r*.35)}" rx="{f(r*1.25)}" ry="{f(r*.55)}" fill="{P[1]}"/>'
    for l,X,Y in sorted(L): o+=f'<circle cx="{f(X)}" cy="{f(min(Y,y-r*.1))}" r="{f(r*.19)}" fill="{P[max(0,min(5,int(l*6)))]}"/>'
    if c:
        for l,X,Y in R.sample(L,16): o+=f'<circle cx="{f(X)}" cy="{f(min(Y,y-r*.14))}" r="{f(r*.085)}" fill="{R.choice(c)}"/>'
    return o
def maison(x,y,w,d=1,mur='#fbeede',toit=('#d9694f','#b84f3c','#ee8a6a')):
    h=w*.50; t=w*.40; L=w*.85*d; x0,x1=x-w/2,x+w/2; ra=y-h-t; xe=x1 if d>0 else x0; q=lambda P,c:f'<path d="M'+'L'.join(f'{f(a)} {f(e)}' for a,e in P)+f'Z" fill="{c}"/>'
    o=q([(xe,y),(xe+L,y-w*.05),(xe+L,y-h-w*.05),(xe,y-h)],'#dcc6b4')+q([(x0,y),(x0,y-h),(x,ra),(x1,y-h),(x1,y)],mur)
    for i in range(2): a=xe+L*(.20+.40*i); c=y-h*.70-w*.02; o+=f'<rect x="{f(min(a,a+w*.17*d))}" y="{f(c)}" width="{f(w*.17)}" height="{f(w*.20)}" fill="#5f8fae"/><path d="M{f(a+w*.085*d)} {f(c)}v{f(w*.20)}" stroke="#fff" stroke-width="{f(w*.018)}"/><rect x="{f(min(a,a+w*.17*d)-w*.02)}" y="{f(c+w*.19)}" width="{f(w*.21)}" height="{f(w*.045)}" fill="#7a5a44"/>'+''.join(f'<circle cx="{f(min(a,a+w*.17*d)+w*.02+k*w*.043)}" cy="{f(c+w*.185)}" r="{f(w*.03)}" fill="{["#ff6f91","#ffd34d","#fff"][k%3]}"/>' for k in range(5))
    for s in (-.27,.27): c=y-h*.74; a=x+s*w; o+=f'<rect x="{f(a-w*.075)}" y="{f(c)}" width="{f(w*.15)}" height="{f(w*.19)}" fill="#6fa3c4"/><path d="M{f(a)} {f(c)}v{f(w*.19)}M{f(a-w*.075)} {f(c+w*.09)}h{f(w*.15)}" stroke="#fff" stroke-width="{f(w*.018)}"/><path d="M{f(a-w*.125)} {f(c)}h{f(w*.045)}v{f(w*.19)}h{f(-w*.045)}zM{f(a+w*.08)} {f(c)}h{f(w*.045)}v{f(w*.19)}h{f(-w*.045)}z" fill="#5fa27a"/>'
    o+=f'<path d="M{f(x-w*.075)} {f(y)}v{f(-w*.24)}a{f(w*.075)} {f(w*.075)} 0 0 1 {f(w*.15)} 0v{f(w*.24)}z" fill="#8a5a3e"/><circle cx="{f(x)}" cy="{f(y-h-w*.10)}" r="{f(w*.055)}" fill="#6fa3c4" stroke="#fff" stroke-width="{f(w*.02)}"/>'
    e=w*.10; dx=w*.10; o+=q([(x,ra-e*.6),(x+L,ra-e*.6-w*.05),(xe+L+dx*d,y-h+w*.03),(xe+dx*d,y-h+w*.08)],toit[0])
    for k in range(1,5): u=k/5; a0=(x+(xe+dx*d-x)*u,ra-e*.6+(y-h+w*.08-ra+e*.6)*u); o+=f'<path d="M{f(a0[0])} {f(a0[1])}L{f(a0[0]+L)} {f(a0[1]-w*.05)}" stroke="{toit[1]}" stroke-width="{f(w*.016)}" opacity=".6"/>'
    for s in (-1,1): o+=f'<path d="M{f(x)} {f(ra-e*.6)}L{f(x+s*(w/2+dx))} {f(y-h+w*.08)}v{f(w*.075)}L{f(x)} {f(ra+w*.045)}Z" fill="{toit[2] if s<0 else toit[1]}"/>'
    cx=x+L*.6; o+=f'<path d="M{f(cx-w*.055)} {f(ra+w*.02)}v{f(-w*.24)}h{f(w*.11)}v{f(w*.24)}z" fill="#c9a08a"/><rect x="{f(cx-w*.07)}" y="{f(ra-w*.25)}" width="{f(w*.14)}" height="{f(w*.04)}" fill="#8f6a58"/>'
    for _ in range(16): a=x0+R.uniform(-.02,.16)*w; o+=f'<circle cx="{f(a)}" cy="{f(y-R.uniform(0,.85)*h)}" r="{f(w*R.uniform(.02,.036))}" fill="{R.choice(VERT[1:5])}"/>' # le lierre
    return o+f'<ellipse cx="{f(x+L*.35)}" cy="{f(y+1)}" rx="{f(w*1.1)}" ry="{f(w*.05)}" fill="#1f5c3a" opacity=".25"/>'
def mouton(x,y,r,d=1):
    o=f'<path d="M{f(x-r*.6)} {f(y)}v{f(-r*.8)}M{f(x-r*.25)} {f(y+r*.05)}v{f(-r*.8)}M{f(x+r*.35)} {f(y)}v{f(-r*.8)}M{f(x+r*.7)} {f(y+r*.05)}v{f(-r*.8)}" stroke="#4a4350" stroke-width="{f(r*.17)}" stroke-linecap="round"/>'
    for a,e,q in ((-.7,-1.05,.5),(-.25,-1.3,.55),(.3,-1.3,.55),(.75,-1.05,.5),(-.4,-.85,.5),(.15,-.8,.55),(.6,-.8,.45)): o+=f'<circle cx="{f(x+a*r)}" cy="{f(y+e*r)}" r="{f(q*r)}" fill="{"#fffdf6" if e<-1 else "#eee6da"}"/>'
    hx=x+d*r*1.25; return o+f'<ellipse cx="{f(hx)}" cy="{f(y-r*1.05)}" rx="{f(r*.34)}" ry="{f(r*.44)}" fill="#4a4350" transform="rotate({-18*d} {f(hx)} {f(y-r*1.05)})"/><ellipse cx="{f(hx-d*r*.32)}" cy="{f(y-r*1.32)}" rx="{f(r*.26)}" ry="{f(r*.12)}" fill="#4a4350"/><circle cx="{f(hx+d*r*.08)}" cy="{f(y-r*1.14)}" r="{f(r*.06)}" fill="#fff"/>'
def canard(x,y,r,d=1,c='#fff'): return f'<path d="M{f(x-d*r)} {f(y-r*.35)}Q{f(x)} {f(y-r*.8)} {f(x+d*r*.55)} {f(y-r*.5)}L{f(x+d*r*.55)} {f(y-r*1.0)}A{f(r*.34)} {f(r*.34)} 0 1 {1 if d>0 else 0} {f(x+d*r*1.15)} {f(y-r*.95)}Q{f(x+d*r*1.2)} {f(y+r*.12)} {f(x)} {f(y+r*.1)}Q{f(x-d*r*.8)} {f(y+r*.1)} {f(x-d*r)} {f(y-r*.35)}Z" fill="{c}"/><path d="M{f(x+d*r*1.15)} {f(y-r*1.1)}l{f(d*r*.42)} {f(r*.12)}l{f(-d*r*.42)} {f(r*.14)}z" fill="#ff9d3d"/><circle cx="{f(x+d*r*.95)}" cy="{f(y-r*1.12)}" r="{f(r*.07)}" fill="#23303a"/><path d="M{f(x-d*r*1.3)} {f(y+r*.2)}h{f(d*r*2.8)}" stroke="#fff" stroke-width="{f(r*.1)}" opacity=".7"/>'
g='<defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d86f"/><stop offset="1" stop-color="#6cbb62"/></linearGradient><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc765"/><stop offset="1" stop-color="#3f9a58"/></linearGradient><linearGradient id="ea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8f2"/><stop offset=".5" stop-color="#7cc8e2"/><stop offset="1" stop-color="#4fa9d0"/></linearGradient></defs>'
P2,s2=doux([1,2,4],398,12,12,'url(#g2)'); P3,s3=doux([1,3,5],438,6,41,'url(#g3)'); y2=lambda x:haut(P2,x); y3=lambda x:haut(P3,x)
# --- derrière : le moulin, le village, les arbres du fond
def moulin(x,y,h):
    o=f'<path d="M{f(x-h*.20)} {f(y)}L{f(x-h*.13)} {f(y-h*.72)}H{f(x+h*.13)}L{f(x+h*.20)} {f(y)}Z" fill="#fdf4e6"/><path d="M{f(x+h*.03)} {f(y)}L{f(x+h*.03)} {f(y-h*.72)}H{f(x+h*.13)}L{f(x+h*.20)} {f(y)}Z" fill="#e0cfbd"/><path d="M{f(x-h*.16)} {f(y-h*.71)}Q{f(x)} {f(y-h*1.08)} {f(x+h*.16)} {f(y-h*.71)}Z" fill="#c95a48"/><path d="M{f(x+h*.02)} {f(y-h*.71)}Q{f(x+h*.07)} {f(y-h*.92)} {f(x+.01*h)} {f(y-h*.89)}Q{f(x+h*.13)} {f(y-h*.88)} {f(x+h*.16)} {f(y-h*.71)}Z" fill="#a64537"/><path d="M{f(x-h*.055)} {f(y)}v{f(-h*.16)}a{f(h*.055)} {f(h*.055)} 0 0 1 {f(h*.11)} 0v{f(h*.16)}z" fill="#8a5a3e"/>'
    for e in (.34,.54): o+=f'<rect x="{f(x-h*.035)}" y="{f(y-h*e)}" width="{f(h*.07)}" height="{f(h*.085)}" rx="{f(h*.02)}" fill="#6fa3c4" stroke="#fff" stroke-width="{f(h*.012)}"/>'
    MOU.append((x,y-h*.74,h*.52)); return o
b+=moulin(418,y2(418)-14,112)
for x,h,P,fl in ((36,96,VERT,0),(205,86,CLAIR,0),(500,98,VERT,0),(556,84,ROSE,1),(626,70,CLAIR,0),(972,78,VERT,0),(1040,92,BLANC,1),(1118,74,CLAIR,0),(1242,96,VERT,0),(1560,104,CLAIR,0)): b+=arbre(x,y2(x)+4,h,P,['#fff','#ffd6e4'] if fl else None,150)
for x,w,d,m,t in ((254,40,1,'#fbeede',None),(344,34,-1,'#fff6e2',('#6f8fb5','#54729a','#8facd0')),(1300,38,1,'#fff1ea',('#c9795a','#a85d43','#e39a78')),(1500,34,-1,'#fdf0da',None)): b+=maison(x,y2(x)+5,w,d,m,t or ('#d9694f','#b84f3c','#ee8a6a'))
b+=s2+herbe(P2,R,420,'#8ccb62',6,15)
# moutons, barrière, buissons
for x,dy,r,d in ((1160,16,8,1),(1196,24,9,-1),(1086,20,8,1),(1128,30,9.5,-1),(604,20,8,1),(650,28,8.5,-1)): b+=mouton(x,y2(x)+dy,r,d)
L=[]
for _ in range(150):
    x=R.uniform(0,W); y=y2(x)+R.uniform(12,42)
    if not 690<x<910: L.append((y,R.random(),x))
for y,k,x in sorted(L): b+=marg(x,y,R.uniform(9,16),R) if k<.45 else lav(x,y,R.uniform(13,22),R) if k<.8 else f'<circle cx="{f(x)}" cy="{f(y-6)}" r="2.6" fill="#ff5f5f"/><path d="M{f(x)} {f(y-4)}v6" stroke="#4d9a4f" stroke-width="1"/>'
d=''
for x0,n in ((236,11),(1256,11)):
    for i in range(n): x=x0+i*19; y=y2(x)+20; d+=f'<path d="M{f(x-3.2)} {f(y+3)}v-20l3.2-5l3.2 5v20z" fill="#fff"/><path d="M{f(x+.8)} {f(y+3)}v-24l2.4 4v20z" fill="#d9e6dc"/>'
    for k in (6,14): d+='<path d="M'+'L'.join(f'{f(x0-5+i*19)} {f(y2(x0+i*19)+20-k)}' for i in range(n+1))+'" stroke="#fff" stroke-width="3" fill="none"/>'
b+=d
for x,r,c in ((232,13,['#ff8fb4','#fff']),(452,14,['#fff','#ffe08a']),(560,13,['#c9a4f5','#fff']),(960,13,['#ff8fb4','#ffd6e4']),(1252,15,['#ffd34d','#fff']),(1470,14,['#ff8fb4','#fff'])): b+=buisson(x,y2(x)+26,r,VERT if r%2 else CLAIR,c)
# --- devant : les grands arbres
for x,h,P,fl in ((110,232,ROSE,1),(1430,262,ROSE,1),(-4,206,VERT,0),(1594,236,VERT,0)): b+=arbre(x,y2(x)+30,h,P,['#fff','#ffe6ef','#ffd3e1'] if fl else None,1900,.46)
b+=s3+herbe(P3,R,620,'#5fb457',9,24)+herbe(P3,R,320,'#8fd06a',7,18)
b+='<path d="M774 386C802 393 744 400 752 411S690 428 676 440S652 452 646 460H948C944 450 926 444 910 434S842 424 828 411S842 396 796 386Z" fill="#e8dcb4"/><path d="M778 386C806 393 750 400 758 411S698 429 686 441S662 453 656 460H938C934 450 916 445 900 435S834 424 822 411S836 396 792 386Z" fill="url(#ea)"/><path d="M772 398q12 5 32 1M764 412q26 6 48 0M742 425q30 7 72 1M700 446q44 7 92 0M820 450q34 6 72 0M724 455q50 5 100 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>'
for x,y,r in ((744,421,8),(840,418,8),(684,440,12),(908,440,13),(668,453,10),(926,454,11),(716,430,6),(872,429,6)): b+=f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{f(r*.55)}" fill="#98a49d"/><ellipse cx="{f(x-r*.15)}" cy="{f(y-r*.16)}" rx="{f(r*.72)}" ry="{f(r*.32)}" fill="#cdd6cc"/>'
b+=PONT.replace('<g','<g transform="translate(0 27)"',1) if PONT.startswith('<g') else f'<g transform="translate(0 27)">{PONT}</g>'
for x,y,r in ((738,452,9),(760,456,7),(858,455,9)): b+=f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{f(r*.38)}" fill="#4fa65c"/><path d="M{x} {y}l{r} {f(-r*.2)}v{f(r*.3)}z" fill="#6fc0dc"/>'+fleur5(x-2,y-2,5,'#ffc2d6','#ffd34d',0,9)
b+=canard(800,446,8,1)+canard(826,452,6,1,'#ffe07a')+canard(841,453,5,1,'#ffe07a')
for x0 in (676,916):
    for i in range(9): x=x0+R.uniform(-13,13); h=R.uniform(22,42); b+=f'<path d="M{f(x)} 460q{f(R.uniform(-3,3))} {f(-h*.6)} {f(R.uniform(-4,4))} {f(-h)}" stroke="#4d9150" stroke-width="1.6" fill="none"/>'+(f'<rect x="{f(x-1.8)}" y="{f(460-h-3)}" width="3.6" height="11" rx="1.8" fill="#8a5a3e"/>' if i%2 else '')
T=[('#ff6f91','#ff93ac'),('#ffcf5a','#ffe08d'),('#ff8f6b','#ffb092'),('#c58cf0','#d9b1f7'),('#fff','#ffe9f0')]; L=[]
for g0 in range(34):
    gx=R.choice((R.uniform(0,640),R.uniform(950,W))); c=R.choice(T)
    for _ in range(R.randint(3,6)): L.append((R.uniform(446,460),gx+R.gauss(0,20),c,R.random()))
for y,x,c,k in sorted(L): b+=tulipe(x,y,R.uniform(26,42),*c) if k<.72 else marg(x,y,R.uniform(22,34),R)
v=svg(g+b).replace('.500','.5'); open('avant.svg','w').write(v); json.dump(dict(moulin=[[round(a/1600,4),round(c/460,4),round(r,1)] for a,c,r in MOU]),open('points.json','w')); print(len(v)//1024,'Ko',MOU)
