// longest preparation and longest frame after entering each era
module.exports=async(p,E)=>{await p.waitForFunction(()=>__E('NB3.all5'),null,{timeout:60000});await p.getByText('남자 어른').first().click();await p.waitForTimeout(4000);
await E(`window.__m=[];(()=>{const r=renderer.render;renderer.render=function(){const a=r.apply(this,arguments);if(arguments[0]===scene)__m.push(+NB3.ms.toFixed(1));return a}})();1`);
for(const e of['1897','1950','1970','now','1897']){await E(`__m.length=0;setEra('${e}');1`);await p.waitForTimeout(9000);console.log(e,await E(`JSON.stringify([__m.length,'worst',__m.slice().sort((a,b)=>b-a).slice(0,5),'median',__m.slice().sort((a,b)=>a-b)[__m.length>>1],'shown',NB3.n,NB3.err&&NB3.err.message])`))}}
