import sys,re
src=open('live.html',encoding='utf8').read()
def rep(a,b,n=1):
    global src
    c=src.count(a);assert c==n,(c,a[:90]);src=src.replace(a,b)
rep("*(BOOST>0?1.3:1)*(window.__spK||1);\n","*(BOOST>0?1.3:1)*(window.__spK||1)*(window.TS31&&!drive&&!ride?TS31.s:1);\n")
rep("const FL13=(window.SKW&&SKW.on?SKW.y:0);","const FL13=window.LV31&&LV31.cur?LV31.step(dt):(window.SKW&&SKW.on?SKW.y:0);")
rep("(pos.y-(window.SKW&&SKW.on?SKW.y:0))*.5+(window.SKW&&SKW.on?SKW.y:0),pos.z);camDir","(pos.y-(window.LV31?LV31.base():0))*.5+(window.LV31?LV31.base():0),pos.z);camDir")
m=re.search(r"if\(pos\.y<=\(window\.SKW&&SKW\.on\?SKW\.y:0\)\+0?\.001\)",src);assert m;rep(m.group(0),"if(pos.y<=(window.LV31?LV31.base():0)+.001)")
rep("const inLoc=(x,z)=>{const k=Math.round((x-IN.X)/IN.DX);","const inLoc=(x,z)=>{if(!IN.DX)return[IN.k,x-IN.X,z-IN.Z];const k=Math.round((x-IN.X)/IN.DX);")
rep(" if(lx<-20.2&&lz>4.6&&k<3)inGo(k+1,-21.5,2.6,Math.PI);else if(lx<-20.2&&lz<-4.6&&k>0)"," if(IN.DX&&lx<-20.2&&lz>4.6&&k<3)inGo(k+1,-21.5,2.6,Math.PI);else if(IN.DX&&lx<-20.2&&lz<-4.6&&k>0)")
rep("const wp=new THREE.Vector3(fx+a.P.g.position.x,0,a.P.g.position.z)","const wp=new THREE.Vector3(fx+a.P.g.position.x,IN.DX?0:(k-1)*3.6,a.P.g.position.z)")
v=sys.argv[1] if len(sys.argv)>1 else 'v10.296'
m=re.search(r'(<div id="ver"[^>]*>)v[\d.]+(</div>)',src);assert m;src=src.replace(m.group(0),m.group(1)+v+m.group(2),1)
lv=open('src/lv31.js',encoding='utf8').read();ib=''.join(open(f'src/ib31{c}.js',encoding='utf8').read().rstrip('\n')+'\n' for c in 'abcdefg')
import os
i18=open('src/i18n.js',encoding='utf8').read() if os.path.exists('src/i18n.js') else ''
M='// ---------- language ----------';assert src.count(M)==1
src=src.replace(M,lv.rstrip('\n')+'\n'+ib.replace('// __I18N__\n',i18)+M)
open('site/index.html','w',encoding='utf8').write(src);print('ok',len(src))
