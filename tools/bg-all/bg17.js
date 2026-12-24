// ========== BG17: 전 지역·전 시대 배경 표면과 지붕 (배경팀, 2026-12-24) ==========
// 사용자 지시(2026-12-24): 다른 지역·다른 시대 전체를 지금 숭례문 근방 수준으로, 최적화와 함께.
// 방법: 새 물체를 늘리지 않고 재질 셰이더와 캔버스 그림으로 칠한다(그리기 호출 0). 옛 시대 지붕은 건물마다 세 겹이던 판을 한 덩어리로 합쳐 호출이 줄어든다.
//  1) 터 지도(1024px 한 장): 건물 발치(R)·길 한가운데(G)·얼룩 자리(B)를 미리 그려, 모든 시대의 바닥이 벽 밑은 어둡게, 다닌 자리는 밝게 닳아 보이게 한다.
//  2) 옛 시대 벽: 벽을 따라 잰 길이로 칸(기둥 사이)을 나누고 칸마다 문·창·민벽·가게 앞 중 하나를 고른다(늘어짐 없음). 그림은 512~1024px로 새로 그림.
//  3) 옛 시대 지붕: 1897 기와(오목한 물매·용마루)·초가(둥근 물매), 1950 함석(낮은 물매·덧댄 판), 1970 옥상 난간.
// 근거와 연출: 한옥의 기둥·인방·회벽·띠살창·판문, 판잣집 널벽과 함석 덧댐, 1970년대 콘크리트 상가의 셔터·띠창, 붉은 벽돌은 그 시대의 일반적인 모습을 그린 것이고
//  특정 건물의 복원이 아니다. 건물 자리와 크기는 지금 지도(OSM) 그대로 쓰던 것을 바꾸지 않았다.
//  4) 옛 시대 좌판 소품 합치기(호출 줄이기, 겉모습 그대로).
//  5) 옛 시대 밤 창 불빛(벽 그림의 창 자리가 밤에 켜짐, 연출).
//  6) 시대별 거리 소품(벽 발치의 장작·장독·지게, 드럼통·궤짝, 연탄·쓰레기통·짐자전거 등, 연출).
// 끄기: 주소 끝 #bg=old 또는 localStorage ndm-bg17="off". 지붕만 끄기 #bg=noroof. 소품 합치기만 끄기 #bg=nopack. 밤 창 불빛만 끄기 #bg=noglow. 거리 소품만 끄기 #bg=noprops. 밤·비 손질만 끄기 #bg=nonight.
const BG17={on:(()=>{try{return !/[#&]bg=old/.test(location.hash)&&localStorage.getItem('ndm-bg17')!=='off'}catch(e){return true}})(),n:{}};window.BG17=BG17;
// ---- 0) 밤·비 손질 (공개판 점검 7차 9번·10번, 2026-12-24). 위 스위치(#bg=old)와 따로 돈다. 끄기 #bg=nonight
//  가) 옛 시대의 밤: 가로등이 거의 없는 시대라 불빛 웅덩이 밖은 사람이 안 보일 만큼 어두웠다. 옛 시대에서만 하늘빛·달빛을 올려 달밤 정도로 맞춘다(현재는 그대로).
//  나) 비에 젖은 바닥: 거칠기가 낮아진 바닥에 숭례문 조명이 거울처럼 비쳐 주인공 발밑에 흰 타원이 생겼다. 바닥이 직접 비추는 빛의 세기를 눌러 은은한 윤기만 남긴다.
BG17.fix=(()=>{try{return !/[#&]bg=nonight/.test(location.hash)&&localStorage.getItem('ndm-bg17n')!=='off'}catch(e){return true}})();
if(BG17.fix)try{(()=>{
 const N0={hemi:NIGHT.hemi,sun:NIGHT.sun},OLD={hemi:Math.max(N0.hemi,.42),sun:Math.max(N0.sun,.27)};BG17.n.night=0;BG17.n.wet=0;
 const CAP='{vec3 bgS0=reflectedLight.directSpecular;reflectedLight.directSpecular=bgS0/(1.+max(bgS0.r,max(bgS0.g,bgS0.b))/.2);}';
 const cap=m=>{if(!m||m.userData.bg17sp)return;m.userData.bg17sp=1;const prev=m.onBeforeCompile,pk=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+CAP)};
  m.customProgramCacheKey=function(){return(pk?pk.call(this):'')+'|bg17sp'};m.needsUpdate=true;BG17.n.wet++};
 const step=()=>{try{
   if(window.R2&&R2.ground)for(const G of R2.ground)cap(G.m);
   if(window.__in)return;const T=era==='now'?N0:OLD;
   if(NIGHT.hemi!==T.hemi||NIGHT.sun!==T.sun){NIGHT.hemi=T.hemi;NIGHT.sun=T.sun;BG17.n.night=T===OLD?1:0;if(window.ENV9)ENV9.key=''}
  }catch(e){BG17.errN=String(e&&e.message||e)}};
 step();setInterval(step,400)})()}catch(e){console.warn('BG17 night',e);BG17.errN=String(e&&e.message||e)}
if(BG17.on)try{(()=>{
 const B0=-300,B1=330,B2=-250,B3=290,SW=B1-B0,SH=B3-B2,rr=(i,k)=>hash(i*7+3,k*13+5);
 // ---- 1) 터 지도
 // 번짐(shadowBlur)을 도형마다 걸면 느린 기기에서 처음 화면이 몇 초 늦어진다. 도형은 번짐 없이 따로 그려 두고, 그 그림을 통째로 한 번씩만 번지게 한다.
 const SM=canvasTex(1024,1024,(g,w,h)=>{const mx=x=>(x-B0)/SW*w,mz=z=>(z-B2)/SH*h,px=w/SW;g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';
  const layer=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.lineCap=q.lineJoin='round';return q},OFF=4096,
   halo=(q,col,bl,n=1)=>{g.save();g.shadowColor=col;g.shadowBlur=bl;g.shadowOffsetX=OFF;for(let i=0;i<n;i++)g.drawImage(q.canvas,-OFF,0);g.restore()};
  // 길(G): 폭에 따라 세 묶음으로 나눠 묶음마다 한 번 번지게
  {const RL=[layer(),layer(),layer()],RB=[0,0,0],RN=[0,0,0];g.lineCap=g.lineJoin='round';g.strokeStyle='rgb(0,150,0)';(typeof roadNet!=='undefined'?roadNet:[]).forEach(n=>{if(!n.pts||n.pts.length<2)return;const W=n.W&&n.W.length?n.W.reduce((a,b)=>a+b,0)/n.W.length:5,k=W<5?0:W<10?1:2,lw=Math.max(1.5,W*.42*px);
    for(const q of[g,RL[k]]){q.strokeStyle=q===g?'rgb(0,150,0)':'#fff';q.lineWidth=lw;q.beginPath();n.pts.forEach((p,i)=>i?q.lineTo(mx(p[0]),mz(p[1])):q.moveTo(mx(p[0]),mz(p[1])));q.stroke()}RB[k]+=W*.5*px;RN[k]++});
   RL.forEach((q,k)=>{if(RN[k])halo(q,'rgb(0,255,0)',RB[k]/RN[k])})}
  for(let i=0;i<520;i++){const x=rr(i,1)*w,y=rr(i,2)*h,r=3+rr(i,3)*16,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(0,0,255,'+(.25+rr(i,4)*.5)+')');gr.addColorStop(1,'rgba(0,0,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*(.5+rr(i,5)*.6),rr(i,6)*3.1,0,6.3);g.fill()}
  // 건물 발치(R): 건물 자리를 한 장에 그리고 넓게 두 번, 좁게 두 번 번지게
  {const q=layer();q.fillStyle=q.strokeStyle='#fff';q.lineWidth=1.6;q.beginPath();blds.forEach(b=>{b.p.forEach((p,i)=>i?q.lineTo(mx(p[0]),mz(p[1])):q.moveTo(mx(p[0]),mz(p[1])));q.closePath()});q.fill('nonzero');q.stroke();
   const t=layer();t.drawImage(q.canvas,0,0);t.globalCompositeOperation='source-in';t.fillStyle='rgb(240,0,0)';t.fillRect(0,0,w,h);g.drawImage(t.canvas,0,0);halo(q,'rgb(255,0,0)',7,2);halo(q,'rgb(255,0,0)',3,2)}
  g.globalCompositeOperation='source-over'});
 SM.wrapS=SM.wrapT=THREE.ClampToEdgeWrapping;SM.anisotropy=1;BG17.sm=SM;
 // ---- 셰이더 조각
 const VW='varying vec3 vBw;varying vec3 vBn;',VS='#include <begin_vertex>\n{vec4 bw=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nbw=instanceMatrix*bw;\n#endif\nvBw=(modelMatrix*bw).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);}',
  NZ='uniform sampler2D bgSM;uniform float bgNt;float bgH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float bgN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bgH(i),bgH(i+vec2(1.,0.)),f.x),mix(bgH(i+vec2(0.,1.)),bgH(i+vec2(1.,1.)),f.x),f.y);}'+
   'vec3 bgS(vec3 w){return texture2D(bgSM,vec2((w.x-('+B0+'.))/'+SW+'.,1.-(w.z-('+B2+'.))/'+SH+'.)).rgb;}';
 // paint(재질, 캐시 키, map_fragment 뒤에 넣을 조각[, map_fragment를 통째로 바꿀 조각])
 const NT={value:0};BG17.nt=NT;setInterval(()=>{try{NT.value=BG17.glow?(ENV9.lit||0):0}catch(e){}},150);
 const paint=(mt,key,frag,mapF)=>{const prev=mt.onBeforeCompile,pk=mt.customProgramCacheKey;mt.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);sh.uniforms.bgSM={value:SM};sh.uniforms.bgNt=NT;
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+VW).replace('#include <begin_vertex>',VS);
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+VW+'\n'+NZ).replace('#include <map_fragment>',(mapF||'#include <map_fragment>')+'\n{'+frag+'}')};
  mt.customProgramCacheKey=()=>(pk?pk.call(mt):'')+key;mt.needsUpdate=true;return mt};
 // 바닥: 넓은 붓 자국 + 잔 얼룩 + 벽 밑 때 + 다닌 자리 + 젖은 얼룩. s=세기(흙 1, 포장 .45)
 const groundF=(s,peb,ws)=>'vec3 sm=bgS(vBw);float a=bgN(vBw.xz*.085)*.62+bgN(vBw.xz*.47+7.3)*.38,b=bgN(vBw.xz*2.9+1.7),c=bgN(vBw.xz*17.+4.1);vec3 k=mix(vec3(1.),mix(vec3(.84,.87,.93),vec3(1.12,1.07,.97),smoothstep(.28,.74,a)),'+ws.toFixed(2)+');k*=1.+('+(.2*s).toFixed(3)+')*(b-.5);'+
   (peb?'k*=1.-'+(.09*s).toFixed(3)+'*smoothstep(.74,.92,c);k*=1.+'+(.06*s).toFixed(3)+'*smoothstep(.24,.06,c);':'')+
   'k=mix(k,k*vec3(1.13,1.10,1.03),clamp(sm.g*1.25,0.,1.)*'+(.8*s).toFixed(3)+');k=mix(k,k*vec3(.82,.86,.76),sm.b*'+(.55*s).toFixed(3)+');k=mix(k,k*vec3(.50,.52,.52),smoothstep(.05,.55,sm.r)*'+(.55+.3*s).toFixed(3)+');diffuseColor.rgb*=k;';
 paint(ground.material,'bg17gG',groundF(.6,0,.4));
 EO.fills.forEach((m,i)=>{if(i!==1&&m.userData.m0)paint(m.userData.m0,'bg17gP',groundF(.42,0,.5))});EO.roads.forEach((m,i)=>{if(m.userData.m0)paint(m.userData.m0,i?'bg17gP':'bg17gR',groundF(i?.42:.5,0,i?.5:.32))});
 BG17.n.ground=5+EO.fills.length+EO.roads.length;
 let eraDone=0;const eraSetup=()=>{if(eraDone)return;eraDone=1;eraTex();
 const flat=(m,c)=>{if(m.map){m.map.dispose();m.map=null}m.color.set(c);return m};
 paint(flat(ETX.dirt,'#7f6b50'),'bg17gD',groundF(1,1,1));paint(flat(ETX.dirt2,'#877358'),'bg17gD',groundF(1,1,1));paint(flat(ETX.oldAsph,'#66665f'),'bg17gA',groundF(.8,1,.55));paint(flat(ETX.cement,'#7d786f'),'bg17gC',groundF(.7,0,.6));
 // ---- 2) 옛 시대 벽: 칸 나누기. 그림 한 장 = 가로 4칸(문·창·민벽·가게), 세로 2줄(아래: 1층, 위: 2층 이상)
 const wallMap=(bw,fh)=>'float bgLm=0.,bgLr=0.,bgLl=1.;\n#ifdef USE_MAP\n{vec3 bn=normalize(vBn);vec2 uvw=vUv;vec4 texelColor;if(abs(bn.y)<.6){vec2 tg=normalize(vec2(-bn.z,bn.x));float al=dot(vBw.xz,tg)/'+bw.toFixed(2)+'+.5,fl=vBw.y/'+fh.toFixed(2)+';float kk=floor(bgH(vec2(floor(al),floor(dot(vBw.xz,bn.xz)*.11)))*4.),up=step(1.,fl);kk=mod(kk+up*floor(fl),4.);bgLr=bgH(vec2(floor(al)*1.7+floor(fl)*5.3,floor(dot(vBw.xz,bn.xz)*.11)+9.));'+
   'vec2 cu=vec2(al*.25,fl*.5);uvw=vec2((clamp(fract(al),.006,.994)+kk)*.25,(clamp(fl-floor(fl),.008,.992)+up)*.5);\n#if __VERSION__ >= 300\ntexelColor=textureGrad(map,uvw,dFdx(cu),dFdy(cu));\n#else\ntexelColor=texture2D(map,uvw);\n#endif\nbgLm=1.-texelColor.a;bgLl=dot(texelColor.rgb,vec3(.3,.6,.1));}else texelColor=texture2D(map,uvw);texelColor.a=1.;texelColor=mapTexelToLinear(texelColor);diffuseColor*=texelColor;}\n#endif',
  wallF=(g,w,gl)=>'if(abs(vBn.y)<.6){vec2 q=vec2(vBw.x+vBw.z*.6,vBw.y*1.3+vBw.z*.3);float a=bgN(q*.21)+.5*bgN(q*.53+3.7);vec3 k=mix(vec3(.88,.90,.95),vec3(1.07,1.04,.97),smoothstep(.45,1.05,a));float gr=1.-smoothstep(.1,'+g.toFixed(2)+',vBw.y+(bgN(vBw.xz*1.3)-.5)*.6);k=mix(k,k*vec3('+w+'),gr*.65);float st=smoothstep(.62,.9,bgN(vec2((vBw.x+vBw.z)*1.9,vBw.y*.12)));k*=1.-.10*st;diffuseColor.rgb*=k;'+(gl||'')+'}';
 // 그림 도우미: 칸 하나는 256x256
 const C=256,hx=(n,a)=>{n=Math.max(0,Math.min(255,n|0));return n},rgb=(r,g2,b,a)=>'rgba('+hx(r)+','+hx(g2)+','+hx(b)+','+(a==null?1:a)+')';
 const atlas=(draw,lit)=>{const t=canvasTex(C*4,C*2,(g)=>{for(let row=0;row<2;row++)for(let k=0;k<4;k++){g.save();g.translate(k*C,(1-row)*C);g.beginPath();g.rect(0,0,C,C);g.clip();draw(g,k,row,k+row*4);
   // 밤 불빛 자리: 창·가게 안 네모의 알파를 깎아 둔다(셰이더가 1-알파를 불빛 세기로 읽고, 색은 그대로)
   const L=lit&&lit[row]&&lit[row][k];if(L){g.globalCompositeOperation='destination-out';for(const[x,y,w,h,a]of L){g.fillStyle='rgba(0,0,0,'+a+')';g.fillRect(x+2,y+2,w-4,h-4)}g.globalCompositeOperation='source-over'}g.restore()}},1,1);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t};
 // 붓 자국: 넓고 옅은 얼룩 n개
 const h2r=c=>{const n=parseInt(c.slice(1),16);return (n>>16&255)+','+(n>>8&255)+','+(n&255)};
 const blot=(g,s,n,cols,a0,a1,x0=0,y0=0,w=C,h=C)=>{g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();for(let i=0;i<n;i++){const x=x0+rr(s+i,1)*w,y=y0+rr(s+i,2)*h,r=14+rr(s+i,3)*46,c=h2r(cols[i%cols.length]),al=a0+rr(s+i,4)*(a1-a0);g.save();g.translate(x,y);g.rotate(rr(s+i,6)*3.1);g.scale(1,.3+rr(s+i,5)*.5);const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba('+c+','+al.toFixed(3)+')');gr.addColorStop(.55,'rgba('+c+','+(al*.55).toFixed(3)+')');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(-r,-r,2*r,2*r);g.restore()}g.restore()};
 const lines=(g,s,n,col,a,x0,y0,w,h,vert)=>{g.strokeStyle=col;for(let i=0;i<n;i++){g.globalAlpha=a*(.4+rr(s+i,7)*.6);g.lineWidth=.6+rr(s+i,8)*1.2;const t=rr(s+i,9);g.beginPath();if(vert){g.moveTo(x0+t*w,y0);g.lineTo(x0+t*w+(rr(s+i,10)-.5)*3,y0+h)}else{g.moveTo(x0,y0+t*h);g.lineTo(x0+w,y0+t*h+(rr(s+i,10)-.5)*3)}g.stroke()}g.globalAlpha=1};
 const wood=(g,s,x,y,w,h,base,vert)=>{g.fillStyle=base;g.fillRect(x,y,w,h);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();lines(g,s,Math.max(3,(vert?w:h)/3|0),'#2a1a10',.35,x,y,w,h,vert);lines(g,s+50,Math.max(2,(vert?w:h)/5|0),'#c9a678',.22,x,y,w,h,vert);g.restore()};
 // -- 1897 한옥 (칸 3 m, 높이 3 m): 막돌 기단, 기둥, 인방, 회벽, 띠살창/판문/민벽/가게 앞
 const hanok=atlas((g,k,row,s)=>{const P='#efe6d2';g.fillStyle=P;g.fillRect(0,0,C,C);blot(g,s*31,26,['#d8ccb0','#f7f1e2','#cfc2a4','#e2d6bb'],.10,.32);
   if(row===0){ // 기단 0~.5 m (아래 43px)
    const by=C-43;g.fillStyle='#8f8676';g.fillRect(0,by,C,43);for(let i=0;i<22;i++){const x=rr(s+i,11)*C,y=by+4+rr(s+i,12)*32,w=16+rr(s+i,13)*26,h=9+rr(s+i,14)*10,v=118+rr(s+i,15)*60;g.fillStyle=rgb(v,v-6,v-20);g.beginPath();g.ellipse(x,y,w/2,h/2,(rr(s+i,16)-.5)*.3,0,6.3);g.fill();g.strokeStyle='rgba(50,44,36,.5)';g.lineWidth=1.2;g.stroke()}
    blot(g,s*17,8,['#5d5a4a','#6b6f55'],.12,.3,0,by-14,C,40); // 흙 튄 자국·이끼
    wood(g,s+1,0,by-9,C,9,'#6b4a30',false); // 하인방
    if(k===0){ // 띠살창
     const x=70,y=62,w=116,h=96;wood(g,s+2,x-7,y-7,w+14,h+14,'#5f4129',false);g.fillStyle='#e9dcc0';g.fillRect(x,y,w,h);blot(g,s*13,6,['#d6c7a6','#f3ead6'],.15,.3,x,y,w,h);g.strokeStyle='#6a4a30';g.lineWidth=2.2;for(let i=1;i<10;i++){g.beginPath();g.moveTo(x+w*i/10,y);g.lineTo(x+w*i/10,y+h);g.stroke()}for(const t of[.12,.2,.46,.54,.8,.88]){g.beginPath();g.moveTo(x,y+h*t);g.lineTo(x+w,y+h*t);g.stroke()}g.lineWidth=4;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.stroke()}
    else if(k===1){ // 판문(널문 두 짝)
     const x=58,y=52,w=140,h=by-9-52;wood(g,s+3,x-8,y-8,w+16,h+8,'#553a25',false);wood(g,s+4,x,y,w/2-1,h,'#7a5a3c',true);wood(g,s+5,x+w/2+1,y,w/2-1,h,'#72533a',true);g.fillStyle='#2c1e14';g.fillRect(x+w/2-1,y,2,h);for(const t of[.18,.82]){g.fillStyle='#4a3322';g.fillRect(x,y+h*t,w,7)}g.fillStyle='#1f1a16';g.beginPath();g.arc(x+w/2-9,y+h*.5,3.5,0,6.3);g.arc(x+w/2+9,y+h*.5,3.5,0,6.3);g.fill()}
    else if(k===2){ // 민벽: 중방 하나와 벽선
     wood(g,s+6,0,118,C,8,'#6b4a30',false);wood(g,s+7,124,40,7,78,'#6b4a30',true);blot(g,s*19,5,['#b9ab8c'],.2,.35,20,130,216,70)}
    else{ // 가게 앞: 들어열개 문을 들어 올린 어두운 안, 선반
     const x=40,y=58,w=176,h=by-9-58;g.fillStyle='#2a221b';g.fillRect(x,y,w,h);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(90,70,50,.25)');g.fillStyle=gr;g.fillRect(x,y,w,h);for(const t of[.42,.72]){g.fillStyle='#6b4f36';g.fillRect(x+6,y+h*t,w-12,5)}for(let i=0;i<9;i++){g.fillStyle=['#b08a5a','#8a5a3a','#d9c9a0','#5a3b26','#c9b48a'][i%5];const bx=x+12+i*18,bh=10+rr(s+i,21)*12,t=i%2?.72:.42;g.fillRect(bx,y+h*t-bh,13,bh)}
     wood(g,s+8,x-7,y-7,w+14,9,'#5f4129',false);wood(g,s+9,x-7,y,7,h,'#5f4129',true);wood(g,s+10,x+w,y,7,h,'#5f4129',true);wood(g,s+11,x,y-22,w,16,'#6f5238',false);lines(g,s,10,'#3a2a1c',.6,x,y-22,w,16,true)}
    wood(g,s+12,0,26,C,20,'#63432b',false);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,46,C,5); // 창방과 그 그늘
    g.fillStyle=P;g.fillRect(0,0,C,26);blot(g,s*23,6,['#d8ccb0','#cbbf9f'],.15,.3,0,0,C,26)}
   else{ // 위 띠(높은 집 3 m 위): 회벽과 살창, 도리
    wood(g,s+13,0,C-14,C,14,'#63432b',false);if(k%2===0){const x=92,y=150,w=72,h=46;wood(g,s+14,x-5,y-5,w+10,h+10,'#5f4129',false);g.fillStyle='#3a2f26';g.fillRect(x,y,w,h);g.strokeStyle='#7a583a';g.lineWidth=3;for(let i=1;i<7;i++){g.beginPath();g.moveTo(x+w*i/7,y);g.lineTo(x+w*i/7,y+h);g.stroke()}}
    blot(g,s*29,8,['#bfb292','#a89a7a'],.12,.3,0,120,C,120)}
   wood(g,s+15,0,0,11,C,'#684831',true);wood(g,s+16,C-11,0,11,C,'#684831',true);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(11,0,3,C)},
  [[[[70,62,116,96,.8]],null,null,[[40,58,176,146,.4]]],[[[92,150,72,46,.55]],null,[[92,150,72,46,.55]],null]]); // 기둥(칸 양끝 반쪽씩)과 그늘
 // -- 1950 판잣집 (칸 3 m, 높이 2.7 m): 세로 널, 덧댄 함석·루핑, 널문, 창
 const plank=atlas((g,k,row,s)=>{let x=0,i=0;while(x<C){const w=13+rr(s+i,31)*15,v=rr(s+i,32),c=v<.3?'#6f5a44':v<.55?'#7d6650':v<.8?'#5f4c3a':'#8a745c';wood(g,s*7+i,x,0,w,C,c,true);g.fillStyle='rgba(20,14,10,.75)';g.fillRect(x+w-1.5,0,1.8,C);if(rr(s+i,33)<.3){g.fillStyle='rgba(30,22,16,.5)';g.fillRect(x,rr(s+i,34)*C,w,2)}x+=w;i++}
   blot(g,s*41,10,['#3d3026','#94806a'],.10,.28);
   for(const y of[46,row?130:150]){g.fillStyle='#4f3f31';g.fillRect(0,y,C,9);for(let j=0;j<12;j++){g.fillStyle='#1d1612';g.fillRect(10+j*21,y+3,2.5,2.5)}} // 가로 띠장과 못
   const tin=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let j=0;j<w;j+=7){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x+j,y,2.5,h);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+j+4,y,2,h)}blot(g,s*43+x,4,['#8b5a3c','#6b3f28'],.2,.5,x,y,w,h);g.strokeStyle='rgba(20,16,12,.6)';g.lineWidth=1.5;g.strokeRect(x,y,w,h)};
   if(row===0){if(k===0){const X=84,Y=62,W=88,H=C-62;g.fillStyle='#1c1612';g.fillRect(X-4,Y-4,W+8,H+4);wood(g,s+3,X,Y,W-10,H,'#6a543f',true);for(const t of[.2,.75]){g.fillStyle='#4a3a2c';g.fillRect(X,Y+H*t,W-10,8)}}
    else if(k===1){const X=70,Y=70,W=116,H=78;g.fillStyle='#3e3024';g.fillRect(X-6,Y-6,W+12,H+12);g.fillStyle='#55626a';g.fillRect(X,Y,W,H);g.fillStyle='#c9c2ae';g.fillRect(X,Y,W*.45,H);g.strokeStyle='#3e3024';g.lineWidth=4;g.beginPath();g.moveTo(X+W/2,Y);g.lineTo(X+W/2,Y+H);g.moveTo(X,Y+H/2);g.lineTo(X+W,Y+H/2);g.stroke();tin(14,170,90,70,'#8a8f93')}
    else if(k===2){tin(30,60,120,96,'#7f8386');g.fillStyle='#2e2a27';g.fillRect(150,40,86,130);blot(g,s*47,5,['#4a443e','#1d1a18'],.2,.4,150,40,86,130)} // 함석과 루핑(검은 기름종이)
    else{const X=30,Y=74,W=196,H=C-74-50;g.fillStyle='#231c16';g.fillRect(X,Y,W,H);g.fillStyle='#6b5642';g.fillRect(X,Y+H,W,10);for(let j=0;j<8;j++){g.fillStyle=['#7a7a52','#b8322a','#d9cfb8','#3f5a7a','#c9a23a'][j%5];g.fillRect(X+10+j*23,Y+H-16-rr(s+j,35)*14,17,16+rr(s+j,35)*14)}g.fillStyle='#77765a';g.beginPath();g.moveTo(X-8,Y-6);g.lineTo(X+W+8,Y-6);g.lineTo(X+W+2,Y+22);g.lineTo(X-2,Y+26);g.fill();blot(g,s*53,4,['#5a593f'],.2,.4,X,Y-6,W,30)}
    g.fillStyle='rgba(60,48,36,.55)';g.fillRect(0,C-18,C,18);blot(g,s*59,8,['#5a4a38','#3a3026'],.2,.4,0,C-40,C,40)}
   else{if(k%2){tin(40,70,150,110,k===1?'#84888b':'#8b5a3c')}else{const X=96,Y=90,W=64,H=50;g.fillStyle='#3e3024';g.fillRect(X-5,Y-5,W+10,H+10);g.fillStyle='#4d5a62';g.fillRect(X,Y,W,H);g.strokeStyle='#3e3024';g.lineWidth=3;g.beginPath();g.moveTo(X+W/2,Y);g.lineTo(X+W/2,Y+H);g.stroke()}}},
  [[null,[[70,70,116,78,.75]],null,[[30,74,196,132,.45]]],[[[96,90,64,50,.65]],null,[[96,90,64,50,.65]],null]]);
 // -- 붉은 벽돌 (칸 4 m, 층 3.3 m): 1950 시장 밖 건물, 1970 일부
 const brickBg=(g,s)=>{g.fillStyle='#b9a894';g.fillRect(0,0,C,C);for(let y=0;y<C;y+=8)for(let x=(y/8)%2?-10:0;x<C;x+=20){const v=rr(s+x,y),r=142+v*40,b=rr(x+s*3,y+1);g.fillStyle=b<.08?rgb(96,62,50):b>.93?rgb(176,120,96):rgb(r,r*.62,r*.5);g.fillRect(x+1,y+1,18.2,6.4)}blot(g,s*61,12,['#5a3a30','#c9a890'],.07,.2)};
 const frameWin=(g,x,y,w,h,arch,dark)=>{g.fillStyle='#e6dccb';if(arch){g.beginPath();g.moveTo(x-6,y+h+6);g.lineTo(x-6,y);g.arc(x+w/2,y,w/2+6,Math.PI,0);g.lineTo(x+w+6,y+h+6);g.fill()}else g.fillRect(x-6,y-6,w+12,h+12);g.fillStyle=dark||'#3b4650';if(arch){g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y);g.arc(x+w/2,y,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.fill()}else g.fillRect(x,y,w,h);const gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,'rgba(190,210,225,.35)');gr.addColorStop(.5,'rgba(190,210,225,0)');g.fillStyle=gr;g.fillRect(x,y,w,h);g.strokeStyle='#e6dccb';g.lineWidth=3;g.beginPath();g.moveTo(x+w/2,y-(arch?w/2:0));g.lineTo(x+w/2,y+h);g.moveTo(x,y+h*.45);g.lineTo(x+w,y+h*.45);g.stroke();g.fillStyle='#d2c7b4';g.fillRect(x-9,y+h+5,w+18,6);g.fillStyle='rgba(40,26,20,.22)';g.fillRect(x-4,y+h+11,w+8,16)};
 const brick=atlas((g,k,row,s)=>{brickBg(g,s);if(row===0){g.fillStyle='#8c8377';g.fillRect(0,C-30,C,30);blot(g,s*67,6,['#6b655c','#a39a8c'],.2,.4,0,C-30,C,30);
    if(k===0){const X=92,Y=84,W=72,H=C-84;g.fillStyle='#e6dccb';g.beginPath();g.moveTo(X-8,C);g.lineTo(X-8,Y);g.arc(X+W/2,Y,W/2+8,Math.PI,0);g.lineTo(X+W+8,C);g.fill();g.fillStyle='#4a3626';g.beginPath();g.moveTo(X,C);g.lineTo(X,Y);g.arc(X+W/2,Y,W/2,Math.PI,0);g.lineTo(X+W,C);g.fill();g.fillStyle='#2e2118';g.fillRect(X+W/2-1,Y-W/2,2,C);for(const t of[.3,.65]){g.strokeStyle='#33261b';g.lineWidth=2;g.strokeRect(X+7,Y+(C-Y)*t-30,W/2-12,50);g.strokeRect(X+W/2+5,Y+(C-Y)*t-30,W/2-12,50)}}
    else if(k===1){frameWin(g,40,70,62,104);frameWin(g,154,70,62,104)}
    else if(k===2){const X=30,Y=74,W=196,H=118;g.fillStyle='#3c2e24';g.fillRect(X-7,Y-7,W+14,H+14);g.fillStyle='#34424c';g.fillRect(X,Y,W,H);const gr=g.createLinearGradient(X,Y,X+W,Y+H);gr.addColorStop(0,'rgba(200,220,235,.4)');gr.addColorStop(.6,'rgba(200,220,235,0)');g.fillStyle=gr;g.fillRect(X,Y,W,H);g.strokeStyle='#3c2e24';g.lineWidth=4;for(const t of[.33,.66]){g.beginPath();g.moveTo(X+W*t,Y);g.lineTo(X+W*t,Y+H);g.stroke()}g.fillStyle='#6f5a48';g.fillRect(X-7,Y-30,W+14,20)}
    else{g.fillStyle='#4a4f52';g.fillRect(200,0,9,C);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(201,0,2.5,C);for(const y of[40,150]){g.fillStyle='#33383b';g.fillRect(196,y,17,6)}frameWin(g,60,80,70,96)}}
   else{if(k===3)frameWin(g,92,86,72,100);else{frameWin(g,36,86,66,100,k===1);frameWin(g,154,86,66,100,k===1)}g.fillStyle='#cdbfa8';g.fillRect(0,C-10,C,10);g.fillStyle='rgba(30,20,16,.2)';g.fillRect(0,C-0,C,4)}},
  [[null,[[40,70,62,104,.75],[154,70,62,104,.75]],[[30,74,196,118,.85]],[[60,80,70,96,.75]]],[[[36,86,66,100,.7],[154,86,66,100,.7]],[[36,86,66,100,.7],[154,86,66,100,.7]],[[36,86,66,100,.7],[154,86,66,100,.7]],[[92,86,72,100,.7]]]]);
 // -- 1970 콘크리트 상가 (칸 4 m, 층 3.3 m): 1층 셔터·유리문·타일 벽, 위층 띠창과 창턱 아래 빗물 자국
 const conc=atlas((g,k,row,s)=>{g.fillStyle='#cbc3b3';g.fillRect(0,0,C,C);blot(g,s*71,22,['#b5ad9d','#d9d2c4','#a8a092','#c2b8a4'],.10,.3);
   const drip=(x,y,w)=>{for(let j=0;j<7;j++){const dx=x+rr(s+j,41)*w,L=14+rr(s+j,42)*34,gr=g.createLinearGradient(0,y,0,y+L);gr.addColorStop(0,'rgba(70,64,54,.45)');gr.addColorStop(1,'rgba(70,64,54,0)');g.fillStyle=gr;g.fillRect(dx,y,2+rr(s+j,43)*4,L)}};
   if(row===0){g.fillStyle='#8d877c';g.fillRect(0,C-22,C,22);
    if(k===0){ // 반쯤 올린 셔터와 가게 안
     const X=22,Y=40,W=212,H=C-40-22;g.fillStyle='#2a2623';g.fillRect(X,Y,W,H);for(let j=0;j<10;j++){g.fillStyle=['#c46a2e','#e8e2d0','#3f6a8a','#c9a23a','#a8433a','#7a4b8c'][j%6];g.fillRect(X+8+j*20,Y+H*.48+rr(s+j,44)*10,15,H*.3)}g.fillStyle='#6b5a48';g.fillRect(X,Y+H*.44,W,5);g.fillStyle='#9aa0a2';g.fillRect(X,Y,W,H*.3);for(let y=Y;y<Y+H*.3;y+=6){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X,y+4,W,1.6);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(X,y,W,1.4)}g.strokeStyle='#5d5a55';g.lineWidth=5;g.strokeRect(X,Y,W,H)}
    else if(k===1){ // 내린 셔터
     const X=22,Y=40,W=212,H=C-40-22;g.fillStyle='#a2a7a8';g.fillRect(X,Y,W,H);for(let y=Y;y<Y+H;y+=6){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(X,y+4,W,1.6);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(X,y,W,1.4)}blot(g,s*73,6,['#7d6a58','#6f7476'],.15,.35,X,Y,W,H);g.strokeStyle='#5d5a55';g.lineWidth=5;g.strokeRect(X,Y,W,H)}
    else if(k===2){ // 타일 벽과 나무 문, 작은 창
     for(let y=120;y<C-22;y+=12)for(let x=0;x<C;x+=12){const v=rr(x+s,y);g.fillStyle=v<.5?'#9fb3ad':'#93a8a2';g.fillRect(x+.8,y+.8,10.6,10.6)}const X=150,Y=60,W=70,H=C-60-22;g.fillStyle='#4a3a2c';g.fillRect(X-5,Y-5,W+10,H+5);wood(g,s+5,X,Y,W,H,'#7a5c40',true);g.fillStyle='#3f4a52';g.fillRect(X+12,Y+14,W-24,50);frameWin(g,34,60,78,56)}
    else{ // 유리 진열창
     const X=18,Y=46,W=220,H=C-46-46;g.fillStyle='#3a3530';g.fillRect(X-5,Y-5,W+10,H+10);g.fillStyle='#51626c';g.fillRect(X,Y,W,H);for(let j=0;j<5;j++){g.fillStyle=['#e8e2d0','#c46a2e','#2c3a5a','#c9a23a','#a8433a'][j];g.fillRect(X+16+j*42,Y+H*.3,26,H*.62);g.fillStyle='#d9b08a';g.beginPath();g.arc(X+29+j*42,Y+H*.22,9,0,6.3);g.fill()}const gr=g.createLinearGradient(X,Y,X+W,Y+H);gr.addColorStop(0,'rgba(220,235,245,.45)');gr.addColorStop(.5,'rgba(220,235,245,.05)');gr.addColorStop(1,'rgba(220,235,245,.2)');g.fillStyle=gr;g.fillRect(X,Y,W,H);g.strokeStyle='#3a3530';g.lineWidth=4;g.beginPath();g.moveTo(X+W/2,Y);g.lineTo(X+W/2,Y+H);g.stroke()}
    g.fillStyle='#b9b1a1';g.fillRect(0,22,C,14);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,36,C,4);blot(g,s*79,6,['#6b655c','#4f4a42'],.2,.4,0,C-34,C,34)}
   else{g.fillStyle='#bdb5a5';g.fillRect(0,C-16,C,16);
    if(k===3){frameWin(g,150,84,64,76,false,'#46525c');drip(150,180,64);blot(g,s*83,8,['#9a9282','#ded7c9'],.15,.35,10,40,120,180)}
    else{const X=18,Y=74,W=220,H=92;g.fillStyle='#e0d9cb';g.fillRect(X-5,Y-5,W+10,H+10);g.fillStyle=k===1?'#3f4d58':'#46525c';g.fillRect(X,Y,W,H);const gr=g.createLinearGradient(X,Y,X+W,Y+H);gr.addColorStop(0,'rgba(200,220,235,.38)');gr.addColorStop(.55,'rgba(200,220,235,0)');g.fillStyle=gr;g.fillRect(X,Y,W,H);g.strokeStyle='#e0d9cb';g.lineWidth=3.5;const n=k===2?3:4;for(let j=1;j<n;j++){g.beginPath();g.moveTo(X+W*j/n,Y);g.lineTo(X+W*j/n,Y+H);g.stroke()}g.beginPath();g.moveTo(X,Y+H*.32);g.lineTo(X+W,Y+H*.32);g.stroke();if(k===1){g.fillStyle='#e8e2d0';g.fillRect(X+W*.5+3,Y+H*.32+3,W*.25-6,H*.68-5)}g.fillStyle='#d2cabb';g.fillRect(X-9,Y+H+5,W+18,7);drip(X,Y+H+12,W)}}
   g.fillStyle='rgba(0,0,0,.10)';g.fillRect(0,0,2,C);g.fillRect(C-2,0,2,C)},
  [[[[22,98,212,136,.8]],null,[[34,60,78,56,.7],[162,74,46,50,.5]],[[18,46,220,164,.9]]],[[[18,74,220,92,.8]],[[18,74,220,92,.8]],[[18,74,220,92,.8]],[[150,84,64,76,.75]]]]);
 // 밤 창 불빛(연출): 창·열린 가게 안 자리가 밤·노을·흐린 날(ENV9.lit)에 켜진다. 칸마다 켜짐/꺼짐을 달리해 드문드문. 새 물체·광원 없음(호출 0). 끄기 #bg=noglow
 //  1897 한지 창의 등잔불(가로등은 없음: 종로 전등 가로등은 1900년), 1950 석유등·카바이드등, 1970 백열등과 형광등.
 BG17.glow=!/[#&]bg=noglow/.test(location.hash);
 const glowF=(frac,col,str,cool)=>'{float on=step('+(1-frac).toFixed(2)+',bgLr)*bgLm*bgNt;vec3 gc=vec3('+col+');'+(cool?'gc=mix(gc,vec3(.74,.9,1.),step(.55,fract(bgLr*7.3)));':'')+'totalEmissiveRadiance+=gc*on*'+str.toFixed(2)+'*(.8+.2*bgN(vBw.xz*2.3+vBw.y*1.7))*(.3+1.25*bgLl);}';
 const setWall=(m,tex,bw,fh,key,gh,gc,gl)=>{if(m.map)m.map.dispose();m.map=tex;m.color.set('#ffffff');paint(m,key,wallF(gh,gc,gl),wallMap(bw,fh))};
 setWall(ETX.hanok,hanok,3,3,'bg17wH',.9,'.72,.68,.56',glowF(.5,'1.,.56,.22',1.0));setWall(ETX.plank,plank,3,2.7,'bg17wP',1.0,'.70,.66,.58',glowF(.38,'1.,.52,.18',.8));setWall(ETX.brick,brick,4,3.3,'bg17wB',1.1,'.72,.72,.70',glowF(.5,'1.,.7,.4',.95));setWall(ETX.conc,conc,4,3.3,'bg17wC',1.2,'.72,.72,.68',glowF(.62,'1.,.74,.44',1.05,1));
 BG17.n.walls=4;
 // ---- 3) 옛 시대 지붕: 건물마다 긴 변 방향으로 용마루를 잡고, 처마에서 마루까지 고리를 줄여 가며 올린다. 한 시대의 지붕 전체가 재질당 한 덩어리.
 const noRoof=/[#&]bg=noroof/.test(location.hash);
 const roofGeo=(items,o)=>{const P=[],U=[],I=[];let base=0;
  items.forEach(([b,h,sd])=>{const p=b.p,n=p.length;if(n<3)return;let L=0,ux=1,uz=0,A=0,per=0;for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n],dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz);A+=a[0]*c[1]-c[0]*a[1];per+=l;if(l>L){L=l;ux=dx/l;uz=dz/l}}
   let vx=-uz,vz=ux,mu=1e9,Mu=-1e9,mv=1e9,Mv=-1e9;const loc=q=>[(q[0]-b.cx)*ux+(q[1]-b.cz)*uz,(q[0]-b.cx)*vx+(q[1]-b.cz)*vz];p.forEach(q=>{const[a,c]=loc(q);mu=Math.min(mu,a);Mu=Math.max(Mu,a);mv=Math.min(mv,c);Mv=Math.max(Mv,c)});
   let Lu=(Mu-mu)/2,Lv=(Mv-mv)/2,cu=(mu+Mu)/2,cv=(mv+Mv)/2;if(Lv>Lu){[ux,uz,vx,vz]=[vx,vz,ux,uz];[Lu,Lv]=[Lv,Lu];[cu,cv]=[cv,cu]}Lu=Math.max(Lu,.5);Lv=Math.max(Lv,.5);
   const cx=b.cx+ux*cu+vx*cv,cz=b.cz+uz*cu+vz*cv,D=p.map(q=>[(q[0]-cx)*ux+(q[1]-cz)*uz,(q[0]-cx)*vx+(q[1]-cz)*vz]);D.push(D[0]);
   const us=[];let acc=sd*7.3;for(let i=0;i<=n;i++){us.push(acc/o.uw);const a=p[i%n],c=p[(i+1)%n];acc+=Math.hypot(c[0]-a[0],c[1]-a[1])}
   const ring=(su,sv,y)=>D.map(d=>[cx+ux*d[0]*su+vx*d[1]*sv,y,cz+uz*d[0]*su+vz*d[1]*sv]),flip=A<0;
   const strip=(R,vs)=>{const m=n+1;R.forEach((r,ri)=>r.forEach((q,ci)=>{P.push(q[0],q[1],q[2]);U.push(us[ci],vs[ri])}));for(let r=0;r<R.length-1;r++)for(let c=0;c<n;c++){const a=base+r*m+c,e=a+1,d=a+m,f=d+1;if(flip)I.push(a,e,d,e,f,d);else I.push(a,d,e,e,d,f)}base+=R.length*m};
   const su0=(Lu+o.ov)/Lu,sv0=(Lv+o.ov)/Lv,H=Math.min(o.H1,Math.max(o.H0,Lv*o.k)),su1=Math.max(o.ru,(Lu-Lv*o.hip)/Lu),sv1=Math.max(o.rv,o.rw/Lv),y0=h+.02,y1=y0+o.fa;
   if(o.par){const t=.22/Math.min(Lu,Lv);strip([ring(1,1,h),ring(1,1,h+o.par)],[.62,.72]);strip([ring(1,1,h+o.par),ring(1-t,1-t,h+o.par)],[.88,.98]);strip([ring(1-t,1-t,h+o.par),ring(1-t,1-t,h)],[.62,.72]);return}
   strip([ring(1,1,h-.05),ring(su0,sv0,y0)],[.76,.84]);strip([ring(su0,sv0,y0),ring(su0,sv0,y1)],[.62,.72]);
   const R=[],V=[];o.T.forEach(t=>{R.push(ring(su0+(su1-su0)*t,sv0+(sv1-sv0)*t,y1+H*o.prof(t)));V.push(.004+.592*t)});strip(R,V);const yt=y1+H*o.prof(1);
   if(o.rh){strip([ring(su1,sv1,yt-.02),ring(su1,sv1,yt+o.rh)],[.88,.98]);strip([ring(su1,sv1,yt+o.rh),ring(su1*.985,.0005,yt+o.rh+.05)],[.9,.94])}else strip([ring(su1,sv1,yt),ring(su1*.97,.0005,yt+.04)],[.56,.596])});
  if(!P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
 // 지붕 그림 512px: 아래 60%는 물매면(아래가 처마), 그 위로 처마 끝 띠·처마 밑·마루 띠
 const S5=512,roofTex=draw=>{const t=canvasTex(S5,S5,(g)=>draw(g,(v0,v1,f)=>{g.save();const y=S5*(1-v1),hh=S5*(v1-v0);g.translate(0,y);g.beginPath();g.rect(0,0,S5,hh);g.clip();f(hh);g.restore()}),1,1);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;return t};
 const giwaT=roofTex((g,band)=>{g.fillStyle='#30323a';g.fillRect(0,0,S5,S5);
   band(0,.6,hh=>{g.fillStyle='#34363d';g.fillRect(0,0,S5,hh);for(let c=0;c<8;c++){const x=c*64;for(let r=0;r<10;r++){const y=r*hh/10,v=rr(c*10+r,61),t=v<.12?'#4a4d45':v<.24?'#2c2e34':v>.9?'#55524c':'#383a42';g.fillStyle=t;g.fillRect(x+22,y,42,hh/10-1.5);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+22,y+hh/10-3,42,3)}
     const gr=g.createLinearGradient(x,0,x+22,0);gr.addColorStop(0,'#3f424b');gr.addColorStop(.35,'#6a6e79');gr.addColorStop(.7,'#4b4e58');gr.addColorStop(1,'#25262b');g.fillStyle=gr;g.fillRect(x,0,22,hh);for(let r=0;r<7;r++){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x,(r+.5)*hh/7,22,2)}g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+22,0,4,hh)}
    blot(g,901,26,['#5d6455','#22242a','#6a6459','#4c5560'],.10,.3,0,0,S5,hh)});
   band(.62,.72,hh=>{g.fillStyle='#1d1e22';g.fillRect(0,0,S5,hh);for(let c=0;c<8;c++){const x=c*64;g.fillStyle='#454852';g.beginPath();g.ellipse(x+43,hh*.2,24,hh*.62,0,0,3.15);g.fill();g.fillStyle='#676b76';g.beginPath();g.arc(x+11,hh*.45,11,0,6.3);g.fill();g.strokeStyle='#23242a';g.lineWidth=2;g.stroke();g.fillStyle='#4a4d57';g.beginPath();g.arc(x+11,hh*.45,5,0,6.3);g.fill()}});
   band(.76,.84,hh=>{g.fillStyle='#2b211a';g.fillRect(0,0,S5,hh);for(let c=0;c<16;c++){wood(g,700+c,c*32+6,0,18,hh,'#6e4d33',false)}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,S5,hh*.3)});
   band(.88,.98,hh=>{g.fillStyle='#4a4d57';g.fillRect(0,0,S5,hh);for(let r=0;r<4;r++){g.fillStyle=r%2?'#3d4049':'#5a5d68';g.fillRect(0,r*hh/4,S5,hh/4-1.5)}for(let c=0;c<26;c++){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(c*20+(c%2)*7,0,1.5,hh)}g.fillStyle='#bfb9ab';g.fillRect(0,hh-5,S5,5);blot(g,911,10,['#6a6f60','#2a2c32'],.15,.35,0,0,S5,hh)})});
 const thatchT=roofTex((g,band)=>{g.fillStyle='#6f5c34';g.fillRect(0,0,S5,S5);
   const straw=(s,hh,n,a)=>{for(let i=0;i<n;i++){const x=rr(s+i,71)*S5,y=rr(s+i,72)*hh,l=14+rr(s+i,73)*40,v=rr(s+i,74);g.strokeStyle=v<.3?'#5a4826':v<.7?'#b39c60':'#cdb87a';g.globalAlpha=a*(.4+rr(s+i,75)*.6);g.lineWidth=1+rr(s+i,76)*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rr(s+i,77)-.5)*7,y+l);g.stroke()}g.globalAlpha=1};
   band(0,.6,hh=>{g.fillStyle='#8f7a48';g.fillRect(0,0,S5,hh);blot(g,921,30,['#6b5a30','#a8925a','#776a44','#59492a'],.15,.4,0,0,S5,hh);straw(1000,hh,1500,.7);for(let r=1;r<6;r++){const y=r*hh/6,gr=g.createLinearGradient(0,y-3,0,y+16);gr.addColorStop(0,'rgba(40,30,12,.6)');gr.addColorStop(1,'rgba(40,30,12,0)');g.fillStyle=gr;g.fillRect(0,y-3,S5,19);for(let x=0;x<S5;x+=5){g.fillStyle='rgba(210,190,130,.5)';g.fillRect(x+rr(x,r)*3,y-8-rr(x,r+9)*5,2,9)}}
    g.strokeStyle='rgba(84,68,36,.28)';g.lineWidth=1.8;for(let i=-8;i<16;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64+hh*.9,hh);g.moveTo(i*64,0);g.lineTo(i*64-hh*.9,hh);g.stroke()}});
   band(.62,.72,hh=>{g.fillStyle='#5a4a28';g.fillRect(0,0,S5,hh);straw(3000,hh,500,.9);g.fillStyle='rgba(20,14,6,.45)';g.fillRect(0,hh*.7,S5,hh*.3)});
   band(.76,.84,hh=>{g.fillStyle='#3a2e1c';g.fillRect(0,0,S5,hh);for(let c=0;c<16;c++)wood(g,800+c,c*32+8,0,13,hh,'#6a5236',false)});
   band(.88,.98,hh=>{g.fillStyle='#9a8450';g.fillRect(0,0,S5,hh);straw(4000,hh,300,.8)})});
 const tinT=roofTex((g,band)=>{g.fillStyle='#74787a';g.fillRect(0,0,S5,S5);
   const sheet=(x,y,w,h,c,s)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let j=0;j<w;j+=8){g.fillStyle='rgba(255,255,255,.17)';g.fillRect(x+j,y,3,h);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+j+4.5,y,2.5,h)}blot(g,s,5,['#8b5a3c','#5f3a26','#a0a4a6'],.12,.4,x,y,w,h);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x,y+h-3,w,3);g.fillRect(x+w-2,y,2,h)};
   band(0,.6,hh=>{const cs=['#8c9194','#7a7f82','#8b5a3c','#6b4630','#9a9ea0','#3a3836','#80868a','#7d5a44'];let i=0;for(let y=0;y<hh;y+=hh/3)for(let x=-20;x<S5;){const w=70+rr(i,81)*90;sheet(x,y-rr(i,82)*8,w,hh/3+10,cs[Math.floor(rr(i,83)*cs.length)],930+i*7);x+=w-4;i++}
    for(let j=0;j<9;j++){const x=rr(j,84)*S5,y=rr(j,85)*hh;g.fillStyle='#4d4b48';g.beginPath();g.ellipse(x,y,9+rr(j,86)*7,7+rr(j,87)*4,rr(j,88)*3,0,6.3);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x-2,y-2,4,3,0,0,6.3);g.fill()}});
   band(.62,.72,hh=>{g.fillStyle='#3a332c';g.fillRect(0,0,S5,hh);for(let j=0;j<S5;j+=8){g.fillStyle='#8c9194';g.fillRect(j,0,5,hh*.45)}wood(g,850,0,hh*.5,S5,hh*.5,'#5a4634',false)});
   band(.76,.84,hh=>{g.fillStyle='#2a231c';g.fillRect(0,0,S5,hh);for(let c=0;c<10;c++)wood(g,860+c,c*52+8,0,14,hh,'#5f4a36',false)});
   band(.88,.98,hh=>{sheet(0,0,S5,hh,'#7a7f82',990)})});
 const parT=roofTex((g,band)=>{g.fillStyle='#b9b1a2';g.fillRect(0,0,S5,S5);band(.62,.72,hh=>{g.fillStyle='#c2baaa';g.fillRect(0,0,S5,hh);blot(g,941,14,['#a39a8a','#d8d1c3','#8f877a'],.15,.4,0,0,S5,hh);for(let j=0;j<24;j++){const x=rr(j,91)*S5,gr=g.createLinearGradient(0,0,0,hh);gr.addColorStop(0,'rgba(70,64,54,.5)');gr.addColorStop(1,'rgba(70,64,54,0)');g.fillStyle=gr;g.fillRect(x,0,2+rr(j,92)*5,hh)}});band(.88,.98,hh=>{g.fillStyle='#aaa293';g.fillRect(0,0,S5,hh)})});
 const roofF='float a=bgN(vBw.xz*.23)+.5*bgN(vBw.xz*.71+2.3);diffuseColor.rgb*=mix(vec3(.84,.88,.94),vec3(1.12,1.07,.98),smoothstep(.4,1.1,a));';
 const RM={giwa:paint(new THREE.MeshLambertMaterial({map:giwaT}),'bg17rG',roofF),thatch:paint(new THREE.MeshLambertMaterial({map:thatchT}),'bg17rT',roofF),tin:paint(new THREE.MeshLambertMaterial({map:tinT}),'bg17rN',roofF),par:paint(new THREE.MeshLambertMaterial({map:parT}),'bg17rP',roofF)};BG17.tx={hanok,plank,brick,conc,giwa:giwaT,thatch:thatchT,tin:tinT};
 const OP={giwa:{uw:2.4,ov:.75,fa:.24,H0:1.1,H1:3.0,k:.5,hip:.8,ru:.08,rv:.03,rw:.16,rh:.32,T:[0,.3,.6,.85,1],prof:t=>.45*t+.55*t*t},
  thatch:{uw:3.2,ov:.6,fa:.36,H0:.9,H1:2.3,k:.42,hip:.55,ru:.3,rv:.1,rw:.5,rh:0,T:[0,.22,.48,.76,1],prof:t=>Math.sin(t*1.5708)},
  tin:{uw:4.8,ov:.32,fa:.08,H0:.3,H1:.85,k:.2,hip:.12,ru:.6,rv:.02,rw:.1,rh:0,T:[0,1],prof:t=>t},par:{uw:4,par:.75}};
 const flatF='float a=bgN(vBw.xz*.3)+.5*bgN(vBw.xz*1.1+3.1);vec3 k=mix(vec3(.80,.83,.86),vec3(1.06,1.04,.98),smoothstep(.4,1.1,a));k*=1.-.13*smoothstep(.58,.8,bgN(vBw.xz*.55+9.))*step(.6,vBn.y);k*=1.-.25*(1.-step(.6,vBn.y))*smoothstep(.5,.9,bgN(vec2((vBw.x+vBw.z)*2.,1.)));diffuseColor.rgb*=k;';
 ETX.flat2.color.set('#8d887e');paint(ETX.flat2,'bg17rF',flatF);ETX.flat.color.set('#827d74');paint(ETX.flat,'bg17rF',flatF);
 const AL='vec3 bn=normalize(vBn);vec2 tg=normalize(vec2(-bn.z,bn.x)+1e-4);float al=dot(vBw.xz,tg);',
  awnF={'#ece8dc':AL+'vec3 k=vec3(.88,.86,.80)*(.88+.22*bgN(vec2(al*.7,vBw.y*3.)));k*=1.-.14*smoothstep(.55,.9,bgN(vec2(al*5.,2.)));k*=mix(vec3(1.),vec3(.80,.84,.90),step(.82,fract(al*.5)));diffuseColor.rgb*=k;',
   '#7b7a5a':AL+'vec3 k=mix(vec3(.78,.80,.76),vec3(1.16,1.10,.94),bgN(vec2(al*.45,vBw.y*2.)));k*=1.-.2*smoothstep(.6,.9,bgN(vec2(al*4.,3.)));k=mix(k,k*vec3(1.2,1.0,.8),step(.86,bgN(vec2(floor(al*.5),7.))));diffuseColor.rgb*=k;'};
 BG17.R={RM,OP,roofGeo,noRoof,awnF};BG17.n.eras=1};
 const fixEra=(id,grp)=>{if(!BG17.R||BG17.R.noRoof||!grp||grp.userData.bg17)return;grp.userData.bg17=1;const kill=ms=>grp.children.slice().forEach(m=>{if(m.isMesh&&!m.isInstancedMesh&&ms.includes(m.material)){grp.remove(m);m.geometry.dispose()}});
  const add=(L,k)=>{const g=BG17.R.roofGeo(L,BG17.R.OP[k]);if(!g)return;const m=new THREE.Mesh(g,BG17.R.RM[k]);m.castShadow=true;m.receiveShadow=true;grp.add(m);BG17.n['roof'+id+k]=L.length};
  const G=[],T=[],N=[],Pp=[];blds.forEach((b,i)=>{const lv=b.lv||(2+Math.floor(hash(b.cx|0,b.cz|0)*4)),inM=pip(b.cx,b.cz,market),A=area(b.p),r=hash(i,57);
   if(id==='1897'){const big=A>700,h=big?3.8:2.9;(r<.38&&!big?T:G).push([b,h,i])}else if(id==='1950'){if(inM)N.push([b,r<.3?5.2:2.7,i])}else if(id==='1970'){const h=(inM?Math.min(Math.max(lv,2),4):Math.min(Math.max(lv,1),8))*3.3;Pp.push([b,h+.35,i])}});
  grp.children.forEach(m=>{const mt=m.isMesh&&m.material;if(!mt||!mt.color||mt.map||mt.side!==THREE.DoubleSide||mt.userData.bg17)return;const f=BG17.R.awnF['#'+mt.color.getHexString()];if(f){mt.userData.bg17=1;paint(mt,'bg17aw'+mt.color.getHexString(),f);BG17.n.awn=(BG17.n.awn||0)+1}});
  if(id==='1897'){kill([ETX.tile,ETX.thatch]);add(G,'giwa');add(T,'thatch')}if(id==='1950'){kill([ETX.tin,ETX.rust]);add(N,'tin')}if(id==='1970')add(Pp,'par')};
 // 6) 시대별 거리 소품(연출): 길 쪽 벽 발치에 그 시대 살림·장사 물건을 드문드문 둔다. 한 시대의 소품 전체가 네 덩어리(구역별)라 호출은 많아야 4. 부딪힘 없음(벽에서 0.5 m 안쪽).
 //    1897 장작더미·장독·지게·짚단·함지 / 1950 드럼통·나무 궤짝·양동이·판자 더미·군용 통 / 1970 연탄 더미·시멘트 쓰레기통·짐자전거·나무 상자·함석 대야·입간판.
 //    고증 메모(장소성 순환 스레드, 2026-12-24): 플라스틱 음료 상자와 빨간 고무 대야는 1970년대 사용을 출처로 확인하지 못해 나무 상자와 함석 대야로 둠. 가마니는 넣지 말 것(일제강점기에 퍼짐). 1950년대 연탄 더미는 미확인이라 뺌.
 //    어느 집 앞에 무엇이 있었는지는 알 수 없어 자리와 종류는 임의다(특정 장소의 복원 아님). 끄기 #bg=noprops
 const PR=!/[#&]bg=noprops/.test(location.hash);let propM=null;BG17.pp={};
 const propEra=(id,grp)=>{if(!PR||!grp||grp.userData.bg17q||!/^(1897|1950|1970)$/.test(id))return;grp.userData.bg17q=1;
  const GEO={b:new THREE.BoxGeometry(1,1,1).toNonIndexed(),c:new THREE.CylinderGeometry(1,1,1,8).toNonIndexed(),l:new THREE.CylinderGeometry(1,1,1,5).toNonIndexed(),j:new THREE.CylinderGeometry(1,.7,1,8).toNonIndexed(),u:new THREE.CylinderGeometry(.62,1,1,8).toNonIndexed(),k:new THREE.CylinderGeometry(.18,1,1,7).toNonIndexed()};
  const Q=[0,1,2,3].map(()=>({P:[],N:[],C:[]})),v=new THREE.Vector3(),m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),qt=new THREE.Quaternion(),eu=new THREE.Euler(),sc=new THREE.Vector3(),tr=new THREE.Vector3(),col=new THREE.Color(),F=new THREE.Matrix4();let cur=Q[0];
  const put=(k,x,y,z,sx,sy,sz,c,rz=0,ry=0,rx=0)=>{const g=GEO[k],p=g.attributes.position,n=g.attributes.normal;m4.compose(tr.set(x,y,z),qt.setFromEuler(eu.set(rx,ry,rz)),sc.set(sx,sy,sz)).premultiply(F);n3.getNormalMatrix(m4);col.set(c);
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m4);cur.P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();cur.N.push(v.x,v.y,v.z);cur.C.push(col.r,col.g,col.b)}};
  const H=Math.PI/2,pick=(a,r)=>a[Math.floor(r*a.length)%a.length];
  // 소품 하나하나: 자리의 x는 벽에서 멀어지는 쪽, z는 벽을 따라가는 쪽
  const K={
   wood:r=>{const cs=['#7a5a3c','#8a6a48','#6a4c32','#96765a'];for(let a=0;a<3;a++)for(let b=0;b<3-a;b++)put('l',0,.12+a*.21,(b-(2-a)/2)*.25,.12,.56,.12,pick(cs,rr(a*5+b,r*97)),H)},
   jars:r=>{const n=2+Math.floor(r*1.99);for(let i=0;i<n;i++){const h=.5+rr(i,r*89)*.45,ra=h*.36,z=(i-(n-1)/2)*.62,x=rr(i,r*83)*.16-.05,c=pick(['#4a3020','#5a3b26','#3f2a1c'],rr(i,r*81));put('j',x,h*.3,z,ra,h*.6,ra,c);put('u',x,h*.8,z,ra,h*.4,ra,pick(['#3a2618','#4a3020'],rr(i,r*87)))}},
   jige:r=>{for(const z of[-.22,.22]){put('l',-.2,.72,z,.03,1.5,.03,'#6a4a30',.27);put('l',.06,.6,z,.024,.5,.024,'#6a4a30',-1.05)}put('b',-.13,.5,0,.04,.04,.5,'#5a3e28');put('b',-.27,.98,0,.04,.04,.5,'#5a3e28');put('b',.02,.86,0,.3,.36,.5,'#c9a86a');put('b',.02,.86,0,.31,.05,.52,'#8a6a3c')},
   straw:r=>{for(let i=0;i<3;i++){const x=(i===1?.12:-.08),z=(i-1)*.42;put('k',x,.45,z,.26,.9,.26,pick(['#c9a86a','#b8945a','#d2b47a'],rr(i,r*79)));put('l',x,.64,z,.115,.05,.115,'#8a6a3c')}},
   basin:r=>{put('j',0,.14,0,.4,.28,.4,'#6b4a32');put('c',0,.275,0,.35,.02,.35,'#3a342c');put('j',.1,.18,.62,.17,.36,.17,'#4a3020');put('c',.1,.37,.62,.12,.03,.12,'#2f2016')},
   drums:r=>{const n=2+Math.floor(r*1.99);for(let i=0;i<n;i++){const z=(i-(n-1)/2)*.66,x=rr(i,r*77)*.12,c=pick(['#4a5540','#6b3f28','#2f3a4a','#55583e'],rr(i,r*75));put('c',x,.44,z,.29,.88,.29,c);put('c',x,.885,z,.26,.02,.26,'#24241f')}},
   crates:r=>{const cs=['#8a7150','#7a6248','#96805e'];for(let i=0;i<3;i++){const z=i<2?(i-.5)*.66:rr(3,r*73)*.3-.15,y=i<2?.18:.54;put('b',0,y,z,.46,.36,.62,pick(cs,rr(i,r*71)),0,i===2?.25:0);put('b',.235,y,z,.012,.05,.62,'#4a3a2a',0,i===2?.25:0)}},
   buckets:r=>{for(const z of[-.25,.2]){put('j',0,.15,z,.16,.3,.16,'#8a8f92');put('c',0,.3,z,.14,.012,.14,'#3a4a52')}put('l',-.22,.66,.55,.022,1.35,.022,'#6a4a30',.3)},
   planks:r=>{for(let i=0;i<4;i++)put('b',-.2+i*.035,.86,(i-1.5)*.26,.03,1.8,.22,pick(['#7d6650','#6f5a44','#8a745c'],rr(i,r*69)),.21)},
   jerry:r=>{for(const z of[-.2,.2]){put('b',0,.23,z,.16,.46,.34,'#55583e');put('c',0,.48,z+.08,.03,.05,.03,'#24241f')}put('b',.05,.1,.7,.3,.2,.4,'#7a6248')},
   briq:r=>{for(let b=0;b<4;b++)for(let c=0;c<2;c++){const h=(c&&b===3?2:3)*.145;put('l',(c-.5)*.16,h/2,(b-1.5)*.16,.075,h,.075,rr(b*2+c,r*67)<.2?'#5d5049':'#1e1e20')}},
   bin:r=>{put('b',0,.36,0,.55,.72,.6,'#8d887e');put('b',0,.725,0,.42,.02,.47,'#2a2a28');put('b',.28,.3,0,.012,.22,.32,'#4a4640')},
   bike:r=>{const c=pick(['#2f4a6a','#2a2a2c','#6a2f2a'],r);for(const z of[-.54,.54]){put('c',0,.33,z,.33,.035,.33,'#1d1d1f',H);put('c',0,.33,z,.27,.04,.27,'#9aa0a2',H)}put('b',0,.7,-.02,.03,.03,.72,c);put('b',0,.52,.22,.03,.03,.62,c,0,0,-.85);put('b',0,.52,-.26,.03,.03,.5,c,0,0,.75);put('b',0,.82,-.22,.1,.05,.24,'#2a1c14');put('b',0,.62,.5,.03,.6,.03,c);put('b',0,.93,.5,.44,.03,.03,'#9aa0a2');put('b',0,.7,-.6,.3,.03,.4,'#3a3a3c');put('b',0,.87,-.6,.3,.3,.38,'#8a7150')},
   pcrates:r=>{for(let i=0;i<4;i++)put('b',0,.15+(i>>1)*.3,((i&1)-.5)*.48,.33,.29,.44,pick(['#8a7150','#7a6248','#96805e','#6f5a44'],rr(i,r*61)))},
   rbasin:r=>{put('j',0,.12,0,.42,.24,.42,'#9a9fa1');put('c',0,.236,0,.37,.012,.37,'#4f5558');put('j',.05,.15,.62,.16,.3,.16,'#8a8f92')},
   aboard:r=>{for(const s of[-1,1]){put('b',s*.14,.44,0,.03,.9,.55,'#e8e2d0',s*.3);put('b',s*.155,.56,0,.03,.26,.5,pick(['#b8322a','#1f4fa8','#f2d64a'],r),s*.3)}}};
  const SET={'1897':[['wood',.1],['jars',.22],['jige',.29],['straw',.36],['basin',.42]],'1950':[['drums',.1],['crates',.2],['buckets',.26],['planks',.33],['jerry',.38],['wood',.44]],'1970':[['briq',.09],['bin',.15],['bike',.22],['pcrates',.28],['rbasin',.33],['aboard',.37]]}[id];let n=0;
  const DEN={'1897':[.5,.08],'1950':[.5,.08],'1970':[.36,.05]}[id],top=SET[SET.length-1][1];let nIn=0;
  edges.forEach((e,ei)=>{if(e.len<4.5)return;const mat=id==='1897'&&hash(ei,61)<=.55;
   const inM=pip(e.m[0]+e.n[0]*2,e.m[1]+e.n[1]*2,market)||pip(e.b.cx,e.b.cz,market);
   for(let s=1.1+hash(ei,95)*1.5,k=0;s<e.len-1;s+=3.6+hash(ei*7+k,96)*2.6,k++){if(mat&&Math.abs(s-e.len/2)<2)continue;if(hash(ei*13+k,97)>DEN[inM?0:1])continue;if(inM)nIn++;const r=hash(ei*17+k,91)*top,it=SET.find(q=>r<q[1]),o=.5,x=e.a[0]+e.d[0]*s+e.n[0]*o,z=e.a[1]+e.d[1]*s+e.n[1]*o;if(bldAt(x,z))continue;
    const ang=Math.atan2(-e.n[1],e.n[0])+(hash(ei*19+k,98)-.5)*.3;F.makeRotationY(ang);F.setPosition(x,0,z);cur=Q[(x>20?1:0)+(z>10?2:0)];const i0=cur.P.length;K[it[0]](hash(ei*23+k,94));n++;{const ca=Math.cos(ang),sa=Math.sin(ang),A=cur.P;let x0=9,x1=-9,z0=9,z1=-9;for(let i=i0;i<A.length;i+=3){if(A[i+1]>1.1)continue;const dx=A[i]-x,dz=A[i+2]-z,lx=dx*ca-dz*sa,lz=dx*sa+dz*ca;if(lx<x0)x0=lx;if(lx>x1)x1=lx;if(lz<z0)z0=lz;if(lz>z1)z1=lz}if(x1>x0){const cx=(x0+x1)/2,cz=(z0+z1)/2;((BG17.rect=BG17.rect||{})[id]=BG17.rect[id]||[]).push([x+cx*ca+cz*sa,z-cx*sa+cz*ca,(x1-x0)/2,(z1-z0)/2,ang])}}if(inM){const L=BG17.pp[id]=BG17.pp[id]||{};(L[it[0]]=L[it[0]]||[]).length<3&&L[it[0]].push([+x.toFixed(1),+z.toFixed(1),+e.n[0].toFixed(2),+e.n[1].toFixed(2)])}}});
  if(!propM){propM=new THREE.MeshLambertMaterial({vertexColors:true});paint(propM,'bg17pr','diffuseColor.rgb*=(.86+.28*bgN(vBw.xz*1.7+vBw.y*2.3))*mix(.66,1.,smoothstep(0.,.3,vBw.y));')}
  let tri=0;for(const q of Q){if(!q.P.length)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(q.N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(q.C,3));
   const m=new THREE.Mesh(g,propM);m.receiveShadow=true;m.name='bg17props';grp.add(m);tri+=q.P.length/9}
  for(const k in GEO)GEO[k].dispose();BG17.n['props'+id]=n+'곳(시장 안 '+nIn+')·삼각형 '+tri};
 // 4) 옛 시대 좌판 소품 합치기: 좌판 한 곳(cartPts 자리의 묶음)에 낱개로 놓인 상자·원통·공 수십 개를, 색을 꼭짓점으로 옮겨 한두 덩어리로 묶는다.
 //    겉모습은 그대로이고 그리기 호출만 줄어든다. 김(스프라이트), 그림이 붙은 것, 비치는 것, 움직이는 탈것은 건드리지 않는다. 끄기 #bg=nopack
 const PK=!/[#&]bg=nopack/.test(location.hash),TM=new Map(),W1=new THREE.Color('#ffffff'),OBR=THREE.Object3D.prototype.onBeforeRender;
 const packOk=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length&&o.visible&&!Array.isArray(o.material)&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.transparent&&o.material.side===THREE.FrontSide&&!o.material.vertexColors&&o.material.emissive.getHex()===0
  &&o.geometry.attributes.normal&&!o.geometry.attributes.color&&!Object.keys(o.userData).length&&o.onBeforeRender===OBR&&o.matrixWorld.determinant()>0;
 const packEra=(id,grp)=>{if(!PK||!grp||grp.userData.bg17p)return;grp.userData.bg17p=1;grp.updateMatrixWorld(true);const mv=new Set(cars.map(c=>c.g)),at=new Set(cartPts.map(([p])=>p[0]+','+p[1]));let was=0,now=0;
  const v=new THREE.Vector3(),m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),inv=new THREE.Matrix4();
  for(const G of grp.children.slice()){if(!G.isGroup||mv.has(G)||!at.has(G.position.x+','+G.position.z))continue;const B=new Map();
   for(const o of G.children){if(!packOk(o))continue;const k=o.material.customProgramCacheKey()+'|'+o.material.flatShading+'|'+o.castShadow+'|'+o.receiveShadow+'|'+o.renderOrder;if(!B.has(k))B.set(k,[]);B.get(k).push(o)}
   inv.copy(G.matrixWorld).invert();
   for(const [k,L] of B){if(L.length<2)continue;let nv=0;const gs=L.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;nv+=g.attributes.position.count;return g});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3);let q=0;
    L.forEach((o,i)=>{const g=gs[i],p=g.attributes.position,n=g.attributes.normal,c=o.material.color;m4.multiplyMatrices(inv,o.matrixWorld);n3.getNormalMatrix(m4);
     for(let j=0;j<p.count;j++,q++){v.fromBufferAttribute(p,j).applyMatrix4(m4).toArray(P,q*3);v.fromBufferAttribute(n,j).applyMatrix3(n3).normalize().toArray(N,q*3);C[q*3]=c.r;C[q*3+1]=c.g;C[q*3+2]=c.b}
     if(g!==o.geometry)g.dispose()});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));
    const tk=k.split('|').slice(0,2).join('|');let tm=TM.get(tk);if(!tm){const s0=L[0].material;tm=s0.clone();tm.onBeforeCompile=s0.onBeforeCompile;tm.customProgramCacheKey=s0.customProgramCacheKey;tm.color.copy(W1);tm.vertexColors=true;tm.userData={};TM.set(tk,tm)}
    const m=new THREE.Mesh(g,tm);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;m.renderOrder=L[0].renderOrder;m.name='bg17pack';
    for(const o of L){G.remove(o);o.geometry.dispose();if(o.material.dispose)o.material.dispose()}G.add(m);was+=L.length;now++}}
  BG17.n['pack'+id]=was+'→'+now};
 {const b0=buildEra;buildEra=function(id){try{eraSetup()}catch(e){console.warn('BG17 era',e);BG17.err2=String(e&&e.message||e)}const g=b0(id);try{fixEra(id,g)}catch(e){console.warn('BG17 roof',e);BG17.err2=String(e&&e.message||e)}try{packEra(id,g)}catch(e){console.warn('BG17 pack',e);BG17.err3=String(e&&e.message||e)}try{propEra(id,g)}catch(e){console.warn('BG17 props',e);BG17.err4=String(e&&e.message||e)}return g};
  for(const k in ERA_G){try{eraSetup();fixEra(k,ERA_G[k])}catch(e){BG17.err2=String(e)}try{packEra(k,ERA_G[k])}catch(e){BG17.err3=String(e)}try{propEra(k,ERA_G[k])}catch(e){BG17.err4=String(e)}}}
})()}catch(e){console.warn('BG17',e);BG17.err=String(e&&e.message||e)}
