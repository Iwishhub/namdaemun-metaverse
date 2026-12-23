# python build.py <pack folder with sfx13.json> <out sfx13.js> [index.html to patch in place]
import sys,json
d,out=sys.argv[1:3];here=__file__.rsplit('/',1)[0] if '/' in __file__ else '.'
src=open(here+'/sfx13.src.js',encoding='utf8').read().replace('/*TABLE*/',open(d+'/sfx13.json').read())
open(out,'w',encoding='utf8').write('// SF13 sound effects, built from tools/sfx/sfx13.src.js; runs inside the main script\'s scope through a one-time hook\n(function(f){if(!f)return;delete window.__SF13;f('+json.dumps(src,ensure_ascii=False).replace('\u2028','').replace('\u2029','')+')})(window.__SF13);\n')
HOOK='''// SF13: recorded sound effects, fetched only after the first touch or key (sfx13.js, then vox/sfx13_*.mp3)
window.__SF13=__s=>eval(__s);
{let on=0;const go=()=>{if(on)return;on=1;setTimeout(()=>{const s=document.createElement('script');s.src='sfx13.js?v=1';s.async=true;document.body.appendChild(s)},900)};for(const e of['pointerdown','keydown'])addEventListener(e,go,{once:true,passive:true})}
'''
if len(sys.argv)>3:
    p=sys.argv[3];h=open(p,encoding='utf8').read();a='window.__DC11=__s=>eval(__s);\n';assert h.count(a)==1
    if 'window.__SF13=' in h:sys.exit('already patched')
    open(p,'w',encoding='utf8').write(h.replace(a,a+HOOK))
