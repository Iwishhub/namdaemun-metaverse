import sys,os,subprocess,numpy as np,difflib
from supertonic import TTS
from faster_whisper import WhisperModel
import soundfile as sf
tts=TTS(model='supertonic-2',model_dir=os.path.expanduser('~/tts/st2'))
wm=WhisperModel('small',device='cpu',compute_type='int8')
T='다시 일어서야지요'
out=[]
for sty in sys.argv[1].split(','):
  st=tts.get_voice_style(sty) if hasattr(tts,'get_voice_style') else sty
  for i,(steps,sp) in enumerate([(16,.9),(20,.88),(24,.92),(16,.85),(10,.95),(30,.9),(20,.95)]):
    try:
      w,_=tts.synthesize(T,voice_style=st,lang='ko',total_steps=steps,speed=sp,silence_duration=.25)
    except Exception as e:
      print('err',e);sys.exit()
    w=np.asarray(w).squeeze()
    fn=f'/home/user/v7/c_{sty}_{i}.wav';sf.write(fn,w,44100)
    a=subprocess.run(['ffmpeg','-v','quiet','-i',fn,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout
    segs,_=wm.transcribe(np.frombuffer(a,np.float32),language='ko',beam_size=5)
    tx=''.join(s.text for s in segs).strip()
    r=difflib.SequenceMatcher(None,tx.replace(' ','').strip('.'),T.replace(' ','')).ratio()
    print(sty,i,steps,sp,round(len(w)/44100,2),r,tx,flush=True)
