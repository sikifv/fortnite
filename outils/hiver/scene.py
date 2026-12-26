# décors de saison, dessinés par nous : 1600 x 460, posés en bas de l'écran
import random,math,re
W,H=1600,460
def crete(n,y0,amp,rug,seed):
    R=random.Random(seed); P=[(0,y0+R.uniform(-amp,amp)*.4),(W,y0+R.uniform(-amp,amp)*.4)]; a=amp
    for _ in range(n):
        Q=[P[0]]
        for (x0,a0),(x1,b0) in zip(P,P[1:]): Q+= [((x0+x1)/2+R.uniform(-.12,.12)*(x1-x0),(a0+b0)/2+R.uniform(-a,a)),(x1,b0)]
        P=Q; a*=rug
    return P
f=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
def poly(P,c,o=1): return f'<path d="M0 {H}L'+' '.join(f(x)+' '+f(min(H,y)) for x,y in P)+f' {W} {H}Z" fill="{c}"'+(f' opacity="{o}"' if o<1 else '')+'/>'
def doux(ks,y0,amp,seed,c,o=1):
    R=random.Random(seed); ph=[R.uniform(0,6.3) for _ in ks]; P=[(x,y0+sum(amp/k**.8*math.sin(x/W*6.283*k+p) for k,p in zip(ks,ph))) for x in range(0,W+1,40)]
    d=f'M0 {H}L0 {f(P[0][1])}'
    for (x0,y),(x1,y1) in zip(P,P[1:]): d+=f'Q{f(x0)} {f(y)} {f((x0+x1)/2)} {f((y+y1)/2)}'
    return P,d and f'<path d="{d}L{W} {f(P[-1][1])}L{W} {H}Z" fill="{c}"'+(f' opacity="{o}"' if o<1 else '')+'/>'
haut=lambda P,x:next(((y0+(y1-y0)*(x-x0)/((x1-x0) or 1)) for (x0,y0),(x1,y1) in zip(P,P[1:]) if x0<=x<=x1),P[-1][1])
SYM={}
def sym(cle,corps):
    if cle not in SYM: SYM[cle]=('s%d'%len(SYM),corps)
    return SYM[cle][0]
def defs(b):
    u=[(i,c) for i,c in SYM.values() if f'#{i}"' in b]; return ('<defs>'+''.join(f'<g id="{i}">{c}</g>' for i,c in u)+'</defs>' if u else '')+b
def svg(b): b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice">{b}</svg>'
def pin(x,y,h,c):
    w=h*.42; return f'<path d="M{f(x)} {f(y-h)}l{f(w*.28)} {f(h*.34)}h{f(-w*.09)}l{f(w*.24)} {f(h*.3)}h{f(-w*.1)}l{f(w*.27)} {f(h*.36)}h{f(-w*1.2)}l{f(w*.27)} {f(-h*.36)}h{f(-w*.1)}l{f(w*.24)} {f(-h*.3)}h{f(-w*.09)}z" fill="{c}"/>'
def pinN(x,y,h,c,R,n='#e9f4fc'):
    b=f'<path d="M{f(x-h*.03)} {f(y)}v{f(-h*.12)}h{f(h*.06)}v{f(h*.12)}z" fill="#3a2a2a"/>'
    for k,(b0,hh,w) in enumerate(((.08,.42,.27),(.32,.38,.215),(.55,.45,.155))): # trois étages, chacun avec sa neige
        yb=y-h*b0; yt=yb-h*hh; l=w*h; Z=[]; m=6
        b+=f'<path d="M{f(x)} {f(yt)}L{f(x+l)} {f(yb)}Q{f(x)} {f(yb+h*.05)} {f(x-l)} {f(yb)}Z" fill="{c}"/>'
        for i in range(m+1): u=1-2*i/m; Z.append((x+u*l*.93,yb-h*hh*(1-abs(u)*.93)*(.10 if i%2 else .0)-(h*.075 if i%2 else h*.012)*R.uniform(.8,1.3)))
        d=f'M{f(x)} {f(yt-1.5)}L{f(x+l*.95)} {f(yb-h*.012)}'+''.join(f'Q{f((a[0]+q[0])/2)} {f(max(a[1],q[1])-h*.10)} {f(q[0])} {f(q[1])}' for a,q in zip(Z,Z[1:]))+'Z'; b+=f'<path d="{d}" fill="{n}" opacity=".93"/>'
    return b
def pic(x,y,w,h,c,ombre,neige,R,nh=.36):
    n=7; G=[(x-w/2+(w/2)*k/n,y-h*(k/n)**1.12+(R.uniform(-1,1)*h*.045 if 0<k<n else 0)) for k in range(n+1)]; D=[(x+(w/2)*k/n,y-h*(1-k/n)**1.12+(R.uniform(-1,1)*h*.045 if 0<k<n else 0)) for k in range(1,n+1)]
    pts=lambda L:' '.join(f'{f(a)} {f(b)}' for a,b in L); b=f'<path d="M{pts(G+D)}Z" fill="{c}"/>'
    ar=[(x,y-h)]+[(x+R.uniform(-.03,.06)*w+(k*.012*w),y-h*(1-k/5)) for k in range(1,6)]; b+=f'<path d="M{pts(ar+[D[-1]]+D[-2::-1])}Z" fill="{ombre}"/>'
    g=[q for q in G if q[1]<y-h*(1-nh)]; d=[q for q in D if q[1]<y-h*(1-nh)]
    if len(g)>1 and d:
        l=g[0]; r=d[-1]; Z=[]; m=7
        for k in range(1,m): u=k/m; Z.append((r[0]+(l[0]-r[0])*u,(r[1]+(l[1]-r[1])*u)+(h*.075 if k%2 else -h*.03)*R.uniform(.6,1.2)))
        b+=f'<path d="M{pts(g+d+Z)}Z" fill="{neige}"/>'
    return b
def hiver():
    R=random.Random(9); b=''
    for x,w,h in ((60,420,190),(330,460,240),(640,420,176),(900,520,262),(1210,430,196),(1480,470,248)): b+=pic(x,330,w,h,'#3c78a6','#2f6590','#b9d9ee',R)
    for x,w,h in ((190,380,150),(520,460,186),(800,360,128),(1080,440,176),(1360,420,158),(1600,360,150)): b+=pic(x,372,w,h,'#28608d','#1f4f78','#93bcd9',R,.32)
    P,s=doux([1,2,3],352,14,7,'#2a5f8c')
    for i in range(50): x=R.uniform(0,W); b+=pinN(x,haut(P,x)+8,R.uniform(28,54),'#1b4a72',R,'#a9cbe3')
    b+=s; P,s=doux([1,2,4],402,14,9,'#7fa9c9')
    X=sorted(R.uniform(0,W) for _ in range(27))
    for x in X: h=R.uniform(56,122); b+=pinN(x,haut(P,x)+10,h,'#143a57',R)
    P2,s2=doux([1,3,4],428,9,21,'#a3c7e0'); P3,s3=doux([1,2,5],448,5,33,'#c9e0f0'); b+=s+s2+s3
    for _ in range(60): x=R.uniform(0,W); b+=f'<circle cx="{f(x)}" cy="{f(R.uniform(haut(P2,x)+4,H-3))}" r="{f(R.uniform(.8,1.9))}" fill="#fff" opacity=".8"/>'
    return svg(b)
def fleur5(x,y,r,c,co,rot=0,n=5):
    k=sym(('f',c,co,n),''.join(f'<ellipse cx="5.6" rx="5" ry="{3.6 if n<8 else 2.3}" transform="rotate({f(a*360/n)})" fill="{c}"/>' for a in range(n))+f'<circle r="2.4" fill="{co}"/>')
    return f'<use href="#{k}" transform="translate({f(x)} {f(y)}) rotate({f(math.degrees(rot))}) scale({r/10:.2f})"/>'
def cerisier(x,y,h,R,det=1):
    B=[]; b=''
    def br(x0,y0,a,l,w,p):
        x1=x0+math.cos(a)*l; y1=y0+math.sin(a)*l; cx=(x0+x1)/2+R.uniform(-.13,.13)*l; cy=(y0+y1)/2; B.append(f'<path d="M{f(x0)} {f(y0)}Q{f(cx)} {f(cy)} {f(x1)} {f(y1)}" stroke-width="{f(w)}"/>')
        if p: 
            for da in ((-.5,.42) if p<3 else (-.62,.02,.55)): br(x1,y1,a+da*R.uniform(.8,1.2),l*R.uniform(.62,.76),w*.6,p-1)
        else: T.append((x1,y1))
    T=[]; br(x,y,-1.5708+R.uniform(-.06,.06),h*.34,h*.075,3)
    b+=f'<path d="M{f(x-h*.09)} {f(y+3)}Q{f(x-h*.035)} {f(y-h*.02)} {f(x-h*.03)} {f(y-h*.12)}h{f(h*.06)}Q{f(x+h*.035)} {f(y-h*.02)} {f(x+h*.09)} {f(y+3)}Z" fill="#7b4c50"/><g stroke="#7b4c50" fill="none" stroke-linecap="round">{"".join(B)}</g>'
    N=int(26*det); P=[]
    for tx,ty in T:
        for _ in range(max(2,N//6)): P.append((tx+R.gauss(0,h*.075),ty+R.gauss(0,h*.055)))
    cx=sum(q[0] for q in P)/len(P); cy=sum(q[1] for q in P)/len(P)
    for c,k,dy in (('#e98aae',.105,.03),('#f6a8c4',.095,.0),('#ffc6da',.08,-.025),('#ffe0ea',.055,-.05)):
        for px,py in P:
            if R.random()<.82: b+=f'<circle cx="{f(px+R.gauss(0,h*.02))}" cy="{f(py+dy*h+R.gauss(0,h*.015))}" r="{f(h*k*R.uniform(.65,1.15))}" fill="{c}"/>'
    if det>1:
        for _ in range(int(34*det)): px,py=R.choice(P); b+=fleur5(px+R.gauss(0,h*.05),py+R.gauss(0,h*.045),R.uniform(3.4,5.6)*h/250+1.6,R.choice(['#fff','#fff4f8','#ffd6e4']),'#e56b95',R.uniform(0,6))
    for _ in range(int(20*det)): a=R.gauss(0,h*.3); b+=f'<ellipse cx="{f(x+a)}" cy="{f(y+R.uniform(1,10))}" rx="{f(R.uniform(1.6,3.2))}" ry="1.3" fill="#ffbfd4"/>' # pétales au sol
    return b
def herbe(P,R,n,c,h0,h1):
    d=''
    for _ in range(n): x=R.uniform(0,W); y=haut(P,x)+2; h=R.uniform(h0,h1); k=R.uniform(-.45,.45)*h; d+=f'M{f(x-1.4)} {f(y)}Q{f(x)} {f(y-h*.6)} {f(x+k)} {f(y-h)}Q{f(x+1.2)} {f(y-h*.5)} {f(x+1.4)} {f(y)}z'
    return f'<path d="{d}" fill="{c}"/>'
def tulipe(x,y,h,c,c2): return f'<path d="M{f(x)} {f(y)}q{f(h*.03)} {f(-h*.4)} 0 {f(-h*.72)}" stroke="#3d8a55" stroke-width="{f(h*.055)}" fill="none"/><path d="M{f(x)} {f(y)}q{f(-h*.24)} {f(-h*.2)} {f(-h*.2)} {f(-h*.5)}q{f(h*.17)} {f(h*.16)} {f(h*.2)} {f(h*.5)}M{f(x)} {f(y)}q{f(h*.22)} {f(-h*.16)} {f(h*.19)} {f(-h*.42)}q{f(-h*.17)} {f(h*.14)} {f(-h*.19)} {f(h*.42)}" fill="#3f9159"/><path d="M{f(x-h*.13)} {f(y-h*.95)}q{f(h*.065)} {f(h*.07)} {f(h*.065)} {f(h*.08)}q{f(h*.02)} {f(-h*.1)} {f(h*.065)} {f(-h*.13)}q{f(h*.05)} {f(h*.03)} {f(h*.065)} {f(h*.13)}q0 {f(-h*.01)} {f(h*.065)} {f(-h*.08)}q{f(h*.05)} {f(h*.3)} {f(-h*.13)} {f(h*.32)}q{f(-h*.18)} {f(-h*.02)} {f(-h*.13)} {f(-h*.32)}z" fill="{c}"/><path d="M{f(x-h*.055)} {f(y-h*.9)}q{f(h*.055)} {f(-h*.09)} {f(h*.11)} 0q{f(h*.03)} {f(h*.2)} {f(-h*.055)} {f(h*.26)}q{f(-h*.085)} {f(-h*.06)} {f(-h*.055)} {f(-h*.26)}z" fill="{c2}"/>'
def marg(x,y,h,R): return f'<path d="M{f(x)} {f(y)}q{f(R.uniform(-3,3))} {f(-h*.5)} 0 {f(-h)}" stroke="#4f9a63" stroke-width="1.5" fill="none"/>'+fleur5(x,y-h,h*.3,'#fff','#ffc84a',R.uniform(0,1),9)
def lav(x,y,h,R): return f'<path d="M{f(x)} {f(y)}v{f(-h*.6)}" stroke="#5a9d6a" stroke-width="1.4"/>'+''.join(f'<ellipse cx="{f(x+(1.7 if k%2 else -1.7))}" cy="{f(y-h*.55-k*h*.06)}" rx="{f(2.6-k*.17)}" ry="2" fill="{R.choice(["#a98be8","#bfa4f2","#9477dd"])}"/>' for k in range(8))
PONT='<g stroke="#9a6b52" fill="none"><path d="M676 392Q762 346 850 392" stroke-width="9"/><path d="M678 370Q762 324 848 370" stroke-width="4"/><path d="M690 388v-22M720 374v-22M762 366v-22M804 374v-22M836 388v-22" stroke-width="4"/></g>'
def printemps():
    R=random.Random(8); b=''
    P,s=doux([1,2,3],196,26,14,'#dff3ea'); b+=s
    P0,a=doux([1,2,3],250,34,3,'#c6e9cf'); 
    for _ in range(26): x=R.uniform(0,W); r=R.uniform(7,15); y=haut(P0,x); b+=f'<ellipse cx="{f(x)}" cy="{f(y-r*.7)}" rx="{f(r)}" ry="{f(r*1.15)}" fill="{R.choice(["#a9d9b6","#b8e2c2","#f6c6d8","#9fd1ae"])}"/>'
    b+=a
    for k in range(5): P9,q=doux([1,2],266+k*13,22,3,'#d6f0d8',.35); b+=q if k%2 else ''
    P1,s1=doux([1,2,3],318,28,5,'#a8dcb4'); P2,s2=doux([1,2,4],388,18,12,'#86cb98'); P3,s3=doux([1,3,5],436,7,41,'#6bb980')
    for x,h in ((210,150),(640,92),(980,126),(1240,112)): b+=cerisier(x,haut(P1,x)+6,h,R,.8)
    b+=s1+herbe(P1,R,170,'#97d0a5',5,11)
    # le ruisseau, son petit pont et ses reflets
    b+='<path d="M770 316C800 330 736 344 748 360S716 382 712 404H824C828 388 792 376 800 358S824 332 786 316Z" fill="#a9dcef"/><path d="M778 326q6 8-6 16M768 356q10 8-4 20" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>'
    for x,h in ((1420,300),(90,214)): b+=cerisier(x,haut(P2,x)+8,h,R,1.5)
    # une barrière blanche
    d=''; 
    for i in range(13): x=1010+i*24; y=haut(P2,x)+4; b+=f'<path d="M{f(x-4)} {f(y)}v-28l4-6l4 6v28z" fill="#fff"/>'
    b+='<path d="'+'M'+' '.join(f'{f(1004+i*24)} {f(haut(P2,1004+i*24)-10)}' for i in range(14))+'M'+' '.join(f'{f(1004+i*24)} {f(haut(P2,1004+i*24)-22)}' for i in range(14))+'" stroke="#fff" stroke-width="4" fill="none"/>'
    ruis=lambda x:570<x<950
    b+=s2 if False else f'<g>{s2}</g>'
    b+=herbe(P2,R,260,'#72bd87',7,16)
    L=[]
    for _ in range(64):
        x=R.uniform(0,W); y=haut(P2,x)+R.uniform(16,44)
        if not ruis(x): L.append((y,R.random(),x))
    for y,k,x in sorted(L): b+=marg(x,y,R.uniform(13,20),R) if k<.5 else lav(x,y,R.uniform(17,27),R)
    b+=s3+herbe(P3,R,330,'#57a86e',9,22)+'<path d="M712 394C700 414 650 424 622 436S590 452 588 460H926C920 446 872 432 850 422S826 408 824 394Z" fill="#a9dcef"/><path d="M740 410q30 8 62 4M690 432q50 8 96-2M800 440q34 6 66 2M640 450q30 5 58 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/><g fill="#c9d2cf"><ellipse cx="706" cy="411" rx="9" ry="5"/><ellipse cx="838" cy="414" rx="11" ry="6"/><ellipse cx="640" cy="431" rx="10" ry="5"/><ellipse cx="880" cy="433" rx="8" ry="5"/></g>'+PONT; T=[('#ff6f91','#ff93ac'),('#ffcf5a','#ffe08d'),('#ff8f6b','#ffb092'),('#c58cf0','#d9b1f7'),('#fff','#ffe9f0')]; L=[]
    for g in range(15):
        gx=R.choice((R.uniform(0,560),R.uniform(960,W))); c=R.choice(T)
        for _ in range(R.randint(3,6)): L.append((R.uniform(446,460),gx+R.gauss(0,24),c))
    for y,x,c in sorted(L): b+=tulipe(x,y,R.uniform(30,46),*c)
    return svg(b)
def branche(): # une branche de cerisier qui entre par le coin en haut à droite
    R=random.Random(3); T=[]; B=''
    def br(x0,y0,a,l,w,p):
        nonlocal B
        x1=x0+math.cos(a)*l; y1=y0+math.sin(a)*l; B+=f'<path d="M{f(x0)} {f(y0)}Q{f((x0+x1)/2+R.uniform(-.1,.1)*l)} {f((y0+y1)/2+R.uniform(-.12,.05)*l)} {f(x1)} {f(y1)}" stroke-width="{f(w)}"/>'; T.extend([(x0+(x1-x0)*u,y0+(y1-y0)*u) for u in ((.45,.8,1) if p<3 else (.85,1))])
        if p: br(x1,y1,a+R.uniform(-.22,.12),l*.74,w*.68,p-1); br(x1,y1,a+R.choice((-.75,.7)),l*.55,w*.5,p-2 if p>1 else 0)
    br(620,20,2.86,190,15,4); br(560,2,2.45,120,8,2); b=f'<g stroke="#7b4c50" fill="none" stroke-linecap="round">{B}</g>'
    for x,y in T:
        for _ in range(3): b+=f'<circle cx="{f(x+R.gauss(0,13))}" cy="{f(y+R.gauss(0,11))}" r="{f(R.uniform(7,14))}" fill="{R.choice(["#f9b4cc","#ffcadb","#f49cbc"])}" opacity=".8"/>'
    for x,y in T:
        for _ in range(4): b+=fleur5(x+R.gauss(0,17),y+R.gauss(0,14),R.uniform(8,14),R.choice(['#fff','#ffe6ef','#ffd3e1','#ffbdd2']),'#e2608d',R.uniform(0,6))
    b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 300">{b}</svg>'
def palmier(x,y,h,s,c):
    t=(x+s*h*.22,y-h); b=f'<path d="M{f(x-h*.03)} {f(y)}Q{f(x+s*h*.02)} {f(y-h*.55)} {f(t[0]-h*.012)} {f(t[1])}L{f(t[0]+h*.012)} {f(t[1])}Q{f(x+s*h*.07)} {f(y-h*.5)} {f(x+h*.035)} {f(y)}Z" fill="{c}"/>'
    for a,l in ((-170,.42),(-140,.46),(-105,.36),(-70,.38),(-38,.46),(-8,.42),(24,.3),(158,.3)):
        r=math.radians(a); e=(t[0]+math.cos(r)*l*h,t[1]+math.sin(r)*l*h*.62+l*h*.32); m=(t[0]+math.cos(r)*l*h*.55,t[1]+math.sin(r)*l*h*.8-h*.035); n=(m[0],m[1]+h*.075)
        b+=f'<path d="M{f(t[0])} {f(t[1])}Q{f(m[0])} {f(m[1])} {f(e[0])} {f(e[1])}Q{f(n[0])} {f(n[1])} {f(t[0])} {f(t[1]+h*.015)}Z" fill="{c}"/>'
    return b
def ete():
    R=random.Random(5); y=300; b='<defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8f9c"/><stop offset="1" stop-color="#0a4b62"/></linearGradient><radialGradient id="s"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".62" stop-color="#ffc35c"/><stop offset="1" stop-color="#ff9a4a"/></radialGradient></defs>'
    b+=f'<circle cx="1395" cy="{y-20}" r="210" fill="#ffb052" opacity=".16"/><circle cx="1395" cy="{y-20}" r="150" fill="#ffb052" opacity=".2"/><circle cx="1395" cy="{y-20}" r="98" fill="url(#s)"/>'
    P,s=doux([1,2,3],y-14,16,31,'#5b2a63',.55); b+=s.replace(f'{W} {H}Z',f'{W} {y}L0 {y}Z').replace(f'M0 {H}',f'M0 {y}')
    b+=f'<rect y="{y}" width="{W}" height="{H-y}" fill="url(#m)"/>'
    for i in range(34): yy=y+4+i*4.6; w=(26+i*4.2)*R.uniform(.5,1.15); x=1395+R.uniform(-1,1)*(8+i*1.8); b+=f'<rect x="{f(x-w/2)}" y="{f(yy)}" width="{f(w)}" height="{f(1.6+i*.06)}" rx="1.5" fill="#ffd58a" opacity="{f(.75-i*.015)}"/>'
    for i in range(60): yy=R.uniform(y+8,H-6); w=R.uniform(14,60)*(.5+(yy-y)/120); b+=f'<rect x="{f(R.uniform(0,W))}" y="{f(yy)}" width="{f(w)}" height="1.6" rx="1" fill="#bff3ef" opacity=".22"/>'
    b+=f'<path d="M0 {H}V400Q150 372 330 408T560 {H}Z" fill="#1d1033"/><path d="M{W} {H}V414Q1500 392 1400 424T1270 {H}Z" fill="#1d1033"/>'
    return svg(b+palmier(120,402,250,1,'#1d1033')+palmier(235,412,180,-1,'#1d1033')+palmier(1560,424,230,-1,'#1d1033'))
FEU={'erable':('M50 5L57 22L67 15L66 37L84 28L81 40L97 45L84 55L88 63L63 66L67 76L52 71L52 97L48 97L48 71L33 76L37 66L12 63L16 55L3 45L19 40L16 28L34 37L33 15L43 22Z','M50 71V20M50 66L82 42M50 66L18 42M50 70L74 62M50 70L26 62'),'chene':('M50 4C61 8 62 16 57 22C70 19 74 31 63 37C78 36 80 48 66 53C78 54 76 68 62 69C60 78 55 81 52 83L52 98L48 98L48 83C45 81 40 78 38 69C24 68 22 54 34 53C20 48 22 36 37 37C26 31 30 19 43 22C38 16 39 8 50 4Z','M50 83V14M50 62L66 54M50 62L34 54M50 44L64 37M50 44L36 37'),'orme':('M50 4C80 24 82 58 52 83L52 98L48 98L48 83C18 58 20 24 50 4Z','M50 83V14M50 68L68 54M50 68L32 54M50 52L69 38M50 52L31 38M50 36L62 25M50 36L38 25'),'tremble':('M50 82C20 78 6 50 20 33C32 20 45 30 50 41C55 30 68 20 80 33C94 50 80 78 50 82ZM48.300 80L46 98L50 98L51.700 80Z','M50 80V46M50 72L72 48M50 72L28 48')}
COU=[('#d9661c','#8f3a0c'),('#b8361a','#701a0c'),('#eda92f','#a86a10'),('#8f2718','#541109'),('#e2852a','#98500f'),('#c9471f','#7d220c')]
def feuille(k,x,y,t,rot,c,plat=1): a,v=FEU[k]; e=t/100; i=sym((k,c),f'<path d="{a}" transform="translate(-50 -50)" fill="{c[0]}"/><path d="{v}" transform="translate(-50 -50)" stroke="{c[1]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>'); return f'<use href="#{i}" transform="translate({f(x)} {f(y)}) rotate({f(rot)}) scale({e:.3f} {e*plat:.3f})"/>'
def feuilles():
    K=['erable','chene','orme','tremble','erable','orme','erable','chene']; b=defs(''.join(feuille(k,50+i*100,50,92,0,COU[i%6]) for i,k in enumerate(K))); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 100">{b}</svg>'
def brancheA():
    R=random.Random(11); T=[]; B=''
    def br(x0,y0,a,l,w,p):
        nonlocal B
        x1=x0+math.cos(a)*l; y1=y0+math.sin(a)*l; B+=f'<path d="M{f(x0)} {f(y0)}Q{f((x0+x1)/2+R.uniform(-.1,.1)*l)} {f((y0+y1)/2+R.uniform(-.12,.05)*l)} {f(x1)} {f(y1)}" stroke-width="{f(w)}"/>'; T.extend([(x0+(x1-x0)*u,y0+(y1-y0)*u) for u in ((.5,.85,1) if p<3 else (.9,1))])
        if p: br(x1,y1,a+R.uniform(-.2,.14),l*.74,w*.68,p-1); br(x1,y1,a+R.choice((-.75,.7)),l*.55,w*.5,p-2 if p>1 else 0)
    br(620,18,2.86,190,14,4); br(565,2,2.4,125,7,2); b=f'<g stroke="#3a1a10" fill="none" stroke-linecap="round">{B}</g>'
    for x,y in T:
        for _ in range(3): b+=feuille(R.choice(['erable','erable','orme','chene']),x+R.gauss(0,17),y+R.gauss(4,14),R.uniform(24,40),R.uniform(110,250),R.choice(COU),R.uniform(.75,1))
    b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 300">{b}</svg>'
def bordA(): # des feuilles tombées sur le bord des cartes
    R=random.Random(21); L=[]; w=900
    for gx,n in ((70,6),(210,2),(330,4),(455,1),(560,7),(700,2),(815,5)):
        for _ in range(n): L.append((gx+R.gauss(0,24),R.uniform(20,31),R.uniform(15,25)))
    R.shuffle(L); b=''
    for x,y,t in L:
        q=(R.choice(list(FEU)),y,t,R.uniform(0,360),R.choice(COU),R.uniform(.55,1))
        for dx in (0,-w,w): b+=feuille(q[0],x+dx,*q[1:]) if -30<x+dx<w+30 else ''
    b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} 44" preserveAspectRatio="none">{b}</svg>'
def tasA(): # le tapis de feuilles tout en bas
    R=random.Random(5); w=1200; b=''; L=[(R.uniform(0,w),R.uniform(34,96),R.uniform(22,38)) for _ in range(250)]
    for x,y,t in sorted(L,key=lambda q:q[1]):
        q=(R.choice(list(FEU)),y,t,R.uniform(0,360),R.choice(COU),R.uniform(.5,.95))
        for dx in (0,-w,w): b+=feuille(q[0],x+dx,*q[1:]) if -30<x+dx<w+30 else ''
    b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} 100">{b}</svg>'
def periode(w,pas,L): return [(x,sum(a*math.sin(6.2832*k*x/w+p) for k,a,p in L)) for x in range(0,w+1,pas)]
def lisse(Q,deb): return (('M' if deb else 'L')+f'{f(Q[0][0])} {f(Q[0][1])}')+''.join(f'Q{f(a[0])} {f(a[1])} {f((a[0]+q[0])/2)} {f((a[1]+q[1])/2)}' for a,q in zip(Q,Q[1:]))+f'L{f(Q[-1][0])} {f(Q[-1][1])}'
def bordH(): # la neige posée sur les cartes : bombée dessus, avec des coulures dessous
    w=560; H1=[(x,8+y) for x,y in periode(w,14,[(2,2.6,.4),(5,1.9,2),(9,1.2,4)])]; B1=[(x,21+y) for x,y in periode(w,7,[(3,2.6,1),(8,3,.2),(17,2.600,3),(26,1.800,5)])]; B2=[(x,y+3.200) for x,y in B1]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} 32" preserveAspectRatio="none"><path d="{lisse(H1,1)}{lisse(B2[::-1],0)}Z" fill="#9fc4de"/><path d="{lisse(H1,1)}{lisse(B1[::-1],0)}Z" fill="#f4faff"/></svg>'
def flocons(t,n,r0,r1,seed): R=random.Random(seed); return f'<svg xmlns="http://www.w3.org/2000/svg" width="{t}" height="{t}" viewBox="0 0 {t} {t}">'+''.join(f'<circle cx="{f(R.uniform(6,t-6))}" cy="{f(R.uniform(6,t-6))}" r="{f(R.uniform(r0,r1))}" fill="#fff" opacity="{f(R.uniform(.55,1))}"/>' for _ in range(n))+'</svg>'
def bordP(): # herbe et fleurs qui poussent sur les cartes
    R=random.Random(17); w=760; P=[(0,43),(w,43)]; b=''; d=''
    for _ in range(170): x=R.uniform(4,w-4); h=R.uniform(6,16)*(.55+.45*math.sin(x/w*6.283*3+1)); k=R.uniform(-.4,.4)*h; d+=f'M{f(x-1.2)} 44Q{f(x)} {f(44-h*.6)} {f(x+k)} {f(44-h)}Q{f(x+1)} {f(44-h*.5)} {f(x+1.2)} 44z'
    b+=f'<path d="{d}" fill="#6dbd84"/>'
    for x in (40,118,205,262,350,438,520,585,660,722):
        k=R.random(); b+=marg(x,44,R.uniform(17,25),R) if k<.4 else lav(x,44,R.uniform(22,30),R) if k<.6 else tulipe(x,44,R.uniform(26,34),*R.choice([('#ff7a9c','#ff9db5'),('#ffc95a','#ffdc8a'),('#c58cf0','#d9b1f7')]))
    b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} 44" preserveAspectRatio="none">{b}</svg>'
def nuages():
    R=random.Random(6); b=''
    for cx,cy,e in ((150,70,1),(560,150,.7),(900,60,1.2),(1330,130,.85)):
        for _ in range(9): b+=f'<ellipse cx="{f(cx+R.gauss(0,46)*e)}" cy="{f(cy+R.gauss(0,9)*e)}" rx="{f(R.uniform(26,48)*e)}" ry="{f(R.uniform(14,24)*e)}" fill="#fff" opacity=".75"/>'
        b+=f'<rect x="{f(cx-92*e)}" y="{f(cy+4*e)}" width="{f(184*e)}" height="{f(20*e)}" rx="{f(10*e)}" fill="#fff" opacity=".8"/>'
    b=defs(b); return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 220" preserveAspectRatio="none">{b}</svg>'
def papillon(c,c2): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 60"><path d="M0 28C6 6 30-2 38 8S30 34 0 32Z" fill="{c}"/><path d="M0 32C16 30 32 36 28 48S8 54 0 34Z" fill="{c2}"/><circle cx="27" cy="13" r="4" fill="#fff" opacity=".8"/><circle cx="19" cy="42" r="3" fill="#fff" opacity=".7"/></svg>'
def arbre(x,y,h,c,R):
    b=f'<path d="M{f(x-h*.028)} {f(y)}Q{f(x-h*.006)} {f(y-h*.3)} {f(x-h*.012)} {f(y-h*.62)}h{f(h*.024)}Q{f(x+h*.006)} {f(y-h*.3)} {f(x+h*.028)} {f(y)}Z" fill="#2a120c"/><path d="M{f(x)} {f(y-h*.34)}L{f(x-h*.13)} {f(y-h*.56)}M{f(x)} {f(y-h*.42)}L{f(x+h*.14)} {f(y-h*.62)}" stroke="#2a120c" stroke-width="{f(h*.014)}"/>'
    for _ in range(9): a=R.uniform(0,6.28); d=R.random()**.6; b+=f'<circle cx="{f(x+math.cos(a)*d*h*.24)}" cy="{f(y-h*.66+math.sin(a)*d*h*.26)}" r="{f(R.uniform(.1,.17)*h)}" fill="{c[0]}"/>'
    for _ in range(6): a=R.uniform(2.6,5.2); d=R.uniform(.3,.9); b+=f'<circle cx="{f(x+math.cos(a)*d*h*.24)}" cy="{f(y-h*.68+math.sin(a)*d*h*.26)}" r="{f(R.uniform(.05,.09)*h)}" fill="{c[1]}"/>'
    return b
def automne():
    R=random.Random(12); b=''; P,s=doux([1,2,3],220,36,2,'#a5531f',.5); b+=s; P,s=doux([1,2,3],290,26,6,'#7d3514',.85); C1=[('#c4611f','#d9792f'),('#b3471c','#cc5d2b'),('#d58427','#e69c3f'),('#963517','#ad4824')]; C2=[('#d9771f','#ec9237'),('#b8401c','#d1562c'),('#e39a2c','#f3b549'),('#8f2f18','#aa4227'),('#c95a1c','#de7331')]
    for i in range(44): x=R.uniform(0,W); b+=arbre(x,haut(P,x)+10,R.uniform(48,84),R.choice(C1),R)
    b+=s; P,s=doux([1,2,4],376,18,15,'#4a1d10')
    for i in range(26): x=R.uniform(0,W); b+=arbre(x,haut(P,x)+10,R.uniform(90,170),R.choice(C2),R)
    b+=s; L=[]
    for _ in range(250): x=R.uniform(0,W); L.append((R.uniform(haut(P,x)+10,H-8),x))
    for y,x in sorted(L): b+=feuille(R.choice(list(FEU)),x,y,(9+(y-370)*.13)*R.uniform(.8,1.3),R.uniform(0,360),R.choice(COU),R.uniform(.35,.7))
    return svg(b)
if __name__=='__main__':
    D={}; A='/home/claude/drop/site/data/saison-'
    for n,v in {'printemps':printemps(),'automne':automne(),'hiver-bord':bordH(),'automne-bord':bordA(),'automne-tas':tasA(),'automne-feuilles':feuilles(),'automne-branche':brancheA(),'printemps-bord':bordP(),'printemps-branche':branche(),'printemps-nuages':nuages(),'printemps-p1':papillon('#ff8fb4','#ffb3cb'),'printemps-p2':papillon('#8fb8ff','#b6d0ff'),'printemps-p3':papillon('#ffc65a','#ffdc94')}.items(): v=re.sub(r'(\d\.\d)00\b',r'\1',v); open(A+n+'.svg','w').write(v); D[n]=round(len(v)/1024,1)
    print(D)
