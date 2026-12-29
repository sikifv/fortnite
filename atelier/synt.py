# contrôle la syntaxe de chaque script de app.html
import re,subprocess,sys
s=open('app.html').read();ko=0
for i,m in enumerate(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S)):
    open(f'/tmp/s{i}.mjs','w').write(m);r=subprocess.run(['node','--check',f'/tmp/s{i}.mjs'],capture_output=True,text=True);ko|=r.returncode
    if r.returncode: print(i,r.stderr[-600:])
print('syntaxe','KO' if ko else 'ok');sys.exit(ko)
