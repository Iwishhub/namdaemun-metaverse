module.exports=async(p,out)=>{const D=s=>p.evaluate(s=>__dbg(s),s);const {execSync}=require('child_process');
const foods=(process.env.FOODS||'떡볶이,칼국수,식혜,어묵 꼬치,호떡,붕어빵').split(',');let j=0;
for(const f of foods){console.log(f,await D(`(()=>{rx9EatName(${JSON.stringify(f)});const R=eating.e10;return eat10Kind(${JSON.stringify(f)})+' pd='+(R.pd&&R.pd.toFixed(3))+' rd='+(R.rd&&R.rd.toFixed(3))+' show='+!!SHOW})()`));
 for(let i=0;i<4;i++){await p.waitForTimeout(i==0?900:400);await p.screenshot({path:out+'/f'+(j++)+'.png'})}await p.waitForTimeout(+(process.env.GAP||5200))}
execSync(`python3 /tmp/h/strip.py ${out} ${j} ${process.env.CROP||'300,60,700,560'}`)}
