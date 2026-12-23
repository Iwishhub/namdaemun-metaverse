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
const DS14={on:localStorage.getItem('ndm-ds14')!=='off',S:null,next:0,wait:0,btn:null,M:[],X:[],props:null,mk:0,n:0};window.DS14=DS14;
Object.assign(I18N.CT,{
 "⭐ 오늘의 스타 '다시봄'이 숭례문 광장에서 깜짝 버스킹을 한대요!":["⭐ Today's star DASIBOM is about to busk on Sungnyemun Plaza!","⭐ 今日のスター「タシボム」が崇礼門広場でサプライズ路上ライブ!","⭐ 今日明星「再见春天」将在崇礼门广场快闪路演!"],
 "다시봄":["DASIBOM","タシボム","再见春天"],"보러 가기":["Go and watch","見に行く","去看看"],"지금 공연 중":["Playing now","ライブ中","正在演出"],"곧 시작":["Starting soon","まもなく開始","即将开始"],
 "8년 만에 다시 모인 4인조 · 예전 노래가 짧은 영상으로 다시 떴어요":["Four members back together after 8 years · their old song is trending again in short videos","8年ぶりに再結成した4人組 · 昔の曲がショート動画で再ブレイク","时隔8年重聚的四人组 · 老歌在短视频里再度走红"],
 "공연 즐기기":["Join the show","ライブを楽しむ","一起嗨"],"따라 추기":["Dance along","一緒に踊る","跟着跳"],"리듬 타기":["Clap along","リズムに乗る","打节拍"],"응원봉":["Light stick","ペンライト","应援棒"],"떼창":["Sing along","一緒に歌う","大合唱"],"노래판":["With vocals","歌あり","人声版"],"악기판":["Band only","演奏のみ","伴奏版"],"노래판과 악기판 바꿔 듣기":["Switch between vocals and band only","歌ありと演奏のみを切り替え","切换人声版和伴奏版"],
 "사진 자리에서 나왔어요":["You stepped out of the photo","写真から抜けました","已离开合影"],"숭례문 광장 버스킹":["Sungnyemun Plaza busking","崇礼門広場ライブ","崇礼门广场路演"],
 "숭례문 광장으로 자동 이동해요 · 조이스틱을 움직이면 멈춰요":["Walking you to Sungnyemun Plaza · move the joystick to take over","崇礼門広場へ自動で向かいます · スティックで止まります","正在自动前往崇礼门广场 · 移动摇杆即可停止"],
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
const DSM=[{v:'f1',name:'벚',mk:'🌸',top:'#efa0bf',acc:'#c23a74',st:0,hair:'#d97a98',own:['bloom','heart','v']},{v:'f3',name:'새싹',mk:'🌱',top:'#8ad5ba',acc:'#157a5c',st:1,hair:'#3f6f62',own:['sprout','wow','cheek']},
 {v:'f4',name:'햇살',mk:'☀️',top:'#f6d888',acc:'#c0600c',st:2,hair:'#d9a24a',own:['sun','manse','thumb']},{v:'f10',name:'나비',mk:'🦋',top:'#b1a1ee',acc:'#5a3cb4',st:3,hair:'#a893dc',own:['fly','cool','v']}];
// signature poses, in the same form as the photo poses (arms[0] is the right arm: shoulder x, z, elbow x, z)
const DSPO={bloom:{id:'bloom',face:'happy',a0:[-.78,.2,-2.3,0],a1:[-.78,-.2,-2.3,0],tz:.05,hz:.12},sprout:{id:'sprout',face:'cute',a0:[0,-2.8,0,-1.45],a1:[0,.62,0,-1.6],tz:-.05,hz:-.12},
 sun:{id:'sun',face:'grin',a0:[0,-2.5,0,-.85],a1:[0,2.5,0,.85],tz:0,hz:.05},fly:{id:'fly',face:'happy',a0:[-1.0,.62,-1.55,0],a1:[-1.0,-.62,-1.55,0],tz:.07,hz:-.14},
 hands:{id:'hands',face:'happy',a0:[-.42,.12,-.75,.35],a1:[-.42,-.12,-.75,-.35],tz:0,hz:.04},v2:{id:'v2',face:'happy',a0:[-.6,-.42,-2.15,0],a1:[.05,.1,-.15,0],tz:.04,hz:.08,prop:'v'}};
const ds14Pose=id=>typeof id==='object'?id:DSPO[id]||PPOSE.find(q=>q.id===id)||DSPO.v2;
// people who come for the show, of every age: body, top, bottom
const DSX=[['f10','#d8d2c4','#3d4656'],['m1','#41506b','#2a2a2e'],['f6','#b8443e','#2f3540'],['gk','#f3c44d','#5a6a7a'],['m10','#2e3a2f','#c9c0ae'],['f13','#7f8fa6','#2a2a2e'],['m6','#5b4a3e','#3b3b40'],['f7','#7a5f86','#3a3238'],['f9','#c99a5a','#36404c'],['bk','#3f7fb5','#44403a'],['m3','#e6e1d8','#2f2f35'],['m7','#6f8a7a','#2a2a2e']];
function ds14Geo(){const f=FP.gate;let dx=f.px-GC[0],dz=f.pz-GC[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const R=40,LT=7;return{dx,dz,lx:dz,lz:-dx,x:GC[0]+dx*R+dz*LT,z:GC[1]+dz*R-dx*LT,ry:Math.atan2(dx,dz)}}
function ds14At(G,f,s){return[G.x+G.dx*f+G.lx*s,G.z+G.dz*f+G.lz*s]}
// a spring-flower pin on the side of the hair and a thin headset mic, placed from the head's own size so they fit every hairstyle
function ds14Pin(P,col,d){try{P.g.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(P.head),g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.026,7,6),L(col));const a=i/5*6.283;m.position.set(0,Math.cos(a)*.03,Math.sin(a)*.03);m.scale.x=.55;g.add(m)}const c=new THREE.Mesh(new THREE.SphereGeometry(.017,7,6),L('#fff4b0'));c.position.x=.008;g.add(c);
 const w=new THREE.Vector3(B.max.x-.014,B.max.y-(B.max.y-B.min.y)*.26,(B.min.z+B.max.z)/2+.02);P.head.worldToLocal(w);g.position.copy(w);P.head.add(g);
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
function ds14Wear(P,d){try{const pants=/^f(2|4|11)$/.test(d.v),hm=ncP(d.hair,NC_OFS(2)),bt=ncP('#1b1b21');let sc=null;
 // let the page's own sleeve and side repairs run first: they rebuild the shirt's geometry and would otherwise undo ours a moment later
 if(typeof ws12Sweep==='function')ws12Sweep(P.g);if(typeof nb13Sweep==='function')nb13Sweep(P.g);P.g.traverse(m=>{if(m.userData.nc8==='top'){delete m.userData.ws12g0;delete m.userData.nb13g0;m.userData.ws12d=m.userData.nb13d=1}else if(m.userData.nc8==='skin'&&m.isSkinnedMesh)sc=m.material.color.clone()});
 P.hair.forEach(h=>{if(h.isMesh){h.material=hm;ds14Hair(h)}});
 P.g.traverse(m=>{if(!m.isMesh)return;const k=m.userData.nc8;if(k==='top')ds14Cloth(m,'shirt',d.top,d);else if(k==='bottom'){if(!pants)ds14Pencil(m);ds14Cloth(m,pants?'slacks':'pencil',DSC,d)}else if(k==='skin'&&m.isSkinnedMesh)ds14Cloth(m,'hose',m.material.color,d);else if(k==='shoes')m.material=m.isSkinnedMesh?ncSk(bt):bt});
 // the bodies were made for long skirts and have no knees: a stocking piece from mid-thigh round the knee
 if(!pants){const G=DS14.kg||(DS14.kg=new THREE.LatheGeometry([[.001,-.447],[.03,-.44],[.046,-.42],[.0535,-.39],[.056,-.35],[.062,-.28],[.068,-.2]].map(q=>new THREE.Vector2(q[0],q[1])),12)),mt=ncP('#'+(sc||new THREE.Color('#e8c0a8')).lerp(new THREE.Color(.105,.095,.13),.8).getHexString());P.legs.forEach(l=>{const m=new THREE.Mesh(G,mt);if(l.kn)m.position.set(l.kn.position.x,l.kn.position.y+.39,l.kn.position.z);l.add(m)})}
 // general stage proportions, the same for all four: a little taller, a slightly smaller head
 P.g.scale.setScalar(1.06);P.head.scale.setScalar(.91)}catch(e){console.warn('ds14wear',e)}}
function ds14Tag(P,d){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,84,g=>{g.clearRect(0,0,256,84);g.fillStyle=d.acc;g.beginPath();const r=36;g.moveTo(r+4,6);g.arcTo(252,6,252,78,r);g.arcTo(252,78,4,78,r);g.arcTo(4,78,4,6,r);g.arcTo(4,6,252,6,r);g.fill();g.fillStyle='#fff';g.font='700 42px "Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(d.mk+' '+d.name,128,44)}),transparent:true,depthWrite:false,fog:false,toneMapped:false}));
 s.scale.set(.62,.205,1);s.position.y=(P.hy||1.6)+.36;s.visible=false;s.renderOrder=5;P.g.add(s);P.dsT=s}
function ds14Stick(P,on){if(!P)return;if(on&&!P.dsS){const g=new THREE.Group(),h=new THREE.Mesh(new THREE.CylinderGeometry(.012,.014,.14,8),new THREE.MeshLambertMaterial({color:'#f4f1ea'})),b=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),new THREE.MeshBasicMaterial({color:'#ff8fb8'}));b.position.y=-.12;g.add(h,b);g.position.set(0,-.34,.02);ds14Arms(P)[1].el.add(g);P.dsS=g}if(P.dsS)P.dsS.visible=!!on}
function ds14Build(){if(DS14.mk>=DSM.length+DSX.length+1)return true;const i=DS14.mk++;
 if(i<DSM.length){const d=DSM[i],P=person(d.top,DSC,1,true,false,{v:d.v});P.age8='young';P.g.visible=false;scene.add(P.g);ds14Wear(P,d);ds14Pin(P,['#ff6f9f','#ffffff','#ff8a3c','#ffb8e6'][i],d);ds14Tag(P,d);P.ds14m=i;DS14.M.push(P);return false}
 if(i<DSM.length+DSX.length){const d=DSX[i-DSM.length];if(COARSE&&i-DSM.length>=8)return false;const V=NC.V[d[0]],P=person(d[1],d[2],(V&&V.age==='child'?.8:.97)+rnd()*.05,/^f|^g/.test(d[0]),false,{v:d[0]});P.ag=V&&V.age||'young';P.age8=P.ag==='middle'?'adult':P.ag;P.g.visible=false;scene.add(P.g);P.ph=rnd()*6;DS14.X.push(P);return false}
 // set: a round pastel floor, two speakers, two tall banners that name the group, and petals for the chorus
 const grp=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 {const fl=new THREE.Mesh(new THREE.CircleGeometry(3.15,48),new THREE.MeshLambertMaterial({map:canvasTex(512,512,g=>{g.fillStyle='#c58397';g.fillRect(0,0,512,512);const F=(x,y,r,c)=>{g.fillStyle=c;for(let k=0;k<5;k++){const a=k/5*6.283-1.57;g.beginPath();g.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.52,r*.4,a,0,7);g.fill()}g.fillStyle='#ffd95e';g.beginPath();g.arc(x,y,r*.24,0,7);g.fill()};F(256,256,150,'#d59bae');for(let k=0;k<10;k++){const a=k/10*6.283;F(256+Math.cos(a)*208,256+Math.sin(a)*208,26,['#f2709c','#38bd94','#f7b531','#9478e4'][k%4])}g.lineWidth=10;g.strokeStyle='#f3dfe5';g.beginPath();g.arc(256,256,248,0,7);g.stroke()}),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));fl.rotation.x=-Math.PI/2;fl.position.y=.03;fl.receiveShadow=true;const h=new THREE.Group();h.add(fl);h.userData.s=9;grp.add(h)}
 for(const s of[-1,1]){const sp=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(.42,.7,.36),L('#25262b'));bx.position.y=.35;sp.add(bx);for(const[y,r]of[[.5,.1],[.24,.13]]){const cn=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.02,14),L('#55575e'));cn.rotation.x=Math.PI/2;cn.position.set(0,y,.185);sp.add(cn)}sp.userData.s=s;grp.add(sp)}
 const bt=canvasTex(320,768,g=>{const G=g.createLinearGradient(0,0,0,768);G.addColorStop(0,'#fff5f8');G.addColorStop(1,'#ffd3e0');g.fillStyle=G;g.fillRect(0,0,320,768);g.strokeStyle='#d0577a';g.lineWidth=10;g.strokeRect(12,12,296,744);g.fillStyle='#d0577a';g.textAlign='center';g.textBaseline='middle';g.font='800 122px "Noto Sans KR",sans-serif';['다','시','봄'].forEach((c,i)=>g.fillText(c,160,118+i*132));g.font='700 34px "Noto Sans KR",sans-serif';g.fillText('DASIBOM',160,482);g.fillStyle='#5a3b46';g.font='600 30px "Noto Sans KR",sans-serif';g.fillText('8년 만의',160,548);g.fillText('광장 버스킹',160,590);g.font='54px sans-serif';g.fillText('🌸🌱',160,656);g.fillText('☀️🦋',160,712)});
 for(const s of[-1,1]){const st=new THREE.Group();const f=new THREE.Mesh(new THREE.PlaneGeometry(.86,2.06),new THREE.MeshBasicMaterial({map:bt}));f.position.set(0,1.2,.02);const b=new THREE.Mesh(new THREE.PlaneGeometry(.86,2.06),L('#f3b9ca'));b.rotation.y=Math.PI;b.position.set(0,1.2,0);const q=new THREE.Mesh(new THREE.BoxGeometry(.9,.08,.3),L('#8f8a86'));q.position.y=.08;st.add(f,b,q);st.userData.s=s*2;grp.add(st)}
 {const n=COARSE?50:90,p=new Float32Array(n*3);DS14.pv=[];for(let i=0;i<n;i++){DS14.pv.push([rnd()*9-4.5,rnd()*4,rnd()*5-2,rnd()*6,.35+rnd()*.3]);p[i*3+1]=-9}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(ge,new THREE.PointsMaterial({color:'#ff9dbd',size:.075,transparent:true,opacity:.95,map:canvasTex(32,32,g=>{g.clearRect(0,0,32,32);g.fillStyle='#fff';g.beginPath();g.ellipse(16,16,14,8,.6,0,7);g.fill()}),alphaTest:.3}));m.frustumCulled=false;const h=new THREE.Group();h.add(m);h.userData.s=8;grp.add(h);DS14.pt=m}
 grp.visible=false;scene.add(grp);DS14.props=grp;return true}
function ds14Ready(){return DS14.mk>=DSM.length+DSX.length+1}
function ds14OK(){return DS14.on&&era==='now'&&player&&!FEST.on&&!(WX8&&WX8.rain)&&!cerAct&&!tour&&!drive&&!ride&&!window.__in&&!(typeof AT9!=='undefined'&&AT9.on)}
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
// --- moves: each member's arms by section; A[1] is the right arm as pose() sees it
function ds14Arms(P){return P.nc?[P.arms[1],P.arms[0]]:P.arms}
function ds14Dance(P,i,u,G,ry){const A=ds14Arms(P),bt=u/DSB,bar=Math.floor(bt/4),b4=bt%4,b8=bt%8,s=Math.sin(Math.PI*bt),c=Math.cos(Math.PI*bt),s2=Math.sin(Math.PI*bt/2),PZ=window.PZ15===false?-1:1,// v10.184 (user: arms crossing in an X): for A[0] +z lifts the arm OUT to the side, for A[1] -z does; the old signs swept the raised arms across the chest into an X
 ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 A.forEach(a=>{a.rotation.set(0,0,0);if(a.el)a.el.rotation.set(-.2,0,0)});P.legs.forEach(l=>{l.rotation.set(0,0,0);if(l.kn)l.kn.rotation.x=0});P.b.rotation.set(0,0,0);P.b.position.y=0;P.b.position.z=0;if(P.ds14m!=null){P.b.position.x=0;P.g.position.y=0}
 P.head.rotation.set(0,0,0);let face=ry;const step=(k,w)=>{P.legs[0].rotation.x=-.5*k*Math.max(0,s);P.legs[1].rotation.x=-.5*k*Math.max(0,-s);P.legs.forEach((l,j)=>{if(l.kn)l.kn.rotation.x=.85*k*Math.max(0,j?-s:s);l.rotation.z=(j?1:-1)*w});P.b.position.y=.035*k*Math.abs(c)};
 const cut=bar===4||bar===5?1:bar===11?1:bar===17||bar===21?3:bar===19?2:0;
 if(cut){face=ds14Cut(P,A,bar===5?2:cut,b4,ry,ease)}
 else if(bar<8){const ph=bar>>1;
  if(ph===0||ph===2){// big, whole-limb side steps: arms swing wide across the body, the last two beats throw one arm to the sky
   step(1,.05);P.b.rotation.z=.12*s2;if(b8<6){A[0].rotation.x=-.35-.95*Math.max(0,s2);A[1].rotation.x=-.35-.95*Math.max(0,-s2);A[0].rotation.z=-.35-.75*Math.max(0,-s2);A[1].rotation.z=.35+.75*Math.max(0,s2);A.forEach(a=>{if(a.el)a.el.rotation.x=-.55});P.head.rotation.z=.08*s2}
   else{const k=ease((b8-6)*2.5),R=i%2?1:0;A[R].rotation.z=(R?-1:1)*2.55*k*PZ;A[1-R].rotation.z=(R?1:-1)*.55*k*PZ;if(A[1-R].el){A[1-R].el.rotation.z=(R?-1:1)*1.5*k*PZ;A[1-R].el.rotation.x=0}P.head.rotation.x=-.16*k;P.head.rotation.z=(R?.12:-.12)*k;face=ry+(i%2?.22:-.22)*k}}
  else if(ph===1){// story gestures, one after another: count one-two-three on the fingers, then look away and back
   step(.5,.03);if(b8<4){const n=Math.floor(b8),h=Math.abs(Math.sin(Math.PI*b8));A[0].rotation.x=-.85;A[0].rotation.z=.1;if(A[0].el)A[0].el.rotation.x=-1.35;A[1].rotation.x=-.95-.14*h;A[1].rotation.z=.32;if(A[1].el)A[1].el.rotation.x=-1.25-.2*h;P.head.rotation.x=.12;P.head.rotation.z=.1*(n%2?1:-1)}
   else if(b8<6){const k=ease((b8-4)*2.2);A.forEach((a,j)=>{a.rotation.x=-.75*k;a.rotation.z=(j?.5:-.5)*-.9*k;if(a.el)a.el.rotation.x=-1.75*k});P.head.rotation.y=(i%2?.75:-.75)*k;P.head.rotation.x=-.08*k}
   else{const k=ease((b8-6)*2.2);A[1].rotation.x=-1.45*k;A[1].rotation.z=.05;if(A[1].el)A[1].el.rotation.x=-.12;A[0].rotation.z=-.62*k;if(A[0].el){A[0].el.rotation.x=0;A[0].el.rotation.z=1.55*k}P.head.rotation.y=(i%2?.75:-.75)*(1-k);P.b.rotation.z=.06*k}}
  else{// a wave that runs down the line, then two claps over the head that everyone can join
   step(.8,.04);const b=b8-i*.45;if(b8<5.4){const k=ease(b*1.1)*(1-ease(b-2.6));A.forEach((a,j)=>{a.rotation.z=(j?-1:1)*PZ*(.2+2.2*k)});P.b.rotation.z=.06*Math.sin(b)}else{const q=Math.abs(Math.sin(Math.PI*(b8-5.4)*1.2));A.forEach((a,j)=>{a.rotation.z=(j?-1:1)*PZ*(2.7+.32*q);if(a.el)a.el.rotation.z=(j?-1:1)*PZ*(.35+.3*q)});P.head.rotation.x=-.12}}}
 else if(bar<DSN-1){// chorus: the 'bloom', hands under the chin, then opened up and out like a flower with a hop, then rolling arms with a turn
  step(b4<2.2?.3:1,.05);
  if(b4<1.2){const k=ease(b4*2.2);A.forEach((a,j)=>{a.rotation.x=-.78*k;a.rotation.z=(j?.2:-.2)*k;if(a.el)a.el.rotation.x=-2.3*k});P.head.rotation.z=.14*k*(i%2?1:-1);P.head.rotation.x=.06*k;P.b.position.y=-.03*k}
  else if(b4<2.2){const k=ease((b4-1.2)*3);A.forEach((a,j)=>{a.rotation.x=-.78*(1-k);a.rotation.z=(j?-1:1)*PZ*(.2+2.0*k);if(a.el){a.el.rotation.x=-2.3*(1-k);a.el.rotation.z=(j?-1:1)*PZ*.25*k}});P.legs.forEach((l,j)=>{l.rotation.z=(j?1:-1)*.16*k});P.b.position.y=.12*Math.sin(Math.min(1,(b4-1.2))*Math.PI);P.head.rotation.x=-.2*k}
  else{const r=(b4-2.2)/1.8*Math.PI*2;A[0].rotation.x=-1.25+.75*Math.sin(r);A[1].rotation.x=-1.25+.75*Math.sin(r+Math.PI);A[0].rotation.z=-.35-.25*Math.cos(r);A[1].rotation.z=.35+.25*Math.cos(r);A.forEach(a=>{if(a.el)a.el.rotation.x=-.8});face=ry+.55*Math.sin((b4-2.2)/1.8*Math.PI)*(i%2?1:-1);P.b.rotation.z=.1*Math.sin(r)}}
 else{// the end: everyone holds her own signature pose
  const k=ease((bt-(DSN-1)*4)*1.8);guApply(P,ds14Pose(DSM[i].own[0]),k,u)}
 P.g.rotation.y+=wrapA(face-P.g.rotation.y)*.35}
// group cuts, all four in unison, held on the beat; each lasts a bar and is mirrored half way
// 1: one hand on the shoulder, the other arm thrown out low to the side, hips the other way; 2: low and wide, hips on every beat, one hand out in front; 3: both arms up and bent, swinging with the hips
function ds14Cut(P,A,cut,b4,ry,ease){const me=P.ds14m!=null,sd=b4<2?1:-1,x=b4%2,k=ease(x*3.2),hit=1-Math.min(1,Math.abs(x-.32)*2.2),out=j=>j?-1:1,O=sd>0?0:1,I=1-O,B=x<1?1:-1;let th=0,wide=.12,hip=0,face=ry;const leg=(a,b)=>{P.legs.forEach((l,j)=>{const t=(j?b:a);l.rotation.x=-t;l.rotation.z=(P.legs[j].position.x>0?1:-1)*wide;if(l.kn)l.kn.rotation.x=2*t})};
 if(cut===1){A[I].rotation.x=-.3*k;A[I].rotation.z=out(I)*.95*k;if(A[I].el){A[I].el.rotation.x=0;A[I].el.rotation.z=out(I)*2.85*k}A[O].rotation.z=out(O)*1.12*k;A[O].rotation.x=-.18*k;if(A[O].el){A[O].el.rotation.x=-.12;A[O].el.rotation.z=0}hip=-.055*k;th=.16*k;wide=.17*k+.03;P.head.rotation.z=0;P.head.rotation.y=.5*k;P.head.rotation.x=.05*k}
 else if(cut===2){const w=Math.sin(Math.PI*b4);wide=.2;th=.27+.05*Math.abs(w);hip=.06*w;A[I].rotation.x=.18;A[I].rotation.z=out(I)*.8;if(A[I].el){A[I].el.rotation.x=-.3;A[I].el.rotation.z=-out(I)*1.4}A[O].rotation.x=-.85*k;A[O].rotation.z=out(O)*.18;if(A[O].el)A[O].el.rotation.x=-1.05+.35*Math.abs(w);P.head.rotation.z=.12*w}
 else{const w=Math.sin(Math.PI*b4);A.forEach((a,j)=>{a.rotation.z=out(j)*(1.75+.3*w*out(j))*k;a.rotation.x=-.1;if(a.el){a.el.rotation.x=0;a.el.rotation.z=out(j)*(1.0-.25*w*out(j))*k}});hip=.06*w;th=.14;wide=.16;P.head.rotation.z=-.12*w;P.head.rotation.y=.3*sd*k}
 const sx=A[O].parent&&A[O].position.x>0?1:-1;if(cut===1){hip*=sx;P.head.rotation.y*=sx;P.b.rotation.z=.13*k*sx}else P.b.rotation.z=-hip*1.7;
 leg(th,th);if(me){P.b.position.x=hip;P.g.position.y=-.9*(1-Math.cos(th)*Math.cos(wide))*P.g.scale.y}return face}
function ds14Slot(i,bar,G){// verse: a line; chorus: a diamond with the lead in front
 const line=[[0,-1.95],[0,-.65],[0,.65],[0,1.95]],dia=[[.9,0],[0,-1.35],[0,1.35],[-.8,0]],trap=[[.6,-.82],[-.35,-2.35],[-.35,2.35],[.6,.82]],w=bar===4||bar===5||bar===11?1.25:1,o=bar>=8&&bar<16?dia[i]:bar>=16&&bar<DSN-1?trap[i]:i===0&&bar>=DSN-1?[.9,0]:line[[1,0,2,3][i]];return ds14At(G,o[0],o[1]*w)}// wider in the bars where the arms go out, so nobody's hand lands on a neighbour
// --- the invitation chip
function ds14Btn(txt){if(!DS14.btn){const b=document.createElement('button');b.id='ds14b';b.style.cssText='position:fixed;left:50%;top:118px;transform:translateX(-50%);z-index:41;padding:8px 14px;border-radius:20px;border:0;background:#d0577a;color:#fff;font:600 13px/1.3 inherit;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;max-width:92vw';b.onclick=e=>{e.stopPropagation();ds14Go()};document.body.appendChild(b);DS14.btn=b}
 const b=DS14.btn;if(txt==null){b.hidden=true;return}b.hidden=false;if(b.textContent!==txt)b.textContent=txt;
 let top=118;try{const c=document.getElementById('ht9chip');if(c&&!c.hidden&&getComputedStyle(c).display!=='none'){const r=c.getBoundingClientRect();if(r.bottom>0&&r.height>0)top=Math.max(top,r.bottom+8)}}catch(e){}const tp=Math.round(top)+'px';if(b.style.top!==tp)b.style.top=tp}
function ds14Go(){const G=ds14Geo(),[x,z]=ds14At(G,9,0);if(!window.AD10)return;DS14.nav=1;AD10.go({x,z});if(AD10.on)toast(TC('숭례문 광장으로 자동 이동해요 · 조이스틱을 움직이면 멈춰요'))}
{const _st=AD10.stop;AD10.stop=function(msg){if(DS14.nav){DS14.nav=0;if(msg&&/^도착/.test(msg))msg="도착했어요! '다시봄' 버스킹을 즐겨 보세요"}return _st(msg)}}
// --- the people already on the plaza: strollers, onlookers and passers-by, up to 45 m away
if(typeof N11K==='object')N11K.star={snd:45,see:38,v:.55,a:.65,dur:8,w:[1,4,3,1,0],ln:'광장에서 다시봄 공연하는 거 보셨어요? 사람 많던데요!'};
function ds14Emit(G,lvl){try{n11Emit('star',G.x,G.z,{src:DS14.M,lvl:lvl||0})}catch(e){}}
function ds14Kind(P){const ag=P.ag||(NC.V[P.nc]&&NC.V[P.nc].age)||P.age8||'young',w=(DSP.mix[ag]||DSP.mix.adult).slice(),p=n11P(P);// temper bends the age table: outgoing people copy and wave, curious ones film, quiet ones nod
 w[0]*=.6+.8*p.cur;w[1]*=.4+1.2*p.ext;w[3]*=.5+p.ext;w[4]*=1.5-p.ext;if(P.bagArm||P.carry){w[0]=w[1]=w[2]=w[3]=0;w[4]+=1}let r=rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){r-=w[i];if(r<=0)return DSK[i]}return'nod'}
function ds14Can(P){return P&&P.g&&P.g.visible&&P!==player&&P.nc&&!P.dj&&!P.dz&&!P.sit8&&!P.cv9&&!P.ev9&&!P.dg10&&!P.rn9&&!P.czO&&!P.czT&&!P.yield8&&!P.n12&&!P.pull&&!P.jv10&&!P.cd10h&&!(P.g9&&e9Walk(P))&&(e9Walk(P)||plazaWalkers.includes(P)||/^(fan|photo|selfie)$/.test(P.act||''))&&n11Busy(P)<.7}
function ds14Home(P){if(e9Walk(P)){const w=walkPos(P);return[w[0],w[1]]}const J=P.dj;if(J.pw)return[P.c[0]+Math.cos(P.t)*P.r,P.c[1]+Math.sin(P.t)*P.r];return J.h}
function ds14Seat(S,P){// the free place in the outer rings that is nearest to where this person comes from, not behind the player's back
 const G=S.G,g=P.g.position,s=(g.x-G.x)*G.lx+(g.z-G.z)*G.lz,f=(g.x-G.x)*G.dx+(g.z-G.z)*G.dz;const pf=(pos.x-G.x)*G.dx+(pos.z-G.z)*G.dz,ps=(pos.x-G.x)*G.lx+(pos.z-G.z)*G.lz,pa=Math.atan2(ps,pf),pr=Math.hypot(ps,pf);let b=null,bd=1e9;
 for(let k=0;k<22;k++){const r=k<11?8.3:9.9,a=-1.25+(k%11)*.25+(k<11?0:.12);if(S.seat[k]||(pr<13&&Math.abs(a-pa)<.3))continue;const[x,z]=ds14At(G,r*Math.cos(a)+.8,r*Math.sin(a));if(!free(x,z))continue;const d=Math.hypot(x-g.x,z-g.z);if(d<bd){bd=d;b=[x,z,k]}}return b}
function ds14Join(S,t){// once a second or so one more person decides: near ones almost always, far ones if they are curious
 const G=S.G,L=[];for(const A of[npcs,plazaWalkers,idlers])for(const P of A){if(!ds14Can(P)||S.seen.has(P))continue;const d=Math.hypot(P.g.position.x-G.x,P.g.position.z-G.z);if(d<45)L.push([d,P])}if(!L.length)return;L.sort((a,b)=>a[0]-b[0]);const q=L[Math.min(L.length-1,Math.floor(rnd()*rnd()*L.length))],P=q[1],d=q[0],p=n11P(P);S.seen.add(P);
 const pr=d<16?.92:d<30?.62+.4*(p.cur-.5):.38+.5*(p.cur-.5);if(rnd()>pr){P.gl9={x:G.x,z:G.z,at:t,until:t+2.2};return}const b=ds14Seat(S,P);if(!b)return;S.seat[b[2]]=1;const g=P.g.position;
 P.dj={st:'in',x:b[0],z:b[1],px:g.x,pz:g.z,ry:P.g.rotation.y,h:[g.x,g.z],hr:P.g.rotation.y,pw:plazaWalkers.includes(P),t0:t,k:ds14Kind(P),o:rnd()};S.R.push(P);if(d>16)emote(P,rnd()<.5?'❗':'👀',1.1,1);if(d>20&&rnd()<.5)S.farSay=P}
function ds14Hold(P,t){const J=P.dj,g=P.g;if(e9Walk(P))P.stop=Math.max(P.stop||0,.6);if(J.pw)P.rx12h=performance.now()/1000+.6;P.ev9={k:'star',at:t,until:t+1};g.position.set(J.px,0,J.pz);g.rotation.y=J.ry}
function ds14Keep(P){const J=P.dj,g=P.g;J.px=g.position.x;J.pz=g.position.z;J.ry=g.rotation.y}
function ds14Drop(P){const J=P.dj;if(!J)return;guOff(P);ds14Stick(P,0);phoneOf(P,false);if(P.b){P.b.rotation.set(0,0,0);P.b.position.y=0}if(e9Walk(P))P.stop=.01;if(J.pw)P.rx12h=0;P.ev9=null;if(!e9Walk(P)&&!J.pw){P.g.position.set(J.h[0],0,J.h[1]);P.g.rotation.y=J.hr}P.dj=null}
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
function ds14Start(t){const G=ds14Geo();const S={G,t0:t,ph:0,tp:t,bar:-1,R:[],X:[],nx:t+3,seen:new Set(),seat:[],said:new Set()};DS14.S=S;DS14.n++;
 DS14.M.forEach((P,i)=>{const[sx,sz]=e9Spawn(G.x,G.z,16,24);P.g.position.set(sx,0,sz);P.g.visible=true;P.ph=rnd()*6;P.dsIn=t+i*.7});
 const p=DS14.props;p.visible=true;p.children.forEach(o=>{const s=o.userData.s;const[x,z]=s>7?ds14At(G,0,0):Math.abs(s)===2?ds14At(G,-1.5,s*1.95):ds14At(G,-.5,s*3.35);o.position.set(x,0,z);o.rotation.y=G.ry-(Math.abs(s)===2?s*.1:0)});
 const n=DS14.X.length,rx=pos.x-G.x,rz=pos.z-G.z,pa=Math.atan2(rx*G.lx+rz*G.lz,rx*G.dx+rz*G.dz),gap=Math.abs(pa)<1.2&&Math.hypot(rx,rz)<40;
 DS14.X.forEach((P,i)=>{let a=(-1+2*i/Math.max(1,n-1))*1.05;if(gap){a=a*.82;if(Math.abs(a-pa)<.26)a=pa+(a<pa?-.26:.26)}const r=5.4+(i%3)*1.15+rnd()*.4;let[x,z]=ds14At(G,r*Math.cos(a)+1,r*Math.sin(a));[x,z]=nearFree(x,z,3);const[sx,sz]=e9Spawn(x,z,16,26);P.g.position.set(sx,0,sz);P.g.visible=true;
  P.dsQ=0;P.dx={x,z,sx,sz,at:t+3+i*1.5+rnd()*1.5,k:ds14Kind(P),cp:rnd()};S.X.push(P)});idlers.concat(plazaWalkers,npcs).forEach(Q=>{Q.dsQ=0});
 EV9.next=Math.max(EV9.next||0,t+120);return S}
// --- the show's own ground (user, 12-23): from the moment the group walks on until just before the group photo nobody else gets inside this circle
const DSZ=4.6;// metres from the middle of the round stage (its radius is 3.15); the front row stands from 5.4
const ds14ZOn=()=>!!(DS14.S&&DS14.S.ph<4);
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
   const cum=[0];let bad=0;for(let i=1;i<=N;i++){cum.push(cum[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));if(!free(L[i][0],L[i][1]))bad++}const sc=cum[N]+bad*20;if(!best||sc<best.sc)best={A,B,L,cum,sc,bad,sg}}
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
function ds14End(){const S=DS14.S;if(!S)return;document.body.classList.remove('ds14on');ds14Off();ds14Bar2(0);ds14Cap(0);ds14Free(S,1);[...DS14.M,...DS14.X].forEach(P=>{guOff(P);ds14Stick(P,0);P.g.visible=false;phoneOf(P,false);if(P.dsT)P.dsT.visible=false;P.dx=null});if(player&&S.posed){guOff(player);if(player.b)player.b.position.y=0}if(DS14.props)DS14.props.visible=false;DS14.S=null;ds14Hush(.5);DS14.sb={};DS14.M.forEach(P=>ds14Mouth(P,0));e9Duck(1);DS14.next=(EMO9.t||0)+480}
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
  else{ar=q.in;if(!ar){ar=e9StepTo(P,q.x,q.z,(P.age8==='senior'?1.25:1.7)*(u>5?1.5:1),dt,.13);if(!ar&&u>7.5){g.position.x+=(q.x-g.position.x)*Math.min(1,dt*4);g.position.z+=(q.z-g.position.z)*Math.min(1,dt*4);ar=Math.hypot(q.x-g.position.x,q.z-g.position.z)<.15}}else{animate(P,0,dt);g.position.x+=(q.x-g.position.x)*Math.min(1,dt*4);g.position.z+=(q.z-g.position.z)*Math.min(1,dt*4)}}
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
function ds14Tick(dt,t){if(DS14.S&&DS14.S.ph!==2)DS14.M.forEach(P=>{P.b.position.x=0;if(DS14.S.ph!==4)P.g.position.y=0});if(!DS14.on)ds14Hush(.3);if(!DS14.on||(DS14.manual&&!DS14.mc))return;ds14Song(DS14.S,t,dt);if(!ds14Ready()){if(era==='now'&&player)ds14Build();return}
 if(!DS14.next)DS14.next=t+35;const S=DS14.S;
 if(!S){const cp=ds14OK()&&czPhase();if(t<DS14.next||!ds14OK()||(cp&&cp.pre)){if(DS14.wait&&!ds14OK())DS14.wait=0;if(!DS14.wait)ds14Btn(null);return}
  const G=ds14Geo(),d=Math.hypot(G.x-pos.x,G.z-pos.z);
  // the patrol is just crossing this ground: let it pass first (half a minute at most)
  if(d<45){if(srNow&&srMembers(srNow).some(P=>P.g.visible&&Math.hypot(P.g.position.x-G.x,P.g.position.z-G.z)<8))return;DS14.wait=0;ds14Btn(null);ds14Start(t);return}
  if(!DS14.wait){DS14.wait=t;toast(TC("⭐ 오늘의 스타 '다시봄'이 숭례문 광장에서 깜짝 버스킹을 한대요!"))}
  if(t-DS14.wait>150){DS14.wait=0;ds14Btn(null);DS14.next=t+300;return}
  ds14Btn(`⭐ ${TC('다시봄')} · ${TC('곧 시작')} · ${Math.round(d)}m · ${TC('보러 가기')}`);return}
 const G=S.G,d=Math.hypot(G.x-pos.x,G.z-pos.z),u=t-S.tp;
 if(era!=='now'||!player){ds14End();return}
 if(S.ph<4&&!ds14OK()&&S.ph!==5){S.ph=5;S.tp=t;emote(DS14.M[0],'다음에 또 만나요~',1.6,1);ds14Off();ds14Bar2(0);ds14Cap(0);DS14.X.forEach(P=>ds14Stick(P,0));ds14Free(S)}
 ds14Btn(d>45&&S.ph<3?`⭐ ${TC('다시봄')} · ${TC('지금 공연 중')} · ${Math.round(d)}m · ${TC('보러 가기')}`:null);
 EV9.next=Math.max(EV9.next||0,t+30);
 const M=DS14.M,lead=M[0];
 // crowd extras: walk in at their own time, then watch; at the end they drift away
 for(const P of S.X){const D=P.dx;if(S.ph===5){if(!P.g.visible)continue;const ar=e9StepTo(P,D.sx,D.sz,1.3,dt,.6);phoneOf(P,false);if(ar||(!e9InView(P.g.position.x,P.g.position.z)&&Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)>18))P.g.visible=false;continue}
  if(t<D.at){animate(P,0,dt);continue}if(!D.in){if(e9StepTo(P,D.x,D.z,1.35,dt,.35))D.in=1;if(S.ph<4)ds14Round(P,D.x,D.z,dt,G);continue}
  if(S.ph===4&&S.F&&S.F.has(P))continue;
  const w=Math.atan2(G.x-P.g.position.x,G.z-P.g.position.z);P.g.rotation.y+=wrapA(w-P.g.rotation.y)*Math.min(1,dt*3);
  if(S.ph===2&&t>=S.tp)ds14React(P,D.k,t-S.tp,t,D.cp);else if(S.ph===3){ds14Stick(P,0);pose(P,D.cp<.25?'cheer':'clap',t*(P.age8==='senior'?1:1.4)+D.cp*3)}else pose(P,'look',t);if(S.ph!==2||D.k==='film'||D.k==='beat')ds14Look(P,G.x,G.z)}
 // people already on the plaza: they notice, walk over, react in their own way, and go back to where they were
 if(S.ph<3&&S.R.length<(COARSE?4:8)&&S.nx<t){S.nx=t+(COARSE?2.2:1.1)+rnd()*.8;ds14Join(S,t)}
 for(let i=S.R.length-1;i>=0;i--){const P=S.R[i],J=P.dj;if(!J||!P.g.visible){if(J)ds14Drop(P);S.R.splice(i,1);continue}ds14Hold(P,t);if(S.ph===4&&S.F&&S.F.has(P)){continue}
  if(J.st==='in'){if(e9StepTo(P,J.x,J.z,P.age8==='senior'?1.05:P.age8==='child'?1.7:1.4,dt,.35)||t-J.t0>32)J.st='on';if(S.ph<4)ds14Round(P,J.x,J.z,dt,G)}
  else if(J.st==='on'){const w=Math.atan2(G.x-P.g.position.x,G.z-P.g.position.z);P.g.rotation.y+=wrapA(w-P.g.rotation.y)*Math.min(1,dt*3);if(S.ph===2&&t>=S.tp)ds14React(P,J.k,t-S.tp,t,J.o);else if(S.ph===3){ds14Stick(P,0);pose(P,J.o<.2?'cheer':'clap',t*(P.age8==='senior'?1:1.4)+J.o*3)}else pose(P,'look',t);if(S.ph!==2||J.k==='film'||J.k==='beat')ds14Look(P,G.x,G.z)}
  else{const h=ds14Home(P);J.ot=J.ot||t;if(e9StepTo(P,h[0],h[1],1.35,dt,.3)||t-J.ot>30||(t-J.ot>4&&!e9InView(P.g.position.x,P.g.position.z)&&!e9InView(h[0],h[1]))){ds14Drop(P);S.R.splice(i,1);continue}}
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
 if(S.ph===0){// members walk up to their line, one after another
  let all=1;M.forEach((P,i)=>{if(t<P.dsIn){all=0;return}const[x,z]=ds14Slot(i,0,G);if(!e9StepTo(P,x,z,1.45,dt,.3))all=0;else{P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*4);pose(P,'look',t)}});
  if(all||u>28){S.ph=1;S.tp=t;ds14Emit(G);M.forEach((P,i)=>{const[x,z]=ds14Slot(i,0,G);P.g.position.set(x,0,z);P.g.rotation.y=G.ry})}return}
 if(S.ph===1){// hello: a bow, two lines, a wave
  M.forEach((P,i)=>{pose(P,u<1.6?'bow':u>3.2?'wave':'look',t+i*.3);P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*4)});
  if(u>.3&&!S.h1){S.h1=1;emote(lead,'안녕하세요, 다시봄입니다!',2,1)}if(u>2.2&&!S.h2){S.h2=1;emote(M[2],'8년 만에 다시 모였어요!',2,1)}if(u>4.2&&!S.h3){S.h3=1;emote(M[3],"노래할게요, '다시, 봄'!",1.8,1)}
  if(u>6&&(u>10||!AC||AC.state!=='running'||DS14.manual||(DS14.sb[DS14.ver]||{}).buf)){S.ph=2;S.tp=t+.25;S.bar=-1}return}
 if(S.ph===2){// the song, 24 bars at 136 bpm (42 s)
  const bar=Math.floor(u/DSBAR);if(u>=0&&bar!==S.bar&&bar<DSN){S.bar=bar;if(AC&&AC.state==='running'&&!DS14.sn){S.synth=1;try{ds14Bar(G.x,G.z,bar,AC.currentTime+.04)}catch(e){}}
   if(bar===0)M.forEach(P=>e9Icon(P,'🎵',1));if(bar===8||bar===12)emote(lead,'다시, 봄!',1.4,1);
   if(bar===0||bar===8)ds14Emit(G,bar?1:0);
   // the copying spreads: from the third bar on, one more person each bar catches the move (short-video craze), up to about 40%
   if(bar>=3&&bar<DSN-2){const L=[...S.X.filter(P=>P.dx.in).map(P=>[P,P.dx]),...S.R.filter(P=>P.dj&&P.dj.st==='on').map(P=>[P,P.dj])],n=L.filter(a=>a[1].k==='copy').length;if(n<L.length*.42){const c=L.filter(a=>/^(beat|film)$/.test(a[1].k)&&a[0].age8!=='senior');if(c.length)c[Math.floor(rnd()*c.length)][1].k='copy'}}}
  {const dd=Math.hypot(G.x-pos.x,G.z-pos.z);ds14Duck(Math.min(1,Math.max(0,(dd-12)/24)))}
  const bb=Math.max(0,Math.floor(Math.max(0,u)/DSBAR));M.forEach((P,i)=>{const[x0,z0]=ds14Slot(i,bb,G),sw=u>0&&bb<DSN-1?.3*Math.sin(Math.PI*u/DSB/2)*(bb>=8?.6:1):0,x=x0+G.lx*sw,z=z0+G.lz*sw,g=P.g.position;g.x+=(x-g.x)*Math.min(1,dt*4.5);g.z+=(z-g.z)*Math.min(1,dt*4.5);if(u<0){pose(P,'look',t);return}ds14Dance(P,i,u,G,G.ry)});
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
 if(!S.ex){M.forEach(P=>guOff(P));S.ex=M.map(P=>e9Spawn(P.g.position.x,P.g.position.z,18,26,1));M.forEach(P=>emote(P,'👋',1,1))}
 let gone=1;M.forEach((P,i)=>{if(!P.g.visible)return;if(u<1.2){pose(P,'wave',t);return}const ar=e9StepTo(P,S.ex[i][0],S.ex[i][1],1.35,dt,.5),g=P.g.position;if(ar||(!e9InView(g.x,g.z)&&Math.hypot(g.x-pos.x,g.z-pos.z)>16))P.g.visible=false;else gone=0});
 if(DS14.props.visible&&!e9InView(G.x,G.z))DS14.props.visible=false;
 if((gone&&S.X.every(P=>!P.g.visible)&&!S.R.length)||u>40)ds14End()}
// a fan copying the moves: simpler and a little behind the beat
function ds14Copy(P,u){const A=ds14Arms(P),bt=u/DSB-.25,bar=Math.floor(bt/4),b4=((bt%4)+4)%4,s=Math.sin(Math.PI*bt);A.forEach(a=>{a.rotation.set(0,0,0);if(a.el)a.el.rotation.set(-.2,0,0)});P.b.rotation.set(0,0,0);phoneOf(P,false);
 if(bar>=8&&b4>1.2&&b4<2.4){A.forEach((a,j)=>{a.rotation.x=-2.4;a.rotation.z=j?.45:-.45})}else if(bar>=8&&b4<1.2){A.forEach((a,j)=>{a.rotation.x=-1.2;a.rotation.z=j?-.45:.45;if(a.el)a.el.rotation.x=-1.6})}
 else{A[0].rotation.x=-.4-.35*s;A[1].rotation.x=-.4+.35*s;A.forEach(a=>{if(a.el)a.el.rotation.x=-1.1});P.b.rotation.z=.07*s}}
{const _e9d=emo9Tick;emo9Tick=function(dt,t){_e9d(dt,t);SAFE(()=>ds14Tick(dt,t));SAFE(()=>ds14Zone(dt,DS14.manual?DS14.mt||t:t));SAFE(()=>ds14Self(dt,DS14.manual?DS14.mt||t:t));if(DS14.S&&DS14.S.cam)SAFE(()=>ds14Cam(DS14.S,dt))}}
{const _se=typeof setEra==='function'?setEra:null;if(_se){setEra=function(...a){try{if(DS14.S)ds14End();ds14Btn(null);DS14.wait=0}catch(e){}return _se.apply(this,a)}}}
DS14.go=()=>{DS14.next=1;DS14.wait=0;return 'ok'};
// test hook: DS14.manual=1, then DS14.step(sec) runs the show on its own clock at 30 steps a second
DS14.step=function(sec){DS14.mt=DS14.mt||(EMO9.t||0);DS14.mc=1;try{for(let i=0;i<sec*30;i++){DS14.mt+=1/30;ds14Tick(1/30,DS14.mt);ds14Zone(1/30,DS14.mt);ds14Gaze(1/30,DS14.mt);ds14Self(1/30,DS14.mt)}}finally{DS14.mc=0}return DS14.S?DS14.S.ph:'-'};DS14.end=ds14End;
