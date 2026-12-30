import re,json,urllib.request
g=open('/tmp/w/t/gap.js').read();js=g[g.index('ev(`')+4:g.rindex('`)')]
r=urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8901/',json.dumps(dict(eval=js)).encode()),timeout=110).read().decode();print(r[:3500])
