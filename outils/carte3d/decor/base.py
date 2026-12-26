import re,glob,gzip,json,collections,numpy as np
ID={'4JN808KLOP0Q3TBI91G7N0C8E':'br','E1XBOALSF1MF69WHZYXCGH16R':'oasis'}
def B(n):
    n=n.split('.')[-1]; n=re.sub(r'_UAID.*','',n); n=re.sub(r'_C_[0-9a-f]{8,}.*$','_C',n); n=re.sub(r'_[0-9a-f]{12,}$','',n); n=re.sub(r'_?\d{3,}$','',n); n=re.sub(r'_C$','',n); n=re.sub(r'(_C)?_?\d+$','',n) if re.search(r'_C_?\d+$',n) else n; return n
def charge():
    R={'br':{},'oasis':{}}; T={'br':[],'oasis':[]}; ng=collections.Counter()
    def met(k,n,o):
        a=R[k].get(n)
        if a is None: R[k][n]=list(o)
        else: a[0]+=o[0]; a[1:4]=[min(x,y) for x,y in zip(a[1:4],o[1:4])]; a[4:7]=[max(x,y) for x,y in zip(a[4:7],o[4:7])]; a[7:]=[x+y for x,y in zip(a[7:],o[7:])]
    vus=set()
    for f in glob.glob('/tmp/obj/r/Un*.tsv'):
        L=[l.rstrip('\n').split('\t') for l in open(f)]; c=collections.Counter(i for l in L for i in ID if i in l[0]); 
        if not c: continue
        k=ID[c.most_common(1)[0][0]]; ng[k]+=1
        for l in L:
            x,y,z=map(int,l[1:4])
            if l[0].startswith('Landscape'): T[k].append((x,y,z))
            else: met(k,l[0],[1,x,y,z,x,y,z,x,y,z])
    for f in glob.glob('/home/claude/fortnite/robot/objets/*.json.gz'):
        d=json.load(gzip.open(f)); k='br' if 'Vega' in (d['map'] or '') else 'oasis' if 'PunchBerry' in (d['liste'] or '') else None
        if not k: continue
        ng[k]+=1; T[k]+=[tuple(t) for t in d['t']]
        for n,o in d['o'].items(): met(k,n,o)
    return R,T,ng
