// ========== v10.185 DS14: today's star '다시봄' busks on the Sungnyemun plaza (dev build only) ==========
// '다시봄' is a made-up girl group: no real person's name, face, voice or song. It carries a trend of the week
// (an old song coming back through short videos, a group reuniting after years) in its story, clothes and moves.
// Four members in matching pastel retro stage wear set up with two speakers in front of the gate, greet, play an
// original 128 bpm song made here (D major, I-V-vi-IV verse, IV-V-iii-vi chorus), and a crowd gathers, films,
// copies the moves and claps. After the song everyone near by gathers for a group photo. Off: localStorage ndm-ds14="off".
// Round 2: the player who stands still watches the stage, can dance along, sway, wave a light stick or sing; the people
// already on the plaza (strollers, onlookers, passers-by up to 45 m) glance or walk over and react by age and temper;
// the members are easy to tell apart (hair, stage wear, name tags, own signature pose); the photo is a real group shot.
// Moves: single gestures and a few group 'cuts' of the kind many stage dances share (hand on the shoulder with the other arm out, a low
// hip sway, both arms up). Their order, timing and formation are our own. No choreography, name, face, body or song of a real person is
// reproduced. Round 3 (user, 12-23): office stage wear (shirt, tie, high-waist pencil skirt or slacks), stage proportions, a livelier song.
// Timetable (user, 12-24): the show never overlaps the gate rite; it opens 10 seconds after a rite has ended. Place (user, 12-24): never on or next to heritage, so the stage is at the far end of the lawn, 60 m or more from the gate and its wall.
const DS14={on:localStorage.getItem('ndm-ds14')!=='off',S:null,next:0,wait:0,btn:null,M:[],X:[],props:null,mk:0,n:0};window.DS14=DS14;
Object.assign(I18N.CT,{
 "⭐ 오늘의 스타 '다시봄'이 잔디광장 끝에서 깜짝 버스킹을 한대요!":["⭐ Today's star DASIBOM is about to busk at the far end of the lawn!","⭐ 今日のスター「タシボム」が芝生広場の奥でサプライズ路上ライブ!","⭐ 今日明星「再见春天」将在草坪广场尽头快闪路演!"],
 "다시봄":["DASIBOM","タシボム","再见春天"],"보러 가기":["Go and watch","見に行く","去看看"],"지금 공연 중":["Playing now","ライブ中","正在演出"],"곧 시작":["Starting soon","まもなく開始","即将开始"],
 "8년 만에 다시 모인 4인조 · 예전 노래가 짧은 영상으로 다시 떴어요":["Four members back together after 8 years · their old song is trending again in short videos","8年ぶりに再結成した4人組 · 昔の曲がショート動画で再ブレイク","时隔8年重聚的四人组 · 老歌在短视频里再度走红"],
 "{0}초 뒤 시작":["Starts in {0} s","あと{0}秒で開始","{0}秒后开始"],"파수의식이 끝났어요. 잠시 뒤 잔디광장 끝에서 '다시봄' 공연이 시작돼요!":["The gate rite is over. DASIBOM's show starts in a moment at the far end of the lawn!","把守儀式が終わりました。まもなく芝生広場の奥でタシボムのライブが始まります!","把守仪式结束了。稍后「再见春天」将在草坪广场尽头开演!"],
 "'다시봄' 공연은 의식이 끝나고 10초 뒤, 숭례문에서 떨어진 잔디광장 끝에서 열려요.":["DASIBOM's show opens 10 seconds after each rite at the far end of the lawn, away from the gate.","タシボムのライブは儀式終了の10秒後、崇礼門から離れた芝生広場の奥で始まります。","「再见春天」的演出在仪式结束10秒后，于远离崇礼门的草坪广场尽头开始。"],"다음 공연은 {0}쯤이에요.":["Next show around {0}.","次のライブは{0}ごろです。","下一场约在{0}。"],
 "비가 그치면 시작해요":["Starts when the rain stops","雨がやんだら始まります","雨停后开始"],"공연 즐기기":["Join the show","ライブを楽しむ","一起嗨"],"따라 추기":["Dance along","一緒に踊る","跟着跳"],"리듬 타기":["Clap along","リズムに乗る","打节拍"],"응원봉":["Light stick","ペンライト","应援棒"],"떼창":["Sing along","一緒に歌う","大合唱"],"노래판":["With vocals","歌あり","人声版"],"악기판":["Band only","演奏のみ","伴奏版"],"노래판과 악기판 바꿔 듣기":["Switch between vocals and band only","歌ありと演奏のみを切り替え","切换人声版和伴奏版"],
 "사진 자리에서 나왔어요":["You stepped out of the photo","写真から抜けました","已离开合影"],"숭례문 광장 버스킹":["Sungnyemun Plaza busking","崇礼門広場ライブ","崇礼门广场路演"],
 "'다시봄' 공연 자리로 자동 이동해요 · 조이스틱을 움직이면 멈춰요":["Walking you to DASIBOM's show · move the joystick to take over","タシボムのライブ会場へ自動で向かいます · スティックで止まります","正在自动前往「再见春天」演出地点 · 移动摇杆即可停止"],
 "도착했어요! '다시봄' 버스킹을 즐겨 보세요":["You are here! Enjoy DASIBOM's busking","到着!タシボムのライブをお楽しみください","到了!请欣赏「再见春天」的路演"],
 "'다시봄'과 함께 찰칵! 기념 사진을 남겼어요":["Snap with DASIBOM! Your photo is saved","タシボムと一緒にパチリ!記念写真を残しました","和「再见春天」合影!已留下纪念照"],
 "⭐ 오늘의 스타 기록: '다시봄' 광장 버스킹을 봤어요":["⭐ Star log: you watched DASIBOM busk on the plaza","⭐ スター記録:タシボムの広場ライブを見ました","⭐ 明星记录:看过「再见春天」的广场路演"]});
// the star of the day: what tomorrow's star would change sits in this card and in DSM
const DSP={id:'dasibom',mood:'comeback',title:"'다시, 봄'",cap:'8년 만에 다시 모인 4인조 · 예전 노래가 짧은 영상으로 다시 떴어요',
 // how the plaza takes this star: share of film / copy / beat (clap on the beat) / stick / nod / slow (slow clap) / hop by age
 mix:{young:[4,3,2,3,0,0,0],adult:[2,1,4,1,2,0,0],middle:[1,1,4,1,3,0,0],senior:[0,0,1,0,3,4,0],child:[0,3,0,1,0,0,5]},
 say:{young:['짧은 영상에서 본 그 노래다!','이 춤 요즘 다들 따라 하잖아','찍어, 찍어!'],adult:['이 노래 우리 때 진짜 많이 들었는데!','8년 만이라니… 반갑다','옛날 생각난다'],middle:['어머, 하나도 안 변했네','우리 애 어릴 때 듣던 노래야','다시 모이니 보기 좋다'],senior:['젊은 사람들이 곱네그려','잘한다, 잘해!'],child:['나도 할래!','우와, 춤춘다!']},
 far:['저기 무슨 공연 하나 봐','노랫소리 들리지? 가 보자']};
const DSK=['film','copy','beat','stick','nod','slow','hop'];
const DSM=[{v:'f1',name:'벚',mk:'🌸',top:'#efa0bf',acc:'#c23a74',st:0,hair:'#ee8fb0',own:['bloom','heart','v']},{v:'f3',name:'새싹',mk:'🌱',top:'#8ad5ba',acc:'#157a5c',st:1,hair:'#5cc4a2',own:['sprout','wow','cheek']},
 {v:'f4',name:'햇살',mk:'☀️',top:'#f6d888',acc:'#c0600c',st:2,hair:'#e9b04c',own:['sun','manse','thumb']},{v:'f10',name:'나비',mk:'🦋',top:'#b1a1ee',acc:'#5a3cb4',st:3,hair:'#b39ae6',own:['fly','cool','v']}];
// signature poses, in the same form as the photo poses (arms[0] is the right arm: shoulder x, z, elbow x, z)
const DSPO={bloom:{id:'bloom',face:'happy',a0:[-.78,.2,-2.3,0],a1:[-.78,-.2,-2.3,0],tz:.05,hz:.12},sprout:{id:'sprout',face:'cute',a0:[0,-2.8,0,-1.45],a1:[0,.62,0,-1.6],tz:-.05,hz:-.12},
 sun:{id:'sun',face:'grin',a0:[0,-2.5,0,-.85],a1:[0,2.5,0,.85],tz:0,hz:.05},fly:{id:'fly',face:'happy',a0:[-1.0,.62,-1.55,0],a1:[-1.0,-.62,-1.55,0],tz:.07,hz:-.14},
 hands:{id:'hands',face:'happy',a0:[-.42,.12,-.75,.35],a1:[-.42,-.12,-.75,-.35],tz:0,hz:.04},v2:{id:'v2',face:'happy',a0:[-.6,-.42,-2.15,0],a1:[.05,.1,-.15,0],tz:.04,hz:.08,prop:'v'}};
const ds14Pose=id=>typeof id==='object'?id:DSPO[id]||PPOSE.find(q=>q.id===id)||DSPO.v2;
// people who come for the show, of every age: body, top, bottom
const DSX=[['f10','#d8d2c4','#3d4656'],['m1','#41506b','#2a2a2e'],['f6','#b8443e','#2f3540'],['gk','#f3c44d','#5a6a7a'],['m10','#2e3a2f','#c9c0ae'],['f13','#7f8fa6','#2a2a2e'],['m6','#5b4a3e','#3b3b40'],['f7','#7a5f86','#3a3238'],['f9','#c99a5a','#36404c'],['bk','#3f7fb5','#44403a'],['m3','#e6e1d8','#2f2f35'],['m7','#6f8a7a','#2a2a2e']];
// the stage: far end of the lawn, side on to the gate, so people coming from the rite reach the front straight away and the gate stands far behind the group photo
function ds14Geo(){const[x,z]=G2W(-86,3),[a,b]=G2W(-86,4),dx=a-x,dz=b-z;return{dx,dz,lx:dz,lz:-dx,x,z,ry:Math.atan2(dx,dz)}}
function ds14At(G,f,s){return[G.x+G.dx*f+G.lx*s,G.z+G.dz*f+G.lz*s]}
// a spring-flower pin on the side of the hair and a thin headset mic, placed from the head's own size so they fit every hairstyle
function ds14Pin(P,col,d){try{P.g.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(P.head),g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.026,7,6),L(col));const a=i/5*6.283;m.position.set(0,Math.cos(a)*.03,Math.sin(a)*.03);m.scale.x=.55;g.add(m)}const c=new THREE.Mesh(new THREE.SphereGeometry(.017,7,6),L('#fff4b0'));c.position.x=.008;g.add(c);
 const w=new THREE.Vector3(B.max.x-.014,B.max.y-(B.max.y-B.min.y)*.26,(B.min.z+B.max.z)/2+.02);P.head.worldToLocal(w);g.position.copy(w);if(typeof NB3==='undefined')P.head.add(g);
 const mo=NC.V[P.nc]&&NC.V[P.nc].mouth;if(mo){const a=new THREE.Vector3(-.086,mo[1]+.055,mo[2]-.085),b=new THREE.Vector3(-.03,mo[1]-.012,mo[2]+.022),v=b.clone().sub(a),k=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,v.length(),5),L('#2b2b30'));k.position.copy(a).addScaledVector(v,.5);k.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());P.head.add(k);const t=new THREE.Mesh(new THREE.SphereGeometry(.0105,8,6),L('#1c1c20'));t.position.copy(b);P.head.add(t)}}catch(e){}}
// stage wear painted in the shader from the body's own rest position, no extra meshes or textures: a pastel shirt with collar, buttons and
// cuffs, a striped tie (ribbon, tie, vest and tie, loosened tie), a dark high-waist pencil skirt or slacks, sheer black stockings
const DSC='#2c3142',DSPAT={shirt:`{ float ax=abs(vDs.x), y=vDs.y; bool fr=vDs.z>0.; vec3 wh=vec3(.99,.98,.97), sh=diffuseColor.rgb;
  if(vDa<.5){ if(y<1.055) discard;
   if(fr&&ax<.0032) diffuseColor.rgb*=.8; if(fr){ float b=abs(fract(y*16.)-.5)/16.; if(length(vec2(vDs.x-.0,b))<.0062) diffuseColor.rgb=wh; }
   if(dsS>1.5&&dsS<2.5&&ax<.138&&y<1.445&&!(fr&&ax<(y-1.17)*.42)) diffuseColor.rgb=dsC*1.15;
   if(dsS>.5&&fr){ float lo=dsS>2.5?.03:0., kn=1.392-lo, w=y>kn?.0165:mix(.0115,.0285,clamp((kn-y)/.22,0.,1.)); w=min(w,(y-1.135)*1.1); if(y<1.418-lo&&ax<w){ float t=step(.62,fract((y+vDs.x*.8)*24.)); diffuseColor.rgb=mix(dsA,mix(dsA,vec3(1.),.62),t); if(abs(y-kn)<.0022) diffuseColor.rgb=dsA*.55; } }
   if(fr&&y>1.34){ float e=y-(1.362+abs(ax-.05)*1.25); if(e>0.&&ax>.012&&ax<.105) diffuseColor.rgb=e<.0045?sh*.72:wh; } else if(y>1.425) diffuseColor.rgb=wh; }
  else { if(y<.905) diffuseColor.rgb=wh; else if(y<.912) diffuseColor.rgb=sh*.7; } }`,
 pencil:`{ float y=vDs.y; diffuseColor.rgb=dsC; if(y>1.055) diffuseColor.rgb=dsC*1.35; else if(y>1.047) diffuseColor.rgb=dsC*.6; if(y<.628&&y>.616) diffuseColor.rgb=dsA; if(vDs.x>.062&&vDs.x<.0665&&vDs.z>0.&&y<.76) diffuseColor.rgb=dsC*.5; }`,
 slacks:`{ float y=vDs.y, ax=abs(vDs.x); diffuseColor.rgb=dsC; if(vDs.z>0.&&abs(ax-.088)<.0035&&y<.98) diffuseColor.rgb=dsC*1.6; if(y>1.055) diffuseColor.rgb=dsC*1.35; }`,
 hose:`{ if(vDa<.5&&vDs.y<1.2){ if(vDs.y>.66) discard; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.095,.13),.8); } }`};
// marks which vertices belong to the arms (bones 5-8), and tucks the shirt into the waistband
function ds14Arm(m,kind){const g=m.geometry.clone(),p=g.attributes.position,N=p.count,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,a=new Float32Array(N);if(SI)for(let i=0;i<N;i++){for(let j=0;j<4;j++){const b=SI.array[i*4+j];if(b>4&&b<9)a[i]+=SW.array[i*4+j]}}
 if(kind==='shirt')for(let i=0;i<N;i++){const y=p.getY(i);if(a[i]<.5&&y<1.2){const f=Math.min(1,(1.2-y)/.11),q=1-.17*f*f*(3-2*f);p.setXYZ(i,p.getX(i)*q,y,p.getZ(i)*q)}}
 if(kind==='slacks')for(let i=0;i<N;i++){const y=p.getY(i);if(y>.84){const x=p.getX(i),lim=y>1.03?.138:y>.95?.138+(1.03-y)*.225:.156+(.95-y)*.15,ax=Math.abs(x),k=lim*.8;if(ax>k)p.setX(i,Math.sign(x)*(k+(lim-k)*Math.min(1,(ax-k)/(.215-k))))}}
 g.setAttribute('dsArm',new THREE.BufferAttribute(a,1));m.geometry=g}
function ds14Cloth(m,kind,col,d){const q=m.material.clone();q.userData={};q.color=new THREE.Color(col);ncToon(q);if(CD1.on)CD1.patch(q);q.userData.cd1=1;q.skinning=!!m.isSkinnedMesh;if(kind==='shirt')q.side=THREE.DoubleSide;ds14Arm(m,kind);const b0=q.onBeforeCompile,A={value:new THREE.Color(d.acc)},C={value:new THREE.Color(DSC)},T={value:d.st||0};
 q.onBeforeCompile=(sh,r)=>{b0.call(q,sh,r);sh.uniforms.dsA=A;sh.uniforms.dsC=C;sh.uniforms.dsS=T;sh.vertexShader='varying vec3 vDs; varying float vDa; attribute float dsArm;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vDs = position; vDa = dsArm;');sh.fragmentShader='varying vec3 vDs; varying float vDa; uniform vec3 dsA; uniform vec3 dsC; uniform float dsS;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+DSPAT[kind])};q.customProgramCacheKey=()=>'ds14_'+kind+(m.isSkinnedMesh?'s':'');m.material=q}
// the flared skirt of the body, drawn in to a knee-length pencil line; the cloth follows both thighs so a wide stance stays covered
function ds14Pencil(m){const g=m.geometry.clone(),p=g.attributes.position,N=p.count,X=new Float32Array(80),Z0=new Float32Array(80),Z1=new Float32Array(80),bin=y=>Math.max(0,Math.min(79,Math.floor(y/.02)));let lo=9;for(let i=0;i<N;i++){const k=bin(p.getY(i));lo=Math.min(lo,p.getY(i));for(let e=-2;e<=2;e++){const q=Math.max(0,Math.min(79,k+e));X[q]=Math.max(X[q],Math.abs(p.getX(i)));Z1[q]=Math.max(Z1[q],p.getZ(i));Z0[q]=Math.max(Z0[q],-p.getZ(i))}}
 const lerp=(y,L)=>{for(let i=1;i<L.length;i++)if(y>=L[i][0]){const a=L[i-1],b=L[i];return b[1]+(a[1]-b[1])*(y-b[0])/(a[0]-b[0])}return L[L.length-1][1]},RX=[[1.12,.136],[1.03,.142],[.96,.158],[.87,.174],[.74,.170],[.56,.150]],F=[[1.1,.115],[.95,.118],[.8,.118],[.56,.116]],B=[[1.1,.115],[.95,.140],[.85,.146],[.72,.130],[.56,.118]];
 for(let i=0;i<N;i++){const y=p.getY(i),k=bin(y),x=p.getX(i),z=p.getZ(i);const f=1,sx=Math.min(1,lerp(y,RX)/(X[k]||1)),sz=Math.min(1,(z>0?lerp(y,F)/(Z1[k]||1):lerp(y,B)/(Z0[k]||1)));p.setXYZ(i,x*(1+(sx-1)*f),y<.8?.8-(.8-y)*(.8-.6)/(.8-lo):y,z*(1+(sz-1)*f))}
 const sk=m.skeleton,bp=i=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[i]).invert()),L=[1,2,3,4].map(i=>({i,p:bp(i)})).sort((a,b)=>b.p.y-a.p.y),H=L.slice(0,2).sort((a,b)=>a.p.x-b.p.x),hy=H[0].p.y,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight;
 for(let i=0;i<N;i++){const y=p.getY(i),k=Math.max(0,Math.min(1,(hy+.03-y)/.2))*.9,t=Math.max(0,Math.min(1,(p.getX(i)+.1)/.2)),q=t*t*(3-2*t);SI.setXYZW(i,0,H[0].i,H[1].i,0);SW.setXYZW(i,1-k,k*(1-q),k*q,0)}
 g.computeVertexNormals();g.computeBoundingSphere();m.geometry=g}
// hair that falls past the shoulders goes down the back, clear of the arms
function ds14Hair(h){const g=h.geometry.clone(),p=g.attributes.position;h.updateMatrix();g.computeBoundingBox();if(g.boundingBox.min.y>-.4)return;for(let i=0;i<p.count;i++){const y=p.getY(i),f=Math.max(0,Math.min(1,(.0-y)/.14));if(!f)continue;const x=p.getX(i),z=p.getZ(i),q=f*f*(3-2*f),lx=.105,ax=Math.abs(x),zz=z>-.09?-.09+(z+.09)*.12:z;p.setXYZ(i,x+(Math.sign(x)*Math.min(ax,lx+(ax-lx)*.15)-x)*(ax>lx?q:0),y,z+(zz-z)*q)}g.computeVertexNormals();h.geometry=g}
// the shirts have an opening under each arm that shows as soon as the arms go up: a lining in the shirt's own colour, just inside the cloth
const DSLN=[[1.09,.054,-.066,.079],[1.16,.062,-.068,.087],[1.24,.084,-.062,.095],[1.3,.094,-.066,.099],[1.36,.08,-.078,.104],[1.41,.05,-.08,.108],[1.44,.026,-.07,.098]];// height, front, back, half width
function ds14Lining(P,col){const n=20,V=[],I=[];DSLN.forEach(([h,f,b,x],k)=>{const c=(f+b)/2,e=(f-b)/2;for(let j=0;j<n;j++){const t=j/n*Math.PI*2,C=Math.cos(t),S=Math.sin(t),w=v=>Math.sign(v)*Math.pow(Math.abs(v),.8);V.push(w(C)*x,h,c+w(S)*e);if(k){const o=(k-1)*n,u=(j+1)%n;I.push(o+j,o+n+j,o+u,o+u,o+n+j,o+n+u)}}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();P.b.add(new THREE.Mesh(g,ncP(col)))}
function ds14Wear(P,d){try{const pants=/^f(2|4|11)$/.test(d.v),hm=ncP(d.hair,NC_OFS(2)),bt=ncP('#1b1b21');let sc=null;
 // let the page's own sleeve and side repairs run first: they rebuild the shirt's geometry and would otherwise undo ours a moment later
 if(typeof ws12Sweep==='function')ws12Sweep(P.g);if(typeof nb13Sweep==='function')nb13Sweep(P.g);P.g.traverse(m=>{if(m.userData.nc8==='top'){delete m.userData.ws12g0;delete m.userData.nb13g0;m.userData.ws12d=m.userData.nb13d=1}else if(m.userData.nc8==='skin'&&m.isSkinnedMesh)sc=m.material.color.clone()});
 P.hair.forEach(h=>{if(h.isMesh){h.material=hm;ds14Hair(h)}});
 P.g.traverse(m=>{if(!m.isMesh)return;const k=m.userData.nc8;if(k==='top')ds14Cloth(m,'shirt',d.top,d);else if(k==='bottom'){if(!pants)ds14Pencil(m);ds14Cloth(m,pants?'slacks':'pencil',DSC,d)}else if(k==='skin'&&m.isSkinnedMesh)ds14Cloth(m,'hose',m.material.color,d);else if(k==='shoes')m.material=m.isSkinnedMesh?ncSk(bt):bt});
 // the bodies were made for long skirts and have no knees: a stocking piece from mid-thigh round the knee
 if(!pants){const G=DS14.kg||(DS14.kg=new THREE.LatheGeometry([[.001,-.447],[.03,-.44],[.046,-.42],[.0535,-.39],[.056,-.35],[.062,-.28],[.068,-.2]].map(q=>new THREE.Vector2(q[0],q[1])),12)),mt=ncP('#'+(sc||new THREE.Color('#e8c0a8')).lerp(new THREE.Color(.105,.095,.13),.8).getHexString());P.legs.forEach(l=>{const m=new THREE.Mesh(G,mt);if(l.kn)m.position.set(l.kn.position.x,l.kn.position.y+.39,l.kn.position.z);l.add(m)})}
 ds14Lining(P,d.st===2?'#'+new THREE.Color(DSC).multiplyScalar(1.15).getHexString():d.top);
 // general stage proportions, the same for all four: a little taller, a slightly smaller head
 P.g.scale.setScalar(1.06);P.head.scale.setScalar(.91)}catch(e){console.warn('ds14wear',e)}}
// ---- the look of the four (hair, faces, stage clothes, small jewellery): drawn from numbers and put on the new bodies when they are made
// ---- drawn hair of the four: a smooth cap, a curtain at the back and a few broad locks, made here from numbers (no file to load)
const DSH=(()=>{const V=(x,y,z)=>new THREE.Vector3(x,y,z),R=Math.PI/180,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const Y0=1.655,TOP=.156,ZC=-.018;
// a point on the shell of hair: azimuth (0 = forehead, 90 = her left), height, distance from the shell
function at(d,y,o){const t=d*R,u=(y-Y0)/TOP,k=u>0?Math.sqrt(Math.max(0,1-Math.min(1,u)**2)):1,e=Math.pow(k,.92),cz=Math.cos(t),a=.1315*e+o*(.3+.7*e),c=(cz>0?.1475:.164)*e+o*(.3+.7*e);return V(a*Math.sin(t),y+o*(1-e)*.9,ZC+c*cz)}
function Mesh(){return{p:[],n:[],c:[],i:[],g:[]}}
const mid=V(0,1.64,-.02);
// k: how much the light follows the big round shape of the head instead of the single lock
function put(M,P,I,col,k,tag,E){const b=M.p.length/3,n=new Float32Array(P.length*3),A=V(0,0,0),B=V(0,0,0);for(let t=0;t<I.length;t+=3){const x=P[I[t]],y=P[I[t+1]],z=P[I[t+2]];A.subVectors(y,x);B.subVectors(z,x);A.cross(B);for(const j of[I[t],I[t+1],I[t+2]]){n[j*3]+=A.x;n[j*3+1]+=A.y;n[j*3+2]+=A.z}}
 P.forEach((q,i)=>{A.set(n[i*3],n[i*3+1],n[i*3+2]).normalize();B.copy(q).sub(mid);B.y=Math.max(B.y,-.02+(q.y-1.64)*.12);B.x/=1;B.normalize();const e=E?E[i]:0;if(e)A.copy(B);else if(A.dot(B)>-.2)A.lerp(B,k).normalize();M.p.push(q.x,q.y,q.z);M.n.push(A.x,A.y,A.z);const c=typeof col==='function'?col(q,i):col,u=M.tint?M.tint(q,tag):[1,1,1],h=E?1-.20*e:1;M.c.push(c*u[0]*h,c*u[1]*h,c*u[2]*h);M.g.push(tag||0)});for(const i of I)M.i.push(i+b)}
// one lock: through the points [azimuth, height, distance], w = half width along it, th = thickness
function lock(M,L,w,th,o){o=o||{};const C=new THREE.CatmullRomCurve3(L.map(q=>q.isVector3?q:at(...q)),false,'centripetal'),n=M.lo?Math.max(5,Math.ceil((o.n||9)*.62)):o.n||9,N=M.lo?5:8,P=[],I=[],E=[],T=V(0,0,0),O=V(0,0,0),S=V(0,0,0),c=V(0,0,0);
 for(let j=0;j<=n;j++){const t=j/n;C.getPointAt(t,c);C.getTangentAt(t,T);if(o.mid)O.copy(c).sub(o.mid);else{const f=1-ss(1.42,1.56,c.y);O.set(c.x*(1-.75*f),c.y-Math.min(c.y,1.70),c.z+.02+.42*f)};O.addScaledVector(T,-O.dot(T)).normalize();S.crossVectors(T,O).normalize();if(o.tw){const a=o.tw*t;const s=S.clone().multiplyScalar(Math.cos(a)).addScaledVector(O,Math.sin(a));O.crossVectors(S,T).normalize();S.copy(s);O.crossVectors(S,T)}
  const f=o.prof?o.prof(t):t<.4?.62+.38*Math.sin(t/.4*Math.PI/2):Math.pow(Math.max(0,1-Math.pow((t-.4)/.6,2.1)),.75),W=Math.max(.0006,w*f),H=Math.max(.0005,th*Math.min(1,f*1.15));
  for(let k=0;k<N;k++){const a=k/N*2*Math.PI,x=Math.cos(a),y=Math.sin(a);P.push(c.clone().addScaledVector(S,W*x).addScaledVector(O,H*(y>0?y:y*.25)-.18*W*x*x*(o.curl==null?1:o.curl)));E.push(y>.3?0:y>-.1?.55:1)}}
 for(let j=0;j<n;j++)for(let k=0;k<N;k++){const a=j*N+k,b=j*N+(k+1)%N,q=a+N,e=b+N;I.push(a,b,q,b,e,q)}
 put(M,P,I,o.col||1,o.k==null?.72:o.k,o.tag,E)}
// cap and curtain. hem(d): height at which the hair ends at this azimuth (+-180 = back)
function shell(M,o){const A=M.lo?Math.round((o.A||56)*.62):o.A||56,B=M.lo?Math.round((o.B||14)*.6):o.B||14,P=[],I=[],Ps=[];for(let i=0;i<=A;i++){const d=-180+360*i/A,h=o.hem(d),s=o.strand?o.strand(d):0;for(let j=0;j<=B;j++){const t=j/B;let q;const top=Y0+TOP-.0008,e0=Math.min(1,Math.max(0,(h-Y0)/TOP));if(h>=Y0){const a0=Math.asin(e0),a=Math.PI/2-(Math.PI/2-a0)*t;q=at(d,Y0+TOP*Math.sin(a)*.9999,s*.4*t)}else{const m=o.m||.45;if(t<=m){const a=Math.PI/2*(1-t/m);q=at(d,Y0+TOP*Math.sin(a)*.9999,s*.5*(t/m)**2)}else{const v=(t-m)/(1-m),y=Y0-(Y0-h)*v,g=o.fall(y,d,v);q=at(d,Y0,0);q.y=y;q.x=q.x*g[0]+g[2]*Math.sign(q.x);q.z=(q.z-ZC)*g[1]+ZC+g[3];const l=Math.hypot(q.x,q.z-ZC)||1,r=s*(.5+.9*v);q.x+=q.x/l*r;q.z+=(q.z-ZC)/l*r}}P.push(q)}}
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;I.push(a,a+1,b,b,a+1,b+1)}put(M,P,I,o.col||1,o.k==null?.6:o.k,o.tag);
 // the inner side, a little darker, so a gap never shows the sky
 const Q=P.map((q,x)=>{const l=Math.hypot(q.x,q.z-ZC)||1,f=.010*(1-(x%(B+1))/B*.6);return V(q.x-q.x/l*f,q.y-.004,q.z-(q.z-ZC)/l*f)}),J=[];for(let t=0;t<I.length;t+=3)J.push(I[t],I[t+2],I[t+1]);put(M,Q,J,.62,.3,9)}
return{at,lock,shell,Mesh,put,V,cl,ss,R}})();
// a broad lock lying on the falling curtain of a shell: azimuth, start and end height, half width; o = how far off the curtain, w = waviness
function ds14Fall(M,S,d,y0,y1,w,o){const{V,ss,at,lock}=DSH,n=9,L=[];for(let j=0;j<=n;j++){const t=j/n,y=y0+(y1-y0)*t,dd=d+(o.dr||0)*t+(o.w||0)*Math.sin(t*(o.f||9)+(o.p||0))*ss(.1,.4,t);let q=at(dd,Math.max(y,1.655),.004+(o.o||.010)*ss(0,.25,t));if(y<1.655){const h=S.hem(d),v=Math.min(1.15,(1.655-y)/(1.655-h)),g=S.fall(y,dd,v);q=at(dd,1.655,0);q.y=y;q.x=q.x*g[0]+g[2]*Math.sign(q.x);q.z=(q.z+.018)*g[1]-.018+g[3];const l=Math.hypot(q.x,q.z+.018)||1,r=(o.o||.010)*(1+.5*t);q.x+=q.x/l*r;q.z+=(q.z+.018)/l*r}L.push(q)}
 lock(M,L,w,o.th||.012,{n:o.n||16,k:.5,mid:V(0,(y0+y1)/2,-.02),prof:t=>t<.25?.45+.55*Math.sin(t/.25*Math.PI/2):Math.pow(Math.max(0,1-Math.pow((t-.25)/.75,o.e||2.6)),.75)})}
// the four heads. d>0 = her left
const DSHAIR=[
 // 벚: long soft waves, curtain fringe parted a little to one side
 M=>{const{lock,shell,ss,cl,V}=DSH,wob=d=>.5+.5*Math.cos(d*Math.PI/180*9+.4);
  const S={A:72,B:18,m:.36,hem:d=>{const a=Math.abs(d);return a<62?1.722-.010*ss(20,62,a):a<96?1.712-(1.712-1.44)*ss(62,90,a):1.44-.16*ss(95,150,a)+.022*(1-wob(d))},strand:d=>.0075*(wob(d)-.5),
   fall:(y,d,v)=>{const w=Math.sin((1.655-y)*24)*.05*ss(0,.4,v),s=ss(1.50,1.40,y),b=Math.abs(d)>120?1:0;return[1-.10*Math.sin(v*3.1)+w-s*.16,1-.04*Math.sin(v*3.1)+w*.6+s*.02,0,-.012*s]},k:.55};shell(M,S);
  for(const[d,y,w,p]of M.lo?[[180,1.21,.052,0],[142,1.24,.042,1],[-142,1.23,.042,2]]:[[180,1.20,.040,0],[156,1.235,.034,1.2],[-156,1.225,.034,2.1],[133,1.26,.032,.5],[-133,1.265,.032,2.8],[112,1.33,.028,1.7],[-112,1.33,.028,.2]])ds14Fall(M,S,d,1.70,y,w,{w:5,f:10,p,o:.011,th:.015,e:2.2});
  const p=8;// parting
  lock(M,[[p,1.803,.006],[24,1.784,.013],[42,1.742,.017],[55,1.690,.018],[66,1.640,.017],[73,1.585,.010]],.036,.012,{});
  lock(M,[[p-4,1.803,.006],[-18,1.790,.013],[-36,1.750,.017],[-50,1.698,.019],[-62,1.645,.018],[-70,1.588,.010]],.038,.012,{});
  lock(M,[[p+2,1.795,.004],[16,1.770,.009],[25,1.733,.010],[31,1.700,.010],[39,1.668,.006]],.027,.009,{});
  lock(M,[[p-2,1.795,.004],[-6,1.772,.009],[-14,1.735,.011],[-20,1.702,.011],[-29,1.668,.006]],.029,.009,{});
  lock(M,[[p,1.792,.003],[4,1.765,.007],[4,1.735,.009],[1,1.706,.009],[-3,1.680,.006]],.020,.007,{});
  // waves in front of the shoulders
  for(const s of[1,-1]){const f=(a,b,c)=>V(s*a,b,c);lock(M,[[s*70,1.735,.006],[s*80,1.66,.016],f(.138,1.585,.012),f(.128,1.515,.020),f(.142,1.445,.048),f(.124,1.375,.088),f(.136,1.310,.114),f(.112,1.245,.128)],.042,.018,{n:18,k:.35,prof:t=>t<.15?.6+.4*t/.15:Math.pow(Math.max(0,1-Math.pow((t-.15)/.85,3)),.7)*(1+.10*Math.sin(t*17))});
   lock(M,[[s*78,1.72,.004],[s*92,1.63,.018],f(.148,1.55,-.022),f(.138,1.485,-.016),f(.156,1.42,.012),f(.142,1.35,.062)],.036,.017,{n:14,k:.4})}},
 // 새싹: round bob, full soft fringe, one leaf-like tuft on top
 M=>{const{lock,shell,ss,V}=DSH,wob=d=>.5+.5*Math.cos(d*Math.PI/180*10);
  const S={A:72,B:16,m:.52,hem:d=>{const a=Math.abs(d);return a<60?1.712-.010*ss(20,60,a):a<84?1.702-(1.702-1.535)*ss(60,82,a):1.535-.012*ss(90,160,a)+.010*(1-wob(d))},strand:d=>.005*(wob(d)-.5),
   fall:(y,d,v)=>{const g=.10*Math.sin(v*2.2)-.17*v*v*v;return[1+g,1+g*.8,0,0]},k:.62};shell(M,S);
  if(!M.lo)for(const[d,y,w]of[[168,1.522,.030],[-160,1.518,.031],[128,1.524,.029],[-122,1.522,.028],[96,1.528,.024],[-92,1.528,.024]])ds14Fall(M,S,d,1.745,y,w,{o:.007,th:.008,e:3.2,n:9});
  const F=[[-50,.027,1.652,1],[-33,.026,1.676,0],[-17,.024,1.683,1],[-3,.021,1.677,0],[11,.024,1.686,1],[27,.026,1.679,0],[45,.028,1.660,1]];F.forEach(([d,w,e,u])=>lock(M,[[d*.35,1.804,.003+u*.004],[d*.72,1.783,.011+u*.005],[d*.95,1.748,.013+u*.006],[d*1.04+2,1.712,.012+u*.006],[d*1.0-2,e,.007+u*.002]],w,.009,{n:11,prof:t=>t<.35?.55+.45*t/.35:Math.pow(Math.max(0,1-Math.pow((t-.35)/.65,2.7)),.85)}));
  for(const s of[1,-1]){lock(M,[[s*34,1.795,.004],[s*56,1.76,.013],[s*66,1.70,.018],[s*70,1.63,.020],[s*68,1.575,.016],[s*60,1.535,.008]],.028,.013,{n:12})}
  lock(M,[V(.006,1.803,-.015),V(.016,1.832,-.012),V(.040,1.852,-.004),V(.066,1.846,.004)],.013,.006,{k:.2,n:8,mid:V(0,1.7,-.02)});lock(M,[V(.0,1.803,-.016),V(-.010,1.822,-.016),V(-.030,1.834,-.012),V(-.048,1.826,-.006)],.010,.005,{k:.2,n:8,mid:V(0,1.7,-.02)})},
 // 햇살: high full ponytail, fringe swept to one side, two light strands by the ears
 M=>{const{lock,shell,ss,V}=DSH,wob=d=>.5+.5*Math.cos(d*Math.PI/180*11);
  shell(M,{A:72,B:16,m:.6,hem:d=>{const a=Math.abs(d);return a<58?1.728-.010*ss(20,58,a):a<112?1.718-(1.718-1.600)*ss(58,100,a):1.600-.055*ss(112,165,a)},strand:d=>.0035*(wob(d)-.5),
   fall:(y,d,v)=>[1-.10*v*v,1-.20*v*v,0,0],k:.62});
  lock(M,[[34,1.795,.004],[20,1.792,.014],[-2,1.768,.019],[-24,1.735,.019],[-42,1.698,.017],[-57,1.650,.009]],.038,.013,{n:11});
  lock(M,[[34,1.792,.003],[26,1.778,.011],[12,1.748,.014],[-5,1.716,.013],[-20,1.682,.008]],.029,.010,{});
  lock(M,[[36,1.794,.004],[42,1.772,.011],[49,1.735,.013],[55,1.698,.012],[62,1.655,.007]],.029,.010,{});
  for(const s of[1,-1])lock(M,[[s*62,1.745,.003],[s*70,1.69,.010],[s*71,1.63,.014],[s*66,1.57,.014],[s*70,1.52,.018]],.0125,.007,{n:12});
  // the tail: a full tuft that rises from the band and falls behind
  const T=[[0,.046,1.40],[.030,.034,1.44],[-.030,.034,1.44],[.045,.024,1.50],[-.045,.024,1.52],[0,.030,1.36]];T.forEach(([x,w,e],i)=>lock(M,[V(x*.2,1.752,-.150),V(x*.8,1.838,-.190),V(x*1.3,1.815,-.248),V(x*1.6,1.67,-.276-(i%3)*.006),V(x*1.35,1.54,-.236),V(x*.8,e+.02,-.200),V(x*1.2,e-.05,-.215)],w,i===0?.030:.022,{n:18,k:.55,tag:2,mid:V(0,1.62,-.10),prof:t=>t<.3?.45+.55*Math.sin(t/.3*Math.PI/2):Math.pow(Math.max(0,1-Math.pow((t-.3)/.7,2.4)),.7)}))},
 // 나비: very long straight hair, even fringe, cheek-length side pieces
 M=>{const{lock,shell,ss,V}=DSH,wob=d=>.5+.5*Math.cos(d*Math.PI/180*10+.6);
  const S={A:72,B:18,m:.34,hem:d=>{const a=Math.abs(d);return a<62?1.712-.010*ss(20,62,a):a<98?1.702-(1.702-1.43)*ss(62,92,a):1.43-.30*ss(98,140,a)+.018*(1-wob(d))},strand:d=>.0055*(wob(d)-.5),
   fall:(y,d,v)=>{const s=ss(1.52,1.40,y);return[1+.03*Math.sin(v*3)-.24*s,1+.02*Math.sin(v*3)-.02*s,0,-.008*s]},k:.6};shell(M,S);
  for(const[d,y,w,q]of M.lo?[[180,1.07,.050,0],[146,1.12,.040,0],[-146,1.11,.040,0]]:[[180,1.055,.034,0],[163,1.085,.030,1],[-163,1.075,.030,1],[145,1.11,.030,2],[-145,1.12,.030,2],[126,1.18,.026,3],[-126,1.17,.026,3]])ds14Fall(M,S,d,1.70,y,w,{w:1.2,f:4,p:q,o:.009,th:.012,e:4});
  const F=[[-48,.026,1.672,1],[-32,.024,1.680,0],[-17,.022,1.683,1],[-4,.0145,1.700,0],[7,.022,1.684,1],[22,.024,1.681,0],[36,.022,1.679,1],[50,.024,1.671,0]];F.forEach(([d,w,e,u])=>lock(M,[[d*.35,1.804,.003+u*.004],[d*.75,1.782,.010+u*.005],[d*.98,1.748,.012+u*.005],[d*1.02,1.712,.011+u*.005],[d*1.0,e,.007+u*.002]],w,.008,{n:11,prof:t=>t<.35?.6+.4*t/.35:Math.pow(Math.max(0,1-Math.pow((t-.35)/.65,5)),.75)}));
  for(const s of[1,-1]){lock(M,[[s*36,1.795,.004],[s*57,1.76,.012],[s*65,1.70,.017],[s*67,1.63,.018],[s*66,1.585,.017],[s*65,1.548,.015]],.026,.011,{n:12,prof:t=>t<.3?.6+.4*t/.3:Math.pow(Math.max(0,1-Math.pow((t-.3)/.7,8)),.8)});
   const f=(a,b,c)=>V(s*a,b,c);lock(M,[[s*76,1.72,.004],[s*86,1.63,.014],f(.139,1.55,.004),f(.137,1.47,.030),f(.130,1.39,.070),f(.122,1.30,.110),f(.113,1.20,.130)],.024,.012,{n:18,k:.45,prof:t=>t<.2?.6+.4*t/.2:Math.pow(Math.max(0,1-Math.pow((t-.2)/.8,3.2)),.7)})}}
];
// colours of the four on stage: hair root is DSM.hair, tip = what the ends fade to; and small things worn on head and neck
const DSTIP=[['#ffc9c4',1.62,1.30],['#d9f3a6',1.66,1.53],['#ffd9a0',1.62,1.42],['#6f5bd6',1.60,1.16]];
function ds14Tint(i){const a=new THREE.Color(DSM[i].hair),b=new THREE.Color(DSTIP[i][0]),r=[b.r/a.r,b.g/a.g,b.b/a.b],[,hi,lo]=DSTIP[i];return(q,tag)=>{const k=.85*DSH.ss(hi,lo,q.y);return r.map(v=>1+(v-1)*k)}}
const DSGEM=(()=>{const V=THREE.Vector3;
 function add(M,g,m,col){g=g.index?g:g;const p=g.attributes.position,n=g.attributes.normal,b=M.p.length/3,v=new V(),N=new THREE.Matrix3().getNormalMatrix(m),c=new THREE.Color(col);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);M.p.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(N).normalize();M.n.push(v.x,v.y,v.z);M.c.push(c.r,c.g,c.b);M.g.push(M.tag||0)}const I=g.index?g.index.array:[...Array(p.count).keys()];for(const i of I)M.i.push(i+b);}
 const at=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(new V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0,'YXZ')),new V(sx||1,sy||sx||1,sz||sx||1));
 const ball=(w,h)=>new THREE.SphereGeometry(1,w||8,h||6);
 // a flat drop from the origin along +y: petals, leaves, wings
 const drop=(L,W,T,k)=>{const g=ball(8,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),t=(y+1)/2,w=Math.sin(Math.PI*Math.pow(t,k||1));p.setXYZ(i,p.getX(i)*0+Math.sign(p.getX(i))*Math.abs(p.getX(i))*W*(.35+.65*w),t*L,p.getZ(i)*T)}g.computeVertexNormals();return g};
 return{add,at,ball,drop}})();
function ds14Gems(i,M){const{add,at,ball,drop}=DSGEM,mul=(a,b)=>a.clone().multiply(b),W=(x,y,z,yaw,roll)=>at(x,y,z,0,yaw,roll||0);
 // where things sit on the hair: her left, over the ear, looking half forward
 const side=(d,y,o,roll)=>{const q=DSH.at(d,y,o);return at(q.x,q.y,q.z,-.12,d*Math.PI/180,roll||0)};
 const flower=(B,s,c,c2)=>{for(let k=0;k<5;k++)add(M,drop(.026*s,.0135*s,.0045*s,.8),mul(B,mul(at(0,0,.004*s,0,0,k/5*Math.PI*2),at(0,0,0,.38,0,0))),c);add(M,ball(7,5),mul(B,at(0,0,.007*s,0,0,0,.0065*s,.0065*s,.0045*s)),c2)};
 const ear=(f)=>{for(const s of[1,-1])f(s,s*.1235,1.600,-.010)};
 if(i===0){flower(side(66,1.722,.024,.2),1.25,'#ffb3cb','#ffe28a');flower(side(77,1.690,.022,-.3),.95,'#fff1f4','#ffd05e');flower(side(60,1.694,.022,.6),.7,'#ff86ad','#ffe28a');
  ear((s,x,y,z)=>{add(M,ball(7,5),at(x,y-.004,z,0,0,0,.0062),'#fff6ee');add(M,ball(7,5),at(x*1.01,y-.026,z,0,0,0,.0085,.0095,.0085),'#ffb3cb')})}
 if(i===1){const B=side(62,1.712,.022,-.5);add(M,drop(.050,.0145,.005),mul(B,at(0,0,0,.25,0,-.75)),'#8fd23c');add(M,drop(.050,.0145,.005),mul(B,at(0,0,0,.25,0,.75)),'#c4ec5a');add(M,ball(7,5),mul(B,at(0,0,.004,0,0,0,.0075)),'#ffffff');
  ear((s,x,y,z)=>{add(M,ball(7,5),at(x,y-.004,z,0,0,0,.005),'#f4cf63');add(M,drop(.024,.0075,.003),at(x*1.01,y-.012,z,Math.PI,.2*s,.35*s),'#8fd23c');add(M,drop(.024,.0075,.003),at(x*1.01,y-.012,z,Math.PI,.2*s,-.35*s),'#c4ec5a')})}
 if(i===2){M.tag=2;const g=new THREE.TorusGeometry(.030,.0145,7,14),p=g.attributes.position;for(let k=0;k<p.count;k++){const a=Math.atan2(p.getY(k),p.getX(k));p.setZ(k,p.getZ(k)*(1+.35*Math.sin(a*9)))}g.computeVertexNormals();add(M,g,at(0,1.766,-.158,-.85,0,0),'#ff8a3c');M.tag=0;
  {const B=side(58,1.716,.020,0);for(let k=0;k<8;k++)add(M,drop(.013,.0042,.003),mul(B,mul(at(0,0,.002,0,0,k/8*Math.PI*2),at(0,.013,0))),'#ffc23a');add(M,ball(9,6),mul(B,at(0,0,.003,0,0,0,.0125,.0125,.005)),'#ff9d2e')}
  ear((s,x,y,z)=>{const g=new THREE.TorusGeometry(.0135,.0022,5,14);add(M,g,at(x*1.015,y-.020,z,0,1.2*s,0),'#f7c948')})}
 if(i===3){const B=side(60,1.716,.024,.25);for(const s of[1,-1]){add(M,drop(.046,.018,.0035,.75),mul(B,at(0,.002,0,.45,.35*s,-.95*s)),'#8f7bf2');add(M,drop(.032,.013,.0035,.75),mul(B,at(0,-.002,0,.45,.35*s,-2.05*s)),'#cdbcff')}add(M,ball(6,6),mul(B,at(0,0,.004,0,0,0,.0035,.016,.0035)),'#f4cf63');
  ear((s,x,y,z)=>{add(M,ball(6,5),at(x,y-.004,z,0,0,0,.0048),'#f4cf63');add(M,ball(5,6),at(x*1.01,y-.026,z,0,0,0,.0016,.018,.0016),'#f4cf63');add(M,ball(7,6),at(x*1.01,y-.047,z,0,0,0,.0062,.0085,.0062),'#8f7bf2')})}
}
// the place on those skirts at an angle (0 = front) and height, o = off the cloth
function ds14SkAt(a,y,o){const t=Math.max(0,Math.min(1.1,(1.066-y)/.461)),e=DSH.ss(0,.35,t),wx=.144+.044*e+.066*t*t+.010*t+(o||0),wz=.118+.026*e+.066*t*t+.010*t+(o||0);return new THREE.Vector3(wx*Math.sin(a),y,.024*(1-DSH.ss(0,.5,t))-.004+wz*Math.cos(a))}
// each one's own outline from the side and the back: a lace hem and a bow, leaf petals over the skirt, coat tails, a butterfly bow with long ribbons
function ds14Kit(i,M,lod){const V=THREE.Vector3,lo=lod!=='near',C=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
 // a sheet of cloth f(u,v) with an edge of another colour and a lining
 const sheet=(f,nu,nv,c,edge,lin,eu,ev,tag)=>{const U=[],W=[];const st=(n,e,both)=>{const L=e?both?[0,e,e+.0001]:[]:[0];const a=e&&both?e:0,b=1-(e||0),k=[];if(e&&both)k.push([0,1],[e,1],[e,0]);else k.push([0,0]);for(let j=1;j<n;j++)k.push([a+(b-a)*j/n,0]);if(e)k.push([b,0],[b,1],[1,1]);else k.push([1,0]);return k};
  const Us=st(nu,eu,1),Vs=st(nv,ev,0),A=Us.length,B=Vs.length,P=[],K=[];for(const[u,p]of Us)for(const[v,q]of Vs){P.push(f(u,v));K.push(p||q?edge:c)}
  const N=P.map(()=>new V()),I=[],x=new V(),z=new V();for(let a=0;a<A-1;a++)for(let b=0;b<B-1;b++){const s=a*B+b;I.push(s,s+1,s+B,s+B,s+1,s+B+1)}
  // smooth light from the sheet as a whole, not from its narrow edge strips
  const h=.02;let n=0;for(const[u]of Us)for(const[v]of Vs){const u0=Math.max(0,u-h),u1=Math.min(1,u+h),v0=Math.max(0,Math.min(.94,v-h)),v1=Math.min(1,v0+2*h);x.copy(f(u,v1)).sub(f(u,v0));z.copy(f(u1,v0)).sub(f(u0,v0));N[n].crossVectors(x,z).normalize();const p=P[n];if(N[n].x*p.x+N[n].z*(p.z+.0)<0)N[n].negate();n++}
  // front faces must look the way the light does
  x.subVectors(P[1],P[0]);z.subVectors(P[B],P[0]);x.cross(z);if(x.dot(N[B+1])<0)for(let t=0;t<I.length;t+=3){const q=I[t+1];I[t+1]=I[t+2];I[t+2]=q}
  const put=(d,sg,col)=>{const b=M.p.length/3;P.forEach((p,j)=>{M.p.push(p.x-N[j].x*d,p.y-N[j].y*d,p.z-N[j].z*d);M.n.push(N[j].x*sg,N[j].y*sg,N[j].z*sg);const k=col||K[j];M.c.push(...k);M.g.push(sg<0?9:tag)});for(let t=0;t<I.length;t+=3)sg>0?M.i.push(I[t]+b,I[t+1]+b,I[t+2]+b):M.i.push(I[t]+b,I[t+2]+b,I[t+1]+b)};
  put(0,1);put(.0035,-1,lin)};
 const{add,at,ball,drop}=DSGEM,mul=(a,b)=>a.clone().multiply(b),R=Math.PI/180;
 // a bow behind the waist: loops and long tails
 const bow=(y,z,s,c,c2,len)=>{M.tag=31;for(const k of[1,-1]){const g=ball(lo?6:10,lo?5:8),p=g.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),w=.35+.65*(x+1)/2;p.setXYZ(j,(x+1)*.052*s,p.getY(j)*.044*s*w,p.getZ(j)*.018*s*(1.2-.3*x))}g.computeVertexNormals();add(M,g,at(0,y,z-.012,0,.35*k+(k<0?Math.PI:0),k*.22),c)}add(M,ball(8,6),at(0,y,z-.018,0,0,0,.017*s,.021*s,.014*s),c2);
  for(const k of[1,-1])sheet((u,v)=>new V(k*(.010+(.016+.030*v)*u*s+.050*v*s),y-.010-(len+(k>0?.02:0))*v+.018*Math.abs(u-.5)*2*v-.018*v,z-.006-.055*Math.sin(v*1.7)-.006*Math.sin(v*9)),lo?1:2,lo?4:7,C(c),C(c2),C(c2),0,0,31);M.tag=0};
 if(i===0){const n=lo?40:72;sheet((u,v)=>{const a=(u-.5)*Math.PI*2,q=ds14SkAt(a,.622-.046*v,-.006+.006*v);const w=(.004+.005*v)*Math.sin(a*36);q.x+=Math.sin(a)*w;q.z+=Math.cos(a)*w;return q},n,2,C('#f3e9e6'),C('#f7bfd0'),C('#d8c9c8'),0,.3,30);bow(1.028,-.122,1.12,'#f29ab8','#d9587f',.30)}
 if(i===1){const L=[[74,.80,0],[-74,.80,0],[126,.755,1],[-126,.755,1],[180,.735,0]];for(const[d,tip,k]of L)sheet((u,v)=>{const w=31*(v<.45?.72+.28*Math.sin(v/.45*Math.PI/2):Math.pow(Math.max(0,1-Math.pow((v-.45)/.55,2)),.62));return ds14SkAt((d+(u-.5)*2*w)*R,1.032-(1.032-tip)*v,.007+.026*v*v+(k?0:.004)-.004*Math.cos((u-.5)*Math.PI*2))},lo?4:8,lo?4:8,C(k?'#6fce84':'#a3dc5e'),C(k?'#3f9f5a':'#63b03c'),C('#4f9f6d'),.10,0,30)}
 if(i===2){for(const s of[1,-1])sheet((u,v)=>{const a=(180-s*(3+63*u))*R,h=.600+.33*Math.pow(u,1.7)+.03*(1-u)*(1-u),y=1.040-(1.040-h)*v,t=(1.04-y)/.44,wx=.148+.030*DSH.ss(0,.45,t)+.022*t,wz=.112+.034*DSH.ss(0,.4,t)+.036*t;return new V(wx*Math.sin(a)+s*.004*v,y,-.004+wz*Math.cos(a))},lo?4:9,lo?4:8,[.165,.190,.330],[.93,.72,.32],[.90,.50,.16],.055,.05,31);
  // two gold cords from the shoulder to the chest are left to the shader; two buttons at the back of the waist
  M.tag=31;for(const s of[1,-1])add(M,ball(7,5),at(s*.045,1.035,-.122,0,0,0,.0085,.0085,.005),'#f2c14e');M.tag=0}
 if(i===3){const B=at(0,1.040,-.128);M.tag=31;for(const s of[1,-1]){add(M,drop(.185,.062,.010,.72),mul(B,at(0,0,-.012,.28,0,-s*1.02)),'#b7a2f7');add(M,drop(.105,.033,.012,.75),mul(B,at(s*.012,.004,-.020,.28,0,-s*1.02)),'#efe7ff');add(M,drop(.135,.050,.010,.72),mul(B,at(0,-.004,-.012,.18,0,-s*2.02)),'#8d78e6')}add(M,ball(8,8),mul(B,at(0,-.004,-.022,0,0,0,.011,.034,.011)),'#f2c865');M.tag=0;
  for(const k of[1,-1])sheet((u,v)=>new V(k*(.004+(.014+.026*v)*u+.052*v),1.025-(k>0?.42:.37)*v+.022*Math.abs(u-.5)*2*v,-.134-.050*Math.sin(v*1.6)-.007*Math.sin(v*8)),lo?1:2,lo?4:8,C('#a690f2'),C('#6e56cf'),C('#6e56cf'),0,.12,31)}
}
// a short pleated skirt for 벚 and 새싹 (the pack's narrow one is taken out)
function ds14Skirt(M,lod,i){const V=THREE.Vector3,A=lod==='near'?96:60,B=lod==='near'?9:6,P=[],I=[],np=lod==='near'?24:15;for(let i=0;i<=A;i++){const a=i/A*Math.PI*2,sa=Math.sin(a),ca=Math.cos(a),pl=((i/A*np)%1),f=pl<.5?pl*2:2-pl*2;for(let j=0;j<=B;j++){const t=j/B,y=1.066-(1.066-.605)*t,e=DSH.ss(0,.35,t),wx=.144+.044*e+.066*t*t+.010*t,wz=.118+.026*e+.066*t*t+.010*t,zc=.024*(1-DSH.ss(0,.5,t))-.004,r=1+(f-.5)*(i?0:.085)*Math.min(1,t*1.6)+(i?.030*Math.cos(a*8)*t*t:0);P.push(new V(wx*sa*r,y+(ca<-.2?.006*t:0),zc+wz*ca*r))}}
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;I.push(a,a+1,b,b,a+1,b+1)}const b=M.p.length/3,n=new Float32Array(P.length*3),x=new V(),z=new V();for(let t=0;t<I.length;t+=3){x.subVectors(P[I[t+1]],P[I[t]]);z.subVectors(P[I[t+2]],P[I[t]]);x.cross(z);for(let k=0;k<3;k++)for(let j=0;j<3;j++)n[I[t+k]*3+j]+=x.getComponent(j)}
 for(let j=0;j<=B;j++)for(let q=0;q<3;q++){const u=j*3+q,w=(A*(B+1)+j)*3+q,s=n[u]+n[w];n[u]=n[w]=s}
 P.forEach((q,i)=>{x.set(n[i*3],n[i*3+1],n[i*3+2]).normalize();z.set(q.x,.03,q.z).normalize();x.lerp(z,.45).normalize();M.p.push(q.x,q.y,q.z);M.n.push(x.x,x.y,x.z);M.c.push(1,1,1);M.g.push(20)});for(const i of I)M.i.push(i+b);
 if(lod!=='near'){const c=M.p.length/3;P.forEach(q=>{const l=Math.hypot(q.x,q.z)||1;M.p.push(q.x*.985,q.y+.002,q.z*.985);M.n.push(-q.x/l,-.2,-q.z/l);M.c.push(.55,.55,.55);M.g.push(9)});for(let t=0;t<I.length;t+=3)M.i.push(I[t]+c,I[t+2]+c,I[t+1]+c)}}
// puts the new look on a pack (one mesh of NB3 for one of the four)
function ds14Extra(i,lod){const c=ds14Extra.c||(ds14Extra.c={}),k=i+lod;if(c[k])return c[k];const M=DSH.Mesh();M.lo=lod!=='near';M.tint=ds14Tint(i);DSHAIR[i](M,lod);M.hn=M.p.length/3;ds14Gems(i,M);M.gn=M.p.length/3;if(i<2)ds14Skirt(M,lod,i);M.kn=M.p.length/3;ds14Kit(i,M,lod);return c[k]=M}
function ds14Style(L,i,lod){const G=L.G,a=G.attributes,B=DS14.bn,N=a.position.count,ix=G.index.array,K=[];
 for(let t=0;t<ix.length;t+=3){const r=a.aReg.getX(ix[t]);if(r!==3&&!(i<2&&r===2))K.push(ix[t],ix[t+1],ix[t+2])}
 const M=ds14Extra(i,lod),m=M.p.length/3,gr=(n,k)=>{const o=a[n].array,v=new o.constructor((N+m)*k);v.set(o);G.setAttribute(n,new THREE.BufferAttribute(v,k));return v},P=gr('position',3),Q=gr('normal',3),C=gr('color',3),R=gr('aReg',1),SI=gr('skinIndex',4),SW=gr('skinWeight',4),ss=DSH.ss;
 // the body: round light on trunk and sleeves, the shirt tucked in under the waistband, the sleeves of 벚 a little puffed
 for(let k=0;k<N;k++){if(R[k]>1)continue;const x=P[k*3],y=P[k*3+1],z=P[k*3+2],sg=x<0?-1:1,ax=x*sg;if(y<.72)continue;
  // softer, narrower shoulders and slimmer sleeves
  const t=(ax-.190)*.6157-(y-1.384)*.7880,h=(ax-.190)*.7880+(y-1.384)*.6157,a=ss(.03,.10,t)*ss(.150,.205,ax+Math.max(0,y-1.2)*.3);if(y>1.28&&t<.15){const r=ss(-.085,-.01,t)*(1-ss(.06,.15,t))*ss(-.005,.055,h),d=.036*r;P[k*3]-=sg*.7880*d;P[k*3+1]-=.6157*d}
  if(a>0){const f=1-a*(.135-.05*ss(.36,.42,t)),qh=(P[k*3]*sg-.190)*.7880+(P[k*3+1]-1.384)*.6157,d=qh*(1-f);P[k*3]-=sg*.7880*d;P[k*3+1]-=.6157*d;P[k*3+2]=-.005+(z+.005)*f}}
 for(let k=0;k<N;k++){if(R[k]!==1)continue;let x=P[k*3],y=P[k*3+1],z=P[k*3+2];const sg=x<0?-1:1,ax=Math.abs(x),dx=ax-.190,dy=y-1.384,t=dx*.6157-dy*.7880,qx=dx-t*.6157,qy=dy+t*.7880,arm=y<.86?0:ss(.02,.09,t)*ss(.150,.205,ax+Math.max(0,y-1.2)*.3);
  let nx,ny,nz;if(arm>.5){const l=Math.hypot(qx,qy,z+.005)||1;nx=qx*sg/l;ny=qy/l;nz=(z+.005)/l;if(i===0){const e=1+.16*ss(.02,.12,t)*(1-ss(.17,.30,t))+.10*ss(.30,.36,t)*(1-ss(.36,.40,t));P[k*3]=x+qx*(e-1)*sg;P[k*3+1]=y+qy*(e-1);P[k*3+2]=z*e}}
  else{const l=Math.hypot(x/.15,.10,(z-.01)/.12)||1;nx=x/.15/l;ny=.10/l+ss(1.33,1.45,y)*.7;nz=(z-.01)/.12/l;if(y<1.075&&ax<.2){const f=1-.09*ss(1.075,1.045,y);P[k*3]=x*f;P[k*3+2]=.02+(z-.02)*f}}
  const w=.82;let a0=Q[k*3]*(1-w)+nx*w,a1=Q[k*3+1]*(1-w)+ny*w,a2=Q[k*3+2]*(1-w)+nz*w,l=Math.hypot(a0,a1,a2)||1;Q[k*3]=a0/l;Q[k*3+1]=a1/l;Q[k*3+2]=a2/l}
 for(let k=0;k<m;k++){const o=N+k,y=M.p[k*3+1],x=M.p[k*3],g=M.g[k];for(let j=0;j<3;j++){P[o*3+j]=M.p[k*3+j];Q[o*3+j]=M.n[k*3+j];C[o*3+j]=M.c[k*3+j]}
  if(k<M.gn){R[o]=k<M.hn?3:0;const h=g===2||k>=M.hn?1:ss(1.40,1.53,y);SI[o*4]=B.head;SI[o*4+1]=B.chest;SW[o*4]=h;SW[o*4+1]=1-h}
  else{R[o]=k<M.kn?2:0;const u=Math.max(0,Math.min(1,(.97-y)/.2))*(g===31||k>=M.kn&&i>1?.25:.72),s=ss(-.10,.10,x);SI[o*4]=B.hips;SI[o*4+1]=B.thighL;SI[o*4+2]=B.thighR;SW[o*4]=1-u;SW[o*4+1]=u*s;SW[o*4+2]=u*(1-s)}}
 for(const v of M.i)K.push(v+N);G.setIndex(K);
 const H=new Float32Array(N+m);for(let k=0;k<m;k++){const y=M.p[k*3+1],g=M.g[k];H[N+k]=k>=M.gn?-ss(1.0,.60,y):k>=M.hn?0:g===2?ss(1.74,1.40,y):ss(1.60,1.20,y)}G.setAttribute('aSw',new THREE.BufferAttribute(H,1));
 // the drawn outline: the same points, every triangle turned to agree with its normals
 const I=G.index.array.slice(),n=(a,b,c)=>{const u=[0,1,2].map(j=>P[b*3+j]-P[a*3+j]),v=[0,1,2].map(j=>P[c*3+j]-P[a*3+j]);return(u[1]*v[2]-u[2]*v[1])*(Q[a*3]+Q[b*3]+Q[c*3])+(u[2]*v[0]-u[0]*v[2])*(Q[a*3+1]+Q[b*3+1]+Q[c*3+1])+(u[0]*v[1]-u[1]*v[0])*(Q[a*3+2]+Q[b*3+2]+Q[c*3+2])},J=[];for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2];if(a>=N&&M.g[a-N]===9)continue;if(n(a,b,c)<0)J.push(a,c,b);else J.push(a,b,c)}
 const o=new THREE.BufferGeometry();for(const k of['position','normal','skinIndex','skinWeight','aSw'])o.setAttribute(k,G.attributes[k]);o.setIndex(J);o.userData.reg=G.attributes.aReg;if(G.userData.ink)G.userData.ink.dispose();G.userData.ink=o}
// what is painted on the clothes, in the shader: p = the place on the resting figure
const DSART=`uniform vec3 uSkin;
 float dsB(float a,float b,float e){return 1.-smoothstep(e,e+.0014,max(a,b));}
 void dsPaint(inout vec3 c,vec3 k,float d){c=mix(c,k,1.-smoothstep(-.0010,.0010,d));}
 void dsStage(inout vec3 c){vec3 p=vOver.xyz;float ax=abs(p.x),y=p.y;bool fr=p.z>-.02;
  float t=(ax-.190)*.6157-(y-1.384)*.7880;bool arm=ax>.158&&y>.86;
  vec3 iv=vec3(.905,.880,.855),nv=vec3(.150,.172,.290),gd=vec3(.93,.76,.40),ln=vec3(.30,.22,.27);float q=vOver.w;
  if(vReg<.5)return;
  if(vReg>2.5&&vReg<3.5){c*=1.10;return;}
  if(vReg<1.5){vec3 sh=c;c=iv;
   if(!arm&&fr){c*=1.-.10*(1.-smoothstep(.0006,.0022,abs(ax-.012)));}
   if(uStar<1.5){vec3 pk=vec3(.965,.600,.715);float o=.040+.030*smoothstep(1.40,1.14,y)-.02*smoothstep(1.17,1.12,y);float d=max(1.112+.030*smoothstep(.10,.0,ax)-y,fr?o-ax:-1.);if(arm)d=max(t-.365,-1.);
     vec2 g=floor(p.xy/.0062+.5*sin(p.z*90.));vec3 k=pk*(1.+.05*sin(g.x*2.1+g.y*4.7)*sin(g.y*1.7));dsPaint(c,ln*1.5,d-.0016);dsPaint(c,iv,d);dsPaint(c,k,d+.0085);
     if(arm)dsPaint(c,gd,abs(t-.352)-.0016);else{dsPaint(c,gd,max(abs(d+.0105)-.0013,-1.));}
     if(fr&&!arm){float b=abs(fract((y-1.150)/.046)-.5)*.046;vec2 e=vec2(ax-o-.020,b);if(y>1.14&&y<1.34)dsPaint(c,gd,length(e)-.0058);}}
   else if(uStar<2.5){vec3 mt=vec3(.400,.720,.605),dg=vec3(.110,.400,.310);float d=max(ax-(.124+.036*smoothstep(1.30,1.16,y)),y-1.395-ax*.10);if(fr)d=max(d,.062*sqrt(clamp((y-1.150)/.16,0.,1.))-ax);
     dsPaint(c,ln,d-.0016);dsPaint(c,mt,d);dsPaint(c,iv,abs(d+.0072)-.0016);if(fr&&d<-.003&&y<1.150){c*=1.-.35*(1.-smoothstep(.0006,.0020,abs(p.x-.030)));vec2 e=vec2(abs(p.x)-.024,abs(fract((y-1.075)/.040)-.5)*.040);dsPaint(c,gd,length(e)-.0066);dsPaint(c,vec3(1.,.93,.70),length(e-vec2(-.0015,.0015))-.0022);}
     if(arm){dsPaint(c,mt,abs(t-.385)-.0100);dsPaint(c,gd,abs(abs(t-.385)-.0085)-.0011);}}
   else if(uStar<3.5){float d=max(ax-(.120+.045*smoothstep(1.30,1.16,y)),y-1.395-ax*.10);if(fr)d=max(d,(y-1.165)*.27-ax);dsPaint(c,nv*.55,d-.0016);dsPaint(c,nv*1.25,d);dsPaint(c,gd,abs(d+.0060)-.0014);
     if(fr&&d<-.003){vec2 e=vec2(ax-.026,abs(fract((y-1.075)/.034)-.5)*.034);if(y<1.172){c*=1.-.45*(1.-smoothstep(.0006,.0020,abs(p.x)));dsPaint(c,gd,length(e)-.0060);dsPaint(c,vec3(1.,.93,.70),length(e-vec2(-.0015,.0015))-.0020);}
       dsPaint(c,gd,max(abs(y-1.235-.12*(ax-.07))-.0016,abs(ax-.082)-.022));}
     if(arm){vec3 am=vec3(.985,.700,.240);dsPaint(c,am,max(abs(t-.150)-.0085,-1.));dsPaint(c,gd*.8,abs(abs(t-.150)-.0098)-.0012);}}
   else{vec3 lv=vec3(.735,.675,.905);c=lv*(1.+.05*sin(p.x*26.+y*19.));if(fr&&!arm)c*=1.-.12*(1.-smoothstep(.0006,.0022,abs(ax-.012)));
     float w=1.205-.020*cos(ax*24.)+(fr?.018*smoothstep(.05,.0,ax):0.);float d=arm?1.:y-w;dsPaint(c,nv*.5,d-.0016);dsPaint(c,nv*.92,d);dsPaint(c,vec3(.62,.52,.94),abs(d+.0070)-.0018);
     if(d<-.010){float a=abs(ax-.062);c*=1.-.35*(1.-smoothstep(.0006,.0022,a));if(fr){float r=fract((y-1.07)/.028);float cr=min(abs(ax-.022*r),abs(ax-.022*(1.-r)));dsPaint(c,vec3(.80,.72,.98),max(cr-.0015,ax-.023));vec2 e=vec2(ax-.023,abs(r-.5)*.028-.014);dsPaint(c,gd,length(e)-.0036);}}
     if(arm){dsPaint(c,nv*.92,.375-t);dsPaint(c,vec3(.62,.52,.94),abs(t-.379)-.0018);}}
  }
  else if(vReg<2.5){float fs=mix(1.,clamp(c.b/max(uBot.b,.02),.35,1.),.8);c=nv;
   if(uStar<1.5&&y<1.03){float u=fract(atan(p.x,p.z)*24./6.28319),k=smoothstep(1.03,.90,y);c*=1.+.22*k*(smoothstep(.08,.45,u)-.5);dsPaint(c,vec3(.930,.500,.640),max(abs(u-.03)*.05-.0085*smoothstep(.90,.60,y),y-.90));c*=1.-.45*k*(1.-smoothstep(.02,.05,abs(u-.18)));}
   if(uStar<1.5){dsPaint(c,nv*1.55,1.036-y);dsPaint(c,gd,abs(y-1.034)-.0016);dsPaint(c,vec3(.965,.600,.715),abs(y-.640)-.0068);dsPaint(c,gd,abs(y-.658)-.0016);if(y<.614)c=iv;}
   else if(uStar<2.5){vec3 mt=vec3(.400,.720,.605);c=mt;if(fr){float o=abs(p.x-.030);c*=1.-.38*(1.-smoothstep(.0008,.0026,o))*step(y,1.03);vec2 e=vec2(abs(p.x)-.026,abs(fract((y-.655)/.082)-.5)*.082);if(y>.655&&y<1.02)dsPaint(c,gd,length(e)-.0085);if(y>.655&&y<1.02)dsPaint(c,vec3(1.,.93,.70),length(e-vec2(-.002,.002))-.0030);}
     else c*=1.-.30*(1.-smoothstep(.0008,.0026,ax))*step(y,1.03);
     dsPaint(c,vec3(.075,.300,.235),1.028-y);dsPaint(c,gd,abs(y-1.028)-.0014);if(fr){vec2 b=abs(vec2(p.x,y-1.046))-vec2(.017,.012);dsPaint(c,gd,max(b.x,b.y));dsPaint(c,vec3(.075,.300,.235),max(b.x,b.y)+.0045);}
     dsPaint(c,iv,abs(y-.640)-.0030);dsPaint(c,vec3(.110,.400,.310),abs(y-.618)-.0075);}
   else if(uStar<3.5){c=nv*1.06;if(y>1.031)c*=1.4;dsPaint(c,nv*.55,abs(y-1.030)-.0010);if(y<1.0){float s=abs(p.z+.012);if(ax>.10)dsPaint(c,gd,s-.0040);if(fr)c*=1.+.40*(1.-smoothstep(.0010,.0030,abs(ax-.088)));}
     if(fr){vec2 b=abs(vec2(p.x,y-1.046))-vec2(.016,.010);dsPaint(c,gd,max(b.x,b.y));dsPaint(c,nv,max(b.x,b.y)+.0045);}}
   else{c=nv*.92;if(y>1.031)c*=1.35;dsPaint(c,vec3(.62,.52,.94),abs(y-.578)-.0050);dsPaint(c,gd,abs(y-.590)-.0014);if(fr)c*=1.-.45*(1.-smoothstep(.0008,.0024,abs(p.x-.070)))*step(y,.76);
     if(fr||true){float ch=1.012-.030*cos(clamp(ax/.16,0.,1.)*3.1416)*.5;float r=fract(atan(p.x,p.z)*22.);dsPaint(c,gd,max(abs(y-ch+.018)-.0032,.0040-r*.02));}}
  
   c*=fs;}
  else if(vReg>3.5&&vReg<4.5&&y<.90&&ax<.30){vec3 sk=uSkin;
   if(uStar<1.5){c=mix(sk,vec3(.93,.86,.84),.55);if(y<.205){c=vec3(.93,.90,.88);if(p.z>0.)c*=1.-.25*(1.-smoothstep(.0008,.0025,abs(fract(y/.022)-.5)*.022))*step(abs(ax-.092),.018);}dsPaint(c,vec3(.965,.600,.715),abs(y-.202)-.0050);}
   else if(uStar<2.5){c=mix(sk*.62,vec3(.130,.150,.215),.84);if(y<.170)c=vec3(.110,.330,.265);dsPaint(c,gd,abs(y-.168)-.0030);}
   else if(uStar>3.5)c=mix(sk*.62,vec3(.150,.120,.215),.80);
   if(y>.66)c=nv*.7;}
  else if(vReg>4.5&&vReg<5.5){if(uStar<1.5){c=vec3(.97,.94,.92);if(y<.012)c=vec3(.93,.62,.70);}else if(uStar<2.5){c=vec3(.110,.330,.265);if(y<.012)c=gd*.8;}else if(uStar<3.5){c=vec3(.97,.95,.92);if(y<.014)c=gd;}else{c=vec3(.155,.125,.235);if(y<.012)c=vec3(.62,.52,.94);}}
  else if(vReg>5.5&&uStar>1.5&&y<1.375){float a=fract((y+p.x*.8)*24.);c=mix(c,mix(uAcc,vec3(1.),.72),smoothstep(.60,.64,a)*(1.-smoothstep(.96,1.,a)));}
 }
`;
// hair and skirt lag behind the body: uSwy = how far the loose ends are carried off (x, y, z), hair in .xyz of the first, skirt in the second
const DSSW='attribute float aSw; uniform vec3 uSwy; uniform vec3 uSwk;\n',DSSX='vec3 transformed = gSh; if ( aSw > 0.0 ) transformed += uSwy * aSw * aSw; else if ( aSw < 0.0 ) transformed += uSwk * ( - aSw ) * vec3( 1.0, 1.0, 1.0 );';
function ds14Dress(P,X){if(!X||X.dsD)return;X.dsD=1;const U=P.dsU||(P.dsU={uSwy:{value:new THREE.Vector3()},uSwk:{value:new THREE.Vector3()},uGlw:{value:0}});
 const patch=(m,key,fn)=>{const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=sh=>{f.call(m,sh);Object.assign(sh.uniforms,U);sh.vertexShader=DSSW+sh.vertexShader.replace('vec3 transformed = gSh;',DSSX);if(fn)fn(sh)};m.customProgramCacheKey=()=>k.call(m)+key;m.needsUpdate=true};
 patch(X.body,'ds14art',sh=>{sh.vertexShader=sh.vertexShader.replace(/vSkinK = aReg > 3\.5[^;]*;/,'$& if ( aReg > 2.5 && aReg < 3.5 ) vSkinK = 0.85; else if ( aReg > 0.5 && aReg < 1.5 ) vSkinK = 0.50; else if ( aReg > 1.5 && aReg < 2.5 ) vSkinK = 0.35; else if ( aReg < 0.5 ) vSkinK = 0.4;');
  sh.fragmentShader=sh.fragmentShader.replace('void nbStage(',DSART+'uniform float uGlw;\nvoid nbStage(').replace('nbStage( diffuseColor.rgb )','dsStage( diffuseColor.rgb )').replace(/dsStage\( diffuseColor\.rgb \);/,'$& totalEmissiveRadiance += diffuseColor.rgb * uGlw;').replace('vec3 hn = normalize( normal ); float b =','vec3 hn = normalize( normal ); hn.y += 0.022 * sin( vOver.x * 210.0 ) + 0.016 * sin( vOver.x * 97.0 + vOver.z * 60.0 ); float b = 0.36 *')});
 if(X.fm&&!X.fm.dsG){const m=X.fm,f=m.onBeforeCompile,k=m.customProgramCacheKey;m.dsG=1;m.onBeforeCompile=sh=>{f.call(m,sh);sh.uniforms.uGlw=U.uGlw;sh.fragmentShader='uniform float uGlw;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uGlw;')};m.customProgramCacheKey=()=>k.call(m)+'ds14glow';m.needsUpdate=true}// the face takes the stage light too
 patch(X.ink0,'ds14ink');X.ink0.polygonOffsetFactor=1;X.ink0.polygonOffsetUnits=14/* thin locks lie close together: the line must not cut through them where the depth is coarse */}
// their build: a slim, narrow-shouldered figure with a slightly larger head and a chin of her own
function ds14Gene(i){return{star:i+1,hero:false,who:'star'+i,old:false,age:'young',type:'slim',kind:'woman',seed:900+i,skin:[1,1,1],tall:1,uF:[[-.050,.030,.001,0],[-.040,.060,-.002,0],[-.055,.020,.002,0],[-.070,-.005,.004,0]][i],uG:[-.008,-.010,-.007],uW:[-.016,.003],uH:[[.018,.012],[.030,.016],[.014,.012],[.008,.012]][i],blink:i*.9}}
// the drawn faces of the four: larger, livelier eyes of their own shape, light in the eyes, a little stage make-up
function ds14Faces(){const S=NB3FACE.STAR;if(NB3FACE.ds)return;NB3FACE.ds=NB3FACE.svg;const K=[
  {eye:{a:1.03,b:1.10,iris:1.05,tilt:-1.8,lash:1.12},brow:{y0:1682,y1:1691,y2:1676,w:3.2},mw:14,sh:'#ff9db8',gl:'#fff0f3',lip:['#e8577e','#ff9fb6'],i2:'#ffb3c8'},
  {eye:{a:.99,b:1.17,iris:1.08,tilt:0,lash:1.05},brow:{y0:1686,y1:1694,y2:1685,w:3.4},mw:12.5,sh:'#ffb08c',gl:'#fff7da',lip:['#ee6a5c','#ffb09c'],i2:'#9fe8bf'},
  {eye:{a:1.05,b:1.05,iris:1.04,tilt:1.8,lash:1.12},brow:{y0:1681,y1:1693,y2:1686,w:4.2},mw:16,sh:'#ffa35e',gl:'#fff3c4',lip:['#e5603f','#ffa787'],i2:'#ffd06a'},
  {eye:{a:1.10,b:1.00,iris:1.03,tilt:3.2,lash:1.30},brow:{y0:1679,y1:1691,y2:1687,w:3.5},mw:13.5,sh:'#a584e8',gl:'#efe6ff',lip:['#c43a68','#f08fae'],i2:'#c9b4ff'}];
 S.forEach((o,i)=>{const k=K[i],e=o.eye;Object.assign(e,{a:e.a*k.eye.a,b:e.b*k.eye.b,iris:e.iris*k.eye.iris,tilt:k.eye.tilt,lash:e.lash*k.eye.lash});Object.assign(o.brow,k.brow);o.mw=k.mw;o.lip=k.lip[0];o.i2=k.i2;o.ds=k;if(i===3)o.mole=[37,1616]});
 const W=NB3FACE.W,X=x=>(x/260+.5)*W,Y=y=>(1-(y-1520)/260)*W,u=W/260;
 NB3FACE.svg=(o,m)=>{let s=NB3FACE.ds(o,m);if(!o.ds)return s;const q=NB3FACE.mood(o,m),d=o.ds,e=q.eye,shut=q.smile||e.shut;let under='<g>',over='<g>';
  for(const c of[-1,1]){const x=c*e.cx,w=q.wink===c,cl=shut||w;
   // eye shadow: soft colour over the outer half of the lid; light just under the eye
   under+=`<ellipse cx="${X(x+c*7)}" cy="${Y(e.cy+e.b*.62)}" rx="${e.a*.98*u}" ry="${e.b*.72*u}" fill="url(#dsE)" opacity=".85" transform="rotate(${-c*(6+e.tilt*2)} ${X(x)} ${Y(e.cy)})"/>`;
   if(!cl){under+=`<ellipse cx="${X(x)}" cy="${Y(e.cy-e.b*1.30)}" rx="${e.a*.62*u}" ry="${2.6*u}" fill="${d.gl}" opacity=".20"/>`;
    const r=e.iris,px=x-1,py=e.cy+1;over+=`<ellipse cx="${X(px-r*.36)}" cy="${Y(py+r*.52)}" rx="${r*.30*u}" ry="${r*.36*u}" fill="#fff"/><circle cx="${X(px+r*.42)}" cy="${Y(py-r*.52)}" r="${r*.15*u}" fill="#fff" opacity=".95"/><path d="M${X(px-r*.55)} ${Y(py-r*.55)} Q${X(px)} ${Y(py-r*1.12)} ${X(px+r*.55)} ${Y(py-r*.55)}" fill="none" stroke="${o.i2}" stroke-width="${1.7*u}" stroke-linecap="round" opacity=".9"/>`;
    // two outer lashes
    for(const[a,b,l]of[[.80,.56,5.2],[.97,.28,5.6]])over+=`<path d="M${X(x+c*e.a*a)} ${Y(e.cy+e.b*b+e.tilt*a)} q${c*l*.55*u} ${-l*.18*u} ${c*l*u} ${-l*.75*u}" fill="none" stroke="#2b1b17" stroke-width="${1.5*u}" stroke-linecap="round"/>`}}
  // the light on the lower lip and the tip of the nose
  if(q.mouth==='line')over+=`<ellipse cx="${X(0)}" cy="${Y(q.my-2.6)}" rx="${q.mw*.36*u}" ry="${1.05*u}" fill="${d.lip[1]}" opacity=".9"/>`;over+=`<ellipse cx="${X(1.5)}" cy="${Y(q.ny+5.5)}" rx="${1.7*u}" ry="${2.3*u}" fill="#fff" opacity=".55"/>`;
  return s.replace('</defs>',`<radialGradient id="dsE"><stop offset="0" stop-color="${d.sh}" stop-opacity=".62"/><stop offset=".55" stop-color="${d.sh}" stop-opacity=".30"/><stop offset="1" stop-color="${d.sh}" stop-opacity="0"/></radialGradient></defs>${under}</g>`).replace('</svg>',over+'</g></svg>')}}
// hair and skirts trail a moment behind the dance: one damped spring per member, only worked out while she is on screen
function ds14Sway(P,dt){const U=P.dsU;if(!U||!P.g.visible||dt<=0)return;const g=P.g,b=P.b.position,c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y),x=g.position.x+b.x*c,z=g.position.z-b.x*s,y=g.position.y+b.y,r=g.rotation.y+P.head.rotation.y*.7+P.b.rotation.y,l=P.b.rotation.z,W=P.dsW||(P.dsW={x,y,z,r,l,o:[0,0,0],v:[0,0,0]});dt=Math.min(dt,.05);
 const e=1/dt,vx=(x-W.x)*e,vy=(y-W.y)*e,vz=(z-W.z)*e,vr=wrapA(r-W.r)*e,vl=(l-W.l)*e;W.x=x;W.y=y;W.z=z;W.r=r;W.l=l;if(Math.hypot(vx,vz)>9)return;
 const k=(v,m)=>Math.max(-m,Math.min(m,v)),T=[k(-(vx*c-vz*s)*.055+vr*.022+vl*.04,.11),k(-vy*.045,.07),k(-(vx*s+vz*c)*.045,.09)];
 for(let i=0;i<3;i++){W.v[i]+=((T[i]-W.o[i])*120-W.v[i]*11)*dt;W.o[i]+=W.v[i]*dt}
 U.uSwy.value.set(W.o[0],Math.max(-.02,W.o[1]*.8)+Math.abs(W.o[0])*.25,W.o[2]);U.uSwk.value.set(W.o[0]*.55,k(W.o[1]*.7,.04),W.o[2]*.45)}
// hooks into the new bodies: each time one of the four is put together or dressed, the look goes on; nothing of NB3 itself is changed
function ds14LookOn(){if(DS14.lk||typeof NB3==='undefined'||typeof NB3FACE==='undefined')return;DS14.lk=1;ds14Faces();const put=(k,v)=>{const m=/^star([0-3])_(near|far)$/.exec(k);if(m&&v&&v.G&&!v.ds14)try{if(!DS14.bn){DS14.bn={};v.ref.skeleton.bones.forEach((b,i)=>DS14.bn[b.name.replace('_1','')]=i)}ds14Style(v,+m[1],m[2]);v.ds14=1}catch(e){console.warn('ds14look',e)}return v};
 for(const k in NB3.packs)put(k,NB3.packs[k]);NB3.packs=new Proxy(NB3.packs,{set(t,k,v){t[k]=put(k,v);return true}})}
function ds14Look1(P,i){if(!DS14.lk)return;P.star=1;P.nb3g=ds14Gene(i);P.head.position.y-=.010;let v=null;Object.defineProperty(P,'nb3',{configurable:true,enumerable:true,get:()=>v,set:x=>{v=x;if(x)try{ds14Dress(P,x)}catch(e){console.warn('ds14dress',e)}}})}
function ds14Tag(P,d){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,84,g=>{g.clearRect(0,0,256,84);g.fillStyle=d.acc;g.beginPath();const r=36;g.moveTo(r+4,6);g.arcTo(252,6,252,78,r);g.arcTo(252,78,4,78,r);g.arcTo(4,78,4,6,r);g.arcTo(4,6,252,6,r);g.fill();g.fillStyle='#fff';g.font='700 42px "Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(d.mk+' '+d.name,128,44)}),transparent:true,depthWrite:false,fog:false,toneMapped:false}));
 s.scale.set(.62,.205,1);s.position.y=(P.hy||1.6)+.36;s.visible=false;s.renderOrder=5;P.g.add(s);P.dsT=s}
function ds14Stick(P,on){if(!P)return;if(on&&!P.dsS){const g=new THREE.Group(),h=new THREE.Mesh(new THREE.CylinderGeometry(.012,.014,.14,8),new THREE.MeshLambertMaterial({color:'#f4f1ea'})),b=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),new THREE.MeshBasicMaterial({color:'#ff8fb8'}));b.position.y=-.12;g.add(h,b);g.position.set(0,-.34,.02);ds14Arms(P)[1].el.add(g);P.dsS=g}if(P.dsS)P.dsS.visible=!!on}
function ds14Build(){if(DS14.mk>=DSM.length+DSX.length+1)return true;const i=DS14.mk++;
 if(i<DSM.length){const d=DSM[i],P=person(d.top,DSC,1,true,false,{v:d.v});P.age8='young';P.g.visible=false;scene.add(P.g);ds14Wear(P,d);ds14Pin(P,['#ff6f9f','#ffffff','#ff8a3c','#ffb8e6'][i],d);ds14Tag(P,d);P.ds14m=i;ds14LookOn();ds14Look1(P,i);DS14.M.push(P);return false}
 if(i<DSM.length+DSX.length){const d=DSX[i-DSM.length];if(COARSE&&i-DSM.length>=8)return false;const V=NC.V[d[0]],P=person(d[1],d[2],(V&&V.age==='child'?.8:.97)+rnd()*.05,/^f|^g/.test(d[0]),false,{v:d[0]});P.ag=V&&V.age||'young';P.age8=P.ag==='middle'?'adult':P.ag;P.g.visible=false;scene.add(P.g);P.ph=rnd()*6;DS14.X.push(P);return false}
 // set: a round pastel floor, two speakers, two tall banners that name the group, and petals for the chorus
 const grp=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 {const fl=new THREE.Mesh(new THREE.CircleGeometry(3.15,48),new THREE.MeshLambertMaterial({map:canvasTex(512,512,g=>{g.fillStyle='#c58397';g.fillRect(0,0,512,512);const F=(x,y,r,c)=>{g.fillStyle=c;for(let k=0;k<5;k++){const a=k/5*6.283-1.57;g.beginPath();g.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.52,r*.4,a,0,7);g.fill()}g.fillStyle='#ffd95e';g.beginPath();g.arc(x,y,r*.24,0,7);g.fill()};F(256,256,150,'#d59bae');for(let k=0;k<10;k++){const a=k/10*6.283;F(256+Math.cos(a)*208,256+Math.sin(a)*208,26,['#f2709c','#38bd94','#f7b531','#9478e4'][k%4])}g.lineWidth=10;g.strokeStyle='#f3dfe5';g.beginPath();g.arc(256,256,248,0,7);g.stroke()}),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));fl.rotation.x=-Math.PI/2;fl.position.y=.03;fl.receiveShadow=true;const h=new THREE.Group();h.add(fl);h.userData.s=9;grp.add(h)}
 for(const s of[-1,1]){const sp=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(.42,.7,.36),L('#25262b'));bx.position.y=.35;sp.add(bx);for(const[y,r]of[[.5,.1],[.24,.13]]){const cn=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.02,14),L('#55575e'));cn.rotation.x=Math.PI/2;cn.position.set(0,y,.185);sp.add(cn)}sp.userData.s=s;grp.add(sp)}
 const bt=canvasTex(320,768,g=>{const G=g.createLinearGradient(0,0,0,768);G.addColorStop(0,'#fff5f8');G.addColorStop(1,'#ffd3e0');g.fillStyle=G;g.fillRect(0,0,320,768);g.strokeStyle='#d0577a';g.lineWidth=10;g.strokeRect(12,12,296,744);g.fillStyle='#d0577a';g.textAlign='center';g.textBaseline='middle';g.font='800 122px "Noto Sans KR",sans-serif';['다','시','봄'].forEach((c,i)=>g.fillText(c,160,118+i*132));g.font='700 34px "Noto Sans KR",sans-serif';g.fillText('DASIBOM',160,482);g.fillStyle='#5a3b46';g.font='600 30px "Noto Sans KR",sans-serif';g.fillText('8년 만의',160,548);g.fillText('광장 버스킹',160,590);g.font='54px sans-serif';g.fillText('🌸🌱',160,656);g.fillText('☀️🦋',160,712)});
 for(const s of[-1,1]){const st=new THREE.Group();const f=new THREE.Mesh(new THREE.PlaneGeometry(.86,2.06),new THREE.MeshBasicMaterial({map:bt}));f.position.set(0,1.2,.02);const b=new THREE.Mesh(new THREE.PlaneGeometry(.86,2.06),L('#f3b9ca'));b.rotation.y=Math.PI;b.position.set(0,1.2,0);const q=new THREE.Mesh(new THREE.BoxGeometry(.9,.08,.3),L('#8f8a86'));q.position.y=.08;st.add(f,b,q);st.userData.s=s*2;grp.add(st)}
 {const n=COARSE?50:90,p=new Float32Array(n*3);DS14.pv=[];for(let i=0;i<n;i++){DS14.pv.push([rnd()*9-4.5,rnd()*4,rnd()*5-2,rnd()*6,.35+rnd()*.3]);p[i*3+1]=-9}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(ge,new THREE.PointsMaterial({color:'#ff9dbd',size:.11,transparent:true,depthWrite:false,opacity:.95,map:canvasTex(32,32,g=>{g.clearRect(0,0,32,32);g.fillStyle='#fff';g.beginPath();g.ellipse(16,16,14,8,.6,0,7);g.fill()}),alphaTest:.3}));m.frustumCulled=false;const h=new THREE.Group();h.add(m);h.userData.s=8;grp.add(h);DS14.pt=m}
 // the show lights: a ring on the floor that beats with the song, a pool of light and four soft beams in the members' colours at sunset (at night the festival has the plaza, so there is no show then), and two petal cannons at the loudspeakers. No real lamps: nothing around them has to be recompiled
 {const h=new THREE.Group(),A={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false},F={polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8};h.userData.s=10;
  const rad=(a,b)=>canvasTex(128,128,g=>{g.fillStyle='#000';g.fillRect(0,0,128,128);const r=g.createRadialGradient(64,64,a,64,64,64);r.addColorStop(0,'#000');r.addColorStop(.0001,b[0]);r.addColorStop(.55,b[1]);r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,128,128)});
  const mk=(R,map,y)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(R,40),new THREE.MeshBasicMaterial({...A,...F,map,opacity:0}));m.rotation.x=-Math.PI/2;m.position.y=y;m.visible=false;h.add(m);return m};
  const ring=canvasTex(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);for(const[r,w,a]of[[118,3,.95],[113,7,.35],[104,10,.14]]){g.lineWidth=w;g.strokeStyle=`rgba(255,255,255,${a})`;g.beginPath();g.arc(128,128,r,0,7);g.stroke()}});
  const X=DS14.fx={h,ring:mk(3.3,ring,.045),pool:mk(4.4,rad(0,['#ffe9d6','#7a5a62']),.04),beam:[],n:COARSE?70:150,p:[],on:0};
  const bg=new THREE.CylinderGeometry(.05,.62,5.2,18,1,true);bg.translate(0,-2.6,0);{const c=[],y=bg.attributes.position;for(let i=0;i<y.count;i++){const k=Math.pow(1+y.getY(i)/5.2,1.3)*.9;c.push(k,k,k)}bg.setAttribute('color',new THREE.Float32BufferAttribute(c,3))}
  ['#5fe0b0','#ff8fb8','#ffd060','#a98cff'].forEach((c,i)=>{const m=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({...A,color:c,vertexColors:true,side:THREE.DoubleSide,opacity:0}));m.position.set((i-1.5)*1.9,4.9,-1.6);m.visible=false;m.renderOrder=5;h.add(m);X.beam.push(m)});
  const ps=new Float32Array(X.n*3).fill(-9),cs=new Float32Array(X.n*3),k=new THREE.Color();for(let i=0;i<X.n;i++){k.set(['#ff86b2','#ffc2d8','#5fd3a6','#ffcb4d','#a58cf5','#ffffff'][i%6]);k.toArray(cs,i*3);X.p.push([0,-9,0,0,0,0,0])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(ps,3));g.setAttribute('color',new THREE.BufferAttribute(cs,3));X.pt=new THREE.Points(g,new THREE.PointsMaterial({size:.21,vertexColors:true,transparent:true,depthWrite:false,alphaTest:.3,map:DS14.pt.material.map}));X.pt.frustumCulled=false;X.pt.visible=false;h.add(X.pt);grp.add(h)}
 grp.visible=false;scene.add(grp);DS14.props=grp;return true}
function ds14Ready(){return DS14.mk>=DSM.length+DSX.length+1}
// --- the timetable. DSGAP seconds after a rite has ended the group says hello; they set out DSLEAD seconds before the end; who comes late still sees the show for DSWIN seconds
const DSGAP=10,DSLEAD=10,DSWIN=600;DS14.did=null;DS14.dn=0;
// the rite that is on now or ended last: k = which one, e = when it ends or ended on the show's clock. A rite somebody called (180 s) counts like one of the timetable
function ds14Rite(t){if(era!=='now')return null;const D=DS14;if(cerDemoT>=0){if(!D.dm||D.dm.over||cerDemoT<D.dmT-1)D.dm={k:'d'+(++D.dn),over:0};D.dmT=cerDemoT;D.dm.e=t+CDUR.o+CDUR.c+CDUR.x-cerDemoT;return D.dm}
 if(D.dm&&!D.dm.over){D.dm.over=1;D.dm.e=Math.min(D.dm.e,t)}let R=null;const{day}=kst(),s=kstSec();if(day!==1)for(const[m,,k]of CER2){const b=m*60+CDUR[k];if(s>=m*60&&s<b+DSWIN)R={k:day+'r'+m,e:t-(s-b)}}
 const M=D.dm&&t<D.dm.e+DSWIN?D.dm:null;return R&&(!M||R.e>M.e)?R:M}
// from 4 minutes before the first rite of the day to the end of the last one the show runs by the rites alone
function ds14Hours(){const{day}=kst(),s=kstSec(),z=CER2[CER2.length-1];return day!==1&&s>=CER2[0][0]*60-240&&s<z[0]*60+CDUR[z[2]]}
{const _ct=cerText;cerText=function(){let r=_ct();if(!DS14.on||era!=='now')return r;r+=' '+TC("'다시봄' 공연은 의식이 끝나고 10초 뒤, 숭례문에서 떨어진 잔디광장 끝에서 열려요.");const{day}=kst(),s=kstSec(),c=day!==1&&CER2.find(([m,,k])=>m*60+CDUR[k]+DSGAP>s);if(c){const q=Math.round((c[0]*60+CDUR[c[2]]+DSGAP)/60);r+=' '+TCF('다음 공연은 {0}쯤이에요.',Math.floor(q/60)+':'+String(q%60).padStart(2,'0'))}return r}}
function ds14OK(r,w){return DS14.on&&era==='now'&&player&&!FEST.on&&(w||!(WX8&&WX8.rain))&&(r||!cerAct)&&!tour&&!drive&&!ride&&!window.__in&&!(typeof AT9!=='undefined'&&AT9.on)}
// --- the song (round 3: 136 bpm, driving bass, pumping stabs, builds and a key change): drums, bass, chord stabs and lead per scheduling call, all on the performance bus
const DSB=60/136,DSBAR=DSB*4,DSN=24;// 8 bars verse, 8 bars chorus, 8 bars chorus again a whole tone higher
const DSCH={D:[50,[62,66,69]],A:[45,[61,64,69]],Bm:[47,[62,66,71]],G:[43,[62,67,71]],Fm:[42,[61,66,69]],B:[47,[63,66,71]]};
const DSPROG=['D','A','Bm','G','D','A','Bm','G','G','A','Fm','Bm','G','A','D','D'];
const DSMEL=[[[74,1],[74,.5],[76,.5],[78,1],[76,1]],[[73,1.5],[71,.5],[69,2]],[[71,1],[73,.5],[74,.5],[76,1],[74,1]],[[73,1],[71,1],[69,2]],
 [[74,.5],[74,.5],[76,.5],[78,.5],[81,1],[78,1]],[[76,1],[78,.5],[76,.5],[73,2]],[[71,1],[73,1],[74,1],[76,1]],[[78,3],[0,1]],
 [[81,1.5],[78,.5],[81,1],[83,1]],[[81,1],[78,1],[76,2]],[[78,1.5],[76,.5],[78,1],[81,1]],[[78,1],[74,1],[71,2]],
 [[81,1.5],[78,.5],[81,1],[83,1]],[[85,1],[83,1],[81,2]],[[78,1],[81,1],[83,1],[81,.5],[78,.5]],[[74,4]]];
function ds14Tone(G,type,f,t0,d,g,lp,f2){const o=AC.createOscillator(),e=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d*.9);e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(g,t0+.008);e.gain.exponentialRampToValueAtTime(.001,t0+d);let n=o;if(lp){const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.value=lp;o.connect(b);n=b}n.connect(e);e.connect(G);o.start(t0);o.stop(t0+d+.05)}
function ds14Noise(G,t0,d,g,type,f){const s=AC.createBufferSource();s.buffer=AC._hb||(AC._hb=noiseBuf('white'));const b=AC.createBiquadFilter();b.type=type;b.frequency.value=f;const e=AC.createGain();e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(g,t0+.003);e.gain.exponentialRampToValueAtTime(.001,t0+d);s.connect(b);b.connect(e);e.connect(G);s.start(t0,Math.random()*1.5);s.stop(t0+d+.02)}
const DSTURN=[[71,.5],[73,.5],[75,.5],[78,.5],[80,.5],[81,.5],[83,1]];
function ds14Bar(x,z,bar,t0){const O=e9Out(x,z,.9,0,1);if(!O)return;const G=AC.createDynamicsCompressor(),mk=AC.createGain();G.threshold.value=-15;G.ratio.value=5;G.attack.value=.003;G.release.value=.12;mk.gain.value=1.05;G.connect(mk);mk.connect(O);const k=bar<16?bar:bar-8,turn=bar===15,last=bar===DSN-1,C=DSCH[turn?'B':DSPROG[k]],ch=bar>=8,c2=bar>=16,tr=c2?2:0,up=bar===7||turn,F=n=>mtof(n+tr);
 // everything but the drums ducks on each beat: the pump that makes it bounce
 const M=AC.createGain();M.connect(G);M.gain.setValueAtTime(1,t0);if(!last)for(let b=0;b<4;b++){const tb=t0+b*DSB;M.gain.setValueAtTime(ch?.42:.62,tb);M.gain.linearRampToValueAtTime(1,tb+DSB*.55)}
 for(let b=0;b<4;b++){const tb=t0+b*DSB;if(last&&b>0)break;
  if(!(up&&b===3)){ds14Tone(G,'sine',165,tb,.26,ch?.58:.5,0,44);ds14Noise(G,tb,.018,.2,'highpass',2500)}
  if(b%2&&!last){ds14Noise(G,tb,.15,.42,'bandpass',1500);ds14Noise(G,tb+.012,.1,.22,'highpass',2600)}
  if(!last){ds14Noise(G,tb+DSB*.5,.11,ch?.2:.13,'highpass',8000);if(ch)for(const h of[.25,.75])ds14Noise(G,tb+h*DSB,.035,.09,'highpass',9500)}
  // bass: octave bounce in the verse, a gallop in the chorus
  if(last)ds14Tone(M,'sawtooth',F(C[0]),tb,DSBAR*.8,.22,600);else for(const[h,o,d]of ch?[[0,0,.4],[.5,12,.2],[.75,0,.22]]:[[0,0,.4],[.5,12,.36]])ds14Tone(M,'sawtooth',F(C[0]+o),tb+h*DSB,DSB*d,ch?.23:.17,ch?900:560)}
 // chords: syncopated bright stabs, wider in the chorus
 if(last)for(const m of C[1]){ds14Tone(G,'triangle',F(m),t0,DSBAR*1.2,.12,3200);ds14Tone(G,'sawtooth',F(m),t0,DSBAR*.7,.035,2600)}
 else for(const h of ch?[0,.75,1.5,2.5,3.25]:[.5,1.5,2.5,3.5])for(const m of C[1]){ds14Tone(M,'sawtooth',F(m)*1.004,t0+h*DSB,DSB*.42,ch?.055:.03,ch?3800:2200);if(ch&&!COARSE)ds14Tone(M,'sawtooth',F(m)*.996,t0+h*DSB,DSB*.42,.055,3800)}
 // a sparkling run on top the second time round
 if(c2&&!last)for(let q=0;q<8;q++)ds14Tone(M,'triangle',F(C[1][[0,1,2,1][q%4]]+12+(q>3?12:0)),t0+q*DSB*.5,DSB*.4,.045,0);
 // build before each chorus: snare roll and a rising sweep; a crash and a shout when it lands
 if(up)for(let q=0;q<16;q++)if(q>7||q%2===0)ds14Noise(G,t0+q*DSB*.25,.06,.08+.016*q,'bandpass',1500+60*q);
 if(up){const n=AC.createBufferSource();n.buffer=AC._hb||(AC._hb=noiseBuf('white'));n.loop=true;const b=AC.createBiquadFilter();b.type='bandpass';b.Q.value=1.2;b.frequency.setValueAtTime(500,t0);b.frequency.exponentialRampToValueAtTime(7500,t0+DSBAR);const e=AC.createGain();e.gain.setValueAtTime(.001,t0);e.gain.exponentialRampToValueAtTime(.16,t0+DSBAR*.96);e.gain.linearRampToValueAtTime(0,t0+DSBAR);n.connect(b);b.connect(e);e.connect(G);n.start(t0);n.stop(t0+DSBAR+.02)}
 if(bar===0||bar===8||bar===16||last)ds14Noise(G,t0,1.5,.16,'highpass',5200);
 
 let tm=t0;for(const[m,d]of turn?DSTURN:DSMEL[k]){if(m){ds14Tone(G,'square',F(m),tm,d*DSB*.9,ch?.125:.09,ch?3800:2800);ds14Tone(G,'triangle',F(m+12),tm,d*DSB*.8,c2?.06:.04,0)}tm+=d*DSB}}
// --- the recorded song (the music team's third version): one file with voices, one with the band only. The show clock follows the recording,
// so steps, words and beat stay together; the sound made on the spot above is only a stand-in until the file has loaded
const DSF={sing:'vox/dasibom3_sing.mp3',inst:'vox/dasibom3_inst.mp3'},
 // sung lines: from, to (seconds), who sings (null = all four), text, then where each word starts and how many syllables it has
 DSL=[[0,3.72,0,'긴 겨울을 지나서',[0,1,.9,3,1.86,3]],[3.72,6.9,1,'이 문 앞에 섰어',[3.72,1,4.08,1,4.44,2,5.22,2]],[6.9,10.74,2,'한 걸음 또 한 걸음',[6.9,1,7.32,2,7.98,1,8.64,1,9.1,2]],[10.74,13.9,3,'발끝이 가벼워',[10.74,3,12,3]],
  [14.02,17.5,null,'다시 봄, 다시 봄',[14.02,2,14.48,1,15.18,2,15.5,1]],[17.56,21,null,'너를 다시 봄',[17.56,2,18.06,2,18.7,1]],[21.1,24.9,null,'다시 봄, 다시 봄',[21.1,2,21.54,1,22.26,2,23.06,1]],[25.06,28.3,null,'꽃이 피는 봄',[25.06,2,25.98,2,26.7,1]],
  [28.42,31.7,null,'손을 잡고 달려가',[28.42,2,29.66,2,30.5,3]],[31.82,35.1,null,'이 거리를 깨워',[31.82,1,32.32,3,33.44,2]],[35.18,38.6,null,'다시 봄, 다시 봄',[35.18,2,35.84,1,36.58,2,37.26,1]],[39.1,42.2,null,'우리 다시 봄',[39.1,1,39.26,2,40.78,1]]];
DS14.sb={};try{DS14.ver=localStorage.getItem('ndm-ds14song')==='inst'?'inst':'sing'}catch(e){DS14.ver='sing'}
function ds14Load(k){if(!AC||DS14.sb[k])return;const o=DS14.sb[k]={};fetch(DSF[k]).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((y,n)=>AC.decodeAudioData(b,y,n))).then(b=>{o.buf=b}).catch(e=>{console.warn('ds14 song',k,e);setTimeout(()=>{if(DS14.sb[k]===o)delete DS14.sb[k]},15000)})}
function ds14Hush(f){const N=DS14.sn;if(!N)return;DS14.sn=null;try{N.g.gain.cancelScheduledValues(AC.currentTime);N.g.gain.setTargetAtTime(0,AC.currentTime,f/4);N.s.stop(AC.currentTime+f*1.5)}catch(e){}}
function ds14Play(k,u,G){const s=AC.createBufferSource(),g=AC.createGain(),p=AC.createStereoPanner?AC.createStereoPanner():null,at=AC.currentTime+.04+Math.max(0,-u),off=Math.max(0,u+.04);s.buffer=DS14.sb[k].buf;if(off>=s.buffer.duration)return;g.gain.value=0;s.connect(g);if(p){g.connect(p);p.connect(e9PerfBus())}else g.connect(e9PerfBus());s.start(at,off);DS14.sn={k,s,g,p,t0:at-off,lat:Math.max(0,Math.min(.35,AC.outputLatency||0)),new:1};ds14Near(G)}
// loudness and side follow the player, as for the other performances
function ds14Near(G){const N=DS14.sn,x=G.x-pos.x,z=G.z-pos.z,d=Math.hypot(x,z),f=d<10?1:Math.pow(Math.max(0,1-(d-10)/30),1.6),n=AC.currentTime;if(N.new){N.new=0;N.g.gain.setValueAtTime(0,n);N.g.gain.linearRampToValueAtTime(.62*f,n+.03);N.w=n+.05}else if(n>N.w)N.g.gain.setTargetAtTime(.62*f,n,.1);if(N.p){const w=new THREE.Vector3();camera.getWorldDirection(w);const a=G.x-camera.position.x,b=G.z-camera.position.z,l=Math.hypot(a,b)||1;N.p.pan.setTargetAtTime(Math.max(-.6,Math.min(.6,(a*-w.z+b*w.x)/l))*Math.min(1,d/6)*.6,n,.1)}}
// every frame: load early, start on the first beat, keep the show clock on the recording, stop when the show stops
function ds14Song(S,t,dt){if(!S||S.ph===5||S.ph<2){ds14Hush(.6);if(S&&S.ph<2){ds14Load(DS14.ver);if(S.ph===1&&t-S.tp>4.8&&Math.hypot(S.G.x-pos.x,S.G.z-pos.z)<20)ds14Duck(0)}else if(S&&!S.un){S.un=1;e9Duck(1)}return}if(!AC||DS14.manual&&!DS14.aud)return;if(S.ph!==2){if(DS14.sn)ds14Near(S.G);return}
 const u=t-S.tp,b=(DS14.sb[DS14.ver]||{}).buf;if(!b)ds14Load(DS14.ver);if(AC.state!=='running'||u<-.3)return;let N=DS14.sn;
 if(b&&u<DSN*DSBAR-.5&&(N?N.k!==DS14.ver:!S.synth||u%DSBAR<.12)){ds14Hush(.12);ds14Play(DS14.ver,u,S.G);return}
 if(!N)return;const e=u-(AC.currentTime-N.t0-N.lat);if(Math.abs(e)>.3){if(u<DSN*DSBAR-.5){const k=N.k;ds14Hush(.08);ds14Play(k,u,S.G)}}else S.tp+=e*Math.min(1,dt*4);if(DS14.sn)ds14Near(S.G)}
function ds14Duck(k){k=Math.max(0,Math.min(1,k));if(Math.abs(k-E9P.duck)<.02)return;E9P.duck=k;if(AC&&bgmG)bgmG.gain.setTargetAtTime(SND.bgm?.09*SND.vol*k:0,AC.currentTime,.4)}
function ds14Line(u){return DSL.find(l=>u>=l[0]&&u<l[1])}
// how far the mouth is open at song time u: once per syllable, held a little on the last one of a line
function ds14Open(l,u){const w=l[4];let i=0;while(i+2<w.length&&u>=w[i+2])i+=2;const a=w[i],e=i+2<w.length?w[i+2]:l[1],n=w[i+1],d=Math.min((e-a)/n,.42),q=(u-a)/d,k=Math.floor(q);if(q>=n)return i+2<w.length?0:Math.max(0,.75*(1-(q-n)*d/1.1));return .35+.65*Math.sin(Math.PI*(q-k))}
function ds14Mouth(P,k){const m=P.head.userData.mouth;if(!m)return;m.visible=k>.06;if(m.visible)m.scale.set(.75+.25*k,.18+.8*k,1)}
function ds14Claps(x,z,n,dur){const G=e9Out(x,z,.7,0,1);if(!G)return;const t0=AC.currentTime+.05;for(let i=0;i<n;i++){let t=t0+Math.random()*.3;while(t<t0+dur){e9Clap(t,G);t+=.24+Math.random()*.12}}}
// --- moves. The steps are our own (light pop steps: bounces, hops, heel flicks, turns); the direction bar by bar is the music team's (music/dasibom-choreo-v1), with the hook '봄 톡톡' in bars 8 9 12 13 20 21.
// A move writes one pose q for the beat b (0..4) of its bar; sides are 0 = left, 1 = right, and every 'out' value points away from the body on either side:
// arm s at s*4: forward, out, elbow bend, elbow out; leg s at 8+s*3: thigh forward, out, knee; 14 lean forward, 15 lean to the right, 16 turn, 17-19 head down / left / right tilt, 20 hips to the left (m), 21 height of the hop (m)
function ds14Arms(P){return P.nc?[P.arms[1],P.arms[0]]:P.arms}
const DSU={
 sm:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},
 pop:x=>x<=0?0:1-Math.exp(-6.5*x)*Math.cos(8*x),// snaps past the mark a little and settles
 arc:x=>x<=0||x>=1?0:Math.sin(Math.PI*x),
 up:b=>Math.abs(Math.sin(Math.PI*b)),// down on the beat, up between beats
 new:()=>{const q=new Float32Array(22);q[2]=q[6]=.2;return q},
 arm(q,s,f,o,e,z){const i=s*4;q[i]=f;q[i+1]=o;q[i+2]=e||0;q[i+3]=z||0},
 arms(q,f,o,e,z){DSU.arm(q,0,f,o,e,z);DSU.arm(q,1,f,o,e,z)},
 leg(q,s,f,o,k){const i=8+s*3;q[i]=f;q[i+1]=o;q[i+2]=k},
 sit(q,d,w){DSU.leg(q,0,d,w||.05,2*d);DSU.leg(q,1,d,w||.05,2*d)},// both knees bent, feet flat
 mix(a,b,k){for(let i=0;i<22;i++)a[i]+=(b[i]-a[i])*k;return a},
 flip(q){const r=q.slice();for(let i=0;i<4;i++){r[i]=q[4+i];r[4+i]=q[i]}for(let i=0;i<3;i++){r[8+i]=q[11+i];r[11+i]=q[8+i]}for(const i of[15,16,18,19,20])r[i]=-q[i];return r},
 bob(q,b,h,w){const u=DSU.up(b);DSU.sit(q,.3*(1-u),w);q[21]=(h||0)*u},
 heel(q,b,h){// light run on the spot: one heel flicks up behind on every beat
  const s=Math.floor(b)%2,x=b%1,k=DSU.arc(x);DSU.leg(q,s,-.12*k,.05,1.75*k);DSU.leg(q,1-s,.16*(1-k),.04,.32*(1-k));q[21]=(h||.07)*k;q[19]=(s?1:-1)*.1*k},
 roll(q,b){const r=b*Math.PI*2;DSU.arm(q,0,1.05+.32*Math.sin(r),-.12,1.35+.25*Math.cos(r));DSU.arm(q,1,1.05-.32*Math.sin(r),-.12,1.35-.25*Math.cos(r))},
 chin(q,k){DSU.arms(q,.78*k,-.2*k,2.3*k)}};
// the order along the line (새싹 벚 햇살 나비), the order from front to back in the flower (햇살 새싹 벚 나비), and each one's place on the running ring at bar B
const DSRK=[1,0,2,3],DSFK=[2,1,0,3],DSRA=(i,B)=>[0,-Math.PI/2,Math.PI,Math.PI/2][i]+Math.PI*2*DSU.sm((B-15.95)/1.6);
const DSV={
 cold(b,i){// '긴 겨울': huddled up, rubbing arms, small quick shivers from knee to knee
  const q=DSU.new(),w=Math.sin(Math.PI*2*b),v=Math.sin(Math.PI*b);DSU.arms(q,.55,-.26,1.62+.12*w);DSU.sit(q,.4+.05*w,.02);q[14]=.1;q[17]=.18-.1*DSU.sm(b-3);q[19]=.12*v;q[15]=.035*v;q[20]=.03*v;return q},
 wake(b,i){// '지나서': one after another they jump out of the cold with open arms, then keep bouncing and clapping
  const x=b-i*.5;if(x<0)return DSV.cold(b+4,i);const q=DSU.new();if(x<1.1){const k=DSU.pop(x);DSU.arms(q,.1,2.25*k,0,.3*k);DSU.leg(q,0,.05,.3*DSU.arc(x),.1);DSU.leg(q,1,.05,.3*DSU.arc(x),.1);q[21]=.24*DSU.arc(x/.95);q[17]=-.2*k;return q}
  DSU.bob(q,b,.06,.1);const c=DSU.up(b+.5);DSU.arms(q,1.05,-.34+.5*c,1.25);q[19]=.13*Math.sin(Math.PI*b);q[15]=.05*Math.sin(Math.PI*b);return q},
 skip(b){// '이 문 앞에': gallop two beats to one side, two beats back, the leading arm swinging up
  const q=DSU.new(),x=b%2,t=x*2,u=DSU.up(t),R=DSU.sm(x*4);DSU.leg(q,1,.1,.06+.26*u,.2);DSU.leg(q,0,.1,.04+.1*(1-u),.2+.5*u);q[21]=.09*u;DSU.arm(q,1,.15,.5+1.75*R,0,.35);DSU.arm(q,0,.1,.62,.2,-1.5);q[15]=.1*R;q[19]=.14*R;q[18]=-.25*R;return b<2?q:DSU.flip(q)},
 peek(b,i){// '이 문 앞에': one after another they lean out sideways to look, a hand over the eyes, and spring back up
  const x=b-i*.5,q=DSU.new(),k=DSU.pop(x*1.1)*(1-DSU.sm((x-1.35)*3)),h=x>1.5?DSU.arc((x-1.5)/.8):0;DSU.bob(q,b,.05,.05);DSU.arm(q,1,1.0*k,.35*k+.2,2.15*k+.2);DSU.arm(q,0,-.05,.62,0,-1.55);q[15]=.2*k;q[20]=-.05*k;q[19]=.28*k;q[18]=-.2*k;q[14]=.06*k;q[21]+=.13*h;if(k>.2)DSU.leg(q,0,.02,.02+.16*k,.75*k);return q},
 knock(b){// '섰어': two quick knocks, the gate is pushed open with both hands, then a hop with the hands to the cheeks
  const q=DSU.new();if(b<2){const n=b<1.5?Math.abs(Math.sin(Math.PI*2*b)):0;DSU.arm(q,1,1.25,.08,1.0+.75*(1-n));DSU.arm(q,0,-.1,.62,.2,-1.5);DSU.sit(q,.16+.06*n,.08);q[14]=.13;q[16]=.35;q[18]=-.2;q[19]=b>1.4?.22:.04;return q}
  const x=b-2;if(x<1){const k=DSU.pop(x*1.2);DSU.arms(q,1.35,.05+.75*k,1.7*(1-Math.min(1,k)));DSU.sit(q,.2,.08);q[14]=.1;q[21]=.05*DSU.arc(x);return q}
  const y=x-1,k=DSU.pop(y*1.2);DSU.arms(q,.25*k,.28*k,0,2.78*k);DSU.leg(q,0,0,.05,.8*DSU.arc(y));DSU.leg(q,1,0,.05,.8*DSU.arc(y));q[21]=.2*DSU.arc(y);q[19]=.16*k;q[17]=-.05;return q},
 cut1(b){// group cut: a hand on the shoulder, the other arm thrown out, hips the other way; a hop into it and a pulse on the second beat
  const q=DSU.new(),x=b%2,k=DSU.pop(x),p=x>1?DSU.arc((x-1)*1.6):0;DSU.arm(q,0,.3*k,.95*k,0,2.85*Math.min(1,k));DSU.arm(q,1,.18*k,(1.12+.22*p)*k,.12);const d=.2-.12*p;DSU.leg(q,0,d,.17,2*d);DSU.leg(q,1,d,.17,2*d);q[15]=-.12*k;q[20]=.055*k;q[18]=-.5*k;q[19]=.08*p;q[21]=.13*DSU.arc(x/.55)+.04*p;return b<2?q:DSU.flip(q)},
 steps(b){// '한 걸음 또 한 걸음': four proud steps, a quarter turn on each, all the way round, the other arm punching up
  const n=Math.floor(b),x=b-n,s=n%2,k=DSU.arc(x),q=DSU.new();DSU.leg(q,s,.62*k,.04,1.25*k);DSU.leg(q,1-s,.1*(1-k),.04,.2*(1-k));q[21]=.07*k;const w=(s?1:-1)*k,o=DSU.pop(x*1.3);DSU.arm(q,1-s,.1,.62+1.85*o,.5*(1-Math.min(1,o)),0);DSU.arm(q,s,-.05,.62,0,-1.55);q[16]=(n+DSU.sm(x*1.7))*Math.PI/2;q[17]=-.06;q[19]=.08*w;return q},
 toes(b){// '발끝이 가벼워': heel flicks, hands held out low like a little bird
  const q=DSU.new(),w=Math.sin(Math.PI*b),u=DSU.up(b);DSU.heel(q,b,.09);DSU.arm(q,0,-.05,.5+.22*u,.1,.55);DSU.arm(q,1,-.05,.5+.22*u,.1,.55);q[15]=.05*w;q[17]=-.05;return q},
 build(b){// into a chorus: arms rolling through one whole turn, a dip that is held for a moment, then a jump that lands on the first beat
  const q=DSU.new();if(b<2.3){DSU.roll(q,b);DSU.sit(q,.1+.22*DSU.up(b+.5),.08);q[21]=.07*DSU.up(b);q[16]=Math.PI*2*DSU.sm(b/2.2);q[19]=.1*Math.sin(Math.PI*b);return q}
  if(b<3.35){DSU.arms(q,-.7,.3,.1);DSU.sit(q,.6,.08);q[14]=.22;q[17]=-.12;return q}
  const x=(b-3.35)/.65,k=DSU.pop(x*.8);DSU.arms(q,.05,2.45*k,0,.1);for(let s=0;s<2;s++)DSU.leg(q,s,-.1,.08+.08*DSU.arc(x),.7*DSU.arc(x));q[21]=.27*DSU.arc(x);q[17]=-.2;return q},
 tok(b,i,big,sw){// the hook '봄 톡톡', one bar: hop left with the fists under the chin ('다시'), hop right and the hands open beside the face ('봄'), gather low ('다시'), jump up into a V ('봄')
  const q=DSU.new(),n=Math.floor(b),x=b-n,k=DSU.pop(x*1.15),m=Math.min(1,k),h=DSU.arc(x/.62),g=big?1.25:1;
  if(n===0){DSU.chin(q,m);DSU.leg(q,0,.12,.05,.24);DSU.leg(q,1,0,.06,.24+.95*h);q[21]=.11*g*h;q[15]=-.08*k;q[19]=-.2*k;q[17]=.04}
  else if(n===1){DSU.arms(q,.62,.62*m,1.95-.25*k,.25);DSU.leg(q,1,.12,.05,.24);DSU.leg(q,0,0,.06,.24+.95*h);q[21]=.11*g*h;q[15]=.08*k;q[19]=.2*k;q[17]=-.08*k}
  else if(n===2){DSU.arms(q,.85,-.3,1.75);DSU.sit(q,.44*m,.04);q[14]=.1*m;q[17]=.1;q[21]=0}
  else{const y=DSU.arc(x/.9);DSU.arms(q,.08,2.45*k,0,.12*k);for(let s=0;s<2;s++)DSU.leg(q,s,-.06,.06+.14*y,.55*y);q[21]=.23*g*y;q[17]=-.18*k;q[19]=.06;if(big&&sw)q[16]=Math.PI*2*DSU.sm(x/.95)}
  return sw?DSU.flip(q):q},
 tok2(b,i,big){return DSV.tok(b,i,big,1)},
 you(b){// '너를': point at the people in front with a hop, one hand on the hip; the other side on the next two beats
  const q=DSU.new(),x=b%2,k=DSU.pop(x),p=x>1?DSU.arc((x-1)*1.5):0;DSU.arm(q,1,(1.62-.3*p)*k,.3,.9*(1-Math.min(1,k))+.8*p);DSU.arm(q,0,-.05,.62*k,0,-1.55*k);const d=.17-.1*p;DSU.leg(q,0,d,.06,2*d);DSU.leg(q,1,d+.12*k,.1,2*d);q[21]=.15*DSU.arc(x/.6)+.05*p;q[15]=.07*k;q[16]=.22*k;q[19]=.16*k;q[18]=-.2*k;return b<2?q:DSU.flip(q)},
 spin2(b,i){// a beat of the cut, a dip, then two whole turns with the arms winding up from low to high, one after another down the line
  const x0=b-DSRK[i]*.1;if(x0<1.15)return DSV.cut1(Math.max(0,x0));const q=DSU.new();if(x0<1.6){DSU.arm(q,0,.2,1.0,.2);DSU.arm(q,1,1.0,-.15,.8);DSU.sit(q,.5,.1);q[14]=.08;q[16]=-.45;return q}
  const x=(x0-1.6)/1.7,k=DSU.sm(x),h=DSU.arc(x);if(x<1){DSU.arm(q,0,.12,.95+1.75*k,.1,.1);DSU.arm(q,1,.12,.95+1.75*k,.1,.1);DSU.leg(q,0,.62*Math.min(1,2.2*h),.12,1.5*Math.min(1,2.2*h));DSU.leg(q,1,0,.03,.06);q[21]=.05*Math.min(1,2*h);q[16]=-.45+(Math.PI*4+.45)*k;q[17]=-.1;return q}
  DSU.arm(q,0,.1,2.25,0,.2);DSU.arm(q,1,.1,1.2,0,.1);DSU.sit(q,.26,.16);q[15]=-.1;q[19]=-.14;q[17]=-.12;return q},
 sweep(b){// '발끝이 가벼워': a pointed toe drawn out to the side while both arms paint a big circle, then the other side
  const x=b%2,w=DSU.sm(x/.85),v=DSU.sm((x-1.05)/.8),k=w*(1-v),q=DSU.new();DSU.arms(q,.85*(1-w)+.08,.12+2.55*k+.75*v*(1-DSU.sm((x-1.6)/.4)),.3*(1-k));DSU.leg(q,0,.05,.05+.5*k,.03);const d=.34*k+.08;DSU.leg(q,1,d,.05,2*d);q[21]=.11*DSU.arc((x-1.05)/.8);q[15]=-.16*k;q[20]=-.07*k;q[19]=.2*k;q[17]=-.14*k;return b<2?q:DSU.flip(q)},
 fan(b,i){// '꽃이 피는': one behind another, their arms open at four heights and make one big flower, which then waves
  const k=DSFK[i],q=DSU.new(),x=b-1.0-.13*k,sit=[.95,.6,.45,0][k];if(x<0){const e=DSU.sm(b/.6);DSU.arms(q,.95*e,-.22*e,1.9*e);DSU.leg(q,Math.floor(b*2)%2,.3*(1-e),.05,.7*(1-e)+.8*e);DSU.leg(q,1-Math.floor(b*2)%2,.4*e,.05,.8*e);q[17]=.14*e;q[14]=.08*e;return q}
  const o=DSU.pop(x*.9),w=Math.sin(Math.PI*(b-2)+k*.75)*DSU.sm((b-2)/.4),a=[1.3,1.72,2.15,2.6][k];DSU.arm(q,0,.12,a*o+.2*w,.04,.05);DSU.arm(q,1,.12,a*o-.2*w,.04,.05);DSU.sit(q,sit,.1);q[15]=-.09*w;q[19]=-.12*w;q[17]=-.08;return q},
 burst(b,i){// the flower bursts: everyone flies out of it in a star jump, turning, claps twice up high, a held dip and a jump into the last chorus
  const q=DSU.new();if(b<.25){DSU.arms(q,.5,.1,1.4);DSU.sit(q,.62,.06);q[14]=.18;return q}
  if(b<1.45){const x=(b-.25)/1.05,h=DSU.arc(x),k=DSU.pop(x*1.5);DSU.arms(q,.08,2.2*k,0,.06);DSU.leg(q,0,.04,.06+.44*h,.12+.1*h);DSU.leg(q,1,.04,.06+.44*h,.12+.1*h);q[21]=.34*h;q[17]=-.18*k;q[16]=(DSRK[i]<2?-1:1)*Math.PI*2*DSU.sm(x);if(x>1)DSU.sit(q,.3,.14);return q}
  if(b<2.4){const x=(b-1.45)/.475%1,k=DSU.arc(x);DSU.arms(q,.12,2.85-.6*k,0,.42-.2*k);DSU.sit(q,.2*(1-k),.1);q[21]=.1*k;return q}return DSV.build(b)},
 ring(b,i,big,sw){// '손을 잡고 달려가': hand in hand they run round in a ring, as in ganggangsullae; in the second bar the joined hands go up, and the ring flies apart
  const B=16+(sw?1:0)+b/4,q=DSU.new(),up=DSU.sm((B-16.9)/.3),a=DSRA(i,B),out=DSU.sm((B-17.55)/.2);DSU.heel(q,b*1.0,.08);q[14]=.1;
  DSU.arm(q,0,.7-.6*up,1.29+.85*up,.05,.05);DSU.arm(q,1,1.36+1.0*up,.17+.05*up,.08);q[16]=wrapA(a+Math.PI/2+.96);q[17]=-.06;
  if(B>17.4){const x=(B-17.4)/.6;if(x<.22){DSU.sit(q,.5,.06);DSU.arms(q,.6,.5,.6)}else{const h=DSU.arc((x-.22)/.78),k=DSU.pop((x-.22)*2);DSU.arms(q,.08,2.35*k,0,.1);DSU.leg(q,0,.04,.08+.3*h,.1+.5*h);DSU.leg(q,1,.04,.08+.3*h,.1+.5*h);q[21]=.3*h}q[14]=0;q[16]=wrapA(a+Math.PI/2+.96)*(1-out)+0;}return q},
 ring2(b,i){return DSV.ring(b,i,1,1)},
 wavel(b,i){// '깨워': two beats of the swinging cut, then a wave runs through the line: down, up with a clap over the head, and on to the next one, there and back
  if(b<1.9)return DSV.cut3(b);const q=DSU.new(),r=DSRK[i],y=b-1.95,f=x=>x<=0||x>=1?0:DSU.arc(x),h=Math.max(f((y-r*.2)/.75),f((y-1.0-(3-r)*.2)/.75)),d=1-h;DSU.arms(q,.14+.5*d*.6,.5+2.4*h,.9*d,.4*h);DSU.sit(q,.34*d+.02,.1);q[21]=.24*h;q[17]=.05-.2*h;q[19]=.1*(r-1.5)*d*.6;return q},
 flower(b,i){// '꽃이 피는': one bud after another opens, and the open ones sway
  const x=b-.15-i*.62,q=DSU.new();if(x<0){DSU.chin(q,1);DSU.sit(q,.55-.04*DSU.up(b),.03);q[17]=.16;q[14]=.06;return q}
  const k=DSU.pop(x),w=Math.sin(Math.PI*b);DSU.arm(q,0,.1,2.12*k+.16*w,0,.4*k);DSU.arm(q,1,.1,2.12*k-.16*w,0,.4*k);DSU.bob(q,b,.05,.1);q[21]+=.2*DSU.arc(x/.8);q[15]=-.05*w;q[17]=-.12;q[19]=-.1*w;return q},
 jacks(b){// the open flower spreads outwards in three springs, clapping over the head; a held dip, and a jump into the last chorus
  const q=DSU.new();if(b<2){const x=b%1,k=DSU.arc(x);DSU.arms(q,.08,.3+2.35*k,0,.35*k);DSU.leg(q,0,.12*(1-k),.04+.3*k,.24*(1-k));DSU.leg(q,1,.12*(1-k),.04+.3*k,.24*(1-k));q[21]=.16*k;q[17]=-.1*k;return q}
  if(b<3){const x=b-2,k=DSU.arc(x);DSU.arms(q,.1,1.45+.5*k,.1,.1);DSU.sit(q,.18*(1-k),.1);q[21]=.12*k;return q}return DSV.build(Math.max(2.4,b))},
 cut2(b){// group cut, short: low and wide, hips on every beat; it breaks into a jump with a fist in the air
  const q=DSU.new();if(b<2.7){const w=Math.sin(Math.PI*b),u=DSU.up(b);DSU.sit(q,.3-.07*u,.2);DSU.arm(q,0,-.18,.8,.3,-1.4);DSU.arm(q,1,.85,.18,1.05-.4*u);q[15]=-.1*w;q[20]=.065*w;q[19]=-.13*w;q[21]=.03*u;return q}
  const x=(b-2.7)/1.1,h=DSU.arc(x);DSU.arm(q,1,.1,2.75*DSU.pop(x*1.3),0,-.1);DSU.arm(q,0,-.05,.62,0,-1.55);DSU.leg(q,0,.05,.1,1.35*h);DSU.leg(q,1,.05,.08,.35*h);q[21]=.25*h;q[17]=-.15;q[15]=-.06;if(x>1)DSU.sit(q,.18,.08);return q},
 cut3(b){// group cut: both arms up and bent, swinging with the hips, now with a spring on every beat
  const q=DSU.new(),w=Math.sin(Math.PI*b),u=DSU.up(b);DSU.arm(q,0,.1,1.8+.34*w,0,1.0-.25*w);DSU.arm(q,1,.1,1.8-.34*w,0,1.0+.25*w);DSU.sit(q,.2*(1-u)+.05,.15);q[21]=.085*u;q[15]=-.1*w;q[20]=.06*w;q[19]=-.14*w;q[18]=(b<2?.28:-.28);return q},
 claps(b){// '깨워': the swinging group cut for two beats, then claps over the head that everyone can join, jumping on each
  if(b<2)return DSV.cut3(b);const q=DSU.new(),x=b%1,k=DSU.arc(x);DSU.arms(q,.12,2.9-.65*k,0,.42-.2*k);DSU.sit(q,.22*(1-k),.06);q[21]=.17*k;q[17]=-.12;q[19]=.1*Math.sin(Math.PI*b+1.2);return q},
 heart(b){// '우리': a big heart over the head, rocking from foot to foot, then a jump into the last picture
  const q=DSU.new();if(b<2.8){const w=Math.sin(Math.PI*b),k=DSU.pop(b);DSU.arms(q,0,2.7*k,0,1.3*k);DSU.bob(q,b,.07,.08);DSU.leg(q,w>0?0:1,.05,.08+.2*Math.abs(w),.1+.5*Math.abs(w));q[15]=-.12*w;q[19]=-.12*w;return q}
  return DSV.build(b)}};
const DSCO=['cold','wake','peek','knock','skip','steps','sweep','build','tok','tok2','you','spin2','tok','tok2','fan','burst','ring','ring2','cut2','wavel','tok','tok2','heart'];// lyrics: bars 0-7 verse, 8-15 '다시 봄 / 너를 다시 봄 / 다시 봄 / 꽃이 피는 봄', 16-23 '손을 잡고 달려가 / 이 거리를 깨워 / 다시 봄 / 우리 다시 봄'
const DSFL=[{ez:.9,hop:1.15,hd:1.2,arm:1.02},{ez:1.08,hop:1.38,hd:1.45,arm:1.02},{ez:1.1,hop:1.22,hd:1.15,arm:1.06},{ez:1.25,hop:1.15,hd:1.2,arm:1.03}];// each member's own taste: 벚 rounder, 새싹 highest and noddy, 햇살 the biggest arms, 나비 the sharpest
// puts a pose on a body: eased a little so one move runs into the next, then the lower foot is set on the ground whatever the knees do
const DSW=[new THREE.Vector3(),new THREE.Vector3()];
function ds14Put(P,q,dt,ry,amp){const A=ds14Arms(P),L=P.legs.slice().sort((a,b)=>b.position.x-a.position.x),me=P.ds14m!=null;let c=P.dsq;
 if(!c){c=P.dsq=DSU.new();c[16]=ry==null?0:wrapA(P.g.rotation.y-ry)}const F=DSFL[P.ds14m]||DSFL[3],k=dt>0?1-Math.exp(-dt*27*F.ez):.35,am=amp||1;
 for(let i=0;i<22;i++){const g=i===16?wrapA(q[16]-c[16]):q[i]*(i<8||i===16?1:am)*(i===21?F.hop:i>16&&i<20?F.hd:i===1||i===5?F.arm:1)-c[i];c[i]+=g*k}
 for(let s=0;s<2;s++){const o=s?-1:1,a=A[s],l=L[s];a.rotation.set(-c[s*4],0,o*c[s*4+1]);if(a.el)a.el.rotation.set(-c[s*4+2],0,o*c[s*4+3]);l.rotation.set(-c[8+s*3],0,o*c[9+s*3]);if(l.kn)l.kn.rotation.x=Math.max(0,c[10+s*3])}
 P.b.rotation.set(c[14],0,c[15]);P.head.rotation.set(c[17]-c[14]*.6,c[18],c[19]);
 let lo=9;for(const l of L){const kn=l.kn;for(const z of[-.04,.13]){const v=DSW[0];if(kn)v.set(0,-(l.position.y+kn.position.y),z).applyEuler(kn.rotation).add(kn.position);else v.set(0,-l.position.y,z);v.applyEuler(l.rotation).add(l.position).applyEuler(P.b.rotation);if(v.y<lo)lo=v.y}}
 P.b.position.set(me?c[20]:0,Math.max(-.45,-lo)+Math.max(0,c[21]),0);if(me)P.g.position.y=0;if(ry!=null)P.g.rotation.y=ry+c[16]}
function ds14Dance(P,i,u,G,ry){const bt=u/DSB,bar=Math.floor(bt/4),dt=Math.abs(u-(P.dsu==null?-9:P.dsu));P.dsu=u;if(dt>.6)P.dsq=null;
 if(bar<DSN-1){const n=DSCO[bar];ds14Put(P,DSV[n](bt%4,i,bar>=16),dt>.6?0:dt,ry);return}
 // the end: one whole turn in the air, and everyone lands in her own signature pose and keeps a small bounce in it
 const x=bt-(DSN-1)*4,q=DSU.new(),pp=ds14Pose(DSM[i].own[0]);[pp.a1,pp.a0].forEach((a,s)=>{const o=s?-1:1;DSU.arm(q,s,-a[0],o*a[1],-a[2],o*a[3])});const g=Math.max(0,1-x/3.4);DSU.sit(q,.3*Math.max(0,1-x*2)+.1*g*(1-DSU.up(x)),.07);q[21]=x<1?.26*DSU.arc(x):.05*g*DSU.up(x);q[16]=x<1?(DSRK[i]<2?-1:1)*Math.PI*2*DSU.sm(x):0;q[15]=pp.tz;q[19]=pp.hz;q[17]=-.05;ds14Put(P,q,dt,ry);guApply(P,pp,0,u);ds14Put(P,q,0,ry)}
// how far the whole group drifts to the side, along the front of the stage
function ds14Side(u){const bt=u/DSB,bar=Math.floor(bt/4),b=bt%4;const n=DSCO[bar];if(n==='skip')return .5*(b<2?-DSU.sm(b/1.9):-1+DSU.sm((b-2)/1.9));if(n==='tok'||n==='tok2'){const x=b<1?DSU.sm(b*2):b<2?1-2*DSU.sm((b-1)*2):-1+DSU.sm((b-2)*1.5);return (n==='tok'?.2:-.2)*x}return 0}
// where each member (벚 새싹 햇살 나비) stands from a given bar on: metres to the front, metres along the stage. Nobody is hidden behind anyone,
// and neighbours only change places while one is a metre in front of the other (bars 15 and 20), so nobody walks through anybody
const DSFM=[[0,[0,-.65],[0,-1.95],[0,.65],[0,1.95]],[4,[.35,-.65],[-.35,-1.95],[.35,.65],[-.35,1.95]],[6,[.45,-.68],[-.4,-2.05],[.45,.68],[-.4,2.05]],[8,[1.0,-.55],[-.3,-1.8],[-.45,.6],[.35,1.85]],
 [10,[.45,-.65],[-.1,-1.8],[.45,.65],[-.1,1.8]],[11,[.35,-.75],[-.45,-2.05],[.35,.75],[-.45,2.05]],[12,[-.5,-.6],[.45,-1.8],[1.0,.55],[-.45,1.8]],[13.7,[-.52,0],[.52,0],[1.55,0],[-1.55,0]],
 [15,[.5,-.68],[.15,-2],[.5,.68],[.15,2]],[18,[.6,-.68],[-.35,-2],[-.35,.68],[.6,2]],[19,[.2,-.65],[.2,-1.95],[.2,.65],[.2,1.95]],[20,[1.05,-.5],[.1,-1.85],[-.35,.65],[.45,1.9]],[21,[-.35,-.65],[.45,-1.9],[1.05,.5],[.1,1.85]],
 [22,[.45,-.55],[.1,-1.6],[.45,.55],[.1,1.6]],[23,[.75,-.55],[0,-1.75],[.1,.65],[0,1.8]]];
function ds14Slot(i,bar,G){let f=DSFM[0];for(const q of DSFM)if(bar>=q[0])f=q;const o=f[i+1];return ds14At(G,o[0],o[1])}
// her place at second u of the song (the running ring turns, everything else is the floor plan plus the drift of the whole group), and the step towards it
const DSRR=.98;
function ds14Spot(i,u,G){const B=Math.max(0,u/DSBAR);if(B>=16&&B<17.6){const a=DSRA(i,B),R=DSRR-.18*DSU.sm((B-17.1)/.4);return[...ds14At(G,R*Math.cos(a),R*Math.sin(a)),4.5+11*DSU.sm((B-16)/.3)]}const[x,z]=ds14Slot(i,B,G);let w=u>0?ds14Side(u):0;if(B>14.4&&B<15)w+=[0,-.4,.4,0][DSFK[i]];return[x+G.lx*w,z+G.lz*w,B>13.6&&B<15.6?6.5:4.8]}
function ds14Move(P,i,u,G,dt){const[x,z,r]=ds14Spot(i,u,G),g=P.g.position,k=1-Math.exp(-dt*r);g.x+=(x-g.x)*k;g.z+=(z-g.z)*k}
// the lights and the petal cannons at second u of the song (null = no song: only the evening light stays)
const DSFX=[8,15.06,16,20,23];
function ds14Fx(dt,u,G){const X=DS14.fx;if(!X)return;const K=Math.min(1,Math.max(ENV9.nightK||0,(ENV9.dusk||0)*.8)),B=u==null?-1:u/DSBAR,b=u==null?0:u/DSB,cho=B>=8&&B<DSN+.3?1:B>=0?.45:0,x=b%1,hit=u==null?0:Math.exp(-3.2*x);
 X.k=K;X.ring.visible=cho>0;if(cho){X.ring.scale.setScalar(.93+.07*(1-hit));X.ring.material.opacity=cho*(.28+.5*K)*(.35+.65*hit);X.ring.material.color.set(['#ff8fb8','#5fe0b0','#ffd060','#a98cff'][Math.floor(b)%4])}
 X.pool.visible=K>.03;if(X.pool.visible)X.pool.material.opacity=K*(.42+.13*hit*cho);
 const L=DS14.M;X.beam.forEach((m,i)=>{m.visible=K>.12;if(!m.visible)return;const P=L[[1,0,2,3][i]].g.position,s=Math.sin(b*Math.PI/4+i*1.6),dx=(P.x-G.x)*G.lx+(P.z-G.z)*G.lz-m.position.x+.5*s*(cho||.3),dz=(P.x-G.x)*G.dx+(P.z-G.z)*G.dz-m.position.z;m.rotation.z=Math.atan2(dx,4.9);m.rotation.x=-Math.atan2(dz,4.9);m.material.opacity=K*(.16+.12*cho*hit)});
 X.h.rotation.y=G.ry;L.forEach(P=>{if(P.dsU&&P.dsU.uGlw)P.dsU.uGlw.value=K*(.3+.06*hit*cho)});
 if(u!=null)for(const f of DSFX)if(X.lb!=null&&X.lb<f&&B>=f&&B<f+.3){X.on=1;X.p.forEach((q,i)=>{const s=i%2?1:-1,v=4.6+Math.random()*2.8,a=.25+Math.random()*.7;q[0]=s*3.3;q[1]=.8;q[2]=-.4;q[3]=-s*v*Math.sin(a);q[4]=v*Math.cos(a);q[5]=.2+Math.random()*1.9;q[6]=Math.random()*6})}
 X.lb=B;X.pt.visible=!!X.on;if(X.on){const A=X.pt.geometry.attributes.position;let n=0;X.p.forEach((q,i)=>{if(q[1]>.04){n++;const e=Math.exp(-1.5*dt);q[3]*=e;q[5]*=e;q[4]=Math.max(-1.05,q[4]*Math.exp(-.7*dt)-5.2*dt);q[6]+=dt*4;q[0]+=(q[3]+.4*Math.sin(q[6]))*dt;q[1]+=q[4]*dt;q[2]+=q[5]*dt}else q[1]=-9;A.setXYZ(i,q[0],q[1],q[2])});A.needsUpdate=true;if(!n)X.on=0}}
// waiting on the stage, everyone in her own way: 벚 hands folded and one knee soft, 새싹 rocking on her toes with the hands behind her, 햇살 a hand on the hip and the feet wide, 나비 the legs crossed
function ds14Stand(P,i,t,dt,ry){const q=DSU.new(),w=Math.sin(t*1.3+i*1.7),n=Math.sin(t*2.6+i);
 if(i===0){DSU.arms(q,.5,-.1,.82,-.3);DSU.leg(q,1,.16,.04,.36);DSU.leg(q,0,0,.03,.02);q[20]=.03;q[15]=-.03;q[19]=.13+.05*w;q[18]=.12*w;q[17]=.02}
 else if(i===1){const u=Math.max(0,n);DSU.arms(q,-.5,.16,.55,-.45);DSU.sit(q,.1*(1-u),.05);q[21]=.02*u;q[15]=.05*w;q[19]=-.12*w;q[18]=.2*w;q[17]=-.05}
 else if(i===2){DSU.arm(q,0,-.05,.62,0,-1.55);DSU.arm(q,1,.06+.04*w,.24,.22);DSU.leg(q,0,.02,.17,.04);DSU.leg(q,1,.05,.13,.1);q[20]=.025*w;q[15]=.02*w;q[19]=.06+.04*w;q[17]=-.08}
 else{DSU.arm(q,1,-.05,.62,0,-1.55);DSU.arm(q,0,.12,.14,.3);DSU.leg(q,0,.17,-.12,.2);DSU.leg(q,1,0,.02,0);q[20]=-.035;q[15]=.035;q[19]=-.1+.04*w;q[18]=-.16+.1*w;q[17]=-.03}
 P.dsu=null;ds14Put(P,q,Math.max(.001,dt*.35),ry==null?null:ry)}
// --- the invitation chip
function ds14Btn(txt){if(!DS14.btn){const b=document.createElement('button');b.id='ds14b';b.style.cssText='position:fixed;left:50%;top:118px;transform:translateX(-50%);z-index:41;padding:8px 14px;border-radius:20px;border:0;background:#d0577a;color:#fff;font:600 13px/1.3 inherit;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;max-width:92vw';b.onclick=e=>{e.stopPropagation();ds14Go()};document.body.appendChild(b);DS14.btn=b}
 const b=DS14.btn;if(txt==null){b.hidden=true;return}b.hidden=false;if(b.textContent!==txt)b.textContent=txt;
 let top=118;try{const c=document.getElementById('ht9chip');if(c&&!c.hidden&&getComputedStyle(c).display!=='none'){const r=c.getBoundingClientRect();if(r.bottom>0&&r.height>0)top=Math.max(top,r.bottom+8)}}catch(e){}const tp=Math.round(top)+'px';if(b.style.top!==tp)b.style.top=tp}
function ds14Go(){const G=ds14Geo(),[x,z]=ds14At(G,9,0);if(!window.AD10)return;DS14.nav=1;AD10.go({x,z});if(AD10.on)toast(TC("'다시봄' 공연 자리로 자동 이동해요 · 조이스틱을 움직이면 멈춰요"))}
{const _st=AD10.stop;AD10.stop=function(msg){if(DS14.nav){DS14.nav=0;if(msg&&/^도착/.test(msg)){msg="도착했어요! '다시봄' 버스킹을 즐겨 보세요";if(DS14.S&&!DS14.S.hd){DS14.S.cx=0;DS14.S.cy=null;DS14.S.av=DS14.S.tl}}}return _st(msg)}}
// whoever turns or zooms the view by hand keeps it: no turning by itself for the rest of that show
cv.addEventListener('pointermove',()=>{if(drag&&DS14.S)DS14.S.hd=1});cv.addEventListener('wheel',()=>{if(DS14.S)DS14.S.hd=1},{passive:true});
// --- the people already on the plaza: strollers, onlookers and passers-by, up to 45 m away
if(typeof N11K==='object')N11K.star={snd:45,see:38,v:.55,a:.65,dur:8,w:[1,4,3,1,0],ln:'광장에서 다시봄 공연하는 거 보셨어요? 사람 많던데요!'};
function ds14Emit(G,lvl){try{n11Emit('star',G.x,G.z,{src:DS14.M,lvl:lvl||0})}catch(e){}}
function ds14Kind(P){const ag=P.ag||(NC.V[P.nc]&&NC.V[P.nc].age)||P.age8||'young',w=(DSP.mix[ag]||DSP.mix.adult).slice(),p=n11P(P);// temper bends the age table: outgoing people copy and wave, curious ones film, quiet ones nod
 w[0]*=.6+.8*p.cur;w[1]*=.4+1.2*p.ext;w[3]*=.5+p.ext;w[4]*=1.5-p.ext;if(P.bagArm||P.carry){w[0]=w[1]=w[2]=w[3]=0;w[4]+=1}let r=rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){r-=w[i];if(r<=0)return DSK[i]}return'nod'}
function ds14Can(P,r){return P&&P.g&&P.g.visible&&P!==player&&P.nc&&!P.dj&&!P.dz&&!P.sit8&&!P.cv9&&!P.ev9&&!P.dg10&&!P.rn9&&(r||!P.czO&&!P.czT)&&!P.yield8&&!P.n12&&!P.pull&&!P.jv10&&!P.cd10h&&!(P.g9&&e9Walk(P))&&(e9Walk(P)||plazaWalkers.includes(P)||/^(fan|photo|selfie)$/.test(P.act||''))&&n11Busy(P)<.7}
function ds14Home(P){if(e9Walk(P)){const w=walkPos(P);return[w[0],w[1]]}const J=P.dj;if(J.pw)return[P.c[0]+Math.cos(P.t)*P.r,P.c[1]+Math.sin(P.t)*P.r];return J.h}
function ds14Seat(S,P){// the free place in the outer rings that is nearest to where this person comes from, not behind the player's back
 const G=S.G,g=P.g.position,s=(g.x-G.x)*G.lx+(g.z-G.z)*G.lz,f=(g.x-G.x)*G.dx+(g.z-G.z)*G.dz;const pf=(pos.x-G.x)*G.dx+(pos.z-G.z)*G.dz,ps=(pos.x-G.x)*G.lx+(pos.z-G.z)*G.lz,pa=Math.atan2(ps,pf),pr=Math.hypot(ps,pf);let b=null,bd=1e9;
 for(let k=0;k<22;k++){const r=k<11?8.3:9.9,a=-1.25+(k%11)*.25+(k<11?0:.12);if(S.seat[k]||(pr<13&&Math.abs(a-pa)<.3))continue;const[x,z]=ds14At(G,r*Math.cos(a)+.8,r*Math.sin(a));if(!free(x,z))continue;const d=Math.hypot(x-g.x,z-g.z);if(d<bd){bd=d;b=[x,z,k]}}return b}
// one person becomes part of the audience; onlookers of the rite are handed over by its crowd code (cerClear), which leaves them alone until they are free again
function ds14Take(S,P,t){const b=ds14Seat(S,P);if(!b)return 0;const g=P.g.position,h=P.czO&&P.czB?[P.czB[0],P.czB[1]]:[g.x,g.z];if(!ds14Dry(g.x,g.z,b[0],b[1])||!ds14Dry(h[0],h[1],b[0],b[1]))return 0;S.seat[b[2]]=1;S.seen.add(P);
 P.dj={st:'in',x:b[0],z:b[1],px:g.x,pz:g.z,ry:P.g.rotation.y,h,hr:P.g.rotation.y,pw:plazaWalkers.includes(P),t0:t,k:ds14Kind(P),o:rnd()};if(CZ_EX&&!CZ_EX.has(P)){CZ_EX.add(P);P.dj.cz=1;P.czO=P.czW=P.czT=P.czF=P.czR=P.czS=null;P.czJ=-1;P.czL=0}S.R.push(P);return 1}
// the moment the rite is over: its onlookers turn to the stage and come over, a few seconds apart
function ds14Crowd(S,t){const G=S.G,D=P=>Math.hypot(P.g.position.x-G.x,P.g.position.z-G.z),L=czPeople().filter(P=>P&&P.g&&(P.czO||P.czT)&&ds14Can(P,1)).sort((a,b)=>D(a)-D(b));let n=0;for(const P of L){if(n>=(COARSE?6:12))break;if(rnd()<.1||!ds14Take(S,P,t))continue;P.dj.t0=t+n*.25+rnd()*.6;P.dj.wt=1;n++}return n}
function ds14Join(S,t){// once a second or so one more person decides: near ones almost always, far ones if they are curious
 const G=S.G,L=[];for(const A of[npcs,plazaWalkers,idlers])for(const P of A){if(!ds14Can(P)||S.seen.has(P))continue;const d=Math.hypot(P.g.position.x-G.x,P.g.position.z-G.z);if(d<45)L.push([d,P])}if(!L.length)return;L.sort((a,b)=>a[0]-b[0]);const q=L[Math.min(L.length-1,Math.floor(rnd()*rnd()*L.length))],P=q[1],d=q[0],p=n11P(P);S.seen.add(P);
 const pr=d<16?.92:d<30?.62+.4*(p.cur-.5):.38+.5*(p.cur-.5);if(rnd()>pr){P.gl9={x:G.x,z:G.z,at:t,until:t+2.2};return}if(!ds14Take(S,P,t))return;if(d>16)emote(P,rnd()<.5?'❗':'👀',1.1,1);if(d>20&&rnd()<.5)S.farSay=P}
function ds14Hold(P,t){const J=P.dj,g=P.g;if(e9Walk(P))P.stop=Math.max(P.stop||0,.6);if(J.pw)P.rx12h=performance.now()/1000+.6;P.ev9={k:'star',at:t,until:t+1};g.position.set(J.px,0,J.pz);g.rotation.y=J.ry}
function ds14Keep(P){const J=P.dj,g=P.g;J.px=g.position.x;J.pz=g.position.z;J.ry=g.rotation.y}
function ds14Drop(P){const J=P.dj;if(!J)return;guOff(P);ds14Stick(P,0);phoneOf(P,false);if(P.b){P.b.rotation.set(0,0,0);P.b.position.y=0}if(e9Walk(P))P.stop=.01;if(J.pw)P.rx12h=0;P.ev9=null;if(J.cz)CZ_EX.delete(P);if(!e9Walk(P)&&!J.pw){P.g.position.set(J.h[0],0,J.h[1]);P.g.rotation.y=J.hr}P.dj=null}
// one watcher's body for this moment; u = seconds into the song
function ds14React(P,k,u,t,o){const A=ds14Arms(P),bt=Math.max(0,u)/DSB+(o||0)*.12,s=Math.sin(Math.PI*bt),ch=u>8*DSBAR,b4=bt%4,sen=P.age8==='senior';if(P.dsS)ds14Stick(P,k==='stick');
 if(ch&&u%(4*DSBAR)<DSB*2.2&&(P.p11?P.p11.ext:.5)>.45&&!sen&&k!=='film'){pose(P,'cheer',t);if(k==='stick')ds14Stick(P,1);return}
 if(k==='film'){pose(P,'film',t);P.b.rotation.z=.02*s;return}
 if(k==='copy'){ds14Copy(P,u-(o||0)*.12);return}
 if(k==='hop'){pose(P,'look',t);const q=Math.abs(Math.sin(Math.PI*bt));P.b.position.y=.11*q;A.forEach((a,j)=>{a.rotation.z=(j?1:-1)*(.5+1.5*(ch?1:.35)*q);if(a.el)a.el.rotation.x=-.3});P.legs.forEach(l=>{l.rotation.x=-.25*(1-q);if(l.kn)l.kn.rotation.x=.5*(1-q)});return}
 pose(P,'look',t);P.head.rotation.y=0;
 if(k==='beat'||k==='slow'){const q=k==='slow'?.5+.5*Math.cos(Math.PI*bt/1):.5+.5*Math.cos(Math.PI*2*bt/2);A[0].rotation.x=A[1].rotation.x=-.75;A.forEach((a,j)=>{a.rotation.z=(j?1:-1)*(.08+.26*(1-q));if(a.el)a.el.rotation.x=-1.05});P.b.rotation.z=(sen?.02:.05)*Math.sin(Math.PI*bt/2);P.head.rotation.x=.06*Math.abs(s);return}
 if(k==='stick'){ds14Stick(P,1);const q=Math.sin(Math.PI*bt/2);A[1].rotation.z=2.65+.28*q;A[1].rotation.x=-.1;A[0].rotation.x=-.3;if(A[0].el)A[0].el.rotation.x=-1.2;P.b.rotation.z=.07*q;return}
 // nod: arms folded or behind the back, the head keeps the beat
 if(sen){A[0].rotation.x=A[1].rotation.x=.35;A[0].rotation.z=.1;A[1].rotation.z=-.1;if(A[0].el)A[0].el.rotation.x=A[1].el.rotation.x=.5}else{A.forEach((a,j)=>{a.rotation.x=-.55;a.rotation.z=(j?-.28:.28);if(a.el)a.el.rotation.x=-1.6})}P.head.rotation.x=.05+.1*Math.abs(Math.sin(Math.PI*bt/2));P.b.rotation.z=.025*Math.sin(Math.PI*bt/2)}
function ds14Chat(S,t){// now and then somebody near the player says what this star means to them; the words follow their age
 if(t<(S.ct||0))return;S.ct=t+3.6+rnd()*2;if(S.farSay){const P=S.farSay;S.farSay=null;if(P.dj&&P.dj.st==='in'){emote(P,DSP.far[Math.floor(rnd()*DSP.far.length)],2,1);return}}
 const L=[...S.X.filter(P=>P.dx.in),...S.R.filter(P=>P.dj&&P.dj.st==='on')].filter(P=>!P.dsQ&&Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)<16);if(!L.length)return;const P=L[Math.floor(rnd()*L.length)],ag=P.ag||(NC.V[P.nc]&&NC.V[P.nc].age)||'young',W=(P.foreign?['Who are they? So good!','This is so fun!']:DSP.say[ag]||DSP.say.adult).filter(w=>!S.said.has(w));if(!W.length)return;const w=W[Math.floor(rnd()*W.length)];S.said.add(w);P.dsQ=1;emote(P,w,2.4,1)}
// --- what the player does: watch, dance along, sway, wave a light stick, sing
const DSA={copy:['💃','따라 추기'],beat:['🎵','리듬 타기'],stick:['🪄','응원봉'],sing:['🎤','떼창']};
{const st=document.createElement('style');st.textContent=`#ds14act{position:fixed;left:50%;bottom:148px;transform:translateX(-50%);display:flex;gap:8px;z-index:5}#ds14act[hidden]{display:none}#ds14act button{border:0;border-radius:22px;background:#fff0f5f2;color:#8c2c50;font:600 13px "Noto Sans KR",sans-serif;padding:9px 13px;box-shadow:0 3px 10px rgba(0,0,0,.18);cursor:pointer;white-space:nowrap}#ds14act button[aria-pressed=true]{background:#d0577a;color:#fff}#ds14act #ds14ver{position:absolute;right:0;bottom:calc(100% + 8px);background:rgba(44,49,66,.82);color:#fff;font-size:12px;padding:7px 12px}body.showing #ds14act,body.sheet #ds14act{visibility:hidden}@media (pointer:coarse){#ds14act{bottom:max(262px,31vh);gap:6px}#ds14act button{padding:9px 10px;font-size:12px}}@media (pointer:coarse) and (max-height:500px){#ds14act{bottom:14px}}body.ds14on .bubble:not(.docb){display:none!important}
#ds14cap{position:fixed;left:50%;top:118px;transform:translateX(-50%);z-index:5;background:rgba(255,255,255,.93);border-left:5px solid #d0577a;border-radius:10px;padding:8px 14px;box-shadow:0 3px 12px rgba(0,0,0,.18);font:500 12.5px/1.45 "Noto Sans KR",sans-serif;color:#4a3a40;max-width:88vw;pointer-events:none;transition:opacity .5s}#ds14cap b{display:block;font-size:16px;color:#b02a63}#ds14cap[hidden]{display:none}`;document.head.appendChild(st)}
function ds14Bar2(on){let b=DS14.act;if(!on){if(b)b.hidden=true;return}if(!b){b=document.createElement('div');b.id='ds14act';b.setAttribute('role','toolbar');b.setAttribute('aria-label',TC('공연 즐기기'));for(const k in DSA){const q=document.createElement('button');q.dataset.k=k;q.textContent=DSA[k][0]+' '+TC(DSA[k][1]);q.setAttribute('aria-pressed','false');q.onclick=e=>{e.stopPropagation();ds14Do(k);q.blur()};b.appendChild(q)}const v=document.createElement('button');v.id='ds14ver';const nm=()=>{v.textContent=(DS14.ver==='sing'?'🎤 '+TC('노래판'):'🎹 '+TC('악기판'))+' ⇄'};nm();v.title=TC('노래판과 악기판 바꿔 듣기');v.onclick=e=>{e.stopPropagation();DS14.ver=DS14.ver==='sing'?'inst':'sing';try{localStorage.setItem('ndm-ds14song',DS14.ver)}catch(x){}ds14Load(DS14.ver);nm();v.blur()};b.appendChild(v);document.body.appendChild(b);DS14.act=b}b.hidden=false}
function ds14Cap(on){let b=DS14.capE;if(!on){if(b)b.hidden=true;return}if(!b){b=document.createElement('div');b.id='ds14cap';document.body.appendChild(b);DS14.capE=b}b.innerHTML=`<b>${esc(TC('다시봄'))} DASIBOM</b>${esc(TC(DSP.cap))}`;ds14CapY();b.hidden=false}
function ds14CapY(){const b=DS14.capE;if(!b)return;let top=118;try{const c=document.getElementById('ht9chip');if(c&&!c.hidden&&getComputedStyle(c).display!=='none'){const r=c.getBoundingClientRect();if(r.height>0&&r.bottom>0)top=Math.max(top,r.bottom+8)}}catch(e){}const y=Math.round(top)+'px';if(b.style.top!==y)b.style.top=y}
function ds14Off(){const P=player;if(!DS14.pl)return;DS14.pl=null;if(P){ds14Stick(P,0);guOff(P);if(P.b)P.b.rotation.set(0,0,0);if(P.head.userData.mouth)P.head.userData.mouth.visible=false}if(DS14.act)DS14.act.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))}
function ds14Do(k){const S=DS14.S,P=player;if(!S||!P||drive||ride||S.ph!==2)return;const same=DS14.pl&&DS14.pl.k===k;ds14Off();if(same)return;EMO9.pe=null;GU_P=null;const t=DS14.manual?DS14.mt:(EMO9.t||0);DS14.pl={k,x:pos.x,z:pos.z,t0:t,n:0};DS14.act.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));S.did=(S.did||0)+1;
 emote(P,DSA[k][0],1.2,1);try{n11Emit('player',pos.x,pos.z)}catch(e){}
 // the fun spreads: up to three people beside the player join in, and a member notices
 const N=[...S.X.filter(Q=>Q.dx.in),...S.R.filter(Q=>Q.dj&&Q.dj.st==='on')].filter(Q=>Q.age8!=='senior').map(Q=>[Math.hypot(Q.g.position.x-pos.x,Q.g.position.z-pos.z),Q]).filter(a=>a[0]<6.5).sort((a,b)=>a[0]-b[0]).slice(0,3);const nk=k==='sing'?'beat':k;N.forEach(([d,Q],i)=>{const o=Q.dj||Q.dx;o.k=nk;if(!i)setTimeout(()=>SAFE(()=>emote(Q,k==='copy'?'오, 잘 추신다!':k==='stick'?'응원봉 예쁘다!':'같이 해요!',1.8,1)),900)});
 const m=DS14.M[Math.floor(rnd()*4)];setTimeout(()=>SAFE(()=>{if(DS14.S)emote(m,'💗',1.2,1)}),1600)}
function ds14Self(dt,t){const S=DS14.S,P=player,a=DS14.pl;if(!a)return;if(!S||S.ph!==2||drive||ride||!P||Math.hypot(pos.x-a.x,pos.z-a.z)>.12||EMO9.pe||GU_P){ds14Off();return}
 const u=Math.max(0,t-S.tp);if(a.k==='copy'){ds14Dance(P,0,Math.max(0,u-.09),S.G,heading);if(u>(DSN-1)*DSBAR)a.end=1}
 else if(a.k==='sing'){const bt=u/DSB,s=Math.sin(Math.PI*bt/2);pose(P,'look',t);const A=ds14Arms(P);A.forEach((q,j)=>{q.rotation.x=-.85;q.rotation.z=(j?-.18:.18);if(q.el)q.el.rotation.x=-2.0});P.b.rotation.z=.06*s;P.head.rotation.x=-.12;P.head.rotation.z=.06*s;plFace(P,'beam');const l=ds14Line(u);ds14Mouth(P,l?ds14Open(l,u):0);if(l!==a.n){a.n=l;if(l&&l[2]==null)emote(P,l[3],2,1)}}
 else ds14React(P,a.k,u,t,0);if(a.k!=='sing')plFace(P,a.k==='copy'?'beam':'happy');P.guIdle=1.5}
// standing still during the show means watching it: the body turns to the stage and the eyes follow whoever is in front
function ds14Gaze(dt,t){const S=DS14.S,P=player;if(!S||!P||S.ph>3||drive||ride||MPH||GU_P||SHOW||tour||era!=='now'||(typeof eating!=='undefined'&&eating)||AD10.on)return;const G=S.G,d=Math.hypot(G.x-pos.x,G.z-pos.z);if(d>34||d<.6)return;if((P.guIdle||0)<.7&&!DS14.pl)return;
 if(P.guIdle>9)P.guIdle=9;P.guTurn=(P.guTurn||0)*Math.max(0,1-dt*4);const tx=G.x,tz=G.z,want=Math.atan2(tx-pos.x,tz-pos.z);heading+=wrapA(want-heading)*Math.min(1,dt*2.4);P.g.rotation.y=heading+P.guTurn;
 if(!EMO9.pe&&!DS14.pl){const m=DS14.M[Math.floor(t/3.7)%4],q=m&&m.g.visible?m.g.position:{x:tx,z:tz};DS14.gy=DS14.gy||0;const y=Math.max(-.7,Math.min(.7,wrapA(Math.atan2(q.x-pos.x,q.z-pos.z)-P.g.rotation.y)));DS14.gy+=(y-DS14.gy)*Math.min(1,dt*2);P.head.rotation.y=DS14.gy;if(S.ph===2&&t>S.tp){const b=(t-S.tp)/DSB;P.head.rotation.x=.035*Math.abs(Math.sin(Math.PI*b/2));if(P.b)P.b.rotation.z=.018*Math.sin(Math.PI*b/2);DS14.gz=1}}
 if(DS14.gz&&S.ph!==2&&P.b){P.b.rotation.z=0;DS14.gz=0}}
{const _mT=mTick;mTick=function(dt,t){_mT(dt,t);if(DS14.S)SAFE(()=>ds14Gaze(dt,DS14.manual?DS14.mt||t:t))}}
// --- the show
// a place to walk in from; while a rite is still on it lies outside the square of the rite
// nobody of this show crosses a road (user, 12-24): the group and its audience come from and go back to the stage's own side, along lines that touch no carriageway.
// There is no crossing near the stage, so people on the far side are not called over. Straight line of dry ground between two points:
const ds14Road=(x,z)=>onAsph(x,z)||!!(window.XW25&&XW25.road(x,z));// all asphalt, and the shared rule for pedestrians (XW25); no crosswalk is within reach of the stage
function ds14Dry(ax,az,bx,bz){const l=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(l/.8));for(let i=0;i<=n;i++)if(ds14Road(ax+(bx-ax)*i/n,az+(bz-az)*i/n))return false;return true}
function ds14Kerb(x,z){return ds14Road(x,z)||ds14Road(x+1,z)||ds14Road(x-1,z)||ds14Road(x,z+1)||ds14Road(x,z-1)}
// one step like e9StepTo, but never from the pavement onto a carriageway
function ds14Step(P,tx,tz,sp,dt,r){const g=P.g,p=g.position,dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz);if(l<(r||.35)){animate(P,0,dt);return true}
 const a0=Math.atan2(dx,dz),st=Math.min(l,sp*dt),on=ds14Road(p.x,p.z),wet=(a,k)=>!on&&ds14Road(p.x+Math.sin(a)*k,p.z+Math.cos(a)*k);let a=null;for(const o of[0,.5,-.5,1,-1,1.6,-1.6]){const x=a0+o;if(free(p.x+Math.sin(x)*.6,p.z+Math.cos(x)*.6)&&!wet(x,.6)){a=x;break}}
 if(a==null){if(wet(a0,st+.05)){animate(P,0,dt);return false}a=a0}p.x+=Math.sin(a)*st;p.z+=Math.cos(a)*st;g.rotation.y+=wrapA(a-g.rotation.y)*Math.min(1,dt*6);animate(P,sp,dt);return false}
// where somebody of the show appears or disappears: like e9Spawn (out of sight if possible, a clear walk to the target), on the same side of the road; R: also outside the rite square
function ds14Far(tx,tz,a,b,R,away){let best=null;const a0=rnd()*6.283,ax=tx-pos.x,az=tz-pos.z,al=Math.hypot(ax,az)||1;
 for(const M of[b,b+14]){for(let k=0;k<36;k++){const q=a0+k*.17453,sx=Math.sin(q),sz=Math.cos(q);let r=0;while(r<M&&free(tx+sx*(r+1),tz+sz*(r+1))&&!ds14Kerb(tx+sx*(r+1),tz+sz*(r+1))&&!(R&&czOut(tx+sx*(r+1),tz+sz*(r+1))<2))r++;if(r<4)continue;
   const rr=r>=a?a+rnd()*(r-a):r,x=tx+sx*rr,z=tz+sz*rr,v=e9InView(x,z),sc=Math.min(rr,b)+(v?0:30)+(Math.hypot(x-pos.x,z-pos.z)>=a*.8?40:0)+(away&&(sx*ax+sz*az)/al>.2?25:0);if(!best||sc>best[2])best=[x,z,sc,v]}
  if(best&&!best[3])break}
 return best?[best[0],best[1]]:[tx,tz]}
function ds14Start(t,R){const G=ds14Geo();const S={G,t0:t,ph:0,tp:t,bar:-1,R:[],X:[],nx:t+3,seen:new Set(),seat:[],said:new Set()};DS14.S=S;DS14.n++;if(R){S.rk=R.k;S.e=R.e;S.at=R.e+DSGAP;S.nx=Math.max(t,R.e)+2;S.pre=t<R.e?1:0}
 DS14.M.forEach((P,i)=>{const[sx,sz]=ds14Far(G.x,G.z,16,R?20:24,R);P.g.position.set(sx,0,sz);P.g.visible=true;P.ph=rnd()*6;P.dsIn=t+i*.7});
 const p=DS14.props;p.visible=!S.pre;p.children.forEach(o=>{o.scale.setScalar(1);const s=o.userData.s;const[x,z]=s>7?ds14At(G,0,0):Math.abs(s)===2?ds14At(G,-1.5,s*1.95):ds14At(G,-.5,s*3.35);o.position.set(x,0,z);o.rotation.y=G.ry-(Math.abs(s)===2?s*.1:0)});
 const n=DS14.X.length,rx=pos.x-G.x,rz=pos.z-G.z,pa=Math.atan2(rx*G.lx+rz*G.lz,rx*G.dx+rz*G.dz),gap=Math.abs(pa)<1.2&&Math.hypot(rx,rz)<40;
 DS14.X.forEach((P,i)=>{let a=(-1+2*i/Math.max(1,n-1))*1.05;if(gap){a=a*.82;if(Math.abs(a-pa)<.26)a=pa+(a<pa?-.26:.26)}const r=5.4+(i%3)*1.15+rnd()*.4;let[x,z]=ds14At(G,r*Math.cos(a)+1,r*Math.sin(a));[x,z]=nearFree(x,z,3);const[sx,sz]=ds14Far(x,z,16,26,S.pre);P.g.position.set(sx,0,sz);P.g.visible=true;
  P.dsQ=0;P.dx={x,z,sx,sz,at:R?Math.max(t,R.e)+1+i*.8+rnd():t+3+i*1.5+rnd()*1.5,k:ds14Kind(P),cp:rnd()};S.X.push(P)});idlers.concat(plazaWalkers,npcs).forEach(Q=>{Q.dsQ=0});
 EV9.next=Math.max(EV9.next||0,t+120);return S}
// --- the show's own ground (user, 12-23): from the moment the group walks on until just before the group photo nobody else gets inside this circle
const DSZ=4.6;// metres from the middle of the round stage (its radius is 3.15); the front row stands from 5.4
const ds14ZOn=()=>!!(DS14.S&&DS14.S.ph<4&&!DS14.S.pre);
// one careful step from (x,z) to (tx,tz) that never crosses the circle: along the rim when it is in the way, straight out when already inside
function ds14Rim(G,x,z,tx,tz,st){const dx=tx-x,dz=tz-z,l=Math.hypot(dx,dz);let nx=tx,nz=tz;if(l>st){nx=x+dx/l*st;nz=z+dz/l*st}if(Math.hypot(nx-G.x,nz-G.z)>=DSZ-.01)return[nx,nz];
 const d=Math.hypot(x-G.x,z-G.z);if(d<DSZ-.02){const a=d>.05?Math.atan2(x-G.x,z-G.z):G.ry+Math.PI,q=Math.min(DSZ,d+st);return[G.x+Math.sin(a)*q,G.z+Math.cos(a)*q]}
 const a=Math.atan2(x-G.x,z-G.z),da=wrapA(Math.atan2(tx-G.x,tz-G.z)-a),b=a+Math.sign(da||1)*Math.min(Math.abs(da),st/DSZ);return[G.x+Math.sin(b)*DSZ,G.z+Math.cos(b)*DSZ]}
// people walking to their place in the audience go round
function ds14Round(P,tx,tz,dt,G){const g=P.g.position,d=Math.hypot(g.x-G.x,g.z-G.z);if(d>=DSZ)return;const a=d>.05?Math.atan2(g.x-G.x,g.z-G.z):0,x=G.x+Math.sin(a)*DSZ,z=G.z+Math.cos(a)*DSZ;if(d<DSZ-.3){const q=d+1.6*dt;g.x=G.x+Math.sin(a)*q;g.z=G.z+Math.cos(a)*q;return}const[nx,nz]=ds14Rim(G,x,z,tx,tz,1.4*dt);P.g.rotation.y+=wrapA(Math.atan2(nx-x,nz-z)-P.g.rotation.y)*Math.min(1,dt*8);g.x=nx;g.z=nz}
// everybody else in town. Some are put on their path afresh every frame, some walk from where they stand; both are handled by comparing with what was written last
function ds14Folk(f){for(const L of[npcs,idlers,plazaWalkers,crowd,MASC,typeof DG10!=='undefined'?DG10.M:[],typeof DG10!=='undefined'?DG10.L:[]])for(const P of L)if(P&&P.g)f(P);for(const a of actors)if(a.P&&a.P.g)f(a.P)}
function ds14Zone(dt,t){const S=DS14.S,on=ds14ZOn();if(!on&&!DS14.zn){return}const G=on?S.G:DS14.zG;DS14.zG=G;let n=0;
 // plaza strollers: a circle that would cut through is slid aside; they turn round at the rim (plazaRite below)
 if(on)for(const P of plazaWalkers){if(P.dj||!P.c)continue;const dx=P.c[0]-G.x,dz=P.c[1]-G.z,D=Math.hypot(dx,dz)||.01,m=DSZ+.4,out=P.r+m-D,inn=D-(P.r-m);if(out<=0||inn<=0)continue;const g=P.g.position,st=(Math.hypot(g.x-G.x,g.z-G.z)<DSZ?1.3:.5)*dt,k=(out<inn?Math.min(out,st):-Math.min(inn,st));P.c[0]+=dx/D*k;P.c[1]+=dz/D*k;if(!P.rx12h||P.rx12h<performance.now()/1000){g.x+=dx/D*k;g.z+=dz/D*k}}
 ds14Folk(P=>{const g=P.g,p=g.position;let Z=P.dz;if(P.dj||!g.visible){P.dz=null;return}if(!Z&&(!on||Math.hypot(p.x-G.x,p.z-G.z)>=DSZ))return;
  let bx=p.x,bz=p.z,cx=bx,cz=bz,inc=0;if(Z){const dw=Math.hypot(p.x-Z.wx,p.z-Z.wz),db=Math.hypot(p.x-Z.bx,p.z-Z.bz);if(dw<1e-6&&db>1e-6){bx=Z.bx;bz=Z.bz}else if(dw<db){inc=1}cx=inc?p.x:Z.wx;cz=inc?p.z:Z.wz}
  const d=Math.hypot(bx-G.x,bz-G.z);let tx=bx,tz=bz;if(on&&d<DSZ){const a=d>.05?Math.atan2(bx-G.x,bz-G.z):Math.atan2(cx-G.x,cz-G.z);tx=G.x+Math.sin(a)*(DSZ+.05);tz=G.z+Math.cos(a)*(DSZ+.05)}
  const[nx,nz]=on?ds14Rim(G,cx,cz,tx,tz,1.9*dt):(()=>{const l=Math.hypot(tx-cx,tz-cz),s=Math.min(l,1.5*dt);return l<1e-6?[tx,tz]:[cx+(tx-cx)/l*s,cz+(tz-cz)/l*s]})(),mv=Math.hypot(nx-cx,nz-cz);
  if(Math.hypot(nx-bx,nz-bz)<.03){P.dz=null;return}n++;p.x=nx;p.z=nz;P.dz={wx:nx,wz:nz,bx:inc?nx:bx,bz:inc?nz:bz};
  if(mv>.004){Z=P.dz;Z.ry=Math.atan2(nx-cx,nz-cz);g.rotation.y=Z.ry;if(P.legs)try{animate(P,1,dt)}catch(e){}}});
 DS14.zn=n;if(!on)return;
 // the player: led out gently when the show begins on top of them, stopped at the rim (and slid along it) afterwards
 if(!drive&&!ride){const d=Math.hypot(pos.x-G.x,pos.z-G.z);if(d>=DSZ){S.pout=1;if(d>DSZ+.6)S.psl=0}else{const a=d>.05?Math.atan2(pos.x-G.x,pos.z-G.z):G.ry;if(!S.pout){const q=Math.min(DSZ+.01,d+2.6*dt);pos.x=G.x+Math.sin(a)*q;pos.z=G.z+Math.cos(a)*q;heading+=wrapA(a-heading)*Math.min(1,dt*8);animate(player,1.1,dt)}
   else{let b=a;if(window.AD10&&AD10.on){S.psl=S.psl||(wrapA(a-(S.pa==null?a:S.pa))<0?-1:1);b=a+S.psl*4*dt/DSZ}pos.x=G.x+Math.sin(b)*DSZ;pos.z=G.z+Math.cos(b)*DSZ}
   player.g.position.x=pos.x;player.g.position.z=pos.z;if(t>(S.ptst||0)){S.ptst=t+9;toast(TC(S.pout?'공연 중에는 무대 안으로 들어갈 수 없어요. 앞에서 함께 즐겨요!':'곧 공연이 시작돼요. 무대 밖으로 비켜 주세요!'))}}S.pa=Math.atan2(pos.x-G.x,pos.z-G.z)}}
{const _pr=plazaRite;plazaRite=function(p,x,z){if(_pr(p,x,z))return true;if(!ds14ZOn())return false;const G=DS14.S.G,g=p.g.position,d=Math.hypot(x-G.x,z-G.z);return d<DSZ+.1&&d<Math.hypot(g.x-G.x,g.z-G.z)}}
{const _cc=cerClear;cerClear=function(dt){if(DS14.zn)ds14Folk(P=>{const Z=P.dz,p=P.g.position;if(Z&&Math.hypot(p.x-Z.wx,p.z-Z.wz)<1e-6){p.x=Z.bx;p.z=Z.bz}});_cc(dt)}}
// --- the night patrol: its road to Seoul Station runs right over the stage. While the show is on (photo included) the column marches round stage and audience.
// The clock of the patrol is shared by everyone, so it keeps its timetable: it enters and leaves the detour at the usual moments and only steps out a little faster.
function ds14Det(c){if(c.ds14)return c.ds14;const G=ds14Geo(),RR=a=>{const k=Math.max(0,Math.min(1,(Math.abs(wrapA(a))-1.5)/.9));return 12.2-(12.2-6.6)*k*k*(3-2*k)},ang=(x,z)=>Math.atan2((x-G.x)*G.lx+(z-G.z)*G.lz,(x-G.x)*G.dx+(z-G.z)*G.dz),ins=(x,z)=>Math.hypot(x-G.x,z-G.z)<RR(ang(x,z)),out=[];let s=0;
 while(s<=c.L){let q=srPt(c,s);if(!ins(q[0],q[1])){s+=.5;continue}let e=s;while(e<c.L&&(q=srPt(c,e+.5),ins(q[0],q[1])))e+=.5;const A=Math.max(0,s-9),B=Math.min(c.L,e+9),N=Math.round((B-A)/.5);let best=null;
  for(const sg of[1,-1]){const p0=srPt(c,s),p1=srPt(c,e),a0=ang(p0[0],p0[1]);let da=wrapA(ang(p1[0],p1[1])-a0);if(da*sg<0)da+=sg*6.2832;const L=[];for(let i=0;i<=N;i++){const u=A+(B-A)*i/N;if(u<=s||u>=e){L.push(srPt(c,u).slice());continue}const a=a0+da*(u-s)/(e-s),r=RR(a);L.push(ds14At(G,Math.cos(a)*r,Math.sin(a)*r))}
   for(let k=0;k<160;k++)for(let i=1;i<N;i++){let x=(L[i-1][0]+L[i+1][0])/2,z=(L[i-1][1]+L[i+1][1])/2;const a=ang(x,z),r=RR(a),d=Math.hypot(x-G.x,z-G.z);if(d<r){x=G.x+(x-G.x)*r/d;z=G.z+(z-G.z)*r/d}L[i]=[x,z]}
   const cum=[0];let bad=0;for(let i=1;i<=N;i++){cum.push(cum[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));if(!free(L[i][0],L[i][1])||ds14Road(L[i][0],L[i][1]))bad++}const sc=cum[N]+bad*20;if(!best||sc<best.sc)best={A,B,L,cum,sc,bad,sg}}
  out.push(best);s=e+1}
 return c.ds14=out}
function ds14DetPt(D,s){const u=Math.max(0,Math.min(1,(s-D.A)/(D.B-D.A)))*D.cum[D.cum.length-1];let i=1;while(i<D.cum.length-1&&D.cum[i]<u)i++;const f=(u-D.cum[i-1])/((D.cum[i]-D.cum[i-1])||1),a=D.L[i-1],b=D.L[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
function ds14Patrol(dt,st){const p=srNow,on=!!(DS14.S&&DS14.S.ph<5);if(!p||(st&&st.u===p.u)||(!on&&!DS14.dw))return;const c=SRCO[p.c],DD=ds14Det(c),sl=srS(c,p.t);let any=0;
 srMembers(p).forEach((P,k)=>{const s=sl-SRK[k][0],D=DD.find(D=>s>D.A&&s<D.B);if(!D||!P.g.visible){P.dsw=on?1:0;return}
  // already on the old road when the show begins: drift over to the detour; when the show is over, finish the detour first
  if(on&&P.dsw!==1)P.dsw=Math.min(1,(P.dsw||0)+dt/7);const w0=(P.dsw||0)*Math.max(0,Math.min(1,(s-D.A)/4,(D.B-s)/4));if(!w0)return;any=1;const w=w0*w0*(3-2*w0),lat=SRK[k][1],a=ds14DetPt(D,s-.5),b=ds14DetPt(D,s+.5),m=ds14DetPt(D,s),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,g=P.g,ox=g.position.x,oz=g.position.z,x=m[0]-dz/l*lat,z=m[1]+dx/l*lat;
  g.position.x=ox+(x-ox)*w;g.position.z=oz+(z-oz)*w;const px=P.dspx==null?ox:P.dspx,pz=P.dspz==null?oz:P.dspz;if(w0<1&&Math.hypot(g.position.x-px,g.position.z-pz)>.002&&Math.hypot(g.position.x-px,g.position.z-pz)<1)g.rotation.y=Math.atan2(g.position.x-px,g.position.z-pz);else if(w0>=1)g.rotation.y=Math.atan2(dx,dz);P.dspx=g.position.x;P.dspz=g.position.z});
 DS14.dw=any||on}
{const _sr=sunraTick;sunraTick=function(dt,t,st){_sr(dt,t,st);SAFE(()=>ds14Patrol(dt,st))}}
function ds14Free(S,now){S.R=S.R.filter(P=>{if(!P.dj)return false;if(now){ds14Drop(P);return false}P.dj.st='out';guOff(P);ds14Stick(P,0);return true})}
function ds14End(){const S=DS14.S;if(!S)return;if(S.sk&&(S.ph<3||S.br)&&DS14.did===S.sk)DS14.did=null;document.body.classList.remove('ds14on');ds14Off();ds14Bar2(0);ds14Cap(0);ds14Free(S,1);[...DS14.M,...DS14.X].forEach(P=>{guOff(P);ds14Stick(P,0);P.g.visible=false;phoneOf(P,false);if(P.dsT)P.dsT.visible=false;P.dx=null});if(player&&S.posed){guOff(player);if(player.b)player.b.position.y=0}if(DS14.props)DS14.props.visible=false;DS14.S=null;ds14Hush(.5);DS14.sb={};DS14.M.forEach(P=>ds14Mouth(P,0));e9Duck(1);DS14.next=(EMO9.t||0)+480}
function ds14Look(P,x,z){e9Look(P,x,z,.3)}
// --- the group photo: everyone within reach lines up where they already stood, left to right, and faces the camera with the gate behind
function ds14Form(S,t){const G=S.G,A=[],add=(P,kind)=>{const g=P.g.position;A.push({P,kind,s:(g.x-G.x)*G.lx+(g.z-G.z)*G.lz+(rnd()-.5)*1.3,f:(g.x-G.x)*G.dx+(g.z-G.z)*G.dz,age:P===player?(who&&who[1]==='k'?'child':'young'):P.age8||'young',h:(P.hy||1.6)*P.g.scale.y})};
 DS14.M.forEach(P=>add(P,'star'));add(player,'me');const near=P=>Math.hypot(P.g.position.x-G.x,P.g.position.z-G.z)<14&&!P.bagArm;S.X.forEach(P=>{if(P.dx.in&&near(P))add(P,'npc')});S.R.forEach(P=>{if(P.dj&&P.dj.st==='on'&&near(P))add(P,'npc')});
 const N=A.length,nf=N<=6?0:N<=12?Math.round(N*.4):Math.round(N*.33),nb=N<=12?0:Math.round(N*.3);
 // who kneels in front: children, whoever stood nearest the camera, now and then a member or the player; seniors never. Who stands at the back: the taller visitors.
 A.forEach(q=>{q.fr=(q.age==='child'?20:0)+(q.age==='senior'?-30:0)+(q.kind==='star'?(rnd()<.4?9:-6):q.kind==='me'?(rnd()<.3?9:-6):q.f*.5+rnd()*3);q.bk=q.kind!=='npc'||q.age==='child'?-20:q.h*6+rnd()*1.5+(q.age==='senior'?-4:0)});
 const byF=A.slice().sort((a,b)=>b.fr-a.fr),front=byF.slice(0,nf),rest=byF.slice(nf),back=rest.slice().sort((a,b)=>b.bk-a.bk).slice(0,nb),mid=rest.filter(q=>!back.includes(q));
 const cs=Math.max(-1.8,Math.min(1.8,A.reduce((s,q)=>s+q.s,0)/N)),[cx,cz]=ds14At(G,2.5,cs),a=Math.atan2(cx-GC[0],cz-GC[1]),fx=Math.sin(a),fz=Math.cos(a),rx=fz,rz=-fx;
 const style=N<=6?(rnd()<.5?'line':'arc'):['arc','arc','wedge','loose'][Math.floor(rnd()*4)];let W=0;
 [[front,1.02,.74,1],[mid,0,.66,0],[back,-.64,.66,0]].forEach(([L,d0,sp,kn],ri)=>{L.sort((p,q)=>p.s-q.s);const n=L.length,w=(n-1)*sp;W=Math.max(W,w);L.forEach((q,i)=>{const o=(i-(n-1)/2)*sp+(ri===2?(n%2===mid.length%2?sp/2:0):0),k=o/2.8,j=style==='loose'?.16:.05;q.row=ri;q.kn=kn&&q.age!=='child'?1:0;q.o=o+(rnd()-.5)*j;q.d=d0+(style==='arc'?.42*k*k:style==='wedge'?-.3*Math.abs(k):0)+(rnd()-.5)*j;let x=cx+rx*q.o+fx*q.d,z=cz+rz*q.o+fz*q.d;if(!free(x,z))[x,z]=nearFree(x,z,1);q.x=x;q.z=z})});
 // two poses each: the members use their own signature first; the others by age
 const own=DS14.M.map((P,i)=>DSM[i].own),PL={child:['manse','cheek','v2','wow'],young:['v2','heart','cheek','bloom','manse','thumb'],adult:['v2','hands','thumb','heart'],senior:['hands','hands','v2','thumb']};
 A.forEach(q=>{const i=DS14.M.indexOf(q.P);if(i>=0){const L=own[i];q.ps=[L[0],L[1+Math.floor(rnd()*2)]]}else{const ag=(q.P.ag==='middle'?'adult':q.age),L=(PL[ag]||PL.adult).slice(),a0=L.splice(Math.floor(rnd()*L.length),1)[0];q.ps=[a0,L[Math.floor(rnd()*L.length)]]}/* raised arms only where nobody stands behind */if(q.row!==(nb?2:1)||(q.kind!=='star'&&nf&&q.row===0))q.ps=q.ps.map((id,k)=>/heart|manse|wow|sun/.test(id)&&!(q.kind==='star'&&q.row)?(k?'v2':'cheek'):id);q.wd=rnd()*.35;if(NC.V[q.P.nc]&&NC.V[q.P.nc].faceX){const P=q.P;['happy','beam','playful'].forEach(f=>plFace(P,f));plFace(P,null)}});
 S.F=new Map(A.map(q=>[q.P,q]));S.pa=a;S.fm={cx,cz,a,fx,fz,rx,rz,W,N,rows:nb?3:nf?2:1,style};S.cd=null;S.px0=pos.x;S.pz0=pos.z;S.posed=1;S.inp=0;ds14Off();EMO9.pe=null;
 DS14.M.forEach(P=>guOff(P));emote(DS14.M[0],'우리 다 같이 사진 찍어요!',2.2,1);
 // the live camera glides to the photographer's place
 const pts=ds14Pts(S,.0),el=S.fm.rows>1?.2:.12,dir=new THREE.Vector3(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el)),C=shotCenter(pts);C.y+=.2;const D=fitD(C,dir,pts,camera.fov,camera.aspect,.86,.8,-.8,2.5,18);S.cam={p:C.clone().addScaledVector(dir,D),l:C,w:0,on:1};
 DS14.last={N,rows:S.fm.rows,style,me:+S.F.get(player).o.toFixed(2),mr:S.F.get(player).row}}
// the second picture is about two people: the player and the member who stood nearest. She steps in beside the player, both lean in and
// share one pose, and the camera comes to eye level. A child's partner goes down on her knees so the two faces are level.
function ds14DuoPose(kind,right){// right = the partner is on this person's own right side; the gesture is made with the outer hand, the inner arm rests behind the partner
 const m=v=>[v[0],-v[1],v[2],-v[3]],B={two:{face:'happy',i:[.22,-.26,-.12,0],o:[-.6,.44,-2.15,0]},cheek:{face:'grin',i:[.22,-.26,-.12,0],o:[-.25,.28,0,2.78]},bloom:{face:'happy',i:[.22,-.26,-.12,0],o:[-.78,-.2,-2.3,0]}}[kind],k=right?1:-1;
 return{id:'duo-'+kind,face:B.face,a0:right?B.i:m(B.o),a1:right?B.o:m(B.i),tz:.055*k,hz:.13*k,prop:kind==='two'?'v':undefined,flip:kind==='two'&&right,pu:0}}
// the photo props put the two raised fingers on the right hand; move them over when the left hand makes the sign
function ds14Flip(P,pp){if(!pp.flip)return;const a=P.arms[0]&&P.arms[0].el,b=P.arms[1]&&P.arms[1].el;if(a&&b)a.children.filter(o=>o.userData.guProp).forEach(o=>b.add(o))}
function ds14Duo(S,t){const F=S.fm,me=S.F.get(player);let b=null,bd=1e9;for(const[P,q]of S.F)if(q.kind==='star'){const d=Math.hypot(q.o-me.o,q.d-me.d);if(d<bd){bd=d;b=P}}if(!me||!b)return;const q=S.F.get(b),sg=q.o>=me.o?1:-1,kid=me.h<1.42,gap=kid?.42:.46,o=me.o+sg*gap;
 // whoever stands on that side of the player makes room
 for(const[P,z]of S.F)if(P!==b&&P!==player&&Math.abs(z.d-me.d)<.5&&(z.o-me.o)*sg>0&&Math.abs(z.o-o)<.55){z.o+=sg*.6;z.x+=F.rx*sg*.6;z.z+=F.rz*sg*.6}
 const KD=['two','cheek','bloom'].filter(k=>k!==DS14.dk),kind=DS14.dk=DS14.fk||KD[Math.floor(rnd()*KD.length)];guOff(b);q.x=pos.x+F.rx*sg*gap;q.z=pos.z+F.rz*sg*gap;q.o=o;q.d=me.d;q.in=0;q.kn=kid?1:0;me.kn=0;q.ps=[q.ps[0],ds14DuoPose(kind,sg>0)];me.ps=[me.ps[0],ds14DuoPose(kind,sg<0)];q.ra=-sg*.16;me.ra=sg*.16;q.wd=me.wd=0;S.duo={P:b,sg,kind};emote(b,'우리 둘이 한 장 더!',1.6,1);
 const V=ds14DuoView(S,camera.fov,camera.aspect,1.35);S.cam.p2=V.p;S.cam.l2=V.l;DS14.last.duo={star:DSM[b.ds14m].name,kind,kid,from:+bd.toFixed(2)}}
// portrait framing: both faces on the upper third, a hand of air above them, cut at the waist, the pair in the middle
function ds14DuoView(S,fov,asp,loose){const up=GU_P&&/heart|manse/.test(GU_P.pp.id),L=[player,S.duo.P].map(P=>{const q=S.F.get(P),g=q.in&&P!==player?P.g.position:P===player?pos:q,kd=q.kn?.4*P.g.scale.y:0;return{x:g.x,z:g.z,top:q.h+.16-kd+(P===player&&up?.24:0),eye:q.h-.1-kd,low:(q.h-kd)*(q.kn?.42:.56)}}),mx=(L[0].x+L[1].x)/2,mz=(L[0].z+L[1].z)/2,top=Math.max(L[0].top,L[1].top),low=Math.min(L[0].low,L[1].low),eye=(L[0].eye+L[1].eye)/2;
 const w=Math.hypot(L[0].x-L[1].x,L[0].z-L[1].z)+(up?.98:.78),h=Math.max((top-low)/.9,w/asp/.86)*(loose||1);let y=eye-.15*h;y=Math.max(y,top+.06*h-h/2);const a=Math.atan2(mx-GC[0],mz-GC[1]),D=h/2/Math.tan(fov*Math.PI/360);return{a,D,l:new THREE.Vector3(mx,y,mz),p:new THREE.Vector3(mx+Math.sin(a)*D,Math.max(.5,eye+.04),mz+Math.cos(a)*D)}}
function ds14Pts(S,cut,only){const F=S.fm,L=[];for(const[P,q]of S.F){if(only&&!only.includes(P))continue;const g=P===player?{x:pos.x,z:pos.z}:P.g.position,sx=q.in?g.x:q.x,sz=q.in?g.z:q.z,top=q.h+.13-(q.kn?.4*P.g.scale.y:0)+(q.pu||0),lo=cut?top*cut:.0;for(const o of[-.3,.3])for(const y of[lo,top]){const k=q.kn&&y===lo&&!cut?.42:0;L.push(new THREE.Vector3(sx+F.rx*o+F.fx*k,y,sz+F.rz*o+F.fz*k))}}return L}
function ds14Kneel(P,w){// trousers: one knee down, the other foot flat; skirts: both knees down, so no leg comes through the cloth
 const G=NC.V[P.nc]&&NC.V[P.nc].G;if(!G||!w)return;const kh=G.lR[1]+G.kR[1],L=P.legs;if(P.dsK==null){let z=0;P.g.traverse(o=>{if(o.userData.nc8==='bottom'&&o.geometry.attributes.position){const b=new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position);z=Math.max(z,b.min.y)}});P.dsK=z>.3?1:0}if(P.dsK){L.forEach((l,j)=>{l.rotation.set(.05*w,0,(j?1:-1)*.03);if(l.kn)l.kn.rotation.x=1.52*w});P.b.position.y=-(kh-.06)*w;return}L[0].rotation.set(.06*w,0,0);if(L[0].kn)L[0].kn.rotation.x=1.5*w;L[1].rotation.set(-1.42*w,0,0);if(L[1].kn)L[1].kn.rotation.x=1.42*w;P.b.position.y=-(kh-.07)*w}
function ds14Eye(P,c,w){const g=P.g.position,y=Math.max(-.6,Math.min(.6,wrapA(Math.atan2(c.x-g.x,c.z-g.z)-P.g.rotation.y))),hy=(P.hy||1.6)*P.g.scale.y+(P.b?P.b.position.y:0);P.head.rotation.y=y*(w??1);P.head.rotation.x=Math.max(-.25,Math.min(.2,-Math.atan2(c.y-hy,Math.hypot(c.x-g.x,c.z-g.z))))*(w??1)}
function ds14Cam(S,dt){const C=S.cam;if(!C)return;C.w=Math.max(0,Math.min(1,C.w+(C.on?dt/1.3:-dt/.9)));if(!C.on&&C.w<=0){S.cam=null;return}if(C.p2){const f=Math.min(1,dt*2.2);C.p.lerp(C.p2,f);C.l.lerp(C.l2,f)}const k=C.w*C.w*(3-2*C.w),q0=camera.quaternion.clone(),p0=camera.position.clone();camera.position.copy(C.p);camera.lookAt(C.l);const q1=camera.quaternion.clone();camera.position.lerpVectors(p0,C.p,k);camera.quaternion.copy(q0).slerp(q1,k);camera.updateMatrixWorld();if(player)player.g.visible=true}
function ds14Shoot(S,dt,t){const u=t-S.tp,F=S.fm,lead=DS14.M[0];let all=1;
 const inp=(joy&&joy.m>.25)||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;S.inp=inp&&u>1?S.inp+dt:0;if(S.inp>.45){toast(TC('사진 자리에서 나왔어요'));return false}
 const c=S.cd==null?-1:t-S.cd,shot=c>2.95?1:0;if(shot&&!S.l2){S.l2=1;ds14Duo(S,t)}
 for(const[P,q]of S.F){const g=P.g;let ar;
  if(q.kind==='me'){const dx=q.x-pos.x,dz=q.z-pos.z,l=Math.hypot(dx,dz);ar=q.in||l<.08;if(!ar){const st=Math.min(l,(u>6?3.2:1.7)*dt),h=Math.atan2(dx,dz);pos.x+=dx/l*st;pos.z+=dz/l*st;heading+=wrapA(h-heading)*Math.min(1,dt*8);g.position.x=pos.x;g.position.z=pos.z;P.guTurn=0;g.rotation.y=heading;animate(P,1.7,dt)}else{heading+=wrapA(F.a+(q.ra||0)-heading)*Math.min(1,dt*5);g.rotation.y=heading;P.guIdle=1}}
  else{ar=q.in;if(!ar){ar=ds14Step(P,q.x,q.z,(P.age8==='senior'?1.25:1.7)*(u>5?1.5:1),dt,.13);if(!ar&&u>7.5){g.position.x+=(q.x-g.position.x)*Math.min(1,dt*4);g.position.z+=(q.z-g.position.z)*Math.min(1,dt*4);ar=Math.hypot(q.x-g.position.x,q.z-g.position.z)<.15}}else{animate(P,0,dt);g.position.x+=(q.x-g.position.x)*Math.min(1,dt*4);g.position.z+=(q.z-g.position.z)*Math.min(1,dt*4)}}
  if(ar){if(!q.in){q.in=1;q.t=t}g.rotation.y+=wrapA(F.a+(q.ra!=null?q.ra:-q.o*.035)-g.rotation.y)*Math.min(1,dt*5);
   if(c>.15+q.wd){const id=q.ps[shot];if(q.id!==id){q.id=id;q.pt=t}const w=Math.min(1,(t-q.pt)/.5),e=w*w*(3-2*w);const pp=q.kind==='me'&&GU_P?GU_P.pp:ds14Pose(id);guApply(P,pp,e,t);ds14Flip(P,pp);q.pu=typeof id==='object'?id.pu:/heart|manse|sun|sprout/.test(id)?.3:0}
   else{pose(P,q.kind==='npc'&&(P.ph*7|0)%4===0?'laugh':'look',t);P.head.rotation.y*=.35;q.pu=0}
   q.kw=(q.kw||0)+((q.kn?1:0)-(q.kw||0))*Math.min(1,dt*6);if(q.kw>.02)ds14Kneel(P,q.kw>.97?1:q.kw);if(c>.15+q.wd)ds14Eye(P,S.cam?S.cam.p:camera.position)}
  else all=0;
  if(P.dj)ds14Keep(P)}
 if(u>1.8&&!S.l1){S.l1=1;if(F.rows>1)emote(DS14.M[1+Math.floor(rnd()*3)],'앞줄은 앉아 주세요~',2,1)}
 if(S.cd==null){if(all&&u>1.6||u>11)S.cd=t;return true}
 if(c>.7&&!S.c3){S.c3=1;toast('3')}if(c>1.3&&!S.c2){S.c2=1;toast('2')}if(c>1.9&&!S.c1){S.c1=1;toast('1');emote(lead,'다시, 봄!',.7,1)}
 if(c>2.6&&!S.p1){S.p1=1;ds14Snap(S,0)}
 // the second shutter waits until she is beside the player and both have settled into the pose
 if(shot&&!S.p2){const q=S.duo&&S.F.get(S.duo.P);if(!q||(q.in&&t-q.t>1.1&&c>4.6)||c>8){S.p2=t;if(S.duo)ds14Snap(S,1);ds14Print(S)}}
 return !S.p2||t-S.p2<1}
// the star print has no '한 장 더': the group poses once and leaves (user, 12-23). The ordinary camera keeps the button
{const _sn=snapNow;snapNow=function(){$('#snapAgain').hidden=false;return _sn()}}
function ds14PhotoOff(S){if(S.F)for(const[P]of S.F){guOff(P);P.legs.forEach(l=>{l.rotation.set(0,0,0)});if(P.b){P.b.rotation.set(0,0,0);P.b.position.y=0}}S.F=null;if(S.cam)S.cam.on=0;ds14Free(S)}
// one frame: a longer lens than the game camera, the group filling the width, the gate above their heads; blockers, bubbles and tags hidden
function ds14Snap(S,k){const F=S.fm,hid=[],hide=o=>{if(o&&o.visible){o.visible=false;hid.push(o)}};let only=null;
 if(k)only=[player,S.duo.P];
 const W=k?780:1200,H=k?520:800,one=F.rows===1,pts=ds14Pts(S,0),C=shotCenter(pts),h=Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y));C.y+=h*.08;const fv=k?24:F.N>12?34:30,V=k?ds14DuoView(S,fv,1.5):null,el=F.rows===3?.23:F.rows===2?.16:.05,a=V?V.a:F.a,dir=new THREE.Vector3(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el));
 const D=V?V.D:fitD(C,dir,pts,fv,1.5,.93,.9,-.95,1.6,26),cam=new THREE.PerspectiveCamera(fv,1.5,.1,700);if(V){C.copy(V.l);cam.position.copy(V.p)}else cam.position.copy(C).addScaledVector(dir,D);cam.lookAt(C);cam.updateMatrixWorld(true);
 try{const cp=cam.position,fx=Math.sin(a),fz=Math.cos(a),rx=fz,rz=-fx,sprites=[];scene.traverse(o=>{if(o.isSprite&&o.visible)sprites.push(o)});sprites.forEach(hide);markers.forEach(hide);
  const PPL=[npcs,idlers,plazaWalkers,crowd,DS14.X,typeof DG10!=='undefined'?DG10.M:[],typeof DG10!=='undefined'?DG10.L:[],CAST,actors.map(a=>a.P)],Gs=new Set();for(const L of PPL)for(const P of L){if(!P||!P.g)continue;Gs.add(P.g);if(S.F.has(P)||!P.g.visible)continue;const dx=P.g.position.x-C.x,dz=P.g.position.z-C.z,df=dx*fx+dz*fz,dr=Math.abs(dx*rx+dz*rz);if(df>-4&&df<D+1&&dr<F.W/2+1.4)hide(P.g)}
  if(only)for(const[P]of S.F)if(!only.includes(P))hide(P.g);// the rest of the group steps out of this one: no half-cut people at the edges
  for(const[P]of S.F)Gs.add(P.g);player.g.traverse(o=>{if(o.userData.shopBag)hide(o)});MASC.forEach(o=>Gs.add(o.g));
  // small things between the lens and a face
  {const rc=new THREE.Raycaster(),obs=scene.children.filter(o=>!Gs.has(o)&&o!==DS14.props&&!o.isLight);rc.camera=cam;let n=0;for(const[P,q]of S.F){if(only&&!only.includes(P))continue;if(++n>12)break;const v=new THREE.Vector3(P.g.position.x-cp.x,q.h*.9-(q.kn?.4:0)-cp.y,P.g.position.z-cp.z),l=v.length();rc.set(cp,v.normalize());rc.far=l-.5;for(let i=0;i<3;i++){let hs=[];try{hs=rc.intersectObjects(obs,true)}catch(e){break}const o=hs.length&&hs.find(h=>h.object.isMesh&&h.object.visible);if(!o)break;const g=o.object.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius>7)break;hide(o.object)}}}
  for(const[P]of S.F)ds14Eye(P,cp);
  // bodies in the depth pass stand unposed and would leave a sharp patch of wall around the pair, so they sit that pass out (the mask below brings them back)
  const pass=when=>{const dm=[],ob=scene.onBeforeRender;scene.onBeforeRender=function(){if((when||scene.overrideMaterial)&&!dm.length)for(const P of only||S.F.keys())if(P.g.visible){P.g.visible=false;dm.push(P.g)}};try{return mRender(cam,W,H)}finally{scene.onBeforeRender=ob;dm.forEach(o=>o.visible=true)}};
  // close-up: the place alone and the pair are taken separately, so the blurred background carries no coloured glow of their clothes
  const R=pass(0),B=k?pass(1):null,zf=k?cam.position.distanceTo(C):cam.position.distanceTo(new THREE.Vector3(F.cx,1.2,F.cz));
  // the depth pass does not bend bodies, so the group is marked in a second small pass and kept sharp from front row to back row
  let A=null;if(R.dep){const M=DS14.mm||(DS14.mm=[new THREE.MeshBasicMaterial({color:'#fff',fog:false}),new THREE.MeshBasicMaterial({color:'#fff',fog:false,skinning:true})]),sv=[],bg=scene.background,cc=new THREE.Color();for(const P of only||[...S.F.keys()])P.g.traverse(o=>{if(o.isMesh&&o.material){sv.push([o,o.material,o.layers.mask]);o.material=o.isSkinnedMesh?M[1]:M[0];o.layers.set(5)}});
   try{renderer.getClearColor(cc);const ca=renderer.getClearAlpha(),sm=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;scene.background=DS14.bk||(DS14.bk=new THREE.Color(0));renderer.setClearColor(0,1);cam.layers.set(5);const w=k?W:W>>1,hh=k?H:H>>1,rt=new THREE.WebGLRenderTarget(w,hh),px=new Uint8Array(w*hh*4);renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,cam);renderer.readRenderTargetPixels(rt,0,0,w,hh,px);renderer.setRenderTarget(null);rt.dispose();renderer.setClearColor(cc,ca);renderer.shadowMap.autoUpdate=sm;
    if(k){A=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let n=0,c=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const X=x+u,Y=H-1-y+v;if(X<0||Y<0||X>=W||Y>=H)continue;const g=u||v?1:2;c+=g;if(px[(Y*W+X)*4]>40)n+=g}A[y*W+x]=Math.max(0,Math.min(1,(n/c-.25)/.6))}}
    else for(let y=0;y<H;y++){const sy=(hh-1-(y>>1))*w;for(let x=0;x<W;x++)if(px[(sy+(x>>1))*4]>40)R.dep[y*W+x]=zf}}finally{renderer.setRenderTarget(null);scene.background=bg;sv.forEach(([o,m,l])=>{o.material=m;o.layers.mask=l})}}
  const fmm=12/Math.tan(fv*Math.PI/360),K=k?34:9;(S.raw=S.raw||[]).push({R,B,A,W,H,zf,fmm,N:fmm*fmm*(H/24)/(K*(zf*1000-fmm)),k})}
 catch(e){renderer.setRenderTarget(null);console.error('ds14snap',e)}
 hid.forEach(o=>o.visible=true);const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');shutter()}
// develop both frames after the shutter and lay them out as one print: the group large, the close-up and the signatures below
function ds14Print(S){const Q=S.raw||[];if(!Q.length)return;const F=S.fm,lk=DS14.look||'nat',cv=[];const dev=i=>{if(i<Q.length){const q=Q[i];try{const o={zf:q.zf,fmm:q.fmm,N:q.N,look:lk},cut=q.A&&q.B&&q.B.dep,px=cut?mDevelop(q.B.col,q.B.dep,q.W,q.H,o):mDevelop(q.R.col,q.R.dep,q.W,q.H,o);if(cut){const f=mDevelop(q.R.col,null,q.W,q.H,o);for(let i=0;i<q.A.length;i++){const a=q.A[i];if(a)for(let c=0;c<3;c++)px[i*4+c]+=(f[i*4+c]-px[i*4+c])*a}}const c=document.createElement('canvas');c.width=q.W;c.height=q.H;const x=c.getContext('2d'),id=x.createImageData(q.W,q.H);id.data.set(px);x.putImageData(id,0,0);cv[q.k]=c}catch(e){console.error(e)}q.R=q.B=q.A=null;setTimeout(()=>dev(i+1),30);return}
  if(!cv[0])return;const W=1300,m=50,b=cv[1]?347:200,H=m+800+34+b+m,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fdfcf9';g.fillRect(0,0,W,H);g.drawImage(cv[0],m,m);let x0=m;const y0=m+800+34;if(cv[1]){g.drawImage(cv[1],m,y0,520,347);x0=m+520+44}
  const d=new Date(),z=n=>String(n).padStart(2,'0'),ds=d.getFullYear()+'.'+z(d.getMonth()+1)+'.'+z(d.getDate());g.textBaseline='alphabetic';g.fillStyle='#b02a63';g.font='800 50px "Noto Sans KR",sans-serif';g.fillText(TC('다시봄')+' × '+TC('남대문'),x0,y0+56);g.fillStyle='#6b6168';g.font='500 25px "Noto Sans KR",sans-serif';g.fillText(ds+' · '+TC('숭례문 광장 버스킹'),x0,y0+98);
  // the members sign in their own colour
  DSM.forEach((q,i)=>{const sx=x0+(i%2)*270,sy=y0+(cv[1]?182:0)+Math.floor(i/2)*92;if(!cv[1]&&i>1)return;g.save();g.translate(sx,cv[1]?sy:y0+160);g.rotate(-.07+.03*i);g.transform(1,0,-.22,1,0,0);g.fillStyle=q.acc;g.strokeStyle=q.acc;g.font='700 44px "Nanum Pen Script","Noto Sans KR",cursive';g.fillText(q.name,14,0);const w=g.measureText(q.name).width;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(6,14);g.bezierCurveTo(w*.4,26,w*.8,2,w+46,16);g.stroke();g.restore();g.font='30px sans-serif';g.fillText(q.mk,sx+w+34,(cv[1]?sy:y0+160)-2)});
  const url=c.toDataURL('image/jpeg',.9);DS14.print=url;$('#snapAgain').hidden=true;$('#snapImg').src=url;const a=$('#snapDl');a.href=url;a.download='dasibom-'+ds.replace(/\./g,'')+'.jpg';$('#snapv').hidden=false;toast(TC("'다시봄'과 함께 찰칵! 기념 사진을 남겼어요"))};setTimeout(()=>dev(0),350)}
function ds14Tick(dt,t){if(DS14.S)for(const P of DS14.M)ds14Sway(P,dt);if(DS14.S&&DS14.S.ph!==2)DS14.M.forEach(P=>{P.b.position.x=0;if(DS14.S.ph!==4)P.g.position.y=0});if(!DS14.on)ds14Hush(.3);if(!DS14.on||(DS14.manual&&!DS14.mc))return;ds14Song(DS14.S,t,dt);if(!ds14Ready()){if(era==='now'&&player)ds14Build();return}
 if(!DS14.next)DS14.next=t+35;const S=DS14.S;
 if(!S){const fo=DS14.force,R=ds14Rite(t),slot=!fo&&!!R&&R.k!==DS14.did&&t<R.e+DSWIN,off=()=>{DS14.wait=0;ds14Btn(null)};
  if(slot?t<R.e-DSLEAD:!fo&&(t<DS14.next||ds14Hours())){off();return}const pre=slot&&t<R.e;if(!ds14OK(pre)){off();if(slot&&!pre&&WX8.rain&&ds14OK(0,1)&&Math.hypot(pos.x-GC[0],pos.z-GC[1])<70)ds14Btn(`⭐ ${TC('다시봄')} · ${TC('비가 그치면 시작해요')}`);return}
  const G=ds14Geo(),d=Math.hypot(G.x-pos.x,G.z-pos.z);
  // the patrol is just crossing this ground: let it pass first (half a minute at most)
  const rs=slot&&t<R.e+DSGAP&&Math.hypot(GC[0]-pos.x,GC[1]-pos.z)<60;if(d<45||rs){if(!slot&&srNow&&srMembers(srNow).some(P=>P.g.visible&&Math.hypot(P.g.position.x-G.x,P.g.position.z-G.z)<8))return;off();DS14.force=0;if(slot)DS14.did=R.k;ds14Start(t,slot&&t<R.e+DSGAP?R:null).sk=slot?R.k:null;return}
  if(pre||(slot&&DS14.wq===R.k))return;
  if(!DS14.wait){DS14.wait=t;toast(TC("⭐ 오늘의 스타 '다시봄'이 잔디광장 끝에서 깜짝 버스킹을 한대요!"))}
  if(t-DS14.wait>150){off();if(slot)DS14.wq=R.k;else DS14.next=t+300;return}
  ds14Btn(`⭐ ${TC('다시봄')} · ${TC('곧 시작')} · ${Math.round(d)}m · ${TC('보러 가기')}`);return}
 const G=S.G,d=Math.hypot(G.x-pos.x,G.z-pos.z),u=t-S.tp;
 if(era!=='now'||!player){ds14End();return}
 // the clock of the rite decides: follow it while the group is on its way, and open up the stage the moment the rite is over
 if(S.rk&&S.ph===0){const R=ds14Rite(t);if(R&&R.k===S.rk){S.e=R.e;S.at=R.e+DSGAP}if(S.pre&&t>=S.e&&!cerAct){S.pre=0;S.pk=t;S.nx=t+2;S.ptst=t+9;DS14.props.visible=true;ds14Crowd(S,t);if(d<110)toast(TC("파수의식이 끝났어요. 잠시 뒤 잔디광장 끝에서 '다시봄' 공연이 시작돼요!"))}}
 // the view turns slowly from the gate to the stage, unless the player is doing something; any touch of the controls ends it
 S.tl=t;if((S.rk||S.av)&&!S.pre&&!S.cx&&S.ph<3){const mv=(joy&&joy.m>.1)||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright,w=wrapA(Math.atan2(G.x-pos.x,G.z-pos.z)+Math.PI-yaw);if(mv||S.hd||d>110||t>(S.av||S.e)+8||Math.abs(w)<.06||(S.cy!=null&&Math.abs(wrapA(yaw-S.cy))>.004))S.cx=1;else if(t>(S.av||S.e)+(S.av?.2:1)){yaw+=Math.sign(w)*Math.min(Math.abs(w)*dt*1.6,.8*dt);S.cy=yaw}}
 if(S.pk){const k=(t-S.pk)/.7;DS14.props.children.forEach((o,i)=>{const x=Math.max(.01,Math.min(1,k*1.4-i*.08));o.scale.setScalar(x*(1.25-.25*x))});if(k>1.4){S.pk=0;DS14.props.children.forEach(o=>o.scale.setScalar(1))}}
 if(S.ph<4&&!ds14OK(S.rk&&S.ph===0&&t<S.e+1)&&S.ph!==5){S.br=S.ph<3?1:0;S.pk=0;S.ph=5;S.tp=t;emote(DS14.M[0],'다음에 또 만나요~',1.6,1);ds14Off();ds14Bar2(0);ds14Cap(0);DS14.X.forEach(P=>ds14Stick(P,0));ds14Free(S)}
 ds14Btn(S.ph===0&&S.at&&!S.pre&&t<S.at?`⭐ ${TC('다시봄')} · ${TCF('{0}초 뒤 시작',Math.ceil(S.at-t))}${d>20?` · ${Math.round(d)}m · ${TC('보러 가기')}`:''}`:d>45&&S.ph<3&&!S.pre?`⭐ ${TC('다시봄')} · ${TC('지금 공연 중')} · ${Math.round(d)}m · ${TC('보러 가기')}`:null);
 EV9.next=Math.max(EV9.next||0,t+30);
 const M=DS14.M,lead=M[0];
 // crowd extras: walk in at their own time, then watch; at the end they drift away
 for(const P of S.X){const D=P.dx;if(S.ph===5){if(!P.g.visible)continue;const ar=ds14Step(P,D.sx,D.sz,1.3,dt,.6);phoneOf(P,false);if(ar||(!e9InView(P.g.position.x,P.g.position.z)&&Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)>18))P.g.visible=false;continue}
  if(t<D.at){animate(P,0,dt);continue}if(!D.in){if(ds14Step(P,D.x,D.z,1.35,dt,.35))D.in=1;if(S.ph<4)ds14Round(P,D.x,D.z,dt,G);continue}
  if(S.ph===4&&S.F&&S.F.has(P))continue;
  const w=Math.atan2(G.x-P.g.position.x,G.z-P.g.position.z);P.g.rotation.y+=wrapA(w-P.g.rotation.y)*Math.min(1,dt*3);
  if(S.ph===2&&t>=S.tp)ds14React(P,D.k,t-S.tp,t,D.cp);else if(S.ph===3){ds14Stick(P,0);pose(P,D.cp<.25?'cheer':'clap',t*(P.age8==='senior'?1:1.4)+D.cp*3)}else pose(P,'look',t);if(S.ph!==2||D.k==='film'||D.k==='beat')ds14Look(P,G.x,G.z)}
 // people already on the plaza: they notice, walk over, react in their own way, and go back to where they were
 if(S.ph<3&&S.R.length<(COARSE?4:8)&&S.nx<t){S.nx=t+(COARSE?2.2:1.1)+rnd()*.8;ds14Join(S,t)}
 for(let i=S.R.length-1;i>=0;i--){const P=S.R[i],J=P.dj;if(!J||!P.g.visible){if(J)ds14Drop(P);S.R.splice(i,1);continue}ds14Hold(P,t);if(S.ph===4&&S.F&&S.F.has(P)){continue}
  if(J.wt&&t<J.t0){P.g.rotation.y+=wrapA(Math.atan2(G.x-P.g.position.x,G.z-P.g.position.z)-P.g.rotation.y)*Math.min(1,dt*3);pose(P,'look',t)}
  else if(J.st==='in'){if(ds14Step(P,J.x,J.z,(P.age8==='senior'?1.05:P.age8==='child'?1.7:1.4)*(J.wt?1.4:1),dt,.35)||t-J.t0>(J.wt?75:32))J.st='on';if(S.ph<4)ds14Round(P,J.x,J.z,dt,G)}
  else if(J.st==='on'){const w=Math.atan2(G.x-P.g.position.x,G.z-P.g.position.z);P.g.rotation.y+=wrapA(w-P.g.rotation.y)*Math.min(1,dt*3);if(S.ph===2&&t>=S.tp)ds14React(P,J.k,t-S.tp,t,J.o);else if(S.ph===3){ds14Stick(P,0);pose(P,J.o<.2?'cheer':'clap',t*(P.age8==='senior'?1:1.4)+J.o*3)}else pose(P,'look',t);if(S.ph!==2||J.k==='film'||J.k==='beat')ds14Look(P,G.x,G.z)}
  else{const h=ds14Home(P);J.ot=J.ot||t;if(ds14Step(P,h[0],h[1],1.35,dt,.3)||t-J.ot>(J.wt?70:30)||(t-J.ot>4&&!e9InView(P.g.position.x,P.g.position.z)&&!e9InView(h[0],h[1]))){ds14Drop(P);S.R.splice(i,1);continue}}
  ds14Keep(P)}
 if(S.ph===2&&t>=S.tp&&d<34)ds14Chat(S,t);
 // name tags while they introduce themselves and between verses; the caption once when the song starts
 {const near=d<30,on=near&&(S.ph===1||S.ph===3||(S.ph===0&&u>4)||(S.ph===2&&(u<4*DSBAR||u>(DSN-1)*DSBAR)));M.forEach(P=>{if(P.dsT)P.dsT.visible=on&&P.g.visible})}
 if(S.ph===1&&!S.cap&&d<34){S.cap=t;ds14Cap(1)}if(S.cap>0){if((S.cn=(S.cn||0)+1)%20===0)ds14CapY();if(t-S.cap>8){S.cap=-1;ds14Cap(0)}}
 // the speech cards of the historic figures step aside while the player is watching, so they do not cover the stage
 {const h=d<34&&S.ph>0&&S.ph<5;if(h!==!!S.hb){S.hb=h;document.body.classList.toggle('ds14on',h)}}
 ds14Bar2(S.ph===2&&t>=S.tp-.3&&u<(DSN-.4)*DSBAR&&d<30&&!drive&&!ride);
 // petals over the stage from the chorus to the end of the applause
 {const on=(S.ph===2&&u>8*DSBAR)||S.ph===3||S.ph===4,A=DS14.pt.geometry.attributes.position;if(on||S.pet){S.pet=on?1:0;DS14.pt.parent.position.set(G.x,0,G.z);DS14.pv.forEach((v,i)=>{if(!on){A.array[i*3+1]=-9;return}v[1]-=v[4]*dt;if(v[1]<.05)v[1]=3.4+rnd();A.setXYZ(i,v[0]+.3*Math.sin(t*1.1+v[3]),v[1],v[2]+.25*Math.cos(t*.9+v[3]))});A.needsUpdate=true}}
 ds14Fx(dt,S.ph===2&&u>=0?u:null,G);
 // their bodies are put together one by one while they are still walking up, not all four when they reach the stage
 if(S.ph===0&&!S.pre&&(S.bn||0)<8&&t>(S.bt||0)&&typeof NB3!=='undefined'&&NB3.all5&&NB3.on)SAFE(()=>{const k=S.bn||0;S.bn=k+1;S.bt=t+.4;NB3.pack('star'+(k>>1),k%2?'far':'near')});
 if(S.ph===0){// members walk up to their line, one after another
  let all=1;M.forEach((P,i)=>{if(t<P.dsIn){all=0;return}const[x,z]=ds14Slot(i,0,G);const l=S.at?Math.hypot(P.g.position.x-x,P.g.position.z-z)/Math.max(.5,S.at-1.2-t):0;if(!ds14Step(P,x,z,Math.max(1.45,Math.min(2.1,l)),dt,.3))all=0;else{P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*4);ds14Stand(P,i,t,dt)}});
  if((all||u>28)&&t>=(S.at||0)){S.ph=1;S.tp=t;ds14Emit(G);M.forEach((P,i)=>{const[x,z]=ds14Slot(i,0,G);P.g.position.set(x,0,z);P.g.rotation.y=G.ry})}return}
 if(S.ph===1){// hello: a bow, two lines, a wave
  M.forEach((P,i)=>{if(u>=1.6&&u<=3.2||u>5.3+i*.12)ds14Stand(P,i,t,dt);else{P.dsq=null;pose(P,u<1.6?'bow':'wave',t+i*.3)}P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*4)});
  if(u>.3&&!S.h1){S.h1=1;emote(lead,'안녕하세요, 다시봄입니다!',2,1)}if(u>2.2&&!S.h2){S.h2=1;emote(M[2],'8년 만에 다시 모였어요!',2,1)}if(u>4.2&&!S.h3){S.h3=1;emote(M[3],"노래할게요, '다시, 봄'!",1.8,1)}
  if(u>6&&(u>10||!AC||AC.state!=='running'||DS14.manual||(DS14.sb[DS14.ver]||{}).buf)){S.ph=2;S.tp=t+.25;S.bar=-1}return}
 if(S.ph===2){// the song, 24 bars at 136 bpm (42 s)
  const bar=Math.floor(u/DSBAR);if(u>=0&&bar!==S.bar&&bar<DSN){S.bar=bar;if(AC&&AC.state==='running'&&!DS14.sn){S.synth=1;try{ds14Bar(G.x,G.z,bar,AC.currentTime+.04)}catch(e){}}
   if(bar===0)M.forEach(P=>e9Icon(P,'🎵',1));if(bar===8||bar===12)emote(lead,'다시, 봄!',1.4,1);
   if(bar===0||bar===8)ds14Emit(G,bar?1:0);
   // the copying spreads: from the third bar on, one more person each bar catches the move (short-video craze), up to about 40%
   if(bar>=3&&bar<DSN-2){const L=[...S.X.filter(P=>P.dx.in).map(P=>[P,P.dx]),...S.R.filter(P=>P.dj&&P.dj.st==='on').map(P=>[P,P.dj])],n=L.filter(a=>a[1].k==='copy').length;if(n<L.length*.42){const c=L.filter(a=>/^(beat|film)$/.test(a[1].k)&&a[0].age8!=='senior');if(c.length)c[Math.floor(rnd()*c.length)][1].k='copy'}}}
  {const dd=Math.hypot(G.x-pos.x,G.z-pos.z);ds14Duck(Math.min(1,Math.max(0,(dd-12)/24)))}
  M.forEach((P,i)=>{ds14Move(P,i,u,G,dt);if(u<0)ds14Stand(P,i,t,dt,G.ry);else ds14Dance(P,i,u,G,G.ry)});
  // who is singing: one voice a line in the verse, all four in the chorus
  {const l=(DS14.sn?DS14.sn.k==='sing':DS14.manual)?ds14Line(u):null;M.forEach((P,i)=>ds14Mouth(P,l&&(l[2]==null||l[2]===i)?ds14Open(l,u):0));if(l&&l!==S.line){S.line=l;if(l[2]!=null)emote(M[l[2]],'♪',1.2,1)}}
  if(u>DSN*DSBAR+.6){S.ph=3;S.tp=t;M.forEach(P=>ds14Mouth(P,0))}return}
 if(S.ph===3){// thanks and applause; the street music comes back once the last note has faded
  if(u>1.6&&!S.un){S.un=1;e9Duck(1)}
  if(!S.go3){S.go3=1;M.forEach(P=>guOff(P))}M.forEach((P,i)=>{pose(P,u<2?'bow':'wave',t+i*.4);P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*3)});
  if(!S.e1){S.e1=1;emote(lead,'고맙습니다! 다시봄이었어요~',2.2,1);ds14Claps((G.x+pos.x)/2,(G.z+pos.z)/2,8,3.2);try{EMO8.sig.push({x:G.x,z:G.z,r:22,k:'clap',t0:t})}catch(e){}
   if(d<30){const L=JSON.parse(localStorage.getItem('ndm-ds14-log')||'[]');L.push(Date.now());localStorage.setItem('ndm-ds14-log',JSON.stringify(L.slice(-50)));setTimeout(()=>toast(TC("⭐ 오늘의 스타 기록: '다시봄' 광장 버스킹을 봤어요")),2600)}}
  if(u>4.5){S.tp=t;if(d<18&&!drive&&!ride&&!SHOW&&!MPH){S.ph=4;ds14Form(S,t)}else{S.ph=5;ds14Free(S)}}return}
 if(S.ph===4){if(!ds14Shoot(S,dt,t)){S.ph=5;S.tp=t;ds14PhotoOff(S)}return}
 // leave: wave, walk off out of sight, then pack away
 if(!S.ex){M.forEach(P=>guOff(P));S.ex=M.map(P=>ds14Far(P.g.position.x,P.g.position.z,18,26,0,1));M.forEach(P=>emote(P,'👋',1,1))}
 let gone=1;M.forEach((P,i)=>{if(!P.g.visible)return;if(u<1.2){pose(P,'wave',t);return}const ar=ds14Step(P,S.ex[i][0],S.ex[i][1],1.35,dt,.5),g=P.g.position;if(ar||(!e9InView(g.x,g.z)&&Math.hypot(g.x-pos.x,g.z-pos.z)>16))P.g.visible=false;else gone=0});
 if(DS14.props.visible&&!e9InView(G.x,G.z))DS14.props.visible=false;
 if((gone&&S.X.every(P=>!P.g.visible)&&!S.R.length)||u>(S.R.some(P=>P.dj&&P.dj.wt)?75:40))ds14End()}
// a fan copying the moves: the hook and the easy steps only, softer and a little behind the beat
function ds14Copy(P,u){const bt=Math.max(0,u/DSB-.25),bar=Math.floor(bt/4),b=bt%4,n=DSCO[bar]||'cut3',e=/^tok2?$/.test(n)?n:n==='wavel'||n==='burst'?'claps':n==='fan'?'flower':n==='sweep'||bar<8?'toes':'cut3',dt=Math.abs(u-(P.dsu==null?-9:P.dsu));P.dsu=u;if(dt>.6)P.dsq=null;phoneOf(P,false);ds14Put(P,DSV[e](b,0,0),dt>.6?0:dt,null,.55)}
{const _e9d=emo9Tick;emo9Tick=function(dt,t){_e9d(dt,t);SAFE(()=>ds14Tick(dt,t));SAFE(()=>ds14Zone(dt,DS14.manual?DS14.mt||t:t));SAFE(()=>ds14Self(dt,DS14.manual?DS14.mt||t:t));if(DS14.S&&DS14.S.cam)SAFE(()=>ds14Cam(DS14.S,dt))}}
{const _se=typeof setEra==='function'?setEra:null;if(_se){setEra=function(...a){try{if(DS14.S)ds14End();ds14Btn(null);DS14.wait=0}catch(e){}return _se.apply(this,a)}}}
DS14.go=()=>{DS14.force=1;DS14.next=1;DS14.wait=0;return 'ok'};
// test hook: DS14.manual=1, then DS14.step(sec) runs the show on its own clock at 30 steps a second
DS14.step=function(sec){DS14.mt=DS14.mt||(EMO9.t||0);DS14.mc=1;try{for(let i=0;i<sec*30;i++){DS14.mt+=1/30;ds14Tick(1/30,DS14.mt);ds14Zone(1/30,DS14.mt);ds14Gaze(1/30,DS14.mt);ds14Self(1/30,DS14.mt)}}finally{DS14.mc=0}return DS14.S?DS14.S.ph:'-'};DS14.end=ds14End;
