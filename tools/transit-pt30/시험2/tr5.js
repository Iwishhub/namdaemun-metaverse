(()=>{const T=PT30.UG.Z.tr,o=[];T.stand();
// 다른 역에서 내리기
T.i=8;T.d=1;T.k='stop';T.u=2;T.op=1;T.sd=T.side();TS(.3);pos.x=T.ox-9.75+2.4;pos.z=T.oz+T.sd*2;TS(.2);o.push('갈아타기 d='+T.d+' '+PT30.UG.z.id+' z'+(pos.z-T.oz).toFixed(2));
// 회현에서 내리기
T.i=6;T.d=-1;T.k='stop';T.u=5;T.op=1;T.sd=T.side();UG.cool=0;TS(1.9);pos.x=T.ox-9.75+2.4;pos.z=T.oz+T.sd*2;TS(.2);const P=PT30.UG.Z.pf;o.push('내리기 '+PT30.UG.z.id+' x'+(pos.x-P.ox).toFixed(1)+' l'+(pos.z-P.oz-P.c(pos.x-P.ox)).toFixed(2)+' 열차 '+JSON.stringify(P.st(-1,performance.now()/1000)));
// 다시 타기
TS(1.8);const q=P.st(-1,performance.now()/1000);o.push(JSON.stringify(q));const x=pos.x-P.ox;pos.z=P.oz+P.c(x)-4.9;TS(.1);o.push('타기 '+PT30.UG.z.id+' d'+T.d+' u'+T.u.toFixed(1)+' z'+(pos.z-T.oz).toFixed(2));TS(2);o.push(st('x'));PT30.UG.Z.tr.skip();TS(1);o.push(st('skip'));return o.join('\n')})()
