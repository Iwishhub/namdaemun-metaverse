import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
wm=WhisperModel('small',device='cpu',compute_type='int8')
for f in sys.argv[1:]:
  a=np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
  print(f,''.join(s.text for s in wm.transcribe(a,language='ko',beam_size=5)[0]))
