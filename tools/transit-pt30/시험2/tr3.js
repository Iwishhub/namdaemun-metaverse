(()=>{const T=PT30.UG.Z.tr,o=[];const A=n=>{TS(.4);const a=PT30.UG.acts().find(a=>a[0].includes(n));if(!a){o.push('no '+n+' of '+PT30.UG.acts().map(a=>a[0]));return}a[1]();o.push('ok '+n)};
T.i=5;T.d=1;T.k='stop';T.u=0;T.op=0;T.sd=T.side();T.txt();TS(1);
pos.x=T.ox-9.75-4.4;pos.z=T.oz+.7;A('앉기');TS(1);o.push(JSON.stringify([T.me&&T.SL[T.me.q],player.g.position.x-T.ox,player.g.position.z-T.oz]));A('일어나기');TS(.3);o.push('z'+(pos.z-T.oz).toFixed(2));A('손잡이');return o.join('\n')})()
