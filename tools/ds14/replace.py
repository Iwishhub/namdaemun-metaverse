# python3 replace.py live.html out.html <version>  — swap the DS14 block already inside the page for this one and set the version
import re,sys,os
src,dst,ver=sys.argv[1:4]
h=open(src,encoding='utf8').read();b=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ds14-block.js'),encoding='utf8').read().strip('\n')
b=re.sub(r'v10\.\d+ DS14:',f'v{ver} DS14:',b,count=1)
m=re.findall(r'// =+ v10\.\d+ DS14:.*?\nDS14\.step=function[^\n]*',h,re.S);assert len(m)==1,len(m)
h=h.replace(m[0],b);h,n=re.subn(r'(id="ver">v)10\.\d+',lambda k:k.group(1)+ver,h);assert n==1,n
open(dst,'w',encoding='utf8').write(h);print('ok',len(h),ver)
