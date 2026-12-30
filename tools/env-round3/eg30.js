// ========== EG30: 환경 그래픽 정기 회차 (배경팀, 2026-12-30) — 밤 빌딩 창, 밤 숭례문 성곽 조명, 가게 반투명 유리 ==========
// 새 물체·그리기 호출·삼각형 없음(재질 셰이더에 몇 줄씩만 더함). 끄기: 주소 끝 #eg=old 또는 localStorage ndm-eg30 값 off. 하나씩: #eg=nowin, #eg=nogate, #eg=noglass
// 1) 밤 빌딩 창: 창이 전부 똑같이 켜져 노란 격자로 보였다 → 칸마다 켜짐·꺼짐과 빛 색(따뜻한 빛·흰 빛)을 달리함. 어느 칸이 켜지는지는 연출(실제 사무실과 무관).
// 2) 밤 숭례문: 성곽과 계단형 끝이 거의 검게 보였다 → 현재 시대 밤에만 아래에서 비추는 조명처럼 아래가 밝고 위로 갈수록 옅게.
//    근거: 위키미디어 공용 'Sungnyemun 1676.JPG'(2016-01-01 밤, CC BY-SA 4.0)에서 석축·성곽·계단형 끝이 아래에서 따뜻한 흰빛으로 비춰짐. 조명 기구의 자리·세기는 어림.
// 3) 가게 반투명 유리(안에 들어갈 수 있는 가게): 한 가지 색 판이라 빈 벽처럼 보였다 → 위아래 밝기 차와 비스듬한 비침 줄, 밤에는 안에서 새는 따뜻한 빛.
const EG30={on:!/[#&]eg=old/.test(location.hash),n:{win:0,gate:0,glass:0}};window.EG30=EG30;
try{if(localStorage.getItem('ndm-eg30')==='off')EG30.on=false}catch(e){}
if(EG30.on)try{(()=>{const H=location.hash,W_ON=!/[#&]eg=nowin/.test(H),G_ON=!/[#&]eg=nogate/.test(H),S_ON=!/[#&]eg=noglass/.test(H);
 const HF='float egH(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}';
 const chain=(m,key,fn)=>{const prev=m.onBeforeCompile,pk=m.customProgramCacheKey;m.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);fn(sh)};m.customProgramCacheKey=function(){return(pk?pk.call(this):'')+'|'+key};m.userData.eg30=1;m.needsUpdate=true};
 // ---- 1) 밤 빌딩 창 ----
 const WN=[2,4,1,4,2,4],WF=[.46,.40,.50,.38,.48,.62];
 const WE={value:1};EG30.we=WE;
 // 칸(창 하나 또는 한 벌)마다 켜짐·꺼짐, 층마다 켜진 비율이 다름(어떤 층은 거의 다 켜지고 어떤 층은 거의 꺼짐). 현재 시대에만(egE)
 const wpatch=(m,pat)=>{const N={value:WN[pat]||2},F={value:WF[pat]||.45};chain(m,'eg30w',sh=>{sh.uniforms.egN=N;sh.uniforms.egF=F;sh.uniforms.egE=WE;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float egN;uniform float egF;uniform float egE;\n'+HF).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{vec2 egc=floor(vec2(vUv.x*egN,vUv.y));float egh=egH(egc+vec2(3.,7.));float egk=egH(egc.yx+vec2(11.,5.));float egf=egH(vec2(egc.y,floor(egc.x/(egN*6.))+17.));totalEmissiveRadiance*=mix(vec3(1.),step(egh,egF*(.3+1.4*egf))*(.7+.6*egk)*mix(vec3(1.,.95,.84),vec3(.84,.93,1.06),step(.68,egk)),egE);}')});EG30.n.win++};
 // 건물 벽은 반실사 재질(원래 재질을 userData.src로 가리킴)로 바뀌어 그려지므로, 실제로 그려지는 재질을 찾아 붙인다
 const wins=()=>{if(!W_ON)return;buckets.forEach((B,i)=>{const m=winMats[i];if(m&&!m.userData.eg30)wpatch(m,B.pat)});const one=(m,sm)=>{if(!m||m.userData.eg30||!m.emissiveMap||!sm)return;const i=winMats.indexOf(sm.userData.src||sm);if(i>=0&&buckets[i])wpatch(m,buckets[i].pat)};
  for(const o of occluders)one(o.material,o.material);
  // 시장 골목 구간(AL17)이 벽 묶음을 합친 덩어리는 재질 사본을 쓰므로, 합치기 전 메시의 재질로 어느 무늬인지 알아낸다
  if(window.AL17&&AL17.src)for(const[o,mm]of AL17.src)if(mm&&mm.material&&!mm.material.userData.eg30)one(mm.material,o.material)};
 // ---- 2) 밤 숭례문 성곽 조명 ----
 const UP={value:0};EG30.up=UP;
 const gate=()=>{if(!G_ON||!window.HR14||!HR14.ok)return;scene.traverse(o=>{const m=o.material;if(!m||!m.isMeshStandardMaterial||m.userData.eg30||!m.emissiveMap)return;let k='';try{k=String(m.customProgramCacheKey())}catch(e){}const t=/hr16sB/.test(k)?'B':/hr16s[WV]/.test(k)?'W':'';if(!t)return;
   const top=t==='B'?7.9:5,gain=t==='B'?1.7:4.2;
   chain(m,'eg30g'+t,sh=>{sh.uniforms.egUp=UP;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float egUp;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float egy=clamp(vHw.y/'+top.toFixed(1)+',0.,1.);float egg=mix(1.5,.5,smoothstep(0.,1.,egy))*(.88+.24*hsN(vec2((vHw.x+vHw.z)*.33,1.7)));totalEmissiveRadiance*=mix(vec3(1.),vec3(1.,1.05,1.14)*('+gain.toFixed(2)+'*egg),egUp);}')});EG30.n.gate++})};
 // ---- 3) 가게 반투명 유리 ----
 const frost=[];EG30.frost=frost;const glass=()=>{if(!S_ON)return;scene.traverse(o=>{const m=o.material;if(!m||!m.isMeshLambertMaterial||!m.transparent||m.userData.eg30||m.depthWrite||Math.abs(m.opacity-.72)>.001)return;
   m.emissive.set('#ffd9a0');m.emissiveIntensity=0;frost.push(m);EG30.n.glass++;
   chain(m,'eg30s',sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vEgW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvEgW=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vEgW;').replace('#include <map_fragment>','#include <map_fragment>\n{float egg=clamp((vEgW.y-.8)/2.3,0.,1.);float egd=fract(((vEgW.x+vEgW.z)*.62+vEgW.y*.95)/2.7);float egs=smoothstep(.0,.03,egd)*(1.-smoothstep(.17,.2,egd))+.6*smoothstep(.26,.28,egd)*(1.-smoothstep(.31,.33,egd));diffuseColor.rgb*=mix(vec3(.60,.72,.83),vec3(.84,.92,.98),egg);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),egs*.42);}')})})};
 let t0=0;const step=()=>{try{t0++;if(t0<60||t0%25===0){wins();gate();glass()}UP.value=window.HR14&&HR14.warm?1:0;WE.value=era==='now'?1:0;{const gl=.32*Math.max(0,Math.min(1,(window.ENV9&&ENV9.lit)||0));for(const m of frost)m.emissiveIntensity=gl}}catch(e){EG30.err=String(e&&e.message||e)}};
 step();setInterval(step,200);EG30.ok=1})()}catch(e){console.warn('EG30',e);EG30.err=String(e&&e.message||e)}
// ========== EG30 end ==========
