#!/usr/bin/env python3
"""Keep the era-tour docent recordings in step with the subtitles, for any language.

  python3 sync.py <game dir> <lang> [--check] [--redo] [--voice F1] [--report DIR] [--three PATH]

1. Loads the game headless in <lang> (extract.js + lines.js) and lists every sentence the docent can say.
2. Stops if a sentence has no translation yet (it still contains Hangul): add it to the game's translation table first.
3. Keeps the recordings of sentences that did not change (sliced from vox/doc_<lang>.mp3), records only new or changed
   sentences with Supertonic (voice F1, the same docent voice in every language), reads each back with Whisper and
   retries until the transcript matches the subtitle, and drops recordings of sentences the game no longer says.
4. Writes vox/doc_<lang>.mp3 and the DOCX["<lang>"] offset table in index.html, and a report (subtitle / text read /
   what speech recognition heard / match score).
ja/zh need: kokoro-onnx, misaki[ja,zh], model files kokoro-v1.0.onnx + voices-v1.0.bin in --kokoro-dir.
--check only reports what is missing or stale and exits 1 if anything is. --redo records every sentence again.
"""
import json,sys,os,re,subprocess,difflib,argparse,tempfile
import numpy as np,soundfile as sf
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
ap=argparse.ArgumentParser();ap.add_argument('game');ap.add_argument('lang');ap.add_argument('--check',action='store_true');ap.add_argument('--redo',action='store_true')
ap.add_argument('--voice',default='F1');ap.add_argument('--report');ap.add_argument('--three');ap.add_argument('--model-dir',default=os.path.expanduser('~/tts/st2'));ap.add_argument('--kokoro-dir',default='~/tts/kokoro')
A=ap.parse_args();G=A.game;LG=A.lang
HTML=os.path.join(G,'index.html');MP3=os.path.join(G,'vox',f'doc_{LG}.mp3')
tmp=tempfile.mkdtemp();ex=os.path.join(tmp,'lines.json')
cmd=['node',os.path.join(HERE,'extract.js'),G,LG,ex]+([A.three] if A.three else [])
subprocess.run(cmd,check=True)
R=json.load(open(ex));lines=[x['t'] for x in R['lines']]
if R['untranslated']:
    print('No translation yet for these sentences; add them to the translation table, then run again:')
    for x in R['untranslated']:print(' -',x['kind'],x['t'])
    sys.exit(2)
s=open(HTML,encoding='utf-8').read();i=s.find('const DOCX=');j=s.find('};\n',i)+1;DOCX=json.loads(s[i+len('const DOCX='):j])
old=DOCX.get(LG,{});blob=open(MP3,'rb').read() if os.path.exists(MP3) else b''
need=[t for t in lines if A.redo or t not in old];stale=[t for t in old if t not in set(lines)]
print(f'{LG}: {len(lines)} sentences, {len(lines)-len(need)} kept, {len(need)} to record, {len(stale)} stale')
for t in need[:40]:print('  + ',t)
for t in stale[:40]:print('  - ',t)
if A.check:sys.exit(1 if need or stale else 0)
if not need and not stale:sys.exit(0)
# ---------- record ----------
# ko/en: Supertonic supertonic-2 F1 (the docent's voice). ja/zh: Kokoro-82M (Supertonic has no Chinese and reads
# Japanese kanji badly), female voices jf_alpha / zf_xiaoyi, picked by how well speech recognition hears them.
from faster_whisper import WhisperModel
if LG in('ko','en'):
    from supertonic import TTS
    tts=TTS(model='supertonic-2',model_dir=A.model_dir,auto_download=not os.path.exists(A.model_dir));st=tts.get_voice_style(A.voice);SR=tts.sample_rate
    def synth(rd,k):
        steps,sp=[(10,1.0),(16,.97),(12,1.02),(20,.95),(24,.93)][k]
        w,_=tts.synthesize(rd,voice_style=st,lang=LG,total_steps=steps,speed=sp,silence_duration=.25);return np.asarray(w,dtype=np.float32).squeeze()
    if LG=='ko':
        from kon import norm;key=lambda t:re.sub(r'[^가-힣a-z0-9]','',norm(t).lower());wm='small'
    else:
        from ken import norm;key=lambda t:re.sub(r'[^a-z]','',norm(t.replace('-',' ')).lower());wm='small.en'
elif LG in('ja','zh'):
    from kokoro_onnx import Kokoro
    kd=os.path.expanduser(A.kokoro_dir);K=Kokoro(os.path.join(kd,'kokoro-v1.0.onnx'),os.path.join(kd,'voices-v1.0.bin'))
    voice={'ja':'jf_alpha','zh':'zf_xiaoyi'}[LG] if A.voice=='F1' else A.voice;wm='small'
    if LG=='ja':
        from misaki import ja as _g;from jan import norm;G=_g.JAG2P()
    else:
        from misaki import zh as _g;from zhn import norm;G=_g.ZHG2P();from pypinyin import lazy_pinyin
    def ph(t):
        r=G(norm(t));return r[0] if isinstance(r,tuple) else r
    def key(t):
        if LG=='ja':return re.sub(r'[\s,.!?、。？！ː]','',ph(t))
        return ''.join(lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]','',norm(t))))
    SR=24000
    def _p(rd):
        r=G(rd);return r[0] if isinstance(r,tuple) else r
    def synth(rd,k):
        w,sr=K.create(_p(rd),voice=voice,speed=[1.0,.97,1.02,.95,.93][k],is_phonemes=True);return np.asarray(w,dtype=np.float32)
else:sys.exit(f'no reading rules for {LG} yet')
W=WhisperModel(wm,device='cpu',compute_type='int8')
def ff(args,inp):return subprocess.run(['ffmpeg','-loglevel','error']+args,input=inp,capture_output=True,check=True).stdout
def asr(w):
    a=np.frombuffer(ff(['-f','f32le','-ar',str(SR),'-ac','1','-i','pipe:0','-f','f32le','-ar','16000','pipe:1'],w.astype(np.float32).tobytes()),np.float32)
    seg,_=W.transcribe(a,language=LG,beam_size=5,condition_on_previous_text=False);return (' ' if LG in('ko','en') else '').join(x.text.strip() for x in seg)
rep=[];clips={}
for n,t in enumerate(need):
    rd=norm(t);best=None
    for k in range(5):
        w=synth(rd,k)
        a=np.where(np.abs(w)>.01)[0]
        if len(a):w=w[max(0,a[0]-int(.06*SR)):a[-1]+int(.06*SR)]
        h=asr(w);r=difflib.SequenceMatcher(None,key(t),key(h)).ratio()
        if not best or r>best[0]:best=(r,w,h,k)
        if r>=.97:break
    wf=os.path.join(tmp,f'{n:04d}.wav');sf.write(wf,best[1],SR)
    clips[t]=ff(['-i',wf,'-af','loudnorm=I=-18:TP=-2:LRA=11','-ac','1','-ar','24000','-codec:a','libmp3lame','-b:a','48k','-f','mp3','pipe:1'],None)
    rep.append({'text':t,'read':rd,'heard':best[2],'score':round(best[0],3),'try':best[3],'sec':round(len(best[1])/SR,2)});print(n,round(best[0],3),flush=True)
# ---------- pack ----------
buf=bytearray();X={}
for t in lines:
    b=clips[t] if t in clips else blob[old[t][0]:old[t][0]+old[t][1]]
    X[t]=[len(buf),len(b)];buf+=b
open(MP3,'wb').write(bytes(buf));DOCX[LG]=X
s=s[:i]+'const DOCX='+json.dumps(DOCX,ensure_ascii=False,separators=(',',':'))+s[j:]
open(HTML,'w',encoding='utf-8').write(s)
if A.report:
    os.makedirs(A.report,exist_ok=True);json.dump(rep,open(os.path.join(A.report,f'doc_{LG}_report.json'),'w'),ensure_ascii=False,indent=1)
    with open(os.path.join(A.report,f'doc_{LG}_report.md'),'w') as f:
        f.write(f'# docent recordings ({LG}): {len(rep)} new, {len(stale)} removed\n\n')
        for n,r in enumerate(rep,1):f.write(f"{n}. [{r['score']}] {r['text']}\n   - read: {r['read']}\n   - heard: {r['heard']}\n\n")
print('packed',len(X),'sentences',len(buf),'bytes')
