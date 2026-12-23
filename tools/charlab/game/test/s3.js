module.exports=async(p,E)=>{await p.waitForFunction(()=>__E('NB3.ready'),null,{timeout:30000});const T=process.env.TAG,c=a=>E(`document.querySelector('[data-a=${a}]').click()`);await p.getByText('남자 어른').first().click();await p.waitForTimeout(6000);
if(process.env.GO){await c('who');await p.waitForTimeout(14000)}
await p.screenshot({path:`/tmp/game/v_${T}1.png`});await c('sw');await p.waitForTimeout(500);await p.screenshot({path:`/tmp/game/v_${T}0.png`});await c('sw');
await c('ms');await p.waitForFunction(()=>__E('!!NB3.bench'),null,{timeout:45000});console.log(T,await E(`JSON.stringify([era,NB3.bench,NB3R.length,NB3.err&&NB3.err.stack])`))}
