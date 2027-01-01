import json,re,sys
src,out=sys.argv[1:3]; VER=sys.argv[3] if len(sys.argv)>3 else None
h=open(src,encoding='utf8').read(); D='/tmp/w/pt30/'
ED=[]
def ed(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:80]); h=h.replace(a,b); ED.append((a,b))
NEWCW=[[[70.6,176.7],[47.5,150.7]],[[108.8,77.8],[134.6,99.9]],[[3.1,218.8],[-13.5,189.1]],[[246.1,25.4],[238,-1.9]],[[271.2,-13.4],[281.1,12.3]],[[-117.5,-74.7],[-99.5,-74.7]],[[-133.7,-155],[-105.3,-133.7]],[[-277,71.2],[-251.3,92.6]],[[-97.3,113.3],[-79.5,108.2]],[[-273.4,-27.2],[-276.1,-37.9]]]
ed("let seed=20261215;","const PTON=(()=>{try{return localStorage.getItem('ndm-pt30')!=='off'&&!/[#&]pt=old/.test(location.hash)}catch(e){return true}})();let seed=20261215;")
ed("MKs('c1');const segX=","// PT30: crosswalks 5.. are the real ones added from the city data (now only), each with its own signal phase\nconst PTCW={P:[],ph:i=>{const P=PTCW.P[i];return P?((performance.now()/1000+P.off)%P.T+P.T)%P.T:99},red:i=>PTCW.ph(i)<(PTCW.P[i]?PTCW.P[i].dur:0)};\nif(PTON)for(const c of "+json.dumps(NEWCW,separators=(',',':'))+"){CW.push(c);cwR.push(false)}\nMKs('c1');const segX=")
ed("const v=red||i===d||s&&i===0;if(v!==cwR[i]){cwR[i]=v;for(","const v=i>4?PTCW.red(i)||i===d:red||i===d||s&&i===0;if(v!==cwR[i]){cwR[i]=v;if(i<5)for(")
ed("PEDC[v?1:0]);PEDL.instanceColor.needsUpdate=true}}}","PEDC[v?1:0]);if(i<5)PEDL.instanceColor.needsUpdate=true}}}")
ed("for(let i=era==='1970'?1:0;i<CW.length;i++)if(cwR[i]&&","for(let i=era==='1970'?1:0,n=era==='now'?CW.length:5;i<n;i++)if(cwR[i]&&")
ed("const z08=a===CW[0][0],WS","const z08=a===CW[0][0]||CW.findIndex(c=>c[0]===a)>4,WS")
ed("CW.some(([a,b],i)=>(i||era!=='1970')&&segDist","CW.some(([a,b],i)=>(i>4?era==='now':i||era!=='1970')&&segDist")
ed("for(const[a,b]of CW.slice(1)){const t=segX","for(const[a,b]of CW.slice(1,5)){const t=segX")
ed("const crossers=[];CW.forEach(([a,b],ci)","const crossers=[];CW.slice(0,5).forEach(([a,b],ci)")
ed("for(let i=0;i<3&&i<crossers.length;i++)crossers[i].g.visible=false","for(let i=0;i<crossers.length;i++)if(i<3||crossers[i].ci)crossers[i].g.visible=false")
ed("if(carRed&&(p.wait-=dt)<0&&xsGo())","if(p.ci?cwR[p.ci]&&(p.wait-=dt)<0&&PTCW.ph(p.ci)<1.6:carRed&&(p.wait-=dt)<0&&xsGo())")
ed("p.u+=dt*1.25/Math.hypot(B[0]-A[0],B[1]-A[1]);if(p.u>=1)","p.u+=dt*(p.csp||1.25)/Math.hypot(B[0]-A[0],B[1]-A[1]);if(p.u>=1)")
ed("CW.filter((c,i)=>i||era!=='1970')","CW.filter((c,i)=>era!=='1970'||i&&i<5)")
ed("name:'회현역',cat:'교통',x:20,z:186,","name:'회현역',cat:'교통',x:PTON?26:20,z:PTON?160:186,")
P=json.load(open('/tmp/w/raw/stops_placed.json'));T=json.load(open('/tmp/w/raw/stops.json'))
SH='02118 02122 02124 02125 02126 02127 02145 02146 02219 02506 02233'.split()
RD=dict(l.split('=') for l in '02118=세종대로 02122=세종대로 02124=소월로 02125=소월로 02126=남대문로 02127=남대문로 02145=퇴계로 02146=퇴계로 02219=남대문로 02506=세종대로 02233=세종대로 02121=세종대로 02278=남대문로 02605=남대문로 02680=남대문로 02707=세종대로 02708=세종대로'.split())
S=[dict(id=k,x=v['x'],z=v['z'],ux=v['ux'],uz=v['uz'],k=v['k'],nm=RD[k],n=T[k]['n'],t=T[k]['t'],r=[r for r in T[k]['r'] if r!='공항테스트'],sh=1 if k in SH else 0) for k,v in P.items()]
X=[(1,275.12,21.62,.9331,-.3597,1,0),(2,213.98,37.91,.9442,-.3294,1,1),(3,77.83,172.17,.7071,-.7071,1,1),(4,18.71,212.71,.8944,-.4472,1,1),(5,29,162,-.8427,.5384,1,0),(6,245.75,-6.71,-.9586,.2846,1,0),(7,262.71,-11.71,-.9441,.3297,-1,1)]
EX=[dict(n=n,x=x,z=z,ux=a,uz=b,m=m,est=e) for n,x,z,a,b,m,e in X]
UP=[dict(n=1,x=-62,z=-98,ux=.9285,uz=-.3714,m=-1,g='남대문시장'),dict(n=2,x=-85.54,z=-133.24,ux=-1,uz=0,m=1,g='북창동·소공동'),dict(n=3,x=-150,z=-152,ux=-.7433,uz=.669,m=1,g='신한은행 본점')]
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
blk=''.join(open(D+f,encoding='utf8').read().rstrip('\n')+'\n' for f in ['a_core.js','pass.js','b_cross.js','c_bus.js','d_ug.js'])
_m='// ---- 매 프레임 ----\n';assert blk.count(_m)==1;blk=blk.replace(_m,''.join(open(D+f,encoding='utf8').read().rstrip('\n')+'\n' for f in ['inside.js','e_tr.js'])+_m)
import os
tr=open(D+'i18n.json',encoding='utf8').read() if os.path.exists(D+'i18n.json') else '{}'
blk=blk.replace('__STOPS__',J(S)).replace('__EXITS__',J(EX)).replace('__UPS__',J(UP)).replace('__RIDE__',open('/tmp/w/dat/out/ridedata.json',encoding='utf8').read())
if tr!='{}': blk=blk.replace("PT30.TICK=[];","PT30.TICK=[];\nObject.assign(I18N.CT,"+J(json.loads(tr))+");",1)
blk=blk.replace("SRC.pts=['","SRC.pts=['")
open('/tmp/w/block.js','w',encoding='utf8').write(blk)
A='// ---------- language ----------'
ed(A,blk+A)
if VER: ed('<div id="ver">'+re.search(r'<div id="ver">([^<]*)',h).group(1)+'</div>','<div id="ver">'+VER+'</div>')
open(out,'w',encoding='utf8').write(h); json.dump(ED,open('/tmp/w/edits.json','w'),ensure_ascii=False); print('ok',len(blk),len(ED))
