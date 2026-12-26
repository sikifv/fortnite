import numpy as np,cv2,json
from playwright.sync_api import sync_playwright
W,H=3200,920; v=open('avant.svg').read().replace('<svg ','<svg width="1600" height="460" style="display:block" ',1)
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1600,'height':460},device_scale_factor=2); g.set_content('<body style="margin:0;background:transparent">'+v); g.wait_for_timeout(500); g.screenshot(path='avant.png',omit_background=True)
a=np.fromfile('m.raw',np.uint8).reshape(H,W,4).astype(np.float32); m=np.dstack([a[...,[2,1,0]],a[...,3]]); d=cv2.imread('avant.png',cv2.IMREAD_UNCHANGED).astype(np.float32)
# une brume légère au pied des montagnes, pour détacher la forêt
y=np.arange(H)[:,None]/2; br=np.clip((y-300)/90,0,1)**1.5*.55; col=np.array([190,146,168],np.float32); m[...,:3]=m[...,:3]*(1-br[...,None])+col*br[...,None]
al=d[...,3:]/255; ma=m[...,3:]/255; oa=al+ma*(1-al); rgb=(d[...,:3]*al+m[...,:3]*ma*(1-al))/np.maximum(oa,1e-4); o=np.dstack([rgb,oa*255]).clip(0,255).astype(np.uint8)
cv2.imwrite('/home/claude/drop/site/data/saison-hiver.webp',o,[cv2.IMWRITE_WEBP_QUALITY,80]); import os; print(os.path.getsize('/home/claude/drop/site/data/saison-hiver.webp')//1024,'Ko')
t=np.linspace(0,1,1800)[:,None,None]; sky=np.stack([np.interp(t[:,0,0],[0,.42,.66,.84,1],v) for v in ([64,112,140,136,128],[25,44,72,128,170],[14,44,104,206,246])],1)[:,None,:].astype(np.float32); F=np.repeat(sky,W,1); A=o[...,3:]/255.; F[-H:]=F[-H:]*(1-A)+o[...,:3]*A; cv2.imwrite('/tmp/hiv.png',F[800:].astype(np.uint8)); cv2.imwrite('/tmp/hiv_s.jpg',cv2.resize(F[800:].astype(np.uint8),(1600,500),interpolation=cv2.INTER_AREA)); cv2.imwrite('/tmp/hiv_d.jpg',F[1180:,2560:].astype(np.uint8)); cv2.imwrite('/tmp/hiv_g.jpg',F[1180:,380:1020].astype(np.uint8))
