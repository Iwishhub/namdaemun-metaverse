// ========== NL25: 옛 시대 밤 불빛 (바닥에 번지는 불빛과 1897년 종이등) — 배경팀, 2026-12-25 ==========
// 전략팀 v12.0 계획 1번. 옛 시대의 밤에 창과 열린 가게는 켜지는데(BG17 5번) 그 빛이 바닥과 벽에는 닿지 않아 바탕이 어두웠다.
//  1) 불빛 지도(1024px 한 장, 한 색만 써서 1MB): 불 켜진 1층 창·가게 칸 앞과 종이등 아래에 둥근 빛을 그려 두고, 옛 시대 바닥·벽·거리 소품 셰이더가
//     세계 좌표로 읽어 따뜻한 빛을 더한다. 새 물체·광원 없음(그리기 호출 0). 켜짐은 창 불빛과 같은 값(ENV9.lit)을 따른다. 시대를 바꾸면 그 시대 것으로 다시 그린다.
//     어느 칸이 켜졌는지는 BG17.bay(벽 칸 고르기와 같은 정수 셈)로 알아내므로 빛 자리와 켜진 창 자리가 맞는다.
//  2) 1897년 종이등: 길 쪽 가게 칸(들어열개) 처마 밑에 드문드문 건다. 한 덩어리 + 빛무리 점 한 묶음(호출 2). 부딪힘 없음(바닥에서 1.9 m 위).
//     근거: 주막의 표시로 "창호지를 바른 등을 달기도 하였다"(한국민족문화대백과사전 '주막'). 어느 집에 달렸는지는 알 수 없어 자리와 수는 임의(연출)이고, 모양은 일반적인 육각 지등이다.
//     가로등은 두지 않는다(종로 전등 가로등은 1900년). 1950·1970년대는 등 물체를 더하지 않고 창·가게에서 새는 빛만 그린다(카바이드등·남포등은 출처를 확인하지 못함).
// 끄기: 주소 끝 #nl=old 또는 localStorage ndm-nl25="off". 종이등만 끄기 #nl=nolamp. 1950·1970년대 길게 새는 번짐을 둥근 번짐으로 되돌리기 #nl=round. BG17이 꺼져 있으면(#bg=old) 이 구간도 쉰다.
const NL25={on:(()=>{try{return !/[#&]nl=old/.test(location.hash)&&localStorage.getItem('ndm-nl25')!=='off'}catch(e){return true}})(),n:{}};window.NL25=NL25;
if(NL25.on&&window.BG17&&BG17.on&&BG17.bay)try{(()=>{
 const B0=-300,B1=330,B2=-250,B3=290,SW=B1-B0,SH=B3-B2,S=1024,OLD=/^(1897|1950|1970)$/;
 let cv=null,g=null,LM=null; // 그림판과 텍스처는 옛 시대의 밤을 처음 그릴 때 만든다(현재 시대로만 노는 기기에는 생기지 않음)
 const mkLM=()=>{cv=document.createElement('canvas');cv.width=cv.height=S;g=cv.getContext('2d');LM=new THREE.CanvasTexture(cv);LM.format=THREE.LuminanceFormat;LM.wrapS=LM.wrapT=THREE.ClampToEdgeWrapping;LM.minFilter=LM.magFilter=THREE.LinearFilter;LM.generateMipmaps=false;LM.anisotropy=1;NL25.lm=LM};
 // 불빛 지도는 처음 쓰일 때까지 1px짜리로 두어, 현재 시대로 여는 첫 화면에는 올릴 것이 없게 한다
 const T1=new THREE.DataTexture(new Uint8Array([0]),1,1,THREE.LuminanceFormat);T1.needsUpdate=true;const NK={value:0},UM={value:T1};NL25.k=NK;NL25.um=UM;
 // 1층에서 불이 켜지는 칸과 세기(BG17 벽 그림의 불빛 자리와 같음)
 const LIT={H:{0:.8,3:.4},P:{1:.75,3:.45},B:{1:.75,2:.85,3:.75},C:{0:.8,2:.6,3:.9}};
 // 한 시대의 길 쪽 벽 칸을 훑어 [x,z,nx,nz,칸 그림,세기,종류] 목록을 만든다
 const bays=id=>{const L=[];blds.forEach((b,bi)=>{const wk=BG17.wk(id,b,bi);if(!wk)return;const P=b.p,n=P.length;
   for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],len=Math.hypot(c[0]-a[0],c[1]-a[1]);if(len<1.6)continue;const dx=(c[0]-a[0])/len,dz=(c[1]-a[1])/len;let nx=dz,nz=-dx;
    if(pip((a[0]+c[0])/2+nx*.4,(a[1]+c[1])/2+nz*.4,P)){nx=-nx;nz=-nz}
    const al=q=>(q[1]*nx-q[0]*nz)/wk.bw+.5,a0=al(a),a1=al(c),lo=Math.min(a0,a1),hi=Math.max(a0,a1);
    for(let A=Math.floor(lo);A<hi;A++){const m=A+.5;if(m<lo+.3||m>hi-.3)continue;const t=(m-a0)/(a1-a0)*len,x=a[0]+dx*t,z=a[1]+dz*t;
     const q=BG17.bay(wk.bw,x,z,nx,nz),s=LIT[wk.t][q.k];if(bldAt(x+nx*1.4,z+nz*1.4))continue;
     L.push([x,z,nx,nz,q.k,s&&q.r>=1-wk.fr?s:0,wk.t,!bldAt(x+nx*3.5,z+nz*3.5),q.r])}}});return L};
 const BY={},LP={};
 const blob=(x,z,r,a)=>{const px=(x-B0)/SW*S,py=(z-B2)/SH*S,pr=r/SW*S,gr=g.createRadialGradient(px,py,0,px,py,pr),v=Math.round(255*a);
  gr.addColorStop(0,'rgba('+v+','+v+','+v+',1)');gr.addColorStop(.45,'rgba('+v+','+v+','+v+',.42)');gr.addColorStop(1,'rgba('+v+','+v+','+v+',0)');g.fillStyle=gr;g.fillRect(px-pr,py-pr,pr*2,pr*2)};
 // 길 쪽으로 늘인 번짐: 벽에서 d만큼 나간 곳이 가운데, 벽 수직 방향 반지름 an, 벽 방향 반지름 aw(미터). 밝은 곳은 벽 쪽으로 치우친다.
 const SPILL=!/[#&]nl=round/.test(location.hash),spill=(x,z,nx,nz,d,an,aw,a)=>{const v=Math.round(255*Math.min(1,a)),c='rgba('+v+','+v+','+v+',';g.save();g.setTransform(S/SW,0,0,S/SH,-B0*S/SW,-B2*S/SH);g.translate(x+nx*d,z+nz*d);g.rotate(Math.atan2(nz,nx));g.scale(an,aw);
  const gr=g.createRadialGradient(-.4,0,0,0,0,1);gr.addColorStop(0,c+'1)');gr.addColorStop(.4,c+'.5)');gr.addColorStop(1,c+'0)');g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore()};
 let drawn='';
 const draw=id=>{if(!LM)mkLM();const L=BY[id]=BY[id]||bays(id);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,S,S);g.globalCompositeOperation='lighter';let n=0;
  for(const [x,z,nx,nz,k,s,t] of L){if(!s)continue;const shop=(t==='H'||t==='P')&&k===3||t==='C'&&k!==2||t==='B'&&k===2;
   // v12.2: 1950·1970년대는 둥근 번짐 대신 칸에서 길 쪽으로 길게 새어 나오는 모양(문턱 쪽이 밝고 멀수록 흐림)에 칸마다 세기를 조금씩 달리한다. 물체는 더하지 않는다. 끄기 #nl=round
   if(SPILL&&id!=='1897'){const v=.78+.44*hash(Math.round(x*2),Math.round(z*2)+7);if(shop){spill(x,z,nx,nz,2.5,4.7,2.5,Math.min(.85,s+.2)*v);spill(x,z,nx,nz,.8,1.5,1.7,.5*v)}else{spill(x,z,nx,nz,1.5,3,2.1,s*.7*v);spill(x,z,nx,nz,.6,1,1.2,.3*v)}}
   else blob(x+nx*(shop?1.5:1.1),z+nz*(shop?1.5:1.1),shop?4.4:3.1,shop?Math.min(.8,s+.25):s*.72);n++}
  for(const [x,z,nx,nz] of LP[id]||[])blob(x+nx*.9,z+nz*.9,5.6,.9);
  g.globalCompositeOperation='source-over';LM.needsUpdate=true;UM.value=LM;drawn=id;NL25.n['pool'+id]=n;NL25.n.draws=(NL25.n.draws||0)+1};
 // 셰이더에 덧붙이기: BG17이 넣어 둔 세계 좌표(vBw)·법선(vBn)을 그대로 쓴다. 그것이 없는 재질은 건드리지 않는다.
 const UV=w=>'vec2(('+w+'.x-('+B0+'.))/'+SW+'.,1.-('+w+'.z-('+B2+'.))/'+SH+'.)',WARM='vec3(1.,.64,.32)';
 const GF='if(nlK>.002){float nlP=texture2D(nlM,'+UV('vBw')+').r*nlK;totalEmissiveRadiance+=diffuseColor.rgb*'+WARM+'*nlP*1.5*step(.5,vBn.y);}',
  WF='if(nlK>.002){vec3 nlN=normalize(vBn);if(abs(nlN.y)<.6){vec3 nlQ=vBw+nlN*1.1;float nlP=texture2D(nlM,'+UV('nlQ')+').r*nlK*(1.-smoothstep(.3,3.6,vBw.y));totalEmissiveRadiance+=diffuseColor.rgb*'+WARM+'*nlP*.62;}}',
  PF='if(nlK>.002){float nlP=texture2D(nlM,'+UV('vBw')+').r*nlK*(1.-smoothstep(.4,2.6,vBw.y));totalEmissiveRadiance+=diffuseColor.rgb*'+WARM+'*nlP*.9;}';
 const add=(m,frag)=>{if(!m||m.userData.nl25)return;m.userData.nl25=1;const prev=m.onBeforeCompile,pk=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);if(sh.fragmentShader.indexOf('varying vec3 vBw')<0||sh.fragmentShader.indexOf('uniform sampler2D nlM')>=0)return;sh.uniforms.nlM=UM;sh.uniforms.nlK=NK;
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D nlM;uniform float nlK;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+frag)};
  m.customProgramCacheKey=function(){return(pk?pk.call(this):'')+'|nl25'};m.needsUpdate=true;NL25.n.mats=(NL25.n.mats||0)+1};
 // 옛 시대에도 그대로 쓰이는 바닥(바탕 땅, 1970년대 찻길 등)은 처음부터, 옛 시대 전용 재질은 그 시대가 처음 만들어질 때 붙인다
 add(ground.material,GF);EO.roads.forEach(m=>add(m.userData.m0,GF));EO.fills.forEach(m=>add(m.userData.m0,GF));
 const mats=()=>{if(!ETX.done)return;add(ETX.dirt,GF);add(ETX.dirt2,GF);add(ETX.oldAsph,GF);add(ETX.cement,GF);add(ETX.hanok,WF);add(ETX.plank,WF);add(ETX.brick,WF);add(ETX.conc,WF);
  for(const k in ERA_G)ERA_G[k].children.forEach(m=>{if(m.name==='bg17props')add(m.material,PF)})};
 // ---- 2) 1897년 종이등
 const LAMP=!/[#&]nl=nolamp/.test(location.hash);let lampM=null,haloM=null;
 const lamps=grp=>{if(!LAMP||grp.userData.nl25)return;grp.userData.nl25=1;const L=BY['1897']=BY['1897']||bays('1897'),pick=[];
  // 길 쪽(앞이 트인) 가게 칸 가운데 불 켜진 곳의 절반쯤, 서로 12 m 넘게 떨어지게
  for(const q of L){if(q[4]!==3||!q[5]||!q[7]||hash(Math.round(q[0]*3),Math.round(q[1]*3)+41)>.5)continue;if(pick.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<12))continue;pick.push(q)}
  LP['1897']=pick;NL25.n.lamp=pick.length;if(!pick.length)return;
  const P=[],N=[],C=[],H=[],v=new THREE.Vector3(),m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),qt=new THREE.Quaternion(),eu=new THREE.Euler(),sc=new THREE.Vector3(),tr=new THREE.Vector3(),col=new THREE.Color(),F=new THREE.Matrix4();
  // 등 하나 42삼각형(v12.0 칠패 삼각형 한도로 72에서 줄임): 몸통과 술은 위아래 뚜껑 없는 통, 덮개는 뾰족한 뿔
  const GEO={b:new THREE.BoxGeometry(1,1,1).toNonIndexed(),h:new THREE.CylinderGeometry(1,1,1,6,1,true).toNonIndexed(),t:new THREE.CylinderGeometry(0,1,1,6,1,true).toNonIndexed(),s:new THREE.CylinderGeometry(1,1,1,3,1,true).toNonIndexed()};
  const put=(k,x,y,z,sx,sy,sz,c)=>{const ge=GEO[k],p=ge.attributes.position,n=ge.attributes.normal;m4.compose(tr.set(x,y,z),qt.setFromEuler(eu.set(0,0,0)),sc.set(sx,sy,sz)).premultiply(F);n3.getNormalMatrix(m4);col.set(c);
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m4);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);C.push(col.r,col.g,col.b)}};
  // 자리의 x는 벽에서 멀어지는 쪽. 벽에 박은 나무 팔, 지붕 모양 덮개, 한지 몸통(밝은 색 = 밤에 켜짐), 술
  pick.forEach(([x,z,nx,nz],i)=>{const o=.62+hash(i,43)*.1,y=2.02+hash(i,47)*.12;F.makeRotationY(Math.atan2(-nz,nx));F.setPosition(x,0,z);
   put('b',o/2+.02,y+.44,0,o+.1,.045,.045,'#4a3424');put('t',o,y+.3,0,.15,.14,.15,'#3a2a1e');
   put('h',o,y+.07,0,.125,.34,.125,'#fff0c8');put('s',o,y-.17,0,.02,.16,.02,'#a8322a');H.push(x+nx*o,y+.07,z+nz*o)});
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  lampM=new THREE.MeshLambertMaterial({vertexColors:true});lampM.onBeforeCompile=sh=>{sh.uniforms.nlK=NK;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float nlK;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vec3(1.,.74,.4)*step(.9,vColor.r)*(.12+1.25*nlK);')};lampM.customProgramCacheKey=()=>'nl25lamp';
  const m=new THREE.Mesh(ge,lampM);m.name='nl25lamp';grp.add(m);for(const k in GEO)GEO[k].dispose();
  // 빛무리: 둥근 그림 한 장을 점으로(더하기 섞기). 밤에만 보인다.
  const hc=document.createElement('canvas');hc.width=hc.height=64;const hg=hc.getContext('2d'),gr=hg.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,214,150,1)');gr.addColorStop(.25,'rgba(255,170,90,.5)');gr.addColorStop(1,'rgba(255,140,60,0)');hg.fillStyle=gr;hg.fillRect(0,0,64,64);
  const hgE=new THREE.BufferGeometry();hgE.setAttribute('position',new THREE.Float32BufferAttribute(H,3));
  haloM=new THREE.PointsMaterial({map:new THREE.CanvasTexture(hc),size:2.6,sizeAttenuation:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
  const hp=new THREE.Points(hgE,haloM);hp.name='nl25halo';hp.visible=false;hp.renderOrder=3;grp.add(hp);NL25.halo=hp;NL25.n.lampTri=P.length/9};
 const sync=()=>{try{const old=OLD.test(era)&&!window.__in,k=old&&BG17.nt?BG17.nt.value*(era==='1970'?1.3:1):0;NK.value=k;
   if(ERA_G['1897'])lamps(ERA_G['1897']);if(NL25.halo){NL25.halo.visible=k>.04;haloM.opacity=Math.min(1,k)*.85}
   if(old){mats();if(drawn!==era&&k>0)draw(era)}}catch(e){NL25.err=String(e&&e.message||e)}};
 NL25.sync=sync;NL25.bays=bays;NL25.BY=BY;NL25.ok=1;setTimeout(sync,700);setInterval(sync,300)})()}catch(e){console.warn('NL25',e);NL25.err=String(e&&e.message||e)}
// ========== NL25 end ==========
