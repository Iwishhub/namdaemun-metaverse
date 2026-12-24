// ---- v10.2xx BU22 (user 2026-12-24: "some NPC lines run outside the speech bubble") ----
// The 3D speech bubble was a fixed 160x80 picture: a line was shrunk down to 16 px and then simply drawn past the white bubble
// (longer lines, and English, Japanese and Chinese ones especially). Now the bubble grows with the line: short lines stay as they were,
// a longer one gets a wider bubble, and past that it wraps onto two or three lines (at spaces, or between characters for CJK).
// The sprite keeps the same size per pixel, so the letters stay as large as before.
const BU22={MAXW:300,st:{one:0,wide:0,wrap:0,cut:0}};window.BU22=BU22;
function bu22Lines(g,txt,maxW){if(g.measureText(txt).width<=maxW)return[txt];const words=/\s/.test(txt.trim())?txt.split(/(\s+)/):[...txt];const L=[];let cur='';
 for(const w of words){const nx=cur+w;if(g.measureText(nx).width<=maxW||!cur.trim()){if(g.measureText(nx).width>maxW&&!cur.trim()){for(const ch of[...w]){if(g.measureText(cur+ch).width>maxW&&cur){L.push(cur);cur=ch}else cur+=ch}}else cur=nx}else{L.push(cur.trim());cur=w.trimStart()}}
 if(cur.trim())L.push(cur.trim());return L}
emoT=function(txt){txt=String(txt==null?'':txt);if(emoTex[txt])return emoTex[txt];const mc=document.createElement('canvas').getContext('2d'),F=fs=>'bold '+fs+'px sans-serif';
 let fs=34;mc.font=F(fs);while(fs>24&&mc.measureText(txt).width>136){fs-=2;mc.font=F(fs)}
 let W=160,H=80,L=[txt];const tw=mc.measureText(txt).width;
 if(tw>136){const one=tw+28;if(one<=BU22.MAXW){W=Math.ceil(one/2)*2;BU22.st.wide++}else{fs=24;mc.font=F(fs);L=bu22Lines(mc,txt,BU22.MAXW-28);if(L.length>3){fs=21;mc.font=F(fs);L=bu22Lines(mc,txt,BU22.MAXW-28);if(L.length>3){L=L.slice(0,3);L[2]=L[2].replace(/.{0,2}$/,'…');BU22.st.cut++}}W=BU22.MAXW;H=Math.round(80+(L.length-1)*fs*1.15);BU22.st.wrap++}}else BU22.st.one++;
 const t=canvasTex(W,H,g=>{const bh=H-24;g.fillStyle='rgba(255,255,255,.92)';g.beginPath();if(g.roundRect)g.roundRect(6,6,W-12,bh,22);else g.rect(6,6,W-12,bh);g.fill();g.beginPath();g.moveTo(W/2-10,bh+4);g.lineTo(W/2,bh+18);g.lineTo(W/2+10,bh+4);g.fill();
  g.fillStyle='#222';g.font=F(fs);g.textAlign='center';g.textBaseline='middle';const lh=fs*1.15,y0=6+bh/2-(L.length-1)*lh/2;L.forEach((s,i)=>g.fillText(s,W/2,y0+i*lh))});
 t.bu22={w:W/160,h:H/80,L:L.length,fs,lines:L};return emoTex[txt]=t};
// the sprite takes the bubble's own shape (same scale per pixel as the 160x80 one)
{const _em=emote;emote=function(P,txt,dur,g){const n0=EMO.length;const r=_em(P,txt,dur,g);try{if(EMO.length>n0){const e=EMO[EMO.length-1],u=e.s.material.map&&e.s.material.map.bu22;if(u&&(u.w!==1||u.h!==1)){e.s.scale.x*=u.w;e.s.scale.y*=u.h;e.s.position.y+=.45*(u.h-1)/2;e.y0=e.s.position.y}}}catch(x){}return r}}
// check: does every line fit inside its bubble? (used by the test)
BU22.fit=function(txt){emoT(txt);const t=emoTex[txt],u=t.bu22,c=t.image,g=c.getContext('2d');g.font='bold '+u.fs+'px sans-serif';const L=u.L;return{W:c.width,H:c.height,L,fs:u.fs,lines:u.lines}};
BU22.sum=()=>({...BU22.st});
