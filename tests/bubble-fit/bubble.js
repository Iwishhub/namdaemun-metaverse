// every line we can find (I18N.CT keys and translations, era talk, market/attitude/day line tables): does it fit inside its bubble?
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8825)+'/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const r=await p.evaluate(()=>{const S=new Set();const add=v=>{if(typeof v==='string'&&v.length>=2&&v.length<=90&&!/[<>{}]/.test(v))S.add(v);else if(Array.isArray(v))v.forEach(add);else if(v&&typeof v==='object')Object.values(v).forEach(add)};
  try{for(const[k,v]of Object.entries(I18N.CT)){add(k);add(v)}}catch(e){}for(const n of['MDL','RPL','DRL','DRT','ERA_TALK','AGL'])try{add(window.__TB(n))}catch(e){}
  const c=document.createElement('canvas').getContext('2d');const old={over:0,ex:[]},nw={over:0,ex:[],lines:{1:0,2:0,3:0},cut:0,wide:0};
  for(const t of S){c.font='bold 34px sans-serif';let fs=34;while(fs>16&&c.measureText(t).width>136){fs-=2;c.font='bold '+fs+'px sans-serif'}if(c.measureText(t).width>136){old.over++;if(old.ex.length<6)old.ex.push(t)}
   const f=BU22.fit(t);nw.lines[f.L]=(nw.lines[f.L]||0)+1;c.font='bold '+f.fs+'px sans-serif';
   // re-measure each drawn line against the bubble's inner width
   const inner=f.W-28;if(f.lines.some(s=>c.measureText(s).width>inner+1)){nw.over++;if(nw.ex.length<6)nw.ex.push(f.lines)}if(f.lines.join('').replace(/\s/g,'').length<t.replace(/\s/g,'').length-1)nw.cut++;}
  return{n:S.size,old,nw,sum:BU22.sum()}});
console.log(JSON.stringify(r).slice(0,1500));fs.writeFileSync(OUT+'/result'+(MOB?'-phone':'')+'.json',JSON.stringify(r,null,1));await b.close()})();
