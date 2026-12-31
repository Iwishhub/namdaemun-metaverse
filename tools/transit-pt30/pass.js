// ---- 승객: 나이·성별·차림·목적·가는 곳이 있는 한 사람. 버스·정류장·열차·승강장이 모두 같은 틀을 쓴다 (사용자 제보 12-31) ----
// 자료(서울 열린데이터광장): 버스 노선·정류장·시간대별 승하차 OA-12913(2026-11), 수도권 생활이동 도착지 회현동 OA-22298(2026-11, 서울시·KT), 4호선 역별 승하차 OA-12921(2025).
// RD.S[정류장]=[버스 한 대당 타는 사람(0.25명 단위, 0~23시), 내리는 사람, 차 안 사람(1명 단위), 가는 구[구,%,노선], 온 구], RD.P 이동 목적 %, RD.A 목적별 나이·성별 천분율, RD.T 4호선 한 칸당 타고 내리는 사람
const RD=__RIDE__,T36=s=>[...s].map(c=>parseInt(c,36));for(const k in RD.S){const q=RD.S[k];q.on=T36(q[0]).map(v=>v/4);q.of=T36(q[1]).map(v=>v/4);q.ld=T36(q[2])}PT30.RD=RD;
const dayK=()=>PT30.day||(new Date(Date.now()+9*36e5).getUTCDay()%6?'wd':'we');
// 지금 몇 시인가: 밤은 실제 밤 시각(아니면 20시), 노을은 18시, 낮은 시장 시계(8~17시)
const hourK=()=>{if(PT30.hr!=null)return PT30.hr;let h=14;try{if(night){const r=new Date(Date.now()+9*36e5).getUTCHours();h=r>=19||r<5?r:20}else if(window.ENV9&&ENV9.duskT)h=18;else h=DR15.h}catch(e){}return Math.max(0,Math.min(23,Math.floor(h)||0))};
const wpk=(L,w)=>{let t=0;for(const x of w)t+=x;if(!(t>0))return L[0];t*=Math.random();for(let i=0;i<L.length;i++)if((t-=w[i])<0)return L[i];return L[L.length-1]},poi=m=>{const l=Math.exp(-m);let k=0,p=Math.random();while(p>l&&k<9){k++;p*=Math.random()}return k};
// 몸 종류: t 청소년, y 청년, a 어른, m 중년, s 어르신, k 어린이
const BV={tf:['f8','f2','f3','f11'],tm:['m3','m8','m1','m2'],yf:['f1','f2','f10','f11','f3','f13','f8'],ym:['m1','m2','m8','m10','m3'],af:['f4','f5','f13','f9'],am:['m4','m5','m10'],mf:['f6','f9','f5'],mm:['m6','m5','m4'],sf:['f7','f12'],sm:['m7','m9'],kf:['gk'],km:['bk']},VH={f1:'#5a3022',f2:'#1b1716',f3:'#1b1716',f4:'#2e211a',f5:'#4a3426',f6:'#2e211a',f7:'#9b9896',f8:'#1b1716',f9:'#1b1716',f10:'#2e211a',f11:'#1b1716',f12:'#9b9896',f13:'#4a3426',m5:'#2e211a',m7:'#d8d5cf',m9:'#d8d5cf',m10:'#2e211a',gk:'#2e211a'};
const FXN=['CN','CN','JP','JP','TW','US','EU','SEA'],FXH=['#1b1716','#3b2a20','#6b4a2e','#b08a52','#d9c08a','#8a8a8a','#c9c6c0'],FXS=['#e3b98f','#d8ae88','#b98660','#8a5a3c','#f1d6c2','#e2b998'];
// 차림: [윗옷들, 아래옷들, 드는 것]
const WR={suit:[['#2b3444','#e9ecef','#3a3f48','#9db4cc','#5c4a42','#8d99a6','#d9c9b0','#6f4a55','#3f5a58','#b7a6c4'],['#23262c','#3a3d44','#4a4038','#2c3a4a']],stu:[['#28364f','#5a6472','#e8e4da','#8a3b3b','#3f5a4a','#c7b37a'],['#3a4152','#5b6270','#2c2f36']],cas:[['#d98a8a','#7fa3c4','#e8dcc4','#8fae8a','#c9b2d6','#d9a860','#f0ede4','#5b7aa0','#b85c4a','#6d8f8a'],['#3f536e','#6b665e','#2f3338','#8a7a62','#4d5a6a']],mer:[['#c8452f','#2f6fa8','#3f7a4a','#d08a2c','#7a3f7a','#4a4f58'],['#2f3338','#4a4438','#38424e']],old:[['#8a3f52','#4f7a6a','#7a5a8a','#c9b79a','#5c6b7a','#a8653f'],['#4a4540','#6b665e','#3a3f48']],kid:[['#f2c230','#ef7f6a','#6fb6e0','#8fcf8a','#f0a0c0'],['#3f6ba0','#5a5048','#c4596a']]};
const TYD={work:['suit','pack',.3],off:['suit','pack',.3],sch:['stu','pack',.95],schb:['stu','pack',.95],home:['cas','shop',.35],shop:['cas','cart',.15],shopb:['cas','shop',.9],deal:['mer','pack',.4],dealb:['mer','box',.75],eat:['cas','',0],biz:['suit','pack',.45],meet:['cas','shop',.12],tour:['cas','pack',.7],tourb:['cas','shop',.5],errand:['cas','',0]};
const VLU={};let vN=0,rN=0;const pickV=(k,fx)=>{let b=null,bm=1e9;for(const v of BV[k]){const m=(VLU[v]||0)+Math.random()*2;if(m<bm){bm=m;b=v}}VLU[b]=++vN+3;return b+(fx?':'+fx:'')};
// 한 차·한 정류장 안에서 같은 얼굴이 겹치지 않게, 이미 있는 사람과 다른 몸·다른 윗옷으로 고친다
const NB4={tf:['yf'],tm:['ym'],yf:['tf','af'],ym:['tm','am'],af:['yf','mf'],am:['mm','ym'],mf:['af'],mm:['am','ym']};
function uq(G,A){const u=new Set(),c={};for(const L of A)if(L){u.add(L.v.split(':')[0]);c[L.t]=1}for(const L of G){const b=L.v.split(':'),k=L.cl+(L.f?'f':'m');if(!L.bp&&u.has(b[0])){const C=[...BV[k]||[],...(NB4[k]||[]).flatMap(q=>BV[q])].filter(v=>!u.has(v));if(C.length){const m=C.slice(0,3),v=m[Math.floor(Math.random()*m.length)];L.v=v+(b[1]?':'+b[1]:'');if(!L.fx)L.h=VH[v]||'#1b1716';VLU[v]=++vN+3}}
 if(!L.bp&&c[L.t]&&(L.era||'now')==='now'){const T=WR[L.kd?'kid':L.cl==='s'?'old':(TYD[L.ty]||TYD.meet)[0]][0].filter(q=>!c[q]);if(T.length)L.t=R1(T)}u.add(L.v.split(':')[0]);c[L.t]=1}return G}
const kidP=()=>dayK()==='wd'?.05:.14;
// dr: in 이 동네에 내릴 사람, out 이 동네에서 떠나는 사람, by 지나가는 사람. o.cl·o.f·o.ty로 고정할 수 있음
function mkR(e='now',dr='by',o={}){const L=mkL(e),h=hourK(),D=dayK(),T=RD.P[dr==='out'?'out':'in'][D],i=wpk([0,1,2,3,4,5],T.map(r=>r[h]));let a=wpk([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],RD.A[D][i]),f=a>7,g=a%8,R=Math.random();
 let cl=g<1?'a':g<2?'t':g<3?'y':g<4?(R<.5?'y':'a'):g<5?'a':g<6?'m':g<7?(R<.5?'m':'s'):'s',ty;const q=Math.random();
 // '기타'(자료에 이유가 없음)는 시간대로 나눠 추정: 식사, 업무, 도매 물건 떼기, 구경·약속
 if(i===0)ty=dr==='out'?'off':'work';else if(i===1)ty=dr==='out'?'schb':'sch';else if(i===2)ty=dr==='out'?h<10?cl==='t'?'sch':'work':'errand':'home';else if(i===3)ty=dr==='out'?'shopb':'shop';else if(i===4)ty=dr==='out'?'tourb':'tour';
 else{const w=h>=11&&h<14||h>=17&&h<21?[.35,h<14?.2:.05,.08,.37]:h>=21||h<7?[.05,.1,.65,.2]:[.12,.3,.18,.4];const j=wpk([0,1,2,3],w);ty=j===0?'eat':j===1?'biz':j===2?(dr==='out'?'dealb':'deal'):(dr==='out'?R<.5?'shopb':'meet':'meet')}
 if(cl==='t'&&(ty==='work'||ty==='biz'||ty==='deal'||ty==='off'||ty==='dealb'))ty=h<10?'sch':dr==='out'?'schb':'meet';if(cl==='s'&&ty==='biz')ty='errand';
 if(o.cl)cl=o.cl;if(o.f!=null)f=o.f;if(o.ty)ty=o.ty;
 let fx='';if(e==='now'&&!o.kd&&(ty==='tour'||ty==='tourb'?q<.65:(ty==='meet'||ty==='eat'||ty==='shopb')&&q<.09)){fx=o.fx||FXN[Math.floor(Math.random()*8)];if(ty==='meet'||ty==='eat')ty=dr==='out'?'tourb':'tour';if(cl==='s'||cl==='t')cl='y'}
 L.id=++rN;L.cl=cl;L.f=f;L.ty=ty;L.dr=dr;L.fx=fx;L.kd=0;L.v=o.v||pickV(cl+(f?'f':'m'),fx);
 const W=TYD[ty]||TYD.meet,C=WR[cl==='s'?'old':W[0]];if(e==='now'){L.t=R1(C[0]);L.b=R1(C[1])}L.bag=e==='now'&&Math.random()<W[2]?W[1]:'';if(cl==='s'&&L.bag==='pack')L.bag='';
 L.sc=(cl==='t'?.95:cl==='s'?.94:cl==='m'?.965:.985)*(f?.965:1)+(Math.random()-.5)*.05;L.di=Math.floor(Math.random()*8);L.z=dr!=='out'&&(cl==='s'||ty==='off'||ty==='work'&&h<9)&&Math.random()<.28;L.a=e==='now'&&!L.z&&cl!=='s'&&Math.random()<.5?'phone':'lap';
 if(fx){try{const N=NAT[fx];L.sk=N.sk[L.id%N.sk.length];L.hr=N.hr[L.id%N.hr.length]}catch(_){L.sk=L.hr=0}L.v+='-'+L.sk+'-'+L.hr;L.h=FXH[L.hr];L.s=FXS[L.sk]}else L.h=VH[L.v]||'#1b1716';
 L.act=L.z?'doze':ty==='tour'||ty==='tourb'?'win':cl==='s'?R1(['lap','win','lap']):L.a==='phone'?'phone':R1(['win','lap','win']);L.par=L.kid=L.grp=null;return L}
// 한 일행: 아이는 언제나 부모와 함께. 관광·구경·장보기는 둘이 다니기도 한다
function mkG(e='now',dr='by',o={}){const A=mkR(e,dr,o),h=hourK();let B=null;if(o.one)return[A];
 const pk=/^(y|a|m)$/.test(A.cl)&&!/^(work|off|biz|deal|dealb|sch|schb)$/.test(A.ty)&&h>6&&h<22&&!A.fx;
 if(o.kid||pk&&Math.random()<kidP()){if(!pk){A.cl='a';A.ty=dr==='out'?'shopb':'shop';A.v=pickV('a'+(A.f?'f':'m'));A.h=VH[A.v]||'#1b1716';A.z=false}B=mkR(e,dr,{cl:'k',ty:A.ty,kd:1});B.kd=1;B.f=Math.random()<.5;B.v=pickV('k'+(B.f?'f':'m'));B.h=VH[B.v]||'#1b1716';B.t=R1(WR.kid[0]);B.b=R1(WR.kid[1]);B.sc=.68+Math.random()*.1;B.bag=e==='now'&&Math.random()<.4?'pack':'';B.a='lap';B.z=false;B.act='kid';B.par=A;A.kid=B;PT30.n.kid=(PT30.n.kid||0)+1}
 else if(A.cl!=='s'&&/^(tour|tourb|meet|shop|shopb|eat|sch|schb)$/.test(A.ty)&&Math.random()<.3||A.cl==='s'&&Math.random()<.12){const f=Math.random()<(A.cl==='t'||A.ty==='shop'?(A.f?.8:.2):.5);B=mkR(e,dr,{cl:A.cl,ty:A.ty,f,fx:A.fx});if(B.v===A.v)B.v=pickV(B.cl+(f?'f':'m'))}
 if(B){const g=[A,B];A.grp=B.grp=g;if(!A.z&&!A.kid&&!B.z)A.act=B.act='chat';for(const k of['gu','rts','to'])B[k]=A[k];return g}return[A]}
// 가는 구와 온 구: 그 정류장에 서는 노선이 앞으로 25정류장 안에서 사람을 내려놓는 구(자료), 그 구로 가는 노선만 탄다
const nightR=r=>/^N/.test(r);
function setTo(G,S){const q=RD.S[S.id];let gu='',rts=null;if(q&&q[3].length){const nt=nightH(),L=q[3].map(d=>[d[0],d[1],d[2].map(i=>RD.R[i]).filter(r=>S.r.includes(r)&&nightR(r)===!!nt)]).map(d=>d[2].length||!nt?d:[d[0],d[1],S.r.slice()]).filter(d=>d[2].length);if(L.length){const d=wpk(L,L.map(d=>d[1]));gu=RD.G[d[0]];rts=d[2]}}for(const L of G){L.gu=gu;L.rts=rts;L.S0=S}return G}
const setFrom=(G,S)=>{const q=RD.S[S.id],o=q&&q[4].length?wpk(q[4],q[4].map(d=>d[1])):null;for(const L of G)L.gu=o?RD.G[o[0]]:'';return G};
// ---- 몸 돌려 쓰기: 한 사람은 탈 때부터 내릴 때까지 같은 몸. 비면 다음 사람에게 넘긴다 ----
const POOL=[],PCAP=COARSE?26:40;PT30.POOL=POOL;let mkF=0;
function mkB(v){const[id,fx]=v.split(':'),V=NC.V[id],f=V?V.sex==='f':/^f|^gk/.test(id),s0=seed,k0=NC.k;seed=7700+POOL.length*131;const P=person('#8a8f98','#3a3f48',1,f,false,NC.on?{v:id}:undefined);NC.k=k0;P.g.traverse(o=>o.castShadow=false);P.g.visible=false;P.vid=v;P.k0=id;P.bpE='now';P.bpI=POOL.length;P.pr={};P.free=1;if(fx)try{const[,sk,hr]=fx.split('-');setLook(P,+sk,+hr)}catch(e){}seed=s0;POOL.push(P);return P}
const PRP=(P,k)=>{if(P.pr[k])return P.pr[k];const s0=seed;let a=null;try{a=acc(P,k);P.g.traverse(o=>{if(o.isMesh)o.castShadow=false})}catch(e){}seed=s0;return P.pr[k]=a||{visible:false,userData:{}}};
const prop=(P,k)=>{for(const q in P.pr){const v=q===k,a=P.pr[q];a.visible=v;if(a.userData.bag)a.userData.bag.visible=v}};
// L의 몸 구하기. 없으면 만들고(한 프레임에 하나), 다 찼으면 아직 얼굴을 보인 적 없는 사람만 비슷한 몸으로 바꾼다
function takeB(L,par,pre){if(L.bp)return L.bp;let P=POOL.find(P=>P.free&&P.vid===L.v);
 if(!P&&POOL.length<PCAP){if(mkF>=(pre||COARSE?1:2))return null;mkF++;P=mkB(L.v)}
 if(!P){if(L.seen&&!pre)L.seen=0;const c=BV[L.cl+(L.f?'f':'m')];const us={};for(const q of POOL)if(!q.free)us[q.k0]=(us[q.k0]||0)+1;const F=POOL.filter(P=>P.free&&!P.vid.includes(':')).sort((a,b)=>(us[a.k0]||0)-(us[b.k0]||0));P=F.find(P=>c.includes(P.k0))||(L.kd?null:F.find(P=>!!P.fem===!!L.f&&P.k0!=='gk'&&P.k0!=='bk'));if(!P)return null;L.v=P.vid;L.h=VH[P.k0]||'#1b1716';if(/^(f7|f12|m7|m9)$/.test(P.k0))L.cl='s'}
 P.free=0;P.L=L;L.bp=P;L.seen=1;P.st='';P.sw30=null;P.sw30f=null;P.wi=-1;P.h=-1;P.k=0;P.dl=0;P.bc=null;P.su=1;P.oz=P.oa=0;
 if(P.bpE!==era||era!=='now'){P.bpE=era;try{dress(P,era,{i:L.di,kid:!!L.kd,young:L.cl==='y'||L.cl==='t'})}catch(e){}}
 if(era==='now'){P.tm.color.set(L.t);P.bm.color.set(L.b)}else{L.t='#'+P.tm.color.getHexString();L.b='#'+P.bm.color.getHexString()}
 P.g.scale.setScalar(L.sc);if(L.bag&&era==='now')PRP(P,L.bag);prop(P,era==='now'?L.bag:'');if(P.carry)P.carry=0;const pg=par||scene;if(P.g.parent!==pg)pg.add(P.g);return P}
function rst(P){P.g.rotation.x=P.g.rotation.z=0;P.b.rotation.set(0,0,0);P.b.position.y=0;P.head.rotation.set(0,0,0);P.arms.forEach(q=>{q.rotation.set(0,0,0);if(q.el)q.el.rotation.set(0,0,0)});P.legs.forEach(l=>{l.rotation.set(0,0,0);if(l.kn)l.kn.rotation.x=0})}
function freeB(P){if(!P||P.free)return;const L=P.L;P.free=1;P.L=null;if(L)L.bp=null;P.g.visible=false;P.g.position.y=0;P.st='';P.bc=null;P.sit8=null;rst(P);prop(P,'');if(P.g.parent!==scene)scene.add(P.g)}
PT30.TICK.push(()=>{mkF=0;const z=UG.z&&UG.z.id;if(z!=='st'&&z!=='pf'){const p=UG.Z.pf;if(LK.F&&LK.F.some(w=>w.P))flowOff(LK);if(p&&(p.Q&&p.Q.length||p.qn)){for(const w of p.Q)freeB(w.P);p.Q=[];p.qn=0}}});
// ---- 무슨 일로 어디 가는지 한마디. {0}은 구 이름, 외국인 관광객은 자기 말로 ----
const LI={out:{off:['퇴근길이에요. {0} 가는 버스를 기다려요','일 끝! 이제 {0} 집으로 가요'],shopb:['장 다 봤어요. {0} 집으로 가요','오늘 싸게 잘 샀어요. 이제 {0}로 가요'],dealb:['떼 온 물건 들고 {0} 가게로 가요'],biz:['{0} 거래처에 가는 길이에요'],eat:['잘 먹었다! 이제 {0}로 돌아가요'],meet:['{0}에서 친구를 만나기로 했어요'],tourb:['다음은 {0} 구경이에요'],work:['{0}에 있는 회사로 출근해요'],sch:['{0}에 있는 학교에 가요'],schb:['학원 끝나고 {0} 집에 가요'],errand:['{0}에 볼일이 있어요','{0} 사는 딸네 집에 가요']},
 in:{work:['회사가 바로 요 앞이에요','오늘도 일하러 왔어요'],shop:['남대문시장에 장 보러 왔어요','꽃이랑 그릇 좀 보려고요'],deal:['우리 가게에서 팔 물건 떼러 왔어요','도매 상가 문 열었겠죠?'],eat:['갈치조림 먹으러 왔어요','칼국수 골목에 가려고요'],biz:['거래처 만나러 왔어요'],meet:['시장 구경하러 왔어요','친구랑 시장 입구에서 만나기로 했어요'],tour:['숭례문 보러 왔어요'],home:['집에 다 왔다','회현동 사는데 버스가 편해요'],sch:['학교 가는 길이에요'],errand:['우체국에 들르려고요']},
 tr:{work:['출근하는 길이에요. {0}에서 내려요'],off:['퇴근해요. {0}에서 내리면 집이에요'],sch:['학교 가는 길이에요. {0}에서 내려요'],schb:['학교 끝났어요. {0}에서 내려요'],shop:['장 보러 가요. {0}에서 내려요'],shopb:['장 보고 집에 가요. {0}에서 내려요'],deal:['물건 떼러 가요. {0}에서 내려요'],dealb:['떼 온 물건 들고 {0}까지 가요'],eat:['맛집 찾아가는 길이에요. {0}에서 내려요'],biz:['거래처에 가요. {0}에서 내려요'],meet:['친구 만나러 가요. {0}에서 내려요'],tour:['서울 구경 중이에요. {0}에서 내려요'],home:['집에 가요. {0}에서 내려요'],errand:['볼일 보러 가요. {0}에서 내려요']},
 by:['{0}까지 가요','{0} 가려면 아직 멀었어요'],kid:{out:['버스 언제 와요?','저 창가에 앉을래요!'],in:['와, 시장이다!','호떡 사 주세요!'],by:['저기 숭례문이에요!','다음에 내려요?']},
 fx:{en:['Is this the stop for Namdaemun Market?','That gate is beautiful!'],ja:['南大門市場はここですか?','門がきれい!'],zh:['南大门市场是在这里下吗?','那座城门真漂亮!'],zt:['南大門市場是在這裡下嗎?','那座城門真漂亮!']}};
const lineOf=(L,m)=>{if(!L)return'';if(L.fx){let l='en';try{l=NAT[L.fx].l}catch(e){}return R1(LI.fx[l]||LI.fx.en)}if(L.kd)return TC(R1(LI.kid[m||L.dr]||LI.kid.by));const d=m||L.dr,s=d==='by'?R1(LI.by):R1((LI[d]||{})[L.ty]||LI.by);if(s.includes('{0}')){const g=(L.to&&L.to.n&&d!=='in'?L.to.n:L.gu)+(L.stn&&L.gu&&LANG==='ko'?'역':'');if(!g)return'';return LANG==='ko'?s.replace(/\{0\}로/,()=>{const c=(g.charCodeAt(g.length-1)-0xAC00)%28;return g+(c&&c!==8?'으로':'로')}).split('{0}').join(g):TCF(s,TC(g))}return TC(s)};PT30.line=lineOf;PT30.mkG=mkG;
