# usage: python3 build.py src.html dst.html [1 = add window.__dbg]
import sys,re,os
src,dst=sys.argv[1],sys.argv[2];dbg=len(sys.argv)>3 and sys.argv[3]=='1'
s=open(src,encoding='utf-8').read();extra=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ds14-block.js'),encoding='utf-8').read()
m=re.search(r'id="ver">v10\.(\d+)',s);n=int(m.group(1));s=s.replace(m.group(0),'id="ver">v10.%d'%(n+1),1)
extra=extra.replace('v10.174','v10.%d'%(n+1))
i=s.find('const CAT=');b=s.find('</script>',i);e=s.rfind('}',0,b);e=s.rfind('}',0,e)
s=s[:e]+extra+('\nwindow.__dbg=s=>eval(s);\n' if dbg else '\n')+s[e:]
open(dst,'w',encoding='utf-8').write(s);print('v10.%d'%(n+1))
