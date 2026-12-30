// the drawn faces of the four: larger, livelier eyes of their own shape, light in the eyes, a little stage make-up
function ds14Faces(){const S=NB3FACE.STAR;if(NB3FACE.ds)return;NB3FACE.ds=NB3FACE.svg;const K=[
  {eye:{a:1.03,b:1.10,iris:1.05,tilt:-1.8,lash:1.12},brow:{y0:1682,y1:1691,y2:1676,w:3.2},mw:14,sh:'#ff9db8',gl:'#fff0f3',lip:['#e8577e','#ff9fb6'],i2:'#ffb3c8'},
  {eye:{a:.99,b:1.17,iris:1.08,tilt:0,lash:1.05},brow:{y0:1686,y1:1694,y2:1685,w:3.4},mw:12.5,sh:'#ffb08c',gl:'#fff7da',lip:['#ee6a5c','#ffb09c'],i2:'#9fe8bf'},
  {eye:{a:1.05,b:1.05,iris:1.04,tilt:1.8,lash:1.12},brow:{y0:1681,y1:1693,y2:1686,w:4.2},mw:16,sh:'#ffa35e',gl:'#fff3c4',lip:['#e5603f','#ffa787'],i2:'#ffd06a'},
  {eye:{a:1.10,b:1.00,iris:1.03,tilt:3.2,lash:1.30},brow:{y0:1679,y1:1691,y2:1687,w:3.5},mw:13.5,sh:'#a584e8',gl:'#efe6ff',lip:['#c43a68','#f08fae'],i2:'#c9b4ff'}];
 S.forEach((o,i)=>{const k=K[i],e=o.eye;Object.assign(e,{a:e.a*k.eye.a,b:e.b*k.eye.b,iris:e.iris*k.eye.iris,tilt:k.eye.tilt,lash:e.lash*k.eye.lash});Object.assign(o.brow,k.brow);o.mw=k.mw;o.lip=k.lip[0];o.i2=k.i2;o.ds=k;if(i===3)o.mole=[37,1616]});
 const W=NB3FACE.W,X=x=>(x/260+.5)*W,Y=y=>(1-(y-1520)/260)*W,u=W/260;
 NB3FACE.svg=(o,m)=>{let s=NB3FACE.ds(o,m);if(!o.ds)return s;const q=NB3FACE.mood(o,m),d=o.ds,e=q.eye,shut=q.smile||e.shut;let under='<g>',over='<g>';
  for(const c of[-1,1]){const x=c*e.cx,w=q.wink===c,cl=shut||w;
   // eye shadow: soft colour over the outer half of the lid; light just under the eye
   under+=`<ellipse cx="${X(x+c*7)}" cy="${Y(e.cy+e.b*.62)}" rx="${e.a*.98*u}" ry="${e.b*.72*u}" fill="url(#dsE)" opacity=".85" transform="rotate(${-c*(6+e.tilt*2)} ${X(x)} ${Y(e.cy)})"/>`;
   if(!cl){under+=`<ellipse cx="${X(x)}" cy="${Y(e.cy-e.b*1.30)}" rx="${e.a*.62*u}" ry="${2.6*u}" fill="${d.gl}" opacity=".20"/>`;
    const r=e.iris,px=x-1,py=e.cy+1;over+=`<ellipse cx="${X(px-r*.36)}" cy="${Y(py+r*.52)}" rx="${r*.30*u}" ry="${r*.36*u}" fill="#fff"/><circle cx="${X(px+r*.42)}" cy="${Y(py-r*.52)}" r="${r*.15*u}" fill="#fff" opacity=".95"/><path d="M${X(px-r*.55)} ${Y(py-r*.55)} Q${X(px)} ${Y(py-r*1.12)} ${X(px+r*.55)} ${Y(py-r*.55)}" fill="none" stroke="${o.i2}" stroke-width="${1.7*u}" stroke-linecap="round" opacity=".9"/>`;
    // two outer lashes
    for(const[a,b,l]of[[.80,.56,5.2],[.97,.28,5.6]])over+=`<path d="M${X(x+c*e.a*a)} ${Y(e.cy+e.b*b+e.tilt*a)} q${c*l*.55*u} ${-l*.18*u} ${c*l*u} ${-l*.75*u}" fill="none" stroke="#2b1b17" stroke-width="${1.5*u}" stroke-linecap="round"/>`}}
  // the light on the lower lip and the tip of the nose
  if(q.mouth==='line')over+=`<ellipse cx="${X(0)}" cy="${Y(q.my-2.6)}" rx="${q.mw*.36*u}" ry="${1.05*u}" fill="${d.lip[1]}" opacity=".9"/>`;over+=`<ellipse cx="${X(1.5)}" cy="${Y(q.ny+5.5)}" rx="${1.7*u}" ry="${2.3*u}" fill="#fff" opacity=".55"/>`;
  return s.replace('</defs>',`<radialGradient id="dsE"><stop offset="0" stop-color="${d.sh}" stop-opacity=".62"/><stop offset=".55" stop-color="${d.sh}" stop-opacity=".30"/><stop offset="1" stop-color="${d.sh}" stop-opacity="0"/></radialGradient></defs>${under}</g>`).replace('</svg>',over+'</g></svg>')}}
