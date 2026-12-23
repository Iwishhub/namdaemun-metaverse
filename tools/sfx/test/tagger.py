import json,sys,glob,os,numpy as np,soundfile as sf,onnxruntime as ort
from scipy.signal import resample_poly
L=json.load(open('ast_config.json'))['id2label'];o=ort.SessionOptions();o.intra_op_num_threads=4;S=ort.InferenceSession('ast.onnx',o)
mel=lambda f:1127*np.log(1+f/700)
B=np.linspace(mel(20),mel(8000),130);fm=mel(np.arange(257)*16000/512);W=np.maximum(0,np.minimum((fm[None]-B[:-2,None])/(B[1]-B[0]),(B[2:,None]-fm[None])/(B[1]-B[0])));W[:,256]=0
def feat(x):
    n=1+(len(x)-400)//160;F=np.stack([x[i*160:i*160+400] for i in range(n)]);F=F-F.mean(1,keepdims=True);F=np.c_[F[:,:1]*.03,F[:,1:]-.97*F[:,:-1]]*np.hanning(400)
    m=np.log(np.maximum((abs(np.fft.rfft(F,512))**2)@W.T,1.19e-7));m=m[:1024];m=np.r_[m,np.zeros((1024-len(m),128))];return((m+4.2677393)/(4.5689974*2)).astype('f4')
G={}
for f in sorted(glob.glob(sys.argv[1])):G.setdefault(os.path.basename(f).rsplit('_',1)[0],[]).append(f)
for k,fs in G.items():
    y=[]
    for f in fs*(1 if len(fs)>2 else 3):x,r=sf.read(f);y+=[resample_poly(x,1,2),np.zeros(3200)]
    p=1/(1+np.exp(-S.run(None,{'input_values':feat(np.concatenate(y)[:163000])[None]})[0][0]));t=p.argsort()[::-1][:4];print(f'{k:12}',', '.join(f'{L[str(i)]} {p[i]:.2f}' for i in t))
