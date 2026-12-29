# faux Supabase pour les tests : vraie base Postgres, vraies règles d'accès
import http.server,json,psycopg2,hashlib,base64,uuid,time,os,re,threading
from urllib.parse import urlparse,parse_qs,unquote,urlencode
F={};CODE={};RT={};ET={'qui':'siki','vie':3600,'panne':0,'compte':[]}; US={}; V=threading.Lock()
def db(): return psycopg2.connect(host='localhost',port=5544,user='postgres')
def comme(uid,f):
    c=db()
    try:
        k=c.cursor(); k.execute("select set_config('request.jwt.claim.sub',%s,true)",(uid or '',)); k.execute('set local role '+('authenticated' if uid else 'anon')); r=f(k); c.commit(); return r
    finally: c.close()
class H(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a): pass
    def rep(s,c,o=None,t='application/json',h={}):
        b=o if isinstance(o,bytes) else b'' if o is None else json.dumps(o).encode(); s.send_response(c)
        for k,v in {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*, authorization, apikey, content-type, x-upsert','Access-Control-Allow-Methods':'*, DELETE, PUT','Content-Type':t,'Content-Length':str(len(b)),**h}.items(): s.send_header(k,v)
        s.end_headers(); s.wfile.write(b)
    def do_OPTIONS(s): s.rep(200)
    def uid(s):
        a=(s.headers.get('Authorization') or '').replace('Bearer ','')
        p=a.split('~'); return p[0] if len(p)==3 and float(p[1])>time.time() else None
    def ses(s,u):
        r=uuid.uuid4().hex; RT[r]=u; x=time.time()+ET['vie']; return {'access_token':f'{u}~{x}~{uuid.uuid4().hex}','refresh_token':r,'expires_in':ET['vie'],'expires_at':int(x),'token_type':'bearer','user':{'id':u,'user_metadata':US[u]}}
    def go(s,m):
        n=int(s.headers.get('Content-Length') or 0); B=s.rfile.read(n); u=urlparse(s.path); q={k:v[0] for k,v in parse_qs(u.query).items()}; p=unquote(u.path)
        if p=='/_': ET.update(json.loads(B)); return s.rep(200,ET)
        if p=='/_0': F.clear(); return s.rep(200)
        if p=='/_f': return s.rep(200,{k:len(v) for k,v in F.items()})
        ET['compte'].append((m,p))
        if ET['panne']: return s.rep(503,{'message':'panne'})
        if p=='/auth/v1/settings': return s.rep(200,{'external':{'discord':ET.get('dis',True)}})
        if p=='/auth/v1/authorize':
            assert q['provider']=='discord' and q['code_challenge_method']=='s256',q; c=uuid.uuid4().hex; nom=ET['qui']; 
            with V:
                d=db(); k=d.cursor(); k.execute("select id from auth.users where raw_user_meta_data->>'provider_id'=%s",(nom,)); r=k.fetchone(); md={'provider_id':nom,'full_name':nom,'custom_claims':{'global_name':nom+' <b>'},'avatar_url':'https://cdn.discordapp.com/embed/avatars/0.png'}
                if not r: k.execute('insert into auth.users(raw_user_meta_data) values(%s) returning id',(json.dumps(md),)); r=k.fetchone()
                d.commit(); d.close()
            U=str(r[0]); US[U]=md; CODE[c]=(U,q['code_challenge']); return s.rep(302,None,h={'Location':q['redirect_to']+'?'+urlencode({'code':c})})
        if p=='/auth/v1/token':
            b=json.loads(B)
            if q['grant_type']=='pkce':
                U,ch=CODE.pop(b['auth_code'],(0,0)); ok=ch and base64.urlsafe_b64encode(hashlib.sha256(b['code_verifier'].encode()).digest()).decode().rstrip('=')==ch; return s.rep(200,s.ses(U)) if ok else s.rep(400,{'error_code':'bad_code_verifier'})
            U=RT.pop(b['refresh_token'],None); return s.rep(200,s.ses(U)) if U else s.rep(400,{'error_code':'refresh_token_not_found'})
        if p=='/auth/v1/logout': return s.rep(204)
        U=s.uid()
        if p=='/rest/v1/rpc/epoque': return s.rep(200,comme(U,lambda k:(k.execute('select public.epoque()'),k.fetchone()[0])[1]))
        if not U: return s.rep(401,{'message':'JWT expired'})
        try:
            if p=='/rest/v1/donnees':
                mm=int(q.get('n','gt.0')[3:]); L=int(q.get('limit',1000))
                return s.rep(200,comme(U,lambda k:(k.execute('select cle,v,n from public.donnees where n>%s order by n limit %s',(mm,L)),[dict(cle=a,v=b,n=c) for a,b,c in k.fetchall()])[1]))
            if p.startswith('/rest/v1/rpc/'):
                f=p.split('/')[-1]; assert re.fullmatch('[a-z_]+',f); a=json.loads(B or b'{}'); sq=f"select public.{f}({','.join(x+' => %s' for x in a)})"; v=[json.dumps(x) if isinstance(x,(list,dict)) else x for x in a.values()]
                sq=sq.replace('p => %s','p => %s::jsonb').replace('qui => %s','qui => %s::uuid'); return s.rep(200,comme(U,lambda k:(k.execute(sq,v),k.fetchone()[0])[1]))
            m2=re.match('/storage/v1/object/(?:authenticated/)?games/(.+)',p)
            if m2 and m in('POST','PUT'):
                assert re.fullmatch(r"[\w/!.*'()&$@=;:+,? -]+",m2[1]); comme(U,lambda k:k.execute("insert into storage.objects(bucket_id,name,metadata) values('games',%s,%s) on conflict(bucket_id,name) do update set metadata=excluded.metadata",(m2[1],json.dumps({'size':len(B)})))); F[m2[1]]=B; return s.rep(200,{'Key':m2[1]})
            if m2 and m=='GET':
                r=comme(U,lambda k:(k.execute("select 1 from storage.objects where bucket_id='games' and name=%s",(m2[1],)),k.fetchone())[1]); return s.rep(200,F[m2[1]],'application/octet-stream') if r else s.rep(400,{'error':'not_found'})
            if p=='/storage/v1/object/games' and m=='DELETE':
                L=json.loads(B)['prefixes']; r=comme(U,lambda k:(k.execute("delete from storage.objects where bucket_id='games' and name=any(%s) returning name",(L,)),k.fetchall())[1])
                for (x,) in r: F.pop(x,0)
                return s.rep(200,[{'name':x} for (x,) in r])
            if p=='/storage/v1/object/list/games':
                b=json.loads(B); r=comme(U,lambda k:(k.execute("select name from storage.objects where bucket_id='games' and name like %s order by name limit %s offset %s",(b['prefix']+'%',b['limit'],b.get('offset',0))),k.fetchall())[1]); return s.rep(200,[{'name':x[len(b['prefix']):].lstrip('/'),'id':'x'} for (x,) in r])
        except psycopg2.Error as e: return s.rep(403 if e.pgcode=='42501' else 400,{'code':e.pgcode,'message':str(e)[:200]})
        s.rep(404,{'message':p})
    do_GET=lambda s:s.go('GET'); do_POST=lambda s:s.go('POST'); do_PUT=lambda s:s.go('PUT'); do_DELETE=lambda s:s.go('DELETE')
http.server.ThreadingHTTPServer(('',8790),H).serve_forever()
