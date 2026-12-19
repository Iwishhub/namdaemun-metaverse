import numpy as np,glob,subprocess
def load(f):
  return np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
def feat(f):
  y=load(f);N=512;H=160;fr=np.lib.stride_tricks.sliding_window_view(y,N)[::H]*np.hanning(N)
  e=(fr**2).mean(1);fr=fr[e>e.max()*.05]
  S=np.log(np.abs(np.fft.rfft(fr,axis=1))+1e-4).mean(0)
  f0s=[]
  for x in fr[::3]:
    ac=np.correlate(x,x,'full')[N-1:];lo,hi=16000//400,16000//70
    k=lo+np.argmax(ac[lo:hi])
    if ac[k]>.4*ac[0]:f0s.append(16000/k)
  return S,np.median(f0s)
for who in ['fa','ma']:
  refs=[feat(f) for f in glob.glob(f'n_{who}_*.wav')];rm=np.mean([r[0] for r in refs],0)
  print(who,'ref',[round(r[1]) for r in refs])
  for c in sorted(glob.glob('c_*.wav')):
    S,f0=feat(c);print(' ',c,round(f0),round(float(np.linalg.norm(S-rm)),1))
