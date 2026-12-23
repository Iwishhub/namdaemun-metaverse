import numpy as np,json,glob
from scipy.io import wavfile
S={p.split('/')[-1][:-4]:np.load(p) for p in glob.glob('/tmp/w/out3/stems/*.npy')}
v=np.ones(len(S['lead']));v[:int(8*240/136*44100)]=10**(4/20)
g=sum(x*v[:,None]*(1.7 if k=='lead' else .8) for k,x in S.items());wavfile.write('/tmp/w/guide.wav',44100,(np.tanh(g/abs(g).max()*1.4)*.85*32767).astype(np.int16))
