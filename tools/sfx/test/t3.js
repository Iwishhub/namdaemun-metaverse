// beds: street sound on, loudness old vs new at the same spots; seam check of the loops
const mode=process.argv[2];(async()=>{const L=require('./t_lib');const G=await L.start(mode==='old'?'old.html':'index.html');await G.p.mouse.click(5,150);
if(mode==='new')await G.p.waitForFunction(()=>window.SF13&&Object.values(SF13.B).filter(x=>x.b).length>5,null,{timeout:60000});
const meas=async(n=5)=>{let m=[];for(let i=0;i<n;i++){await G.p.waitForTimeout(500);m.push((await G.p.evaluate(()=>__lev()))[1])}return Math.max(...m)};
const R={};await G.T('renderer.render=()=>{};0');await G.T('ENV9.next=1e9;SND.amb=true;applySnd();EV9.next=1e9;0');await G.p.waitForTimeout(4000);R.광장=await meas();
await G.T('{const s=STALLS[0];pos.x=s.x+1.5;pos.z=s.z+1.5}0');await G.p.waitForTimeout(3000);R.노점앞=await meas();
await G.T('ENV9.raining=true;ENV9.rainEnd=performance.now()/1000+60;ENV9.cloud=1;ENV9.rain=1;0');await G.p.waitForTimeout(3500);R.소나기=await meas();
await G.T('ENV9.rainEnd=0;ENV9.rain=0;setNight(true);ENV9.nightK=1;pos.x=-172;pos.z=-22;0');await G.p.waitForTimeout(3500);R.밤광장=await meas();
await G.T('SND.amb=false;applySnd();0');await G.p.waitForTimeout(2500);R.거리소리끔=await meas(3);
if(mode==='new'){R.err=await G.T('SF13.err');R.seam=await G.p.evaluate(()=>{const o={};for(const[k,v]of Object.entries(SF13.T.bed.c)){const h=SF13.B[k+0];if(k==='thunder'||!h||!h.b)continue;const d=h.b.getChannelData(0),r=h.b.sampleRate,L=v[0][2],a=Math.round(.12*r),e=Math.round((L-.12)*r);let num=0,x=0,y=0;const w=Math.round(.02*r);for(let i=-w;i<w;i++){const p=d[a+i],q=d[e+i];num+=p*q;x+=p*p;y+=q*q}o[k]=[+(num/Math.sqrt(x*y)).toFixed(3),+(h.b.duration-L).toFixed(3)]}return o})}
console.log(mode,JSON.stringify(R));console.log(G.log.filter(x=>/PAGEERR|sfx/.test(x)));await G.done()})().catch(e=>{console.error(e);process.exit(1)})
