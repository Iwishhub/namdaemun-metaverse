// ---------- CS31 begin: 횡단보도 정지선 (사용자 제보 12-30 "버스가 신호대기 때 횡단보도 위에 섰어요") ----------
// 이전에는 차 가운데가 횡단보도 3.5m 앞에 서서, 긴 버스는 물론 승용차 앞머리도 줄무늬를 밟았다. 이제 앞범퍼가 정지선(4.2m) 앞에 선다.
// 빨간불, 바뀌기 직전(설 수 있을 때만), 횡단보도 바로 너머의 교차로 신호, 건너편에 차 한 대 들어갈 자리가 없을 때 모두 같은 자리에서 기다린다.
// c.cwH: 1 신호로 기다림, 2 건너편이 막혀 기다림
function cwSoon(i){if(i>4)return PTCW.P[i]?PTCW.P[i].T-PTCW.ph(i):99;return 36-xsPhase()}
function cwHold(c,x,z,dx,dz){c.cwH=0;const p=c.path;if(!p||era!=='now'&&era!=='1970')return 99;const[hl,aw]=vDims(c),v=c.v||0,L=p.L,sn=((c.s%L)+L)%L;let tgt=99,full=0;
 const seg=(p,s,dir,base)=>{for(const st of(era==='1970'&&p.stops70)||p.stops||[]){const r=(st-s)*dir+base;if(r<-1||r>hl+28)continue;const i=cwOf(p,st),[a,b]=CW[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,dn=dx*nx+dz*nz,k=Math.max(.5,Math.abs(dn));
  let D=Math.abs(dn)<.5?r:((a[0]-x)*nx+(a[1]-z)*nz)/dn;if(Math.abs(D-r)>7)D=r;const g=D-hl-(4.7+aw*Math.sqrt(Math.max(0,1-k*k)))/k;if(g<-1)continue;const can=v*v/16<g+1.1;if(!can)continue;
  let h=cwR[i]||cwSoon(i)<2.4&&v*v/16<g+.2?1:0;
  if(!h&&sigOn()&&!c.call)for(const q of p.sg||[]){const d=(q.s-st)*dir;if(q.dir!==dir||d<-4.5||d>2*hl+6)continue;const S=sigState(q.J,q.g);if(S===2||S===1&&v*v/16<g+.2){h=1;break}}
  if(!h&&c.bk&&!p.tram&&(c.bk.v||0)<3&&c.bf>g+1&&c.bf-2<D+hl+2.8/k){full=1;if((c.cwK||0)<30)h=2}
  if(h){const t=Math.max(0,g*1.2);if(t<tgt){tgt=t;c.cwH=h}}}};
 seg(p,sn,c.dir,0);const e=c.dir>0?L-sn:sn;if(e<hl+28&&c.nxt&&c.nxt.p&&!p.tram)seg(c.nxt.p,c.nxt.s,c.nxt.dir,e);c.cwK=full?(c.cwK||0)+1/60:0;return tgt}
// ---------- CS31 end ----------
