(()=>{const T=PT30.UG.Z.tr,o=[],A=n=>{TS(.3);const a=PT30.UG.acts().find(a=>a[0].includes(n));if(!a){o.push('no '+n+' '+PT30.UG.acts().map(a=>a[0]));return}a[1]()},S=()=>PT30.UG.z.id+' '+T.k+' i'+T.i+' u'+T.u.toFixed(1)+' bye'+(T.bye||0).toFixed(1)+' '+(document.querySelector('#toast')||{}).textContent;
const go=()=>{PT30.UG.go('tr',0,.1,0);T.bye=0;T.rsv=0;T.d=1;TS(1)};
go();T.i=8;T.k='stop';T.u=2;T.op=1;T.ex=1;T.sd=T.side();TS(.3);A('내리기');o.push('다른 역 단추 '+S());TS(4);o.push(' -> '+S());
go();T.i=8;T.k='stop';T.u=2;T.op=1;T.ex=1;T.sd=T.side();PT30.UG.cool=0;pos.x=T.ox+(-9.75)-2.4;pos.z=T.oz+T.sd*1.5;TS(.2);o.push('걸어서 '+S());TS(4);o.push(' -> '+S());
go();T.i=7;T.k='run';T.u=6;T.D=50;T.op=0;A('내리기');o.push('예약 '+T.rsv+S());let g=0;while(PT30.UG.z.id==='tr'&&g++<100)TS(.5);o.push(' -> '+g/2+'초 '+S());
go();T.i=5;T.d=1;T.k='run';T.u=6;T.D=50;T.op=0;A('내리기');g=0;while(PT30.UG.z.id==='tr'&&g++<100)TS(.5);o.push('다음이 회현 -> '+g/2+'초 '+S());
go();T.i=6;T.k='stop';T.u=2;T.op=1;T.ex=1;T.d=1;T.sd=T.side();A('내리기');TS(.2);o.push('회현 '+S());
go();T.i=8;T.k='run';T.u=6;T.op=0;const s=T.free(T.fk,q=>q.t==='sit')[0];T.me={k:T.fk,q:s};A('내리기');A('취소');o.push('취소 rsv'+T.rsv);return o.join('\n')+' SE:'+String(window.SE||'')+PT30.err})()
