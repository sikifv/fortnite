# la lumière de la map 3D, calculée une fois pour toutes : ombres portées, creux, couleurs. L'appli n'a plus qu'à afficher l'image
import numpy as np, cv2, os
D='data/'; S=2048
hexa=lambda h:np.array([int(h[i:i+2],16)/255 for i in (1,3,5)]); lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
AMB={'jour':(2.35,.82,'#fff1d8',1.75,'#a9c4ea',.72),'soir':(3.75,.17,'#ffb070',2.35,'#9583c0',.8),'nuit':(2.6,.62,'#9fb8ff',.95,'#4458a0',.85)}
for k,M in (('br',1.4678),('oasis',.85)):
    H0=np.load(f'hauteurs/H_{k}.npy').astype(np.float32); H=cv2.GaussianBlur(cv2.resize(H0,(S,S),interpolation=cv2.INTER_CUBIC),(0,0),1.6); T=lin(cv2.cvtColor(cv2.imread(D+k+'-ile.webp'),cv2.COLOR_BGR2RGB).astype(np.float32)/255).astype(np.float32)
    g=T@np.array([.3,.5,.2],np.float32); T=T*.9+g[...,None]*.1
    e=2; gx=(np.roll(H,e,1)-np.roll(H,-e,1)); gz=(np.roll(H,e,0)-np.roll(H,-e,0)); n=np.stack([gx,np.full_like(H,2*e*M),gz],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
    # creux : trois échelles, pour que les vallées, les falaises et les petites bosses se lisent
    ao=np.ones_like(H)
    for s,w in ((6,.05),(18,.022),(60,.010)): ao*=np.clip(1-(cv2.GaussianBlur(H,(0,0),s)-H)*w,.55,1.12)
    ao=np.clip(ao,.42,1.16)
    # hauteurs pour l'appli : 16 bits, un point tous les 4 pixels
    v=np.clip(np.round((H0+100)*100),0,65535).astype(np.uint16); cv2.imwrite(D+k+'-3d.png',np.dstack([np.zeros_like(v,np.uint8),(v&255).astype(np.uint8),(v>>8).astype(np.uint8)]),[cv2.IMWRITE_PNG_COMPRESSION,9])
    for a,(az,el,cs,fs,ca,fa) in AMB.items():
        sun=np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)],np.float32); h=np.hypot(sun[0],sun[2]); dx,dz=sun[0]/h,sun[2]/h; ta=sun[1]/h
        m=np.zeros_like(H); d=5.
        while d<900 and ta*d<270:
            q=cv2.warpAffine(H,np.float32([[1,0,-dx*d/M],[0,1,-dz*d/M]]),(S,S),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); m=np.maximum(m,(q-(H+1+ta*d))/(1.2+d*.035)); d*=1.10
        om=1-np.clip(m,0,1)**2*(3-2*np.clip(m,0,1)); om=cv2.GaussianBlur(om,(0,0),1.2); ndl=np.clip(n@sun,0,None)
        l=(lin(hexa(cs))*fs).astype(np.float32)[None,None]*(ndl*om)[...,None]+(lin(hexa(ca))*fa).astype(np.float32)[None,None]*((.62+.38*n[...,1])*ao)[...,None]
        c=T*l*1.25; c=c*(1+c*.2)/(1+c*.75)*.87; c=srgb(c); f=cv2.GaussianBlur(c,(0,0),1.5); c=np.clip(c+(c-f)*.45,0,1); cv2.imwrite(D+f'{k}-3d-{a}.webp',cv2.cvtColor((c*255+.5).astype(np.uint8),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_WEBP_QUALITY,80])
        print(k,a,os.path.getsize(D+f'{k}-3d-{a}.webp')//1024,'Ko')
    print(k,'relief',os.path.getsize(D+k+'-3d.png')//1024,'Ko')
# un grain de sol qui se répète, pour les vues de près et les vagues : R et G = deux bruits différents
R=np.random.default_rng(4); t=np.zeros((256,256,3),np.float32)
for ch in range(3):
    a=np.zeros((256,256),np.float32); w=1.
    for s in (1.2,2.6,6,14): b=R.normal(size=(256,256)).astype(np.float32); b=cv2.GaussianBlur(np.tile(b,(3,3)),(0,0),s)[256:512,256:512]; a+=b/b.std()*w; w*=1.35
    t[...,ch]=a/a.std()
cv2.imwrite(D+'grain.webp',np.clip(128+t*38,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86]); print('grain',os.path.getsize(D+'grain.webp')//1024,'Ko')
