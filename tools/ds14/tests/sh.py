# usage: sh.py TAG js1,js2 'json shots' -> posts to repl and makes a sheet
import sys,json,urllib.request
tag,js,shots=sys.argv[1:4];cols=int(sys.argv[4]) if len(sys.argv)>4 else 4
J=json.loads(shots) if shots.strip().startswith('[') else json.load(open(shots))
o=dict(tag=tag,js=[f for f in js.split(',') if f],shots=J)
import glob,os
for x in glob.glob(f'/tmp/w/t/d/{tag}_*.jpg'):os.remove(x)
r=urllib.request.Request('http://127.0.0.1:8901/',json.dumps(o).encode());print((lambda x:x if len(x)<1200 else x[-600:])(urllib.request.urlopen(r,timeout=100).read().decode()))
from PIL import Image
if J:
    ims=[Image.open(f'/tmp/w/t/d/{tag}_{j["n"]}.jpg') for j in J];w=max(i.width for i in ims);h=max(i.height for i in ims);rows=-(-len(ims)//cols)
    S=Image.new('RGB',(cols*w,rows*h))
    for k,i in enumerate(ims):S.paste(i,((k%cols)*w,(k//cols)*h))
    if S.width>1900:S=S.resize((1900,S.height*1900//S.width))
    S.save(f'/tmp/w/t/d/{tag}.jpg',quality=90)
