import numpy as np,cv2,os
from playwright.sync_api import sync_playwright
W,H=3200,920; v=open('avant.svg').read().replace('<svg ','<svg width="1600" height="460" style="display:block" ',1)
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1600,'height':460},device_scale_factor=2); g.set_content('<body style="margin:0;background:transparent">'+v); g.wait_for_timeout(900); g.screenshot(path='avant.png',omit_background=True)
a=np.fromfile('p.raw',np.uint8).reshape(H,W,4).astype(np.float32); m=np.dstack([a[...,[2,1,0]],a[...,3]]); d=cv2.imread('avant.png',cv2.IMREAD_UNCHANGED).astype(np.float32)
al=d[...,3:]/255; ma=m[...,3:]/255; oa=al+ma*(1-al); rgb=(d[...,:3]*al+m[...,:3]*ma*(1-al))/np.maximum(oa,1e-4); o=np.dstack([rgb,oa*255]).clip(0,255).astype(np.uint8)
cv2.imwrite('/home/claude/drop/site/data/saison-printemps.webp',o,[cv2.IMWRITE_WEBP_QUALITY,78]); print(os.path.getsize('/home/claude/drop/site/data/saison-printemps.webp')//1024,'Ko')
A=o[...,3:]/255.; F=np.array([232,246,224],np.float32)*(1-A)+o[...,:3]*A; F=F.astype(np.uint8); cv2.imwrite('/tmp/pr_s.jpg',cv2.resize(F,(1600,460),interpolation=cv2.INTER_AREA)); cv2.imwrite('/tmp/pr_g.jpg',F[300:,380:1180]); cv2.imwrite('/tmp/pr_d.jpg',F[300:,2360:3200]); cv2.imwrite('/tmp/pr_c.jpg',F[500:,1150:2050])
