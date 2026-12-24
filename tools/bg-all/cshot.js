// cshot.js <site> <outdir> <views.json>  views: {n,c:[x,y,z],l:[x,y,z],fov,night,era,ray}
const {chromium}=require('playwright');const fs=require('fs');
const site=process.argv[2],out=process.argv[3],views=JSON.parse(fs.readFileSync(process.argv[4]));
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push('PE '+e.message.slice(0,300)));
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+site+'/'+(process.env.BHASH||''),{timeout:180000});await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(3000);
await pg.evaluate(p=>{ENV9.next=1e9;ENV9.spd=8;if(window.ST1){ST1.ft=[];ST1.acc=-1e9;ST1.tier='hi'}if(p)eval(p)},process.env.PRE||'');let era='now',night=false;
for(const v of views){const e=v.era||'now',n=!!v.night;await pg.evaluate(v=>{__dbg.night(!!v.night);ENV9.duskT=0;try{__dbg.era(v.era||'now')}catch(e){}{const dx=v.c[0]-v.l[0],dz=v.c[2]-v.l[2],L=Math.hypot(dx,dz)||1,k=v.back==null?4:v.back;__dbg.pos.set(v.c[0]+dx/L*k,0,v.c[2]+dz/L*k)}},v);await pg.waitForTimeout(e!==era?9000:n!==night?5000:2500);era=e;night=n;
 if(v.pre)await pg.evaluate(p=>eval(p),v.pre);
 const r=await pg.evaluate(v=>{const T=__dbg.THREE,R=__dbg.renderer,cam=new T.PerspectiveCamera(v.fov||55,1280/720,.1,900);cam.position.set(...v.c);cam.lookAt(...v.l);cam.updateMatrixWorld(true);R.render(__dbg.scene,cam);const u=R.domElement.toDataURL('image/jpeg',.9);let hits=null;
  if(v.ray){const rc=new T.Raycaster();const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};hits=(v.ray===1?[[0,0]]:v.ray).map(q=>{rc.setFromCamera({x:q[0],y:q[1]},cam);return rc.intersectObjects(__dbg.scene.children,true).filter(h=>h.object.isMesh&&vis(h.object)).slice(0,4).map(h=>{const o=h.object,m=Array.isArray(o.material)?o.material[h.face?h.face.materialIndex:0]:o.material;return[+h.distance.toFixed(2),h.point.toArray().map(a=>+a.toFixed(1)).join(','),o.name||o.type,o.parent&&(o.parent.name||o.parent.type),m.type.replace('Mesh','').replace('Material',''),m.color&&m.color.getHexString(),m.map?'map'+m.map.image.width:'',m.transparent?'tr'+m.opacity:'',m.vertexColors?'vc':'',m.side].join(' ')})})}
  return [u,hits,R.info.render.calls]},v);
 fs.writeFileSync(`${out}/${v.n}.jpg`,Buffer.from(r[0].split(',')[1],'base64'));if(r[1])console.log(v.n,JSON.stringify(r[1],null,0));}
console.log(site,'errs',errs.slice(0,5),await pg.evaluate(()=>JSON.stringify({al:window.AL17&&[AL17.n.soft,AL17.err,AL17.errF,AL17.errS],bg:window.BG17&&[BG17.err,BG17.err2,BG17.err3,BG17.err4]})));await b.close()})();
