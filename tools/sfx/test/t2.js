// node t2.js old|new : loudness of each sound at the speaker (peak, loudest 0.1 s) at volume 0.5, music off
const mode=process.argv[2],part=+process.argv[3]||0;(async()=>{const L=require('./t_lib');const G=await L.start(mode==='old'?'old.html':'index.html');await G.p.mouse.click(5,150);await G.p.waitForTimeout(500);
if(mode==='new'){await G.p.waitForFunction(()=>window.SF13&&Object.values(SF13.B).filter(x=>x.b).length>5,null,{timeout:60000});await G.T('SF13.warm(...Object.keys(SF13.T.fx.c),...Object.keys(SF13.T.bed.c))');await G.p.waitForFunction(()=>Object.values(SF13.B).every(x=>x.b),null,{timeout:60000})}
await G.T('window.__J=1;0');const P='{g:{position:{x:pos.x+3,z:pos.z}},fem:1,age8:"adult"}';
const one=(k,o='{}')=>`SF13.play("${k}",${o})`;
let J={셔터:'shutter()',마스코트사진:'mClick()',경적3m:'honk(3)',경적25m:'honk(25)',사이렌:'siren(3)',엔진출발:'engine(true,0)',엔진주행:'engine(true,12)',엔진끔:'engine(false)',
 북:'pos.x=GC[0]+12,pos.z=GC[1],cerDrum()',나발:'conch()',북70m:'pos.x=GC[0]+70,cerDrum()',박수한번:'pos.x=-172,pos.z=-22,e9Clap(AC.currentTime+.05,e9Out(pos.x+2,pos.z,.7,0,1))',
 웃음여:`SND.amb=true,applySnd(),e9Laugh(${P},.5)`,웃음남:`e9Laugh(${P.replace('fem:1','fem:0')},.1)`,훌쩍:`e9Sob(${P})`,떨이종:'e9Bell(pos.x+3,pos.z)',거리소리끔:'SND.amb=false,applySnd()'};
let N={돌발소리:one('step_stone'),흙발소리:one('step_dirt'),나무발소리:one('step_wood'),젖은발소리:one('step_wet'),착지:one('land','{clip:"step_stone",r:.82}'),동전냄:one('coin'),동전받음:one('earn'),누름:one('tap'),종이:one('paper'),깨물기:one('crunch'),씹기:one('chew'),마시기:one('sip'),문:one('door'),시대이동:one('chime'),축하:'confetti()',딩동:one('stamp'),야옹:one('meow'),가르랑:one('purr'),전차종:one('dang')};
const K=Object.entries(mode==='new'?(part?N:J):J);const R={};
for(const[k,s]of K){await G.T(s).catch(e=>console.log(k,e.message.slice(0,200)));let m=[-99,-99];for(let i=0;i<4;i++){await G.p.waitForTimeout(420);const v=await G.p.evaluate(()=>__lev());m=[Math.max(m[0],v[0]),Math.max(m[1],v[1])]}R[k]=m;await G.p.waitForTimeout(k==='나발'||k==='사이렌'||k==='북'?2600:750)}
require('fs').writeFileSync(`lev_${mode}${part}.json`,JSON.stringify(R));console.log(mode,part,JSON.stringify(R));console.log(G.log.filter(x=>/PAGEERR|sfx/.test(x)));await G.done()})().catch(e=>{console.error(e);process.exit(1)})
