// ---------- v10.47 분위기 연출(환경심리): 노을, 노점·가게 불빛, 가까울수록 커지는 소리, 소나기 ----------
// 가볍게: 실시간 광원을 늘리지 않는다. 불빛은 바닥 빛 웅덩이(가산 합성 평면)와 전구 점(Points)으로, 빗줄기는 화면 가까이 상자 안의
// 선분을 셰이더에서 움직여(매 프레임 CPU 갱신 없음) 그린다. 물웅덩이는 하늘색을 비추는 가짜 반사(프레넬)로 그린다.
// 다른 스레드용 신호: window.RAIN(0~1, 비의 세기), window.ENV9.raining(소나기 진행 중), 'ndm-rain' 이벤트(detail.on).
const ENV9={dusk:0,duskT:0,nightK:0,cloud:0,rain:0,wet:0,lit:0,raining:false,rainEnd:0,next:240+Math.random()*180,key:'',lab:'',lightEra:null};
window.ENV9=ENV9;window.RAIN=0;
const E9C={dayBg:new THREE.Color('#cfdde6'),nightBg:new THREE.Color('#141a24'),duskBg:new THREE.Color('#eaa17c'),rainBg:new THREE.Color('#9ba4ac'),rainNightBg:new THREE.Color('#1a1f26'),
 duskTop:new THREE.Color('#4e5994'),rainTop:new THREE.Color('#7d868f'),hemiDay:new THREE.Color('#f4f6f8'),hemiDusk:new THREE.Color('#ffd3b4'),hemiRain:new THREE.Color('#dfe6ec'),
 sunDay:new THREE.Color('#fff6ea'),sunNight:new THREE.Color('#8fa6ff'),sunDusk:new THREE.Color('#ff9550'),c:new THREE.Color(),c2:new THREE.Color(),top:new THREE.Color(),k:0};
window.ENV9S=E9C;
const e9tex=(fn)=>{const c=document.createElement('canvas');c.width=c.height=128;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);return t};
const E9TEX={glow:e9tex(g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}),
 pool:e9tex(g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.45,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)})};
// the low sun at dusk: a soft disc on the western horizon
const e9Sun=new THREE.Sprite(new THREE.SpriteMaterial({map:E9TEX.glow,color:'#ffb070',transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));e9Sun.scale.set(260,260,1);e9Sun.renderOrder=-1;scene.add(e9Sun);
// ---- lights of stalls and shops (built per era) ----
const E9L={g:new THREE.Group(),poolM:new THREE.MeshBasicMaterial({map:E9TEX.pool,color:'#ffae5c',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:true}),
 glowM:new THREE.PointsMaterial({map:E9TEX.glow,color:'#ffc276',size:1.5,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}),
 coreM:new THREE.PointsMaterial({map:E9TEX.glow,color:'#fff4d6',size:.32,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})};
scene.add(E9L.g);
function e9LightPts(){const L=[],add=(x,z,h,r)=>L.push([x,z,h,r]);
 if(era==='now'){if(typeof STALLS!=='undefined')for(const s of STALLS)add(s.x,s.z,1.95,4.2);if(typeof cartPts!=='undefined')cartPts.forEach(([p],i)=>{if(i%2)add(p[0],p[1],2.2,2.6)});
  if(typeof frames!=='undefined')frames.forEach(([p],i)=>{if(i%2===0)add(p[0],p[1],5.6,5)})}
 else{if(era==='1970'&&typeof D70!=='undefined'&&D70)for(const d of D70)add(d[0],d[1],2.3,2.6);
  if(typeof idlers!=='undefined')for(const P of idlers)if(P.era8===era&&P.act==='vend')add(P.g.position.x,P.g.position.z,era==='1897'?1.7:2.3,era==='1897'?2.4:2.8)}
 return L}
function e9BuildLights(){const G=E9L.g;while(G.children.length){const c=G.children.pop();c.geometry.dispose()}const L=e9LightPts();if(!L.length)return;
 const pool=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2),E9L.poolM,L.length),dm=new THREE.Object3D();
 L.forEach(([x,z,h,r],i)=>{dm.position.set(x,.035,z);dm.rotation.set(-Math.PI/2,0,0);dm.scale.set(r,r,1);dm.updateMatrix();pool.setMatrixAt(i,dm.matrix)});pool.frustumCulled=false;pool.renderOrder=2;G.add(pool);
 const P=new Float32Array(L.length*3);L.forEach(([x,z,h],i)=>{P[i*3]=x;P[i*3+1]=h;P[i*3+2]=z});const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(P,3));
 const glow=new THREE.Points(pg,E9L.glowM),core=new THREE.Points(pg,E9L.coreM);glow.frustumCulled=core.frustumCulled=false;G.add(glow,core);
 const warm=era==='1897'?'#ff8f3f':'#ffae5c';E9L.poolM.color.set(warm);E9L.glowM.color.set(era==='1897'?'#ff9a48':'#ffc276')}
// ---- rain: streaks near the camera, splashes on the ground, puddles that reflect the sky ----
const E9R={};
(function(){const N=COARSE?700:1500,P=new Float32Array(N*6),E=new Float32Array(N*2);
 for(let i=0;i<N;i++){const x=(Math.random()-.5)*36,y=Math.random()*18,z=(Math.random()-.5)*36;for(let e=0;e<2;e++){P[(i*2+e)*3]=x;P[(i*2+e)*3+1]=y;P[(i*2+e)*3+2]=z;E[i*2+e]=e}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aEnd',new THREE.BufferAttribute(E,1));
 E9R.u={uT:{value:0},uC:{value:new THREE.Vector3()},uA:{value:0},uW:{value:new THREE.Vector2(1.2,.5)}};
 const m=new THREE.ShaderMaterial({uniforms:E9R.u,transparent:true,depthWrite:false,
  vertexShader:'attribute float aEnd;uniform float uT;uniform vec3 uC;uniform vec2 uW;varying float vA;void main(){vec3 p=position;float y=mod(p.y-uT*15.0,18.0);vec3 w;w.x=mod(p.x-uC.x+18.0+uW.x*uT,36.0)-18.0+uC.x;w.z=mod(p.z-uC.z+18.0+uW.y*uT,36.0)-18.0+uC.z;w.y=y+uC.y-7.0;vec3 v=normalize(vec3(uW.x,-15.0,uW.y));w-=v*aEnd*0.9;float d=length(w-cameraPosition);vA=(1.0-smoothstep(4.0,18.0,d))*smoothstep(0.4,1.4,d)*step(0.0,w.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.0);}',
  fragmentShader:'uniform float uA;varying float vA;void main(){gl_FragColor=vec4(0.84,0.88,0.93,uA*vA*0.8);}'});
 E9R.lines=new THREE.LineSegments(g,m);E9R.lines.frustumCulled=false;E9R.lines.visible=false;E9R.lines.renderOrder=5;scene.add(E9R.lines);
 // splashes
 const S=COARSE?140:280,SP=new Float32Array(S*3),SR=new Float32Array(S);for(let i=0;i<S;i++){SP[i*3]=(Math.random()-.5)*28;SP[i*3+1]=0;SP[i*3+2]=(Math.random()-.5)*28;SR[i]=Math.random()}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(SP,3));sg.setAttribute('aR',new THREE.BufferAttribute(SR,1));
 const sm=new THREE.ShaderMaterial({uniforms:E9R.u,transparent:true,depthWrite:false,
  vertexShader:'attribute float aR;uniform float uT;uniform vec3 uC;varying float vP;void main(){float ph=fract(uT*1.6+aR*7.13);float cyc=floor(uT*1.6+aR*7.13);vec3 w;w.x=mod(position.x+cyc*3.7*aR-uC.x+14.0,28.0)-14.0+uC.x;w.z=mod(position.z+cyc*5.3*aR-uC.z+14.0,28.0)-14.0+uC.z;w.y=0.04;vP=ph;vec4 mv=viewMatrix*vec4(w,1.0);gl_PointSize=(4.0+ph*16.0)*(260.0/max(1.0,-mv.z))*0.09;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float uA;varying float vP;void main(){vec2 q=gl_PointCoord-0.5;q.y*=2.2;float d=length(q);float ring=(1.0-smoothstep(0.42,0.5,d))*smoothstep(0.26,0.4,d);gl_FragColor=vec4(0.9,0.93,0.97,ring*(1.0-vP)*uA*0.42);}'});
 E9R.spl=new THREE.Points(sg,sm);E9R.spl.frustumCulled=false;E9R.spl.visible=false;E9R.spl.renderOrder=4;scene.add(E9R.spl);
 // puddles: one merged mesh of irregular discs, re-laid around the player at each shower
 E9R.pu={uWet:{value:0},uTop:{value:new THREE.Color()},uHor:{value:new THREE.Color()},uLit:{value:0},uWarm:{value:new THREE.Color('#ffae5c')},uT:E9R.u.uT,uA:E9R.u.uA};
 E9R.pm=new THREE.ShaderMaterial({uniforms:E9R.pu,transparent:true,depthWrite:false,
  vertexShader:'attribute vec3 aC;varying vec3 vW;varying vec3 vC;void main(){vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uWet;uniform vec3 uTop;uniform vec3 uHor;uniform float uLit;uniform vec3 uWarm;uniform float uT;uniform float uA;varying vec3 vW;varying vec3 vC;'+
   'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
   'void main(){vec2 d=(vW.xz-vC.xy)/vC.z;float r=length(d);float e=0.62+0.38*n(vW.xz*1.3+vC.xy)+0.12*n(vW.xz*4.0);float m=1.0-smoothstep(e-0.18,e,r);if(m<0.01)discard;'+
   'vec3 v=normalize(cameraPosition-vW);float fr=pow(1.0-clamp(v.y,0.0,1.0),2.2);vec3 col=mix(uHor*0.82,uTop,clamp(v.y*1.6,0.0,1.0));col+=uWarm*uLit*0.35*n(vW.xz*0.7);'+
   'float rip=0.5+0.5*sin(r*28.0-uT*9.0);col*=1.0-uA*0.12*(1.0-rip);col=mix(vec3(0.05,0.06,0.07),col,0.25+0.75*fr);gl_FragColor=vec4(col,uWet*m*(0.26+0.44*fr));}'});
 E9R.pmesh=null})();
function e9LayPuddles(){E9R.pc=[pos.x,pos.z];if(E9R.pmesh){scene.remove(E9R.pmesh);E9R.pmesh.geometry.dispose();E9R.pmesh=null}
 const P=[],C=[],I=[];let n=0;const K=COARSE?26:40;
 for(let k=0;k<K*6&&n<K;k++){const a=Math.random()*6.283,r=3+Math.random()*34,x=pos.x+Math.cos(a)*r,z=pos.z+Math.sin(a)*r;if(typeof free==='function'&&!free(x,z))continue;
  const R=.35+Math.random()*1.05,sx=1+Math.random()*.8,ry=Math.random()*3.14,b=P.length/3,seg=18;P.push(x,.03,z);C.push(x,z,R*1.15);
  for(let s=0;s<=seg;s++){const t=s/seg*6.283,lx=Math.cos(t)*R*sx,lz=Math.sin(t)*R,c=Math.cos(ry),si=Math.sin(ry);P.push(x+lx*c-lz*si,.03,z+lx*si+lz*c);C.push(x,z,R*1.15*Math.max(1,sx))}
  for(let s=0;s<seg;s++)I.push(b,b+2+s,b+1+s);n++}
 if(!n)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aC',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);
 E9R.pmesh=new THREE.Mesh(g,E9R.pm);E9R.pmesh.renderOrder=1;E9R.pmesh.frustumCulled=false;scene.add(E9R.pmesh)}
function e9StartRain(dur){if(ENV9.raining||window.__in)return;ENV9.raining=true;ENV9.rainEnd=performance.now()/1000+(dur||85+Math.random()*40);e9LayPuddles();try{window.dispatchEvent(new CustomEvent('ndm-rain',{detail:{on:true}}))}catch(e){}
 try{toast(TC('하늘이 흐려지더니 소나기가 내려요'))}catch(e){}}
function e9StopRain(){if(!ENV9.raining)return;ENV9.raining=false;ENV9.next=540+Math.random()*360;try{window.dispatchEvent(new CustomEvent('ndm-rain',{detail:{on:false}}))}catch(e){}}
ENV9.startRain=e9StartRain;ENV9.stopRain=e9StopRain;
// ---- sound: rain, sizzling stalls and the crowd close by, louder as you get near ----
const E9S={on:false,t:0};
function e9Audio(){if(E9S.on||!AC||!ambG)return;E9S.on=true;const mk=(type,f,q,kind)=>{const b=AC.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;const g=AC.createGain();g.gain.value=0;b.connect(g);g.connect(ambG);loopNoise(kind||'white',b);return g};
 E9S.rainHi=mk('bandpass',3600,.45);E9S.rainLo=mk('lowpass',700,0,'brown');E9S.sizzle=mk('highpass',4200,0);E9S.crowd=mk('bandpass',780,1.4);
 // crackle on the sizzle: a fast random amplitude wobble
 const lfo=AC.createOscillator();lfo.frequency.value=13;const lg=AC.createGain();lg.gain.value=.35;lfo.connect(lg);E9S.sizzleW=AC.createGain();E9S.sizzleW.gain.value=1;lg.connect(E9S.sizzleW.gain);lfo.start();
 try{E9S.sizzle.disconnect();E9S.sizzle.connect(E9S.sizzleW);E9S.sizzleW.connect(ambG)}catch(e){}}
function e9Sound(dt){if(!AC||AC.state!=='running'||!SND.amb){if(E9S.on){for(const k of['rainHi','rainLo','sizzle','crowd'])E9S[k].gain.value=0}return}e9Audio();if((E9S.t+=dt)<.4)return;E9S.t=0;
 const inside=!!window.__in,T=AC.currentTime,r=ENV9.rain*(inside?.25:1);E9S.rainHi.gain.setTargetAtTime(r*.32,T,.6);E9S.rainLo.gain.setTargetAtTime(r*.5,T,.8);
 let sd=99;if(era==='now'&&typeof STALLS!=='undefined')for(const s of STALLS){const d=Math.hypot(s.x-pos.x,s.z-pos.z);if(d<sd)sd=d}
 const sz=inside?0:Math.pow(Math.max(0,1-sd/14),2)*.22*(1-ENV9.rain*.5);E9S.sizzle.gain.setTargetAtTime(sz,T,.4);
 let n=0;if(typeof idlers!=='undefined')for(const P of idlers){if(!P.g.visible)continue;const d=Math.abs(P.g.position.x-pos.x)+Math.abs(P.g.position.z-pos.z);if(d<14)n+=1-d/14}
 E9S.crowd.gain.setTargetAtTime(inside?0:Math.min(.32,n*.035)*(1-ENV9.rain*.4)*(1-((typeof EMO9!=='undefined'&&EMO9.hush)||0)),T,.7)}
// ---- day → dusk → night button ----
function e9Label(){const k=night?'낮 보기':ENV9.duskT?'밤 보기':'노을 보기';if(ENV9.lab!==k){ENV9.lab=k;const b=$('#bNight');if(b)b.textContent=tr(k)}}
function env9Cycle(){if(night){setNight(false);ENV9.duskT=0}else if(ENV9.duskT){ENV9.duskT=0;setNight(true)}else ENV9.duskT=1;ENV9.lab='';e9Label()}
const e9Mix=(a,b,k)=>a+(b-a)*k;
function env9Tick(dt,t){dt=Math.min(dt,.1)*(ENV9.spd||1);const E=ENV9,now=performance.now()/1000;if(night)E.duskT=0;
 const ap=(v,tg,sp)=>v<tg?Math.min(tg,v+sp*dt):Math.max(tg,v-sp*dt);
 E.nightK=ap(E.nightK,night?1:0,.5);E.dusk=ap(E.dusk,E.duskT,.35);
 // showers: now and then by themselves, or from the button
 if(!E.raining&&!window.__in&&(E.next-=dt)<0)e9StartRain();if(E.raining&&now>E.rainEnd)e9StopRain();
 E.cloud=ap(E.cloud,E.raining?1:0,E.raining?.14:.08);E.rain=ap(E.rain,E.raining&&E.cloud>.55?1:0,E.raining?.22:.18);window.RAIN=E.rain;const W8=window.WX8=window.WX8||{rain:0};if(W8.rain>.5&&W8.rain!==E.wx&&!E.raining&&!window.__in)e9StartRain(70);E.wx=W8.rain=E.rain;
 E.wet=E.rain>.2?Math.min(1,E.wet+dt*E.rain/14):Math.max(0,E.wet-dt/110);
 const lit=Math.min(1,Math.max(E.nightK,E.dusk*.9,E.cloud*.45));E.lit=lit;
 if(E.lightEra!==era||(E.lchk=(E.lchk||0)-dt)<0){E.lchk=4;const n=e9LightPts().length;if(E.lightEra!==era||n!==E.lightN){E.lightEra=era;E.lightN=n;e9BuildLights()}}
 // lighting: blend day/night, then dusk, then the shower's grey
 const nk=E.nightK,d=E.dusk*(1-nk),c=E.cloud,key=[nk,d,c].map(v=>v.toFixed(3)).join();
 if(key!==E.key){E.key=key;const C=E9C;
  C.c.copy(C.dayBg).lerp(C.nightBg,nk).lerp(C.duskBg,d);C.c2.copy(C.rainBg).lerp(C.rainNightBg,nk);C.c.lerp(C.c2,c*.8);scene.background.copy(C.c);scene.fog.color.copy(C.c);
  scene.fog.near=e9Mix(150,35,c);scene.fog.far=e9Mix(560,230,c);
  hemi.intensity=e9Mix(e9Mix(DAY.hemi,NIGHT.hemi,nk),.66,d)*(1-.3*c);hemi.color.copy(C.hemiDay).lerp(C.hemiDusk,d).lerp(C.hemiRain,c*.6);
  sun.intensity=e9Mix(e9Mix(DAY.sun,NIGHT.sun,nk),.9,d)*(1-.85*c);sun.color.copy(C.sunDay).lerp(C.sunNight,nk).lerp(C.sunDusk,d);
  const win=Math.max(e9Mix(DAY.win,NIGHT.win,nk),d*.4,c*.25);winMats.forEach(m=>m.emissiveIntensity=win);frontMat.emissiveIntensity=Math.max(nk*.55,d*.3,c*.15);
  const lamp=Math.max(e9Mix(DAY.lamp,NIGHT.lamp,nk),d*.7);lampLights.forEach(l=>l.intensity=lamp);
  C.top.copy(C.duskTop).lerp(C.rainTop,c);C.k=Math.max(d*(1-c*.7),c*.85)}
 if(d>.01){sun.position.set(pos.x-40-70*d,110-78*d,pos.z+50+10*d)}
 // the dusk sun disc sits on the horizon in the sun's direction
 e9Sun.material.opacity=d*(1-c)*.85;e9Sun.visible=e9Sun.material.opacity>.01;if(e9Sun.visible){const v=new THREE.Vector3(-110,26,50).normalize();e9Sun.position.copy(camera.position).addScaledVector(v,700)}
 const lo=lit*(1-c*.25);E9L.poolM.opacity=lo*.6;E9L.glowM.opacity=lo*.75;E9L.coreM.opacity=Math.min(1,lo*1.2);E9L.g.visible=lo>.01&&!window.__in;
 // rain
 const rv=E.rain>.01&&!window.__in;E9R.lines.visible=E9R.spl.visible=rv;E9R.u.uT.value=t;E9R.u.uC.value.copy(camera.position);E9R.u.uA.value=E.rain;
 if(E.wet>.05&&E9R.pc&&Math.abs(pos.x-E9R.pc[0])+Math.abs(pos.z-E9R.pc[1])>30)e9LayPuddles();
 if(E9R.pmesh){E9R.pmesh.visible=E.wet>.01&&!window.__in;E9R.pu.uWet.value=E.wet;E9R.pu.uTop.value.copy(scene.background).lerp(C9top(),.5);E9R.pu.uHor.value.copy(scene.background);E9R.pu.uLit.value=lit}
 e9Label();e9Sound(dt)}
const C9top=()=>E9C.k>0?E9C.top:E9C.c.copy(scene.background).multiplyScalar(.85);
