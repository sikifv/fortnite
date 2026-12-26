# hauteur des coffres au-dessus du sol, lue dans mes propres replays (cups et solos sur la même map)
import numpy as np,json,gzip,glob,cv2
H={k:cv2.resize(np.load(f'/tmp/rel3/H_{k}.npy').astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC) for k in ('br','oasis')}; R={'br':{}, 'oasis':{}}
for f in sorted(glob.glob('/tmp/rel3/*.replay.json.gz')):
    d=json.load(gzip.open(f)); L=d.get('liste') or ''; k='oasis' if 'PunchBerry' in L else 'br' if ('Showdown_CTS' in L or L in('Playlist_DefaultSolo','Playlist_HabaneroSolo')) else None
    if not k: continue
    for c in d.get('c') or []:
        x,y,z=[v/100 for v in c[1]]; px,py=(x*.68129+964.5,y*.68129+1019) if k=='br' else (y*1.17259+1018.04,-x*1.17259+1126.6)
        if 0<=px<2047 and 0<=py<2047: R[k][(round(px,1),round(py,1),round(z))]=float(z-H[k][int(py),int(px)]-(1.7 if k=='br' else .8))
R={k:[(a,b,h) for (a,b,_),h in v.items()] for k,v in R.items()}; json.dump(R,open('/tmp/coffres_h.json','w')); print({k:(len(v),sum(h>=3 for *_,h in v)) for k,v in R.items()})
