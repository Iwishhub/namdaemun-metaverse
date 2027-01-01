p='/tmp/w/pt30/d_ug.js';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# ub walls
r("  R.wall('wall',[X1,W],[X0,W],0,H);R.wall('wall',[X0,-W],[-W,-W],0,H);R.wall('wall',[W,-W],[X1,-W],0,H);R.wall('wall',[-W,-W],[-W,Z0],0,H);R.wall('wall',[W,Z0],[W,-W],0,H);",
  "  const SP=IN.plan(old,X0,X1,Z0,W);for(const[a,b]of[[[X1,W],[X0,W]],[[X0,-W],[-W,-W]],[[W,-W],[X1,-W]],[[-W,-W],[-W,Z0]],[[W,Z0],[W,-W]]])IN.wall(R,SP,a,b,H);")
i=s.index("  const SH=old?['양복점'");m="AT.quad(c,s[0],2.45,s[1],3.9,.42,nx,nz)});";j=s.index(m,i)+len(m)
s=s[:i]+"  IN.ub(this,G,B,AT,SP,old,e);"+s[j:]
r("this.C=[{x:0,z:2.2,r:3,f:()=>UG.card('ub')}];shDone(this,G)","this.fa=(x,z)=>IN.fa(this,x,z);this.C=[{x:0,z:2.2,r:3,f:()=>UG.card('ub')}];shDone(this,G)")
r("tick(dt,t,x,z){strollers(this.W,(a,b)=>a>-50&&a<28&&b>-24.5&&this.walk(a,b),dt);","tick(dt,t,x,z){IN.clerk(this,dt,t,x,z);strollers(this.W,(a,b)=>a>-50&&a<28&&b>-24.5&&this.walk(a,b),dt);")
# st
r("if(s<0)R.wall('wall',[x,-7.6],[e,-7.6],0,H);else R.wall('wall',[e,7.6],[x,7.6],0,H);","IN.stW(R,s,x,e,H);")
r("if(!L.some(p=>Math.abs(p-a)<2.9))B.b(a,1.02","if(!L.some(p=>Math.abs(p-a)<2.9)&&IN.strip(a,s))B.b(a,1.02")
r("  B.mesh(G,BAS);GL.mesh(G,BASG);AT.mesh(G);R.done(UG.mats());\n  this.W=[];for(let i=0;i<5","  IN.st(this,G,B,AT);IN.stL(this.L);B.mesh(G,BAS);GL.mesh(G,BASG);AT.mesh(G);R.done(UG.mats());\n  this.W=[];for(let i=0;i<5")
r("if(Math.abs(x)<41.7&&Math.abs(z)<7.4)return!inR(this.L,x,z);","if(Math.abs(x)<41.7&&Math.abs(z)<7.4||IN.inA(x,z))return!inR(this.L,x,z);")
r("return Math.abs(x)<41.7&&Math.abs(z)<7.4&&!inR(st.L,x,z)||shWalk(st,x,z)","return(Math.abs(x)<41.7&&Math.abs(z)<7.4||IN.inA(x,z))&&!inR(st.L,x,z)||shWalk(st,x,z)")
r("if(y>H1+.1&&y<H1+3.2&&Math.abs(x)<41.8&&Math.abs(z)<7.5)return true;","if(y>H1+.1&&y<H1+3.2&&Math.abs(x)<41.8&&Math.abs(z)<7.5||y>H1+.1&&y<H1+2.5&&IN.inA(x,z+.0))return true;")
r("tick(dt,t,x,z){strollers(this.W,(a,b)=>Math.abs(b)<7.2","tick(dt,t,x,z){IN.clerk(this,dt,t,x,z);strollers(this.W,(a,b)=>Math.abs(b)<7.2")
r("Z.fa=(x,z)=>{const L=[];if(Math.hypot(x-29,z+3.4)<4.2)","Z.fa=(x,z)=>{const L=IN.fa(Z,x,z);if(Math.hypot(x-29,z+3.4)<4.2)")
r("chime([[PKEY[i],.35]],2,'triangle');Z.hl[i]=1}}","chime([[PKEY[i],.35]],2,'triangle');Z.hl[i]=1;IN.key(Z,i)}}IN.hint(Z,c,t);if(IN.hz){IN.hz=0;Z.hl.fill(.01)}")
# pf
r("  B.mesh(G,BAS);GL.mesh(G,BASG);AT.mesh(G);this.BT.mesh(G);","  IN.pf(this,B,AT);B.mesh(G,BAS);GL.mesh(G,BASG);AT.mesh(G);this.BT.mesh(G);")
open(p,'w',encoding='utf8').write(s)
p='/tmp/w/pt30/e_tr.js';s=open(p,encoding='utf8').read()
r("const Z=UG.z,L=Z&&!drive&&!ride?(Z.acts?Z.acts(pos.x-Z.ox,pos.z-Z.oz):lvActs(Z,pos.x-Z.ox,pos.z-Z.oz)).slice(0,6):[];","const Z=UG.z,rb=!Z&&ride&&ride.pt,L=IN.cu?[]:Z&&!drive&&!ride?(Z.acts?Z.acts(pos.x-Z.ox,pos.z-Z.oz):lvActs(Z,pos.x-Z.ox,pos.z-Z.oz)).slice(0,COARSE?5:6):rb?IN.bus(rb):[];AB.classList.toggle('rd',!!rb);")
open(p,'w',encoding='utf8').write(s)
p='/tmp/w/pt30/build.py';s=open(p,encoding='utf8').read()
r("'d_ug.js'] and" if "'d_ug.js'] and" in s else "'c_bus.js','d_ug.js'])","'c_bus.js','d_ug.js'])")
r("for f in ['e_tr.js']","for f in ['inside.js','e_tr.js']")
open(p,'w',encoding='utf8').write(s)
