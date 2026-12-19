const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8822)+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
// all people in the scene graph (any array), by walking the scene: person groups have userData.pg or head
const scan=()=>p.evaluate(()=>{const A=__T.A(),who=new Map();for(const k in A)for(const q of A[k]||[])if(q&&q.g)who.set(q.g,[k,q.act||q.pk8||'',q.sit8?1:0,q.path?'path':'',q.g9||'',q.cv9?'cv':'']);
 const L=[];for(const [g,info] of who){if(!g.visible||g.parent==null)continue;let o=g,vis=true;while(o){if(!o.visible){vis=false;break}o=o.parent}if(!vis)continue;g.updateMatrixWorld();const e=g.matrixWorld.elements;L.push([e[12],e[14],info])}
 const pairs=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const d=Math.hypot(L[i][0]-L[j][0],L[i][1]-L[j][1]);if(d<.4)pairs.push([+d.toFixed(2),L[i][2].join('|'),L[j][2].join('|'),Math.round(L[i][0]),Math.round(L[i][1])])}return {n:L.length,pairs}});
const tot={};
for(const sp of (process.env.SPOTS||'0,0;40,60;-60,80;20,120;-20,40;60,20').split(';')){const [x,z]=sp.split(',').map(Number);await p.evaluate(([x,z])=>N11.tp(x,z),[x,z]);await p.waitForTimeout(3000);if(process.env.EV)await p.evaluate(e=>{try{N11.ev9(e)}catch(x){}},process.env.EV);await p.waitForTimeout(4000);
 for(let r=0;r<3;r++){const s=await scan();for(const q of s.pairs){const k=q[1]+' ~ '+q[2]+' @'+q[3]+','+q[4];tot[k]=(tot[k]||0)+1}await p.waitForTimeout(3000)}
 console.log(sp,'seen')}
console.log(JSON.stringify(Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,25),null,0));await b.close()})();
