// ---------- v10.66 반실사 1단계: 화면 색 보정(필름 톤 곡선 + 시간대별 색), 밤 조명, 성능 측정(#perf), 기기 등급 자동 조절 ----------
// 끄기: #env=old 또는 localStorage ndm-env="old" → 이 블록 전체가 아무 일도 하지 않음(옛 모습).
const ST1={on:!/[#&]env=old/.test(location.hash)&&localStorage.getItem('ndm-env')!=='old',grade:true,tier:'hi',ft:[],acc:0,upT:0,shadow0:0,
 night0:{hemi:NIGHT.hemi,lamp:NIGHT.lamp,bg:NIGHT.bg}};
window.ST1=ST1;
// ---- 밤 조명: 주변광은 낮추고, 가로등·창 불빛이 밤의 주인공이 되게 ----
if(ST1.on){NIGHT.hemi=.21;NIGHT.lamp=2.4;NIGHT.bg='#0e131c';if(night)setNight(true)}
// ---- 화면 후처리 한 번: 필름 톤 곡선, 채도, 그림자·밝은 곳 색(시간대별), 비네트 ----
const GR1={U:{tD:{value:null},uCon:{value:.3},uSat:{value:1.06},uLift:{value:new THREE.Vector3()},uGain:{value:new THREE.Vector3(1,1,1)},uVig:{value:.16},uExp:{value:1}}};
(function(){if(!ST1.on)return;
 const base=renderer.__base,gl2=renderer.capabilities.isWebGL2,sz=new THREE.Vector2();let rt=null;
 const aa=renderer.getContextAttributes&&renderer.getContext().getContextAttributes().antialias;
 function mkRT(){renderer.getDrawingBufferSize(sz);if(rt&&rt.width===sz.x&&rt.height===sz.y)return;if(rt)rt.dispose();
  const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false};
  if(gl2&&aa&&THREE.WebGLMultisampleRenderTarget){rt=new THREE.WebGLMultisampleRenderTarget(sz.x,sz.y,o);rt.samples=4}else rt=new THREE.WebGLRenderTarget(sz.x,sz.y,o);if(renderer.capabilities.isWebGL2||renderer.extensions.get('WEBGL_depth_texture'))rt.depthTexture=new THREE.DepthTexture(sz.x,sz.y,THREE.UnsignedIntType)}
 const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:GR1.U,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
  fragmentShader:'uniform sampler2D tD;uniform float uCon;uniform float uSat;uniform float uVig;uniform float uExp;uniform vec3 uLift;uniform vec3 uGain;varying vec2 vU;'+
   'void main(){vec3 c=clamp(texture2D(tD,vU).rgb*uExp,0.0,1.0);'+
   // 필름 곡선: 어두운 곳은 조금 더 깊게, 밝은 곳은 부드럽게 눌러 하얗게 날아가지 않게
   'vec3 s=c*c*(3.0-2.0*c);c=mix(c,s,uCon);c=c*(1.0-0.10*c*c);c/=0.90;'+
   'float l=dot(c,vec3(0.2126,0.7152,0.0722));c=mix(vec3(l),c,uSat);'+
   'c=c*uGain+uLift*(1.0-c);'+
   'vec2 d=vU-0.5;c*=1.0-uVig*dot(d,d)*2.2;gl_FragColor=vec4(clamp(c,0.0,1.0),1.0);}'}));
 q.frustumCulled=false;qs.add(q);
 const inner=renderer.render.bind(renderer);
 renderer.render=function(s,c){let multi=false;try{multi=AT9.on}catch(e){}if(s!==scene||!ST1.grade||multi||renderer.getScissorTest()||renderer.getRenderTarget()!==null)return inner(s,c);
  mkRT();renderer.setRenderTarget(rt);inner(s,c);const I=renderer.info.render;ST1.ic=I.calls;ST1.it=I.triangles;renderer.setRenderTarget(null);GR1.U.tD.value=rt.texture;base(qs,qc)};
 ST1.rtInfo=()=>rt&&{w:rt.width,h:rt.height,msaa:!!rt.isWebGLMultisampleRenderTarget}})();
// 시간대별 색: 낮(살짝 따뜻한 빛, 푸른 그림자) · 노을(주황 빛, 보라 그림자) · 밤(푸른 그림자, 대비) · 비(채도 낮고 서늘하게)
const GR1P={day:[1.0,.38,1.10,[.000,.006,.016],[1.02,1.0,.97],.16],dusk:[1.0,.34,1.12,[.030,.004,.045],[1.05,.96,.88],.22],
 night:[.94,.40,.96,[.004,.014,.045],[1.03,.97,.90],.32],rain:[.98,.22,.80,[.010,.016,.024],[.96,.99,1.03],.24]};
function gr1Tick(){if(!ST1.on||!ST1.grade)return;const E=window.ENV9||{},nk=E.nightK||0,d=(E.dusk||0)*(1-nk),c=E.cloud||0,U=GR1.U;
 const mix=(k)=>{const D=GR1P.day,o=[0,0,0,[0,0,0],[0,0,0],0];const W=[[GR1P.day,1],[GR1P.dusk,d],[GR1P.night,nk],[GR1P.rain,c*.85]];
  let acc=D.slice(0,3).concat([D[3].slice(),D[4].slice(),D[5]]);for(const[P,w]of W.slice(1)){if(w<=0)continue;for(let i=0;i<3;i++)acc[i]+=(P[i]-acc[i])*w;for(let j=0;j<3;j++){acc[3][j]+=(P[3][j]-acc[3][j])*w;acc[4][j]+=(P[4][j]-acc[4][j])*w}acc[5]+=(P[5]-acc[5])*w}return acc};
 const a=mix();U.uExp.value=a[0];U.uCon.value=a[1];U.uSat.value=a[2];U.uLift.value.set(...a[3]);U.uGain.value.set(...a[4]);U.uVig.value=a[5]}
// ---- 기기 등급 자동 조절: 프레임이 버거우면 픽셀 비율·그림자·빗줄기·후처리 순으로 줄이고, 여유가 오래 이어지면 되돌림 ----
const ST1T={hi:{pr:PR,sh:COARSE?1024:2048,rain:1,grade:true},mid:{pr:Math.min(PR,1.25),sh:1024,rain:.5,grade:true},low:{pr:Math.min(PR,1),sh:512,rain:.25,grade:false}};
function st1SetTier(k,why){if(!ST1T[k]||ST1.tier===k&&why!=='init')return;const T=ST1T[k];ST1.tier=k;
 if(Math.abs(renderer.getPixelRatio()-T.pr)>.01){PR=T.pr;renderer.setPixelRatio(PR);renderer.setSize(innerWidth,innerHeight)}
 if(sun.shadow&&sun.shadow.mapSize.x!==T.sh){sun.shadow.mapSize.set(T.sh,T.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 try{const L=E9R.lines,n=L.geometry.attributes.position.count;L.geometry.setDrawRange(0,Math.floor(n*T.rain/2)*2)}catch(e){}
 ST1.grade=ST1.on&&T.grade;try{localStorage.setItem('ndm-tier',k)}catch(e){}if(why&&why!=='init')console.log('[tier]',k,why)}
function st1Perf(dt){if(document.hidden||dt>.25||dt<=0)return;const F=ST1.ft;F.push(dt);if(F.length>240)F.shift();ST1.acc+=dt;if(ST1.acc<4||F.length<90)return;ST1.acc=0;
 const avg=F.reduce((a,b)=>a+b,0)/F.length,fps=1/avg;ST1.fps=fps;
 if(fps<24&&ST1.tier!=='low'){st1SetTier(ST1.tier==='hi'?'mid':'low','fps '+fps.toFixed(1));F.length=0;ST1.upT=0}
 else if(fps>52&&ST1.tier!=='hi'){if((ST1.upT+=4)>=20){st1SetTier(ST1.tier==='low'?'mid':'hi','fps '+fps.toFixed(1));F.length=0;ST1.upT=0}}else ST1.upT=0}
{const t0=localStorage.getItem('ndm-tier');if(ST1.on&&t0&&ST1T[t0])st1SetTier(t0,'init');else ST1.tier='hi'}
// ---- 성능 측정: #perf 로 열면 화면 오른쪽 위에 FPS·프레임 시간·그리기 호출·삼각형 수, '측정' 버튼은 고정 경로 10곳을 3초씩 돌며 기록 ----
const ST1M={on:/[#&]perf/.test(location.hash),el:null,t:0,fr:0,ms:[]};
function st1Overlay(){if(ST1M.el)return;ST1M.on=true;const d=document.createElement('div');d.id='perf1';d.setAttribute('data-noi18n','');d.style.cssText='position:fixed;right:8px;top:64px;z-index:99;background:rgba(0,0,0,.78);color:#e8f2ff;font:12px/1.45 monospace;padding:6px 9px;border-radius:8px;white-space:pre;max-width:86vw;pointer-events:auto';
 d.innerHTML='<span></span>\n<button type="button" style="font:12px monospace;margin-top:4px">측정</button> <button type="button" style="font:12px monospace;margin-top:4px">닫기</button>';document.body.appendChild(d);ST1M.el=d;const B=d.querySelectorAll('button');B[0].onclick=e=>{e.stopPropagation();st1Bench()};B[1].onclick=e=>{e.stopPropagation();d.remove();ST1M.el=null;ST1M.on=false}}
if(ST1M.on){ST1M.on=false;st1Overlay()}
// 앱 안에서는 주소 끝(#perf)을 붙일 수 없으므로 작은 개발자 버튼으로도 연다(AI 관전 버튼 바로 위)
{const b=document.createElement('button');b.id='st1go';b.type='button';b.textContent='⏱ 성능 측정';b.title='FPS·그리기 호출 표시와 10곳 측정';b.setAttribute('data-noi18n','');
 b.style.cssText='position:fixed;right:10px;bottom:62px;z-index:60;font:11px system-ui,sans-serif;padding:2px 7px;border-radius:10px;border:1px solid rgba(255,255,255,.5);background:rgba(20,26,36,.55);color:#fff;cursor:pointer;opacity:.8';
 b.onclick=e=>{e.stopPropagation();b.blur();st1Overlay()};document.body.appendChild(b)}
function st1Info(){const g=ST1.on&&ST1.grade&&ST1.ic!=null;return g?{calls:ST1.ic+1,triangles:ST1.it+2}:renderer.info.render}
function st1Meter(dt){if(!ST1M.on||!ST1M.el||ST1M.busy)return;ST1M.ms.push(dt*1000);if(ST1M.ms.length>120)ST1M.ms.shift();if((ST1M.t+=dt)<.5)return;ST1M.t=0;
 const a=ST1M.ms.slice().sort((x,y)=>x-y),avg=a.reduce((s,v)=>s+v,0)/a.length,p95=a[Math.floor(a.length*.95)]||0,I=st1Info();
 ST1M.el.firstChild.textContent=`FPS ${(1000/avg).toFixed(0)}  ${avg.toFixed(1)}ms  p95 ${p95.toFixed(1)}ms\n호출 ${I.calls}  삼각형 ${(I.triangles/1000).toFixed(0)}k\n등급 ${ST1.tier}  비율 ${renderer.getPixelRatio().toFixed(2)}  보정 ${ST1.grade?'켬':'끔'}`}
async function st1Bench(){if(ST1M.busy===1)return;ST1M.busy=1;if(ST1M.el)ST1M.el.firstChild.textContent='측정 중… 10곳 × 3초 (화면을 그대로 두세요)';const ids=['gate','main','hotteok','galchi','kalguksu','station','fest','alley','arcade','sungnyemun'].filter(k=>FP[k]),R=[];
 const keys=ids.length>=6?ids:Object.keys(FP).slice(0,10);for(const k of keys.slice(0,10)){const f=FP[k];pos.set(f.px,0,f.pz);await new Promise(r=>setTimeout(r,800));
  const ms=[];let calls=0,tris=0,last=performance.now();await new Promise(res=>{const t0=last;(function s(){const n=performance.now();ms.push(n-last);last=n;const I=st1Info();calls=Math.max(calls,I.calls);tris=Math.max(tris,I.triangles);if(n-t0<3000)requestAnimationFrame(s);else res()})()});
  ms.sort((a,b)=>a-b);const avg=ms.reduce((a,b)=>a+b,0)/ms.length;R.push({k,fps:+(1000/avg).toFixed(1),avg:+avg.toFixed(1),p95:+ms[Math.floor(ms.length*.95)].toFixed(1),calls,tris})}
 const sum={ver:($('#ver')||{}).textContent,ua:navigator.userAgent.slice(0,90),tier:ST1.tier,pr:renderer.getPixelRatio(),w:innerWidth,h:innerHeight,R};console.log('[bench]',JSON.stringify(sum));
let cp=false;try{await navigator.clipboard.writeText(JSON.stringify(sum));cp=true}catch(e){}if(ST1M.el){ST1M.busy=2;ST1M.el.firstChild.textContent=(cp?'측정 끝 · 결과를 클립보드에 복사했어요':'측정 끝 · 이 화면을 캡처해 보내 주세요')+`\n${sum.ver} 등급 ${sum.tier} 비율 ${sum.pr} ${sum.w}x${sum.h}\n`+R.map(r=>`${r.k} ${r.fps}fps p95 ${r.p95}ms ${r.calls}호출 ${(r.tris/1000).toFixed(0)}k`).join('\n')}return sum}
window.st1Bench=st1Bench;
function st1Tick(dt){st1Meter(dt);if(!ST1.on)return;gr1Tick();st1Perf(dt)}
