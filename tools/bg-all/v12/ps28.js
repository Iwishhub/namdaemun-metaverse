// ========== PS28: 밤 연못 물빛 (v12.4 준비, 배경팀 2026-12-25) ==========
// 종합 점검 1897-07: 밤에 남지 연못 한쪽 물이 하얗게 보였다. 밤에 켜지는 숭례문 쪽 불빛(점 조명, 세기 2.2)이 물에 넓은 흰 띠로 비친 것이다.
// 낮게 스치는 각도에서는 재질의 반사광 색을 낮춰도 그대로 비치므로(프레넬), 반사 세기 지도(1px)를 물에 달아 그 값을 낮춘다.
// 해가 지기 시작하면(불빛이 먼저 켜지므로 밤 값의 2.5배로) 1/10까지 낮추고 낮에는 그대로 둔다. 물체·호출 없음. 끄기: 주소 끝 #ps=old
const PS28={on:!/[#&]ps=old/.test(location.hash),n:0};window.PS28=PS28;
if(PS28.on)try{(()=>{let W=null,last=-1;const px=new Uint8Array([255,255,255,255]),T=new THREE.DataTexture(px,1,1,THREE.RGBAFormat);T.needsUpdate=true;
 const find=()=>{const g=ERA_G['1897'];if(!g||!POND.tex)return;g.traverse(o=>{if(!W&&o.isMesh&&o.material&&o.material.map===POND.tex&&o.material.isMeshPhongMaterial){W=o.material;W.specularMap=T;W.needsUpdate=true}})};
 setInterval(()=>{try{if(!W){find();if(!W)return}const k=Math.min(1,Math.max(0,(window.ENV9&&ENV9.nightK)||0)*2.5),v=Math.round(k*20)/20;if(v===last)return;last=v;px[0]=px[1]=px[2]=Math.round(255*(1-.9*v));T.needsUpdate=true;PS28.n++}catch(e){PS28.err=String(e&&e.message||e)}},400);PS28.ok=1})()}catch(e){console.warn('PS28',e);PS28.err=String(e&&e.message||e)}
// ========== PS28 end ==========
