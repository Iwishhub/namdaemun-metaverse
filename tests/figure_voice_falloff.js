const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|emqx/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.addInitScript(()=>{const oc=AudioNode.prototype.connect;window.__an=null;AudioNode.prototype.connect=function(t,...r){const res=oc.call(this,t,...r);try{if(t instanceof AudioDestinationNode){const c=this.context;if(!c.__an){c.__an=c.createAnalyser();c.__an.fftSize=2048;window.__an=c.__an;window.__ac=c}oc.call(this,c.__an)}}catch(e){}return res};
 window.__rms=()=>{const a=window.__an;if(!a)return -1;const d=new Float32Array(a.fftSize);a.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.sqrt(s/d.length)};});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8814)+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
await p.mouse.click(640,400);await p.waitForTimeout(1000);
console.log('ver',await p.evaluate(()=>document.getElementById('ver').textContent));
const id=process.env.FIG||'p_jeong';
const fp=await p.evaluate(id=>N11.fp(id),id);console.log('fig',id,fp);
const res=[];
for(const d of (process.env.DS||'14,10,6,3').split(',').map(Number)){await p.evaluate(([x,z])=>N11.tp(x,z),[fp[0]+d,fp[1]]);
 let mx=0,sum=0,n=0;for(let i=0;i<40;i++){const r=await p.evaluate(()=>__rms());mx=Math.max(mx,r);sum+=r;n++;await p.waitForTimeout(250)}
 res.push(d+'m max '+mx.toFixed(4)+' avg '+(sum/n).toFixed(4));console.log(res.at(-1))}
await p.evaluate(([x,z])=>N11.tp(x,z),[fp[0]+30,fp[1]]);await p.waitForTimeout(3000);
await p.evaluate(([x,z])=>N11.tp(x,z),[fp[0]+5,fp[1]+2]);
for(let i=0;i<12;i++){await p.waitForTimeout(1000);const r=await p.evaluate(()=>{const c={};let near=0;for(const P of (window.__emoP?__emoP():[])){const g=P.g&&P.g.position;if(g&&Math.hypot(g.x-N11.at().x,g.z-N11.at().z)<15)near++;if(P.n11&&P.n11.k==='figure'&&N11.at().t<P.n11.until)c[P.n11.r]=(c[P.n11.r]||0)+1}return {near,c,log:N11.log.filter(l=>l[1]==='figure').length}});console.log('t'+i,JSON.stringify(r))}
await p.screenshot({path:(process.env.OUT||'/tmp')+'/fig-'+id+'.jpg',quality:70,type:'jpeg'});
console.log('errs',errs);await b.close()})();
