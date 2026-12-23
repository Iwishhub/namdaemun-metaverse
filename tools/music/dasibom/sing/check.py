# ev.py files... : words heard, beat grid offset per section, key match
import torch,sys,soundfile as sf,numpy as np
from scipy.signal import resample_poly,stft
from transformers import WhisperForConditionalGeneration as W,WhisperProcessor as P
torch.set_num_threads(4)
pr=P.from_pretrained('w');m=W.from_pretrained('w',torch_dtype=torch.bfloat16)
B=60/136
for f in sys.argv[1:]:
    x,sr=sf.read(f,always_2d=True);y=x.mean(1)
    a=resample_poly(y,16000,sr) if sr%16000 else resample_poly(y,1,sr//16000)
    print('##',f)
    for s,e in((0,14.2),(14.0,21.3),(21.0,28.4),(28.1,35.4),(35.1,44.2)):
        i=pr(a[int(s*16000):int(e*16000)],sampling_rate=16000,return_tensors='pt').input_features.to(torch.bfloat16)
        with torch.inference_mode():o=m.generate(i,language='ko',task='transcribe',max_new_tokens=60)
        print('  ',pr.batch_decode(o,skip_special_tokens=True)[0])
    _,t,Z=stft(y,sr,nperseg=2048,noverlap=2048-int(sr*.005));M=abs(Z)
    lo=M[1:8].sum(0);on=np.maximum(0,np.diff(np.log(1e-3+lo)));hi=np.maximum(0,np.diff(np.log(1e-2+M[8:]),axis=1)).mean(0);r=[]
    for s in(0,8,16):
        T0,T1=s*4*B,min((s+7)*4*B,44)
        best=[]
        for d in np.arange(-.22,.22,.005):
            g=np.arange(T0,T1,B)+d;k=((g)/.005).astype(int);k=k[(k>=0)&(k<len(on))];best.append((on[k].mean()+hi[k].mean()*3,d))
        r.append('%+.0fms'%(max(best)[1]*1000))
    print('   beat offset v/c1/c2 lag',r)
    lv=[20*np.log10(np.sqrt((y[int(b*4*B*sr):int((b+1)*4*B*sr)]**2).mean())+1e-9) for b in range(24)];print('   bars',['%.0f'%v for v in lv])
    f_=np.fft.rfftfreq(2048,1/sr);pc=lambda s,e:np.array([sum(M[k,int(s/.005):int(e/.005)].mean() for k in range(10,250) if round(12*np.log2(f_[k]/440)+69)%12==c) for c in range(12)])
    maj=[0,2,4,5,7,9,11]
    for s,e in((0,14),(14.1,28),(28.3,42)):
        v=pc(s,e);sc=[v[[(q+k)%12 for q in maj]].sum()/v.sum() for k in range(12)];print('   key',[ 'C C# D Eb E F F# G Ab A Bb B'.split()[k] for k in np.argsort(sc)[::-1][:2]],end='')
    print()
