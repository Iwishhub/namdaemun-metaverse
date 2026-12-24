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
// fewer digits, smaller download: places to an eighth of a millimetre, directions to 1/127, bone shares to 1/255 (still adding up to one), shades to 8 bits
const zlib=require('zlib'),lean=t=>{const g=zlib.gunzipSync(Buffer.from(t,'base64')),jl=g.readUInt32LE(12),j=JSON.parse(g.slice(20,20+jl)),bo=28+jl,sem={},Q={POSITION:8192,NORMAL:127,TEXCOORD_0:4096};j.meshes.forEach(m=>m.primitives.forEach(p=>{for(const a in p.attributes)sem[p.attributes[a]]=a}));
 j.accessors.forEach((a,i)=>{const v=j.bufferViews[a.bufferView],k=sem[i];if(!k||v.byteStride)return;const c={VEC2:2,VEC3:3,VEC4:4}[a.type],o=bo+(v.byteOffset||0)+(a.byteOffset||0);if(k==='COLOR_0'&&a.componentType===5123)for(let e=0;e<a.count*c;e++)g.writeUInt16LE(Math.round(g.readUInt16LE(o+e*2)/257)*257,o+e*2);if(a.componentType!==5126)return;
  if(Q[k])for(let e=0;e<a.count*c;e++)g.writeFloatLE(Math.round(g.readFloatLE(o+e*4)*Q[k])/Q[k],o+e*4);if(k==='WEIGHTS_0')for(let e=0;e<a.count;e++){const w=[0,1,2,3].map(n=>g.readFloatLE(o+e*16+n*4)),t=w.reduce((x,y)=>x+y,0)||1,r=w.map(x=>Math.round(x/t*255)),m=r.indexOf(Math.max(...r));r[m]+=255-r.reduce((x,y)=>x+y,0);r.forEach((x,n)=>g.writeFloatLE(x/255,o+e*16+n*4))}});return zlib.gzipSync(g,{level:9}).toString('base64')};
for(const k of['man','lady','woman','hman','robe']){const o={};for(const l of['near','far','tiny'])o[k+'_'+l]=lean(window.MODELS[k+'_'+l]);const t='window.MODELS=Object.assign(window.MODELS||{},'+JSON.stringify(o)+');';FILES[k]=k+'-'+crypto.createHash('sha1').update(t).digest('hex').slice(0,8)+'.js';fs.writeFileSync(OUT+'/nb3/'+FILES[k],t)}
fs.copyFileSync(path.join(PAGE,'GLTFLoader.js'),OUT+'/nb3/GLTFLoader.js');
const nb3=here('nb3.js').replace('/*WORN*/',()=>here('worn.js')).replace('/*FILES*/{}',()=>JSON.stringify(FILES));
put('// ---------- loop ----------',(THREEJS?'window.__E=s=>eval(s);\n':'')+'// ---------- NB3 begin (made by tools/charlab/game/build-game.js; change it there, not here) ----------\n'+here('face.js')+nb3+(DEV?here('switch.js'):here('panel.js'))+'// ---------- NB3 end ----------\n// ---------- loop ----------');
if(!DEV)h=h.replace(/<title>[^<]*<\/title>/,'<title>남대문 메타버스 3D 테스트 버전</title>').replace(/(claude:search" content=")/,'$1게임의 3D 시험용 복사본으로, 새 몸과 지금 몸을 바꿔 보고 속도를 잽니다. ').replace(/<link rel="manifest"[^>]*>\n?/,'').replace('<script src="app.js"></script>','').replace(/(<div id="ver">)([^<]*)/,'$1$2 · 3D 테스트 버전');
else if(process.env.VER)h=h.replace(/(<div id="ver">)v[\d.]+/,'$1'+process.env.VER);
// steps keep up with the ground: the player covers 5.5 m a second (12 running) but took less than one step in that time, so the feet slid
if(!h.includes('/* steps match speed */')){put('function animate(p,speed,dt){p.ph+=dt*speed*2.2;','function animate(p,speed,dt){/* steps match speed */p.ph+=dt*speed*3.2;');
 put('animate(player,pos.y>FL13+.001?0:m>.05?Math.min(m,1)*(run?1.8:1.2):followAnim?1.2:0,dt);','player.ph+=dt*(m>.05?Math.min(m,1)*(run?7:3.6):followAnim?2.2:0);animate(player,pos.y>FL13+.001?0:m>.05?Math.min(m,1)*(run?1.8:1.65):followAnim?1.2:0,dt);')}
// walkers who make room picked another side of the path every picture and trembled; what is drawn now glides after the worked-out place
if(!h.includes('/* walkers glide */')){put('n.px=x;n.pz=z;n.g.position.set(x,0,z);if(!halt)n.yield8=0;','n.px=x;n.pz=z;/* walkers glide */if(n.fx8==null||Math.abs(x-n.fx8)+Math.abs(z-n.fz8)>.8){n.fx8=x;n.fz8=z}else{const k=1-Math.exp(-dt/.12);n.fx8+=(x-n.fx8)*k;n.fz8+=(z-n.fz8)*k}n.g.position.set(n.fx8,0,n.fz8);if(!halt)n.yield8=0;');
 // the strollers of the other times are pushed apart and go back to their line in turns: they keep their worked-out place in gl8, and what is drawn glides after it
 put('function eraWalkTick(dt){for(const P of EWALK){','function eraWalkTick(dt){for(const P of EWALK){const q=P.gl8,g=P.g.position;if(q){g.x+=q.x-q.sx;g.z+=q.z-q.sz}}for(const P of EWALK){');
 put('if(P.carry8)headCarryPose(P)}try{w97sep()}catch(e){}}','if(P.carry8)headCarryPose(P)}try{w97sep()}catch(e){}{const k=1-Math.exp(-dt/.12);for(const P of EWALK){const g=P.g.position,q=P.gl8||(P.gl8={sx:g.x,sz:g.z});q.x=g.x;q.z=g.z;if(Math.abs(g.x-q.sx)+Math.abs(g.z-q.sz)>.8){q.sx=g.x;q.sz=g.z}else{q.sx+=(g.x-q.sx)*k;q.sz+=(g.z-q.sz)*k}g.x=q.sx;g.z=q.sz}}}');
 // somebody strolling round the square who is shut in on both sides stands still for a while instead of turning about in every picture
 put('if(!p.ok8)plazaFit(p);const t2=','if(p.tw8>0){p.tw8-=dt;animate(p,0,dt);continue}if(!p.ok8)plazaFit(p);const t2=');
 put('pond97(x,z,.95))){p.sp=-p.sp;','pond97(x,z,.95))){p.sp=-p.sp;{const w=performance.now()/1000;p.tw8=w-(p.tn8||-9)<3?4:.4;p.tn8=w+p.tw8}')}
// a clapping onlooker threw up the arms for a single picture now and then; a cheer lasts a second
if(!h.includes('/* cheer lasts */'))put("pose(P,E.a>.7&&P.age8!=='senior'&&rnd()<.002?'cheer':e9ClapK(P),e9ClapT(P,t));","/* cheer lasts */if(E.a>.7&&P.age8!=='senior'&&rnd()<.002)E.up8=t+1.1;pose(P,E.up8>t?'cheer':e9ClapK(P),e9ClapT(P,t));");
// two of the colours a character's top is drawn from were the colour of skin: it looked bare
if(h.includes("'#5a5d72','#b9877a'"))put("'#5a5d72','#b9877a'","'#5a5d72','#9a5f6c'");if(h.includes("'#d2c29a','#c79a7a'"))put("'#d2c29a','#c79a7a'","'#d2c29a','#d9d3c2'");
if(THREEJS)h=h.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','file://'+THREEJS);
fs.writeFileSync(path.join(OUT,'index.html'),h);console.log('ok',h.length);
