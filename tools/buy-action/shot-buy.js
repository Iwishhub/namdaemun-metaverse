module.exports=async(p,out)=>{const D=s=>p.evaluate(s=>__dbg(s),s);const {execSync}=require('child_process');
const kinds=(process.env.KINDS||'hat,glasses,scarf,top,shoes,bag,ring,ear,cam,flower').split(',');
const ids=JSON.parse(await D(`(()=>{const want=${JSON.stringify(kinds)},r={};for(const k in CAT)CAT[k].forEach((raw,i)=>{const n=raw.split('|')[0],kd=itemKind(n),key=kd[0]==='hand'?kd[1]:kd[0];if(want.includes(key)&&!r[key]&&+raw.split('|')[1]>0)r[key]=k+'#'+i});return JSON.stringify(r)})()`));
console.log(JSON.stringify(ids));let j=0;
for(const k of kinds){const id=ids[k];if(!id){console.log('none',k);continue}
 console.log(k,await D(`(()=>{wallet=999999;buyNow(${JSON.stringify(id)});return rawName(${JSON.stringify(id)})})()`));
 for(const tt of (process.env.TT||'1000,700,800,900').split(',').map(Number)){await p.waitForTimeout(tt);await p.screenshot({path:out+'/f'+(j++)+'.png'})}
 await D(`endShow()`);await p.waitForTimeout(400)}
execSync(`python3 /tmp/h/strip.py ${out} ${j} ${process.env.CROP||'250,60,750,640'}`)}
