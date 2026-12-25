// ---- v10.2xx SS27 (user pick 2026-12-25 '서는 자리·막히는 곳 정리'): walkers bouncing at path ends ----
// tests/stand-spot/hot.js + trace.js: at some path ends only a narrow lane is open (present-day market 92..96,-100, in every era).
// A walker turning there went for its usual lane (lat0) at once, stepped into the stall beside it, was pushed back past the end,
// turned again, and so on for 10-60 s; the way-out code (unstick) fired ~400 times a minute there, and UG26 turned them back toward
// the end each time. Now (1) at a path end UG26's undo keeps the direction away from the end, and (2) a walker who has just turned
// within 2 m of an end keeps the lane they came in on (lat0 = lat) until they are 3 m clear of it.
const SS27={st:{end:0,keep:0}};window.SS27=SS27;
{const _u=unstick;unstick=function(n){const s0=n&&n.path?n.s:null,L=n&&n.path?n.path.L:0,d0=n?n.dir:0;const r=_u(n);
  if(s0!=null&&(s0<=.01||s0>=L-.01)&&Math.abs(n.s-s0)<.01&&n.dir===-d0){const want=s0<=.01?1:-1;if(d0===want){n.dir=want;SS27.st.end++}}return r}}
function ss27Pass(){if(typeof npcs==='undefined')return;
 for(const n of npcs){if(!n||!n.path||!n.g)continue;const L=n.path.L,e=Math.min(n.s,L-n.s);
  if(n.ss27d!=null&&n.ss27d!==n.dir&&e<2){n.ss27k=1;SS27.st.keep++}n.ss27d=n.dir;
  if(n.ss27k){if(e>3)n.ss27k=0;else n.lat0=n.lat}}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{ss27Pass()}catch(e){}return _r(s,c)}}
