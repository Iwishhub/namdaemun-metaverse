import sys
# patch_bg17.py <in> <out> : 개발판 index.html의 BG17 구간에 v12.0 손질 세 가지를 넣는다(글자 바꾸기, 구간 밖은 그대로).
#  가) 벽 칸 고르기를 정수 셈으로 바꿈(셰이더와 자바스크립트가 같은 답을 내야 문·가게 칸 자리를 알 수 있다)
#  나) 큰 필지 지붕을 여러 채로 나누기 (끄기 #bg=nosplit)
#  다) 문·가게 칸 앞에는 거리 소품을 두지 않기 (끄기 #bg=nodoor)
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read()
a=s.index('// ========== BG17:');b=s.index('// ========== AL17:')
blk=s[a:b]
def rep(old,new):
    global blk
    assert blk.count(old)==1,(blk.count(old),old[:70])
    blk=blk.replace(old,new)
if 'BG17.bay=' in blk: print('가~다 already patched')
else:
    # 가) 셰이더: 정수 셈 뒤섞기
    rep("float bgH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
        "float bgH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float bgT(float t){return floor(mod(t*t*3.+t*5.+7.,241.)+.5);}")
    rep("float kk=floor(bgH(vec2(floor(al),floor(dot(vBw.xz,bn.xz)*.11)))*4.),up=step(1.,fl);kk=mod(kk+up*floor(fl),4.);bgLr=bgH(vec2(floor(al)*1.7+floor(fl)*5.3,floor(dot(vBw.xz,bn.xz)*.11)+9.));",
        "float bgA=floor(al),bgB=floor(dot(vBw.xz,bn.xz)*.11),kk=mod(bgT(mod(bgT(mod(bgA*31.+bgB*57.+1000.,251.))*7.+bgA*13.+bgB*29.+500.,251.)),4.),up=step(1.,fl);kk=mod(kk+up*floor(fl),4.);bgLr=bgT(mod(bgT(mod(bgA*37.+bgB*71.+floor(fl)*113.+2000.,251.))*5.+bgA*17.+bgB*23.+700.,251.))/241.;")
    # 자바스크립트 쪽 같은 셈 + 지붕 나누기 도우미 (fixEra 앞)
    JS=r""" // ---- v12.0 (2026-12-25) 벽 칸 고르기를 자바스크립트에서도 알 수 있게: 셰이더의 bgT와 같은 정수 셈(작은 정수만 써서 기기마다 답이 같다).
     //  BG17.wk(시대, 건물[, 번호]) → 그 시대의 벽 종류 {t:H 한옥|P 판잣집|B 벽돌|C 콘크리트, bw 칸 너비, fr 불 켜진 칸 비율}, BG17.bay(bw,x,z,nx,nz[,층]) → {k 칸 그림 0~3, r 불빛 난수}
     {const md=(x,y)=>((x%y)+y)%y,bT=t=>md(t*t*3+t*5+7,241),bi=new Map();
      BG17.wk=(id,b,i)=>{if(i==null){if(!bi.size)blds.forEach((q,j)=>bi.set(q,j));i=bi.get(b)}const inM=pip(b.cx,b.cz,market);
       if(id==='1897')return{t:'H',bw:3,fr:.5};if(id==='1950')return inM?{t:'P',bw:3,fr:.38}:b.ruin50?null:{t:'B',bw:4,fr:.5};if(id==='1970')return hash(i,57)<.75?{t:'C',bw:4,fr:.62}:{t:'B',bw:4,fr:.5};return null};
      BG17.bay=(bw,x,z,nx,nz,fl=0)=>{const A=Math.floor((z*nx-x*nz)/bw+.5),B=Math.floor((x*nx+z*nz)*.11);return{A,B,k:md(bT(md(bT(md(A*31+B*57+1000,251))*7+A*13+B*29+500,251))+(fl>=1?Math.floor(fl):0),4),r:bT(md(bT(md(A*37+B*71+Math.floor(fl)*113+2000,251))*5+A*17+B*23+700,251))/241}};
      // 문·열린 가게 칸(1층): 한옥 판문·들어열개 가게, 판잣집 널문·좌판 가게, 벽돌 아치문, 콘크리트 올린 셔터·나무 문
      const DOORK={H:[1,3],P:[0,3],B:[0],C:[0,2]};BG17.door=(wk,x,z,n)=>!!wk&&DOORK[wk.t].includes(BG17.bay(wk.bw,x,z,n[0],n[1]).k);
      // 큰 필지 지붕 나누기: 필지를 긴 변 방향의 줄(깊이 dv)과 칸(길이 du)으로 잘라 줄마다 용마루가 따로 서게 한다. 필지 밖으로는 나가지 않게 필지 모양으로 자른다.
      BG17.splitOn=!/[#&]bg=nosplit/.test(location.hash);BG17.n.split=0;
      BG17.split=(it,dv,du,jh,sT)=>{const [b,h,sd]=it,p=b.p,n=p.length;if(!BG17.splitOn||n<3)return[it];let L=0,ux=1,uz=0;for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n],dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz);if(l>L){L=l;ux=dx/l;uz=dz/l}}
       let vx=-uz,vz=ux,Q=p.map(q=>[(q[0]-b.cx)*ux+(q[1]-b.cz)*uz,(q[0]-b.cx)*vx+(q[1]-b.cz)*vz]),mu=1e9,Mu=-1e9,mv=1e9,Mv=-1e9;Q.forEach(([a,c])=>{mu=Math.min(mu,a);Mu=Math.max(Mu,a);mv=Math.min(mv,c);Mv=Math.max(Mv,c)});
       if(Mv-mv>Mu-mu){[ux,uz,vx,vz]=[vx,vz,ux,uz];Q=Q.map(([a,c])=>[c,a]);[mu,Mu,mv,Mv]=[mv,Mv,mu,Mu]}
       const dep=Mv-mv,len=Mu-mu;if(dep<=dv*1.3&&len<=du*1.7)return[it];
       const clip=(P,ax,lim,sg)=>{const R=[];for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],da=(a[ax]-lim)*sg,dc=(c[ax]-lim)*sg;if(da<=0)R.push(a);if(da*dc<0){const t=da/(da-dc);R.push([a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t])}}return R};
       const nr=Math.max(1,Math.round(dep/dv)),out=[];
       for(let j=0;j<nr;j++){const v0=mv+dep*j/nr,v1=mv+dep*(j+1)/nr,nc=Math.max(1,Math.round(len/(du*(.8+.45*hash(sd*3+j,211)))));let u0=mu;
        for(let c=0;c<nc;c++){const u1=c===nc-1?Mu:mu+len*(c+1+(hash(sd*5+j*7+c,213)-.5)*.3)/nc;let P=clip(clip(clip(clip(Q,0,u0,-1),0,u1,1),1,v0,-1),1,v1,1);u0=u1;if(P.length<3)continue;
         let A=0,cx=0,cz=0;const W=P.map(q=>[b.cx+ux*q[0]+vx*q[1],b.cz+uz*q[0]+vz*q[1]]);for(let i=0;i<W.length;i++){const a=W[i],e=W[(i+1)%W.length],k=a[0]*e[1]-e[0]*a[1];A+=k;cx+=(a[0]+e[0])*k;cz+=(a[1]+e[1])*k}
         if(Math.abs(A)<3)continue;out.push([{p:W,cx:cx/(3*A),cz:cz/(3*A),sT},h+jh*hash(sd*11+j*13+c,217),(sd*131+j*17+c+1)%61])}}
       if(out.length<2)return[it];BG17.n.split+=out.length;return out}}
    """
    rep(" const fixEra=(id,grp)=>{",JS+" const fixEra=(id,grp)=>{")
    rep("const R=[],V=[];o.T.forEach(t=>{","const R=[],V=[];(b.sT&&o.T.length>b.sT.length?b.sT:o.T).forEach(t=>{")
    # 나) 지붕 목록을 나눠서 올림: 1897 기와(줄 깊이 10 m, 칸 17 m)·초가(9, 13), 1950 함석(8, 11, 높이 조금씩 다르게). 나눈 칸은 물매 고리를 셋으로 줄여 면 수를 아낀다
    rep("if(id==='1897'){kill([ETX.tile,ETX.thatch]);add(G,'giwa');add(T,'thatch')}if(id==='1950'){kill([ETX.tin,ETX.rust]);add(N,'tin')}",
        "const sp=(L,dv,du,jh,sT)=>L.flatMap(it=>BG17.split(it,dv,du,jh,sT));if(id==='1897'){kill([ETX.tile,ETX.thatch]);add(sp(G,10,17,0,[0,.45,1]),'giwa');add(sp(T,9,13,0,[0,.4,1]),'thatch')}if(id==='1950'){kill([ETX.tin,ETX.rust]);add(sp(N,8,11,.3),'tin')}")
    # 다) 문 앞 비우기: 자리가 문·가게 칸이면 벽을 따라 옆으로 옮기고, 옮길 데가 없으면 놓지 않는다
    rep("const PR=!/[#&]bg=noprops/.test(location.hash);let propM=null;BG17.pp={};",
        "const PR=!/[#&]bg=noprops/.test(location.hash),DOOR=!/[#&]bg=nodoor/.test(location.hash);let propM=null;BG17.pp={};BG17.n.door={};")
    rep("let n=0;\n  const DEN=","let n=0,nMv=0,nSk=0;\n  const DEN=")
    rep("const mat=id==='1897'&&hash(ei,61)<=.55;","const mat=id==='1897'&&hash(ei,61)<=.55,wk=DOOR?BG17.wk(id,e.b):null;let last=-9;")
    rep("it=SET.find(q=>r<q[1]),o=.5,x=e.a[0]+e.d[0]*s+e.n[0]*o,z=e.a[1]+e.d[1]*s+e.n[1]*o;if(bldAt(x,z))continue;",
        "it=SET.find(q=>r<q[1]),o=.5;let s2=s;if(wk){const ok=t=>t>.9&&t<e.len-.9&&t-last>1.7&&!(mat&&Math.abs(t-e.len/2)<2)&&![-.65,0,.65].some(q=>BG17.door(wk,e.a[0]+e.d[0]*(t+q),e.a[1]+e.d[1]*(t+q),e.n));s2=[s,s+1.5,s-1.5,s+2.7,s-2.7].find(ok);if(s2==null){nSk++;continue}if(s2!==s)nMv++}"
        "const x=e.a[0]+e.d[0]*s2+e.n[0]*o,z=e.a[1]+e.d[1]*s2+e.n[1]*o;if(bldAt(x,z))continue;last=s2;")
    rep("for(const k in GEO)GEO[k].dispose();BG17.n['props'+id]=","for(const k in GEO)GEO[k].dispose();BG17.n.door[id]='옮김 '+nMv+'·뺌 '+nSk;BG17.n['props'+id]=")
    rep("// 끄기: 주소 끝 #bg=old 또는 localStorage ndm-bg17=\"off\".","// v12.0(2026-12-25): 큰 필지 지붕 나누기(끄기 #bg=nosplit), 문·가게 칸 앞 소품 비우기(끄기 #bg=nodoor).\n// 끄기: 주소 끝 #bg=old 또는 localStorage ndm-bg17=\"off\".")
#  라) 지붕 덩어리를 구역(120 m 칸)별로 나눔: 화면·그림자 범위 밖 구역의 지붕은 그리지 않는다(v12.0 칠패 삼각형 한도). 한 덩어리로 되돌리기 #bg=oneroof
if 'BG17.rc=' in blk: print('라 already patched')
else:
    rep("const add=(L,k)=>{const g=BG17.R.roofGeo(L,BG17.R.OP[k]);if(!g)return;const m=new THREE.Mesh(g,BG17.R.RM[k]);m.castShadow=true;m.receiveShadow=true;grp.add(m);BG17.n['roof'+id+k]=L.length};",
        "const add=(L,k)=>{const C=BG17.rc,by={};let nc=0;L.forEach(it=>{const q=C?Math.floor(it[0].cx/C)+','+Math.floor(it[0].cz/C):0;(by[q]=by[q]||[]).push(it)});for(const q in by){const g=BG17.R.roofGeo(by[q],BG17.R.OP[k]);if(!g)continue;const m=new THREE.Mesh(g,BG17.R.RM[k]);m.castShadow=true;m.receiveShadow=true;grp.add(m);nc++}BG17.n['roof'+id+k]=L.length;BG17.n['roofc'+id+k]=nc};")
    rep(" const fixEra=(id,grp)=>{"," BG17.rc=/[#&]bg=oneroof/.test(location.hash)?0:RCSIZE; // 지붕 덩어리 구역 크기(m)\n const fixEra=(id,grp)=>{".replace('RCSIZE',sys.argv[3] if len(sys.argv)>3 else '120'))
s2=s[:a]+blk+s[b:]
open(out,'w',encoding='utf8').write(s2)
print('ok',len(s2)-len(s))
