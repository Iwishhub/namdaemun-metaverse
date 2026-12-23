import sys,glob
from PIL import Image,ImageDraw
tag,cols,per,first,step=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5])
F=sorted(glob.glob('/tmp/w/t/r7/%s[0-9][0-9][0-9].jpg'%tag))
for k in range(0,len(F),per):
    L=F[k:k+per];W=Image.new('RGB',(cols*400,-(-len(L)//cols)*267))
    for i,f in enumerate(L):
        m=Image.open(f).resize((400,267));b=first*4+(k+i)*step;ImageDraw.Draw(m).text((6,4),'%d.%.2g'%(b//4,b%4),fill=(255,255,0));W.paste(m,(i%cols*400,i//cols*267))
    W.save('/tmp/w/t/r7/S_%s_%d.jpg'%(tag,k//per),quality=85)
