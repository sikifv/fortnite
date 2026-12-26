# le premier plan de l'hiver : forêt, lac gelé, villages éclairés. Se pose devant les montagnes sculptées
import sys,random,math; sys.path.insert(0,'..')
import re
src=open('../scene.py').read(); src=src[:src.index("if __name__")] if "if __name__" in src else src[:src.rindex("\nA=")] if "\nA=" in src else src
exec(compile(re.split(r"\n(?=for n,v in|    for n,v in)",src)[0].split("\nD={}")[0],'scene','exec'))
R=random.Random(12); b='<defs><radialGradient id="gl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset=".35" stop-color="#ffb84d" stop-opacity=".25"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient><linearGradient id="la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7fb8"/><stop offset=".55" stop-color="#e79a9d"/><stop offset="1" stop-color="#ffd0a6"/></linearGradient><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c8fc0"/><stop offset="1" stop-color="#a9a9d2"/></linearGradient><linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecc9d2"/><stop offset="1" stop-color="#b3a9d0"/></linearGradient><linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeae4"/><stop offset="1" stop-color="#d7c6e2"/></linearGradient></defs>'
lueur=lambda x,y,r,o=1:f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="url(#gl)" opacity="{o}"/>'
FEN=[]; FUM=[]
GUI=[]; KG=['#ffd34d','#ff6b6b','#7ee0a0','#7cc4ff','#ffb0dc']
def guirl(P,n,r,creux,anim=1): # une guirlande lumineuse entre des points, qui pend un peu
    o='';k=0
    for (a,b0),(c,d0) in zip(P,P[1:]):
        if creux: o+=f'<path d="M{f(a)} {f(b0)}Q{f((a+c)/2)} {f((b0+d0)/2+creux*2)} {f(c)} {f(d0)}" stroke="#3a2f4a" stroke-width=".8" fill="none"/>'
        for i in range(n):
            t=(i+.5)/n; x=a+(c-a)*t; y=b0+(d0-b0)*t+creux*4*t*(1-t); q=KG[k%5]; k+=1; o+=f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r*2.6)}" fill="{q}" opacity=".28"/><circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="{q}"/>'; GUI.append((x,y,r,k%5))
    return o
def chalet(x,y,w,d=1,mur='#6d4836',eg=1):
    # façade pignon + long pan, toit chargé de neige ; d : côté du long pan
    h=w*.52*(1+.35*(eg-1)); t=w*.42; L=w*.78*d; o=''
    P=lambda pts,c,x2='':f'<path d="M'+'L'.join(f'{f(a)} {f(c2)}' for a,c2 in pts)+f'Z" fill="{c}"{x2}/>'
    x0,x1=x-w/2,x+w/2; ra=(x,y-h-t); xe=x1 if d>0 else x0
    o+=P([(xe,y),(xe+L,y-w*.05),(xe+L,y-h-w*.05),(xe,y-h)],'#4b3029')
    for i in range(2):
        a=xe+L*(.22+.40*i); c=y-h*.62-w*.02; o+=f'<path d="M{f(a)} {f(c)}h{f(w*.15*d)}v{f(w*.17)}h{f(-w*.15*d)}z" fill="#ffd27a"/>'; FEN.append((a+w*.07*d,c+w*.08,w*.1))
    o+=P([(x0,y),(x0,y-h),ra,(x1,y-h),(x1,y)],mur)
    for k in range(1,5): yy=y-h*k/4.6; o+=f'<path d="M{f(x0)} {f(yy)}H{f(x1)}" stroke="#3b2620" stroke-width="{f(w*.012)}" opacity=".55"/>'
    for e in range(eg):
        for sx in (-.24,.24):
            c=y-h*.60-e*h*.42 if eg>1 else y-h*.74; a=x+sx*w; o+=f'<rect x="{f(a-w*.085)}" y="{f(c)}" width="{f(w*.17)}" height="{f(w*.18)}" rx="{f(w*.01)}" fill="#ffdd8f"/><path d="M{f(a)} {f(c)}v{f(w*.18)}M{f(a-w*.085)} {f(c+w*.09)}h{f(w*.17)}" stroke="#7a5236" stroke-width="{f(w*.018)}"/>'; FEN.append((a,c+w*.09,w*.12))
    o+=f'<rect x="{f(x-w*.07)}" y="{f(y-w*.27)}" width="{f(w*.14)}" height="{f(w*.27)}" rx="{f(w*.015)}" fill="#2f1d19"/><rect x="{f(x-w*.07)}" y="{f(y-h-w*.10)}" width="{f(w*.14)}" height="{f(w*.13)}" rx="{f(w*.07)}" fill="#ffdd8f"/>'
    dx=w*.12; e=w*.13 # toit : pan arrière puis neige épaisse avec un bord ondulé
    o+=P([ra,(ra[0]+L,ra[1]-w*.05),(xe+L+dx*d,y-h+w*.04),(xe+dx*d,y-h+w*.09)],'#d9c3d8')
    o+=f'<path d="M{f(ra[0])} {f(ra[1]-e)}Q{f(ra[0]+L*.5)} {f(ra[1]-e*1.35)} {f(ra[0]+L)} {f(ra[1]-e*.9)}L{f(xe+L+dx*d)} {f(y-h+w*.01)}Q{f(xe+L*.75+dx*d)} {f(y-h+w*.13)} {f(xe+L*.5+dx*d)} {f(y-h+w*.05)}T{f(xe+dx*d)} {f(y-h+w*.07)}Z" fill="#f6e2e6"/>'
    for s in (-1,1): o+=f'<path d="M{f(x)} {f(ra[1]-e)}L{f(x+s*(w/2+dx))} {f(y-h+w*.02)}q{f(s*w*.03)} {f(w*.09)} {f(-s*w*.05)} {f(w*.10)}L{f(x)} {f(ra[1]+w*.05)}Z" fill="{"#ffffff" if s<0 else "#fbeeee"}"/>'
    cx=x+L*.55; cyy=ra[1]-w*.02; o+=f'<rect x="{f(cx-w*.06)}" y="{f(cyy-w*.24)}" width="{f(w*.12)}" height="{f(w*.26)}" fill="#5a3a34"/><path d="M{f(cx-w*.085)} {f(cyy-w*.22)}q{f(w*.085)} {f(-w*.12)} {f(w*.17)} 0z" fill="#fff"/>'; FUM.append((cx,cyy-w*.27,w))
    return lueur(x,y-h*.5,w*1.9,.75)+o+f'<ellipse cx="{f(x+L*.3)}" cy="{f(y+w*.01)}" rx="{f(w*1.05)}" ry="{f(w*.075)}" fill="#fbe6de"/><ellipse cx="{f(x)}" cy="{f(y+w*.02)}" rx="{f(w*.62)}" ry="{f(w*.07)}" fill="#ffcf7d" opacity=".55"/>'+guirl([(x-w/2-w*.1,y-h+w*.12),(x,y-h-t+w*.12),(x+w/2+w*.1,y-h+w*.12)],max(4,int(w/6)),w*.03,0)
def eglise(x,y,w):
    h=w*1.5; o=lueur(x,y-h*.4,w*2,.45)+chalet(x+w*.55,y,w*.95,1,'#8a99ab')
    o+=f'<path d="M{f(x-w*.25)} {f(y)}V{f(y-h)}H{f(x+w*.25)}V{f(y)}Z" fill="#a99db8"/><path d="M{f(x+w*.05)} {f(y)}V{f(y-h)}H{f(x+w*.25)}V{f(y)}Z" fill="#7c7298"/><path d="M{f(x-w*.33)} {f(y-h+w*.03)}L{f(x)} {f(y-h-w*1.05)}L{f(x+w*.33)} {f(y-h+w*.03)}Z" fill="#fff6f2"/><path d="M{f(x)} {f(y-h-w*1.05)}L{f(x+w*.33)} {f(y-h+w*.03)}H{f(x+w*.06)}Z" fill="#e2c9da"/><path d="M{f(x)} {f(y-h-w*1.0)}v{f(-w*.22)}M{f(x-w*.07)} {f(y-h-w*1.14)}h{f(w*.14)}" stroke="#d8b25a" stroke-width="{f(w*.035)}"/><path d="M{f(x-w*.08)} {f(y-h*.62)}q{f(w*.08)} {f(-w*.16)} {f(w*.16)} 0v{f(w*.24)}h{f(-w*.16)}z" fill="#ffdd8f"/>'; FEN.append((x,y-h*.6,w*.14)); return o
def foret(P,n,xs,h0,h1,c,ng,dy=6):
    o='';X=[]
    for _ in range(n):
        g=R.choice(xs); X.append((g[0]+R.gauss(0,g[1]),R.uniform(h0,h1)*(1+.35*R.random()**3)))
    for x,h in sorted(X,key=lambda q:q[1]): o+=pinN(x,haut(P,x)+dy+R.uniform(-3,5),h,c,R,ng) if h>26 else pin(x,haut(P,x)+dy,h,c)
    return o
# 1. lisière lointaine
P,s=doux([1,2,3],378,13,7,'url(#h1)'); b+=foret(P,150,[(40,60),(230,70),(480,60),(690,50),(930,70),(1150,60),(1300,50),(1560,50)],14,34,'#3a3f72','#c3b2d8',5)+s
# 3. les deux villages, dans les marges de l'écran
P2,s2=doux([1,2,4],405,11,9,'url(#h2)')
def y2(x): return haut(P2,x)
bas=foret(P2,34,[(30,50),(500,40),(1130,60),(1250,30)],44,84,'#1d3a5a','#f3dfe6',8)
b+=s2
# 2. le lac gelé, au creux du milieu
b+='<path d="M598 426C640 411 740 408 830 409S1010 412 1046 425S1000 449 850 450S566 446 598 426Z" fill="url(#la)" stroke="#e3f1fa" stroke-width="5" stroke-linejoin="round"/><path d="M650 424q60-7 140-6M840 416q70 0 120 6M700 436q90 6 190-1M930 434l46-7M668 432l60 4" stroke="#e8f5fd" stroke-width="1.6" fill="none" opacity=".75" stroke-linecap="round"/><path d="M752 412l14 9l-8 8l18 9M905 412l-12 10l18 8" stroke="#d3ebf8" stroke-width="1.1" fill="none" opacity=".8"/>'
b+=bas
G=[(262,34,1,'#6d4836',1),(322,46,1,'#7a5140',2),(404,36,-1,'#64423a',1),(448,28,1,'#7a5140',1)]; D=[(1322,30,1,'#7a5140',1),(1372,40,-1,'#6d4836',1),(1500,44,1,'#744b3b',2),(1558,34,-1,'#64423a',1)]
for x,w,d,c,e in sorted(G+D,key=lambda q:q[1]): b+=chalet(x,y2(x)+9+w*.12,w,d,c,e)
b+=eglise(1432,y2(1432)+12,30)
# 4. devant : la grande pente, une barrière, des sapins qui encadrent
P3,s3=doux([1,3,4],432,8,21,'url(#h3)'); b+=s3
for x0,n in ((180,9),(1180,8)):
    for i in range(n):
        x=x0+i*15; y=haut(P3,x)+5; b+=f'<path d="M{f(x-1.6)} {f(y+3)}v-15h3.2v15z" fill="#5a3d33"/><path d="M{f(x-2.6)} {f(y-11.5)}q2.600-4 5.200 0z" fill="#fff"/>'.replace('2.600','2.6').replace('5.200','5.2')
    for k in (4,9): b+=f'<path d="M'+'L'.join(f'{f(x0+i*15)} {f(haut(P3,x0+i*15)+5-k)}' for i in range(n))+'" stroke="#6d4b3e" stroke-width="2" fill="none"/>'
def reverbere(x,y,h=34): FEN.append((x,y-h,7)); return lueur(x,y-h,30,.9)+f'<path d="M{f(x)} {f(y)}v{f(-h)}" stroke="#263c55" stroke-width="2"/><rect x="{f(x-3)}" y="{f(y-h-4)}" width="6" height="7" rx="1.5" fill="#ffe6a6"/><path d="M{f(x-4.5)} {f(y-h-3.5)}q4.500-6 9 0z" fill="#fff"/>'.replace('4.500','4.5')
for x in (292,372,1348,1466,1532): b+=reverbere(x,haut(P3,x)+2)
LP={x:(x,haut(P3,x)+2-34) for x in (292,372,1348,1466,1532)}
b+=guirl([LP[292],LP[372]],9,1.5,9)+guirl([LP[1348],LP[1466]],12,1.5,12)+guirl([LP[1466],LP[1532]],7,1.5,8)
def noel(x,h):
    y=haut(P3,x)+6; o=lueur(x,y-h*.45,h*.95,.8)+pinN(x,y,h,'#1b4a4a',R,'#fff3ee')
    for i in range(6):
        t=.20+i*.135; yy=y-h*(1-t); l=h*.05+h*.27*t; o+=guirl([(x-l,yy),(x+l,yy+h*.03)],3+i,1.7,h*.02)
    p=' '.join(f'{f(x+(6.5 if i%2==0 else 2.7)*math.sin(i*math.pi/5))},{f(y-h-1-(6.5 if i%2==0 else 2.7)*math.cos(i*math.pi/5))}' for i in range(10)); FEN.append((x,y-h,10)); return o+lueur(x,y-h-1,20,1)+f'<polygon points="{p}" fill="#ffe58a"/>'
b+=noel(1292,104)
FEU=[]; P4,s4=doux([1,2,5],451,4,33,'#fff4ef')
def feu(x):
    y=min(haut(P3,x)+9,haut(P4,x)-6); FEU.append((x,y)); o=lueur(x,y-6,64,1)+f'<ellipse cx="{f(x)}" cy="{f(y+2)}" rx="40" ry="7" fill="#ffc06a" opacity=".6"/>'
    for a in (-1,1): o+=f'<path d="M{f(x+a*25-9)} {f(y+3)}h18" stroke="#5a3a30" stroke-width="7" stroke-linecap="round"/><path d="M{f(x+a*25-9)} {f(y+.2)}h18" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'
    for a in range(-2,3): o+=f'<circle cx="{f(x+a*4.6)}" cy="{f(y+2+abs(a)*-.5)}" r="2.6" fill="#7b7390"/>'
    return o+f'<path d="M{f(x-9)} {f(y+1)}L{f(x+7)} {f(y-5)}M{f(x+9)} {f(y+1)}L{f(x-7)} {f(y-5)}" stroke="#4a2c22" stroke-width="3.6" stroke-linecap="round"/>'
b+=feu(332)+feu(1408)
# un bonhomme de neige près du premier village
x=224; y=haut(P3,x)+6; b+=f'<g transform="translate({x} {f(y)})"><circle cy="-8" r="9.5" fill="#fff"/><circle cy="-21" r="6.800" fill="#fff"/><circle cy="-31" r="4.800" fill="#fff"/><path d="M-6-34h12M-4-35v-6h8v6z" fill="#23364d" stroke="#23364d" stroke-width="1.500"/><path d="M1-31l7 1.500l-7 1z" fill="#ff8c3a"/><path d="M-5.500-26.500q5.500 3 11 0l-1 3q-4.500 2-9 0z" fill="#e2506a"/><circle cx="-1.700" cy="-32.500" r=".8" fill="#23364d"/><circle cx="2" cy="-32.500" r=".8" fill="#23364d"/><path d="M-6-22l-9-6M6-22l9-5" stroke="#5a3d33" stroke-width="1.300" stroke-linecap="round"/></g>'
b+=foret(P3,13,[(18,26),(140,24),(548,24),(1236,20),(1590,20)],92,138,'#15314f','#fff3ee',14)
b+=noel(476,96)+s4
for _ in range(90): x=R.uniform(0,W); b+=f'<circle cx="{f(x)}" cy="{f(R.uniform(haut(P3,x)+6,H-2))}" r="{f(R.uniform(.6,1.6))}" fill="#fff" opacity=".85"/>'
v=svg(b); v=re.sub(r'(\d\.\d)00\b',r'\1',v); open('avant.svg','w').write(v); import json; json.dump({'fen':[[round(a/1600,4),round(c/460,4),round(r,1)] for a,c,r in FEN],'feu':[[round(a/1600,4),round(c/460,4)] for a,c in FEU],'gui':[[round(a/1600,4),round(c/460,4),round(r,1),k] for a,c,r,k in GUI],'fum':[[round(a/1600,4),round(c/460,4),round(w,1)] for a,c,w in FUM]},open('points.json','w')); print(len(v)//1024,'Ko',len(FEN),'fenêtres')
