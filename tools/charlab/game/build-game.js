// Puts the new bodies into a copy of the game: node build-game.js <game index.html> <page dir with models.js, GLTFLoader.js> <out dir> [local three.min.js for tests]
// The game file itself is never changed. The output is the separate "3D 테스트 버전".
const fs=require('fs'),path=require('path'),[,,SRC,PAGE,OUT,THREEJS]=process.argv,here=f=>fs.readFileSync(path.join(__dirname,f),'utf8');let h=fs.readFileSync(SRC,'utf8');
const put=(a,b)=>{if(h.split(a).length!==2)throw Error('marker found '+(h.split(a).length-1)+' times: '+a.slice(0,60));h=h.replace(a,()=>b)};
put('// v8.2 joints: hips, knees',"const NB3R=[];{const _p=person;person=function(){const P=_p.apply(this,arguments);if(P&&P.ncSkel)NB3R.push(P);return P}}\n// v8.2 joints: hips, knees");
put('// ---------- loop ----------',(THREEJS?'window.__E=s=>eval(s);\n':'')+here('face.js')+here('nb3.js')+here('panel.js')+'// ---------- loop ----------');
put('three.js/r128/three.min.js"></script>','three.js/r128/three.min.js"></script><script src="nb3/GLTFLoader.js"></script><script src="nb3/models.js"></script>');
h=h.replace(/<title>[^<]*<\/title>/,'<title>남대문 메타버스 3D 테스트 버전</title>').replace(/(claude:search" content=")/,'$1게임의 3D 시험용 복사본으로, 두 인물에 새 몸을 넣어 지금 몸과 바꿔 보고 속도를 잽니다. ').replace(/<link rel="manifest"[^>]*>\n?/,'').replace('<script src="app.js"></script>','').replace(/(<div id="ver">)([^<]*)/,'$1$2 · 3D 테스트 버전');
if(THREEJS)h=h.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','file://'+THREEJS);
fs.mkdirSync(OUT+'/nb3',{recursive:true});for(const f of['GLTFLoader.js','models.js'])fs.copyFileSync(path.join(PAGE,f),OUT+'/nb3/'+f);fs.writeFileSync(path.join(OUT,'index.html'),h);console.log('ok',h.length);
