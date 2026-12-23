// Puts the new bodies into a copy of the game: node build-game.js <game index.html> <page dir with models.js, GLTFLoader.js> <out dir> [local three.min.js for tests]
// The game file itself is never changed. The output is the separate "3D 테스트 버전", or with DEV=1 the next dev build: same page, no test strip,
// only a switch old/new bodies in the measuring box (⏱ 성능 측정, which the public build leaves out). DEV=1 on a game that has the bodies already replaces them.
const fs=require('fs'),path=require('path'),[,,SRC,PAGE,OUT,THREEJS]=process.argv,here=f=>fs.readFileSync(path.join(__dirname,f),'utf8');let h=fs.readFileSync(SRC,'utf8');
const DEV=!!process.env.DEV;
const put=(a,b)=>{if(h.split(a).length!==2)throw Error('marker found '+(h.split(a).length-1)+' times: '+a.slice(0,60));h=h.replace(a,()=>b)};
{const a=h.indexOf('// ---------- NB3 begin'),z='// ---------- NB3 end ----------\n',e=h.indexOf(z);if(a>=0&&e>a)h=h.slice(0,a)+h.slice(e+z.length)}// put in before: taken out, then put in again
if(!h.includes('const NB3R=[];'))put('// v8.2 joints: hips, knees',"const NB3R=[];{const _p=person;person=function(){const P=_p.apply(this,arguments);if(P&&P.ncSkel)NB3R.push(P);return P}}\n// v8.2 joints: hips, knees");
// A bug of the game itself (v10.188), put right here too: an event actor running for cover whose route starts exactly where they stand divided 0 by 0. Their
// place became NaN, and every stroller 'near' (NaN passes the distance test) turned a NaN head towards them, so the head vanished
if(h.includes('if(dx*dx+dz*dz>49)continue;let y=')){put('if(dx*dx+dz*dz>49)continue;let y=','if(!(dx*dx+dz*dz<=49))continue;let y=');put('const st=Math.min(L,sp*dt),nx=g.x+dx/L*st,nz=g.z+dz/L*st;if(free(nx,nz)||L<1.5)','const st=Math.min(L,sp*dt),nx=g.x+dx/(L||1)*st,nz=g.z+dz/(L||1)*st;if(free(nx,nz)||L<1.5)')}
// one file for each kind of body; its name changes with its contents, so no browser keeps an old one
const crypto=require('crypto'),window={};eval(fs.readFileSync(path.join(PAGE,'models.js'),'utf8'));fs.rmSync(OUT+'/nb3',{recursive:true,force:true});fs.mkdirSync(OUT+'/nb3',{recursive:true});const FILES={};
for(const k of['man','lady','woman','hman','robe']){const o={};for(const l of['near','far','tiny'])o[k+'_'+l]=window.MODELS[k+'_'+l];const t='window.MODELS=Object.assign(window.MODELS||{},'+JSON.stringify(o)+');';FILES[k]=k+'-'+crypto.createHash('sha1').update(t).digest('hex').slice(0,8)+'.js';fs.writeFileSync(OUT+'/nb3/'+FILES[k],t)}
fs.copyFileSync(path.join(PAGE,'GLTFLoader.js'),OUT+'/nb3/GLTFLoader.js');
const nb3=here('nb3.js').replace('/*WORN*/',()=>here('worn.js')).replace('/*FILES*/{}',()=>JSON.stringify(FILES));
put('// ---------- loop ----------',(THREEJS?'window.__E=s=>eval(s);\n':'')+'// ---------- NB3 begin (made by tools/charlab/game/build-game.js; change it there, not here) ----------\n'+here('face.js')+nb3+(DEV?here('switch.js'):here('panel.js'))+'// ---------- NB3 end ----------\n// ---------- loop ----------');
if(!DEV)h=h.replace(/<title>[^<]*<\/title>/,'<title>남대문 메타버스 3D 테스트 버전</title>').replace(/(claude:search" content=")/,'$1게임의 3D 시험용 복사본으로, 새 몸과 지금 몸을 바꿔 보고 속도를 잽니다. ').replace(/<link rel="manifest"[^>]*>\n?/,'').replace('<script src="app.js"></script>','').replace(/(<div id="ver">)([^<]*)/,'$1$2 · 3D 테스트 버전');
else if(process.env.VER)h=h.replace(/(<div id="ver">)v[\d.]+/,'$1'+process.env.VER);
// steps keep up with the ground: the player covers 5.5 m a second (12 running) but took less than one step in that time, so the feet slid
if(!h.includes('/* steps match speed */')){put('function animate(p,speed,dt){p.ph+=dt*speed*2.2;','function animate(p,speed,dt){/* steps match speed */p.ph+=dt*speed*3.2;');
 put('animate(player,pos.y>FL13+.001?0:m>.05?Math.min(m,1)*(run?1.8:1.2):followAnim?1.2:0,dt);','player.ph+=dt*(m>.05?Math.min(m,1)*(run?7:3.6):followAnim?2.2:0);animate(player,pos.y>FL13+.001?0:m>.05?Math.min(m,1)*(run?1.8:1.65):followAnim?1.2:0,dt);')}
if(THREEJS)h=h.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','file://'+THREEJS);
fs.writeFileSync(path.join(OUT,'index.html'),h);console.log('ok',h.length);
