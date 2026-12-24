import re,sys
for p in sys.argv[1:]:
    s=open(p).read();m=re.search(r'id="ver">v10\.(\d+)',s);n=int(m[1])+1;open(p,'w').write(s.replace(m[0],f'id="ver">v10.{n}',1));print(n)
