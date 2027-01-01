p='/tmp/w/pt30/c_bus.js';s=open('/tmp/w/pt30/_c_bus_v292.js',encoding='utf8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
r("for(const z of[-1,1])T.b(0,.86,z*(W-.02),10.6,.92,.05,'#fff');","T.b(0,.86,-(W-.02),10.6,.92,.05,'#fff');for(const[a,b]of[[-5.3,0],[1.5,3.8],[4.8,5.3]])T.b((a+b)/2,.86,W-.02,b-a,.92,.05,'#fff');")
r("for(const x of[-4.5,-3,-1.5,0,1.5,3.1,4.9])T.b(x,2.05","for(const x of[-4.5,-3,-1.5,-.04,1.54,3.1,3.76,4.86])T.b(x,2.05")
r("for(const z of[-1,1])Q.b(0,1.36,z*(W+.005),10.6,.1,.02,'#f4f4f0');","Q.b(0,1.36,-(W+.005),10.6,.1,.02,'#f4f4f0');for(const[a,b]of[[-5.3,0],[1.5,3.8],[4.8,5.3]])Q.b((a+b)/2,1.36,W+.005,b-a,.1,.02,'#f4f4f0');")
i=s.index(" for(const x of[4.25,.75]){const w=x>2?1.1:1.5;Q.b");j=s.index("\n",i)
s=s[:i]+""" const SEATC=(x,z)=>x>2?'#d9a520':x>1&&z<0?'#d9708f':'#33538c',DA=new Box3(),DB=new Box3();for(const[x,w]of[[4.3,1.0],[.75,1.5]]){Q.b(x,2.4,W,w+.1,.1,.06,'#2a2e32');Q.b(x,.42,W-.1,w,.06,.3,'#e8b422');for(const o of[-1,1])Q.cy(x+o*(w/2-.06),1.5,W-.16,.018,1.5,'#e8c23a');for(const o of[-1,1]){const D=o<0?DA:DB,m=x+o*w/4,h=w/2-.02;for(const e of[-1,1])D.b(m+e*(h/2-.03),1.4,W+.01,.06,1.92,.04,'#2a2e32');D.b(m,2.33,W+.01,h,.07,.04,'#2a2e32');D.b(m,.5,W+.01,h,.1,.04,'#2a2e32');D.b(m,1.42,W+.012,h-.1,1.74,.012,'#8fb3c4')}}"""+s[j:]
r("Q.b(4.55,1.0,-.62,.5,.6,.5,'#2b2f33');","Q.b(3.8,.86,-.62,.5,.12,.5,'#2b2f33');Q.b(3.55,1.3,-.62,.1,.8,.48,'#2b2f33');Q.b(4.85,1.05,-.62,.4,.7,.9,'#2b2f33');Q.cy(4.55,1.32,-.62,.2,.03,'#17181a','y',12);Q.b(3.35,1.3,-.62,.03,1.6,1.1,'#7f8a92');Q.b(3.62,1.1,.15,.22,1.0,.2,'#e8c23a');")
r("for(const z of[-1,1])V.b(0,2.05,z*(W-.05),9.9,1.3,.02,'#fff');","V.b(0,2.05,-(W-.05),9.9,1.3,.02,'#fff');for(const[a,b]of[[-4.95,0],[1.5,3.8],[4.8,4.95]])V.b((a+b)/2,2.05,W-.05,b-a,1.3,.02,'#fff');")
# 안쪽 마감: 밝은 천장과 벽, 띠 조명, 나뭇결 바닥, 분홍·노랑 배려석, 기둥 단추, 광고 그림판
r("Q.b(0,.42,0,10.4,.1,2.4,'#4a4f55');","Q.b(0,.42,0,10.4,.1,2.4,'#4a4f55');const LC=new THREE.Color(1.66,1.95,1.5),LW=new THREE.Color(1.28,1.3,.98),LL=new THREE.Color(2.3,2.4,1.9);Q.b(-.8,.476,0,8.6,.012,.5,'#8b8f86');for(const z of[-.27,.27])Q.b(-.8,.482,z,8.6,.01,.03,'#e8b422');Q.b(0,2.735,0,10.3,.03,2.36,LC);for(const z of[-.72,.72]){Q.b(-.2,2.71,z,8.8,.03,.16,LL);Q.b(0,2.6,z*1.5,10.1,.2,.14,LW)}Q.b(-L+.415,1.6,0,.02,2.2,2.36,LW);{let k=0;const g=(y,z,h,w,c)=>Q.b(-L+.435+.012*k++,y,z,.02,h,w,c);g(1.75,0,.9,1.5,'#5a3b22');g(1.75,0,.82,1.42,new THREE.Color(1.1,1.35,1.4));g(1.5,0,.24,.9,new THREE.Color(1.2,1.1,.8));g(1.7,0,.14,.7,'#c8432f');g(1.8,0,.07,1.0,'#39434a');g(1.89,0,.1,.56,'#c8432f');g(1.97,0,.07,.84,'#39434a');g(1.46,0,.16,.16,'#2a221a')}for(let i=0;i<9;i++)for(const z of[-1,1])Q.b(-4.2+i*.95,2.6,z*1.005,.7,.13,.012,['#e8b422','#2b8fd0','#d9546a','#2f9a5a'][(i+(z>0?2:0))%4]);for(const z of[-1,1])for(const x of[-4.5,-3,-1.5,-.04,1.54,3.1,3.76,4.86])Q.b(x,2.05,z*(W-.06),.15,1.5,.012,LW);Q.b(0,.86,-(W-.055),10.4,.84,.02,LW);for(const[a,b]of[[-5.2,0],[1.5,3.8]])Q.b((a+b)/2,.86,W-.055,b-a,.84,.02,LW);")
r("Q.b(x-.05,.86,z,.46,.1,.46,'#33538c');Q.b(x-.28,1.22,z,.09,.66,.46,'#33538c');","{const C=SEATC(x,z);Q.b(x-.05,.86,z,.46,.1,.46,C);Q.b(x-.33,1.22,z,.09,.66,.46,C);Q.b(x-.33,1.5,z,.1,.14,.44,'#f2efe8')}")
r("return{T:T.geo(),Q:Q.geo(),V:V.geo()}})();","return{T:T.geo(),Q:Q.geo(),V:V.geo(),A:DA.geo(),B:DB.geo()}})();")
r("seats:BUS_SEATS.slice(0,8),seatY:1.34,glassI:2});c.ptb={pm,l};setRoute(c,'472')}","seats:SEATN,seatY:1.34,glassI:2});c.ptb={pm,l};c.k30=KND.bus;c.dA=new THREE.Mesh(BG.A,BQ);c.dB=new THREE.Mesh(BG.B,BQ);g.add(c.dA,c.dB);folk(c);setRoute(c,'472')}")
r("function dressBus(c){","""// ---- 탈것마다 문 자리와 바닥 높이, 자리 목록. 0번은 운전석(이용자는 앉을 수 없음) ----
const SEATN=[[3.8,-.62],...BUS_SEATS.slice(1)],STAND=[[2.0,.3,1],[.9,-.32,-1],[-.8,.3,1],[-2.2,-.32,-1],[3.0,-.1,1]];
const KND={bus:{i:4.3,o:.75,w:1.25,f:.47},bus70:{i:.6,o:.6,w:1.2,f:.35,D:1},bus50:{i:1.9,o:1.9,w:1.15,f:.3,D:1},tram:{i:3.4,o:-3.4,w:1.1,f:.35}};
const drvL=(L,k)=>{const f=k[1]==='f';return Object.assign(L,{id:++rN,cl:k[0],f,v:pickV(k),sc:f?.95:.99,act:'lap',bag:'',di:3,ty:'drv',h:'#1b1716'})};
// 안에 탄 사람: 한 대에 그리기 한 번. 타고 내리면 다시 만든다
function folk(c){const n=c.g.userData.seats.length,e=c.era||'now';c.oc=[];c.sd=[];c.oc[0]=Object.assign(mkL(e),{t:e==='now'?'#2f4a7a':'#3a4636',cap:e==='now'?null:'#2a2f3a',z:false,f:false});for(let i=1;i<n;i++)c.oc[i]=null;for(let i=0;i<STAND.length;i++)c.sd[i]=null;c.nl=1;drvL(c.oc[0],'mm');c.fk=new THREE.Mesh(new THREE.BufferGeometry(),BQ);c.fk.visible=false;c.g.add(c.fk);c.fd=1}
function folkGeo(c){c.fd=0;const B=new Box3(),k=c.k30,ST=c.g.userData.seats,tr=c.g.userData.tram;c.oc.forEach((L,i)=>{if(!L||L.me||i===0&&c.driven)return;fig(B,ST[i][0]-(tr&&!i?0:.08),k.f,ST[i][1],0,L,i?'sit':tr?'stand':'drive')});c.sd.forEach((L,i)=>{if(!L)return;const q=STAND[i];fig(B,q[0],k.f,q[1],q[2]>0?-Math.PI/2:Math.PI/2,L,'strap')});
 if(k.D){const L=c.cd||(c.cd=Object.assign(drvL(mkL(c.era),k===KND.bus70?'yf':'ym'),{f:k===KND.bus70,t:'#3f5f8a',b:'#2a3550',cap:'#3f5f8a',h:'#1b1716',a:'lap',z:false}));fig(B,k.i-.75,k.f,.55,-Math.PI/2,L,'stand')}
 c.fk.geometry.dispose();c.fk.geometry=B.geo();c.fk.geometry.computeBoundingSphere()}
const seatFree=c=>{const L=[];for(let i=1;i<c.oc.length;i++)if(!c.oc[i])L.push(i);return L},sitIn=(c,L)=>{const F=seatFree(c);if(F.length){const ST=c.g.userData.seats,m=L.grp?c.oc.findIndex(q=>q&&q!==L&&L.grp.includes(q)):-1;c.oc[m>0?F.reduce((a,b)=>Math.hypot(ST[b][0]-ST[m][0],ST[b][1]-ST[m][1])<Math.hypot(ST[a][0]-ST[m][0],ST[a][1]-ST[m][1])?b:a):R1(F)]=L}else{const G=[0,1,2,3,4].filter(i=>!c.sd[i]);if(!G.length)return false;c.sd[R1(G)]=L}c.fd=1;return true};
const TRN=c=>!!(c&&c.g&&(c.k30||/^bus|^tram/.test(c.g.userData.kind||'')||c.g.userData.tram));PT30.isTransit=TRN;
function dressBus(c){""")
r("for(const S of p.ptS||[])if(S.s>=s-.6&&dir>0)out.push([S,base+S.s-s]);","for(const S of svL(p,c,dir))if((S.s-s)*dir>=-.6)out.push([S,base+(S.s-s)*dir]);")
r("function ahead(c,max=6,lim=700){","const NOL=[],svL=(p,c,dir)=>{if(!c||!c.era||c.era==='now')return dir>0?p.ptS||NOL:NOL;const L=p.ptE;return L?L.filter(S=>S.era===c.era&&S.dir===dir&&S.tram===!!(c.g&&c.g.userData.tram)):NOL};\nfunction ahead(c,max=6,lim=700){")
r("const e=dir>0?1:0;base+=dir>0?p.L-s:s;","const e=dir>0?1:0;base+=dir>0?p.L-s:s;if(p.tram){s=dir>0?p.L:0;dir=-dir;continue}")
r("const pull=c=>{let k=0,d=0,po=0;for(const S of c.path.ptS){if(!S.po||!S.r.includes(c.rt)&&c.ptS!==S)continue;const R=12+S.po*2.6,x=S.s-c.s,","const pull=c=>{let k=0,d=0,po=0;for(const S of svL(c.path,c,c.dir)){if(!S.po||S.r&&!S.r.includes(c.rt)&&c.ptS!==S)continue;const R=12+S.po*2.6,x=(S.s-c.s)*c.dir,")
r("if(!c.ptb||!c.path.ptS||c.dir<0||era!=='now')return r;","if(!c.k30||(c.era||'now')!==era||!svL(c.path,c,c.dir).length)return r;")
r("const STAY=9;","const STAY=11;")
i=s.index("{const _n=netTgt;");m="return Math.min(t,Math.max(.7,d*.75))}return t}}";j=s.index(m,i)+len(m)
s=s[:i]+"""{const _n=netTgt;netTgt=function(c,hl,x,z,dx,dz){let t=_n(c,hl,x,z,dx,dz);if(!c.k30||(c.era||'now')!==era||!c.path)return t;const L=svL(c.path,c,c.dir);if(!L.length&&!c.ptS)return t;const now=NOW();
  if(c.ptS){const S=c.ptS;if(now<c.ptU||now<S.at+STAY+18&&busyD(c,S))return 0;c.ptDone=S;S.bus=null;c.ptL=S;c.ptS=null;if(c.era==='1970'&&Math.hypot(S.x-pos.x,S.z-pos.z)<24)try{say(TC('오라이!'),LANG,1.15)}catch(e){}return t}
  for(const S of L){if(S===c.ptDone||S.bus&&S.bus!==c||S.r&&!S.r.includes(c.rt)&&!(ride&&ride.pt===c))continue;const d=(S.s-c.s)*c.dir;if(d<-1.2||d>45)continue;if(d<24&&c.prS!==S&&S.rdy&&!S.off){c.prS=S;prepOff(c,S)}if(d<.35&&(c.v||0)<1){c.ptS=S;c.ptU=now+STAY;S.bus=c;S.at=now;onStop(c,S);return 0}c.ptN=d<18?.95:0;return Math.min(t,Math.max(.7,d*.75))}c.ptN=0;return t}}"""+s[j:]
r("if(o.ptb&&o.path!==p)o.ptDone=null;","if(o.k30&&o.path!==p)o.ptDone=null;")
i=s.index("{const _s=netSpawn;netSpawn=function(c){if(c.ptb");j=s.index("\n",i)
s=s[:i]+"""{const _p=netPick;netPick=function(o,opts){const z=o.pl&&o.pl.get(o.path);return z&&opts.includes(z)?z:_p.apply(this,arguments)}}
// 어느 들머리에서 어떤 길로 돌아야 그 정류장에 닿는지(한 번만 셈)
const planTo=n=>{if(n.pln)return n.pln;n.pln=[];const D=n.dir||1;for(const e of GIN){if(e.p.tram||!e.p.nx)continue;const Q=[[e.p,e.dir,new Map()]],V=new Set([e.p.nm+e.p.L+e.dir]);let f=null;while(Q.length&&!f){const[p,d,m]=Q.shift();if(p===n.p&&d===D){f=m;break}if(m.size>8)continue;for(const o of p.nx[d>0?1:0]||[]){const k=o.p.nm+o.p.L+o.dir;if(V.has(k))continue;V.add(k);const m2=new Map(m);m2.set(p,o);Q.push([o.p,o.dir,m2])}}if(f)n.pln.push([e,f])}return n.pln};
{const _s=netSpawn;netSpawn=function(c){if(!c.k30||c.g.userData.tram||(c.era||'now')!==era)return _s(c);const K=GIN.slice(),n=PT30.near2;c.pl=null;c.want=n&&!n.tram&&!cars.some(b=>b!==c&&b.k30&&b.want===n&&b.out==null&&b.ptL!==n)?n:null;let F=[],PL=null;if(c.want){F=era==='now'?K.filter(e=>gS(e).includes(n)):[];if(!F.length){PL=planTo(n);const m=Math.min(...PL.map(q=>q[1].size));PL=PL.filter(q=>q[1].size<=m+1);F=PL.map(q=>q[0])}if(!F.length){n.nog=1;c.want=null}}if(!F.length&&era==='now')F=K.filter(e=>gS(e).length);if(F.length){GIN.length=0;GIN.push(...F)}_s(c);GIN.length=0;GIN.push(...K);if(c.out==null){if(PL){const q=PL.find(q=>q[0].p===c.path&&q[0].dir===c.dir);c.pl=q?q[1]:null}c.ptDone=null;c.ptS=null;if(c.ptb)pickRoute(c);load(c)}}}"""+s[j:]
r("(k===0&&c.nxt&&o.includes(c.nxt))?c.nxt:","(k===0&&c.nxt&&o.includes(c.nxt))?c.nxt:c.pl&&o.includes(c.pl.get(p))?c.pl.get(p):")
i=s.index("// ---- 기다리는 사람: 쉼터마다");j=s.index("PT30.TICK.push((dt,t)=>{if(era!=='now')return;peopleTick(dt);")
s=s[:i]+open('/tmp/w/pt30/people.js',encoding='utf8').read()+s[j:]
r("PT30.TICK.push((dt,t)=>{if(era!=='now')return;peopleTick(dt);","PT30.TICK.push((dt,t)=>{busTick(dt);peopleTick(dt);if(era!=='now')return;")
i=s.index("function boardable(){");j=s.index("\nconst nextS=",i)
s=s[:i]+"""function boardable(){if(drive||ride||crash||race||window.__in||pos.y>.5)return null;let b=null,bd=5.2;for(const c of cars){if(!c.k30||!c.ptS||c.driven||!c.g.visible||NOW()>c.ptU-.6&&!c.ptS.w.some(P=>P.bc===c&&P.st==='board'))continue;const l=toCarLocal(c.g,pos.x,pos.z),d=Math.max(0,Math.abs(l[0])-c.g.userData.len/2)+Math.abs(l[1])-1.25;if(d<bd&&d>-1){bd=d;b=c}}return b}
const vname=c=>c.g.userData.tram?TC('전차'):c.rt?TCF('{0}번 버스',c.rt):TC('버스');
function board(c){let F=seatFree(c);if(!F.length){const i=1+Math.floor(Math.random()*(c.oc.length-1)),L=c.oc[i];c.oc[i]=null;const k=[0,1,2,3,4].find(k=>!c.sd[k]);if(k!=null)c.sd[k]=L;else if(L&&L.bp)freeB(L.bp);F=[i]}const seat=R1(F);c.oc[seat]={me:1};c.fd=1;ride={id:'',seat,pt:c,want:0};c.ptU=Math.max(c.ptU,NOW()+1.5);pos.x=c.g.position.x;pos.z=c.g.position.z;pos.y=0;vy=0;if(tour)tour.follow=false;closeCard();const n=nextS(c);toast(TCF(COARSE?'{0}에 승객으로 타서 빈자리에 앉았어요. 내리려면 하차벨을 누르세요':'{0}에 승객으로 타서 빈자리에 앉았어요. 내리려면 하차벨(F)을 누르세요',vname(c)));chime([[72,.1],[76,.1],[79,.2]],.6);PT30.n.board=(PT30.n.board||0)+1;try{mpSend(true)}catch(e){}if(n)ride.say=NOW()+4}"""+s[j:]
r("function alight(msg){const c=ride&&ride.pt;if(!c)return;","function alight(msg){const c=ride&&ride.pt;if(!c)return;c.oc[ride.seat]=null;c.fd=1;")
r("if(era!=='now'||c.out!=null||!g.visible){alight","if((c.era||'now')!==era||c.out!=null||!g.visible){alight")
r("const t='🚌 '+TCF('{0}번 버스 타기',boardC.rt)","const t=(boardC.g.userData.tram?'🚋 ':'🚌 ')+(boardC.rt?TCF('{0}번 버스 타기',boardC.rt):TC(boardC.g.userData.tram?'전차 타기':'버스 타기'))")
r("return}_h();if(ride&&ride.pt){","return}_h();if(!drive&&!ride&&!rideHint&&!driveHint)stopHint();if(ride&&ride.pt){")
r("{const _h=driveHintTick;driveHintTick=function(){boardC=boardable();","""// 버스와 전차는 운전할 수 없다: 운전할 차를 찾을 때 뺀다(전차 정시 운행 놀이는 놀이 안에서만 따로 부른다)
{const _c=carAt;carAt=function(){const L=[];for(const c of cars)if(TRN(c)&&c.g.visible){L.push(c);c.g.visible=false}try{return _c.apply(this,arguments)}finally{for(const c of L)c.g.visible=true}}}
let shT=0;function stopHint(){if(NOW()<shT||pos.y>.5||window.__in||crash||race)return;for(const c of cars){if(!c.k30||!c.g.visible||c.out!=null||c.ptS)continue;const l=toCarLocal(c.g,pos.x,pos.z);if(Math.abs(l[0])<6&&Math.abs(l[1])<3.4&&(c.v||0)<1.5){shT=NOW()+45;toast(TC(c.g.userData.tram?'전차는 전차 정류장에서만 탈 수 있어요':'버스는 정류장에서만 탈 수 있어요'));return}}}
{const _h=driveHintTick;driveHintTick=function(){boardC=boardable();""")
r("BQ=new THREE.MeshLambertMaterial({color:'#fff',vertexColors:true});","BQ=new THREE.MeshLambertMaterial({color:'#fff',vertexColors:true});BQ.onBeforeCompile=nearCut(.42,.74);")
r("const pm=new THREE.MeshLambertMaterial({color:'#2b6cc4',side:THREE.DoubleSide}),","const pm=new THREE.MeshLambertMaterial({color:'#2b6cc4',side:THREE.DoubleSide});pm.onBeforeCompile=BQ.onBeforeCompile;const ")
# 창밖을 보려고 돌린 방향은 손을 떼도 버스 기준으로 그대로 둔다(이전에는 앞으로 되돌아갔다)
import re as _re
_a=s.index("if(!drag){const cy=heading+Math.PI-yaw;",s.index("ride.lp=[pos.x,pos.z];pos.y=0;vy=0;"));_b=s.index("dt*1.6)}",_a)+len("dt*1.6)}")
s=s[:_a]+"{const b=heading+Math.PI;if(ride.yo==null){ride.yo=inV?rideYo():0;yaw=b+ride.yo;pitch=inV?.3:.16}if(drag)ride.yo=Math.atan2(Math.sin(yaw-b),Math.cos(yaw-b));else yaw=b+ride.yo}"+s[_b:]
r("function arrived(c,S){","function arrived(c,S){if(c.era&&c.era!=='now'&&!ride.want){toast(TCF('이번 정류장은 {0}입니다',TC(S.n)));return}")
r("// 정류장 카드: E(탭)로",open('/tmp/w/pt30/view.js',encoding='utf8').read()+"// 정류장 카드: E(탭)로")
r("Q.b(-.4,2.62,z,7.6,.035,.035,'#e8c23a');","{Q.b(-.4,2.62,z,7.6,.035,.035,'#e8c23a');for(let x=-3.4;x<3.3;x+=.74){Q.b(x,2.5,z,.035,.22,.012,'#d9d2c0');for(const e of[-1,1]){Q.b(x+e*.055,2.33,z,.018,.13,.018,'#f2efe6');Q.b(x,2.33+e*.06,z,.12,.018,.018,'#f2efe6')}}}")
r("tram:{i:3.4,o:-3.4,w:1.1,f:.35}","tram:{i:3.4,o:-3.4,w:1.1,f:.58}")
r("Q.cy(4.55,1.32,-.62,.2,.03","Q.cy(4.5,1.36,-.62,.025,.3,'#17181a');Q.cy(4.38,1.5,-.62,.2,.03")
r("if(!L||L.me||i===0&&c.driven)return;","if(!L||L.me||L.bp||i===0&&c.driven)return;")
r("c.sd.forEach((L,i)=>{if(!L)return;const q=STAND[i];","c.sd.forEach((L,i)=>{if(!L||L.bp)return;const q=[stX(c,i),STAND[i][1],STAND[i][2]];")
r("fig(B,k.i-.75,k.f,.55,-Math.PI/2,L,'stand')","if(!L.bp)fig(B,k.i-.75,k.f,.55,-Math.PI/2,L,'stand')")
r("// 정류장 카드: E(탭)로",open('/tmp/w/pt30/riders.js',encoding='utf8').read()+"// 정류장 카드: E(탭)로")
# 기다리는 사람이 타려는 노선이 더 자주 온다
r("*(used.has(r)?.15:1)","*(used.has(r)?.15:1)*(1+(c.want?c.want.w.filter(P=>P.L&&P.L.rts&&P.L.rts.includes(r)).length*.8:0))")
r("「서울시 버스 노선 정보」(2026)'","「서울시 버스 노선 정보」, 「버스노선별 정류장별 시간대별 승하차 인원」(2026), 승객 목적은 「생활이동」 자료(출처: 서울특별시·KT, 서울시 통신데이터)를 시간대별로 정리해 참고'")
# 정류장에서 버스를 기다리는 이용자 옆을 지나는 승용차는 서지 않는다(서면 버스가 정류장에 못 들어온다). 이용자가 세워 둔 차는 그대로
r("{const _c=carAt;carAt=function(){const L=[];","{const _c=carAt;carAt=function(){const n=PT30.near2;const L=[];if(n&&Math.hypot(n.x-pos.x,n.z-pos.z)<5)for(const c of cars)if(!c.parked&&!c.driven&&c.g.visible&&!TRN(c)){L.push(c);c.g.visible=false}")
open(p,'w',encoding='utf8').write(s)
